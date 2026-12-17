// Browser checks for reading and missions pages. Usage: node tools/pages-kit/qa.js unit8/reading-8-1.html unit8/missions-8-1.html ...
// or: node tools/pages-kit/qa.js unit8   (every reading and missions page of the unit)
// Per page: no script errors; every check item exists and has one correct option with feedback on every option; every
// objective is defined; every simulation mounts; every worked-example blank accepts its answer and rejects each listed wrong
// value; every mission number rejects each listed wrong value; in book mode no page overflows at the sizes below.
// Both themes are loaded. Exit code 1 on any failure.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
// Tablets (portrait and landscape), a 15-inch laptop at 150% scaling, and a desktop monitor. Phones are not a target.
const SIZES = [[768, 1024], [1024, 768], [1280, 720], [1920, 1080]];

function targets(args) {
  const out = [];
  for (const a of args) {
    if (/^unit\d+$/.test(a)) {
      for (const f of fs.readdirSync(path.join(ROOT, a)).sort())
        if (/^(reading|missions)-\d+-\d+\.html$/.test(f)) out.push(a + '/' + f);
    } else out.push(a);
  }
  return out;
}

async function inspect(page, kind) {
  return page.evaluate(kind => {
    const bad = [];
    const items = window.ITEMS || [], OBJ = window.OBJ || {};
    const byId = Object.fromEntries(items.map(i => [i.id, i]));
    for (const it of items) {
      if (!OBJ[it.obj]) bad.push(`item ${it.id}: objective ${it.obj} not defined`);
      const right = (it.opts || []).filter(o => o[1]).length;
      if (it.opts && right !== 1) bad.push(`item ${it.id}: ${right} correct options`);
      if (it.opts && it.opts.some(o => !o[2])) bad.push(`item ${it.id}: an option has no feedback`);
    }
    const r = {items: items.length, reading: items.filter(i => i.surf === 'reading').length,
               slides: items.filter(i => i.surf === 'slides').length};
    if (kind === 'reading') {
      const used = [...document.querySelectorAll('[data-item]')].map(b => b.dataset.item);
      used.forEach(id => { if (!byId[id]) bad.push(`check ${id} is not in the item bank`); });
      r.checks = used.length;
      const sims = [...document.querySelectorAll('[data-sim]')];
      sims.forEach(s => { if (!s.children.length) bad.push(`simulation ${s.dataset.sim} did not mount`); });
      r.sims = sims.length;
      let blanks = 0;
      document.querySelectorAll('.we').forEach((w, k) => {
        w.querySelectorAll('.wein').forEach(i => {
          blanks++;
          const a = +i.dataset.ans, t = +i.dataset.tol;
          if (!(t >= 0) || isNaN(a)) bad.push(`worked example ${k + 1}: blank without data-ans or data-tol`);
          (i.dataset.wrong || '').split(/[ ,;]+/).filter(Boolean).forEach(x => {
            if (Math.abs(+x - a) <= t) bad.push(`worked example ${k + 1}: wrong value ${x} is accepted (answer ${a} ± ${t})`);
          });
        });
      });
      r.blanks = blanks;
      r.info = (document.getElementById('pinfo') || {}).textContent;
    } else {
      const M = window.MISSIONS || {};
      let cases = 0, nums = 0;
      for (const key of M.order || []) {
        for (const c of M[key].cases || []) {
          cases++;
          if (!OBJ[c.obj]) bad.push(`case ${c.id}: objective ${c.obj} not defined`);
          for (const nm of [].concat(c.num || [])) {
            nums++;
            (nm.wrong || []).forEach(x => {
              if (Math.abs(x - nm.ans) <= nm.tol) bad.push(`case ${c.id}: wrong value ${x} is accepted (answer ${nm.ans} ± ${nm.tol})`);
            });
          }
          if (c.opts && c.opts.filter(o => o[1]).length !== 1) bad.push(`case ${c.id}: decide item needs one correct option`);
        }
      }
      r.tabs = document.querySelectorAll('#mtabs button').length;
      r.cases = cases; r.nums = nums;
    }
    return {r, bad};
  }, kind);
}

async function overflow(page) {
  // walk the whole book: every spread is shown in turn and each visible page is measured
  const over = new Set();
  let last = null;
  for (let n = 0; n < 200; n++) {
    const {info, bad} = await page.evaluate(() => ({info: document.getElementById('pinfo').textContent,
      bad: [...document.querySelectorAll('#book .page')].filter(p => p.offsetParent && p.scrollHeight > p.clientHeight + 2)
        .map(p => (p.querySelector('h1,h2,h3,.sech') || p).textContent.trim().slice(0, 50))}));
    bad.forEach(x => over.add(info + ': ' + x));
    if (info === last) break;
    last = info;
    await page.evaluate(() => document.getElementById('next').click());
    await page.waitForTimeout(120);
  }
  return [...over];
}

(async () => {
  const files = targets(process.argv.slice(2));
  const browser = await chromium.launch();
  let failed = 0;
  for (const f of files) {
    const kind = /reading-/.test(f) ? 'reading' : 'missions';
    const problems = [];
    let summary;
    for (const theme of ['light', 'dark']) {
      const ctx = await browser.newContext({viewport: {width: 1400, height: 900}, colorScheme: theme});
      const page = await ctx.newPage();
      page.on('pageerror', e => problems.push(`${theme}: script error: ${e.message}`));
      page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|net::ERR/.test(m.text())) problems.push(`${theme}: console: ${m.text()}`); });
      await page.goto('file://' + path.join(ROOT, f));
      await page.waitForTimeout(1500);
      if (theme === 'light') {
        const {r, bad} = await inspect(page, kind);
        summary = r; problems.push(...bad);
        if (kind === 'reading') {
          for (const [w, h] of SIZES) {
            await page.setViewportSize({width: w, height: h});
            await page.waitForTimeout(600);
            await page.evaluate(() => { while (!document.getElementById('prev').disabled && document.getElementById('prev').offsetParent) document.getElementById('prev').click(); });
            await page.waitForTimeout(200);
            const o = await overflow(page);
            if (o.length) problems.push(`${w}x${h}: ${o.length} book pages overflow, first: "${o[0]}"`);
          }
        }
      }
      await ctx.close();
    }
    failed += problems.length > 0;
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${f} ${JSON.stringify(summary)}`);
    problems.slice(0, 12).forEach(p => console.log('     ' + p));
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
