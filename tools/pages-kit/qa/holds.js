// Readout markup check. Usage: node tools/pages-kit/qa/holds.js unit8/reading-8-2.html [unit8/missions-8-2.html ...]
// or: node tools/pages-kit/qa/holds.js unit8   (every reading and missions page of the unit)
// The kit's r.hold(texts) (simkit) measures a readout with plain text and writes plain text back. On a page that loads
// the markup module a value such as Na⁺ or H₂O has by then become <sup> and <sub> markup, so every later measure (the
// readout's row changes width: a window resize, the switch to Scroll) leaves "Na+" or "H2O" on screen until the model sets
// the value again. U2.holdHtml(r, texts) is the kit's hold for such values: it measures with the markup and restores it.
// Two checks per page:
//   1. Every r.hold(texts) call is recorded while the page loads (missions: in every tab and case). A readout held that
//      way whose texts carry a sub- or superscript, on a page with the markup module, is reported, whatever it shows now.
//   2. Every readout value is watched through the Scroll switch (readings) and two resizes (1366, 1100, 1366 px). A value
//      whose text is unchanged but whose <sub> or <sup> is gone is reported.
// What it cannot check: a value that gets its sub- or superscript only after a control is pressed and is not among the
// texts given to hold. Exit code 1 on any finding.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const files = process.argv.slice(2).flatMap(a => /^unit\d+$/.test(a)
  ? fs.readdirSync(path.join(ROOT, a)).sort().filter(f => /^(reading|missions)-\d+-\d+\.html$/.test(f)).map(f => a + '/' + f) : [a]);
if (!files.length) { console.log('usage: node tools/pages-kit/qa/holds.js unitN | unitN/reading-N-L.html ...'); process.exit(2); }
const INIT = () => {
  const ANY = /[₀-₉⁰¹²³⁴-⁹⁺⁻]/; window.__holds = [];
  // simkit publishes ro on U2; wrap it as it is set, so every later r.hold(texts) is recorded
  const wrap = ro => function () { const r = ro.apply(this, arguments), h = r.hold;
    if (typeof h === 'function') r.hold = function (texts) { try { const hit = [...(texts || [])].filter(t => ANY.test(String(t))), sim = r.closest('[data-sim]');
        window.__holds.push({sim: sim ? sim.dataset.sim : '?', label: (r.querySelector('small') || {}).textContent, n: (texts || []).length, hit: hit.length, eg: hit[0] || ''}); } catch (e) {}
      return h.apply(this, arguments); };
    return r; };
  window.U2 = new Proxy({}, {set(t, k, v) { t[k] = k === 'ro' && typeof v === 'function' ? wrap(v) : v; return true; }});
  const seen = new Map(); window.__lost = [];
  window.__look = where => document.querySelectorAll('.ro').forEach(r => { const v = r.querySelector(':scope > span'); if (!v) return;
    const text = v.textContent, has = !!v.querySelector('sub,sup'), html = v.innerHTML.replace(/<\/?span>/g, ''), was = seen.get(v);
    if (was && was.text === text) { if (was.had && !has && !was.told) { was.told = 1; const sim = r.closest('[data-sim]');
        window.__lost.push(`${where}: ${sim ? sim.dataset.sim : '?'} "${r.querySelector(':scope > small').textContent}": ${was.html} became ${html}`); }
      if (has) { was.had = true; was.html = html; } }
    else seen.set(v, {text, had: has, html}); });
};
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const f of files) {
    const p = await b.newPage({viewport: {width: 1366, height: 900}});
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(INIT);
    await p.goto('file://' + path.resolve(ROOT, f)); await p.waitForTimeout(1000);
    const look = w => p.evaluate(w => window.__look(w), w);
    const sizes = async where => { await look(where);
      await p.setViewportSize({width: 1100, height: 900}); await p.waitForTimeout(400); await look(where + ', 1366 to 1100 px');
      await p.setViewportSize({width: 1366, height: 900}); await p.waitForTimeout(400); await look(where + ', back to 1366 px'); };
    await look('on load');
    if (/reading-/.test(f)) { await p.click('#mode button[data-m=scroll]'); await p.waitForTimeout(450); await sizes('Scroll mode'); }
    else {
      const tabs = await p.locator('#mtabs button').count();
      for (let t = 0; t < tabs; t++) {
        await p.locator('#mtabs button').nth(t).click(); await p.waitForTimeout(200);
        const dots = await p.locator('#dots button').count();
        for (let d = 0; d < Math.max(1, dots); d++) {
          if (dots) { await p.locator('#dots button').nth(d).click().catch(() => {}); await p.waitForTimeout(150); }
          if (await p.evaluate(() => [...document.querySelectorAll('.ro')].some(r => r.getClientRects().length))) await sizes(`tab ${t + 1}, case ${d + 1}`);
        }
      }
    }
    const {holds, lost, markup} = await p.evaluate(() => ({holds: window.__holds, lost: window.__lost, markup: !!(window.U2 && U2.subsup)}));
    const once = new Set(), risk = markup ? holds.filter(h => h.hit && !once.has(h.sim + '|' + h.label) && once.add(h.sim + '|' + h.label)) : [];
    const n = risk.length + lost.length + errs.length; bad += n;
    console.log(`${n ? 'FAIL' : 'ok  '} ${f}: ${holds.length} r.hold calls, ${risk.length} on values with sub- or superscripts; ${lost.length} values lost their markup${markup ? '' : ' (no markup module on this page)'}`);
    risk.forEach(h => console.log(`     ${h.sim} "${h.label}" is held with r.hold; ${h.hit} of its ${h.n} texts carry a sub- or superscript, such as "${h.eg}". Use U2.holdHtml.`));
    lost.forEach(l => console.log('     ' + l)); errs.forEach(e => console.log('     script error: ' + e));
    await p.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
