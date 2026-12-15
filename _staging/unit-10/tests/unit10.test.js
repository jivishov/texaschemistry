// Unit 10's data and arithmetic, checked against the values the pages print (rounded the way the pages round them).
// Run: bash _staging/unit-10/tools/preview.sh --qa   (or KIT=/path/to/tools/pages-kit node --test _staging/unit-10/tests/)
const test = require('node:test');
const assert = require('node:assert/strict');
const {T, U10, mm, printed, ctx} = require('./helpers');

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
