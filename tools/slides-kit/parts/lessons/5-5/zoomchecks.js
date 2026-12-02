// Lesson 5.5: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows its
// options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame counts are those of gen_slides.py's TIMES.
// Brief 01a item 3: the last two checks run zoomparts.js (this folder) in a child process on the same deck and theme: (a) every label and
// shape box the painter records whose centre lies inside a sub-unit lies wholly inside it (2 px), on every frame with an animation; (b)
// with each sub-unit zoomed and settled, those boxes lie inside the visible area (the zoom's clip, the slide, above the footer). A
// neighbour's box the clip cuts is allowed and counted ("sliced neighbours"). It also writes the zoomparts sheet.
const NF={2:8,6:11,7:10,8:11,9:6,10:10,11:8,12:7,15:11,16:12,17:9,18:11};
const fr=s=>[...Array(NF[s]).keys()];
const cp=require('child_process'),fs=require('fs'),path=require('path');
function zoomparts(){const theme=process.argv[2]||'light',out=path.join(process.env.OUT,'zoomparts-'+theme+'.json');
  const r=cp.spawnSync(process.execPath,[path.join(__dirname,'zoomparts.js'),theme],{env:process.env,encoding:'utf8',maxBuffer:64<<20});
  fs.writeFileSync(path.join(process.env.OUT,'zoomparts-'+theme+'.log'),(r.stdout||'')+(r.stderr?'\n--- stderr ---\n'+r.stderr:''));
  try{return JSON.parse(fs.readFileSync(out,'utf8'))}catch(e){return null}}
