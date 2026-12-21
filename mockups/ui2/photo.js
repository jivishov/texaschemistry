// Gate for rendered opener pictures: every label drawn over a picture stays inside it and clear of the other labels.
//   node photo.js PAGE.html [PAGE.html ...]         exit 1 on any failure
//   node photo.js --shots DIR PAGE.html ...         also saves one picture of each opener (1366 wide) into DIR
// Checked at the six target screens, light theme (label geometry does not depend on the theme).
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const SIZES = [[768, 1024], [1024, 768], [1180, 820], [1366, 657], [1920, 950], [2560, 1300]];
(async () => {
  const A = process.argv.slice(2); let shots = null; const i = A.indexOf('--shots'); if (i >= 0) { shots = A[i + 1]; A.splice(i, 2); fs.mkdirSync(shots, { recursive: true }); }
  if (!A.length) { console.log('usage: node photo.js [--shots DIR] PAGE.html ...'); process.exit(2); }
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let bad = 0, n = 0;
  for (const page of A) {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 657 }, deviceScaleFactor: 1 }); const pg = await ctx.newPage();
    await pg.goto('file://' + path.resolve(page)); await pg.waitForTimeout(400);
    if (!(await pg.locator('figure.illo.photo').count())) { await ctx.close(); continue; }
    n++; const fails = [];
    for (const [w, h] of SIZES) {
      await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(150);
      const r = await pg.evaluate(async () => {
        const f = document.querySelector('figure.illo.photo'), img = f.querySelector('img'); f.scrollIntoView();
        if (!img.complete) await new Promise(r => { img.onload = img.onerror = r; });
        const im = f.querySelector('.im').getBoundingClientRect(), T = [...f.querySelectorAll('.ptag')], R = T.map(t => t.getBoundingClientRect());
        const pill = f.querySelector('.pend'); const P = pill ? pill.getBoundingClientRect() : null;
        const hit = (A, B) => A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1;
        const out = [], clash = [];
        R.forEach((r, i) => { if (r.left < im.left - .5 || r.right > im.right + .5 || r.top < im.top - .5 || r.bottom > im.bottom + .5) out.push(T[i].textContent);
          if (P && hit(r, P)) clash.push(T[i].textContent + ' / pill');
          for (let j = i + 1; j < R.length; j++) if (hit(r, R[j])) clash.push(T[i].textContent + ' / ' + T[j].textContent); });
        return { ok: img.naturalWidth > 0, ratio: Math.abs(im.width / im.height - img.naturalWidth / img.naturalHeight) < .02, n: T.length, out, clash,
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      if (!r.ok) fails.push(`${w}x${h}: picture did not load`);
      if (!r.ratio) fails.push(`${w}x${h}: picture is stretched`);
      if (r.out.length) fails.push(`${w}x${h}: label outside the picture: ${r.out.join(', ')}`);
      if (r.clash.length) fails.push(`${w}x${h}: labels overlap: ${r.clash.join(', ')}`);
      if (r.over > 0) fails.push(`${w}x${h}: page scrolls sideways by ${r.over}px`);
      if (shots && w === 1366) await pg.locator('figure.illo.photo').screenshot({ path: path.join(shots, path.basename(page, '.html') + '.png') });
    }
    console.log(`${path.basename(page)}: ${fails.length ? 'FAIL' : 'ok'}${fails.length ? '\n  ' + fails.join('\n  ') : ''}`); if (fails.length) bad++;
    await ctx.close();
  }
  await b.close(); console.log(`${n} pages with a rendered opener, ${bad} failing`); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAILED', e.message.slice(0, 300)); process.exit(1); });
