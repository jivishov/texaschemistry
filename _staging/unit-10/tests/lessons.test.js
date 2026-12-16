// Every lesson's worked-example and mission answers, recomputed with U2.thermo, U2.U10 and the course's molar masses, and
// checked to lie within the tolerance each page accepts; every listed wrong path checked to lie outside it and to be
// judged as its own slip; items checked for exactly one key; every glossary term the readings use checked to exist.
// Run: bash _staging/unit-10/tools/preview.sh --qa   (or KIT=/path/to/tools/pages-kit node --test _staging/unit-10/tests/)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const {T, U10, chem, mm, slips, ctx} = require('./helpers');
const LES = path.resolve(__dirname, '..', 'src', 'unit10', 'lessons');
const LESSONS = ['10.1', '10.2', '10.3', '10.4', '10.5'];
// lesson folders follow Unit 8's naming: 10.1 lives in lessons/101
const dir = l => path.join(LES, l.replace('.', ''));
const read = (l, f) => fs.readFileSync(path.join(dir(l), f), 'utf8');
const run = (l, f) => vm.runInContext(read(l, f), ctx, {filename: path.join(dir(l), f)});
const pg = f => T.fuelPerGram(U10.COMB[f].dH, f);
const W = U10.WATER;

/* the reading's inputs, in page order: {id, ans, tol, wrong, slips} */
function inputs(l) {
  const html = read(l, 'reading.html'), out = [];
  for (const we of html.split(/<div class="we" id="/).slice(1)) {
    const id = we.slice(0, we.indexOf('"'));
    for (const m of we.matchAll(/<input[^>]*class="wein"[^>]*>/g)) {
      const a = k => (m[0].match(new RegExp(`data-${k}="([^"]*)"`)) || [])[1];
      out.push({id, ans: +a('ans'), tol: +a('tol'), wrong: (a('wrong') || '').split(',').filter(Boolean).map(Number),
        slips: T.slips(a('slips'))});
    }
  }
  return out;
}
/* the missions' numeric tasks: {id, ans, tol, wrong, slips (from the hidden .sslip span), span ans/tol} */
function nums(l) {
  ctx.window.MISSIONS = undefined;
  run(l, 'missions.js');
  const M = ctx.window.MISSIONS, out = [];
  for (const t of M.order) for (const c of M[t].cases) if (c.num) {
    const s = c.num.p.match(/class="sslip" hidden data-ans="([^"]*)" data-tol="([^"]*)" data-slips="([^"]*)"/);
    out.push({id: c.id, ans: c.num.ans, tol: c.num.tol, wrong: c.num.wrong, sAns: s && +s[1], sTol: s && +s[2],
      slips: s ? T.slips(s[3]) : []});
  }
  return out;
}

