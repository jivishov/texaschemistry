// Lesson 6.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides 8 and 12 open on a prediction card,
// slide 15 on its rule card, slide 17 on its rule card and the metals card, each with the animation hidden).
// The runtime zooms slide 13's summary table by column (rows are not units, as on 5.5's slide 13); a bench equation is one unit,
// "the equation", whether its term boxes stand on one row or break after the arrow onto two (propane).
const AF={2:[0,7],6:[0,9],8:[1,7],9:[0,7],10:[0,7],11:[0,10],12:[1,6],15:[1,9],16:[0,8],17:[2,9],18:[0,8],19:[0,12]};
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i),fr=s=>rg(...AF[s]),hid=s=>'s'+String(s).padStart(2,'0')+'-sim';
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.id===hid(s)),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id));
  return [
  ['every animation host is a unit with fill 0.6 or more on every frame that shows it (106 frames on 12 slides; slide 8 has 8 frames since brief 01b)',Object.keys(AF).every(s=>fr(+s).every(f=>has(+s,f,r=>r.kind==='animation'&&r.id===hid(s)&&r.fill>=.6)))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['no animation unit while the animation is hidden (slide 8 frame 0, slide 12 frame 0, slide 15 frame 0, slide 17 frames 0 and 1); the prediction and rule covers are units there',
    [[8,0],[12,0],[15,0],[17,0],[17,1]].every(([s,f])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part'))&&kind(8,0,'prompt')&&kind(12,0,'prompt')&&kind(15,0,'rule')&&kind(17,0,'rule','s17-rule')&&kind(17,1,'card','s17-c1')],
  ['slide 5: each of the ten word cards is a unit (4, 3 and 3 per frame), and the targets card',cnt(5,1,r=>r.kind==='wcard')===4&&cnt(5,2,r=>r.kind==='wcard')===3&&cnt(5,3,r=>r.kind==='wcard')===3
    &&rg(1,10).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i))&&kind(5,0,'card','s05-ican')],
  ['slide 5: the color legend is a unit',kind(5,4,'legend','s05-leg')],
  ['slide 13: each column of the summary is a unit as it builds (1, 2, 3; rows are not units: the runtime zooms this table by column), the thread line, the write frame and the bank',
    cnt(13,1,r=>r.kind==='column')===1&&cnt(13,2,r=>r.kind==='column')===2&&rg(3,8).every(f=>cnt(13,f,r=>r.kind==='column')===3)&&kind(13,7,'line','s13-thread')&&kind(13,8,'frames')&&kind(13,8,'bank')],
  ['slide 14: each warm-up answer row is a unit (3), and the timer prompt',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row')===3)&&kind(14,1,'card')],
  ['slide 19: each you-do row is a unit (3) on the you-do frames and the answers',rg(8,12).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd')===3)],
  ['slide 19: the steps card, the I do card and the we do cards are units',rg(0,5).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,5).every(f=>kind(19,f,'card','s19-i'))&&kind(19,6,'card','s19-w')&&kind(19,7,'card','s19-w2')],
  ['the scenes: the 3D view and the model caption on every key, the tally from the form key on (slides 6, 11 rxnAtoms; 17 sodium); slide 18 (mgo) with its equation line',
    all(6,rg(0,3),['the 3D view','the model caption'])&&all(6,[4,5],['the 3D view','the tally','the model caption'])&&all(11,rg(0,3),['the 3D view','the model caption'])&&all(11,rg(4,6),['the 3D view','the tally','the model caption'])
    &&all(17,[6,7],['the 3D view','the tally','the model caption'])&&all(18,[3,4,5],['the 3D view','the equation','the tally','the model caption'])],
  ['the equation lines are units: slides 6 (with its parts), 8, 11, 12 (the student\'s and the fixed), 15, 16, 17, 18, 19',
    all(6,[6,7],['the equation and its parts','the products'])&&all(6,[8,9],['the equation'])&&all(8,rg(4,7),['the equation'])&&all(11,rg(7,10),['the equation'])&&all(12,[5,6],['the student\'s equation'])&&part(12,6,'the fixed equation')
    &&all(15,rg(1,9),['the equation'])&&all(16,[...rg(0,6),8],['the equation'])&&all(17,[4,5,9],['the equation'])&&all(18,[2,3,4,5,6,8],['the equation'])&&all(19,rg(0,12),['the equation'])],
  ['the tallies are units: the scenes (6, 11, 17, 18), the student\'s equation (12) and the bench (15, 16, 19)',
    all(6,[4,5],['the tally'])&&all(11,[...rg(4,8),10],['the tally'])&&!part(11,9,'the tally')&&all(12,[5,6],['the tally'])&&all(15,rg(1,9),['the tally'])&&all(16,[...rg(0,6),8],['the tally'])&&all(17,[4,5,6,7,9],['the tally'])&&all(18,[...rg(2,6),8],['the tally'])&&all(19,rg(0,12),['the tally'])],
  ['the word lines are units (slides 16, 17, 18) and the bench\'s step line and question where shown',all(16,[7,8],['the word line'])&&all(17,[2,3,4,5,8,9],['the word line'])&&all(18,[0,1,2,7,8],['the word line'])
    &&all(15,[3,6,7,9],['the step line'])&&all(16,[2,5,6],['the step line'])&&part(19,4,'the step line')&&part(16,4,'the question')&&all(17,[2,3],['the hints'])],
  ['each chip row is a unit: the hook\'s counts (2), the atoms in 2H₂O (8), the reading in molecules (8; on frame 4 the molecules under it, brief 01d item 3), the sealed jar\'s readings (11, brief 01c item 1) and the check\'s masses (11), the simulated readings (9, 10), the launch\'s reading cards (3)',
    all(2,rg(0,7),['the counts'])&&all(8,[2,3],['the atoms in 2H₂O'])&&all(8,rg(4,5),['in molecules'])&&!part(8,4,'in moles')&&all(8,[4],['the molecules'])&&!part(8,5,'the molecules')&&all(11,[7,8],['the readings'])&&all(11,[9,10],['the masses'])&&all(9,rg(0,7),['simulated readings'])&&all(10,rg(0,7),['simulated readings'])
    &&cnt(3,1,r=>r.kind==='card')===1&&cnt(3,2,r=>r.kind==='card')===2],
  ['each balance with its display is a unit (slides 9, 10), and the hook\'s balance with its bricks (2)',all(9,rg(0,2),['the open cup on its balance'])&&all(9,rg(3,7),['the open cup on its balance','the sealed jar on its balance'])&&all(10,rg(0,7),['the bag on its balance'])&&all(2,rg(0,7),['the balance and the bricks'])],
  ['slide 8\'s two water molecules and slide 12\'s pair: each model a unit, with its labels (no sentence on the canvas: the band caption carries it; brief 01a item 1)',all(8,rg(1,3),['the two water molecules','2H₂O and its labels'])&&all(12,[1,2],['2H₂O','H₂O₂'])&&!part(12,2,'the sentence')&&all(12,[3,4],['2H₂O: water','H₂O₂: hydrogen peroxide'])&&![3,4].some(f=>part(12,f,'the sentence'))],
  ['every rule card is a unit on its frame (slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18)',[[6,7],[7,6],[8,5],[9,7],[10,5],[11,8],[12,4],[15,0],[16,6],[17,0],[18,6]].every(([s,f])=>kind(s,f,'rule'))],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale) and the driving question (slides 1, 3)',[[4,0],[20,0],[21,0],[22,0],[23,0],[24,3]].every(([s,f])=>kind(s,f,'prompt'))&&kind(25,0,'scale')&&kind(1,0,'prompt')&&kind(3,3,'prompt','s03-dq')],
  ['the caption under each wide slide\'s picture is a unit on every frame that shows it',[[6,0,6],[8,1,4],[9,0,4],[10,0,2],[11,0,7],[12,1,2],[15,1,6],[16,0,5],[17,2,7],[18,0,5]].every(([s,a,b])=>rg(a,b).every(f=>kind(s,f,'caprow')))],
  ['slide 7: each state card, the check and the strip are units',kind(7,5,'card','s07-s')&&kind(7,5,'card','s07-l')&&kind(7,5,'card','s07-g')&&kind(7,5,'card','s07-aq')&&kind(7,7,'check','s07-check')&&kind(7,9,'card','s07-strip')],
  ['every check card with its options (11, plus the three predict-now questions and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17]];};
