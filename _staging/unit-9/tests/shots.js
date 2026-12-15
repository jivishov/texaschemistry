// Screenshots of the staged Unit 9 simulations, and any script errors.
// Usage: node _staging/unit-9/tests/shots.js [OUTDIR] [--act]
//   Opens preview/index.html at 1300 px and 400 px, in light and dark, screenshots every card, and prints console errors.
//   --act also presses each model's main button (or the second option of its first selector) before the shot.
// It cannot judge the drawings: look at every shot.
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '/tmp/u9-shots';
  const act = process.argv.includes('--act');
  fs.mkdirSync(out, { recursive: true });
  const url = 'file://' + path.resolve(__dirname, '../preview/index.html');
  const browser = await chromium.launch();
  let errors = 0;
  for (const [w, theme] of [[1300, 'light'], [1300, 'dark'], [400, 'light']]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    page.on('pageerror', e => { errors++; console.log(`[${w} ${theme}] page error: ${e.message}`); });
    page.on('console', m => { if (m.type() === 'error') { errors++; console.log(`[${w} ${theme}] console: ${m.text()}`); } });
    await page.goto(url);
    if (theme === 'dark') await page.click('#theme button[data-t=dark]');
    else await page.click('#theme button[data-t=light]');
    await page.waitForTimeout(400);
    const cards = await page.$$('.card');
    for (let i = 0; i < cards.length; i++) {
      const name = await cards[i].$eval('[data-sim]', e => e.dataset.sim);
      await cards[i].scrollIntoViewIfNeeded();
      if (act) {
        const b = await cards[i].$('.btn.primary');
        if (b) { await b.click(); await page.waitForTimeout(1800); }
      }
      await page.waitForTimeout(250);
      await cards[i].screenshot({ path: `${out}/${name}-${w}-${theme}${act ? '-act' : ''}.png` });
    }
    await page.close();
  }
  await browser.close();
  console.log(`shots in ${out}; ${errors} script error(s)`);
  process.exit(errors ? 1 : 0);
})();
