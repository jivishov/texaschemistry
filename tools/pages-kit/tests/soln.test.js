// U2.soln, the kit's solution arithmetic. Run: node --test tools/pages-kit/tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load');
const ctx = load(['simkit', 'elements', 'chem', 'rxn', 'soln']);
const S = ctx.U2.soln;
// values made in the module's own context have that context's Array and Object: compare them as plain JSON
const J = x => JSON.parse(JSON.stringify(x));
const near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} is not within ${t} of ${b}`);

test('ions are read in every spelling a page uses', () => {
  for (const s of ['SO42-', 'SO4^2-', 'SO₄²⁻', 'SO4 2−']) assert.equal(S.ion(s).name, 'sulfate');
  for (const s of ['Ca2+', 'Ca^2+', 'Ca²⁺']) assert.equal(S.ion(s).name, 'calcium');
  assert.equal(S.ion('PO₄³⁻').z, -3);
  assert.equal(S.ionText('Hg22+'), 'Hg₂²⁺');
  assert.equal(S.ionText('Cl-', {html: true}), 'Cl<sup>−</sup>');
  assert.throws(() => S.ion('Xx+'));
});

test('formulas are built from ions and split back into them', () => {
  const cases = [['Al3+', 'SO42-', 'Al2(SO4)3'], ['NH4+', 'PO43-', '(NH4)3PO4'], ['Ca2+', 'PO43-', 'Ca3(PO4)2'],
    ['Hg22+', 'Cl-', 'Hg2Cl2'], ['Fe3+', 'OH-', 'Fe(OH)3'], ['Na+', 'Cl-', 'NaCl'], ['Ca2+', 'C2H3O2-', 'Ca(C2H3O2)2']];
  for (const [c, a, f] of cases) {
    assert.equal(S.compose(c, a).f, f);
    const x = S.split(f);
    assert.equal(x.cat.key, S.ion(c).key);
    assert.equal(x.an.key, S.ion(a).key);
  }
  assert.equal(S.split('FeCl3').cat.name, 'iron(III)');
  assert.equal(S.split('FeCl2').cat.name, 'iron(II)');
  assert.equal(S.split('CuSO4·5H2O').water, 5);
  assert.equal(S.split('NaCH3COO').an.name, 'acetate');
  assert.throws(() => S.split('C12H22O11'));
});

test('names and dissociation equations', () => {
  assert.equal(S.nameOf('CuSO4·5H2O'), 'copper(II) sulfate pentahydrate');
  assert.equal(S.nameOf('Pb(NO3)2'), 'lead(II) nitrate');
  assert.equal(S.dissociationText('CaCl2'), 'CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)');
  assert.equal(S.dissociationText('Al2(SO4)3'), 'Al₂(SO₄)₃(s) → 2Al³⁺(aq) + 3SO₄²⁻(aq)');
  assert.equal(S.dissociate('Na3PO4').total, 4);
});

test('the solubility rules follow OpenStax Table 4.1 row for row', () => {
  const want = {
    NaCl: [true, 0], KNO3: [true, 0], NH4Cl: [true, 0], Na2CO3: [true, 0], '(NH4)2S': [true, 0], LiOH: [true, 0],
    AgCl: [false, 1], PbI2: [false, 1], Hg2Cl2: [false, 1], CaCl2: [true, 1], CuBr2: [true, 1],
    CaF2: [false, 2], PbF2: [false, 2], FeF3: [false, 2], BaF2: [false, 2], ZnF2: [true, 2],
    'Ca(NO3)2': [true, 3], AgNO3: [true, 3], 'Pb(C2H3O2)2': [true, 3], 'Ca(HCO3)2': [true, 3], 'Ba(ClO3)2': [true, 3],
    CaSO4: [false, 4], BaSO4: [false, 4], Ag2SO4: [false, 4], SrSO4: [false, 4], PbSO4: [false, 4], CuSO4: [true, 4], MgSO4: [true, 4],
    CaCO3: [false, 5], 'Ca3(PO4)2': [false, 5], PbS: [false, 5], BaCrO4: [false, 5],
    'Mg(OH)2': [false, 6], 'Fe(OH)3': [false, 6], 'Ba(OH)2': [true, 6], 'Ca(OH)2': [false, 6]};
  for (const [f, [sol, row]] of Object.entries(want)) {
    const v = S.solubility(f);
    assert.equal(v.soluble, sol, f);
    assert.equal(v.row, row, f);
  }
  assert.equal(S.solubility('Ca(C17H35CO2)2').soluble, null);  // no row for stearate
  assert.match(S.ruleText('CaSO4'), /one of the exceptions, so it is insoluble\.$/);
  assert.match(S.ruleText('Ba(OH)2'), /one of the exceptions, so it is soluble\.$/);
  assert.match(S.ruleText('KNO3'), /follows the rule, so it is soluble\.$/);
});

test('precipitation: products, balanced equation, net ionic equation, spectators', () => {
  let p = S.precipitation('AgNO3', 'NaCl');
  assert.equal(p.reacts, true);
  assert.equal(p.equation.replace(/\u00a0/g, ' '), 'AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)');  // U2.rxn joins with no-break spaces
  assert.equal(p.net, 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)');
  assert.deepEqual(J(p.spectators).sort(), ['NO3-', 'Na+']);
  p = S.precipitation('Na3PO4', 'CaCl2');
  assert.equal(p.net, '3Ca²⁺(aq) + 2PO₄³⁻(aq) → Ca₃(PO₄)₂(s)');
  assert.deepEqual(J(p.coefs), [2, 3, 6, 1]);
  p = S.precipitation('KNO3', 'NaCl');
  assert.equal(p.reacts, false);
  assert.equal(p.net, null);
  assert.throws(() => S.precipitation('AgCl', 'NaNO3'));  // a reactant must be soluble
});

test('molarity, moles, mass needed, ion molarities', () => {
  near(S.liters({v: 250, u: 'mL'}), 0.25);
  near(S.molarity(0.50, {v: 250, u: 'mL'}), 2.0);
  near(S.moles(0.100, 0.250), 0.025);
  near(S.massFor(0.100, {v: 250.0, u: 'mL'}, 'CuSO4·5H2O'), 6.2419, 1e-4);
  near(S.massFor(0.100, 0.2500, 'CuSO4'), 3.9900, 1e-4);
  near(S.fromMass(9.0, 'NaCl', 1), 0.15400, 1e-5);
  const ions = S.ionMolarities('CaCl2', 0.10).map(x => [x.ion.key, x.M]);
  assert.deepEqual(J(ions.map(x => x[0])), ['Ca2+', 'Cl-']);
  near(ions[1][1], 0.20);
  near(S.particles('CaCl2', 0.10), 0.30);
  assert.throws(() => S.liters({v: 5}));
});

test('dilution solves for the one unknown; serial dilution; water added', () => {
  assert.throws(() => S.dilute({M1: 1, V2: 2}));
  near(S.dilute({M2: 0.001109, V2: 250.0, V1: 10.00}), 0.027725);
  near(S.dilute({M1: 2.0, M2: 0.50, V2: 250}), 62.5);
  near(S.dilute({M1: 2.0, V1: 62.5, M2: 0.50}), 250);
  near(S.dilute({M1: 100.0, V1: 10.00, V2: 100.0}), 10.0);
  const s = S.serial(1, [[10, 100], [10, 100], [10, 100]]);
  near(s[2], 0.001);
  near(S.waterAdded(10.00, 100.0), 90.0);
});

test('water-quality units and the membrane plant', () => {
  near(S.mgLtoM(722, 'Ca'), 0.0180149, 1e-7);
  near(S.MtoMgL(0.027725, 'Ca'), 1111.16, 0.01);
  near(S.cf(0.80), 5.0, 1e-12);
  near(S.cf(0.35), 1.53846, 1e-5);
  near(S.overall(0.80, 0.35), 0.87, 1e-12);
  const m = S.maxSalt('CaSO4', {'Ca2+': 0.0180, 'SO42-': 0.0147});
  assert.equal(m.limiting, 'SO42-');
  near(m.mol, 0.0147);
  assert.equal(S.maxSalt('Ag2SO4', {'Ag+': 0.010, 'SO42-': 0.010}).limiting, 'Ag+');
  near(S.maxSalt('Ag2SO4', {'Ag+': 0.010, 'SO42-': 0.010}).mol, 0.005);
});

test('reading a table by straight lines; placing a point; crystallizing on cooling', () => {
  const t = {T: [0, 10, 20], s: [10, 20, 40]};
  near(S.at(t, 15), 30);
  near(S.at(t, 0), 10);
  assert.ok(Number.isNaN(S.at(t, 25)));
  near(S.tempAt(t, 30), 15);
  near(S.tempAt(t, 10), 0);
  assert.ok(Number.isNaN(S.tempAt(t, 50)));
  assert.equal(S.place(t, 15, 25), 'below');
  assert.equal(S.place(t, 15, 31.5), 'on');
  assert.equal(S.place(t, 15, 33), 'above');
  assert.equal(S.place(t, 30, 33), null);
  near(S.crystallize(t, 20, 10), 20);
  near(S.crystallize(t, 20, 10, 50), 10);
  near(S.crystallize(t, 10, 20), 0);
  const pa = S.pieceArea(0.5, 0.1); assert.equal(pa.n, 500); near(pa.area, 30);
  /* the dissolving model: the trace ends at min(added, solubility), and every factor shortens the time */
  const d0 = S.dissolve(5, 200, {T: 20}), dS = S.dissolve(5, 200, {T: 20, stir: 1}), dH = S.dissolve(5, 200, {T: 50}), dG = S.dissolve(5, 200, {T: 20, n: 1000});
  assert.equal(d0.why, 'ran out'); near(d0.final, 5); assert.ok(dS.tEnd < d0.tEnd && dH.tEnd < d0.tEnd && dG.tEnd < d0.tEnd);
  near(d0.tEnd / dG.tEnd, 10); near(d0.tEnd / dS.tEnd, 4);
  const dx = S.dissolve(250, 200, {T: 20, stir: 1}); assert.equal(dx.why, 'saturated'); near(dx.final, 200); near(dx.left, 50);
  assert.ok(dx.pts.every((p, i, a) => !i || p[1] >= a[i - 1][1] - 1e-9) && dx.pts[dx.pts.length - 1][1] <= 200 + 1e-9);
  const c = S.cubeArea(1, 0.1);
  assert.equal(c.n, 1000);
  near(c.area, 60, 1e-9);
  near(c.before, 6);
});

test('judging: tolerance, and each listed slip is named', () => {
  near(S.tol(6.242), 0.03121, 1e-6);
  near(S.tol(10.0, 1), 0.05);
  assert.deepEqual(J(S.judge(6.24, 6.242)), {ok: true, kind: 'ok'});
  assert.equal(S.judge(3.99, 6.242, {wrong: [[3.990, 'hydrate']]}).kind, 'hydrate');
  assert.equal(S.judge(6242, 6.242, {wrong: [[6242, 'mL']]}).kind, 'mL');
  assert.equal(S.judge(1, 6.242, {wrong: [[3.990, 'hydrate']]}).kind, 'none');
  /* the window around a wrong value scales with that value: a small one does not catch every other small answer */
  assert.equal(S.judge(0.0218, 45.78, {tol: 0.3, wrong: [[0.0458, 'units'], [0.0218, 'ratio']]}).kind, 'ratio');
  assert.equal(S.judge(0.046, 45.78, {tol: 0.3, wrong: [[0.0458, 'units'], [0.0218, 'ratio']]}).kind, 'units');
  /* a wrong value rounded to two figures, as typed, still names its slip; a rounding of the answer itself does not */
  assert.equal(S.judge(0.27, 3.654, {tol: 0.05, wrong: [[0.274, 'ratio']]}).kind, 'ratio');
  assert.equal(S.judge(0.15, 6.833, {tol: 0.17, wrong: [[0.146, 'ratio']]}).kind, 'ratio');
  assert.equal(S.judge(0.92, 0.926, {tol: 0.005, wrong: [[0.894, 'addVol']]}).kind, 'none');
  assert.equal(S.judge(0.89, 0.926, {tol: 0.005, wrong: [[0.894, 'addVol']]}).kind, 'addVol');
  assert.equal(S.judge(NaN, 6.242).kind, 'none');
  assert.deepEqual(J(S.slips('12.3:mL|45.1:hydrate|x:y')), [[12.3, 'mL'], [45.1, 'hydrate']]);
  for (const k of ['mL', 'grams', 'mg', 'hydrate', 'anhydrous', 'mmion', 'sub', 'total', 'added', 'inverse', 'oneStep', 'water',
    'recovery', 'excess', 'read', 'oneTemp', 'per100', 'area', 'ratio', 'solute', 'subtract', 'addVol', 'mlAsG',
    'poly', 'allIons', 'units', 'convDir', 'formula', 'scale', 'room', 'axis', 'diff', 'pct', 'base', 'scaleInv', 'mix', 'allAdded', 'stays', 'before', 'count', 'mm2', 'lenArea', 'pieces', 'unitLen', 'times', 'capped', 'notAll', 'nSquared', 'coef', 'coefInv', 'mmPpt', 'ionMass', 'perL', 'molOnly', 'per100mL', 'toML', 'flask', 'noVol', 'subInv'])
    assert.ok(S.SLIP[k] && !/—/.test(S.SLIP[k]), k);
  assert.equal(S.fmtM(0.004927), '0.00493 M');
});
