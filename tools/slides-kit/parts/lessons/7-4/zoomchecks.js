// Lesson 7.4: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 7.1's pattern. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// Slides 8 and 10 carry two hosts (the bath and its plot). The frames of an animation slide with every host hidden are covers (a check
// that stands alone, a rule card, a Watch or Finish-it card, the driving question, the you-do table): there the cover is the unit. Each
// animation's sub-units are its own (sims-74 units(), cropped by 6.6's rule as 7.1's: its own labels whole, no neighbour's text; the chem
// audit checks every crop against every label on every frame). The readings tables zoom row by row (the runtime makes each row of a
// .tbl a unit; it has no column unit for a table, reported as an open question). The caption bands of slides 9 and 10 zoom whole (the
// frame's line with its model caption), as 7.1's "model captions" group.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,5)},6:{'s06-sim':[0,1,2,3,4,8]},7:{'s07-sim':[0,1,5]},8:{'s08-sim':rg(0,5),'s08-sim2':[6,7,8]},9:{'s09-sim':[1,4,6]},
  10:{'s10-sim':[0,1,2,3,4,7],'s10-sim2':[8]},12:{'s12-sim':rg(2,6)},13:{'s13-sim':rg(1,8)},14:{'s14-sim':rg(0,5)},16:{'s16-sim':[0,4,9]},17:{'s17-sim':[2,3,4,10]},18:{'s18-sim':rg(0,9)}};
