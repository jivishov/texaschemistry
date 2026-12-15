// Clue check for a lesson's questions. Usage: node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/82
// Item bank (items.js): for each item, the option lengths, whether the key is the longest, and whether it is longer than
// 1.3 x the next; then the DOK spread by surface. Missions (missions.js): the same for each case's decide options, and the
// place of the pick answer among the pick buttons (pick buttons are NOT shuffled on the page; decide options are).
// Targets used for Lesson 8.1: key longest in no more than about a quarter of the items (chance), never by more than
// 1.3 x; pick answers spread over the first, second and third buttons.
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
if (!dir) { console.log('usage: node tools/pages-kit/qa/items.js <lesson source folder>'); process.exit(2); }
const report = (label, rows) => {
  let longest = 0, clear = 0;
  for (const r of rows) {
    const L = r.opts.map(o => o.length), k = r.key, s = [...L].sort((a, b) => b - a);
    const isL = L[k] === s[0] && L.filter(x => x === s[0]).length === 1, isC = isL && s[0] > 1.3 * s[1];
    longest += isL; clear += isC;
    console.log(`${isC ? 'CLUE' : isL ? 'long' : '    '} ${r.id.padEnd(9)} ${L.join('/').padEnd(16)} key#${k}${r.extra || ''}`);
  }
  console.log(`${label}: key longest in ${longest} of ${rows.length}, by more than 1.3x in ${clear}\n`);
};
const w = {};
new Function('window', fs.readFileSync(path.join(dir, 'items.js'), 'utf8'))(w);
report('items', w.ITEMS.map(it => ({id: it.id.replace(/^u\d+-/, ''), opts: it.opts.map(o => o[0]), key: it.opts.findIndex(o => o[1])})));
const dok = {};
w.ITEMS.forEach(it => { const k = it.surf + ' DOK' + it.dok; dok[k] = (dok[k] || 0) + 1; });
console.log('DOK spread:', JSON.stringify(dok), '\n');
const mf = path.join(dir, 'missions.js');
if (fs.existsSync(mf)) {
  const m = {U2: {soln: {missions() {}, reading() {}}}};
  new Function('window', 'U2', fs.readFileSync(mf, 'utf8'))(m, m.U2);
  const M = m.MISSIONS, rows = [], picks = [0, 0, 0, 0];
  for (const t of M.order) for (const c of M[t].cases) {
    let extra = '';
    if (c.pick) { const i = c.pick.opts.findIndex(o => o[0] === c.pick.ans); picks[i]++; extra = `  pick answer at button ${i + 1} of ${c.pick.opts.length}${c.pick.q ? ', own question' : ''}`; }
    if (c.opts) rows.push({id: c.id, opts: c.opts.map(o => o[0]), key: c.opts.findIndex(o => o[1]), extra});
  }
  report('missions decide', rows);
  console.log('pick answers at buttons 1, 2, 3, 4:', picks.join(', '));
}
