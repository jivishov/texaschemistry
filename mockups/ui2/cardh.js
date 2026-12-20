/* cardh.js BASE AFTER W H PAGE... : the height gate of the controls round, after the review of 517b899. BASE and AFTER are two
   folders that hold the built pages at the same relative paths (unitN/lesson-N-M.html, unitN/casefile.html): BASE the pages
   the teacher saw (for this round bd5da6e: `git worktree add --detach /tmp/bd bd5da6e`, then /tmp/bd/mockups), AFTER the
   pages now. Every model is measured as a student meets it: each reading part opened in turn from the rail (a fold that
   holds a model opened too, the model measured once it has drawn on screen), each activity, each case of each mission. A
   model's height is that of its card (.card.model) where it has one, else of the model's own box, once it has settled on
   screen and again after one press of its Play; the larger counts. A model more than 8 px taller than at BASE fails, unless
   heights-exceptions.json names it (page, key, and size as WxH when it holds at one window size only) with the reason. One line per model:
     page | key | base | after | change [| FAIL: more than 8 px taller | exception: reason]
   and a last line per page. HNEG=1 adds the negative test: the first model that passes (within 4 px of BASE or taller by at most
   8 px), made 12 px taller on the AFTER page, must fail. HCACHE=DIR keeps BASE's measures (they do not change between runs). Exit 1 on a failure or a missed negative
   test. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [base, after, W, H, ...pages] = process.argv.slice(2);
const ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const LIMIT = 8;
const EXC = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'heights-exceptions.json'), 'utf8')); } catch (e) { return []; } })();

async function measure(b, file, neg = null) {
  const p = await b.newPage({ viewport: { width: +W, height: +H } }); const url = 'file://' + path.resolve(file);
  await p.goto(url); await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} }); await p.goto(url); await p.waitForTimeout(800);
  await p.evaluate(() => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), kick = () => { window.U2 && U2.kickAll && U2.kickAll(); window.U2 && U2.bars && U2.bars(); };
    const name = r => r.dataset.sim || [...r.classList].filter(c => !/^ui2/.test(c))[0] || 'model';
    const play = r => [...r.querySelectorAll('button')].find(x => /^(play)$/.test(x.dataset.icon || '') || (x.classList.contains('icpair') && /play/i.test(x.getAttribute('aria-label') || '')) || (x.getAttribute('aria-label') || x.textContent).trim() === 'Play');
    window.__h = {
      wait, kick,
      /* the models under a container, each once: the outermost model box */
      async take(sel, where, neg) {
        const roots = [...document.querySelectorAll(sel)].filter(e => !e.parentElement.closest('[data-sim],.sim') && e.getBoundingClientRect().width > 0);
        const seen = {}, out = [];
        for (const r of roots) { const n = name(r); seen[n] = (seen[n] || 0) + 1; const key = `${where} ${n}${seen[n] > 1 ? '#' + seen[n] : ''}`;
          const box = r.closest('.card.model') || r;
          if (neg === key) { const sp = document.createElement('div'); sp.style.cssText = 'height:12px'; box.appendChild(sp); }
          r.scrollIntoView({ block: 'start' }); await wait(r.closest('details') ? 900 : 200); kick(); await wait(120);
          let h = box.getBoundingClientRect().height;
          const x = play(r); if (x && x.getBoundingClientRect().width) { x.click(); await wait(1500); kick(); await wait(120); h = Math.max(h, box.getBoundingClientRect().height); }
          out.push({ key, h: Math.round(h) }); }
        return out; } };
  });
  const res = [], isCase = /casefile\.html$/.test(file);
  if (!isCase) {
    const secs = await p.evaluate(() => [...document.querySelectorAll('.read-rail a[data-sec]')].map(a => a.dataset.sec));
    for (const s of secs) {
      await p.evaluate(s => document.querySelector(`.read-rail a[data-sec="${s}"]`).click(), s); await p.waitForTimeout(700);
      const opened = await p.evaluate(s => { let n = 0; document.querySelectorAll(`#${s} details`).forEach(d => { if (!d.open && d.querySelector('[data-sim],.sim')) { d.open = true; n++; } }); if (n) dispatchEvent(new Event('resize')); __h.kick(); return n; }, s);
      await p.waitForTimeout(opened ? 900 : 200);
      res.push(...await p.evaluate(([s, neg]) => __h.take(`#${s} [data-sim], #${s} .sim`, 'read ' + s, neg), [s, neg]));
    }
    await p.evaluate(() => { const g = document.querySelector('.tabs [data-go=mission]'); if (g) g.click(); }); await p.waitForTimeout(400);
  }
  const order = await p.evaluate(() => (window.LIVE && LIVE.missions && LIVE.missions.order) || []);
  for (const k of order) {
    await p.evaluate(k => { const m = document.querySelector(`#mPick [data-m="${k}"]`); if (m) m.click(); __h.kick(); }, k); await p.waitForTimeout(900);
    if (await p.evaluate(k => !!LIVE.missions.tabs[k].act, k)) { await p.evaluate(() => __h.kick()); await p.waitForTimeout(300);
      res.push(...await p.evaluate(([k, neg]) => __h.take('#mCases .acthost [data-sim], #mCases .acthost .sim', 'activity ' + k, neg), [k, neg])); continue; }
    const n = await p.evaluate(k => (LIVE.missions.tabs[k].cases || []).length, k);
    for (let ci = 0; ci < n; ci++) {
      await p.evaluate(([k, ci]) => { document.querySelector(`#mPick [data-m="${k}"]`).click(); const c = document.querySelector(`.cpath [data-case="${ci}"]`); if (c) c.click(); __h.kick(); }, [k, ci]); await p.waitForTimeout(700);
      res.push(...await p.evaluate(([k, ci, neg]) => __h.take('#mCases .casecard [data-sim], #mCases .casecard .sim', `mission ${k} case ${ci}`, neg), [k, ci, neg]));
    }
  }
  await p.close(); return res;
}