/* each host's own sub-units (sims-74 units()) */
const PARTS={'s02-sim':['the bottle with its bowl and labels'],'s03-sim':['the street with its chip','the dashboard inset with its label'],'s06-sim':['the cylinder with its chips and legend'],
  's07-sim':['the cylinder with its chips and legend'],'s14-sim':['the cylinder with its chips and legend'],'s08-sim':['the tub with its chip','the flask with its balloon and readout'],
  's12-sim':['the tub with its chip','the flask with its balloon and readout'],'s10-sim':['the tub with its chip','the bulb, tube and sensor'],'s13-sim':['the tub with its chip','the bulb, tube and sensor'],
  's08-sim2':['the plot with its axes and labels'],'s09-sim':['the plot with its axes and labels'],'s10-sim2':['the plot with its axes and labels'],'s16-sim':['the bag with its chips'],
  's17-sim':['the tire with its chips and lamp','the plot with its labels'],'s18-sim':['the tire with its chips and lamp','the plot with its labels']};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6);
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6),nRows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,6,'prompt','s03-dq'],[3,7,'prompt','s03-dq'],[6,5,'check','s06-check'],[6,6,'check','s06-check'],[6,7,'rule','s06-rule'],[7,2,'check','s07-check'],[7,3,'check','s07-check'],
    [7,4,'rule','s07-rule'],[7,6,'card','s07-c1'],[9,0,'prompt','s09-pr'],[9,2,'check','s09-check'],[9,3,'check','s09-check'],[9,5,'rule','s09-rule'],[9,7,'card','s09-f'],[9,8,'card','s09-f'],
    [9,9,'card','s09-f'],[10,5,'check','s10-check'],[10,6,'check','s10-check'],[12,0,'rule','s12-rule'],[12,1,'card','s12-c1'],[12,7,'check','s12-check'],[12,8,'check','s12-check'],
    [13,0,'rule','s13-rule'],[13,9,'rule','s13-safe'],[14,6,'card','s14-th'],[16,1,'check','s16-check'],[16,2,'check','s16-check'],[16,3,'rule','s16-rule'],[16,5,'card','s16-w'],[16,6,'card','s16-w'],
    [16,7,'card','s16-w'],[16,8,'card','s16-w'],[17,0,'rule','s17-rule'],[17,1,'rule','s17-rule2'],[17,5,'card','s17-w'],[17,6,'card','s17-w'],[17,7,'card','s17-w'],[17,8,'check','s17-check'],
    [17,9,'check','s17-check'],[18,10,'row','s18-ydt'],[18,11,'row','s18-ydt'],[18,12,'row','s18-ydt'],[18,13,'row','s18-ydt']];
  /* the caption row under each picture (the frame's line), the model captions in the band, the grouped bands of slides 9 and 10 */
  const CAPROW={6:[[0,'s06-p0'],[1,'s06-p1'],[2,'s06-p2'],[3,'s06-p3'],[4,'s06-p4'],[8,'s06-p5']],7:[[0,'s07-p0'],[1,'s07-p1'],[5,'s07-p2']],
    8:[[0,'s08-p0'],[1,'s08-p0'],[2,'s08-p1'],[3,'s08-p2'],[4,'s08-p3'],[5,'s08-p4'],[6,'s08-p5'],[7,'s08-p6'],[8,'s08-p7']],10:[[8,'s10-p6']],12:[[6,'s12-p0']],13:[[5,'s13-p0']],
    16:[[0,'s16-p0'],[4,'s16-p1'],[9,'s16-p2']],17:[[2,'s17-p0'],[3,'s17-p1'],[4,'s17-p2'],[10,'s17-p3']]};
  const MCAP=[[6,[0,1,2,3,4,8],'s06-row-m0'],[7,[0,1,5],'s07-row-m0'],[8,rg(0,5),'s08-row-m0'],[8,[6,7,8],'s08-row2-m0'],[10,[8],'s10-row2-m0'],[12,rg(2,6),'s12-row-m0'],
    [13,rg(1,8),'s13-row-m0'],[14,rg(0,5),'s14-cap-m0'],[16,[0,4,9],'s16-row-m0'],[17,[2,3,4,10],'s17-row-m0'],[18,rg(0,9),'s18-cap-m0']];
  const GBAND=[[9,[1,4,6],'s09-row-g'],[10,[0,1,2,3,4,7],'s10-row-g']];
  const RULES=[[6,[7],'s06-rule'],[7,[4],'s07-rule'],[9,[5],'s09-rule'],[12,[0],'s12-rule'],[13,[0],'s13-rule'],[13,[9],'s13-safe'],[16,[3],'s16-rule'],[17,[0],'s17-rule'],[17,[1],'s17-rule2']];
  const CARDS=[[7,[6],'s07-c1'],[8,rg(1,5),'s08-c1'],[9,[7,8,9],'s09-f'],[11,[7],'s11-c1'],[11,[8],'s11-c2'],[12,[1],'s12-c1'],[12,rg(2,6),'s12-w'],[13,rg(1,5),'s13-w'],[13,[6,7,8],'s13-f'],
    [14,[6],'s14-th'],[16,rg(5,8),'s16-w'],[17,[5,6,7],'s17-w'],[18,[0],'s18-steps'],[18,rg(1,5),'s18-i'],[18,rg(6,9),'s18-w']];
  const CHK={6:5,7:2,9:2,10:5,11:2,12:7,16:1,17:8};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===76&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  [`each animation's own sub-units on every frame that shows it, fill 0.6 or more (${Object.entries(PARTS).map(([id,v])=>id+': '+v.join(', ')).join('; ')}); every unit and sub-unit fills 0.6 or more`,
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>PARTS[id].every(l=>part(+s,f,l,id))&&cnt(+s,f,r=>r.kind==='part'&&r.id===id)===PARTS[id].length)))
    &&rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['the dashboard lamp with its label (slide 3\'s inset; on slides 17 and 18 the lamp with its label in the tire\'s unit) and the tire plot (slides 17 and 18) are units on every frame that shows them',
    rg(0,5).every(f=>part(3,f,'the dashboard inset with its label','s03-sim'))&&[2,3,4,10].every(f=>part(17,f,'the tire with its chips and lamp','s17-sim')&&part(17,f,'the plot with its labels','s17-sim'))
    &&rg(0,9).every(f=>part(18,f,'the tire with its chips and lamp','s18-sim')&&part(18,f,'the plot with its labels','s18-sim'))],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card (frame 0), each of the six word cards a unit (3, then 3) and the four-entry color legend (frame 3)',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===3
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,6).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slides 8 and 10: each row of the readings table a unit (4 rows, laid out from the start) on every frame that shows the table (slide 8 frames 0 to 5; slide 10 frames 0 to 4 and 7, the P/T column with it there)',
    rg(0,5).every(f=>rows(8,f,'s08-tbl')===4&&nRows(8,f,'s08-tbl')===4)&&[0,1,2,3,4,7].every(f=>rows(10,f,'s10-tbl')===4&&nRows(10,f,'s10-tbl')===4)&&![5,6,8].some(f=>nRows(10,f,'s10-tbl'))&&![6,7,8].some(f=>nRows(8,f,'s08-tbl'))],
  ['slide 11: each timeline row a unit from its press (1 and 2 rows on frames 0 and 1; 3, 4 and 5 on frames 4, 5 and 6, after the check), not before; the check alone (frames 2 and 3); the correction card (7) and the name card (8)',
    [[0,1],[1,2],[4,3],[5,4],[6,5]].every(([f,n])=>rows(11,f,'s11-tl')===n&&nRows(11,f,'s11-tl')===n)&&[2,3,7,8].every(f=>!nRows(11,f,'s11-tl'))
    &&[2,3].every(f=>kind(11,f,'check','s11-check'))&&kind(11,7,'card','s11-c1')&&kind(11,8,'card','s11-c2')],
  ['slide 14: the box (frames 0 to 5); each row of the review table a unit from its press (row k from frame k + 1), not before; the four rows and the thread (frame 6)',
    rg(0,5).every(f=>anim(14,f,'s14-sim'))&&[0,1].every(f=>!nRows(14,f,'s14-tbl'))&&rg(2,5).every(f=>rows(14,f,'s14-tbl')===f-1)&&rows(14,6,'s14-tbl')===4&&kind(14,6,'card','s14-th')],
  ['slide 15: each warm-up row (question, then its answer) a unit (3) on every frame, the answers from frames 2, 3 and 4; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(15,f,'s15-tbl')===3)&&rg(1,4).every(f=>kind(15,f,'card'))],
  ['slide 16: the cross-out card (frame 3); slide 18: the steps card (frame 0), the I do card (1 to 5), the we do card (6 to 9); each you-do row (task, frame and answer) a unit (3) on the you-do frames 10 to 13',
    kind(16,3,'rule','s16-rule')&&kind(18,0,'card','s18-steps')&&rg(1,5).every(f=>kind(18,f,'card','s18-i'))&&rg(6,9).every(f=>kind(18,f,'card','s18-w'))&&rg(10,13).every(f=>rows(18,f,'s18-ydt')===3)],
  [`each caption row under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (${MCAP.map(m=>m[2]).join(', ')}); the bands of slides 9 and 10 whole on their frames; slides 2 and 3 their bands`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&MCAP.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)))
    &&GBAND.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)&&!has(s,f,r=>r.kind==='caprow'&&/^s(09|10)-p[0-5]$/.test(r.id))))
    &&rg(0,5).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id)&&r.fill>=.6))&&rg(0,5).every(f=>kind(3,f,'card','s03-band'))],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))],
  [`every card beside or in place of a picture is a unit on its frames (${CARDS.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,CARDS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s driving question and its frames and bank; slide 4\'s finger scale and its three questions; slide 19\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards; slide 23\'s three answers with "Hands up", the driving question, the rail, the starters card with its bank, the self-check and the three samples; slide 24\'s scale and three targets; slide 25\'s mission cards',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[6,7].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,7,'frames')&&kind(3,7,'bank')
    &&rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(19,f,'prompt')&&kind(19,f,'rail')&&rg(1,5).every(i=>kind(19,f,'li','s19-s'+i)))
    &&[20,21,22].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(23,f,'check','s23-p'+(f+1))&&kind(23,f,'handsup'))&&rg(3,8).every(f=>kind(23,f,'prompt')&&kind(23,f,'rail')&&kind(23,f,'card','s23-fr'))
    &&kind(23,5,'card','s23-check')&&[1,2,3].every(i=>kind(23,5+i,'card','s23-s'+i))&&rg(0,3).every(f=>kind(24,f,'scale')&&cnt(24,f,r=>r.kind==='li'&&r.fill>=.6)===3)
    &&cnt(25,0,r=>r.kind==='card'&&r.fill>=.6)>=4],
  ['every check card with its options (the 8 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 23)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===14
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s09-check','s10-check','s11-check','s12-check','s16-check','s17-check','s23-p1','s23-p2','s23-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))
    &&Object.entries(CHK).every(([s,f])=>[f,f+1].every(g=>kind(+s,g,'check','s'+String(s).padStart(2,'0')+'-check')))]];};
