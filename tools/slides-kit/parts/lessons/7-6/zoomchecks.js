// Lesson 7.6: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 7.1's and 7.4's pattern. rec: one row per zoomed state {s, f, i, n, kind,
// label, id, mode, fill and the rest}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1,
// frames from 0). The frames of an animation slide with every host hidden are covers (a rule card, a check alone, a Watch, Finish-it or
// history card, the driving question, the you-do card, the vapor-pressure rows): there the cover is the unit. Each animation's sub-units
// are its own (sims.html units(), cropped by 6.6's rule as 7.1's: its own labels whole, no neighbour's text; chem.js checks every crop
// against every label on every frame). Tables zoom row by row (the runtime makes each tbody row of a .tbl a unit; slide 15's card is
// data-zoom="none" so its four rows and its source line zoom one by one). The tube's model caption is its badge alone ("Simulation
// only.") and the exit ticket's rail has three short words: both stay out of the cycle on slides 16, 17 and 22 (gen_slides.py says why).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* every frame that shows each host */
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,5)},6:{'s06-sim':[0,1,5,6,7]},7:{'s07-sim':[0,1,2,4]},8:{'s08-sim':[4]},9:{'s09-sim':[0,1,3,4]},
  10:{'s10-sim':[0,1,2,5]},12:{'s12-sim':rg(0,5)},14:{'s14-sim':[0,1,4,8]},15:{'s15-sim':[1,2,4]},16:{'s16-sim':[0,1,2,4,5]},17:{'s17-sim':rg(0,9).concat([11])}};
/* each host's own sub-units, frame by frame (sims.html units()): what the frame draws, no more */
const TH='the trough with the tube and its marks',WT="the water's temperature",BOX=n=>`box ${n} with its title, bar and line`,
  AIRB=['The coast (sea level)','Guadalupe Peak, 2,667\u00a0m','Reef cap, 18\u00a0m down'].map(t=>`the bar of ${t} with its labels`); /* the air's place names keep their no-break spaces */
const P={
  2:f=>['the garage door','the first friend with the bucket of tennis balls','the second friend with the bucket of rubber balls'],
  3:f=>['the flask with its chip',TH].concat(f>=4?['the readout']:[]).concat([WT,'the barometer']),
  6:f=>f<2?['the box','the legend']:['the box','the bars with their labels'],
  7:f=>[BOX(1),BOX(2),BOX(3)],8:f=>[BOX(1),BOX(2),BOX(3)],
  9:f=>f<2?['the flask with its chips']:f===3?['the flask with its chips','the strip']:['the flask with its chips','the strip','the bar'],
  10:f=>f<2?['the balance with its jars and chips']:f===2?['the balance with its jars and chips','the tallies with their chips']:['the balance with its jars and chips','the balloon with its chip'],
  12:f=>['the box'],
  14:f=>f<2?[AIRB[0],'the axis']:f===4?[AIRB[0],AIRB[1],'the axis']:[...AIRB,'the axis'],
  15:f=>['the gas space with its discs','the surface with its arrows and labels',WT],
  16:f=>f<2?[TH,WT]:f===5?[TH,'the readout',WT,'the bar with its labels']:[TH,'the readout',WT],
  17:f=>[TH,'the readout',WT]};
