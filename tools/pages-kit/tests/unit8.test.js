// Unit 8's data and every number its blueprint prints, recomputed with U2.soln and the course's molar masses. Each printed
// value is checked as printed (rounded the way the page rounds it), and each listed wrong path is checked to fall outside
// the answer's tolerance, so a page that lists it can name the slip. Run: node --test tools/pages-kit/tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const load = require('./load');
const U = 'src/unit8/';
const ctx = load(['simkit', 'elements', 'chem', 'rxn', 'soln'],
  [1, 2, 3, 4, 5, 6].map(k => `${U}glossary-${k}.js`).concat([`${U}common.js`]));
const {soln: S, U8, chem} = ctx.U2;
const mm = f => chem.molarMass(f).g;
const r = (v, dp) => chem.round(v, dp);
const sig = (v, n) => Number(chem.roundSig(v, n));
/* printed: v rounds to the printed value at its decimal places */
function printed(v, p, what) {
  const dp = (String(p).split('.')[1] || '').length;
  assert.equal(Number(r(v, dp)), p, `${what}: ${v} prints as ${r(v, dp)}, not ${p}`);
}
/* the answer and its wrong paths, as a page would list them */
function slips(ans, wrong, o = {}) {
  const t = o.tol != null ? o.tol : S.tol(ans, o.dp);
  for (const [w, kind] of wrong) {
    assert.ok(S.SLIP[kind], `no feedback for slip ${kind}`);
    assert.ok(Math.abs(w - ans) > t, `slip ${kind} (${w}) is inside the tolerance of ${ans}`);
    assert.equal(S.judge(w, ans, {tol: t, wrong}).kind, kind);
  }
  assert.equal(S.judge(ans, ans, {tol: t, wrong}).ok, true);
}

test('course molar masses (blueprint, section 14)', () => {
  const want = {NaCl: 58.44, CaCl2: 110.98, 'CuSO4·5H2O': 249.68, NaF: 41.988, AgCl: 143.32, CaSO4: 136.13};
  for (const [f, g] of Object.entries(want)) printed(mm(f), g, f);
});

test('8.1 water as a solvent', () => {
  assert.equal(U8.WATER.angle, 104.5);
  assert.ok(U8.WATER.en.O > U8.WATER.en.H);
  assert.ok(U8.RADII['Cl-'] > U8.RADII['Na+']);
  assert.equal(U8.HYDRATION['Na+'].n, 6);
  assert.equal(U8.DISSOLVE.sugar20, U8.SUCROSE.s[2]);
  assert.equal(U8.DISSOLVE.salt20, U8.CURVES.NaCl.s[2]);
  printed(U8.DISSOLVE.sugar20, 204, 'sugar at 20 °C');
  printed(U8.WATER.dielectric, 78, 'dielectric constant');
  // mass is conserved: 100.0 g water + 10.0 g salt
  printed(100.0 + 10.0, 110.0, 'solution mass');
  assert.ok(U8.DISSOLVE.ethanolMix.total < U8.DISSOLVE.ethanolMix.ethanol + U8.DISSOLVE.ethanolMix.water);
});

test('8.2 electrolytes', () => {
  const c = U8.COND;
  assert.ok(c.pure < c.distilled && c.distilled < c.tap[0]);
  assert.ok(c.distilledRange[0] <= c.distilled && c.distilled <= c.distilledRange[1]);
  assert.ok(c.goliad.p10 < c.goliad.median && c.goliad.median < c.goliad.p90);
  assert.ok(c.goliad.median < c.sea);
  assert.ok(c.at0100.HCl > c.at0100.NaCl);
  assert.ok(c.at0010.CaCl2 > c.at0010.NaCl);  // more ions per formula unit
  printed(S.fromMass(50, 'HC2H3O2', 1), 0.83, 'vinegar molarity');  // 5% is about 50 g per liter
  printed(S.fromMass(5, 'NaCl', 1), 0.086, '0.5% saline molarity');
  printed(S.fromMass(5, 'HCl', 1), 0.14, '0.5% HCl molarity');
  printed(S.fromMass(5, 'HC2H3O2', 1), 0.083, '0.5% acetic acid molarity');
  assert.ok(c.vinegarSaline.vinegar.M > c.vinegarSaline.saline.M && c.vinegarSaline.vinegar.mS < c.vinegarSaline.saline.mS);
  // the summary values are the CRC rows, Λ × c, rounded as printed
  const k = U8.kappa;
  printed(k('NaCl', 0.1), c.at0100.NaCl, 'NaCl 0.100 M'); printed(k('HCl', 0.1), c.at0100.HCl, 'HCl 0.100 M');
  for (const f of ['NaCl', 'KCl', 'CaCl2', 'Na2SO4']) printed(k(f, 0.01), c.at0010[f], f + ' 0.010 M');
  printed(k('KCl', 0.1), 12.89, 'KCl 0.100 M');
  printed(k('NaCl', 0.1) / k('NaCl', 0.01), 9.0, 'NaCl tenfold concentration gives 9.0 times the reading');
  assert.equal(sig(c.moltenNaCl.Scm * 1000 / k('NaCl', 0.1), 2), 340);  // about 340 times
  assert.deepEqual(c.crc20.pct.length, c.crc20.acetic.length);
  assert.equal(Math.max(...c.crc20.acetic), 1.7);
  // ions per formula unit
  for (const [f, n] of [['NaCl', 2], ['CaCl2', 3], ['Na2SO4', 3], ['Al2(SO4)3', 5]]) assert.equal(S.dissociate(f).total, n, f);
  assert.equal(S.dissociationText('Al2(SO4)3').replace(/\u00a0/g, ' '), 'Al₂(SO₄)₃(s) → 2Al³⁺(aq) + 3SO₄²⁻(aq)');
  // worked examples, set A: reading the meter
  printed(c.at0100.NaCl * 1000, 10700, 'we1');
  slips(1.16, [[1160000, 'convDir'], [1160, 'units']], {tol: 0.01});                         // we2
  printed(c.sea / c.goliad.median, 45.8, 'we3');
  slips(45.78, [[53.1 / 1160, 'units'], [1160 / 53100, 'ratio']], {tol: 0.3});               // we3
  // set B: ions per formula unit
  slips(4, [[8, 'poly'], [2, 'sub']], {tol: 0.1});                                          // we5 K3PO4: 3 K+ and 1 PO4 3-; 8 atoms
  slips(5, [[17, 'poly'], [2, 'sub']], {tol: 0.1});                                         // we6 Al2(SO4)3
  // set C: moles of ions
  printed(0.500 * S.dissociate('CaCl2').total, 1.50, 'we7');
  slips(0.400, [[0.200, 'sub'], [0.600, 'allIons']], {tol: 0.002});                         // we8 Na+ from 0.200 mol Na2SO4
  slips(0.750, [[0.300, 'total'], [0.450, 'total'], [2.55, 'poly'], [0.150, 'formula']], {tol: 0.004});  // we9
  // set D: comparing readings
  printed(c.at0010.CaCl2 / c.at0010.NaCl, 1.96, 'we10');
  printed(c.at0100.HCl / c.at0100.NaCl, 3.65, 'we11');
  slips(39.1 / 10.7, [[10.7 / 39.1, 'ratio']], {tol: 0.05});
  assert.equal(sig(16.0 / 1.5, 2), 11);  // we12: 1.5 has two significant figures
  slips(11, [[1.5 / 16.0, 'ratio']], {tol: 0.4});
  assert.ok(Math.abs(16.0 / 1.5 - 11) <= 0.4);
  printed(S.fromMass(100, 'HC2H3O2', 1) / S.fromMass(10, 'NaCl', 1), 9.7, 'we12 concentration ratio');
  // missions
  printed(c.distilled / c.pure, 20, 'rm-1');
  slips(20, [[c.pure / c.distilled, 'ratio']], {tol: 0.5});
  printed(k('NaCl', 0.05), 5.55, 'm-3 0.0500 M NaCl');
  slips(5550, [[5.55, 'units'], [0.00555, 'convDir']], {tol: 28});                           // m-3
  printed(k('HCl', 0.01), 4.12, 'm-5 0.010 M HCl'); printed(4.12 / 1.18, 3.49, 'm-5 ratio');
  slips(3.492, [[0.286, 'ratio']], {tol: 0.03});                                            // m-5
  slips(1.42, [[1420000, 'convDir'], [1420, 'units']], {tol: 0.01});                        // m-4                                             // rm-5
  slips(53100, [[53.1, 'units'], [0.0531, 'convDir']], {tol: 270});                          // m-6
  slips(0.500, [[0.250, 'formula']], {tol: 0.003});              // ci-1
  slips(0.200, [[0.100, 'sub'], [0.300, 'allIons']], {tol: 0.001});                          // ci-2
  slips(0.150, [[0.350, 'poly'], [0.100, 'total'], [0.050, 'formula']], {tol: 0.001});        // ci-3
  slips(0.0600, [[0.0200, 'sub'], [0.300, 'poly'], [0.100, 'allIons']], {tol: 0.0003});    // ci-4
  printed(45.1 / 0.3, 150, 'sw-1'); slips(150, [[0.3 / 45.1, 'ratio']], {tol: 50}); assert.ok(Math.abs(200 - 150) <= 50);  // 2 x 10^2 to one figure
  printed(8.2 / 1.2, 6.8, 'sw-3'); slips(8.2 / 1.2, [[1.2 / 8.2, 'ratio']], {tol: 0.17}); assert.ok(Math.abs(7 - 8.2 / 1.2) <= 0.17);
  // a strong electrolyte reading below a weak one, both at 20 °C: 0.010 M KCl (USGS) against 10% acetic acid (CRC)
  printed(c.kcl20.uS / 1000, 1.28, 'KCl 0.010 M at 20 °C');
  assert.ok(c.kcl20.uS / 1000 < c.crc20.acetic[c.crc20.pct.indexOf(10)]);
  assert.equal(sig(S.fromMass(100, 'HC2H3O2', 1) / c.kcl20.M, 2), 170);
  // Honors: tenfold acetic acid gives four times the reading, tenfold NaCl 8.5 times; CaCl2 peaks at 183 at 25%
  const ac = c.crc20.acetic, na = c.crc20.NaCl, pi = x => c.crc20.pct.indexOf(x);
  printed(ac[pi(5)] / ac[pi(0.5)], 4, 'acetic tenfold'); printed(na[pi(5)] / na[pi(0.5)], 8.5, 'NaCl tenfold');
  assert.equal(Math.max(...c.crc20.CaCl2), 183); assert.equal(c.crc20.CaCl2[pi(25)], 183);
  // slide s7: 2% NaCl against 20% acetic acid at 20 °C
  printed(S.fromMass(20, 'NaCl', 1), 0.34, 's7 NaCl'); printed(S.fromMass(200, 'HC2H3O2', 1), 3.3, 's7 acetic');
  assert.equal(sig(na[pi(2)] / ac[pi(20)], 2), 18);
  // slide s5: Ca(NO3)2
  assert.equal(S.dissociate('Ca(NO3)2').total, 3);
});