(async () => {
  const b = await chromium.launch({ args: ARGS }); let bad = 0;
  for (const pg of pages) {
    const cf = process.env.HCACHE && path.join(process.env.HCACHE, pg.replace(/[\\/]/g, '-') + `-${W}x${H}.json`);
    const o = cf && fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : await measure(b, path.join(base, pg));
    if (cf && !fs.existsSync(cf)) { fs.mkdirSync(path.dirname(cf), { recursive: true }); fs.writeFileSync(cf, JSON.stringify(o)); }
    const n = await measure(b, path.join(after, pg)); let over = 0, exc = 0, sum = 0, first = null;
    for (const m of n) { const q = o.find(x => x.key === m.key); if (!q) { console.log(`${pg} | ${m.key} | - | ${m.h} | new model`); continue; }
      const d = m.h - q.h, e = EXC.find(x => x.page === pg && x.key === m.key && (!x.size || x.size === `${W}x${H}`)); sum += d; if (!first && !e && d > -4 && d <= LIMIT) first = m.key;
      let tail = '';
      if (d > LIMIT) { if (e) { exc++; tail = ` | exception: ${e.reason}`; } else { over++; bad++; tail = ` | FAIL: more than ${LIMIT} px taller`; } }
      console.log(`${pg} | ${m.key} | ${q.h} | ${m.h} | ${d > 0 ? '+' : ''}${d}${tail}`); }
    o.filter(q => !n.some(m => m.key === q.key)).forEach(q => console.log(`${pg} | ${q.key} | ${q.h} | - | not found now`));
    if (process.env.HNEG && first) { const x = await measure(b, path.join(after, pg), first), m = x.find(r => r.key === first), q = o.find(r => r.key === first), caught = m && m.h - q.h > LIMIT;
      console.log(`${pg} | negative test: ${first} made 12 px taller: ${q.h} -> ${m ? m.h : '-'} | ${caught ? 'caught' : 'MISSED'}`); if (!caught) bad++; }
    console.log(`${pg} | ${n.length} models at ${W}x${H} | net ${sum > 0 ? '+' : ''}${sum} px | ${over} more than ${LIMIT} px taller | ${exc} named exceptions`);
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