module.exports=(rec,{has,cnt})=>{
  const ok=r=>r.fill>=.6;
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&ok(r)),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&ok(r));
  const part=(s,f,id,l)=>has(s,f,r=>r.kind==='part'&&r.id===id&&r.label===l&&ok(r)),nPart=(s,f)=>cnt(s,f,r=>r.kind==='part');
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&ok(r)),nRows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const shows=(s,f)=>Object.values(H[s]||{}).some(v=>v.includes(f));
  /* the covers: frames of an animation slide with every host hidden, and the unit that stands for the frame */
  const COVER=[[3,6,'prompt','s03-dq'],[3,7,'prompt','s03-dq'],[6,2,'rule','s06-rule'],[6,3,'check','s06-check'],[6,4,'check','s06-check'],[7,3,'rule','s07-rule'],
    [7,5,'check','s07-check'],[7,6,'check','s07-check'],[7,7,'card','s07-c1'],[8,0,'rule','s08-rule'],[8,1,'card','s08-w'],[8,2,'card','s08-w'],[8,3,'card','s08-w'],
    [8,5,'card','s08-f'],[8,6,'card','s08-f'],[8,7,'check','s08-check'],[8,8,'check','s08-check'],[9,2,'rule','s09-rule'],[9,5,'card','s09-c1'],[9,6,'check','s09-check'],
    [9,7,'check','s09-check'],[10,3,'rule','s10-rule'],[10,4,'card','s10-o'],[10,6,'check','s10-check'],[10,7,'check','s10-check'],[12,6,'card','s12-th'],[12,7,'card','s12-w'],
    [14,2,'rule','s14-rule'],[14,3,'card','s14-f'],[14,5,'check','s14-check'],[14,6,'check','s14-check'],[14,7,'card','s14-c1'],[15,0,'card','s15-c0'],[15,3,'rule','s15-rule'],
    [15,5,'row','s15-vpt'],[15,6,'check','s15-check'],[15,7,'check','s15-check'],[16,3,'rule','s16-rule'],[16,6,'check','s16-check'],[16,7,'check','s16-check'],[17,10,'card','s17-yf']];
  /* the frame's caption line under each wide picture, and the model captions */
  const CAPROW=[[6,[[0,'s06-p0'],[1,'s06-p1'],[5,'s06-p2'],[6,'s06-p3'],[7,'s06-p4']]],[7,[[0,'s07-p0'],[1,'s07-p1'],[2,'s07-p2'],[4,'s07-p3']]],[8,[[4,'s08-p0']]],
    [10,[[2,'s10-p0'],[5,'s10-p1']]],[14,[[0,'s14-p0'],[1,'s14-p1'],[4,'s14-p2'],[8,'s14-p3']]],[15,[[1,'s15-p0'],[2,'s15-p1'],[4,'s15-p2']]]];
  const MCAP=[[6,[0,1,5,6,7],'s06-row-m0'],[7,[0,1,2,4],'s07-row-m0'],[8,[4],'s08-row-m0'],[9,[0,1],'s09-row0-m0'],[9,[3,4],'s09-row-m0'],[10,[0,1],'s10-row0-m0'],
    [10,[2,5],'s10-row-m0'],[12,rg(0,5),'s12-cap-m0'],[14,[0,1,4,8],'s14-row-m0'],[15,[1,2,4],'s15-row-m0']];
  const SIDE=[[9,[0],'s09-k0'],[9,[1],'s09-k1'],[9,[3,4],'s09-wc'],[10,[0],'s10-k0'],[10,[1],'s10-k1'],[16,[0],'s16-k0'],[16,[1],'s16-k1'],[16,[2],'s16-k2'],[16,[4],'s16-w'],[16,[5],'s16-k3']];
  const RULES=[[6,2,'s06-rule'],[7,3,'s07-rule'],[8,0,'s08-rule'],[9,2,'s09-rule'],[10,3,'s10-rule'],[14,2,'s14-rule'],[15,3,'s15-rule'],[16,3,'s16-rule']];
  const CARDS=[[7,[7],'s07-c1'],[8,[1,2,3],'s08-w'],[8,[5,6],'s08-f'],[9,[5],'s09-c1'],[10,[4],'s10-o'],[11,[0,1,5,6],'s11-c0'],[11,[2],'s11-w'],[11,[7],'s11-c1'],
    [12,[6,7],'s12-th'],[12,[7],'s12-w'],[14,[3],'s14-f'],[14,[7],'s14-c1'],[15,[0],'s15-c0']];
  const CHK={6:3,7:5,8:7,9:6,10:6,11:3,14:5,15:6,16:6};
  const RT=[19,20,21];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it, and on no other (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===58&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['each animation\'s own sub-units on every frame that shows it, as the frame draws them (the tube\'s readout once the volume is read, slide 6\'s legend then its bars, slide 9\'s strip and bar, slide 10\'s tallies then balloon, slide 14\'s bars one place at a time with the axis), fill 0.6 or more; every unit and sub-unit fills 0.6 or more',
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>{const want=P[s](f);return want.every(l=>part(+s,f,id,l))&&nPart(+s,f)===want.length})))
    &&rec.filter(r=>r.kind==='part').every(r=>shows(r.s,r.f))&&rec.every(ok)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.length===41&&COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card (frame 0); each of the five word cards a unit (3, then 2, kept on frame 3) and the color legend (frame 3)',
    kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&ok(r))===3&&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&ok(r))===2)
    &&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&ok(r)))&&kind(5,3,'legend','s05-leg')&&!has(5,2,r=>r.kind==='legend')],
  ['slide 11: each row of the dry-air table a unit from its press (1 and 2 rows on frames 1 and 2; 3 and 4 on frames 5 and 6 after the check; 4 with the real-air card on frame 7), not before; the check alone (frames 3 and 4); the dry-air card (0, 1, 5, 6)',
    [[0,0],[1,1],[2,2],[5,3],[6,4],[7,4]].every(([f,n])=>rows(11,f,'s11-tbl')===n&&nRows(11,f,'s11-tbl')===n)&&[3,4].every(f=>!nRows(11,f,'s11-tbl')&&kind(11,f,'check','s11-check'))],
  ['slide 15: each of the four vapor-pressure rows a unit, and the source line under them (frame 5, the cover); no row on the other frames',
    rows(15,5,'s15-vpt')===4&&nRows(15,5,'s15-vpt')===4&&kind(15,5,'caption','lbl vpl')&&[0,1,2,3,4,6,7].every(f=>!nRows(15,f,'s15-vpt'))],
  ['slide 12: the box (frames 0 to 5); each row of the review table a unit from its press (row k from frame k + 1), not before; the four rows with the thread (6) and with the write (7)',
    rg(0,5).every(f=>anim(12,f,'s12-sim'))&&[0,1].every(f=>!nRows(12,f,'s12-tbl'))&&rg(2,5).every(f=>rows(12,f,'s12-tbl')===f-1&&nRows(12,f,'s12-tbl')===f-1)
    &&[6,7].every(f=>rows(12,f,'s12-tbl')===4)&&kind(12,6,'card','s12-th')&&kind(12,7,'card','s12-w')],
  ['slide 13: the warm-up\'s three rows (question, then its answer) a unit on every frame (0 to 4), the answers from frames 2, 3 and 4; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(13,f,'s13-tbl')===3&&nRows(13,f,'s13-tbl')===3)&&!has(13,0,r=>r.kind==='card')&&rg(1,4).every(f=>kind(13,f,'card'))],
  ['slide 17: the steps card (frame 0), the I do (1 to 4), the we do (5 to 8), the you do\'s question (9 to 11), its work card with the frames and the units bank (10, no picture) and the answers (11), each phase a unit beside the tube',
    kind(17,0,'card','s17-steps')&&rg(1,4).every(f=>kind(17,f,'card','s17-i'))&&rg(5,8).every(f=>kind(17,f,'card','s17-w'))&&rg(9,11).every(f=>kind(17,f,'card','card'))
    &&kind(17,10,'card','s17-yf')&&kind(17,11,'card','s17-ya')&&!has(17,10,r=>r.kind==='animation'||r.kind==='part')
    &&rg(0,9).every(f=>!has(17,f,r=>r.id==='s17-ya'||r.id==='s17-yf'))],
  [`each caption line under a wide picture is a unit on its frame (${CAPROW.map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (${MCAP.map(m=>m[2]+' '+m[1].join('/')).join(', ')}); the bands of slides 2 and 3; the tube's badge alone on slides 16 and 17 is not a unit`,
    CAPROW.every(([s,v])=>v.every(([f,id])=>kind(s,f,'caprow',id)))&&MCAP.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)))
    &&rg(0,4).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id)&&ok(r)))&&rg(0,5).every(f=>kind(3,f,'card','s03-band'))
    &&!rec.some(r=>(r.s===16||r.s===17)&&r.kind==='caption')],
  [`every side card beside a picture is a unit on its frame (${SIDE.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,SIDE.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')}), and there are no other rule units`,
    RULES.every(([s,f,id])=>kind(s,f,'rule',id))&&rec.filter(r=>r.kind==='rule').length===RULES.length],
  [`every other card in place of or beside a picture is a unit on its frames (${CARDS.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,CARDS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s driving question and its frames and bank; slide 4\'s finger scale and its three questions; slide 18\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards (read, think, talk, write, the self-check, the sample); slide 22\'s three answers with "Hands up", the driving question with the starters card and its bank (3, 4) and the sample\'s two parts; slide 23\'s scale and three targets; slide 24\'s mission cards',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[6,7].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,7,'frames')&&kind(3,7,'bank')
    &&rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(18,f,'prompt')&&kind(18,f,'rail')&&rg(1,5).every(i=>kind(18,f,'li','s18-s'+i)))
    &&RT.every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&!has(s,5,r=>r.kind==='prompt')&&rg(0,5).every(f=>kind(s,f,'rail'))
      &&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-write')&&kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(22,f,'check','s22-p'+(f+1))&&kind(22,f,'handsup'))&&[3,4].every(f=>kind(22,f,'prompt','s22-dq')&&kind(22,f,'card','s22-fr'))
    &&kind(22,5,'card','s22-s1')&&kind(22,6,'card','s22-s2')&&![5,6].some(f=>has(22,f,r=>r.kind==='prompt'||r.id==='s22-fr'))&&!rec.some(r=>r.s===22&&r.kind==='rail')
    &&rg(0,3).every(f=>kind(23,f,'scale')&&cnt(23,f,r=>r.kind==='li'&&ok(r))===3)&&cnt(24,0,r=>r.kind==='card'&&ok(r))>=4],
  ['every check card with its options (the 9 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 22)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===15
    &&['s04-q1','s04-q2','s04-q3','s22-p1','s22-p2','s22-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&ok(r)))
    &&Object.entries(CHK).every(([s,f])=>[f,f+1].every(g=>kind(+s,g,'check','s'+String(s).padStart(2,'0')+'-check')))&&rec.filter(r=>r.kind==='check').length===24]];};