test('8.3 solubility curves and gases', () => {
  for (const [k, c] of Object.entries(U8.CURVES)) {
    assert.equal(c.T.length, c.s.length, k);
    assert.equal(c.f, k);
    for (let i = 1; i < c.s.length; i++) assert.ok(c.s[i] > c.s[i - 1], `${k} rises with temperature`);
  }
  // the KNO3 worked example: saturated at 60 °C, cooled to 20 °C
  const x = S.crystallize(U8.CURVES.KNO3, 60, 20);
  printed(x, 77.3, 'KNO3 crystallizes');
  slips(77.3, [[109.2, 'oneTemp'], [31.9, 'oneTemp']], {tol: 2});
  slips(S.crystallize(U8.CURVES.KNO3, 60, 20, 50), [[77.3, 'per100']], {tol: 2});
  // reading a curve: within ±2 g per 100 g
  assert.equal(S.place(U8.CURVES.KNO3, 40, 62), 'on');
  assert.equal(S.place(U8.CURVES.KNO3, 40, 50), 'below');
  assert.equal(S.place(U8.CURVES.KNO3, 40, 80), 'above');
  // sodium sulfate rises to its peak, then falls; cerium(III) sulfate falls
  const na = U8.NA2SO4, iPk = na.T.indexOf(35);
  for (let i = 1; i <= iPk; i++) assert.ok(na.s[i] > na.s[i - 1]);
  for (let i = iPk + 1; i < na.s.length; i++) assert.ok(na.s[i] < na.s[i - 1]);
  assert.ok(na.peak.T > 30 && na.peak.T < 35 && na.peak.s >= Math.max(...na.s));
  for (let i = 1; i < U8.CE2SO43.s.length; i++) assert.ok(U8.CE2SO43.s[i] < U8.CE2SO43.s[i - 1]);
  // the oxygen table is the Benson-Krause equation, to two decimals
  U8.O2.T.forEach((t, i) => printed(U8.o2(t), U8.O2.mgL[i], `O2 at ${t} °C`));
  for (let i = 1; i < U8.CO2.gkg.length; i++) assert.ok(U8.CO2.gkg[i] < U8.CO2.gkg[i - 1]);
  assert.ok(U8.TCEQ.high[1] === U8.POND.stress);
  assert.ok(U8.HEATPACK.max < U8.HEATPACK.meltsFrom);
  // the sodium acetate curve jumps between 50 and 60 °C, where the trihydrate gives way
  assert.ok(U8.CURVES.NaC2H3O2.s[6] - U8.CURVES.NaC2H3O2.s[5] > 50);
});

