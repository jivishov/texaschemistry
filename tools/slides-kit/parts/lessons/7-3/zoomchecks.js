// Lesson 7.3: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 7.1's pattern. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// Slide 9 carries two hosts (the lab s09-sim and the plot s09-sim2). The frames of an animation slide with every host hidden are covers
// (a card, a rule card, the Watch or Finish-it card, a check that stands alone, the driving question, the thread): there
// the cover is the unit. Each animation's sub-units are its own (sims-73 units(), plan section 4, cropped by 7.1's rule: its own labels
// whole, no neighbour's text; chem.js tests the crops on every frame). The chips beside the cylinder are in its unit "the cylinder with
// its chips and legend" and the gauge in "the pump with its gauge", as plan section 4 lists the units. Slide 7's table zooms row by row:
// the runtime makes the rows of a .tbl its units and has no column unit for a .tbl (only a .g3 grid zooms by columns), an open question.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the frames each host is shown on */
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':[0,1,2,3,6]},7:{'s07-sim':rg(0,6).concat([9])},8:{'s08-sim':[0,1,8,9]},9:{'s09-sim':[4],'s09-sim2':[10,11]},
  10:{'s10-sim':[2,5,6,7,8]},11:{'s11-sim':[1,2,3,8]},12:{'s12-sim':[0,1,2,9]},13:{'s13-sim':[0,6,7,8,11]},14:{'s14-sim':rg(0,6)},16:{'s16-sim':rg(0,10)}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6),nKind=(s,f,k)=>cnt(s,f,r=>r.kind===k&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,5,'prompt','s03-dq'],[3,6,'prompt','s03-dq'],[6,4,'check','s06-check'],[6,5,'check','s06-check'],[6,7,'rule','s06-rule'],[6,8,'card','s06-c1'],[7,7,'check','s07-check'],[7,8,'check','s07-check'],
    [8,2,'check','s08-check'],[8,3,'check','s08-check'],[8,4,'rule','s08-rule'],[8,5,'card','s08-c1'],[8,6,'card','s08-st'],[8,7,'prompt','s08-pr'],[9,0,'card','s09-c1'],[9,1,'card','s09-st'],
    [9,2,'check','s09-check'],[9,3,'check','s09-check'],[9,5,'rule','s09-w'],[9,6,'rule','s09-w'],[9,7,'rule','s09-w'],[9,8,'rule','s09-w'],[9,9,'card','s09-c2'],[10,0,'card','s10-c1'],[10,1,'card','s10-c2'],
    [10,3,'check','s10-check'],[10,4,'check','s10-check'],[10,9,'card','s10-c3'],[11,0,'rule','s11-rule'],[11,4,'rule','s11-w'],[11,5,'rule','s11-w'],
    [11,6,'rule','s11-w'],[11,7,'rule','s11-w'],[11,9,'check','s11-check'],[11,10,'check','s11-check'],[12,3,'check','s12-check'],[12,4,'check','s12-check'],[12,5,'rule','s12-rule'],[12,6,'rule','s12-w'],
    [12,7,'rule','s12-w'],[12,8,'rule','s12-w'],[13,1,'card','s13-c1'],[13,2,'prompt','s13-pr'],[13,3,'rule','s13-w'],[13,4,'rule','s13-w'],[13,5,'rule','s13-w'],[13,9,'check','s13-check'],[13,10,'check','s13-check']];
  /* the caption rows under each picture (the frame's line) and the model captions in the band */
  const CAPROW={6:[[0,'s06-p0'],[1,'s06-p1'],[2,'s06-p2'],[3,'s06-p3'],[6,'s06-p4'],[6,'s06-p5']],7:[[0,'s07-p0'],[1,'s07-p1'],[2,'s07-p2'],[6,'s07-p3'],[6,'s07-p4'],[9,'s07-p5'],[9,'s07-p6']],
    8:[[0,'s08-p0'],[1,'s08-p1'],[8,'s08-p2'],[9,'s08-p3']],9:[[4,'s09-p0'],[10,'s09-p1'],[11,'s09-p2']],10:[[2,'s10-p0'],[5,'s10-p1']],11:[[1,'s11-p0'],[2,'s11-p1'],[3,'s11-p2'],[8,'s11-p3']],
    12:[[0,'s12-p0'],[0,'s12-p1'],[1,'s12-p2'],[2,'s12-p3'],[9,'s12-p4']],13:[[0,'s13-p0'],[6,'s13-p1'],[7,'s13-p2'],[8,'s13-p3'],[11,'s13-p4'],[11,'s13-p5']]};
  const MCAP=[[6,[0,1,2,3,6],'s06-row-m0'],[7,rg(0,6).concat([9]),'s07-row-m0'],[8,[0,1,8,9],'s08-row-m0'],[9,[4],'s09-row-m0'],[9,[10,11],'s09-row2-m0'],[10,[2,5,6,7,8],'capgrp'],[11,[1,2,3,8],'s11-row-m0'],
    [12,[0,1,2,9],'s12-row-m0'],[13,[0,6,7,8,11],'capgrp'],[14,rg(0,6),'s14-cap'],[16,rg(0,10),'s16-lc-m0']];
  const RULES=[[6,[7],'s06-rule'],[8,[4],'s08-rule'],[9,[5,6,7,8],'s09-w'],[11,[0],'s11-rule'],[11,[4,5,6,7],'s11-w'],[12,[5],'s12-rule'],[12,[6,7,8],'s12-w'],[13,[3,4,5],'s13-w']];
  const CARDS=[[6,[8],'s06-c1'],[8,[5,6],'s08-c1'],[9,[0,1],'s09-c1'],[9,[9],'s09-c2'],[10,[0],'s10-c1'],[10,[1],'s10-c2'],[10,[2,5],'s10-s2'],[10,[9],'s10-c3'],[13,[1,2],'s13-c1'],[14,[6],'s14-th'],
    [16,[0],'s16-steps'],[16,rg(1,6),'s16-i'],[16,rg(3,6),'s16-w']];
  const CHECKS=[[6,4],[7,7],[8,2],[9,2],[10,3],[11,9],[12,3],[13,9]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, 13 hosts, ${nHF} host-frames)`,
    nHF===67&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['each animation\'s own sub-units (plan section 4) on every frame that shows it: the syringe with its labels (slide 2); the road with its labels and the bag in the car (3); the cylinder with its chips and legend, the chips beside it (6, 14); '+
    'the syringe with its scale and the sensor with its reading (7, 9, 16), the tube label on the tube frames only (9 frame 4, 16 frames 3 to 10); the plot with its axes and labels (8, 9); the J-tube with its labels (10); '+
    'the syringe with its chips (11); the pump with its gauge, and the bar with its labels on frame 9 only (12); the bag with its chips and arrows (13)',
    all(2,H[2]['s02-sim'],['the syringe with its labels'],'s02-sim')&&all(3,H[3]['s03-sim'],['the road with its labels','the bag in the car'],'s03-sim')
    &&all(6,H[6]['s06-sim'],['the cylinder with its chips and legend'],'s06-sim')&&all(14,H[14]['s14-sim'],['the cylinder with its chips and legend'],'s14-sim')
    &&all(7,H[7]['s07-sim'],['the syringe with its scale','the sensor with its reading'],'s07-sim')&&!H[7]['s07-sim'].some(f=>part(7,f,'the tube label'))
    &&all(9,[4],['the syringe with its scale','the sensor with its reading','the tube label'],'s09-sim')
    &&all(16,rg(0,10),['the syringe with its scale','the sensor with its reading'],'s16-sim')&&all(16,rg(3,10),['the tube label'],'s16-sim')&&![0,1,2].some(f=>part(16,f,'the tube label'))
    &&all(8,H[8]['s08-sim'],['the plot with its axes and labels'],'s08-sim')&&all(9,[10,11],['the plot with its axes and labels'],'s09-sim2')&&all(10,H[10]['s10-sim'],['the J-tube with its labels'],'s10-sim')
    &&all(11,H[11]['s11-sim'],['the syringe with its chips'],'s11-sim')&&all(12,H[12]['s12-sim'],['the pump with its gauge'],'s12-sim')&&all(12,[9],['the bar with its labels'],'s12-sim')
    &&![0,1,2].some(f=>part(12,f,'the bar with its labels'))&&all(13,H[13]['s13-sim'],['the bag with its chips and arrows'],'s13-sim')],
  ['the sensor, the gauge and the bar: the sensor with its reading on every lab frame (slides 7, 9 and 16), the pump with its gauge on every pump frame, the bar with its labels on slide 12 frame 9',
    [[7,H[7]['s07-sim'],'s07-sim'],[9,[4],'s09-sim'],[16,rg(0,10),'s16-sim']].every(([s,fs,id])=>all(s,fs,['the sensor with its reading'],id))&&all(12,[0,1,2,9],['the pump with its gauge'],'s12-sim')&&part(12,9,'the bar with its labels','s12-sim')],
  ['slide 5: the targets card (frame 0), each of the six word cards a unit (three on frame 1, three on frames 2 and 3) and the four-entry color legend (frame 3)',kind(5,0,'card','s05-ican')&&nKind(5,1,'wcard')===3
    &&[2,3].every(f=>nKind(5,f,'wcard')===3)&&rg(1,6).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')&&![0,1,2].some(f=>has(5,f,r=>r.kind==='legend'))],
  ['slide 7: each row of the readings table a unit from its press (one row on frames 0 and 1, row k on frame k from frame 2, all six on frames 6 and 9), none on the check and answer frames; '+
    'the columns are not units (the runtime has no column unit for a .tbl: an open question)',
    rows(7,0,'s07-tbl')===1&&rows(7,1,'s07-tbl')===1&&rg(2,6).every(f=>rows(7,f,'s07-tbl')===f)&&rows(7,9,'s07-tbl')===6&&[7,8].every(f=>rows(7,f,'s07-tbl')===0)],
  ['the two strips: slide 8\'s 1/V strip (frames 6 and 7) and slide 9\'s P × V strip (frame 1), each a unit',[6,7].every(f=>kind(8,f,'card','s08-st'))&&kind(9,1,'card','s09-st')&&!has(8,5,r=>r.id==='s08-st')&&!has(9,0,r=>r.id==='s09-st')],
  ['slide 10: each timeline row a unit from its press (row k from frame 5 + k), not before; the rows stand in the side column beside the J-tube',rows(10,6,'s10-tlt')===1&&rows(10,7,'s10-tlt')===2&&rows(10,8,'s10-tlt')===3&&rg(0,5).every(f=>rows(10,f,'s10-tlt')===0)&&rows(10,9,'s10-tlt')===0],
  ['slide 14: the cylinder on frames 0 to 6; each row of the review table a unit from its press (row k from frame k), not before; on frame 6 the rows step back and the thread\'s card stands in their column, beside the running box',
    rows(14,0,'s14-tbl')===0&&rg(1,5).every(f=>rows(14,f,'s14-tbl')===f)&&rows(14,6,'s14-tbl')===0&&kind(14,6,'card','s14-th')&&anim(14,6,'s14-sim')],
  ['slide 15: each warm-up row (question and answer) a unit (3) on every frame, the answers revealed in them; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(15,f,'s15-tbl')===3)&&rg(1,4).every(f=>kind(15,f,'card'))&&!kind(15,0,'card')],
  ['slide 16: the lab on every frame; the steps card (frame 0), the I do card (1 to 6), the we do card (3 to 6); each you-do row (task, frame and answer) a unit (3) on the you-do frames 7 to 10',
    kind(16,0,'card','s16-steps')&&rg(1,6).every(f=>kind(16,f,'card','s16-i'))&&rg(3,6).every(f=>kind(16,f,'card','s16-w'))&&rg(7,10).every(f=>rows(16,f,'s16-ydt')===3)&&rg(0,6).every(f=>rows(16,f,'s16-ydt')===0)],
  [`each caption row under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (${MCAP.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')}); slides 2 and 3 their bands`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&MCAP.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)))
    &&rg(0,5).every(f=>kind(2,f,'card','s02-band'))&&rg(0,4).every(f=>kind(3,f,'card','s03-band'))],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))],
  [`every card of the concept and example slides is a unit on its frames (${CARDS.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,CARDS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  ['the prompts: the cover\'s driving question with the R800 strip; slide 3\'s driving question (frames 5 and 6) with its frame and bank (frame 6); slide 8\'s prediction (frame 7); slide 13\'s prediction (frame 2)',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,6,'frames')&&kind(3,6,'bank')&&kind(8,7,'prompt','s08-pr')&&kind(13,2,'prompt','s13-pr')],
  ['every prompt of the routine slides is a unit: slide 4\'s finger scale and its three questions; slide 17\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail, read, think, talk and write cards, self-check and sample; '+
    'slide 21\'s three answers with "Hands up", the driving question, the rail, the frames card, the self-check and the two samples; slide 22\'s scale and three targets; slide 23\'s mission cards and the next card',
    rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(17,f,'prompt')&&kind(17,f,'rail')&&rg(1,5).every(i=>kind(17,f,'li','s17-s'+i)))
    &&[18,19,20].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-write')&&kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(21,f,'check','s21-p'+(f+1))&&kind(21,f,'handsup'))&&rg(3,8).every(f=>kind(21,f,'prompt')&&kind(21,f,'rail'))&&rg(3,7).every(f=>kind(21,f,'card','s21-fr'))
    &&[6,7].every(f=>kind(21,f,'card','s21-check'))&&kind(21,7,'card','s21-sample')&&kind(21,8,'card','s21-sample2')&&rg(0,3).every(f=>kind(22,f,'scale')&&rg(1,3).every(i=>kind(22,f,'li','s22-t'+i)))
    &&nKind(23,0,'card')===4],
  ['every check card with its options (the eight checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 21)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===14
    &&['s04-q1','s04-q2','s04-q3','s21-p1','s21-p2','s21-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))
    &&CHECKS.every(([s,f])=>[f,f+1].every(g=>kind(s,g,'check','s'+String(s).padStart(2,'0')+'-check')))&&rec.filter(r=>r.kind==='check').length===22]];};
