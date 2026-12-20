/* Dump the lesson data of a unit's kit-built pages (missions, items, glossary, objectives, slip messages) as JSON.
   The kit keeps this data as JavaScript, so the pages are loaded and the values are read from them.
     node dump.js SITE_DIR UNIT OUT.json        e.g. node dump.js /tmp/u9site 9 /tmp/u9-data.json
   A missions tab that runs its own activity (mount(el, api)) keeps its data and is marked "mount": true; the 2.1 model
   builder (targets) is marked "build": true. A unit with no wrong-path module ("slip": null in its unit.json) has no
   slip messages. The unit's case file (casefile.html), if there is one, is dumped under the key "case". */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [site, unit, out] = process.argv.slice(2);
if (!site || !unit || !out) { console.error('usage: node dump.js SITE_DIR UNIT OUT.json'); process.exit(2); }
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'units', unit, 'unit.json'), 'utf8'));
/* runs in the page: MISSIONS as JSON, with each tab's kind marked, and the slip messages of the unit's module */
function missions(slip) {
  const M = window.MISSIONS, j = v => JSON.parse(JSON.stringify(v)), out = j(M);
  if (!M.order) { out.order = ['court', 'build', 'work'].filter(k => M[k]); out.orderDefault = true; }   /* 2.1: the controller's own default order */
  for (const k of out.order) { if (typeof M[k].mount === 'function') out[k].mount = true; if (M[k].targets) out[k].build = true; }
  /* the lesson's own set for the "name the idea" task (window.PICKS), and 2.1's five atomic models (window.MODELS); a
     lesson with models and no set (2.1) also gets the set the kit's controller makes of them, icons drawn (picksFor) */
  const r = { MISSIONS: out, SLIP: slip && U2[slip] && U2[slip].SLIP ? j(U2[slip].SLIP) : {}, PICKS: window.PICKS ? j(window.PICKS) : null, MODELS: window.MODELS ? j(window.MODELS) : null };
  if (!window.PICKS && window.MODELS) r.MPICKS = window.MODELS.map(([k, n]) => { const t = U2.TARGETS && U2.TARGETS[k]; return [k, n, t ? U2.modelSVG({ pos: t.pos, e: t.e, m: t.m }, 'pk' + k) : '']; });
  return r;
}
const count = M => M.order.map(t => M[t].mount ? 'activity' : M[t].build ? 'builder' : (M[t].cases || []).length).join('+');
(async () => {
  const dir = path.resolve(site, 'unit' + unit);
  const lessons = fs.readdirSync(dir).map(f => (/^reading-\d+-(\d+)\.html$/.exec(f) || [])[1]).filter(Boolean).sort();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const all = {};
  const open = async f => { const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); const errs = [];
    p.on('pageerror', e => errs.push(e.message.slice(0, 200))); await p.goto('file://' + path.join(dir, f)); await p.waitForTimeout(700); p.errs = errs; return p; };
  for (const L of lessons) {
    let p = await open(`missions-${unit}-${L}.html`);
    const m = await p.evaluate(missions, cfg.slip || null);
    if (p.errs.length) console.log(`  missions-${unit}-${L}.html: script errors on the published page: ${p.errs.join(' | ')}`);
    await p.close();
    p = await open(`reading-${unit}-${L}.html`);
    /* the vocabulary list: the published book splits a long list over its pages, and the part on the next page is a copy
       of the list without its id (the book keeps the list as its _root). Every part is read, in order; before, only the
       first was (at 1366 x 900: 2 of 22 words in 1.2, 2 of 21 in 2.5) */
    const r = await p.evaluate(() => { const j = v => JSON.parse(JSON.stringify(v === undefined ? null : v));
      const V = document.getElementById('vocab'), parts = V ? [...document.querySelectorAll('.vocab, #vocab')].filter(l => l === V || l._root === V) : [];
      return { LESSON: j(window.LESSON), OBJ: j(window.OBJ), ITEMS: j(window.ITEMS), GLOSS: j(window.GLOSS), vocab: parts.flatMap(l => [...l.querySelectorAll('.term')].map(t => t.dataset.t)) }; });
    if (p.errs.length) console.log(`  reading-${unit}-${L}.html: script errors on the published page: ${p.errs.join(' | ')}`);
    await p.close();
    all[L] = { ...m, ...r };
    console.log(`lesson ${unit}.${L}: missions ${count(m.MISSIONS)} cases, ${(r.ITEMS || []).length} items, ${r.vocab.length} vocabulary terms`);
  }
  if (fs.existsSync(path.join(dir, 'casefile.html'))) {
    const p = await open('casefile.html');
    const c = await p.evaluate(missions, cfg.slip || null);
    c.GLOSS = await p.evaluate(() => JSON.parse(JSON.stringify(window.GLOSS || {})));
    c.OBJ = await p.evaluate(() => JSON.parse(JSON.stringify(window.OBJ || {})));
    if (p.errs.length) console.log(`  casefile.html: script errors on the published page: ${p.errs.join(' | ')}`);
    await p.close();
    all.case = c;
    console.log(`case file: missions ${count(c.MISSIONS)}`);
  }
  fs.writeFileSync(out, JSON.stringify(all));
  await b.close();
})().catch(e => { console.error('FAILED', e.message.slice(0, 600)); process.exit(1); });