test('8.3 worked examples, items and missions: every printed number and wrong path', () => {
  const C = U8.CURVES, at = (t, T) => S.at(t, T);
  // set A: reading a curve (±2 g; a temperature ±3 °C)
  printed(at(C.KCl, 40), 40.0, 'KCl at 40');
  printed(at(C.NH4Cl, 70), 59.9, 'NH4Cl at 70');
  slips(59.9, [[55.0, 'read'], [65.0, 'read']], {tol: 2});
  printed(S.tempAt(C.NH4Cl, 40), 26.1, 'NH4Cl reaches 40 g');
  slips(26.1, [[at(C.NH4Cl, 40), 'axis']], {tol: 4});
  // set B: a point on the graph
  printed(at(C.KNO3, 40) - 50, 12.9, 'KNO3 room at 40');
  slips(60, [[30, 'scale'], [15, 'scaleInv']], {tol: 0.3});
  assert.equal(S.place(C.KCl, 50, 60), 'above');
  printed((at(C.KCl, 50) - 60) * -0.5, 8.6, 'KCl excess in 50 g');
  printed((at(C.NH4Cl, 60) - 40) / 2, 7.5, 'NH4Cl room in 50 g');
  slips(7.5, [[15, 'per100'], [55, 'room'], [27.5, 'room'], [35, 'mix'], [17.5, 'mix']], {tol: 1});
  // set C: crystals on cooling
  printed(S.crystallize(C.NH4Cl, 80, 20), 27.5, 'NH4Cl 80 to 20');
  slips(27.5, [[65, 'oneTemp'], [37.5, 'oneTemp']], {tol: 2});
  printed(S.crystallize(C.KCl, 90, 10, 50), 11.45, 'KCl 90 to 10 in 50 g');
  slips(11.45, [[22.9, 'per100'], [26.9, 'oneTemp'], [15.45, 'oneTemp']], {tol: 1});
  // set D: oxygen
  printed(U8.O2.mgL[7] - U8.TCEQ.exceptional[0], 0.95, '35 °C against 6.0');
  printed((U8.O2.mgL[3] - U8.O2.mgL[6]) / U8.O2.mgL[3] * 100, 25.0, '15 to 30 °C, percent');
  slips(25.0, [[2.52, 'pct'], [33.3, 'base']], {tol: 0.3}); assert.ok(S.judge(25, 25.0, {tol: 0.3}).ok);
  printed((U8.O2.mgL[4] - U8.O2.mgL[7]) / U8.O2.mgL[4] * 100, 23.5, 'percent drop');
  slips(23.5, [[30.8, 'base'], [2.14, 'pct']], {tol: 0.3});
  // items
  printed(at(C.KCl, 80), 51.2, 'r4'); printed(at(C.NaNO3, 60), 123.7, 'r5'); assert.equal(S.place(C.NaNO3, 60, 110), 'below');
  printed(S.crystallize(C.NaNO3, 70, 20), 48.0, 'r6'); printed(S.crystallize(C.KNO3, 50, 20, 50), 26.15, 's5');
  // missions
  printed(at(C.NaNO3, 30), 95.3, 'r-1'); slips(95.3, [[87.3, 'read'], [104.1, 'read']], {tol: 2});
  printed(at(C.KClO3, 80), 36.8, 'r-2'); slips(36.8, [[29.3, 'read'], [46.0, 'read']], {tol: 2});
  printed(S.tempAt(C.KNO3, 60), 38.3, 'r-3'); slips(38.3, [[109.2, 'axis']], {tol: 1.2}); printed(S.crystallize(C.KClO3, 80, 20), 29.6, 'r-2 decide'); printed(at(U8.CE2SO43, 15) - at(U8.CE2SO43, 50), 7.2, 'r-6 decide');
  printed(at(C.KCl, 70), 48.5, 'r-4'); printed(at(C.NaCl, 70), 37.5, 'r-4 NaCl'); slips(48.5, [[45.8, 'read'], [51.2, 'read']], {tol: 2});
  printed(S.at(U8.NA2SO4, 60), 45.3, 'r-5'); slips(45.3, [[19.4, 'read'], [40.0, 'read']], {tol: 2});
  printed(S.at(U8.CE2SO43, 50), 4.7, 'r-6'); slips(4.7, [[21.0, 'read']], {tol: 2});
  printed(at(C.KCl, 30) - 20, 17.1, 's-1'); slips(17.1, [[37.1, 'room']], {tol: 0.3});
  assert.equal(S.place(C.NaNO3, 50, 114), 'on');
  printed(at(C.NaC2H3O2, 50) - at(C.NaC2H3O2, 20), 35.5, 's-3'); slips(35.5, [[82.1, 'diff'], [46.6, 'diff']], {tol: 0.3}); assert.ok((at(C.NaNO3, 50) * 0.1) > 1);
  printed(S.crystallize(C.KNO3, 70, 30), 92.5, 's-4'); slips(92.5, [[138.1, 'oneTemp'], [45.6, 'oneTemp']], {tol: 2});
  printed(U8.o2(28), 7.83, 'O2 at 28 °C'); slips(4.43, [[7.83, 'diff'], [3.4, 'diff']], {tol: 0.05}); assert.ok(S.judge(4.4, 4.43, {tol: 0.05}).ok); printed(U8.o2(26), 8.11, 'O2 at 26 °C');
  slips(3, [[54.8, 'diff'], [51.8, 'diff']], {tol: 0.1});
  assert.equal(JSON.stringify(U8.HEATPACK.trace.map(p => p[1])), JSON.stringify([U8.HEATPACK.oneMinute, U8.HEATPACK.max, 53.3]));
});

