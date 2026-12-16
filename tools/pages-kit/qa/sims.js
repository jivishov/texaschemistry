// Screenshots of every simulation on a reading page, in every mode its own buttons offer, in light and dark.
// Usage: node tools/pages-kit/qa/sims.js unit8/reading-8-2.html [OUTDIR]   (default OUTDIR: /tmp/qa-sims)
// Runs in Scroll mode (sims off the current spread are hidden in Book mode). For each [data-sim]: one shot per visible
// button in its own control rows; a 2D sim with a Play button is played and shot halfway and at the end; a 3D step
// scene (U2.anim3d) is stepped forward to its last key, one shot per key. Prints script errors. Look at every shot:
// these catch what the automatic checks cannot (labels on the wrong atom, particles overlapping, text cut off).
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const [file, out = '/tmp/qa-sims'] = process.argv.slice(2);
if (!file) { console.log('usage: node tools/pages-kit/qa/sims.js unitN/reading-N-L.html [OUTDIR]'); process.exit(2); }
fs.mkdirSync(out, {recursive: true});
(async () => {
  const b = await chromium.launch();
  for (const theme of ['light', 'dark']) {
    const p = await b.newPage({viewport: {width: 1400, height: 900}, colorScheme: theme});
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::ERR/.test(m.text())) errs.push(m.text()); });
    await p.goto('file://' + path.join(ROOT, file)); await p.waitForTimeout(900);
    await p.click('#mode button[data-m=scroll]'); await p.waitForTimeout(400);
    const sims = await p.$$('[data-sim]');
    let n = 0;
    for (const [si, s] of sims.entries()) {
      const name = (await s.getAttribute('data-sim')) + '-' + si;
      await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
      const shot = async tag => { await s.screenshot({path: path.join(out, `${theme}_${name}_${tag}.png`)}); n++; };
      if (await s.evaluate(e => e.classList.contains('a3') || !!e.querySelector('.a3'))) {   // a step scene: walk every key
        for (let k = 0; k < 12; k++) {
          await shot('key' + k);
          let fwd = null;
          for (const x of await s.$$('button')) if (/forward|next/i.test((await x.getAttribute('aria-label')) || '')) { fwd = x; break; }
          if (!fwd || !(await fwd.isEnabled())) break;
          await fwd.click();
          for (let w = 0; w < 40 && !(await fwd.isEnabled()); w++) await p.waitForTimeout(150);
          await p.waitForTimeout(400);
        }
        continue;
      }
      const btns = [];
      for (const h of await s.$$(':scope > .ctl .seg button')) if (await h.isVisible()) btns.push(h);
      const play = (await s.$$(':scope > .ctl button')).length ? await s.$(':scope > .ctl button.primary') : null;
      if (!btns.length) btns.push(null);
      for (const [i, h] of btns.entries()) {
        if (h && !(await h.isVisible())) continue;   // a control hidden by an earlier choice (8.6's bench hides its pipettes in the acid view)
        if (h) { await h.click(); await p.waitForTimeout(500); }
        if (play && /play|replay/i.test(await play.textContent())) {
          await play.click(); await p.waitForTimeout(4500); await shot(`m${i}_mid`); await p.waitForTimeout(6000); await shot(`m${i}_end`);
        } else await shot('m' + i);
      }
    }
    console.log(`${theme}: ${sims.length} sims, ${n} shots in ${out}; script errors: ${errs.length ? errs.join(' | ') : 'none'}`);
    await p.close();
  }
  await b.close();
})();
