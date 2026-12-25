// Lesson 7.5: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). The frames of an
// animation slide with its host hidden are covers (a card, a rule card, a check that stands alone, the driving question): there the
// cover is the unit. Each animation's sub-units are its own (sims-75 units(), cropped by 6.6's rule in fitCrops: its own labels whole,
// no neighbour's text): each cylinder with its row of chips, the tiles and each tile with the R tile, each cube with its chips and the
// reading's table, the balloon with its chips and the height axis, the flask and the syringe with its scale, the sketch.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the host-frames: every frame that shows an animation */
const H={2:{'s02-sim':rg(0,2)},3:{'s03-sim':rg(0,3)},6:{'s06-sim':[0,1,6,7]},7:{'s07-sim':[0,1,5]},10:{'s10-sim':rg(2,5)},11:{'s11-sim':[1,2,3,4,7]},
  12:{'s12-sim':rg(0,2)},13:{'s13-sim':rg(0,4)},15:{'s15-sim':[0,1,2,3,6,7,8]},16:{'s16-sim':[0,1,2,7]},17:{'s17-sim':[0,2,5,6]},18:{'s18-sim':[0,4,5,6]},19:{'s19-sim':rg(0,11)}};
/* each animation's own sub-units on its frames */
const TILES=['the tiles','the P tile','the V tile','the n tile','the T tile','the R tile'];
const PARTS=[[2,'s02-sim',rg(0,2),['the party balloons']],[3,'s03-sim',rg(0,3),['the launch']],[6,'s06-sim',[0,1,6,7],['the cylinder with its chips']],
  [7,'s07-sim',[0,1,5],['the left cylinder with its chips','the right cylinder with its chips']],[10,'s10-sim',rg(2,5),TILES],
  [11,'s11-sim',[1,2,3],['the helium cube','the carbon dioxide cube with its chips']],[11,'s11-sim',[4,7],['the cube with its chips','the table']],
  [12,'s12-sim',rg(0,2),['the cube with its chips','the table']],[13,'s13-sim',rg(0,4),['the cylinder with its chips']],
  [15,'s15-sim',[0,1,2,3,6,7,8],['the height axis','the balloon with its chips']],[16,'s16-sim',[0,1,2,7],['the height axis','the balloon with its chips']],
  [17,'s17-sim',[0,2,5,6],['the flask','the syringe with its scale']],[18,'s18-sim',[0,4,5,6],['the sketch']],[19,'s19-sim',rg(0,11),TILES]];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,4,'prompt','s03-dq'],[3,5,'prompt','s03-dq'],[6,2,'card','s06-c1'],[6,3,'check','s06-check'],[6,4,'check','s06-check'],[6,5,'rule','s06-rule'],
    [7,2,'card','s07-c1'],[7,3,'check','s07-check'],[7,4,'check','s07-check'],[7,6,'card','s07-c2'],[7,7,'card','s07-c3'],[10,0,'rule','s10-rule'],[10,1,'rule','s10-rule2'],
    [10,6,'check','s10-check'],[10,7,'check','s10-check'],[10,8,'card','s10-c1'],[11,0,'rule','s11-rule'],[11,5,'check','s11-check'],[11,6,'check','s11-check'],[11,8,'card','s11-c1'],
    [12,3,'rule','s12-we9'],[12,4,'card','s12-c1'],[12,5,'card','s12-c2'],[13,5,'card','s13-th'],[13,6,'card','s13-th'],[15,4,'check','s15-check'],[15,5,'check','s15-check'],
    [16,3,'check','s16-r10-check'],[16,4,'check','s16-r10-check'],[16,5,'check','s16-s5-check'],[16,6,'check','s16-s5-check'],[16,8,'card','s16-c1'],[17,1,'rule','s17-path'],
    [17,3,'check','s17-check'],[17,4,'check','s17-check'],[18,1,'check','s18-s7-check'],[18,2,'check','s18-s7-check'],[18,3,'card','s18-c1'],[18,7,'check','s18-s8-check'],
    [18,8,'check','s18-s8-check'],[18,9,'rule','s18-rule']];
  /* the caption rows in the bands under the pictures (the frame's lines) and the model captions */
  const CAPROW={6:[[0,'s06-p0'],[0,'s06-p1'],[1,'s06-p2'],[6,'s06-p3'],[6,'s06-p4'],[7,'s06-p3'],[7,'s06-p5'],[7,'s06-p6']],7:[[0,'s07-p0'],[0,'s07-p1'],[0,'s07-p2'],[1,'s07-p3'],[5,'s07-p4']],
    10:[[2,'s10-p0'],[2,'s10-p1'],[3,'s10-p0'],[3,'s10-p1'],[3,'s10-p2'],[4,'s10-p0'],[4,'s10-p1'],[4,'s10-p2'],[4,'s10-p3'],[5,'s10-p0'],[5,'s10-p2'],[5,'s10-p3'],[5,'s10-p4']],
    11:[[1,'s11-p0'],[1,'s11-p1'],[2,'s11-p2'],[3,'s11-p3'],[4,'s11-p4'],[7,'s11-p5']],12:[[0,'s12-p0'],[1,'s12-p0'],[1,'s12-p1'],[1,'s12-p2'],[2,'s12-p0'],[2,'s12-p3']],
    17:[[0,'s17-p0'],[0,'s17-p1'],[0,'s17-p2'],[2,'s17-p3'],[2,'s17-p4'],[2,'s17-p5'],[5,'s17-p6'],[6,'s17-p6'],[6,'s17-p7']],18:[[0,'s18-p0'],[4,'s18-p1'],[5,'s18-p1'],[5,'s18-p2'],[6,'s18-p1'],[6,'s18-p3']]};
  const MCAP={6:[[0,1,6,7],'capgrp'],7:[[0,1,5],'capgrp'],11:[[1,2,3,4,7],'s11-row-m0'],12:[rg(0,2),'s12-row-m0'],13:[rg(0,4),'s13-cap-m0'],15:[[0,1,2,3,6,7,8],'sidecap capgrp'],
    16:[[0,1,2,7],'sidecap capgrp'],17:[[0,2,5,6],'s17-row-m0'],18:[[0,4,5,6],'s18-row-m0']};
  /* the flight's side cards, accumulating (slides 15 and 16) */
  const SIDE=[[15,0,'card','s15-l0'],[15,0,'prompt','s15-l1'],[15,1,'card','s15-l2'],[15,2,'card','s15-c1'],[15,3,'card','s15-w'],[15,6,'rule','s15-rule'],[15,7,'card','s15-w'],[15,8,'card','s15-w'],
    [15,8,'card','s15-l3'],[16,0,'prompt','s16-l0'],[16,1,'prompt','s16-l0'],[16,1,'card','s16-l1'],[16,2,'rule','s16-rule'],[16,7,'card','s16-l1'],[16,7,'card','s16-l2']];
  const RULES=[[6,[5],'s06-rule'],[8,[1],'s08-rule'],[9,[7],'s09-rule'],[10,[0],'s10-rule'],[10,[1],'s10-rule2'],[11,[0],'s11-rule'],[12,[3],'s12-we9'],[15,[6],'s15-rule'],
    [16,[2],'s16-rule'],[17,[1],'s17-path'],[18,[9],'s18-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s15-check','s16-r10-check','s16-s5-check','s17-check',
    's18-s7-check','s18-s8-check','s24-p1','s24-p2','s24-p3'];
  const CKF=[[6,3,'s06-check'],[7,3,'s07-check'],[8,5,'s08-check'],[9,4,'s09-check'],[10,6,'s10-check'],[11,5,'s11-check'],[15,4,'s15-check'],[16,3,'s16-r10-check'],
    [16,5,'s16-s5-check'],[17,3,'s17-check'],[18,1,'s18-s7-check'],[18,7,'s18-s8-check']];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames), and on no other frame`,
    nHF===62&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`each animation's own sub-units on every frame that shows it: ${PARTS.map(([s,id,fs,ls])=>'slide '+s+' '+ls.join(', ')).join('; ')}; nothing else`,
    PARTS.every(([s,id,fs,ls])=>all(s,fs,ls,id))&&rec.filter(r=>r.kind==='part').every(r=>PARTS.some(([s,id,fs,ls])=>r.s===s&&r.id===id&&fs.includes(r.f)&&ls.includes(r.label)))
    &&rec.filter(r=>r.kind==='part').length===PARTS.reduce((a,[s,id,fs,ls])=>a+fs.length*ls.length,0)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is the unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card (frame 0); each of the five word cards a unit (2, then 3); the color legend (frame 3)',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===2
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slide 8: the equation card on every frame but the check\'s; each row of the four-laws table a unit from its press (row 1 on frame 4, rows 2 to 5 on frames 7 to 10), not before; the cards and the prediction on their frames',
    [0,1,2,3,4,7,8,9,10,11].every(f=>kind(8,f,'card','s08-eq'))&&rg(0,3).every(f=>rows(8,f,'s08-tbl')===0)&&rows(8,4,'s08-tbl')===1&&[[7,2],[8,3],[9,4],[10,5],[11,5]].every(([f,n])=>rows(8,f,'s08-tbl')===n)
    &&kind(8,0,'card','s08-c0')&&kind(8,2,'card','s08-c1')&&[3,4,7,8,9,10].every(f=>kind(8,f,'prompt','s08-pr'))&&kind(8,11,'card','s08-c2')],
  ['slide 9: the card (frames 0 to 3 and 6); each row of the R table a unit from its press (row k from frame k), not before; the rule card (frame 7)',
    [0,1,2,3,6].every(f=>kind(9,f,'card','s09-c0'))&&rows(9,0,'s09-tbl')===0&&rg(1,3).every(f=>rows(9,f,'s09-tbl')===f)&&[6,7].every(f=>rows(9,f,'s09-tbl')===3)&&kind(9,7,'rule','s09-rule')],
  ['slide 13: the cylinder with its chips and the two model captions (frames 0 to 4); each row of the review table a unit from its press (row k from frame k), not before; the thread (frames 5 and 6) and the write card (frame 6)',
    rg(0,4).every(f=>anim(13,f,'s13-sim')&&kind(13,f,'caption','s13-cap-m0')&&kind(13,f,'caption','s13-cap-m1'))&&rows(13,0,'s13-tbl')===0&&rg(1,4).every(f=>rows(13,f,'s13-tbl')===f)
    &&[5,6].every(f=>rows(13,f,'s13-tbl')===4&&kind(13,f,'card','s13-th'))&&kind(13,6,'card','s13-w')],
  ['slide 14: each warm-up row (question, then its answer) a unit (3) on every frame; the notebook card from frame 1',
    rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the tiles and each tile with the R tile on every frame; the steps card (frames 0 to 6), the I do card (1 to 6), the we do card (4 to 6); each you-do row (task, frame and answer) a unit (3) on the you-do frames 7 to 11',
    rg(0,11).every(f=>TILES.every(l=>part(19,f,l,'s19-sim')))&&rg(0,6).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,6).every(f=>kind(19,f,'card','s19-i'))&&rg(4,6).every(f=>kind(19,f,'card','s19-w'))
    &&rg(7,11).every(f=>rows(19,f,'s19-ydt')===3)&&!rg(7,11).some(f=>has(19,f,r=>['s19-steps','s19-i','s19-w'].includes(r.id)))],
  [`each caption row and model caption under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+[...new Set(v.map(x=>x[0]))].join('/')).join('; ')}); the model captions (${Object.keys(MCAP).join(', ')}); slides 2 and 3 their bands; no stale caption row`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&Object.entries(CAPROW).every(([s,v])=>rec.filter(r=>r.s===+s&&r.kind==='caprow').every(r=>v.some(([f,id])=>f===r.f&&id===r.id)))
    &&Object.entries(MCAP).every(([s,[fs,id]])=>fs.every(f=>kind(+s,f,'caption',id)))&&rg(0,2).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id)&&r.fill>=.6))&&rg(0,3).every(f=>kind(3,f,'card','s03-band'))],
  [`the flight's side cards on their frames (${SIDE.map(([s,f,k,id])=>id+' '+s+'.'+f).join(', ')})`,SIDE.every(([s,f,k,id])=>kind(s,f,k,id))],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))&&rec.filter(r=>r.kind==='rule').length===RULES.length],
  ['every prompt of the routine slides is a unit: slide 4\'s finger scale and its three questions; slide 20\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 3), rail and phase cards, the self-check (4, 5) and the sample (5); slide 24\'s three answers with "Hands up", the driving question, the rail, the frames card, the self-check and the two samples; slide 25\'s scale and three targets; slide 26\'s mission cards; the cover\'s driving question and the R800 card; slide 3\'s driving question, frames and bank',
    rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,3).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-write')&&kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))
    &&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')&&rg(0,3).every(f=>kind(25,f,'scale')&&rg(1,3).every(i=>kind(25,f,'li','s25-t'+i)))
    &&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4&&kind(1,0,'prompt')&&kind(1,0,'r800')&&[4,5].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,5,'frames')&&kind(3,5,'bank')],
  [`every check card with its options (the 12 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 24: ${CHECKS.length} cards)`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6&&r.check&&r.check.ok))
    &&CKF.every(([s,f,id])=>[f,f+1].every(g=>kind(s,g,'check',id)&&!has(s,g,r=>r.kind==='animation')))]];};