test('8.4 how fast a solid dissolves', () => {
  const c = S.cubeArea(U8.CUBE.edge, U8.CUBE.piece);
  assert.equal(c.n, 1000);
  printed(c.before, 6, 'one cube');
  printed(c.area, 60, 'cut cubes');
  slips(60, [[0.06, 'area'], [6, 'before']], {dp: 0});
  assert.equal(S.place(U8.SUCROSE, 20, U8.TEA.sugar), 'below');  // the model tea is far from saturated
  const su = T => S.at(U8.SUCROSE, T), A = (E, e) => S.cubeArea(E, e).area;
  // reading: worked examples
  printed(A(2, 0.5), 96, 'we2'); slips(96, [[1.5, 'area'], [24, 'before'], [1536, 'count']], {tol: 0.5});
  printed(A(3, 1), 162, 'we3'); slips(162, [[6, 'area'], [54, 'before'], [1458, 'count']], {tol: 0.8});
  const jar20 = S.dissolve(250, su(20), {T: 20, stir: 1, n: 1000}), jar40 = S.dissolve(250, su(40), {T: 40, stir: 1, n: 1000});
  assert.equal(jar20.why, 'saturated'); printed(jar20.final, 203.9, 'we4'); printed(jar20.left, 46.1, 'we4 left');
  printed(jar40.final - jar20.final, 34.2, 'we5'); printed(jar40.left, 11.9, 'we5 left'); slips(34.2, [[238.1, 'diff'], [203.9, 'diff']], {tol: 0.2});
  const lump = S.dissolve(5, su(20), {T: 20}), grains = S.dissolve(5, su(20), {T: 20, n: 1000});
  printed(lump.tEnd, 41, 'we6 lump'); printed(grains.tEnd, 4.1, 'we6 grains'); printed(lump.tEnd / grains.tEnd, 10, 'we6');
  slips(10, [[36.9, 'times'], [0.1, 'ratio']], {tol: 0.2});
  printed(su(0) - 5, 174.2, 'we7'); printed(300 * 100 / 150, 200, 'we8'); slips(200, [[300, 'scale'], [450, 'scaleInv']], {tol: 0.5});
  printed(90 - su(30) * 0.4, 2.2, 'we9'); slips(2.2, [[5.5, 'per100'], [87.8, 'stays']], {tol: 0.1});
  // every model glass ends at the 5 g added; stirring and grains change only the time; temperature orders the times
  const g = (T, o) => S.dissolve(5, su(T), Object.assign({T}, o));
  for (const T of [0, 20, 80]) { const a = g(T, {}), b = g(T, {stir: 1, n: 1000}); assert.equal(a.why, 'ran out'); assert.equal(a.final, 5); assert.ok(b.tEnd < a.tEnd); }
  assert.ok(g(80, {}).tEnd < g(20, {}).tEnd && g(20, {}).tEnd < g(0, {}).tEnd);
  // items
  printed(A(1, 0.5), 12, 'r5'); printed(A(2, 1), 48, 's3'); printed(A(1, 0.25) / 6, 4, 's4');
  assert.equal(S.place(U8.SUCROSE, 40, 130 * 100 / 50), 'above');
  const r11 = S.dissolve(200, su(0), {T: 0, stir: 1, n: 1000}); assert.equal(r11.why, 'saturated'); printed(r11.left, 20.8, 'r11');
  // missions: How much it can hold
  const J = (gg, T) => S.dissolve(gg, su(T), {T, stir: 1, n: 1000});
  assert.equal(J(150, 0).why, 'ran out'); printed(J(150, 0).final, 150, 'h-1'); printed(su(0) - 150, 29.2, 'h-1 room'); slips(150, [[179.2, 'notAll']], {tol: 0.5});
  assert.equal(J(200, 10).why, 'saturated'); printed(J(200, 10).final, 190.5, 'h-2'); printed(J(200, 10).left, 9.5, 'h-2 left'); slips(190.5, [[200, 'capped']], {tol: 0.5});
  assert.equal(J(260, 30).why, 'saturated'); printed(J(260, 30).final, 219.5, 'h-3'); slips(219.5, [[260, 'capped']], {tol: 0.5});
  assert.equal(J(230, 40).why, 'ran out'); printed(J(230, 40).final, 230, 'h-4'); slips(230, [[238.1, 'notAll']], {tol: 0.5});
  assert.ok(su(30) < 230 && su(50) > 230);
  assert.equal(J(280, 50).why, 'saturated'); printed(J(280, 50).final, 260.4, 'h-5'); printed(J(280, 50).left, 19.6, 'h-5 left'); slips(260.4, [[280, 'capped']], {tol: 0.5});
  printed(su(50) - su(40), 22.3, 'h-5 cooling');
  const un = S.dissolve(300, su(60), {T: 60, stir: 0, n: 1000}), st = J(300, 60); printed(un.final, 287.3, 'h-6'); printed(un.left, 12.7, 'h-6 left'); assert.ok(un.tEnd > st.tEnd); slips(287.3, [[300, 'capped']], {tol: 0.5});
  // missions: Cut it finer
  const c1 = S.cubeArea(3, 0.5); assert.equal(c1.n, 216); printed(c1.area, 324, 'c-1'); printed(S.cubeArea(3, 0.3).area, 540, 'c-1 3 mm'); slips(324, [[1.5, 'area'], [54, 'before'], [11664, 'count']], {tol: 1.6});
  const c2 = S.cubeArea(15, 2.5); assert.equal(c2.n, 216); printed(c2.area, 8100, 'c-2'); slips(8100, [[81, 'mm2'], [810, 'lenArea'], [37.5, 'area']], {tol: 40});
  const c3 = S.pieceArea(1.0 * 1.0 * 0.5, 0.1); assert.equal(c3.n, 500); printed(c3.area, 30, 'c-3'); slips(30, [[0.06, 'area'], [4, 'before'], [2000, 'count']], {tol: 0.15});
  printed(S.cubeArea(1, 0.01).area / 6, 100, 'c-4'); printed(10 / Math.cbrt(100), 2.15, 'c-4 slip'); printed(S.cubeArea(1, 0.1).area / 6, 10, 'c-4 n2 slip'); slips(0.1, [[2.15, 'pieces'], [0.01, 'unitLen'], [1, 'nSquared']], {tol: 0.005});
  printed(240 - su(20), 36.1, 'f-4');
});

