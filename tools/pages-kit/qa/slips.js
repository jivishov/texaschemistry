// Slip feedback check. Usage: node tools/pages-kit/qa/slips.js unit8/reading-8-2.html [unit8/missions-8-2.html]
// Reading: for every worked-example blank, the answer must be accepted, and every value in data-slips="v:kind|..." must
// show U2.soln.SLIP[kind] word for word. Missions: every hidden .sslip in a number task is entered the same way.
// What it cannot check: that the slip NAMES THE RIGHT MISTAKE. For each slip value, work out by hand the wrong path that
// gives it (8.1 first labelled 100 g "added the volumes" when it came from reading mL as g).
const {chromium} = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const f of process.argv.slice(2)) {
    const p = await b.newPage({viewport: {width: 1400, height: 900}});
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(ROOT, f)); await p.waitForTimeout(900);
    let res;
    if (/reading-/.test(f)) {
      await p.click('#mode button[data-m=scroll]'); await p.waitForTimeout(300);
      res = await p.evaluate(async () => {
        const out = [], S = (U2.soln && U2.soln.SLIP) || {}, wait = () => new Promise(r => setTimeout(r, 60));
        for (const we of document.querySelectorAll('.we')) {
          const inp = we.querySelector('input.wein'); if (!inp) continue;
          const msg = () => { const m = we.querySelector('.wemsg'); return m && !m.hidden ? m.textContent : ''; };
          const tryV = async v => { inp.value = v; we.querySelector('.wechk').click(); await wait(); return msg(); };
          const okMsg = await tryV(inp.dataset.ans);
          if (okMsg) out.push(`${we.id}: the answer ${inp.dataset.ans} is not accepted: "${okMsg}"`);
          for (const s of (inp.dataset.slips || '').split('|').filter(Boolean)) {
            const [v, k] = s.split(':'), m = await tryV(v);
            if (!S[k]) out.push(`${we.id}: slip kind "${k}" is not in U2.soln.SLIP`);
            else if (!m.includes(S[k])) out.push(`${we.id}: ${v} should show the ${k} slip, shows "${m}"`);
          }
        }
        return out;
      });
    } else {
      res = await p.evaluate(() => {
        const out = [], S = (U2.soln && U2.soln.SLIP) || {};
        const W = window.MISSIONS;
        /* a case file has custom tabs (no cases) and cases with several number tasks (num as an array) */
        for (const t of W.order) for (const c of (W[t].cases || [])) for (const n of [].concat(c.num || [])) {
          const d = document.createElement('div'); d.innerHTML = n.p; const sl = d.querySelector('.sslip');
          if (!sl) continue;
          for (const s of sl.dataset.slips.split('|')) { const [v, k] = s.split(':'); if (!S[k]) out.push(`${c.id}: slip kind "${k}" is not in U2.soln.SLIP`);
            if (Math.abs(+v - n.ans) <= n.tol) out.push(`${c.id}: slip value ${v} is inside the answer's tolerance`); }
        }
        return out;
      });
    }
    res.push(...errs.map(e => 'script error: ' + e));
    bad += res.length;
    console.log(`${res.length ? 'FAIL' : 'ok  '} ${f}`); res.forEach(r => console.log('     ' + r));
    await p.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
