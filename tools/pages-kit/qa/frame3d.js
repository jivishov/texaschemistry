// 3D framing and view check. Usage:
//   node tools/pages-kit/qa/frame3d.js unit8/reading-8-1.html "U2.saltDissolve.scene()"     (a U2.anim3d scene)
//   node tools/pages-kit/qa/frame3d.js unit8/reading-8-1.html "U2.hbondNet.model(true)"     (a U2.view3d model)
// For a model: view3d.check() (worst disc overlap, smallest bond angle to the line of sight, fill).
// For a scene: the same at every key, and how much of the frame each key's real atoms fill. anim3d frames the 8 corners
// of an x-y-z box around every key; if atoms move along a diagonal that box is mostly empty and the model looks small
// (8.1's salt scene filled 45%). Fix in the lesson, not in anim3d: give the scene its own outline points as a
// non-enumerable `_anch` (see dissolveScene in src/unit8/lessons/81/sims.js), then aim for a fill of 0.75 or more.
// Labels: view3d puts each label up and to the right of its atom and greys it when the atom is behind the middle depth.
// Check the screenshots (qa/sims.js) for a label sitting on another atom or hiding a bond.
const {chromium} = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const [file, expr] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(ROOT, file)); await p.waitForTimeout(700);
  console.log(await p.evaluate(ex => {
    const x = eval(ex), v = U2.view3d, M = v.math, W = 630, H = 330, r2 = n => +n.toFixed(2);
    if (!x.keys) { const c = v.check(x, W, H); return `model: overlap ${r2(c.overlap)}, min bond angle ${r2(c.minBond)}°, fill ${r2(c.fill)}`; }
    const all = x.keys.flatMap((k, i) => U2.anim3d.primsAt(x, i));
    const fr = M.frame(M.bounds(all), W, H, Object.assign({fill: x.fill}, x.view)), cam = M.camera(fr.target, fr.yaw, fr.pitch, fr.dist, fr.fov);
    return x.keys.map((k, i) => {
      const pr = U2.anim3d.primsAt(x, i), c = v.check({prims: pr, view: x.view, fill: x.fill}, W, H);
      const e = M.extent(M.bounds(pr.filter(q => !(q.t === 'sphere' && !(q.r > 0)))), cam, W, H);
      return `key ${i}: atoms fill ${r2(e.fill)} of the frame; overlap ${r2(c.overlap)}; min bond angle ${r2(c.minBond)}°`;
    }).join('\n');
  }, expr));
  await b.close();
})();