test('8.5 solubility rules and precipitates', () => {
  // the three worked precipitates: 1.00 g of the first reactant, the other in excess
  const yieldOf = (a, b, solid) => {
    const p = S.precipitation(a, b), co = Array.from(p.coefs);
    const i = p.products.findIndex(x => x.f === solid);
    assert.ok(i >= 0 && p.products[i].soluble === false, `${solid} precipitates`);
    return 1.00 / mm(a) * co[2 + i] / co[0] * mm(solid);
  };
  printed(yieldOf('AgNO3', 'NaCl', 'AgCl'), 0.844, 'AgCl from 1.00 g AgNO3');
  printed(yieldOf('CaCl2', 'Na2CO3', 'CaCO3'), 0.902, 'CaCO3 from 1.00 g CaCl2');
  printed(yieldOf('BaCl2', 'Na2SO4', 'BaSO4'), 1.121, 'BaSO4 from 1.00 g BaCl2');
  slips(0.844, [[1.00, 'grams'], [1.00 / mm('AgNO3') * mm('NaCl'), 'mmion']]);
  // silver chloride, about 0.002 g per liter (Honors box: from Ksp)
  const ag = Math.sqrt(U8.KSP.AgCl) * mm('AgCl');
  printed(ag, 0.002, 'AgCl g/L');
  assert.ok(!('CaSO4' in U8.KSP));
  // hard water
  assert.equal(U8.hardClass(U8.EDWARDS.hardness), 'very hard');
  assert.equal(U8.hardClass(60), 'soft');
  assert.equal(U8.hardClass(150), 'hard');
  // soap scum: calcium stearate is outside the table, so a page says so instead of using a rule
  assert.equal(S.solubility('Ca(C17H35CO2)2').soluble, null);
  for (const f of ['CaCO3', 'CaSO4', 'Mg(OH)2']) assert.equal(S.solubility(f).soluble, false, f);
  // Lesson 8.5 pages: hardness from SAWS (2012), each Ca2+ or Mg2+ counted as one CaCO3
  assert.deepEqual([U8.SAWS.low, U8.SAWS.high], [198, 316]);
  assert.equal(U8.hardClass(U8.SAWS.low), 'very hard'); assert.ok(80 >= U8.SAWS.Ca[0] && 80 <= U8.SAWS.Ca[1], 'd-3 calcium inside the SAWS range');
  printed(0.30 / mm('NaC17H35CO2'), 0.000979, 'd-2 stearate'); printed(0.30 / mm('NaC17H35CO2') / 2, 0.000489, 'd-2 Ca2+ it takes'); assert.ok(0.0400 / mm('Ca') > 0.30 / mm('NaC17H35CO2') / 2, 'd-2: the soap runs out first');
  printed(U8.hardMmol(316), 3.157, 'd-1'); slips(3.157, [[316 / mm('Ca'), 'mmion'], [mm('CaCO3') / 316, 'ratio']], {tol: 0.016});
  printed(U8.hardMmol(100), 1.00, 'reading 100 mg/L'); printed(1.50 * mm('CaCO3'), 150, 'r11');
  assert.equal(U8.hardClass(150), 'hard'); assert.equal(U8.hardClass(100), 'moderately hard'); assert.equal(U8.hardClass(250), 'very hard');
  // reading: the solubility calls of the worked examples and items
  const sol = {PbSO4: false, 'Mg(OH)2': false, '(NH4)3PO4': true, FeS: false, K2CO3: true, NH4Cl: true, 'Ca(NO3)2': true, K3PO4: true,
    MgSO4: true, SrSO4: false, Ag2SO4: false, ZnS: false, K2S: true, CaCl2: true, CaCO3: false, 'Ca3(PO4)2': false, CaSO4: false, AgI: false, PbCrO4: false,
    KI: true, NaI: true, NH4I: true, '(NH4)2CO3': true, ZnCO3: false, Ag2CO3: false, MgCO3: false, FePO4: false, 'Mg3(PO4)2': false,
    // missions: "Which rule decides", and d-4's acetate
    CuSO4: true, 'Ba(OH)2': true, PbBr2: false, Na2S: true, 'Fe(NO3)3': true, MgF2: false, 'Ca(C2H3O2)2': true};
  for (const [f, s] of Object.entries(sol)) assert.equal(S.solubility(f).soluble, s, f);
  const rowOf = {CuSO4: 4, 'Ba(OH)2': 6, PbBr2: 1, Na2S: 0, 'Fe(NO3)3': 3, MgF2: 2};
  for (const [f, row] of Object.entries(rowOf)) assert.equal(S.solubility(f).row, row, f);
  // reactions of the reading and the missions: which product is solid, or none
  const solid = (a, b) => { const p = S.precipitation(a, b); const s = p.products.find(x => x.state === 's'); return s ? s.f : null; };
  const rx = [['Pb(NO3)2', 'KI', 'PbI2'], ['MgCl2', 'Na2CO3', 'MgCO3'], ['CaCl2', 'NaNO3', null], ['Sr(NO3)2', 'Na2SO4', 'SrSO4'],
    ['MgCl2', 'K3PO4', 'Mg3(PO4)2'], ['FeCl3', 'Na3PO4', 'FePO4'], ['KBr', 'AgNO3', 'AgBr'], ['AgNO3', 'KCl', 'AgCl'],
    ['Zn(NO3)2', 'K2S', 'ZnS'], ['SrCl2', 'K2SO4', 'SrSO4'], ['NH4Cl', 'KBr', null], ['Ca(NO3)2', 'K3PO4', 'Ca3(PO4)2'], ['ZnCl2', 'Na2CO3', 'ZnCO3'], ['Pb(NO3)2', 'K2CrO4', 'PbCrO4'],
    ['AgNO3', 'KI', 'AgI'], ['LiCl', 'Mg(NO3)2', null], ['Li2SO4', 'Sr(NO3)2', 'SrSO4'], ['K2CO3', 'MgCl2', 'MgCO3'],
    ['NaBr', 'AgNO3', 'AgBr'], ['AgNO3', 'NaCl', 'AgCl'], ['BaCl2', 'Na2SO4', 'BaSO4'], ['KNO3', 'NaCl', null], ['CaCl2', 'Na2CO3', 'CaCO3']];
  for (const [a, b, s] of rx) assert.equal(solid(a, b), s, a + ' + ' + b);
  assert.deepEqual(Array.from(S.precipitation('MgCl2', 'K3PO4').coefs), [3, 2, 1, 6]);
  assert.equal(JSON.stringify(Array.from(S.precipitation('AgNO3', 'KCl').spectators).sort()), '["K+","NO3-"]');
  assert.equal(JSON.stringify(Array.from(S.precipitation('FeCl3', 'Na3PO4').spectators).sort()), '["Cl-","Na+"]');
  // the well plate: 12 solids of 16
  const plate = []; for (const a of ['AgNO3', 'Ba(NO3)2', 'Zn(NO3)2', 'Pb(NO3)2']) for (const b of ['NaI', 'Na2CO3', 'Na3PO4', 'NaF']) plate.push(solid(a, b));
  assert.equal(plate.filter(Boolean).length, 12);
  assert.equal(JSON.stringify(plate.filter((s, i) => !s).length), '4');
  // the plate shows none of the missions' solids or compounds
  for (const f of ['AgCl', 'BaSO4', 'CaCO3', 'PbBr2', 'MgF2', 'CuSO4', 'Ba(OH)2', 'Na2S', 'Fe(NO3)3']) assert.ok(!plate.includes(f), f);
  // reading masses
  printed(2.00 / mm('KBr') * mm('AgBr'), 3.16, 'we10');
  const caP = 1.64 / mm('Na3PO4') / 2 * mm('Ca3(PO4)2'); printed(caP, 1.551, 'we11');
  slips(1.551, [[1.64 / mm('Na3PO4') * mm('Ca3(PO4)2'), 'coef'], [1.64 / mm('Na3PO4') * 2 * mm('Ca3(PO4)2'), 'coefInv'],
    [1.64 / mm('Na3PO4') / 2, 'mmPpt'], [1.64 / mm('Na3PO4') / 2 * mm('Na3PO4'), 'mmPpt']], {tol: 0.008});
  printed(1.64 / mm('Na3PO4'), 0.01000, 'we11 moles'); printed(1.70 / mm('AgNO3'), 0.01001, 'we12 moles'); printed(0.01001 / 2, 0.005005, 'we12 half');
  printed(0.0100 * mm('PbI2'), 4.61, 'r10 distractor'); assert.equal(U8.hardClass(170), 'hard');
  const ag2 = 1.70 / mm('AgNO3') / 2 * mm('Ag2CO3'); printed(ag2, 1.380, 'we12');
  slips(1.380, [[1.70 / mm('AgNO3') * mm('Ag2CO3'), 'coef'], [1.70 / mm('AgNO3') * 2 * mm('Ag2CO3'), 'coefInv'],
    [1.70 / mm('AgNO3') / 2, 'mmPpt'], [1.70 / mm('AgNO3') / 2 * mm('AgNO3'), 'mmPpt']], {tol: 0.007});
  printed(0.0100 * mm('AgCl'), 1.43, 's7');
  // Honors: Ksp to grams per liter
  printed(Math.sqrt(U8.KSP.AgCl) * mm('AgCl'), 0.0018, 'AgCl'); assert.ok(!('BaSO4' in U8.KSP));
  printed(Math.cbrt(U8.KSP.PbI2 / 4) * mm('PbI2'), 0.70, 'PbI2');
  printed(Math.sqrt(6.1e-5) * mm('CaSO4') / (1480 / mm('SO4') * mm('CaSO4') / 1000), 0.51, 'CaSO4 simple Ksp about half');
  printed(1480 / mm('SO4') * mm('CaSO4') / 1000, 2.1, 'CaSO4 g/L from Hem');
  // missions: moles from 1.00 g, and the precipitate masses
  printed(1 / mm('AgNO3'), 0.005887, 'p-1'); slips(0.005887, [[1.00, 'grams'], [1 / mm('NaCl'), 'mmion'], [mm('AgNO3'), 'ratio']], {tol: 0.00003});
  printed(1 / mm('BaCl2'), 0.004802, 'p-2'); slips(0.004802, [[1.00, 'grams'], [1 / mm('Na2SO4'), 'mmion'], [mm('BaCl2'), 'ratio']], {tol: 0.000025});
  printed(2 / mm('KNO3'), 0.01978, 'p-3'); slips(0.01978, [[1 / mm('KNO3'), 'total'], [1.00, 'grams'], [2 / mm('NaCl'), 'mmion']], {tol: 0.0001});
  printed(2 / mm('CaCl2'), 0.01802, 'p-4'); slips(0.01802, [[1 / mm('CaCl2'), 'sub'], [1.00, 'grams'], [2 / mm('Na2CO3'), 'mmion']], {tol: 0.00009});
  printed(1 / mm('NaCl') * mm('AgCl'), 2.45, 'p-1 distractor'); printed(mm('AgNO3') / mm('AgCl'), 1.19, 'p-1 distractor');
  printed(1 / mm('BaCl2') * mm('BaSO4'), 1.12, 'p-2'); printed(1 / mm('Na2SO4') * mm('BaSO4'), 1.64, 'p-2 distractor'); printed(mm('BaCl2') / mm('BaSO4'), 0.892, 'p-2 distractor');
  printed(1 / mm('Na2CO3') * mm('CaCO3'), 0.944, 'p-4 distractor'); printed(mm('CaCl2') / mm('CaCO3'), 1.11, 'p-4 distractor');
  const st = 0.0400 / mm('Ca') * mm('Ca(C17H35CO2)2'); printed(st, 0.6058, 'd-2');
  slips(0.6058, [[0.0400 / mm('Ca') * mm('NaC17H35CO2'), 'mmion'], [0.0400 * mm('Ca(C17H35CO2)2'), 'grams'], [0.0400 / mm('Ca'), 'mmPpt']], {tol: 0.003});
  const sc = 150 * 0.080 / mm('Ca') * mm('CaCO3'); printed(sc, 29.97, 'd-3');
  printed(150 * 0.080 / mm('Ca'), 0.2994, 'd-3 moles');
  slips(29.97, [[12.0, 'ionMass'], [sc * 1000, 'mg'], [0.080 / mm('Ca') * mm('CaCO3'), 'perL']], {tol: 0.15});
  printed(1 / mm('Na2CO3·10H2O'), 0.003495, 'd-4'); slips(0.003495, [[1 / mm('Na2CO3'), 'hydrate'], [1.00, 'grams']], {tol: 0.00002});
});

