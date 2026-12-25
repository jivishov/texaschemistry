// Lesson 3.3: the explicit zoom checks of brief 02 (P3 item 11), run by audits/zoom.js after its two generic checks (every zoomed check
// shows its options; every prompt on a routine slide is a unit), in 3.2's pattern. rec: one row per zoomed state {s, f, i, n, kind, label,
// id, mode, fill, ...}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// Slide 17 carries two hosts (the atom pair s17-sim, the two-trends table s17-sim2 on frame 6) and slide 18 two (the H-Cl pair s18-sim
// for the I do, the group 2 beakers s18-sim2 for the we do), one at a time. The frames of an animation slide with every host hidden are
// covers (a card, a rule card, a check that stands alone, slide 3's driving question, slide 12's write card, slide 18's you-do table):
// there the cover is the unit and no canvas unit shows. The workings are HTML (plan deviation: eqline()), so "the molecule and its
// working" and "the bars and each working" are the canvas part and the caption or equation card that prints the working, on the same frame.
// The crop rule (no canvas zoom slices a label or a chip) is asserted by scratch-check.js on the bench (both themes, 1920 × 1080 and
// 1366 × 768) and by chem.js on every placed instance, since zoom.js records the zoomed rect, not the canvas labels.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,3)},6:{'s06-sim':rg(1,5)},7:{'s07-sim':rg(1,5)},8:{'s08-sim':rg(0,3)},9:{'s09-sim':rg(1,4)},10:{'s10-sim':rg(1,6)},
  11:{'s11-sim':rg(1,4)},12:{'s12-sim':[0,1]},14:{'s14-sim':rg(1,4)},15:{'s15-sim':[1,2,4,5]},16:{'s16-sim':rg(1,8)},17:{'s17-sim':rg(1,4),'s17-sim2':[6]},18:{'s18-sim':rg(0,2),'s18-sim2':[3,4]}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const none=(s,fs,l,id)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nKind=(s,f,k,id)=>cnt(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const shown=(s,f)=>Object.values(H[s]||{}).some(v=>v.includes(f));
  const COVER=[[3,4,'prompt','s03-dq'],[3,5,'prompt','s03-dq'],[6,0,'card','s06-c0'],[6,6,'rule','s06-rule'],[6,7,'check','s06-check'],[6,8,'check','s06-check'],
    [7,0,'card','s07-c0'],[7,6,'rule','s07-rule'],[7,7,'check','s07-check'],[7,8,'check','s07-check'],[8,4,'rule','s08-rule'],[8,5,'check','s08-check'],[8,6,'check','s08-check'],
    [9,0,'card','s09-c0'],[9,5,'card','s09-c1'],[9,6,'rule','s09-rule'],[9,7,'check','s09-check'],[9,8,'check','s09-check'],
    [10,0,'card','s10-c0'],[10,7,'rule','s10-rule'],[10,8,'check','s10-check'],[10,9,'check','s10-check'],
    [11,0,'card','s11-c0'],[11,5,'card','s11-c1'],[11,6,'card','s11-c2'],[11,7,'card','s11-c3'],[11,8,'rule','s11-rule'],[11,9,'check','s11-check'],[11,10,'check','s11-check'],[12,2,'card','s12-wc'],
    [14,0,'card','s14-c0'],[14,5,'rule','s14-rule'],[14,6,'check','s14-check'],[14,7,'check','s14-check'],
    [15,0,'card','s15-c0'],[15,3,'card','s15-c1'],[15,6,'card','s15-c2'],[15,7,'card','s15-c3'],[15,8,'rule','s15-rule'],[15,9,'check','s15-check'],[15,10,'check','s15-check'],
    [16,0,'card','s16-c0'],[16,9,'rule','s16-rule'],[16,10,'check','s16-check'],[16,11,'check','s16-check'],
    [17,0,'card','s17-c0'],[17,5,'card','s17-c1'],[17,7,'rule','s17-rule'],[17,8,'check','s17-check'],[17,9,'check','s17-check'],...rg(5,9).map(f=>[18,f,'row','s18-yd'])];
  const CAPROW={7:[[1,'s07-p0'],[2,'s07-p1'],[3,'s07-p1'],[4,'s07-p2'],[5,'s07-p3']],8:rg(0,3).map(f=>[f,'s08-p'+f]),10:rg(1,6).map(f=>[f,'s10-p'+(f-1)]),12:[[0,'s12-p0'],[1,'s12-p1']],
    16:[1,2,3,4,5,6,8].map(f=>[f,'s16-p'+(f-1)])};
  const CAPS=[[6,rg(1,5),'s06-cap'],[9,rg(2,4),'s09-cap'],[11,rg(2,4),'s11-cap'],[14,rg(1,4),'s14-cap'],[15,[1,2,4,5],'s15-cap'],[17,rg(1,4),'s17-cap']];
  const RULES=[[6,6,'s06-rule'],[7,6,'s07-rule'],[8,4,'s08-rule'],[9,6,'s09-rule'],[10,7,'s10-rule'],[11,8,'s11-rule'],[14,5,'s14-rule'],[15,8,'s15-rule'],[16,9,'s16-rule'],[17,7,'s17-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s14-check','s15-check','s16-check','s17-check','s23-p1','s23-p2','s23-p3'];
  const G1=['Li','Na','K','Rb','Cs'].map(x=>x+' beaker'),G2=['Be','Mg','Ca','Sr','Ba'].map(x=>x+' beaker');
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames), and on no other frame of its slide`,
    nHF===65&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').every(r=>H[r.s]&&H[r.s][r.id]&&H[r.s][r.id].includes(r.f))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}); the cover is a unit there`,COVER.length===55&&COVER.every(([s,f,k,id])=>!shown(s,f)&&!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['the comb: the comb with the bits on every comb frame (slide 2 frames 0 to 4), its chip "far" (0 to 2) and "close" (3, 4) each a unit, and slide 2\'s band',
    all(2,rg(0,4),['the comb with the bits'])&&all(2,rg(0,2),['chip "far"'])&&all(2,[3,4],['chip "close"'])&&none(2,[0,1,2],'chip "close"')&&rg(0,4).every(f=>kind(2,f,'card','s02-band'))],
  ['the beakers: each beaker with its chips and each row a unit from its press (slide 3: Li and row 1 on frames 0 to 3, Cs from 2; slide 10: Li, Na and row 1 on 1 to 6, K from 3, Rb and Cs from 4, Be, Mg and row 2 from 5, Ca, Sr and Ba on 6; slide 18 frames 3 and 4: the five group 2 beakers and both rows), and slide 3\'s band',
    all(3,rg(0,3),['Li beaker','row 1'])&&all(3,[2,3],['Cs beaker'])&&none(3,[0,1],'Cs beaker')&&rg(0,3).every(f=>kind(3,f,'card','s03-band'))
    &&all(10,rg(1,6),['Li beaker','Na beaker','row 1'])&&all(10,rg(3,6),['K beaker'])&&none(10,[1,2],'K beaker')&&all(10,rg(4,6),['Rb beaker','Cs beaker'])&&none(10,[1,2,3],'Cs beaker')
    &&all(10,[5,6],['Be beaker','Mg beaker','row 2'])&&none(10,rg(1,4),'row 2')&&all(10,[6],['Ca beaker','Sr beaker','Ba beaker'])&&none(10,rg(1,5),'Ba beaker')
    &&all(18,[3,4],G2.concat(['row 1','row 2']),'s18-sim2')],
  ['the molecule and its working: the molecule on every share frame (slide 6 frames 1 to 5, slide 18 frames 0 to 2); the shared pair (6.1 to 6.3); each value chip (H and F on 6.4, 6.5; H and Cl on 18.0 to 18.2); the working in the caption card (6.5: 3.98 − 2.20 = 1.78) and the I do card (18.1, 18.2: 3.16 − 2.20 = 0.96)',
    all(6,rg(1,5),['the molecule'])&&all(6,rg(1,3),['shared pair'])&&all(6,[4,5],['H value','F value'])&&none(6,[1,2,3],'F value')&&all(18,rg(0,2),['the molecule','H value','Cl value'],'s18-sim')
    &&kind(6,5,'card','s06-cap')&&[1,2].every(f=>kind(18,f,'card','s18-i'))],
  ['the graph: the axes, the line and its chip on every graph frame (slide 7 frames 1 to 5); group 17 ringed (7.4, 7.5) and group 1 ringed (7.5) on their frames only',
    all(7,rg(1,5),['the axes','the line','chip 1'])&&all(7,[4,5],['group 17 ringed'])&&none(7,[1,2,3],'group 17 ringed')&&part(7,5,'group 1 ringed')&&none(7,rg(1,4),'group 1 ringed')],
  ['the table: the table and the f rows on every table frame (slide 8 frames 0 to 3, slide 12 frames 0 and 1, slide 17 frame 6); the legend bar and the no-value key (8.0 to 8.3); the summary arrows with their chips (12.0, 12.1: across, down, "metals faster", "groups 1 and 2"); the two-trends arrows with their chips (17.6: down, up, "react faster down", "reacts faster up", "metals lose", "halogens gain")',
    all(8,rg(0,3),['the table','the f rows','the legend bar','no value'])&&all(12,[0,1],['the table','the f rows','the across arrow','the down arrow','metals faster','groups 1 and 2'])
    &&all(17,[6],['the table','the f rows','the down arrow','the up arrow','react faster down','reacts faster up','metals lose','halogens gain'],'s17-sim2')],
  ['the atoms: each atom of a pair a unit (slide 9: lithium and fluorine on frames 1 to 3, chlorine and iodine on 4; slide 11: lithium and cesium on 1 to 4; slide 17: fluorine and iodine on 1 to 4) with its caption card',
    all(9,rg(1,3),['lithium','fluorine'])&&all(9,[4],['chlorine','iodine'])&&none(9,[1,2,3],'iodine')&&all(11,rg(1,4),['lithium','cesium'])&&all(17,rg(1,4),['fluorine','iodine'],'s17-sim')
    &&CAPS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  ['the bars and each working: sodium, magnesium and the bars on every ions frame (slide 14 frames 1 to 4, slide 15 frames 1, 2, 4, 5); level 2 on 15.5 only; the equation card (14.4) and the caption card with the workings (15.1: 738 + 1451 = 2189; 15.2: 2189 ÷ 496 = 4.4)',
    all(14,rg(1,4),['sodium','magnesium','the bars'])&&all(15,[1,2,4,5],['sodium','magnesium','the bars'])&&part(15,5,'level 2')&&none(15,[1,2,4],'level 2')&&kind(14,4,'card','s14-eq')&&[1,2].every(f=>kind(15,f,'card','s15-cap'))],
  ['the tube grid: the grid, each row, the "colorless" and "same halogen" chips on every grid frame (slide 16 frames 1 to 8); each result chip from its press (1.2 and 1.3 from 3; 2.1 and 2.3 from 6; 3.1 and 3.2 from 7) and the order on 8 only',
    all(16,rg(1,8),['the grid','row 1','row 2','row 3','colorless','same halogen 1','same halogen 2','same halogen 3'])&&all(16,rg(3,8),['result 1.2','result 1.3'])&&none(16,[1,2],'result 1.2')
    &&all(16,rg(6,8),['result 2.1','result 2.3'])&&none(16,rg(1,5),'result 2.1')&&all(16,[7,8],['result 3.1','result 3.2'])&&none(16,rg(1,6),'result 3.1')&&part(16,8,'the order')&&none(16,rg(1,7),'the order')],
  ['slide 5: each "I can" card (period 1 on frame 0, period 2 on frame 1), each of the eight word cards a unit (two per frame, frames 2 to 5) and the color legend (frame 6)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&rg(2,5).every(f=>nKind(5,f,'wcard')===2&&kind(5,f,'wcard','s05-w'+(2*f-3))&&kind(5,f,'wcard','s05-w'+(2*f-2)))&&kind(5,6,'card','s05-leg')],
  ['slide 13: each warm-up row (question and its answer) a unit (3) on every frame, and the notebook card with its frames from frame 1',rg(0,4).every(f=>nKind(13,f,'row','s13-tbl')===3)&&rg(1,4).every(f=>kind(13,f,'card'))&&!kind(13,0,'card')],
  ['slide 18: each you-do row (task, frame and answer) a unit (3) on the you-do frames 5 to 9 with the bank and the steps card; the steps card (frames 0 to 2), the I do card (1 to 4), the we do card (3, 4)',
    rg(5,9).every(f=>nKind(18,f,'row','s18-yd')===3&&kind(18,f,'bank')&&kind(18,f,'card','s18-steps'))&&rg(0,2).every(f=>kind(18,f,'card','s18-steps'))&&rg(1,4).every(f=>kind(18,f,'card','s18-i'))&&[3,4].every(f=>kind(18,f,'card','s18-w'))],
  ['each caption row under a picture is a unit on every frame that shows it (slides 7, 8, 10, 12 and 16), but slide 16 frame 7\'s three words "Iodine changes neither.", out of the zoom cycle (data-zoom none, 6.2\'s and 6.4\'s precedent: zoomed it filled 57% at the 2.2 ceiling)',Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&!has(16,7,r=>r.kind==='caprow')],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['every prompt of the routine slides is a unit (slide 4; slide 19 with its rail and each step; slides 20 to 22 with each phase card; slide 23\'s three answers with "Hands up", the driving question, its frames card, self-check and samples; slide 24 its scale and each target; slide 25 the three mission cards and the Next card), the driving question (slides 1 and 3)',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(19,f,'prompt')&&kind(19,f,'rail')&&rg(1,5).every(i=>kind(19,f,'li','s19-s'+i)))
    &&[20,21,22].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(3,8).every(f=>kind(23,f,'prompt'))&&rg(3,7).every(f=>kind(23,f,'card','s23-fr'))&&rg(0,2).every(f=>kind(23,f,'check','s23-p'+(f+1))&&kind(23,f,'handsup'))&&[6,7].every(f=>kind(23,f,'card','s23-check'))&&[7,8].every(f=>kind(23,f,'card','s23-sample'))&&kind(23,8,'card','s23-sample2')
    &&rg(0,4).every(f=>kind(24,f,'scale'))&&[0,1].every(f=>[1,2].every(i=>kind(24,f,'li','s24-t'+i)))&&rg(2,4).every(f=>[3,4].every(i=>kind(24,f,'li','s24-t'+i)))
    &&nKind(25,0,'card')===4&&kind(1,0,'prompt')&&[4,5].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,5,'frames')],
  [`every check card with its options (the 10 checks, the three Predict now questions on slide 4 and the three answers on slide 23: ${CHECKS.length})`,new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===16
    &&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