module.exports=(rec,{has,cnt})=>{const Z=zoomparts(),zs=Z?new Set(Z.sliced.map(x=>x.slide+'|'+x.unit+'|'+x.kind+'|'+x.text)).size:0;const parts=(s,f,labels)=>labels.every(l=>has(s,f,r=>r.kind==='part'&&r.label===l));return [
  ['every animation host is a unit with fill 0.6 or more on every frame that shows it (114 frames on 12 slides)',Object.keys(NF).every(s=>fr(+s).every(f=>has(+s,f,r=>r.kind==='animation'&&r.id==='s'+String(s).padStart(2,'0')+'-sim'&&r.fill>=.6)))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['slide 5: each of the eight word cards is a unit (four per frame)',cnt(5,1,r=>r.kind==='wcard')===4&&cnt(5,2,r=>r.kind==='wcard')===4],
  ['slide 5: the color legend is a unit',has(5,3,r=>r.kind==='legend')],
  ['slide 13: each column of the summary table is a unit (the runtime zooms this table by column; rows are not units, report 01)',cnt(13,3,r=>r.kind==='column')===3&&cnt(13,8,r=>r.kind==='column')===3],
  ['slide 14: each warm-up answer row is a unit (3)',cnt(14,4,r=>r.kind==='row')===3],
  ['slide 18: each you-do answer row is a unit (3)',cnt(18,10,r=>r.kind==='row')===3],
  ['molFamily: each molecule of the families row is a unit (slides 8, 9)',parts(8,0,['formaldehyde','the key'])&&parts(8,2,['formaldehyde','acetic acid'])&&parts(8,4,['formaldehyde','acetic acid','glucose','the percent row'])
    &&parts(8,8,['nitrogen dioxide','dinitrogen tetraoxide'])&&parts(8,9,['pair A','pair B','pair C'])&&parts(8,10,['benzene','acetylene'])&&parts(9,0,['water','carbon dioxide','methane','molecular = empirical'])&&parts(9,3,['water','carbon dioxide','methane'])],
  ['molFamily: the lattice is a unit on the check frame (slide 9 frame 4, alone), the lattice and the picked formula unit on the answer frame (frame 5)',parts(9,5,['the lattice','the formula unit'])&&parts(9,4,['the lattice'])&&!has(9,4,r=>r.kind==='part'&&r.label==='the formula unit')],
  ['reduceFormula: the model, the counts, the tile row, each ÷ bridge, the result and the check line are units (slides 6, 7)',parts(6,0,['the model','the counts'])&&parts(6,3,['the model','the formula with its tiles'])
    &&parts(6,6,['the formula with its tiles','C bridge','H bridge','O bridge','the result line','the check line'])&&parts(6,10,['the formula with its tiles','H bridge','O bridge','the result line'])
    &&parts(7,1,['the formula with its tiles','C bridge','H bridge','O bridge','the result line','the check line'])&&parts(7,5,['the formula with its tiles','C bridge','H bridge','the result line'])&&parts(7,9,['the formula with its tiles','C bridge','H bridge','the result line'])],
  ['multipleK: the bar, the block row, the k line, the tiles and the check are units (slides 10, 11, 12)',parts(10,0,['the bar','the blocks'])&&parts(10,6,['the bar','the blocks','the k line','the tiles','the check'])&&parts(10,9,['the bar','the blocks','the k line','the molecular formula'])
    &&parts(11,3,['the bar','the blocks','the k line','the molecular formula'])&&parts(11,7,['the bar','the blocks','the k line','the molecular formula'])&&parts(12,1,['acetylene','benzene','empirical formula mass','the caption'])&&parts(12,5,['the bar and the blocks'])&&parts(12,6,['the bar and the blocks','half a unit: impossible'])],
  ['pctToFormula: each row of the ladder and each element column is a unit (slides 15 to 18); where a ladder-wide line stands inside a column\'s strip (CO₂ from its moles, the two lab runs) the rows are the units and "the elements" holds the discs (brief 01a item 3)',parts(15,8,['carbon column','hydrogen column','percent by mass','grams in 100 g','moles','÷ smallest','the empirical formula','the k line'])&&parts(15,10,['nitrogen column','oxygen column','percent by mass','moles','÷ smallest','the empirical formula'])
    &&parts(16,2,['carbon column','oxygen column','percents are not moles'])&&parts(16,4,['the elements','percent by mass','percents are not moles','moles','÷ smallest','the empirical formula'])&&parts(16,5,['the lab masses','magnesium column','oxygen column'])&&parts(16,9,['the lab masses','the elements','the oxygen','moles','÷ smallest','the empirical formula'])&&parts(16,11,['carbon column','hydrogen column','moles','÷ smallest','the empirical formula'])
    &&parts(17,6,['iron column','oxygen column','grams in 100 g','moles','÷ smallest','round to 1 : 2?','the empirical formula'])&&parts(17,8,['the ratio','× 3'])
    &&parts(18,2,['carbon column','hydrogen column','oxygen column','percent by mass','moles','÷ smallest','the empirical formula','the k line'])&&parts(18,5,['iron column','oxygen column','moles','÷ smallest','the empirical formula','ionic'])&&parts(18,10,['the lab masses','the elements','the oxygen','moles','÷ smallest','the empirical formula'])],
  ['beadBags: each bag, the shared mix, the share bars and the balance are units (slide 2)',parts(2,0,['bag 1','bag 2','bag 3'])&&parts(2,5,['bag 1','bag 2','bag 3','the shared mix','the share bars'])&&parts(2,7,['the balance'])],
  ['every chip row is a unit: slide 3\'s percents, slide 8\'s percent caption, the canvas chip rows (the counts, the shared mix, the percent row)',has(3,3,r=>r.kind==='chips'&&r.id==='s03-pc')&&has(8,5,r=>r.id==='s08-p5')&&parts(6,0,['the counts'])&&parts(2,3,['the shared mix'])&&parts(8,5,['the percent row'])],
  ['every rule card is a unit on its frame',[[6,8],[7,7],[8,6],[9,3],[10,7],[11,5],[12,4],[15,8],[16,9],[17,6]].every(([s,f])=>has(s,f,r=>r.kind==='rule'))],
  ['every prompt of the routine slides is a unit (slides 4, 19 to 24)',[[4,0],[19,0],[20,0],[21,0],[22,0],[23,3],[24,0]].every(([s,f])=>s===24?has(s,f,r=>r.kind==='scale'):has(s,f,r=>r.kind==='prompt'))],
  ['the caption under the picture is a unit (slides 9, 16, 17, 18)',has(9,0,r=>r.kind==='caption')&&has(16,5,r=>r.kind==='caption')&&has(17,0,r=>r.kind==='caption')&&has(18,3,r=>r.kind==='caption')],
  ['every check card with its options (10, plus the three predict-now questions and the three answers on slide 23)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size>=16],
  [Z?`zoomparts (a): on ${Z.frames} frames with an animation, ${Z.units} sub-unit boxes hold the ${Z.boxesA} painter boxes whose centre lies inside them (2 px); sub-units that cut their own: ${Z.failsA.length}`:'zoomparts (a): zoomparts.js gave no result (see zoomparts-<theme>.log)',!!Z&&Z.frames===Object.values(NF).reduce((x,y)=>x+y,0)&&Z.units>0&&!Z.failsA.length&&!Z.errors.length],
  [Z?`zoomparts (b): ${Z.zooms} sub-units zoomed and settled; their ${Z.boxesB} own boxes inside the visible area (the zoom's clip, the slide, above the footer): ${Z.failsB.length} outside; sliced neighbours (allowed) ${Z.sliced.length} boxes over the zoomed states, ${zs} distinct; sheet ${Z.shots} shots of ${Z.instances} instances${Z.missing.length?', missing '+Z.missing.join(', '):''}`:'zoomparts (b): zoomparts.js gave no result',
    !!Z&&Z.zooms===Z.units&&!Z.failsB.length&&!Z.missing.length&&(process.env.ZP_SHEET==='0'||Z.shots>0)]]};