/* the answers, recomputed: lesson -> {reading: {we id: value}, missions: {case id: value}} */
const WANT = {
  '10.1': {reading: {we2: 12.0e3 / 4.184, we3: 650 * 4.184, we5: 7.5 - 4.6, we6: 180 / 450 * 100, we8: 36000 + 12000, we9: 20.0 - 5.0},
    missions: {'h-2': 230 * 4.184, 'h-5': 45.0e3 / 4.184, 'l-2': 6.0 - 3.8, 'l-5': 77 - 273.15, 'e-1': 7.2 + 2.4,
      'e-2': 2000 - 1500, 'e-3': 1200 * (1 - 0.20), 'e-5': 135 / 300 * 100}},
  '10.2': {reading: {we2: T.q(250.0, 4.184, 45.0 - 85.0) / 1000, we3: T.q(502, U10.spec('iron'), 225.0) / 1000,
      we5: T.cFrom(1430, 217, 39.1 - 24.5), we6: T.cFrom(1200, 125, 25.0), we8: T.dTFrom(250.0, 50.0, U10.spec('gold')),
      we9: T.mFrom(10.0e3, 4.184, 5.0)},
    missions: {'hu-1': T.q(1500, 4.184, 78) / 1000, 'hu-2': T.q(12000, U10.spec('iron'), 40) / 1000,
      'hu-3': T.q(1800, U10.spec('iron'), -170) / 1000, 'hu-4': T.q(350, U10.spec('aluminum'), 155) / 1000,
      'hu-5': T.q(5.0, U10.spec('ethanol'), 12), 'fu-1': T.cFrom(462, 40.0, 30.0), 'fu-2': T.cFrom(64600, 1200, 60.0), 'fu-3': T.dTFrom(30800, 2000, U10.spec('copper')),
      'fu-4': T.mFrom(-125000, 4.184, -25.0), 'cd-1': 24.8 / 13.0, 'cd-2': (33.7 - 29.0) / (33.3 - 32.3), 'cd-4': 11.6 * 5 / 9}},
  '10.3': {reading: {
      we2: T.metalC({mMetal: 75.0, Tmetal: 100.0, mWater: 150.0, Twater: 21.0, Tf: 24.5}),
      we3: T.metalC({mMetal: 100.0, Tmetal: 99.0, mWater: 150.0, Twater: 20.0, Tf: 29.9}),
      we5: T.perMol(T.qProcess(107.46, 22.0, 18.2), 7.46 / mm('KCl')),
      we6: T.perMol(T.qProcess(104.0, 21.0, 31.2), 4.00 / mm('NaOH')), we8: 0.50 / 5.00 * 100, we9: 7.46 / 107.46 * 100},
    missions: {'m-1': T.metalC({mMetal: 60.0, Tmetal: 100.0, mWater: 120.0, Twater: 21.0, Tf: 25.0}),
      'm-2': T.metalC({mMetal: 50.0, Tmetal: 100.0, mWater: 100.0, Twater: 22.0, Tf: 25.2}),
      'm-3': T.mix([{m: 200.0, c: U10.spec('aluminum'), T: 95.0}, {m: 250.0, c: 4.184, T: 20.0}]),
      'm-4': T.metalC({mMetal: 10.0, Tmetal: 100.0, mWater: 20.0, Twater: 22.0, Tf: 23.2}),
      'p-1': T.perMol(T.qProcess(108.0, 22.0, 16.3), 8.00 / mm('NH4NO3')),
      'p-2': 22.0 + T.solnDT(5.84 / mm('NaCl'), 3.88, 100.0, 5.84), 'p-3': T.qProcess(52.0, 21.5, 31.7) / 1000,
      'p-4': T.perMol(T.qProcess(100.0, 0, 6.9), 0.0500), 'w-1': (44.51 - 40.1) / 44.51 * 100}},
  '10.4': {reading: {we2: W.vap37 * 1000 / W.M, we3: 1500 * W.vap37 / W.M, we5: 9.00 / W.M * W.vap,
      we6: -50.0 / W.M * W.vap, we8: U10.RXN.warmer.dH, we9: U10.RXN.photo.dH},
    missions: {'f-1': T.heatFromMass(25.0, 'NH4NO3', 1, U10.RXN.coldpack.dH), 'f-2': -300 * W.vap37 / W.M,
      'f-4': -60.0 / W.M * W.fus, 'c-1': 100.0 / W.M * W.fus, 'c-2': 100.0 / W.M * W.vap, 'c-3': T.q(100.0, W.water, 100.0) / 1000,
      'c-4': -50.0 / W.M * W.fus, 'd-1': U10.RXN.hydrogen.dH, 'd-2': U10.RXN.split.dH}},
  '10.5': {reading: {we2: U10.COMB.CH4.dH / 2, we3: T.scaleDH(U10.H2GAS.dH, 2), we5: T.scaleDH(U10.COMB.CH4.dH, 1, true),
      we6: T.scaleDH(U10.RXN.warmer.dH, 0.5, true), we8: T.heatFromMass(10.0, 'H2', 2, U10.RXN.hydrogen.dH),
      we9: T.heatFromMass(5.00, 'Fe', 4, U10.RXN.warmer.dH), we11: pg('C3H8'),
      we12: T.massForHeat(-1000, 'C3H8', 1, U10.COMB.C3H8.dH)},
    missions: {'e-1': T.scaleDH(U10.COMB.CH4.dH, 3), 'e-2': U10.COMB.C3H8.dH / 5, 'e-3': T.scaleDH(U10.H2GAS.dH, 4),
      'e-4': T.scaleDH(U10.RXN.hydrogen.dH, 0.5, true), 'e-5': T.scaleDH(U10.RXN.warmer.dH, 0.5),
      'm-1': T.heatFromMass(25.0, 'C3H8', 1, U10.COMB.C3H8.dH), 'm-2': T.massForHeat(-150, 'CH4', 1, U10.COMB.CH4.dH),
      'm-3': T.heatFromMass(8.00, 'Fe2O3', 2, U10.RXN.warmer.dH), 'm-4': T.heatFromMass(9.00, 'H2O', 2, U10.RXN.split.dH),
      'u-1': 1000 * pg('C3H8') / pg('CH4'), 'u-2': pg('C2H5OH'), 'u-3': 1000 / pg('H2'), 'u-4': 1000 / pg('C')}}
};

