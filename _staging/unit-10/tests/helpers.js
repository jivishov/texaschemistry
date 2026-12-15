// Unit 10's data and every number its pages print, recomputed with U2.thermo and the course's molar masses. Each printed
// value is checked as printed (rounded the way the page rounds it), and each listed wrong path is checked to fall outside
// the answer's tolerance, so a page that lists it can name the slip.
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
