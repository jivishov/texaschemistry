// Unit 11's data and the numbers its pages print, recomputed with U2.nuc and the unit's data sets. Each mission number task is
// recomputed from its own givens; each listed wrong path must fall outside the answer's tolerance, and each slip must be in
// U2.nuc.SLIP and be the kind U2.nuc.judge returns for its value. Items and decide questions must have exactly one key.
// Run in a kit copy that holds src/unit11 and modules/js/nuc.js: node --test tools/pages-kit/tests/unit11.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const load = require('./load');
const KIT = path.resolve(__dirname, '..');
const U = 'src/unit11/';
const LESSONS = fs.readdirSync(path.join(KIT, U, 'lessons')).filter(d => fs.existsSync(path.join(KIT, U, 'lessons', d, 'missions.js'))).sort();
const ctx = load(['simkit', 'elements', 'chem', 'nuc'],
  fs.readdirSync(path.join(KIT, U)).filter(f => /^glossary-\d\.js$/.test(f)).sort().map(f => U + f).concat([U + 'nuclides.js', U + 'common.js']));
const {nuc: X, U11} = ctx.U2;
const run = f => vm.runInContext(fs.readFileSync(path.join(KIT, f), 'utf8'), ctx, {filename: f});
/* v rounds to the printed value at its decimal places */
function printed(v, p, what) {
  const dp = (String(p).split('.')[1] || '').length;
  assert.equal(Number(v.toFixed(dp)), p, `${what}: ${v} prints as ${v.toFixed(dp)}, not ${p}`);
}
const sig = (v, n) => Number(v.toPrecision(n));
/* an answer with its tolerance, its wrong paths and its slips, as a page lists them */
function judged(where, ans, tol, wrong, slips) {
  assert.ok(Math.abs(ans) >= 0 && tol >= 0, `${where}: bad answer or tolerance`);
  for (const w of wrong) assert.ok(Math.abs(w - ans) > tol, `${where}: wrong path ${w} is inside the tolerance of ${ans}`);
  for (const [v, kind] of slips) {
    assert.ok(X.SLIP[kind], `${where}: no feedback for slip ${kind}`);
    assert.ok(Math.abs(v - ans) > tol, `${where}: slip ${kind} (${v}) is inside the tolerance of ${ans}`);
    assert.equal(X.judge(v, ans, {tol, wrong: slips}).kind, kind, `${where}: ${v} should be judged ${kind}`);
  }
  assert.equal(X.judge(ans, ans, {tol, wrong: slips}).ok, true, `${where}: the answer is not accepted`);
}
const lessons = {};
for (const L of LESSONS) {
  ctx.ITEMS = []; ctx.MISSIONS = null;
  run(`${U}lessons/${L}/items.js`); run(`${U}lessons/${L}/missions.js`);
  lessons[L] = {items: ctx.ITEMS, M: ctx.MISSIONS, html: fs.readFileSync(path.join(KIT, U, 'lessons', L, 'reading.html'), 'utf8')};
}
const cases = L => { const M = lessons[L].M; return Object.fromEntries(M.order.flatMap(t => M[t].cases).map(c => [c.id, c])); };

test('items: one key each, known objectives, unique ids', () => {
  const ids = new Set();
  for (const [L, {items}] of Object.entries(lessons)) {
    assert.ok(items.length >= 20, `${L}: ${items.length} items`);
    for (const it of items) {
      assert.ok(!ids.has(it.id), `${it.id} repeated`); ids.add(it.id);
      assert.ok(ctx.OBJ[it.obj], `${it.id}: objective ${it.obj} not in OBJ`);
      assert.equal(it.opts.filter(o => o[1]).length, 1, `${it.id}: needs exactly one key`);
      assert.ok(it.opts[0][1], `${it.id}: the key is listed first`);
      assert.ok(['reading', 'slides'].includes(it.surf), `${it.id}: surface`);
    }
  }
});

test('missions: objectives, picks and decide keys', () => {
  for (const [L, {M}] of Object.entries(lessons)) {
    for (const t of M.order) for (const c of M[t].cases) {
      const w = `${L} ${c.id}`;
      assert.ok(ctx.OBJ[c.obj], `${w}: objective ${c.obj} not in OBJ`);
      assert.equal(c.opts.filter(o => o[1]).length, 1, `${w}: decide needs exactly one key`);
      if (c.pick) {
        assert.equal(c.pick.opts.filter(o => o[0] === c.pick.ans).length, 1, `${w}: pick answer not among its options`);
        assert.ok(c.pick.why && (c.pick.no || M[t].pickNo), `${w}: pick needs why and no, or the page shows "undefined"`);
      }
    }
  }
});