for (const l of LESSONS) {
  test(`${l} reading: every answer recomputed, every wrong path outside the tolerance`, () => {
    const ins = inputs(l), want = WANT[l].reading;
    assert.ok(ins.length >= 6, `${l}: ${ins.length} inputs`);
    for (const i of ins) {
      if (want[i.id] != null) assert.ok(Math.abs(want[i.id] - i.ans) <= i.tol, `${l} ${i.id}: page ${i.ans}, computed ${want[i.id]}`);
      for (const w of i.wrong) assert.ok(Math.abs(w - i.ans) > i.tol, `${l} ${i.id}: wrong ${w} inside the tolerance`);
      if (i.slips.length) slips(i.ans, i.tol, i.slips, `${l} ${i.id}`);
    }
    for (const id of Object.keys(want)) assert.ok(ins.some(i => i.id === id), `${l}: no input in ${id}`);
  });
  test(`${l} missions: every answer recomputed, every slip judged`, () => {
    const ns = nums(l), want = WANT[l].missions;
    for (const n of ns) {
      if (want[n.id] != null) assert.ok(Math.abs(want[n.id] - n.ans) <= n.tol, `${l} ${n.id}: page ${n.ans}, computed ${want[n.id]}`);
      for (const w of n.wrong) assert.ok(Math.abs(w - n.ans) > n.tol, `${l} ${n.id}: wrong ${w} inside the tolerance`);
      if (n.sAns != null) {
        assert.equal(n.sAns, n.ans, `${l} ${n.id}: the slip span's answer`);
        assert.equal(n.sTol, n.tol, `${l} ${n.id}: the slip span's tolerance`);
        slips(n.ans, n.tol, n.slips, `${l} ${n.id}`);
      }
    }
    for (const id of Object.keys(want)) assert.ok(ns.some(n => n.id === id), `${l}: no numeric task in ${id}`);
  });
  test(`${l} items and glossary`, () => {
    ctx.window.ITEMS = []; ctx.window.OBJ = {};
    run(l, 'items.js');
    const items = ctx.window.ITEMS;
    assert.equal(items.length, 20, `${l}: ${items.length} items`);
    for (const it of items) {
      assert.equal(it.opts.filter(o => o[1]).length, 1, `${it.id}: one key`);
      assert.equal(it.opts[0][1], 1, `${it.id}: key listed first`);
      assert.ok(ctx.window.OBJ[it.obj], `${it.id}: objective ${it.obj}`);
    }
    for (const m of read(l, 'reading.html').matchAll(/data-t="([^"]+)"/g)) assert.ok(ctx.GLOSS[m[1]], `${l}: glossary has no "${m[1]}"`);
  });
}

/* answers rounded correctly to the data's significant figures, which the page must accept; and near values it must not */
const ACCEPT = {'10.2': {missions: {'hu-5': 140}}, '10.3': {missions: {'m-1': 0.45, 'm-2': 0.36, 'p-1': 26}},
  '10.4': {reading: {we3: 3600}}, '10.5': {missions: {'e-2': -444}}};
const REJECT = {'10.5': {missions: {'e-2': -445.4}}};
test('rounded answers accepted, near misses rejected', () => {
  for (const [table, inside] of [[ACCEPT, true], [REJECT, false]]) for (const l of Object.keys(table)) {
    const all = [...inputs(l), ...nums(l)];
    for (const kind of ['reading', 'missions']) for (const [id, v] of Object.entries(table[l][kind] || {})) {
      const t = all.find(x => x.id === id);
      assert.ok(t, `${l} ${id}: not found`);
      assert.equal(Math.abs(v - t.ans) <= t.tol, inside, `${l} ${id}: ${v} against ${t.ans} ± ${t.tol}`);
    }
  }
});

test('no em dash anywhere in the staged unit', () => {
  const root = path.resolve(__dirname, '..');
  const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(root)) if (/\.(js|html|css|json|md|sh)$/.test(f)) assert.ok(!fs.readFileSync(f, 'utf8').includes(String.fromCharCode(0x2014)), f);
});