test('8.6 molarity and dilution', () => {
  const mL = v => ({v, u: 'mL'});
  // the volume of a solution: 1.000 mol NaCl in 1.000 kg of water (USGS Bulletin 1421-C, Table 1, 1.0 molal, 25 °C)
  const n = U8.NACL1M, Vsol = (n.g + 1000 * n.kgWater) / n.rho;
  printed(Vsol, 1021, 'mL of solution'); printed(Vsol / 1000, 1.02, 'L of solution'); printed(1 / (Vsol / 1000), 0.979, 'molarity');
  // reading, worked examples: molarity from moles
  printed(S.molarity(0.250, mL(500.0)), 0.500, 'we1');
  printed(S.molarity(0.0420, mL(300.0)), 0.140, 'we2'); slips(0.140, [[0.000140, 'mL'], [300.0 / 0.0420 / 1000, 'ratio']], {tol: 0.0007});
  printed(S.molarity(0.0150, mL(75.0)), 0.200, 'we3'); slips(0.200, [[0.000200, 'mL'], [75.0 / 0.0150 / 1000, 'ratio']], {tol: 0.001});
  // from mass
  printed(S.fromMass(7.46, 'KCl', mL(250.0)), 0.400, 'we4');
  printed(S.fromMass(9.01, 'C6H12O6', mL(250.0)), 0.200, 'we5'); slips(0.200, [[9.01 / 0.25, 'grams'], [0.000200, 'mL'], [9.01 / mm('C6H12O6'), 'noVol']], {tol: 0.001});
  printed(S.fromMass(3.55, 'Na2SO4', mL(100.0)), 0.250, 'we6'); slips(0.250, [[35.5, 'grams'], [0.000250, 'mL'], [3.55 / mm('Na2SO4'), 'noVol']], {tol: 0.00125});
  // mass needed, a hydrate included
  printed(S.massFor(0.150, mL(250.0), 'KNO3'), 3.79, 'we7');
  printed(S.massFor(0.0500, mL(250.0), 'MgSO4·7H2O'), 3.081, 'we8');
  slips(3.081, [[S.massFor(0.0500, mL(250.0), 'MgSO4'), 'hydrate'], [3081, 'mL'], [0.01250, 'molOnly']], {tol: 0.015});
  printed(S.massFor(0.100, mL(50.0), 'FeSO4·7H2O'), 1.390, 'we9');
  slips(1.390, [[S.massFor(0.100, mL(50.0), 'FeSO4'), 'hydrate'], [1390, 'mL'], [0.00500, 'molOnly']], {tol: 0.007});
  // ion molarities
  assert.deepEqual(Array.from(S.ionMolarities('Na2SO4', 0.25), x => x.M), [0.5, 0.25]);
  printed(S.particles('Na2SO4', 0.25), 0.75, 'we10 total');
  printed(S.ionMolarities('AlCl3', 0.150)[1].M, 0.450, 'we11'); slips(0.450, [[0.150, 'sub'], [0.600, 'allIons']], {tol: 0.002});
  printed(S.particles('(NH4)2SO4', 0.120), 0.360, 'we12'); slips(0.360, [[0.120, 'formula'], [0.240, 'sub'], [0.840, 'poly']], {tol: 0.0018});
  // dilutions
  printed(S.dilute({M1: 2.00, V1: 25.00, V2: 500.0}), 0.100, 'we13');
  printed(S.dilute({M1: 1.50, M2: 0.300, V2: 250.0}), 50.0, 'we14'); slips(50.0, [[1250, 'inverse'], [0.0500, 'toML']], {tol: 0.25});
  const sr = S.serial(1.00, [[10.00, 100.0], [10.00, 250.0]]);
  printed(sr[1], 0.00400, 'we15'); slips(0.00400, [[0.100, 'oneStep'], [0.0400, 'oneStep']], {tol: 0.00002});
  // the fluoride chain (EPA 9214, 5.8 and 5.9; the course's standards)
  const F = U8.FLUORIDE;
  printed(F.stock.gNaF * 1000 * mm('F') / mm('NaF') / (F.stock.mL / 1000), 1000, 'EPA stock, mg/L of F-');
  const mid = S.dilute({M1: F.stock.mgL, V1: F.steps[0].take, V2: F.steps[0].to});
  assert.equal(mid, F.standards.from);
  assert.deepEqual(Array.from(F.standards.take, v => String(r(S.dilute({M1: mid, V1: v, V2: F.standards.to}), 2))), ['1.00', '2.00', '4.00']);
  assert.equal(chem.roundSig(S.mgLtoM(1000, 'F'), 3), '0.0526');
  assert.equal(chem.roundSig(S.mgLtoM(4.00, 'F'), 3), '0.000211');
  assert.equal(F.atOrAbove, 16); assert.equal(F.wells, 48);
  // reading items
  printed(S.fromMass(2.98, 'KCl', mL(200.0)), 0.200, 'r2');
  printed(S.ionMolarities('Al(NO3)3', 0.20)[1].M, 0.60, 'r6'); printed(0.20 * 3 * 4, 2.4, 'r6 nitrate split');
  printed(S.particles('K3PO4', 0.050), 0.20, 'r7');
  printed(S.dilute({M1: 0.600, V1: 50.0, V2: 200.0}), 0.150, 'r9'); printed(0.600 * 50 / 150, 0.200, 'r9 water added');
  printed(S.dilute({M1: 100, V1: 3.00, V2: 100.0}), 3.00, 'r10'); printed(100 * 3.00 / 97.0, 3.09, 'r10 water added');
  // missions: Make the standard
  printed(S.moles(0.250, mL(250.0)), 0.0625, 'm-1'); printed(S.massFor(0.250, mL(250.0), 'NaNO3'), 5.31, 'm-1 grams'); slips(0.0625, [[62.5, 'mL']], {tol: 0.0003});
  printed(S.fromMass(8.30, 'KI', mL(500.0)), 0.1000, 'm-2'); slips(0.1000, [[16.6, 'grams'], [0.0001, 'mL']], {tol: 0.0005});
  printed(S.massFor(0.100, mL(100.0), 'ZnSO4·7H2O'), 2.88, 'm-3 recipe');
  printed(S.massFor(0.100, mL(100.0), 'ZnSO4'), 1.614, 'm-3');
  slips(1.614, [[2.875, 'anhydrous'], [1614, 'mL'], [0.0100, 'molOnly']], {tol: 0.008});
  const naf = 1000 / 1000 * (100.0 / 1000) * mm('NaF') / mm('F');   // g of NaF for 100.0 mL of 1,000 mg/L F-
  printed(naf, 0.2210, 'm-4'); slips(0.2210, [[0.1000, 'ionMass'], [221.0, 'mg'], [2.210, 'perL']], {tol: 0.0011});
  printed(S.massFor(0.0500, mL(500.0), 'MgCl2'), 2.380, 'm-5'); slips(2.380, [[4.760, 'subInv'], [0.02500, 'molOnly'], [2380, 'mL']], {tol: 0.012});
  printed(5.95 / mm('KBr'), 0.05000, 'm-6'); slips(0.05000, [[5.95, 'grams']], {tol: 0.00025});
  // missions: Molarity
  const sal = S.fromMass(U8.SALINE.gL, 'NaCl', 1);
  printed(sal, 0.154, 'saline'); slips(0.154, [[9.0, 'grams'], [0.000154, 'mL'], [0.9 / 58.44, 'per100mL']], {tol: 0.0045}); assert.ok(S.judge(0.15, 0.154, {tol: 0.0045}).ok);
  const hy = S.massFor(U8.CUSO4.M, mL(U8.CUSO4.mL), U8.CUSO4.hydrate);
  const an = S.massFor(U8.CUSO4.M, mL(U8.CUSO4.mL), U8.CUSO4.anhydrous);
  printed(hy, 6.242, 'CuSO4·5H2O'); printed(an, 3.990, 'CuSO4');
  slips(6.242, [[3.990, 'hydrate'], [6242, 'mL'], [0.02500, 'molOnly']], {tol: 0.031});
  slips(0.20, [[0.10, 'sub'], [0.30, 'allIons']], {dp: 2});
  printed(S.mgLtoM(8.3, 'F') * 1e4, 4.37, 'well sample, 1e-4 M');
  slips(S.mgLtoM(8.3, 'F'), [[S.mgLtoM(8.3, 'NaF'), 'mmion'], [8.3 / mm('F'), 'mg']], {tol: 0.000004}); assert.ok(S.judge(0.00044, 0.0004369, {tol: 0.000004}).ok);
  // missions: Dilutions
  printed(S.dilute({M1: 2.50, M2: 0.150, V2: 500.0}), 30.0, 'd-1'); slips(30.0, [[2.50 * 500.0 / 0.150, 'inverse'], [0.0300, 'toML']], {tol: 0.15});
  printed(S.dilute({M1: 0.600, V1: 15.00, V2: 100.0}), 0.0900, 'd-2'); slips(0.0900, [[0.600 * 15 / 85, 'added'], [4.00, 'inverse']], {tol: 0.00045});
  const d3 = S.serial(3.00, [[5.00, 250.0], [10.00, 100.0]]);
  printed(d3[0], 0.0600, 'd-3 step 1'); printed(d3[1], 0.00600, 'd-3'); slips(0.00600, [[0.0600, 'oneStep']], {tol: 0.00003});
  printed(S.dilute({M1: U8.ACIDRULE.hclM, V1: 20.00, V2: 250.0}), 0.960, 'd-4');
  slips(0.960, [[150, 'inverse'], [12 * 20 / 230, 'added']], {tol: 0.005}); assert.ok(S.judge(0.96, 0.960, {tol: 0.005}).ok);
  // the reading models offer no mission compound
  const MISSION = ['NaNO3', 'KI', 'ZnSO4', 'MgCl2', 'KBr', 'NaCl', 'CuSO4', 'CaCl2', 'NaF', 'NH4Cl', 'HCl'];
  const sims = fs.readFileSync(path.join(__dirname, '..', U, 'lessons/86/sims.js'), 'utf8');
  const solver = /const SOLUTES=\[([^\]]*)\]/.exec(sims)[1], bench = /const STOCKS=\[([^\]]*)\]/.exec(sims)[1];
  for (const f of MISSION) for (const list of [solver, bench]) assert.ok(!new RegExp(`f:'${f.replace(/[()]/g, '\\$&')}['·]`).test(list), f);
});