test('missions: every number task, its wrong paths and its slips', () => {
  for (const [L, {M}] of Object.entries(lessons)) for (const t of M.order) for (const c of M[t].cases) {
    if (!c.num) continue;
    const {ans, tol, wrong = []} = c.num, m = /data-ans="([^"]*)" data-tol="([^"]*)" data-slips="([^"]*)"/.exec(c.num.p);
    judged(`${L} ${c.id}`, ans, tol, wrong, m ? X.slips(m[3]) : []);
    if (m) { assert.equal(+m[1], ans, `${L} ${c.id}: slip answer differs`); assert.equal(+m[2], tol, `${L} ${c.id}: slip tolerance differs`); }
  }
});

test('readings: every worked-example blank, its wrong paths and its slips', () => {
  for (const [L, {html}] of Object.entries(lessons)) {
    const ins = [...html.matchAll(/<input[^>]*class="wein"[^>]*>/g)].map(m => m[0]);
    assert.ok(ins.length >= 6, `${L}: ${ins.length} blanks`);
    for (const i of ins) {
      const a = k => { const m = new RegExp(`data-${k}="([^"]*)"`).exec(i); return m ? m[1] : null; };
      const ans = +a('ans'), tol = +(a('tol') || 0), where = `${L} ${a('ans')}`;
      assert.ok(isFinite(ans), `${where}: answer`);
      judged(where, ans, tol, (a('wrong') || '').split(/[ ,;]+/).filter(Boolean).map(Number), X.slips(a('slips')));
    }
  }
});

test('data: half-lives and the uranium-238 series', () => {
  for (const [k, h] of Object.entries(U11.HL)) {
    assert.ok(h.T > 0, k);
    assert.equal(X.nuclide(h.A, h.Z).s, k.split('-')[0], `${k}: symbol for Z = ${h.Z}`);
  }
  const S = U11.SERIES; let na = 0, nb = 0;
  for (let i = 0; i < S.length - 1; i++) {
    const [A, Z, , mode] = S[i], [A2, Z2] = S[i + 1], d = X.decay(A, Z, mode);
    assert.deepEqual([d.A, d.Z], [A2, Z2], `step ${i + 1} from ${A},${Z}`);
    if (mode === 'a') na++; else nb++;
  }
  assert.deepEqual([na, nb], [8, 6]);
  assert.deepEqual([S[S.length - 1][0], S[S.length - 1][1]], [206, 82]);
  // other series ends (OpenStax 21.3): thorium-232 to lead-208 by 6 alpha and 4 beta; uranium-235 to lead-207 by 7 and 4
  for (const [A, Z, A2, Z2, a, b] of [[232, 90, 208, 82, 6, 4], [235, 92, 207, 82, 7, 4]]) {
    assert.equal((A - A2) / 4, a); assert.equal(Z2 - (Z - 2 * a), b);
  }
});

test('data: energy, the Sun and ERCOT', () => {
  const E = U11.ENERGY;
  printed(E.splitLoss, 0.1860, 'mass lost, U-235 + n to Ba-141 + Kr-92 + 3n');
  printed(X.mevOf(E.splitLoss), 173.3, 'energy of that split, MeV');
  printed(E.dtLoss, 0.0189, 'mass lost, D + T');
  printed(X.mevOf(E.dtLoss), 17.6, 'D-T energy, MeV');
  assert.equal(sig(E.methaneJkg, 3), 5.55e7);
  assert.equal(sig(E.dtJkg, 3), 3.37e14);
  assert.equal(Math.round(E.dtJkg / E.fissionJkg), 4);
  assert.equal(sig(E.fissionJkg / E.methaneJkg, 2), 1.5e6);
  assert.equal(sig(E.dtJkg / E.methaneJkg, 2), 6.1e6);
  // cobalt-60: 2.8228 MeV per decay (IAEA), per mole
  assert.equal(sig(X.jPerMol(2.8228) / 1000, 3), 2.72e8);
  // the Sun: 3.828e26 J/s (IAU) over c squared
  assert.equal(sig(U11.SUN.kgPerS, 3), 4.26e9);
  const en = Object.fromEntries(U11.ERCOT.energy2025), cp = Object.fromEntries(U11.ERCOT.capacity2026);
  const sum = a => a.reduce((s, [, v]) => s + v, 0);
  assert.ok(Math.abs(sum(U11.ERCOT.energy2025) - 100) < 0.5, 'energy shares sum to about 100');
  assert.ok(sum(U11.ERCOT.capacity2026) <= 100.5, 'capacity shares sum to no more than 100');
  assert.ok(en.Nuclear / cp.Nuclear > 2.5 && en.Solar / cp.Solar < 1);
  assert.equal(U11.TXNUC.reduce((s, p) => s + p.reactors, 0), 4);
});

