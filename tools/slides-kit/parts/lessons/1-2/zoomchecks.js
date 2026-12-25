// Lesson 1.2: the explicit zoom checks (brief 01 P2.3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). One animation
// host per animation slide (s<NN>-sim); its sub-units are the crops of sims-12 (fitCrops): each named part on the frames whose stage draws
// it. The frames of an animation slide with its host hidden are covers (slide 3's driving question and starter, slide 7's first card,
// slide 8's classify frames, slide 17's opening cards and its check). Slide 9's board is not itself a unit: each bin and the property
// waiting to be sorted zoom. Slide 12's clue table zooms by row; slide 13's picture by node (each from its press), the change card, the
// thread and, on the write frame, the frames and the bank.
// Pattern copied from parts/lessons/1-1/zoomchecks.js and adapted.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the frames that show each slide's animation */
const H={2:rg(0,7),3:rg(0,2),6:rg(0,8),7:rg(1,7),8:[0,1,2,3,7,8],10:rg(0,10),11:rg(0,11),15:rg(0,9),16:rg(0,9),17:rg(2,5),18:rg(0,7),19:rg(0,8)};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&r.label===l));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f)=>has(s,f,r=>r.kind==='animation'&&r.id==='s'+String(s).padStart(2,'0')+'-sim'&&r.fill>=.6);
  const unitOn=(s,k,id)=>rec.some(r=>r.s===s&&r.kind===k&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,v)=>a+v.length,0);
  const COVER=[[3,3,'prompt','s03-dq'],[3,4,'prompt','s03-dq'],[7,0,'card','s07-c1'],[8,4,'rule','s08-rule'],[8,5,'card','s08-how'],[8,6,'card','s08-how'],[17,0,'card','s17-c1'],[17,1,'rule','s17-rule'],[17,6,'check','s17-check'],[17,7,'check','s17-check']];
  const RULES=[[6,'s06-rule1'],[6,'s06-rule2'],[7,'s07-rule1'],[7,'s07-rule2'],[8,'s08-rule'],[9,'s09-rule1'],[9,'s09-rule2'],[10,'s10-rule'],[11,'s11-rule'],[12,'s12-rule'],
    [15,'s15-rule1'],[15,'s15-rule2'],[16,'s16-rule1'],[16,'s16-rule2'],[17,'s17-rule'],[18,'s18-rule']];
  const PRED=[[6,'s06-pr1'],[6,'s06-pr2'],[7,'s07-pr'],[8,'s08-pr'],[9,'s09-pr'],[10,'s10-pr1'],[10,'s10-pr2'],[11,'s11-pr1'],[11,'s11-pr2'],[12,'s12-pr'],[15,'s15-pr1'],[15,'s15-pr2'],[16,'s16-pr1'],[16,'s16-pr2'],[18,'s18-pr']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===97&&Object.entries(H).every(([s,v])=>v.every(f=>anim(+s,f)))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['the hook: the hot car and the campfire each a crop on every frame of slide 2',all(2,rg(0,7),['In a hot car','Over a campfire'])],
  ['the bench: the dishes and the caption on every bench frame (slides 3, 10, 11); the particle box with its key and the caption on every particle frame of slides 10 (5 to 8) and 11 (5 to 9); slide 10\'s leaving water on pA4 (frame 7) only',
    all(3,rg(0,2),['the dishes','the caption'])&&all(10,[0,1,2,3,4,9,10],['the dishes','the caption'])&&all(11,[0,1,2,3,4,10,11],['the dishes','the caption'])
    &&all(10,rg(5,8),['the box','the key','the caption'])&&all(11,rg(5,9),['the box','the key','the caption'])&&part(10,7,'the water that leaves')&&none(10,[5,6,8],'the water that leaves')],
  ['the boxes: the box and the caption on every frame (slides 6, 7, 18); the key on every box with atoms named (not on slide 7\'s mixAB, frames 6 and 7); slide 18\'s limits from lSize to lMotion (frames 2 to 5), not on saltwater',
    all(6,rg(0,8),['the box','the key','the caption'])&&all(7,rg(1,7),['the box','the caption'])&&all(7,rg(1,5),['the key'])&&none(7,[6,7],'the key')
    &&all(18,rg(0,7),['the box','the key','the caption'])&&all(18,rg(2,5),['the limits'])&&none(18,[0,1,6,7],'the limits')],
  ['look: the two dishes, the tags and the caption on every frame that shows it (slide 8)',all(8,[0,1,2,3,7,8],['the dishes','the tags','the caption'])],
  ['separate (slide 15): the beaker and the caption on every frame; the parts\' labels on mix and magnet (0 to 3); the funnel and flask from pour (4); the tags on magnet and filter; (slide 16): the dish on its burner (evap, evapDone), the flask and the condenser on distill (5 to 7), the tags on evapDone and distilled',
    all(15,rg(0,9),['the beaker','the caption'])&&all(15,rg(0,3),['the parts'])&&all(15,rg(4,9),['the funnel and flask'])&&none(15,rg(0,3),'the funnel and flask')&&all(15,[2,3,5,6,7,8,9],['the tags'])
    &&all(16,rg(0,9),['the caption'])&&all(16,[0,1,2,3,4,8,9],['the dish on its burner'])&&all(16,rg(5,7),['the flask on its burner','the condenser and second flask'])&&all(16,[2,3,4,7],['the tags'])&&none(16,[0,1,5,6,8,9],'the tags')],
  ['slide 17: the Day 1 box, the Day 8 box, the key and the caption on every model frame (2 to 5)',all(17,rg(2,5),['Day 1','Day 8','the key','the caption'])],
  ['the plan (slide 19): the mixture and its beaker on every frame; each step from its press (step 1 on ido1, ido2, wedo1 and youdo1; step 3 on wedo1 only); the lost water on youdo1',
    all(19,rg(0,8),['the mixture',"the mixture's beaker"])&&all(19,[2,3,4,6,7,8],['step 1'])&&all(19,[3,4,6,7,8],['step 2'])&&part(19,6,'step 3')&&none(19,[0,1,5],'step 1')&&part(19,8,'the lost water')],
  [`every rule card is a unit (${RULES.length})`,RULES.every(([s,id])=>unitOn(s,'rule',id))],
  [`every prediction card is a unit (${PRED.length})`,PRED.every(([s,id])=>unitOn(s,'prompt',id))],
  ['slide 5: the targets card (frames 0, 1), each of the twelve word cards a unit and the legend',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican')&&rg(1,12).every(i=>unitOn(5,'wcard','s05-w'+i))&&unitOn(5,'legend','s05-leg')],
  ['slide 9: each bin a unit on every frame (2 bins, 14 frames); the property waiting to be sorted on frames 6 to 11; the check on frames 4, 5',
    rg(0,13).every(f=>cnt(9,f,r=>r.kind==='bin'&&r.fill>=.6)===2)&&rg(6,11).every(f=>kind(9,f,'entry'))&&![12,13].some(f=>has(9,f,r=>r.kind==='entry'))&&[4,5].every(f=>kind(9,f,'check','s09-check'))],
  ['slide 12: each row of the clue table a unit from its press (1 to 4 rows; frames 1 to 6 and the answer frame 8), no row on the check frame (7: the heading only)',
    [[1,1],[2,2],[3,3],[4,4],[5,4],[6,4],[8,4]].every(([f,n])=>cnt(12,f,r=>r.kind==='row'&&r.id==='s12-tbl'&&r.fill>=.6)===n)&&cnt(12,7,r=>r.kind==='row')===0&&kind(12,7,'check','s12-check')],
  ['slide 13: each node of the tree from its press (matter from 0, pure substance 1, element 2, compound 3, mixture 4, homogeneous 5, heterogeneous 6), the change card (7, 8), the thread (8), the frames and the bank on the write frame (9)',
    rg(0,9).every(f=>kind(13,f,'step','s13-n0'))&&rg(1,9).every(f=>kind(13,f,'step','s13-n1'))&&rg(2,9).every(f=>kind(13,f,'step','s13-n3'))&&rg(3,9).every(f=>kind(13,f,'step','s13-n4'))
    &&rg(4,9).every(f=>kind(13,f,'step','s13-n2'))&&rg(5,9).every(f=>kind(13,f,'step','s13-n5'))&&rg(6,9).every(f=>kind(13,f,'step','s13-n6'))&&[7,8].every(f=>kind(13,f,'step','s13-chg'))&&!kind(13,9,'step','s13-chg')
    &&kind(13,8,'line','s13-thread')&&kind(13,9,'frames')&&kind(13,9,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card from frame 1',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 17: each band line a unit on its frame (2 to 5)',[[2,'s17-l1'],[3,'s17-l2'],[4,'s17-pr'],[5,'s17-l3']].every(([f,id])=>kind(17,f,'line',id))],
  ['slide 19: the steps card (frame 0), each I do card, the we do card (5, 6), the you do card, the notebook line and the bank (7, 8)',kind(19,0,'card','s19-steps')&&unitOn(19,'card','s19-i1')&&unitOn(19,'card','s19-i2')&&unitOn(19,'card','s19-i3')&&unitOn(19,'card','s19-i4')
    &&[5,6].every(f=>kind(19,f,'card','s19-w'))&&[7,8].every(f=>kind(19,f,'card','s19-y')&&kind(19,f,'bank')&&kind(19,f,'line'))],
  ['every prompt of the routine slides is a unit: the driving question (slides 1 and 3), slide 4\'s key and each question, slide 20\'s prompt, rail and five steps, each checkpoint\'s prompt, rail and phase cards, slide 24\'s three answers and the exit ticket\'s prompt, rail and cards, slide 25\'s scale and four targets, slide 26\'s cards',
    kind(1,0,'prompt')&&[3,4].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,4,'frames')&&rg(0,2).every(f=>kind(4,f,'scale','s04-sc')&&kind(4,f,'check','s04-q'+(f+1)))
    &&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[3,4,5].every(f=>kind(s,f,'card','s'+s+'-write'))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,7).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,5).every(f=>kind(24,f,'card','s24-fr'))&&[6,7].every(f=>kind(24,f,'card','s24-sample'))&&kind(24,7,'card','s24-sample2')
    &&rg(0,4).every(f=>kind(25,f,'scale')&&rg(1,4).every(i=>kind(25,f,'li','s25-t'+i)))&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4],
  [`every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24: ${CHECKS.length})`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6&&r.check&&r.check.ok))],
  ];
};