test('the case file: scale at the desalination plant', () => {
  const b = U8.CASE.brine, f = U8.CASE.feed;
  // File 1: what is in the brine
  const M = k => S.mgLtoM(b[k], k);
  printed(M('Cl'), 0.172, 'Cl-');
  printed(M('Na'), 0.148, 'Na+');
  printed(sig(M('Ca'), 3), 0.0180, 'Ca2+');
  slips(0.172, [[b.Cl / mm('Cl'), 'mg'], [b.Cl / 1000 / mm('Na'), 'mmion']]);
  assert.equal(Math.round(M('Na') / M('Ca')), 8);
  assert.equal(Math.round(M('Cl') / M('SO4')), 12);
  // File 2: the conductivity log
  const A = b.TDS / b.EC;
  printed(A, 0.621, 'TDS per µS/cm');
  assert.ok(A > U8.CASE.hemRatio[0] && A < U8.CASE.hemRatio[1]);
  assert.equal(sig(U8.CASE.setPoint * A, 3), 34100);
  printed(b.SiO2 / b.TDS * 100, 1.14, 'silica, % of TDS');
  slips(0.621, [[b.EC / b.TDS, 'ratio']]);
  // File 3: how concentrated the brine gets
  printed(S.cf(U8.CASE.plant.recovery), 5.00, 'CF at 80%');
  slips(5.00, [[0.80, 'recovery']], {dp: 2});
  printed(f.Ca * S.cf(0.80), 735, 'predicted Ca');
  printed((f.Ca * S.cf(0.80) - b.Ca) / (f.Ca * S.cf(0.80)) * 100, 1.8, 'measured is lower by');
  printed(S.cf(0.35), 1.54, 'second stage at 35%');
  const ca2 = b.Ca * S.cf(0.35);
  printed(ca2, 1111, 'Ca after the second stage');
  printed(sig(S.mgLtoM(ca2, 'Ca'), 3), 0.0277, 'Ca after the second stage, M');
  const run74 = U8.CASE.runs[2];
  assert.equal(sig(run74.fedTDS * S.cf(run74.r), 3), 36900);
  printed((run74.fedTDS * S.cf(run74.r) - run74.brineTDS) / (run74.fedTDS * S.cf(run74.r)) * 100, 7, 'measured less by, %');
  // File 4: will gypsum form?
  const lim = k => S.mgLtoM(U8.CASE.hemSO4[k], 'SO4') * mm('CaSO4');
  printed(lim('pure'), 2.10, 'gypsum limit, pure water');
  printed(lim('salty'), 2.55, 'gypsum limit, salty water');
  const ions = {'Ca2+': M('Ca'), 'SO42-': M('SO4')};
  const most = rr => S.maxSalt('CaSO4', {'Ca2+': ions['Ca2+'] * S.cf(rr), 'SO42-': ions['SO42-'] * S.cf(rr)});
  assert.equal(most(0).limiting, 'SO42-');
  printed(sig(M('SO4'), 3), 0.0147, 'sulfate, M');
  printed(most(0).g, 2.00, 'CaSO4 possible in the brine');
  printed(most(0.35).g, 3.07, 'at 35%');
  printed(most(0.48).g, 3.84, 'at 48%');
  printed(most(0.74).g, 7.69, 'at 74%');
  slips(2.00, [[M('Ca') * mm('CaSO4'), 'excess']]);
  // Hem's limits are for water far less salty than the brine, so the page compares, and never says the 35% brine is supersaturated
  assert.equal(Math.round((b.Na + b.Cl) / 100) * 100, 9500);
  assert.ok(b.Na + b.Cl > 3 * U8.CASE.hemNaCl);
  // File 2's chart: the 48% run's feed and brine
  const r48 = U8.CASE.run48;
  printed(r48.brine.TDS / r48.brine.EC, 0.658, 'pilot brine, TDS per µS/cm');
  printed(r48.feed.TDS / r48.feed.EC, 0.653, 'pilot feed, TDS per µS/cm');
  // File 3's table: the model from the July sample against the 2010 averages, % high
  const hi = k => (f[k] * S.cf(0.80) - b[k]) / (f[k] * S.cf(0.80)) * 100;
  printed(hi('SO4'), 12, 'sulfate, model high by');
  printed(hi('Cl'), 24, 'chloride, model high by');
  // File 5: cooling the feed tank. The table prints gypsum to 3 decimals and KNO3 to 1; the answers use the printed values
  printed(U8.gypsum(10), 2.072, 'gypsum limit at 10 °C');
  printed(U8.gypsum(25), 2.098, 'at 25 °C');
  printed(U8.gypsum(26), 2.097, 'at 26 °C');
  printed(U8.gypsum(39), 2.062, 'at 39 °C');
  const gRise = (2.097 - 2.062) / 2.062 * 100;
  printed(gRise, 1.7, 'gypsum limit rises on cooling, %');
  assert.ok(gRise < 2);
  slips(gRise, [[2.097 - 2.062, 'pct']], {tol: 0.05});
  for (const v of [1.7, 1.69, 1.70]) assert.ok(S.judge(v, gRise, {tol: 0.05}).ok, `accepts ${v}`);
  printed(S.at(U8.CURVES.KNO3, 26), 40.1, 'KNO3 at 26 °C');
  printed(S.at(U8.CURVES.KNO3, 39), 61.2, 'KNO3 at 39 °C');
  const kFall = (61.2 - 40.1) / 61.2 * 100;
  printed(kFall, 34.5, 'KNO3 falls on cooling, %');
  slips(kFall, [[61.2 - 40.1, 'pct'], [(61.2 - 40.1) / 40.1 * 100, 'base']], {dp: 1});
  assert.ok(U8.logKanh(80) < U8.logKanh(25));  // anhydrite is less soluble when hot
  // File 6: checking a brine sample
  const s = U8.CASE.sample;
  const M1 = S.dilute({M2: s.M2, V2: s.V2, V1: s.V1});
  printed(M1, 0.02670, 'brine Ca, M');
  printed(S.MtoMgL(M1, 'Ca'), 1070, 'brine Ca, mg/L');
  // the fictional reading sits a few percent below File 3's model, so the evidence's 1,111 does not answer the task
  const below = (ca2 - S.MtoMgL(M1, 'Ca')) / ca2 * 100;
  assert.ok(below > 2 && below < 7, `sample is ${below}% below the model`);
  slips(M1, [[s.M2 * s.V1 / s.V2, 'inverse'], [s.M2 * (s.V2 - s.V1) / s.V1, 'added']]);
  // each answer as the page prints it is accepted (item 82)
  for (const [v, ans] of [[0.172, M('Cl')], [0.148, M('Na')], [0.0180, M('Ca')], [0.621, A], [34100, U8.CASE.setPoint * A], [1.14, b.SiO2 / b.TDS * 100],
    [5.00, S.cf(0.80)], [735, f.Ca * S.cf(0.80)], [1111, ca2], [2.00, most(0).g], [3.07, most(0.35).g], [3.84, most(0.48).g], [0.0267, M1], [1070, S.MtoMgL(M1, 'Ca')]])
    assert.ok(S.judge(v, ans, {tol: S.tol(ans)}).ok, `${v} is accepted for ${ans}`);
  // the recommendation
  printed(S.overall(0.80, 0.35) * 100, 87, 'overall recovery, %');
  printed(U8.CASE.plant.brineMgd * 0.35, 1.2, 'brine turned into fresh water, Mgal/d');
});

