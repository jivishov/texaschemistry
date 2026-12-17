/* Dump the lesson data of a unit's kit-built pages (missions, items, glossary, objectives, slip messages) as JSON.
   The kit keeps this data as JavaScript, so the pages are loaded and the values are read from them.
     node dump.js SITE_DIR UNIT OUT.json        e.g. node dump.js /tmp/u9site 9 /tmp/u9-data.json */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [site, unit, out] = process.argv.slice(2);
if (!site || !unit || !out) { console.error('usage: node dump.js SITE_DIR UNIT OUT.json'); process.exit(2); }
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'units', unit, 'unit.json'), 'utf8'));
(async () => {
  const dir = path.resolve(site, 'unit' + unit);
  const lessons = fs.readdirSync(dir).map(f => (/^reading-\d+-(\d+)\.html$/.exec(f) || [])[1]).filter(Boolean).sort();
  const b = await chromium.launch();
  const all = {};
  for (const L of lessons) {
    const open = async kind => { const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); await p.goto('file://' + path.join(dir, `${kind}-${unit}-${L}.html`)); await p.waitForTimeout(700); return p; };
    let p = await open('missions');
    const m = await p.evaluate(s => ({ MISSIONS: JSON.parse(JSON.stringify(window.MISSIONS)), SLIP: JSON.parse(JSON.stringify(U2[s].SLIP)) }), cfg.slip);
    await p.close();
    p = await open('reading');
    const r = await p.evaluate(() => { const j = v => JSON.parse(JSON.stringify(v));
      return { LESSON: j(window.LESSON), OBJ: j(window.OBJ), ITEMS: j(window.ITEMS), GLOSS: j(window.GLOSS), vocab: [...document.querySelectorAll('#vocab .term')].map(t => t.dataset.t) }; });
    await p.close();
    all[L] = { ...m, ...r };
    console.log(`lesson ${unit}.${L}: missions ${m.MISSIONS.order.map(t => m.MISSIONS[t].cases.length).join('+')} cases, ${r.ITEMS.length} items, ${r.vocab.length} vocabulary terms`);
  }
  fs.writeFileSync(out, JSON.stringify(all));
  await b.close();
})().catch(e => { console.error('FAILED', e.message.slice(0, 600)); process.exit(1); });
