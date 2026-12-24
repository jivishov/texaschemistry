// Lesson 7.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slide 16 carries
// two hosts (the diffusion box s16-sim and the room s16-sim2). The frames of an animation slide with every host hidden are covers (a
// card, a rule card, the Watch, a check that stands alone, the driving question): there the cover card is the unit. Each animation's
// sub-units are its own (sims-71 units(), cropped by 6.6's rule: its own labels whole, no neighbour's text).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,3)},6:{'s06-sim':[0,1,6]},8:{'s08-sim':rg(0,4)},9:{'s09-sim':[3,4,5]},10:{'s10-sim':[0,1,2,6]},11:{'s11-sim':[0,1,5]},
  12:{'s12-sim':[2,3,4,5,9]},13:{'s13-sim':rg(0,5)},15:{'s15-sim':[0,1,4]},16:{'s16-sim':rg(0,4),'s16-sim2':[9,10]},17:{'s17-sim':rg(0,6)},19:{'s19-sim':rg(0,10)}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const lab=(s,f,l)=>has(s,f,r=>r.label===l&&r.fill>=.6),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,4,'prompt','s03-dq'],[3,5,'prompt','s03-dq'],[6,2,'card','s06-c1'],[6,3,'card','s06-c2'],[6,4,'check','s06-check'],[6,5,'check','s06-check'],[9,0,'rule','s09-rule'],[9,1,'rule','s09-rule'],
    [9,2,'rule','s09-rule'],[9,6,'check','s09-check'],[9,7,'check','s09-check'],[10,3,'rule','s10-rule'],[10,4,'check','s10-check'],[10,5,'check','s10-check'],[10,7,'rule','s10-wt'],[10,8,'rule','s10-wt'],
    [10,9,'rule','s10-wt'],[11,2,'card','s11-c1'],[11,3,'check','s11-check'],[11,4,'check','s11-check'],[12,0,'card','s12-c1'],[12,1,'prompt','s12-pr'],[12,6,'rule','s12-rule'],[12,7,'check','s12-check'],
    [12,8,'check','s12-check'],[13,6,'card','s13-th'],[13,7,'card','s13-w'],[15,2,'check','s15-check'],[15,3,'check','s15-check'],[15,5,'card','s15-c1'],[15,6,'card','s15-c2'],[15,7,'card','s15-c3'],
    [16,5,'rule','s16-rule'],[16,6,'card','s16-c1'],[16,7,'check','s16-check'],[16,8,'check','s16-check'],[16,11,'card','s16-c2'],[17,7,'check','s17-check'],[17,8,'check','s17-check'],[17,9,'card','s17-c1'],
    [17,10,'card','s17-c2'],[17,11,'rule','s17-rule']];
  /* the caption rows under each picture (the frame's line) and the model captions in the band */
  const CAPROW={6:[[0,'s06-p0'],[0,'s06-p1'],[1,'s06-p2'],[6,'s06-p3']],8:[[0,'s08-p0'],[0,'s08-p1'],[1,'s08-p2'],[4,'s08-p3']],9:[[3,'s09-p0'],[4,'s09-p1'],[5,'s09-p2']],
    10:[[0,'s10-p0'],[0,'s10-p1'],[1,'s10-p2'],[2,'s10-p3'],[6,'s10-p4']],11:[[0,'s11-p0'],[0,'s11-p1'],[1,'s11-p2'],[5,'s11-p3']],12:[[2,'s12-p0'],[2,'s12-p1'],[3,'s12-p2'],[4,'s12-p3'],[5,'s12-p4'],[9,'s12-p5']],
    15:[[0,'s15-p0'],[0,'s15-p1'],[1,'s15-p2'],[4,'s15-p3']],16:[[0,'s16-p0'],[1,'s16-p1'],[2,'s16-p2'],[3,'s16-p3'],[4,'s16-p4']],17:rg(0,6).map(f=>[f,'s17-p'+f])};
  const MCAP={6:[[0,1,6],'s06-row-m0'],10:[[0,1,2,6],'s10-row-m0'],11:[[0,1,5],'s11-row-m0'],13:[rg(0,5),'s13-cap-m0'],15:[[0,1,4],'s15-row-m0'],16:[rg(0,4),'s16-row-m0'],17:[rg(0,6),'s17-row-m0']};
  const RULES=[[9,[0,1,2],'s09-rule'],[10,[3],'s10-rule'],[10,[7,8,9],'s10-wt'],[12,[6],'s12-rule'],[16,[5],'s16-rule'],[17,[11],'s17-rule']];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===67&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card, each of the five word cards a unit (2, then 3) and the four-entry color legend',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===2
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slide 7: the opening card (frame 0); each postulate card a unit from its press to the "Together" card (card k on frames k to 6), not before; its plain line on its own frame; the "Together" card (frame 6)',
    kind(7,0,'card','s07-c0')&&rg(1,5).every(k=>rg(k,6).every(f=>lab(7,f,'postulate card '+k))&&rg(0,k-1).every(f=>!has(7,f,r=>r.label==='postulate card '+k))&&kind(7,k,'line','s07-l'+k))&&kind(7,6,'card','s07-c6')],
  ['slide 13: the box (frames 0 to 5); each row of the review table a unit from its press (row k from frame k), not before; the thread (frames 6 and 7) and the write card with its frame and bank (frame 7)',
    rg(0,5).every(f=>anim(13,f,'s13-sim')&&part(13,f,'the box with its legend'))&&rows(13,0,'s13-tbl')===0&&rg(1,5).every(f=>rows(13,f,'s13-tbl')===f)&&[6,7].every(f=>rows(13,f,'s13-tbl')===5)
    &&[6,7].every(f=>kind(13,f,'card','s13-th'))&&kind(13,7,'card','s13-w')],
  ['slide 14: each warm-up row (question, then its answer) is a unit (3) on every frame, the answers from frames 2, 3 and 4; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 18: the prediction (frames 0 to 5); each timeline row a unit from its press (row k from frame k), not before; the century card (frame 6); the check alone (frames 7 and 8); the closing card (frame 9)',
    rg(0,5).every(f=>kind(18,f,'prompt','s18-pr'))&&rows(18,0,'s18-tl')===0&&rg(1,5).every(f=>rows(18,f,'s18-tl')===f)&&rows(18,6,'s18-tl')===5&&kind(18,6,'card','s18-c1')
    &&[7,8].every(f=>kind(18,f,'check','s18-check'))&&kind(18,9,'card','s18-c2')],
  ['slide 19: the chart on every frame; the steps card (frames 0 to 5), the I do card (1 to 5), the we do card (3 to 5); each you-do row (task, frame and answer) a unit (3) on the you-do frames 6 to 10',
    rg(0,10).every(f=>part(19,f,'the chart','s19-sim'))&&rg(0,5).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,5).every(f=>kind(19,f,'card','s19-i'))&&rg(3,5).every(f=>kind(19,f,'card','s19-w'))
    &&rg(6,10).every(f=>rows(19,f,'s19-ydt')===3)],
  ['the thermometer and the bars beside the box: slide 10\'s thermometer on frames 0, 1, 2 and 6; the legend and the energy bars on slide 10 frame 6 and slide 11 frame 5 only (the legend alone before)',
    all(10,[0,1,2,6],['the box','the thermometer'],'s10-sim')&&all(10,[6],['the legend and the energy bars'],'s10-sim')&&all(10,[0,1,2],['the legend'],'s10-sim')&&all(11,[0,1,5],['the box'],'s11-sim')
    &&all(11,[5],['the legend and the energy bars'],'s11-sim')&&all(11,[0,1],['the legend'],'s11-sim')&&![0,1,2].some(f=>part(10,f,'the legend and the energy bars'))&&![0,1].some(f=>part(11,f,'the legend and the energy bars'))],
  ['each chart row: slide 12\'s nitrogen row and helium row with the speed axis on frames 2, 3, 4, 5 and 9',all(12,[2,3,4,5,9],['the nitrogen row','the helium row with the speed axis'],'s12-sim')],
  ['each syringe and close-up: the air and the water syringe on every syringes frame (slide 8 frames 0 to 4); the two close-ups on inside (frame 4) only',
    all(8,rg(0,4),['the air syringe','the water syringe'],'s08-sim')&&all(8,[4],['the close-up of air','the close-up of water'],'s08-sim')&&![0,1,2,3].some(f=>part(8,f,'the close-up of air')||part(8,f,'the close-up of water'))],
  ['the other pictures\' own units: the table (slide 2), the room with its dimension line (slides 3 and 16), the cell and its caption (slide 9), the box with its legend (slides 6, 15, 16), the scent count (slide 16), the collision count on count (slide 15 frame 4), the real-gas box with its chips and legend (slide 17)',
    all(2,rg(0,5),['the table'],'s02-sim')&&all(3,rg(0,3),['the room with its dimension line'],'s03-sim')&&all(16,[9,10],['the room with its dimension line'],'s16-sim2')&&all(9,[3,4,5],['the cell','the caption'],'s09-sim')
    &&all(6,[0,1,6],['the box with its legend'],'s06-sim')&&all(15,[0,1,4],['the box with its legend'],'s15-sim')&&all(15,[4],['the collision count'],'s15-sim')&&![0,1].some(f=>part(15,f,'the collision count'))
    &&all(16,rg(0,4),['the box with its legend','the scent count'],'s16-sim')&&all(17,rg(0,6),['the box','the chips and the legend'],'s17-sim')],
  [`each caption row and model caption under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (${Object.keys(MCAP).join(', ')}); slide 8's two caption lines as one unit on inside; slide 16's room band one unit; slides 2 and 3 their bands`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&Object.entries(MCAP).every(([s,[fs,id]])=>fs.every(f=>kind(+s,f,'caption',id)))
    &&[0,1,4].every(f=>lab(8,f,'model captions'))&&[2,3].every(f=>kind(8,f,'caption','s08-side-m0'))&&[9,10].every(f=>kind(16,f,'caption','s16-row2-g'))
    &&rg(0,5).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id)&&r.fill>=.6))&&rg(0,3).every(f=>kind(3,f,'card','s03-band'))],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))],
  ['every prompt of the routine slides is a unit: slide 4\'s finger scale and its three questions; slide 20\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards; slide 24\'s three answers with "Hands up", the driving question, the rail, the frames card, the self-check and the two samples; slide 25\'s scale and three targets; slide 26\'s mission cards; the cover\'s driving question and the R800 card; slide 3\'s driving question and starter',
    rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))
    &&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')&&rg(0,3).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===3)
    &&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4&&kind(1,0,'prompt')&&kind(1,0,'r800')&&[4,5].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,5,'frames')],
  ['every check card with its options (the 11 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))
    &&[[6,4],[7,7],[8,2],[9,6],[10,4],[11,3],[12,7],[15,2],[16,7],[17,7],[18,7]].every(([s,f])=>[f,f+1].every(g=>kind(s,g,'check','s'+String(s).padStart(2,'0')+'-check')))]];};