test('glossary parts: every entry has a definition and a Spanish term, and no em dash', () => {
  const G = ctx.GLOSS;
  assert.ok(Object.keys(G).length >= 45);
  for (const [k, v] of Object.entries(G)) {
    assert.ok(v.d && v.es, k);
    assert.ok(!/—/.test(v.d), `${k}: em dash`);
  }
  for (const k of ['solution', 'solute', 'solvent', 'aqueous solution', 'electrolyte', 'nonelectrolyte', 'solubility',
    'saturated solution', 'supersaturated solution', 'solubility curve', 'rate of dissolving', 'net ionic equation',
    'spectator ion', 'hard water', 'molarity', 'dilution', 'stock solution']) assert.ok(G[k], k);
  for (let k = 1; k <= 6; k++) {
    const t = fs.readFileSync(path.join(__dirname, '..', U, `glossary-${k}.js`), 'utf8');
    assert.match(t, new RegExp(`^/\\* Unit 8 glossary, part ${k}: the terms of Lesson 8\\.${k} `));
    assert.ok(t.endsWith('});\n'));
  }
});

test('glossary: each term defined once, and every term a written lesson marks has an entry', () => {
  const seen = new Map();
  for (let k = 1; k <= 6; k++) {
    const t = fs.readFileSync(path.join(__dirname, '..', U, `glossary-${k}.js`), 'utf8');
    for (const [, key] of t.matchAll(/^ "([^"]+)":\{d:/gm)) {
      assert.ok(!seen.has(key), `"${key}" is defined in part ${seen.get(key)} and again in part ${k}`);
      seen.set(key, k);
    }
  }
  const dir = path.join(__dirname, '..', U, 'lessons');
  for (const code of fs.readdirSync(dir)) {
    const f = path.join(dir, code, 'reading.html');
    if (!fs.existsSync(f)) continue;
    for (const [, term] of fs.readFileSync(f, 'utf8').matchAll(/class="term" type="button" data-t="([^"]+)"/g))
      assert.ok(ctx.GLOSS[term], `lesson ${code}: no glossary entry for "${term}"`);
  }
});

test('every source a data set names is listed', () => {
  const keys = new Set(Object.keys(U8.SRC));
  const walk = o => {
    if (!o || typeof o !== 'object') return;
    if ('src' in o) for (const s of [].concat(o.src)) assert.ok(keys.has(s), `unknown source ${s}`);
    for (const v of Object.values(o)) if (v && typeof v === 'object' && v !== U8.SRC) walk(v);
  };
  walk(U8);
});
