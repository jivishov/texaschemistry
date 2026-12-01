// Lesson 5.3: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows its
// options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame counts are those of gen_slides.py's TIMES.
const NF={2:7,6:10,7:9,8:9,9:8,10:11,11:10,14:8,15:7,16:11,17:11,18:14};
const HOST={2:'s02-sim',6:'s06-sim',7:'s07-sim',8:'s08-sim',9:'s09-sim',10:'s10-sim',11:'s11-sim',14:'s14-sim',15:'s15-sim',16:'s16-sim',17:'s17-sim',18:'s18-sim'};
/* slide 18: the map steps aside for the you-do (frames 10 to 13) */
const shown=s=>[...Array(NF[s]).keys()].filter(f=>s!==18||f<10);
const part=(s,f,l)=>r=>r.kind==='part'&&(typeof l==='string'?r.label===l:l.test(r.label||''));
module.exports=(rec,{has,cnt})=>{
  const P=(s,f,l)=>has(s,f,part(s,f,l));
  return [
  ['every animation host is a unit with fill 0.6 or more on every frame that shows it',Object.entries(HOST).every(([s,id])=>shown(+s).every(f=>has(+s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6)))],
  ['slide 18: the map is not a unit while it steps aside for the you-do (frames 10 to 13)',[10,11,12,13].every(f=>!has(18,f,r=>r.kind==='animation'))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['slide 5: each of the eight word cards is a unit (four on frame 1, four on frame 2)',cnt(5,1,r=>r.kind==='wcard')===4&&cnt(5,2,r=>r.kind==='wcard')===4&&new Set(rec.filter(r=>r.s===5&&r.kind==='wcard').map(r=>r.id)).size===8],
  ['slide 5: the targets and the color legend are units',has(5,0,r=>r.id==='s05-ican')&&has(5,3,r=>r.kind==='legend')],
  ['slide 12: each column of the summary table is a unit (the runtime zooms this table by column)',cnt(12,8,r=>r.kind==='column')===3],
  ['slide 13: each warm-up answer row is a unit (3)',cnt(13,4,r=>r.kind==='row')===3],
  ['slide 18: each you-do answer row is a unit (3)',cnt(18,13,r=>r.kind==='row')===3],
  ['convMap, slides 6 to 9 and 18: each station is a unit',[[6,6],[7,4],[8,5],[9,4],[18,4],[18,9]].every(([s,f])=>['the grams station','the moles station','the particles station'].every(l=>P(s,f,l)))],
  ['convMap: each arrow label is a unit (two forward, two backward; slide 7 at the combined factor hides the backward ones)',[[6,6],[8,5],[9,4],[18,9]].every(([s,f])=>cnt(s,f,r=>r.kind==='part'&&/^forward: /.test(r.label))===2&&cnt(s,f,r=>r.kind==='part'&&/^backward: /.test(r.label))===2)&&cnt(7,4,r=>r.kind==='part'&&/^forward: /.test(r.label))===2],
  ['convMap: each factor, the middle value and the result are units (slides 6, 8, 18), the given too',[[6,6],[8,5],[18,9]].every(([s,f])=>cnt(s,f,r=>r.kind==='part'&&/^the factor /.test(r.label))===2&&P(s,f,'the middle value')&&P(s,f,'the result')&&P(s,f,'the given'))&&P(7,7,'the given')&&P(9,4,'the result')&&P(18,4,/^the factor 2 O atoms/)],
  ['convMap: the struck setups and the check lines are units',P(7,2,'the struck setup')&&P(7,3,'the struck setup')&&P(6,6,'the check line')&&P(8,5,'the check line')],
  ['diamondStone: the stone, the nickel, the ruler, the count, the crystal, the cell and the "across" line are units',P(10,0,'the stone')&&P(10,0,'the nickel')&&P(10,0,'the ruler')&&P(10,0,'drawn to the same scale')&&P(10,1,'the count')&&P(10,3,'the crystal')&&P(10,4,/four neighbors/)&&P(10,5,'one cell lit')&&P(10,5,'the cell: edge and atoms')&&P(10,7,'about 18 million cells across')],
  ['calcKeys: the screen and the key row are units; the fix\'s two sequences and the task',P(11,4,'the screen')&&P(11,4,'the keys')&&P(11,6,'the written result')&&P(14,3,'the task')&&P(14,3,'the screen')&&P(14,4,'the first right sequence')&&P(14,4,'the second right sequence')],
  ['sizeLine: the line, each zone and its label, each pin are units',P(15,0,'the line')&&P(15,0,'one mole: 6.022 × 10²³')&&['the mass zone','the moles zone','the particle zone'].every(l=>P(17,0,l))&&cnt(17,0,r=>r.kind==='part'&&/in a sample you can see|small molecule/.test(r.label))===3&&cnt(15,3,r=>r.kind==='part'&&/^the pin /.test(r.label))===2&&cnt(17,4,r=>r.kind==='part'&&/^the pin /.test(r.label))===2],
  ['nickelChain: the bag, the roll, each station, each bridge, the rolls and the check line are units',P(2,0,'the bag on the scale')&&P(2,1,'one roll of nickels')&&['the grams station','the rolls station','the nickels station'].every(l=>P(2,4,l))&&P(2,4,'bridge 1')&&P(2,4,'bridge 2')&&P(2,3,'six rolls and a quarter roll')&&P(2,5,'the check line')],
  ['atomCount: the molecule, the formula, the sample and each chip of the chain are units',P(16,0,'the molecule')&&P(16,0,'the formula')&&P(16,0,'the sample')&&P(16,3,/^the count: /)&&P(16,3,/^the result: /)&&P(16,6,'one formula unit')&&P(16,6,'not molecules')&&P(16,9,'the formula card')],
  ['every rule card is a unit on its frame',[[6,7],[7,6],[8,6],[9,5],[10,8],[11,7],[14,5],[15,4],[16,8],[17,8]].every(([s,f])=>has(s,f,r=>r.kind==='rule'))],
  ['every prompt of the routine slides is a unit (slides 4, 19 to 24)',[[4,0],[19,0],[20,0],[21,0],[22,0],[23,3]].every(([s,f])=>has(s,f,r=>r.kind==='prompt'))&&has(24,0,r=>r.kind==='scale')],
  ['the caption under the picture is a unit (slide 16)',[0,5,10].every(f=>has(16,f,r=>r.kind==='caption'))],
  ['every check card with its options (10)',new Set(rec.filter(r=>r.kind==='check'&&/-check$/.test(r.id)).map(r=>r.id)).size===10]]};