test('11.1 mission answers recomputed', () => {
  const C = cases('11.1'), want = {'n-1': 131 - 53, 'n-2': 18 - 9, 'n-3': 235 - 92, 'n-4': 99 - 43, 's-1': 8 / 6, 's-2': 8 / 8,
    's-3': 5 / 6, 's-4': (210 - 84) / 84, 'k-2': 86 - 2, 'k-4': 2.72e8 / 890.8};
  for (const [id, v] of Object.entries(want)) assert.ok(Math.abs(C[id].num.ans - v) <= C[id].num.tol, `${id}: ${C[id].num.ans} against ${v}`);
  assert.ok(Math.abs(X.jPerMol(2.8228) / 1000 / 890.8 - C['k-4'].num.ans) <= C['k-4'].num.tol, 'k-4 from the unrounded energy');
});

test('11.2 mission answers recomputed', () => {
  const C = cases('11.2'), d = (A, Z, m) => X.decay(A, Z, m);
  const want = {'r-1': X.PART.alpha.Z, 'r-4': X.PART.beta.Z, 'b-1': d(234, 92, 'a').A, 'b-2': d(131, 53, 'b').Z, 'b-3': d(137, 55, 'b').Z,
    'b-4': d(99, 43, 'g').A, 'c-1': d(234, 90, 'b').Z, 'c-2': d(d(226, 88, 'a').A, 86, 'a').A, 'c-3': 82 - (90 - 2 * (232 - 208) / 4),
    'c-4': d(210, 82, 'b').A - 4};
  for (const [id, v] of Object.entries(want)) assert.ok(Math.abs(C[id].num.ans - v) <= C[id].num.tol, `${id}: ${C[id].num.ans} against ${v}`);
});

test('11.3 mission answers recomputed', () => {
  const C = cases('11.3'), pct = (t, T) => 100 * X.frac(t, T);
  const want = {'h-1': pct(24.06, 8.02), 'h-2': pct(220, U11.HL['F-18'].T), 'h-3': X.tFor(1 / 8, 5.27), 'h-4': X.left(80, 15.28, 3.82),
    'v-2': pct(18, 6), 'v-3': X.tFor(.25, 15), 'v-4': pct(132, 66), 'm-1': pct(24.04, 6.01), 'm-2': pct(16.04, 8.02), 'm-3': pct(34.2, 11.4),
    'm-4': pct(330, 110)};
  for (const [id, v] of Object.entries(want)) assert.ok(Math.abs(C[id].num.ans - v) <= C[id].num.tol, `${id}: ${C[id].num.ans} against ${v}`);
  // the half-lives the cases print, against the IAEA values
  for (const [k, T, rel] of [['I-131', 8.02, .002], ['Co-60', 5.27, .002], ['Rn-222', 3.82, .002], ['Tc-99m', 6.01, .002], ['Ra-223', 11.4, .003],
    ['F-18', 110, .003], ['Mo-99', 66, .002]]) assert.ok(Math.abs(U11.HL[k].T - T) / T <= rel, `${k}: ${U11.HL[k].T} printed as ${T}`);
});

test('11.4 mission answers recomputed', () => {
  const C = cases('11.4'), E = U11.ENERGY, en = Object.fromEntries(U11.ERCOT.energy2025), cp = Object.fromEntries(U11.ERCOT.capacity2026);
  const want = {'k-1': 1 + 235 - 140 - 94, 'k-2': 2 + 3 - 1, 'k-3': 42 - 43, 'k-4': (3 + 3 - 4) / 2,
    'c-1': Math.pow(2, 6), 'c-2': E.neutronsPerFission - 0.6 - 1, 'c-3': E.neutronsPerFission - 2.0, 'c-4': E.enrichment / E.u235Natural,
    't-1': en.Nuclear / cp.Nuclear, 't-2': en.Solar / cp.Solar, 't-3': E.fissionJkg / 5.55e7, 't-4': U11.TXNUC.reduce((s, p) => s + p.reactors, 0)};
  for (const [id, v] of Object.entries(want)) assert.ok(Math.abs(C[id].num.ans - v) <= C[id].num.tol, `${id}: ${C[id].num.ans} against ${v}`);
  assert.ok(Math.abs(E.fissionJkg / E.methaneJkg - C['t-3'].num.ans) <= C['t-3'].num.tol, 't-3 from the unrounded methane value');
});
