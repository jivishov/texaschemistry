// Lesson 3.2: the explicit zoom checks of brief 01 (P3 item 11), run by audits/zoom.js after its two generic checks (every zoomed check
// shows its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, ...};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slide 18 carries two
// hosts (the atom pair s18-sim for the I do, the graph's zoom s18-sim2 for the we do), one at a time. The frames of an animation slide with
// every host hidden are covers (a card, a rule card, a prediction with no picture, a check that stands alone, slide 12's write card,
// slide 18's you-do table): there the cover is the unit and no canvas unit shows. The crop rule (no canvas zoom slices a label or a chip)
// is asserted by scratch-check.js on the bench (both themes, 1920 × 1080 and 1366 × 768) and by chem.js on every placed instance, since
// zoom.js records the zoomed rect, not the canvas labels.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':rg(0,5)},7:{'s07-sim':rg(0,5)},8:{'s08-sim':rg(0,3)},9:{'s09-sim':rg(1,5)},10:{'s10-sim':[2,3]},
  11:{'s11-sim':rg(1,4)},12:{'s12-sim':[0,1]},14:{'s14-sim':rg(1,3)},15:{'s15-sim':rg(2,6)},16:{'s16-sim':[2,3]},17:{'s17-sim':rg(1,6)},18:{'s18-sim':rg(0,2),'s18-sim2':[3,4]}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nKind=(s,f,k,id)=>cnt(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const shown=(s,f)=>Object.values(H[s]||{}).some(v=>v.includes(f));
  const COVER=[[6,6,'rule','s06-rule'],[6,7,'check','s06-check'],[6,8,'check','s06-check'],[7,6,'rule','s07-rule'],[7,7,'check','s07-check'],[7,8,'check','s07-check'],
    [8,4,'rule','s08-rule'],[8,5,'check','s08-check'],[8,6,'check','s08-check'],[9,0,'card','s09-c0'],[9,6,'card','s09-c1'],[9,7,'rule','s09-rule'],[9,8,'check','s09-check'],[9,9,'check','s09-check'],
    [10,0,'card','s10-c0'],[10,1,'card','s10-c1'],[10,4,'card','s10-c2'],[10,5,'rule','s10-rule'],[10,6,'check','s10-check'],[10,7,'check','s10-check'],
    [11,0,'card','s11-c0'],[11,5,'card','s11-c1'],[11,6,'rule','s11-rule'],[11,7,'check','s11-check'],[11,8,'check','s11-check'],[12,2,'card','s12-wc'],
    [14,0,'card','s14-c0'],[14,4,'card','s14-c1'],[14,5,'card','s14-c2'],[14,6,'rule','s14-rule'],[14,7,'check','s14-check'],[14,8,'check','s14-check'],
    [15,0,'card','s15-c0'],[15,1,'card','s15-c1'],[15,7,'rule','s15-rule'],[15,8,'check','s15-check'],[15,9,'check','s15-check'],
    [16,0,'card','s16-c0'],[16,1,'card','s16-c1'],[16,4,'card','s16-c2'],[16,5,'rule','s16-rule'],[16,6,'check','s16-check'],[16,7,'check','s16-check'],
    [17,0,'card','s17-c0'],[17,7,'rule','s17-rule'],[17,8,'check','s17-check'],[17,9,'check','s17-check'],...rg(5,9).map(f=>[18,f,'row','s18-yd'])];
  const CAPROW={7:rg(0,5).map(f=>[f,'s07-p'+f]),8:rg(0,3).map(f=>[f,'s08-p'+f]),10:[[2,'s10-p0'],[3,'s10-p1']],11:rg(1,4).map(f=>[f,'s11-p'+(f-1)]),12:[[0,'s12-p0'],[1,'s12-p1']],
    15:rg(2,6).map(f=>[f,'s15-p'+(f-2)]),16:[[2,'s16-p0'],[3,'s16-p1']],17:rg(1,6).map(f=>[f,'s17-p'+(f-1)])};
  const RULES=[[6,6,'s06-rule'],[7,6,'s07-rule'],[8,4,'s08-rule'],[9,7,'s09-rule'],[10,5,'s10-rule'],[11,6,'s11-rule'],[14,6,'s14-rule'],[15,7,'s15-rule'],[16,5,'s16-rule'],[17,7,'s17-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s14-check','s15-check','s16-check','s17-check','s23-p1','s23-p2','s23-p3'];
  const EL=['S','Cl','Ar','K','Ca','Sc'];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames), and on no other frame of its slide`,
    nHF===60&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').every(r=>H[r.s]&&H[r.s][r.id]&&H[r.s][r.id].includes(r.f))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}); the cover is a unit there`,COVER.length===52&&COVER.every(([s,f,k,id])=>!shown(s,f)&&!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['the pom-poms: the pom-pom (slide 2 frames 0 and 1) and the pair (2 to 4) with the ruler on every frame; each chip; the launch: each atom with its labels from its press and the scale bar (slide 3 frames 0 to 4), the chip on 4',
    all(2,[0,1],['the pom-pom','the ruler','the question'])&&all(2,rg(2,4),['the pair','the ruler','8 cm between centers'])&&all(2,[3,4],['8 cm ÷ 2','the radius'])&&!part(2,2,'the radius')
    &&all(3,rg(0,4),['lithium','the scale bar'])&&all(3,rg(2,4),['fluorine'])&&!part(3,1,'fluorine')&&part(3,4,'potassium')&&part(3,4,'below lithium')&&!part(3,3,'potassium')],
  ['the bond: the atom and its chip (slide 6 frames 0 and 1), the pair with d (2 to 5), r (3 to 5)',all(6,[0,1],['the atom','no hard edge'])&&all(6,rg(2,5),['the pair','d'])&&all(6,rg(3,5),['r'])&&!part(6,2,'r')],
  ['the graph: the axes and the line on every graph frame (slide 7 frames 0 to 5, slide 15 frames 2 to 6); the ringed set (7.3, 15.3) and period 3 (7.4, 15.4) on their frames only; the zoom panel with each element (S, Cl, Ar, K, Ca, Sc) on slide 18 frames 3 and 4',
    all(7,rg(0,5),['the axes','the line'])&&all(15,rg(2,6),['the axes','the line'])&&part(7,3,'the ringed set')&&part(15,3,'the ringed set')&&part(7,4,'period 3')&&part(15,4,'period 3')
    &&![0,1,2,4,5].some(f=>part(7,f,'the ringed set'))&&![2,4,5,6].some(f=>part(15,f,'the ringed set'))&&all(18,[3,4],['the axes','the zoom panel'].concat(EL),'s18-sim2')],
  ['the table: the table and the f rows on every table frame (slide 8 frames 0 to 3, slide 12 frames 0 and 1, slide 17 frames 1 to 6); the legend bar (8.2, 17.2); each ringed cell with its chips (H, F, Cs on 8.3; Na, Mg, Cl and period 3 on 17.1; group 17 with F, Cl, I on 17.3 to 17.5; Li and Mg on 17.6); the summary arrows with their chips (12.0, 12.1)',
    all(8,rg(0,3),['the table','the f rows'])&&all(12,[0,1],['the table','the f rows','the across arrow','the down arrow'])&&all(17,rg(1,6),['the table','the f rows'])&&part(8,2,'the legend bar')&&part(17,2,'the legend bar')
    &&all(8,[3],['H ringed','F ringed','Cs ringed'])&&all(17,[1],['Na ringed','Mg ringed','Cl ringed','period 3'])&&all(17,rg(3,5),['group 17','F ringed','Cl ringed','I ringed'])&&all(17,[6],['Li ringed','Mg ringed'])
    &&![0,1,2].some(f=>part(8,f,'Cs ringed'))&&![1,2,6].some(f=>part(17,f,'group 17'))],
  ['the atom: the single model on slide 9 (frames 1 to 5) and slide 14 (1 to 3); each atom of a comparison and the pair (10.3, 11.4, 16.2, 16.3, 18.0 to 18.2); each disk with its numbers, the row of disks and the rows (10.2: Na to Cl; 11.1 to 11.3: Li to Cs)',
    all(9,rg(1,5),['the atom','the name'])&&all(14,rg(1,3),['the atom','the name'])&&all(10,[3],['sodium','chlorine','the pair'])&&all(11,[4],['sodium','potassium','the pair'])&&all(16,[2],['sodium','chlorine','the pair'])&&all(16,[3],['sodium','potassium','the pair'])
    &&all(18,rg(0,2),['sodium','chlorine','the pair'],'s18-sim')&&all(10,[2],['Na','Mg','Al','Si','P','S','Cl','the disks','the rows'])&&all(11,rg(1,3),['Li','Na','K','Rb','Cs','the disks','the rows'])&&part(11,3,'the estimate')&&!part(11,2,'the estimate')],
  ['slide 5: each "I can" card (period 1 on frame 0, period 2 on frame 1), each of the eight word cards a unit (two per frame, frames 2 to 5) and the color legend (frame 6)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&rg(2,5).every(f=>nKind(5,f,'wcard')===2&&kind(5,f,'wcard','s05-w'+(2*f-3))&&kind(5,f,'wcard','s05-w'+(2*f-2)))&&kind(5,6,'card','s05-leg')],
  ['slide 13: each warm-up row (question and its answer) a unit (3) on every frame, and the notebook card with its frames from frame 1',rg(0,4).every(f=>nKind(13,f,'row','s13-tbl')===3)&&rg(1,4).every(f=>kind(13,f,'card'))&&!kind(13,0,'card')],
  ['slide 18: each you-do row (task, frame and answer) a unit (3) on the you-do frames 5 to 9 with the bank and the steps card; the steps card (frames 0 to 2), the I do card (1 to 4), the we do card (3, 4)',
    rg(5,9).every(f=>nKind(18,f,'row','s18-yd')===3&&kind(18,f,'bank')&&kind(18,f,'card','s18-steps'))&&rg(0,2).every(f=>kind(18,f,'card','s18-steps'))&&rg(1,4).every(f=>kind(18,f,'card','s18-i'))&&[3,4].every(f=>kind(18,f,'card','s18-w'))],
  [`each caption under a picture is a unit on every frame that shows it; slide 2's band and slide 3's band (frames 0 to 4); the caption card of the 52/48 slides (6.0 to 6.3, 9.1 to 9.5, 14.1 to 14.3)`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rg(0,4).every(f=>kind(2,f,'card','s02-band')&&kind(3,f,'card','s03-band'))
    &&rg(0,3).every(f=>kind(6,f,'card','s06-cap'))&&rg(1,5).every(f=>kind(9,f,'card','s09-cap'))&&rg(1,3).every(f=>kind(14,f,'card','s14-cap'))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['every prompt of the routine slides is a unit (slide 4; slide 19 with its rail and each step; slides 20 to 22 with each phase card; slide 23\'s three answers with "Hands up", the driving question, its frames card, self-check and samples; slide 24 its scale and each target; slide 25 the three mission cards and the Next card), the driving question (slides 1 and 3)',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(19,f,'prompt')&&kind(19,f,'rail')&&rg(1,5).every(i=>kind(19,f,'li','s19-s'+i)))
    &&[20,21,22].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(3,8).every(f=>kind(23,f,'prompt'))&&rg(3,7).every(f=>kind(23,f,'card','s23-fr'))&&rg(0,2).every(f=>kind(23,f,'check','s23-p'+(f+1))&&kind(23,f,'handsup'))&&[6,7].every(f=>kind(23,f,'card','s23-check'))&&[7,8].every(f=>kind(23,f,'card','s23-sample'))&&kind(23,8,'card','s23-sample2')
    &&rg(0,4).every(f=>kind(24,f,'scale'))&&[0,1].every(f=>[1,2].every(i=>kind(24,f,'li','s24-t'+i)))&&rg(2,4).every(f=>[3,4].every(i=>kind(24,f,'li','s24-t'+i)))
    &&nKind(25,0,'card')===4&&kind(1,0,'prompt')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,6,'frames')],
  [`every check card with its options (the 10 checks, the three Predict now questions on slide 4 and the three answers on slide 23: ${CHECKS.length})`,new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===16
    &&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
