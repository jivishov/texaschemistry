/* heights.js BEFORE AFTER W H PAGE... : the height rule of the controls round. BEFORE and AFTER are two folders that hold the
   built pages at the same relative paths (unitN/lesson-N-M.html): BEFORE the pages of the commit before the round (for this
   round: `git worktree add /tmp/pre 8a5289d`, then /tmp/pre/mockups), AFTER the pages now. Every reading section is shown;
   each reading model is measured as it first shows and again after one press of its Play (the readouts and the message a
   run fills), and the larger height counts. A model that fitted the screen under the top bar before must still fit after;
   a model that grows by more than 24 px is listed (it may still fit). One line per model:
     page | model | before | after | room | fits before, after | change
   and a last line per page. A fold (an honors box) that holds a reading model is opened first and the window asked to
   draw again, so the model is measured as a student who opens it sees it, on both pages. HNEG=1 adds the negative test: on the first model that fits both before and after, the model is
   made taller than the room on the AFTER page and measured again; the rule must fail it. Exit 1 when a model that fitted
   no longer fits (or the negative test is missed). */
const { chromium } = require('playwright');
const path = require('path');
const [before, after, W, H, ...pages] = process.argv.slice(2);
const ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

async function measure(b, file, neg = null) {
  const p = await b.newPage({ viewport: { width: +W, height: +H } });
  await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
  await p.evaluate(() => { const l = document.querySelector('#segLayout [data-l=all]'); if (l) l.click(); }); await p.waitForTimeout(900);
  await p.evaluate(() => { window.U2 && U2.kickAll && U2.kickAll(); window.U2 && U2.bars && U2.bars(); }); await p.waitForTimeout(500);
  if (await p.evaluate(() => { let n = 0; document.querySelectorAll('.read details').forEach(d => { if (!d.open && d.querySelector('[data-sim],.sim')) { d.open = true; n++; } });
    if (n) dispatchEvent(new Event('resize')); return n; })) {
    await p.waitForTimeout(900); await p.evaluate(() => { window.U2 && U2.kickAll && U2.kickAll(); window.U2 && U2.bars && U2.bars(); }); await p.waitForTimeout(500); }
  const out = await p.evaluate(async (neg) => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const room = innerHeight - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0);
    const roots = [...document.querySelectorAll('[data-sim],.sim')].filter(e => !e.parentElement.closest('[data-sim],.sim') && e.closest('.read') && e.getBoundingClientRect().width > 0);
    const seen = {}, res = [];
    for (const r of roots) { const k = r.dataset.sim || r.className.split(' ').filter(c => !/^ui2/.test(c)).join('.'); seen[k] = (seen[k] || 0) + 1;
      const key = k + (seen[k] > 1 ? '#' + seen[k] : '');
      if (neg === key) { const sp = document.createElement('div'); sp.style.cssText = `height:${room + 40}px`; r.appendChild(sp); }   /* the negative test's fault */
      r.scrollIntoView({ block: 'start' }); await wait(r.closest('details') ? 900 : 120); window.U2 && U2.bars && U2.bars(); await wait(60);
      let h = r.getBoundingClientRect().height;
      const play = [...r.querySelectorAll('button')].find(b => /^(play)$/.test(b.dataset.icon || '') || (b.classList.contains('icpair') && /play/i.test(b.getAttribute('aria-label') || '')) || (b.getAttribute('aria-label') || b.textContent).trim() === 'Play');
      if (play && play.getBoundingClientRect().width) { play.click(); await wait(1500); window.U2 && U2.bars && U2.bars(); await wait(80); h = Math.max(h, r.getBoundingClientRect().height); }
      res.push({ key, h: Math.round(h) }); }
    return { room: Math.round(room), res };
  }, neg);
  await p.close(); return out;
}

(async () => {
  const b = await chromium.launch({ args: ARGS }); let bad = 0;
  for (const pg of pages) {
    /* HCACHE=DIR keeps the BEFORE side's measures (they do not change between runs) */
    const cf = process.env.HCACHE && path.join(process.env.HCACHE, pg.replace(/[\\/]/g, '-') + `-${W}x${H}.json`), fs = require('fs');
    const o = cf && fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : await measure(b, path.join(before, pg)); if (cf && !fs.existsSync(cf)) fs.writeFileSync(cf, JSON.stringify(o));
    const n = await measure(b, path.join(after, pg));
    const room = n.room; let lost = 0, grew = 0, neg = null;
    const judge = (q, m) => ({ fb: q.h <= room + 1, fa: m.h <= room + 1, d: m.h - q.h });
    for (const m of n.res) { const q = o.res.find(x => x.key === m.key); if (!q) { console.log(`${pg} | ${m.key} | - | ${m.h} | ${room} | new model`); continue; }
      const { fb, fa, d } = judge(q, m); if (fb && fa && !neg) neg = m.key;
      if (fb && !fa) { lost++; bad++; }
      if (d > 24) grew++;
      console.log(`${pg} | ${m.key} | ${q.h} | ${m.h} | ${room} | ${fb ? 'fits' : 'taller'}, ${fa ? 'fits' : 'taller'} | ${d > 0 ? '+' : ''}${d}${fb && !fa ? ' | FAIL: no longer fits' : d > 24 ? ' | grows by more than 24 px' : ''}`);
    }
    /* the negative test: the AFTER page again, the first model that fits both times made taller than the room, judged by the
       same rule */
    if (process.env.HNEG && neg) { const x = await measure(b, path.join(after, pg), neg), m = x.res.find(r => r.key === neg), q = o.res.find(r => r.key === neg), j = judge(q, m), caught = j.fb && !j.fa;
      console.log(`${pg} | negative test: ${neg} with a ${room + 40} px block added: ${m.h} px | ${caught ? 'caught' : 'MISSED'}`); if (!caught) bad++; }
    console.log(`${pg} | ${n.res.length} models at ${W}x${H} | room ${room} | ${lost} no longer fit | ${grew} grow by more than 24 px`);
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
