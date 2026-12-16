// Browser checks for four defects found in the staged Unit 9 pages and fixed on 2026-12-16.
// Usage: node _staging/unit-9/tests/defects.js OUT      (OUT: the folder tools/preview.sh built, pages in OUT/unit9)
//   1. 9.3, worked example 2: the hint that is on the page before the student answers does not hold the answer.
//   2. 9.3, worked examples 2 and 8: the scientific-notation boxes show no message about Avogadro's number or particle
//      counts; the unit's own slips and the kit's two entry messages (x10, exp) still appear; the answers are accepted.
//   3. 9.5, the titration model in the reading and in the first titration case: with "HCl, unknown" in the flask no pH is
//      shown, the calculated curve cannot be switched on, and both come back once the indicator has changed color.
//      A known acid shows its pH from the start.
//   4. Every readout of every model keeps its <sub> and <sup> when its row is measured again: in Book mode on the 9.1
//      proton model (1366 px to 1100 px, the reported case), and on every reading in Scroll mode and after two resizes.
// It cannot see what is drawn on a canvas (the titration graph's points): tests/shots.js and the kit's qa/sims.js
// screenshot the models. Exit code 1 if any check fails.
const {chromium} = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = path.resolve(process.argv[2] || '/tmp/u9site');
const url = f => 'file://' + path.join(OUT, 'unit9', f);
let bad = 0, n = 0;
const ok = (c, what, seen) => { n++; if (!c) { bad++; console.log(`FAIL ${what}\n     ${seen}`); } };
/* every readout value is remembered with its text and whether it held markup; a later look reports a value whose text is
   the same but whose markup is gone */
const TRACK = () => { const M = new Map(); window.__lost = where => { const out = [];
  document.querySelectorAll('.ro').forEach(r => { const v = r.querySelector(':scope > span'); if (!v) return;
    const text = v.textContent, has = !!v.querySelector('sub,sup'), was = M.get(v), html = v.innerHTML.replace(/<\/?span>/g, '');
    if (was && was.text === text) { if (was.had && !has) out.push(`${where}: "${r.querySelector(':scope > small').textContent}" ${was.html} became ${html}`); if (has) { was.had = true; was.html = html; } }
    else M.set(v, {text, had: has, html}); });
  return {out, marked: [...M.values()].filter(x => x.had).length}; }; };

