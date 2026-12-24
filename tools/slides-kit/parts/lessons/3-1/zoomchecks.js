// Lesson 3.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slide 12 carries
// two hosts (the deal s12-sim, then Moseley's line s12-mos over the same picture area). The frames of an animation slide with every host
// hidden are covers (a card, a rule card, a prediction with no picture, a check that stands alone, slide 19's you-do table): there the
// cover is the unit and no canvas unit shows. Slide 13's timeline sits in a card that is not itself a unit (data-zoom none), so each of its
// rows zooms. The crop rule (no canvas zoom slices a label) is checked by the crop scan (workshop/artifacts/01/crops/scan.js), since
// zoom.js records the zoomed rect, not the canvas labels.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':rg(1,4)},7:{'s07-sim':rg(1,3)},8:{'s08-sim':rg(0,4)},9:{'s09-sim':rg(1,5)},10:{'s10-sim':[2,3]},
  11:{'s11-sim':rg(3,6)},12:{'s12-sim':[1],'s12-mos':[3,4]},15:{'s15-sim':[0,1,2,4,5]},16:{'s16-sim':[2,3,4,6]},17:{'s17-sim':rg(2,4)},18:{'s18-sim':rg(0,2)},19:{'s19-sim':rg(0,4)}};
const EL7=['Li','Be','B','C','N','O','F','Na','Mg','Al','Si','P','S','Cl','K','Ca'],EL8=['Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nKind=(s,f,k,id)=>cnt(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const shown=(s,f)=>Object.values(H[s]||{}).some(v=>v.includes(f));
  const COVER=[[3,5,'prompt','s03-dq'],[3,6,'prompt','s03-dq'],[6,0,'card','s06-c1'],[6,5,'card','s06-c2'],[6,6,'rule','s06-rule'],[6,7,'check','s06-check'],[6,8,'check','s06-check'],
    [7,0,'card','s07-c1'],[7,4,'card','s07-c2'],[7,5,'rule','s07-rule'],[7,6,'card','s07-c3'],[7,7,'check','s07-check'],[7,8,'check','s07-check'],[8,5,'rule','s08-rule'],[8,6,'card','s08-c1'],
    [8,7,'check','s08-check'],[8,8,'check','s08-check'],[9,0,'card','s09-c1'],[9,6,'card','s09-c2'],[9,7,'rule','s09-rule'],[9,8,'check','s09-check'],[9,9,'check','s09-check'],
    [10,0,'card','s10-c1'],[10,1,'card','s10-c2'],[10,4,'rule','s10-rule'],[10,5,'check','s10-check'],[10,6,'check','s10-check'],[11,0,'card','s11-c1'],[11,1,'card','s11-c2'],[11,2,'card','s11-c3'],
    [11,7,'rule','s11-rule'],[11,8,'check','s11-check'],[11,9,'check','s11-check'],[12,0,'rule','s12-rule'],[12,2,'card','s12-c1'],[12,5,'check','s12-check'],[12,6,'check','s12-check'],
    [15,3,'card','s15-c1'],[15,6,'rule','s15-rule'],[15,7,'check','s15-check'],[15,8,'check','s15-check'],[16,0,'card','s16-c1'],[16,1,'card','s16-c2'],[16,5,'card','s16-c3'],[16,7,'rule','s16-rule'],
    [16,8,'check','s16-check'],[16,9,'check','s16-check'],[17,0,'card','s17-c1'],[17,1,'prompt','s17-pr'],[17,5,'rule','s17-rule'],[17,6,'check','s17-check'],[17,7,'check','s17-check'],
    [18,3,'card','s18-c1'],[18,4,'rule','s18-rule'],[18,5,'check','s18-check'],[18,6,'check','s18-check'],...rg(5,9).map(f=>[19,f,'row','s19-yd'])];
  /* the caption row under each picture (one per frame), slide 2's band and slide 3's band */
  const CAPROW={6:rg(1,4).map(f=>[f,'s06-p'+(f-1)]),7:rg(1,3).map(f=>[f,'s07-p'+(f-1)]),8:rg(0,4).map(f=>[f,'s08-p'+f]),9:rg(1,5).map(f=>[f,'s09-p'+(f-1)]),10:[[2,'s10-p0'],[3,'s10-p1']],
    11:rg(3,6).map(f=>[f,'s11-p'+(f-3)]),12:[[1,'s12-p0'],[3,'s12-p1'],[4,'s12-p2']],15:[[0,'s15-p0'],[1,'s15-p1'],[2,'s15-p2'],[4,'s15-p3'],[5,'s15-p4']],
    16:[[2,'s16-p0'],[3,'s16-p1'],[4,'s16-p2'],[6,'s16-p3']],17:rg(2,4).map(f=>[f,'s17-p'+(f-2)]),18:rg(0,2).map(f=>[f,'s18-p'+f])};
  const RULES=[[6,6,'s06-rule'],[7,5,'s07-rule'],[8,5,'s08-rule'],[9,7,'s09-rule'],[10,4,'s10-rule'],[11,7,'s11-rule'],[12,0,'s12-rule'],[15,6,'s15-rule'],[16,7,'s16-rule'],[17,5,'s17-rule'],[18,4,'s18-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'];
  /* the deal: each card, each row and each column, and the caption; six columns on "six", seven on "seven", eight on "noble8" and "byz8" */
  const deal=(s,f,els,ncol)=>all(s,[f],els.concat(['row 1','row 2','row 3','the caption'],rg(1,ncol).map(c=>'column '+c)))&&!part(s,f,'column '+(ncol+1))&&!part(s,f,'row 4');
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames), and on no other frame of its slide`,
    nHF===56&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').every(r=>H[r.s]&&H[r.s][r.id]&&H[r.s][r.id].includes(r.f))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.length===61&&COVER.every(([s,f,k,id])=>!shown(s,f)&&!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['the table (ptable): the table and the f rows on every frame (slide 15 frames 0, 1, 2, 4, 5; slide 16 frames 2, 3, 4, 6); the period band (15.1) and the group band (15.2) on their frames only; each block s, p, d and f and the legend on "blocks" (15.5); the four regions with the legend, the staircase region (metalloid) among them, on 16.3, 16.4 and 16.6; hydrogen and astatine on 16.6; the chip on 15.0, 15.4, 16.2 and 16.4',
    all(15,[0,1,2,4,5],['the table','the f rows'])&&all(16,[2,3,4,6],['the table','the f rows'])&&part(15,1,'the period band')&&part(15,2,'the group band')&&![0,2,4,5].some(f=>part(15,f,'the period band'))&&![0,1,4,5].some(f=>part(15,f,'the group band'))
    &&all(15,[5],['s block','p block','d block','f block','the legend'])&&![0,1,2,4].some(f=>part(15,f,'s block')||part(15,f,'the legend'))
    &&all(16,[3,4,6],['the legend','metal','nonmetal','metalloid','unknown'])&&!part(16,2,'metalloid')&&!part(16,2,'the legend')&&all(16,[6],['hydrogen','astatine'])&&!rg(2,4).some(f=>part(16,f,'hydrogen'))
    &&[[15,0],[15,4],[16,2],[16,4]].every(([s,f])=>part(s,f,'the chip'))],
  ['the deal: each card, each of the three rows, each column (six on slide 7 frames 1 and 2, seven on 7.3 and 10.2, eight on 10.3 and 12.1) and the caption',
    deal(7,1,EL7,6)&&deal(7,2,EL7,6)&&deal(7,3,EL7,7)&&deal(10,2,EL7,7)&&deal(10,3,EL8,8)&&deal(12,1,EL8,8)&&!part(10,2,'Ne')&&!part(10,2,'Ar')],
  ['the 1871 table: the figure and its rows (Row 2, 3, 4, 5 and 7) on slide 8 frames 0 to 4; the oxide chips on frames 1 to 3; the three gaps (eka-boron, eka-aluminum, eka-silicon) on frame 4 only; the cross on slide 9 frames 1 to 5 with each neighbor cell (Si, Sn, As, Ga) and the gap cell (frames 1 to 4), the germanium cell on frame 5; the average from frame 3, the prediction from 4, the find on 5',
    all(8,rg(0,4),['the 1871 table','Row 2','Row 3','Row 4','Row 5','Row 7'])&&all(8,rg(1,3),['the chips'])&&!part(8,0,'the chips')&&all(8,[4],['eka-boron','eka-aluminum','eka-silicon'])&&!rg(0,3).some(f=>part(8,f,'eka-silicon')||part(8,f,'eka-boron'))
    &&all(9,rg(1,5),['the cross','cell-Si','cell-Sn','cell-As','cell-Ga'])&&all(9,rg(1,4),['cell-gap'])&&part(9,5,'cell-Ge')&&!rg(1,4).some(f=>part(9,f,'cell-Ge'))
    &&all(9,rg(3,5),['avg'])&&all(9,[4,5],['pred'])&&part(9,5,'found')&&![1,2].some(f=>part(9,f,'avg'))&&!part(9,3,'pred')&&!rg(1,4).some(f=>part(9,f,'found'))],
  ['each graph\'s axes and line, and its ringed pairs: Moseley on slide 11 frames 3 to 6 (the ringed pair on 3 and 4, the chip on 5) and on slide 12 frames 3 and 4 (the gaps and the chip on 4 only); the mass graph on slide 17 frames 2 to 4 (the chip on 2, the two slope chips on 3, the three ringed pairs and the Th chip on 4)',
    all(11,rg(3,6),['the axes','the line'],'s11-sim')&&all(11,[3,4],['the ringed pair'])&&part(11,5,'the chip')&&!part(11,5,'the ringed pair')&&all(12,[3,4],['the axes','the line'],'s12-mos')&&all(12,[4],['the gaps','the chip'],'s12-mos')&&!part(12,3,'the gaps')
    &&all(17,rg(2,4),['the axes','the line'])&&part(17,2,'the chip')&&all(17,[3],['chip 1','chip 2'])&&all(17,[4],['pair 1','pair 2','pair 3','the Th chip'])&&![2,3].some(f=>part(17,f,'pair 1'))],
  ['the zoom panels: each element of the argon-potassium window (S, Cl, Ar, K, Ca, Sc) with the axes on slide 18 frames 0 and 1 and slide 19 frames 0 to 2; of the cobalt-nickel window (Mn, Fe, Co, Ni, Cu, Zn) on slide 19 frames 3 and 4',
    all(18,[0,1],['the axes','S','Cl','Ar','K','Ca','Sc'])&&all(19,rg(0,2),['the axes','S','Cl','Ar','K','Ca','Sc'])&&all(19,[3,4],['the axes','Mn','Fe','Co','Ni','Cu','Zn'])],
  ['the nucleus bars: argon-40, potassium-39 and the difference on slide 18 frame 2, not before',all(18,[2],['argon-40','potassium-39','the difference'])&&![0,1].some(f=>part(18,f,'argon-40'))],
  ['the slot, the spoon and the triad: the machine and the empty slot (slide 2 frames 0 to 4), the two rules from frame 2, the check mark from frame 3; the cup and the spoon (slide 3 frames 0 to 4), the melting point from 2, the timeline from 3, the two densities on 4; the mass line and the two outer markers (slide 6 frames 1 to 4), the setup line and the average from 3, bromine and the difference on 4',
    all(2,rg(0,4),['the machine','the empty slot'])&&all(2,rg(2,4),['the two rules'])&&all(2,[3,4],['the check mark'])&&![0,1].some(f=>part(2,f,'the two rules'))&&!part(2,2,'the check mark')
    &&all(3,rg(0,4),['the cup and the spoon'])&&all(3,rg(2,4),['the melting point'])&&all(3,[3,4],['the timeline'])&&all(3,[4],['the predicted density','the measured density'])&&![0,1].some(f=>part(3,f,'the melting point'))
    &&all(6,rg(1,4),['the mass line','Cl and its marker','I and its marker'])&&all(6,[3,4],['the setup line','the average'])&&all(6,[4],['Br and its marker','the difference'])&&![1,2].some(f=>part(6,f,'the average'))&&!part(6,3,'Br and its marker')],
  ['slide 5: each "I can" card (period 1 on frame 0, period 2 on frame 1), each of the eight word cards a unit (two per frame, frames 2 to 5) and the color legend (frame 6)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&rg(2,5).every(f=>nKind(5,f,'wcard')===2&&kind(5,f,'wcard','s05-w'+(2*f-3))&&kind(5,f,'wcard','s05-w'+(2*f-2)))&&kind(5,6,'card','s05-leg')],
  ['slide 13: each row of the evidence chain a unit from its press (row k from frame k-1: 1, 2, ..., 6), not before; the thread line on frame 6; the write frame and the bank on frame 7',
    rg(0,5).every(f=>nKind(13,f,'row','s13-tbl')===f+1)&&[6,7].every(f=>nKind(13,f,'row','s13-tbl')===6)&&kind(13,6,'line','s13-thread')&&kind(13,7,'frames')&&kind(13,7,'bank')&&!has(13,5,r=>r.kind==='line')],
  ['slide 14: each warm-up row (question and its answer) a unit (3) on every frame, and the notebook card with its frames from frame 1',
    rg(0,4).every(f=>nKind(14,f,'row','s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))&&!kind(14,0,'card')],
  ['slide 19: each you-do row (task, frame and answer) a unit (3) on the you-do frames 5 to 9 with the bank and the steps card; the steps card (frames 0 to 2), the I do card (1 to 4), the we do card (3, 4)',
    rg(5,9).every(f=>nKind(19,f,'row','s19-yd')===3&&kind(19,f,'bank')&&kind(19,f,'card','s19-steps'))&&rg(0,2).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))],
  [`each caption under a picture is a unit on every frame that shows it (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); slide 2's band and slide 3's band (frames 0 to 4)`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rg(0,4).every(f=>kind(2,f,'card','s02-band')&&kind(3,f,'card','s03-band'))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale and each target; slide 26 the three mission cards and the Next card), the driving question (slides 1 and 3), the prediction card of slide 17, each phase card of the checkpoints, slide 24\'s three answers with "Hands up", its frames card, self-check and samples',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(3,7).every(f=>kind(24,f,'prompt')&&kind(24,f,'card','s24-fr'))&&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&[6,7].every(f=>kind(24,f,'card','s24-check'))&&[7,8].every(f=>kind(24,f,'card','s24-sample'))&&kind(24,8,'card','s24-sample2')
    &&rg(0,5).every(f=>kind(25,f,'scale'))&&rg(0,3).every(f=>rg(1,3).every(i=>kind(25,f,'li','s25-t'+i)))&&[4,5].every(f=>[4,5].every(i=>kind(25,f,'li','s25-t'+i)))
    &&nKind(26,0,'card')===4&&kind(1,0,'prompt')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,6,'frames')&&kind(17,1,'prompt','s17-pr')],
  [`every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24: ${CHECKS.length})`,new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
