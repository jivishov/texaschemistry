/* Screenshots for a review by eye: every part of a page, one picture each.
     node shots.js PAGE.html OUTDIR [WIDTH HEIGHT] [light|dark]
   A lesson page: each reading section (one at a time, as a student sees it), then each mission (its first case, or its
   activity). A case file page: each of its parts. A unit page or the hub: the whole page. Full-page pictures.
   A model drawn while its section was hidden redraws at its real size only once it is on screen (app.js, .ui2stale); a
   full-page picture does not scroll, so it would show such a model below the fold as its stale drawing stretched. Before
   each picture every model of the part is brought on screen in turn and given time to draw, and the models that were
   still stale are listed (and any that stay stale, which there should be none of). The list goes to OUTDIR/stale.txt. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [file, outDir, W = '1024', H = '768', THEME = 'light'] = process.argv.slice(2);
if (!outDir) { console.error('usage: node shots.js PAGE.html OUTDIR [WIDTH HEIGHT] [light|dark]'); process.exit(2); }
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H } });
  await ctx.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '' }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
  const url = 'file://' + path.resolve(file);
  await p.goto(url);
  await p.evaluate(t => { localStorage.clear(); localStorage.setItem('ui2:pref:theme', JSON.stringify(t)); localStorage.setItem('u2:theme', JSON.stringify(t)); }, THEME);
  await p.goto(url); await p.waitForTimeout(900);
  const base = path.basename(file, '.html') + `-${W}x${H}-${THEME}`, out = [];
  const stale = [];
  /* shown: laid out and not inside a closed box (an Honors <details> keeps its model laid out but not drawn) */
  const SHOWN = `window.__shown=c=>c.checkVisibility?c.checkVisibility():!!c.offsetParent;window.__name=c=>{const m=c.closest('.card.model');return m&&m.id?m.id.replace(/^sim-/,''):(c.closest('[data-sim]')||{dataset:{}}).dataset.sim||'a model'}`;
  const ready = async name => { await p.evaluate(SHOWN);
    const was = await p.evaluate(() => [...document.querySelectorAll('.cv.ui2stale')].filter(__shown).map(__name));
    const n = await p.evaluate(() => [...document.querySelectorAll('.cv')].filter(__shown).length);
    for (let i = 0; i < n; i++) { await p.evaluate(i => { const c = [...document.querySelectorAll('.cv')].filter(__shown)[i]; if (c) c.scrollIntoView({ block: 'center', behavior: 'instant' }); }, i); await p.waitForTimeout(150); }
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(300);
    const left = await p.evaluate(() => [...document.querySelectorAll('.cv.ui2stale')].filter(__shown).length);
    if (was.length || left) stale.push(`${base}-${name}: ${was.length} drawn while hidden, brought on screen (${was.join(', ')})${left ? `; ${left} STILL STALE` : ''}`); };
  const shot = async name => { await ready(name); const f = path.join(outDir, `${base}-${name}.png`); await p.screenshot({ path: f, fullPage: true }); out.push(f); };
  const kind = await p.evaluate(() => window.LIVE ? (LIVE.page === 'case' ? 'case' : 'lesson') : 'unit');
  if (kind === 'lesson') {
    const secs = await p.evaluate(() => [...document.querySelectorAll('#s-read article > section')].map(s => s.id));
    for (const id of secs) { await p.evaluate(id => { const a = document.querySelector(`.read-rail a[data-sec="${id}"]`) || document.querySelector(`a[data-sec="${id}"]`); a.click(); }, id); await p.waitForTimeout(500); await shot('read-' + id); }
    const order = await p.evaluate(() => LIVE.missions.order);
    await p.evaluate(() => document.querySelector('.tabs [data-go=mission]').click());
    for (const k of order) { await p.evaluate(k => document.querySelector(`#mPick [data-m="${k}"]`).click(), k); await p.waitForTimeout(700); await shot('mission-' + k); }
  } else if (kind === 'case') {
    const order = await p.evaluate(() => LIVE.missions.order);
    for (const k of order) { await p.evaluate(k => document.querySelector(`#mPick [data-m="${k}"]`).click(), k); await p.waitForTimeout(900); await shot('part-' + k); }
  } else await shot('page');
  await b.close();
  if (stale.length) fs.appendFileSync(path.join(outDir, 'stale.txt'), stale.join('\n') + '\n');
  console.log(`${out.length} screenshots of ${path.basename(file)} at ${W}x${H} ${THEME}; ${stale.length} with models drawn while hidden, redrawn first` + (errs.length ? `; script errors: ${errs.join(' | ')}` : ''));
})().catch(e => { console.error('FAILED', e.stack.slice(0, 600)); process.exit(1); });
