// Lesson 6.3: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py. Two slides carry two hosts: slide 7 (the
// silver scene, s07-sim, frames 0 to 6; the chalk equation over it, s07-ox, frames 7 to 9), slide 15 (the copper scene, frames 1 to 6;
// its equation with chips, s15-ox, frames 6 and 7), slide 16 (the halogen scene, 0 to 5; s16-ox, 6 and 7) and slide 17 (the mgo scene,
// 0 to 5; s17-ox, 5; the five equations of s17-eq, 6 to 10). Slide 13's summary is a .g3 grid, so each of its three columns is a unit
// (the brief's "each column"); its rules strip carries data-zoom="strip". Four short oxNum captions (slide 10 frames 6 and 7, slide 12
// frames 1 and 2: one short line, under 60% even at 2.2x) and the two small you-do cards (slides 12 and 19) carry data-zoom="none".
const H={2:{'s02-sim':[0,6]},3:{'s03-sim':[0,6]},6:{'s06-sim':[2,3,4,5,7,8]},7:{'s07-sim':[0,6],'s07-ox':[7,9]},8:{'s08-sim':[2,5]},9:{'s09-sim':[0,6]},
  10:{'s10-sim':[4,10]},11:{'s11-sim':[1,7]},12:{'s12-sim':[0,7]},15:{'s15-sim':[1,6],'s15-ox':[6,7]},16:{'s16-sim':[0,5],'s16-ox':[6,7]},
  17:{'s17-sim':[0,5],'s17-ox':[5,5],'s17-eq':[6,10]},18:{'s18-sim':[1,2,3,4,5,6,7,8,11,12]},19:{'s19-sim':[0,10]}};
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i),frs=v=>v.length===2?rg(...v):v;
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+frs(v).length,0),0);
  const COVER=[[3,7],[3,8],[6,0],[6,1],[6,6],[8,0],[8,1],[9,7],[9,8],[10,0],[10,1],[10,2],[10,3],[11,0],[15,0],[15,8],[15,9],[18,0],[18,9],[18,10]];
  const CAP={7:[0,4],9:[0,4],10:[4,5,8],11:[1,5],12:[0,3,4,5],15:[1,6],16:[0,4],17:[0,1,2,3,4,5,8],18:[1,8]};
  const RULES={6:[[1],'s06-rc'],7:[[5,6],'s07-rule'],8:[[0,1],'s08-rc'],9:[[5,6],'s09-rule'],10:[[2,3],'s10-rule'],11:[[0],'s11-rc'],15:[[0],'s15-rc'],18:[[0],'s18-rc']};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames, the second hosts of slides 7, 15, 16 and 17 included)`,
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>frs(v).every(f=>anim(+s,f,id))))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['no animation unit on the frames where every host is hidden (the rule, prompt and check covers of slides 3, 6, 8, 9, 10, 11, 15 and 18); the cover cards are units there',
    COVER.every(([s,f])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part'))
    &&kind(3,7,'prompt','s03-dq')&&kind(6,0,'prompt','s06-c0')&&kind(6,1,'rule','s06-rc')&&kind(6,6,'prompt','s06-c1')&&kind(9,7,'check','s09-check')&&kind(15,8,'check','s15-check')&&kind(18,9,'card','s18-box')],
  ['slide 5: the three targets card, each of the eight word cards a unit (4 and 4) and the color legend',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===4&&cnt(5,2,r=>r.kind==='wcard'&&r.fill>=.6)===4
    &&rg(1,8).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slide 13: each of the summary\'s three columns (What moves, Evidence, Example) is a unit on every frame (a .g3 grid; rows build per press), the rules strip from frame 2, the thread line on frame 3, the write frame and the bank on frame 4',
    rg(0,4).every(f=>cnt(13,f,r=>r.kind==='column'&&r.id==='s13-sum'&&r.fill>=.6)===3)&&rg(2,4).every(f=>kind(13,f,'strip','s13-rs'))&&!kind(13,1,'strip','s13-rs')
    &&kind(13,3,'line','s13-thread')&&kind(13,4,'frames')&&kind(13,4,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3&&kind(14,f,'card'))],
  ['slide 19: each you-do row (task and answer) is a unit (3) on the you-do frames 6 to 10; the steps card, the I do, "Also" and we do cards',
    rg(6,10).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3)&&rg(0,3).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,3).every(f=>kind(19,f,'card','s19-i'))
    &&kind(19,3,'card','s19-sr')&&rg(4,5).every(f=>kind(19,f,'card','s19-w'))],
  ['the scenes (slides 7, 9, 15, 16, 17): the 3D view on every key frame; the equation line and the tally on the form key (vinegar: the tally beside the scene at form, the equation and tally when the side column is shown; copper and mgo under their oxNum picture, slide 15 frame 6 and slide 17 frame 5: the tally alone)',
    all(7,rg(0,6),['the 3D view'])&&all(7,[4],['the equation','the tally'])&&all(9,rg(0,4),['the 3D view'])&&all(9,[4],['the tally'])&&all(9,[5,6],['the equation','the tally'])
    &&all(15,rg(1,5),['the 3D view'])&&all(15,[5],['the equation','the tally'],'s15-sim')&&all(15,[6],['the tally'],'s15-sim')&&!has(15,6,r=>r.id==='s15-sim'&&r.label==='the equation')&&all(16,rg(0,5),['the 3D view'])&&all(16,[4],['the equation','the tally'])
    &&all(17,rg(0,4),['the 3D view'])&&all(17,[4],['the equation','the tally'],'s17-sim')&&all(17,[5],['the tally'],'s17-sim')&&!has(17,5,r=>r.id==='s17-sim'&&r.label==='the equation')],
  [`each caption under a scene or an equation is a unit on every frame that shows it (${Object.entries(CAP).map(([s,v])=>'slide '+s+' '+frs(v).join('/')).join('; ')}); the four short captions with data-zoom="none" are not (slide 10 frames 6, 7; slide 12 frames 1, 2)`,
    Object.entries(CAP).every(([s,v])=>frs(v).every(f=>kind(+s,f,'caprow')))&&[[10,6],[10,7],[12,1],[12,2]].every(([s,f])=>!has(s,f,r=>r.kind==='caprow'))],
  ['each beaker with its labels is a unit, with its status badge (slide 3 frames 0 to 6; slide 6 frames 2 to 5 the three beakers and two badges, frames 7 and 8 beaker 1 at the start and an hour later)',
    all(3,[0,1],['beaker 1 with its labels','the status badge'])&&all(3,[2,3],['beaker 2 with its labels','the status badge'])&&all(3,rg(4,6),['beaker 3 with its labels','the status badge'])
    &&all(6,rg(2,5),['Beaker 1','Beaker 2','Beaker 3','the status badge 1','the status badge 2'])&&all(6,[7,8],['beaker 1, start','beaker 1, an hour later'])],
  ['each formula with its chips, each sum line and check line (slides 10, 11, 12): every frame that shows them',
    all(10,rg(4,10),['the formula with its chips'])&&all(10,[7,8,10],['the sum line'])&&all(10,[8],['the check line'])
    &&all(11,rg(1,7),['the formula with its chips'])&&all(11,[3],['the sum line'])&&all(11,[7],['the line'])
    &&all(12,rg(0,7),['the formula with its chips'])&&all(12,[2,3,5,7],['the sum line'])],
  ['each equation with its chips and each change line (slides 7, 8, 15, 16, 17, 19): every frame that shows them',
    all(7,rg(7,9),['the equation'],'s07-ox')&&all(8,rg(2,5),['the equation'])&&all(15,[6,7],['the equation with its chips'],'s15-ox')&&[6,7].every(f=>cnt(15,f,r=>r.kind==='part'&&r.id==='s15-ox'&&r.label==='the change line'&&r.fill>=.6)===3)
    &&all(16,[6,7],['the equation with its chips'],'s16-ox')&&cnt(16,7,r=>r.kind==='part'&&r.label==='the change line'&&r.fill>=.6)===2&&!has(16,6,r=>r.label==='the change line')
    &&all(17,[5],['the equation with its chips'],'s17-ox')&&cnt(17,5,r=>r.kind==='part'&&r.id==='s17-ox'&&r.label==='the change line'&&r.fill>=.6)===2
    &&all(17,rg(6,10),['the equation with its chips'],'s17-eq')&&[6,7,10].every(f=>cnt(17,f,r=>r.kind==='part'&&r.id==='s17-eq'&&r.label==='the change line'&&r.fill>=.6)===2)&&all(17,[8],['the line'],'s17-eq')
    &&!has(17,9,r=>r.label==='the change line')&&all(19,rg(0,10),['the equation with its chips'])&&[2,3].every(f=>cnt(19,f,r=>r.kind==='part'&&r.label==='the change line'&&r.fill>=.6)===2)&&all(19,rg(5,10),['the line'])],
  ['the sorter (slide 18): the equation and the ladder on every frame that shows it, the result line where it answers (frames 3, 6, 8, 12)',
    all(18,[...rg(1,8),11,12],['the equation','the ladder'])&&all(18,[3,6,8,12],['the result line'])&&!has(18,11,r=>r.label==='the result line')],
  ['slide 18: the reading\'s box and its table card are units (frames 9 and 10)',kind(18,9,'card','s18-box')&&kind(18,10,'card','s18-box')&&kind(18,10,'card','s18-two')],
  [`every rule card is a unit on its frames (${Object.entries(RULES).map(([s,[fs,id]])=>id+' '+fs.join('/')).join(', ')}; slide 11's rule from frame 1, slide 15's key idea card on frame 7)`,
    Object.entries(RULES).every(([s,[fs,id]])=>fs.every(f=>kind(+s,f,'rule',id)))&&rg(1,7).every(f=>kind(11,f,'rule','s11-rule'))&&kind(15,7,'rule','s15-c1')],
  ['the hook (slide 2): each kid and each object with its label is a unit on every frame',
    rg(0,1).every(f=>all(2,[f],['kid A','kid B','the ball']))&&rg(2,3).every(f=>all(2,[f],['kid C','kid D','kid E','kid F']))&&rg(4,5).every(f=>all(2,[f],['kid G','kid H','kid I','coin 1','coin 2']))
    &&all(2,[6],['kid A','kid B','kid C','kid D','kid E','kid F','kid G','kid H','kid I','a ball','a pair sits','coins'])],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale and the three targets), the driving question (slides 1, 3 and 24), each phase card of the checkpoints',
    rg(0,2).every(f=>kind(4,f,'prompt'))&&rg(0,5).every(f=>kind(20,f,'prompt'))&&[21,22,23].every(s=>rg(0,5).every(f=>kind(s,f,'prompt')))&&rg(3,8).every(f=>kind(24,f,'prompt'))
    &&kind(25,0,'scale')&&cnt(25,0,r=>r.kind==='li'&&r.fill>=.6)===3&&kind(1,0,'prompt')&&rg(7,8).every(f=>kind(3,f,'prompt','s03-dq'))
    &&[21,22,23].every(s=>['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&kind(s,4,'card','s'+s+'-check')&&kind(s,5,'card','s'+s+'-sample'))],
  ['every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
