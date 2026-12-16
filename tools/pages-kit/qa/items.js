// Clue check for a lesson's questions. Usage: node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/82
// Item bank (items.js): for each item, the option lengths, whether the key is the longest, and whether it is longer than
// 1.3 x the next; then the DOK spread by surface. Missions (missions.js): the same for each case's decide options, and the
// place of the pick answer among the pick buttons (pick buttons are NOT shuffled on the page; decide options are).
// It also reports when the key is the shortest option: overcorrecting the first clue makes the other (8.2 first had the key
// shortest in 8 of 14 mission decide tasks).
// Targets: key longest, and key shortest, each in no more than about chance (1 in 4 for four options, 1 in 3 for three),
// never longer than 1.3 x the next; pick answers spread over the first, second and third buttons.
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
if (!dir) { console.log('usage: node tools/pages-kit/qa/items.js <lesson source folder>'); process.exit(2); }
const report = (label, rows) => {
  let longest = 0, clear = 0, shortest = 0;
  for (const r of rows) {
    const L = r.opts.map(o => o.length), k = r.key, s = [...L].sort((a, b) => b - a);
    const isL = L[k] === s[0] && L.filter(x => x === s[0]).length === 1, isC = isL && s[0] > 1.3 * s[1];
    const lo = s[s.length - 1], isS = L[k] === lo && L.filter(x => x === lo).length === 1;
    longest += isL; clear += isC; shortest += isS;
    console.log(`${isC ? 'CLUE' : isL ? 'long' : isS ? 'shrt' : '    '} ${r.id.padEnd(9)} ${L.join('/').padEnd(16)} key#${k}${r.extra || ''}`);
  }
  console.log(`${label}: key longest in ${longest} of ${rows.length}, by more than 1.3x in ${clear}; key shortest in ${shortest}\n`);
};
const w = {};
new Function('window', fs.readFileSync(path.join(dir, 'items.js'), 'utf8'))(w);
report('items', w.ITEMS.map(it => ({id: it.id.replace(/^u\d+-/, ''), opts: it.opts.map(o => o[0]), key: it.opts.findIndex(o => o[1])})));
const dok = {};
w.ITEMS.forEach(it => { const k = it.surf + ' DOK' + it.dok; dok[k] = (dok[k] || 0) + 1; });
console.log('DOK spread:', JSON.stringify(dok), '\n');
const mf = path.join(dir, 'missions.js');
if (fs.existsSync(mf)) {
  let m = {U2: {soln: {missions() {}, reading() {}}}};
  try { new Function('window', 'U2', fs.readFileSync(mf, 'utf8'))(m, m.U2); }
  catch (e) {   // a missions file that reads unit data or the lesson's models: load them for real, without a browser
    const unit = path.relative(path.join(__dirname, '..'), path.resolve(dir, '..', '..'));
    m = require('../tests/load')(['simkit', 'elements', 'chem', 'rxn', 'soln'],
      [path.join(unit, 'common.js')].concat(fs.existsSync(path.join(dir, 'sims.js')) ? [path.relative(path.join(__dirname, '..'), path.join(dir, 'sims.js'))] : []));
    m.U2.soln.missions = () => {};
    new Function('window', 'U2', 'document', fs.readFileSync(mf, 'utf8'))(m, m.U2, {getElementById: () => null});
  }
  const M = m.MISSIONS, rows = [], picks = [0, 0, 0, 0];
  for (const t of M.order) for (const c of M[t].cases) {
    let extra = '';
    if (c.pick) { const i = c.pick.opts.findIndex(o => o[0] === c.pick.ans); picks[i]++; extra = `  pick answer at button ${i + 1} of ${c.pick.opts.length}${c.pick.q ? ', own question' : ''}`; }
    if (c.opts) rows.push({id: c.id, opts: c.opts.map(o => o[0]), key: c.opts.findIndex(o => o[1]), extra});
  }
  report('missions decide', rows);
  console.log('pick answers at buttons 1, 2, 3, 4:', picks.join(', '));
}