(async () => {
  if (!fs.existsSync(path.join(OUT, 'unit9', 'reading-9-3.html'))) { console.log(`no Unit 9 pages under ${OUT}: build them with tools/preview.sh first`); process.exit(1); }
  const b = await chromium.launch();
  const open = async (f, w = 1366) => { const p = await b.newPage({viewport: {width: w, height: 900}}); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
    await p.addInitScript(TRACK); await p.goto(url(f)); await p.waitForTimeout(900); return p; };
  const scroll = async p => { await p.click('#mode button[data-m=scroll]'); await p.waitForTimeout(350); };
  const done = async (p, f) => { ok(!p.errs.length, `${f}: no script errors`, p.errs.join(' | ')); await p.close(); };

  /* ---- 1 and 2: reading 9.3 ---- */
  { const p = await open('reading-9-3.html'); await scroll(p);
    const hint = await p.evaluate(() => { const h = document.querySelector('#we2 .wehint'); return h && !h.hidden && h.getClientRects().length ? h.textContent : ''; });
    ok(hint && !(/4\.0/.test(hint) && /12/.test(hint)), '1. 9.3 example 2: the hint is shown and does not hold 4.0 and 12', hint);
    const type = async (we, c, e) => { await p.fill(`#${we} .sci .sc-c`, c); await p.fill(`#${we} .sci .sc-e`, e); await p.click(`#${we} .wechk`); await p.waitForTimeout(120);
      return p.evaluate(we => { const w = document.getElementById(we), m = w.querySelector('.wemsg'); return {msg: m.hidden ? '' : m.textContent, solved: !w.querySelector('.wex:not(.wemsg):not(.scinorm)').hidden}; }, we); };
    const MOLE = /Avogadro|particle|visible sample/i;
    for (const [we, c, e, want, what] of [
      ['we2', '4.0', '', /far less than 1/, 'no power of ten (the reported case)'],
      ['we2', '4.0', '12', /far less than 1/, 'the power without its minus sign'],
      ['we2', '2.5', '-3', /treats \[OH/, 'the unit\'s own slip, ohAsH'],
      ['we2', '4.0', '-11', /10 times too large/, 'the kit\'s x10 message'],
      ['we2', '4.0', '-9', /power of ten is not/, 'the kit\'s exp message'],
      ['we8', '251', '', /plus pH/, 'the unit\'s own slip, powSign'],
      ['we8', '3.98', '', /power of ten is not/, 'no power of ten']]) {
      const r = await type(we, c, e);
      ok(!r.solved && want.test(r.msg) && !MOLE.test(r.msg), `2. 9.3 ${we}: ${c}${e ? ' × 10^' + e : ''} (${what})`, r.msg || 'no message');
    }
    for (const [we, c, e] of [['we2', '4.0', '-12'], ['we2', '4.0e-12', ''], ['we8', '4', '-3'], ['we8', '3.98', '-3']]) {
      const r = await type(we, c, e); ok(r.solved && !r.msg, `2. 9.3 ${we}: ${c}${e ? ' × 10^' + e : ''} is accepted`, r.msg); }
    await done(p, 'reading-9-3.html'); }

  /* ---- 3: the titration model ---- */
  for (const [f, go] of [['reading-9-5.html', scroll], ['missions-9-5.html', async p => { await p.locator('#mtabs button', {hasText: 'Titrate'}).click(); await p.waitForTimeout(400); }]]) {
    const p = await open(f); await go(p);
    const sim = p.locator('[data-sim=titrate]').first(); await sim.scrollIntoViewIfNeeded();
    const press = async (t, k = 1) => { for (let i = 0; i < k; i++) await sim.locator('button', {hasText: t}).first().click(); await p.waitForTimeout(120); };
    const st = async () => ({...(await sim.locator('.ro').evaluateAll(rs => Object.fromEntries(rs.map(r => [r.querySelector(':scope > small').textContent, r.querySelector(':scope > span').textContent])))),
      curveOff: await sim.locator('button', {hasText: 'calculated curve'}).isDisabled(), note: await sim.locator('.simnote').textContent()});
    const NUM = /^-?\d+\.\d\d$/, J = JSON.stringify;
    if (/missions/.test(f)) { const s = await st(); ok(s['NaOH added'] === '0.00 mL' && !NUM.test(s.pH), `3. ${f}: the first titration case opens on the unknown with no pH shown`, J(s)); }
    await press('unknown'); let s = await st();
    ok(!NUM.test(s.pH) && s.curveOff && !/\b1\.0\d\b/.test(s.note), `3. ${f}: unknown, no base added: no pH, no calculated curve`, J(s));
    await press('+5.00 mL', 4); await press('+1.00 mL'); await press('+0.10 mL', 4); s = await st();
    ok(s['NaOH added'] === '21.40 mL' && !NUM.test(s.pH) && s.curveOff, `3. ${f}: unknown at 21.40 mL, phenolphthalein still colorless: still no pH`, J(s));
    await press('+0.10 mL'); s = await st();
    ok(s.pH === '10.33' && s.Flask === 'pink' && !s.curveOff, `3. ${f}: unknown at 21.50 mL, the indicator has changed: the pH and the curve button are back`, J(s));
    await press('Bromothymol blue'); s = await st();
    ok(NUM.test(s.pH), `3. ${f}: the pH stays shown when another indicator is chosen after the end point`, J(s));
    await press('Start over'); s = await st();
    ok(!NUM.test(s.pH) && s.curveOff, `3. ${f}: Start over hides the unknown's pH again`, J(s));
    await press('0.100 M HCl'); s = await st();
    ok(s.pH === '1.00' && !s.curveOff, `3. ${f}: 0.100 M HCl shows pH 1.00 from the start`, J(s));
    await press('acetic'); s = await st();
    ok(/^2\.8[78]$/.test(s.pH) && !s.curveOff, `3. ${f}: 0.100 M acetic acid shows its pH (2.87 in OpenStax, 2.88 from the exact root) from the start`, J(s));
    await done(p, f); }

  /* ---- 4: readouts keep their markup ---- */
  { const p = await open('reading-9-1.html');   /* the reported case: Book mode, the proton model's spread, 1366 to 1100 px */
    const shown = await p.evaluate(async () => { const s = document.querySelector('[data-sim=protonPass]'), nx = document.getElementById('next');
      for (let i = 0; i < 40 && !s.getClientRects().length && nx && !nx.disabled; i++) { nx.click(); await new Promise(r => setTimeout(r, 120)); } return s.getClientRects().length > 0; });
    const a = await p.evaluate(() => window.__lost('Book mode at 1366 px'));
    await p.setViewportSize({width: 1100, height: 900}); await p.waitForTimeout(600);
    const z = await p.evaluate(() => window.__lost('Book mode, 1366 to 1100 px'));
    ok(shown && z.marked >= 2 && !a.out.length && !z.out.length, '4. reading-9-1: the proton model\'s readouts keep H₂O and H₃O⁺ as markup after 1366 to 1100 px', `shown ${shown}, ${z.marked} values with markup; ${[...a.out, ...z.out].join('; ')}`);
    await done(p, 'reading-9-1.html'); }
  let marked = 0;
  for (const f of fs.readdirSync(path.join(OUT, 'unit9')).filter(f => /^reading-9-\d\.html$/.test(f)).sort()) {
    const p = await open(f), lost = [];
    const look = async w => { const r = await p.evaluate(w => window.__lost(w), w); lost.push(...r.out); return r.marked; };
    await look('on load'); await scroll(p); await look('on switching to Scroll mode');
    await p.setViewportSize({width: 1100, height: 900}); await p.waitForTimeout(450); await look('1366 to 1100 px');
    await p.setViewportSize({width: 1366, height: 900}); await p.waitForTimeout(450); const m = await look('back to 1366 px'); marked += m;
    ok(!lost.length, `4. ${f}: every readout keeps its markup through the Scroll switch and two resizes (${m} with markup)`, lost.join('; '));
    await done(p, f); }
  ok(marked >= 5, '4. the readings hold readouts with markup to check', `${marked} found`);

  await b.close();
  console.log(`defects: ${n - bad} of ${n} checks passed`);
  process.exit(bad ? 1 : 0);
})();
