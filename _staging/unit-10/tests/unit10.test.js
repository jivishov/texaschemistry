// Unit 10's data and every number its pages print, recomputed with U2.thermo and the course's molar masses. Each printed
// value is checked as printed (rounded the way the page rounds it), and each listed wrong path is checked to fall outside
// the answer's tolerance, so a page that lists it can name the slip.
// Run: bash _staging/unit-10/tools/preview.sh --qa   (or KIT=/path/to/tools/pages-kit node --test _staging/unit-10/tests/)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const load = require('./load');
const ctx = load(['simkit', 'elements', 'chem'],
  ['thermo.js', 'common.js'].concat([1, 2, 3, 4, 5].map(k => `glossary-${k}.js`)));
const {thermo: T, U10, chem} = ctx.U2;
const mm = f => chem.molarMass(f).g;
const r = (v, dp) => Number(chem.round(v, dp));
const sig = (v, n) => Number(chem.roundSig(v, n));
/* printed: v rounds to the printed value at its decimal places */
function printed(v, p, what) {
  const dp = (String(p).split('.')[1] || '').length;
  assert.equal(r(v, dp), p, `${what}: ${v} prints as ${r(v, dp)}, not ${p}`);
}
/* the answer, its tolerance and its wrong paths, as a page lists them */
function slips(ans, tol, wrong, what = '') {
  for (const [w, kind] of wrong) {
    assert.ok(T.SLIP[kind], `${what}: no feedback for slip ${kind}`);
    assert.ok(Math.abs(w - ans) > tol, `${what}: slip ${kind} (${w}) is inside the tolerance of ${ans}`);
    assert.equal(T.judge(w, ans, {tol, wrong}).kind, kind, `${what}: ${w} is not judged as ${kind}`);
  }
  assert.equal(T.judge(ans, ans, {tol, wrong}).ok, true);
}
module.exports = {T, U10, chem, mm, r, sig, printed, slips, ctx};

test('course molar masses', () => {
  const want = {H2O: 18.015, CH4: 16.043, C3H8: 44.097, C8H18: 114.232, C2H5OH: 46.069, H2: 2.016, NH4NO3: 80.043,
    KCl: 74.548, NaOH: 39.997, Fe: 55.845, C6H12O6: 180.156};
  for (const [f, g] of Object.entries(want)) printed(mm(f), g, f);
});

test('thermo arithmetic', () => {
  printed(T.q(800, 4.184, 64), 214221, 'OpenStax 5.1 example');
  printed(T.cFrom(6640, 348, 21.2), 0.900, 'OpenStax 5.2 aluminum');
  printed(T.mix([{m: 50.0, c: 0.449, T: 100.0}, {m: 100.0, c: 4.184, T: 22.0}]), 25.97, 'iron into water');
  printed(T.FtoK(120), 322.04, 'Texas high');
  printed(T.FtoK(-23), 242.59, 'Texas low');
  assert.equal(T.scaleDH(-890.8, 2), -1781.6);
  assert.equal(T.scaleDH(-285.8, 2, true), 571.6);
  printed(T.fuelPerGram(-890.8, 'CH4'), 55.53, 'methane per gram');
  printed(T.fuelPerGram(-2219.2, 'C3H8'), 50.33, 'propane per gram');
  const c = T.curve(100, -10, 110, U10.WATER);
  assert.equal(c.seg.map(s => s.kind).join(','), 'ice,melt,water,boil,steam');
  assert.equal(T.fmt(-2100.4, 2), '−2,100');
  assert.equal(T.fmt(1046.0, 3), '1,050');
  assert.equal(T.fmt(795.0, 3), '795');
});

test('glossary: every entry has a definition and a Spanish term', () => {
  for (const [k, v] of Object.entries(ctx.GLOSS)) assert.ok(v.d && v.es, k);
});
