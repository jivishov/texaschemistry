// Lesson 7.2: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slide 6 carries
// two hosts (the pushpin s06-sim and the card s06-sim2). The frames of an animation slide with every host hidden are covers (a rule
// card, the Watch, a card, a check that stands alone, the driving question, slide 13's prediction, slide 16's you do): there the cover
// card is the unit. Each animation's sub-units are its own (sims.html units(), cropped by 7.1's rule, 6.6 brief 03: its own labels
// whole, no neighbour's text); the rows given here carry no label geometry, so that rule is checked on the same units by chem.js
// ("7.1's crop rule on every zoom sub-unit ..."), and here each sub-unit is named, placed on its frames and measured.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the frames that show each host (gen_slides.py's frames) */
const H={2:{'s02-sim':rg(0,3)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':[0,1],'s06-sim2':[3,5]},7:{'s07-sim':[0,1,3,4,7,8,10]},8:{'s08-sim':[0,1,4,6]},
  9:{'s09-sim':[0,1,4]},11:{'s11-sim':[0,1,2,4,8]},12:{'s12-sim':[0,2,6]},13:{'s13-sim':rg(1,4)},14:{'s14-sim':rg(0,2)},16:{'s16-sim':rg(0,5)}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&r.label===l));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  /* each host's own sub-units, on the frames that show them (the pin's two areas on its area stage only; the barometer's plot on slide
     13's place stages only; the gauge's bar from slide 12's bar stage and slide 16's absolute stage, never before) */
  const PARTS=[[2,rg(0,3),'s02-sim',['the pin, the thumb and the board']],[3,rg(0,4),'s03-sim',['the demonstration']],
    [6,[0,1],'s06-sim',['the pin, the thumb and the board']],[6,[1],'s06-sim',['the tiny area','the large area']],[6,[3,5],'s06-sim2',['the card with its arrows']],
    [7,[0,1,3,4,7,8,10],'s07-sim',['the box','the chips']],[8,[0,1,4,6],'s08-sim',['the can with its arrows','the two bars with their labels']],
    [9,[0,1,4],'s09-sim',['the tube with its scale and labels']],[11,[0,1,2,4,8],'s11-sim',['the manometer with its labels']],
    [12,[0,2,6],'s12-sim',['the dial with its chip']],[12,[2,6],'s12-sim',['the bar with its labels']],
    [13,rg(1,4),'s13-sim',['the tube with its scale and labels','the plot with its points']],[14,rg(0,2),'s14-sim',['the box','the chips']],
    [16,rg(0,5),'s16-sim',['the dial with its chip']],[16,rg(2,5),'s16-sim',['the bar with its labels']]];
  const nP=PARTS.reduce((a,[s,fs,id,ls])=>a+fs.length*ls.length,0);
  const COVER=[[3,5,'prompt','s03-dq'],[3,6,'prompt','s03-dq'],[6,2,'prompt','s06-pr'],[6,4,'rule','s06-wt'],[6,6,'card','s06-c1'],[6,7,'check','s06-check'],[6,8,'check','s06-check'],
    [7,2,'rule','s07-rule'],[7,5,'check','s07-check'],[7,6,'check','s07-check'],[7,9,'card','s07-c1'],[7,11,'card','s07-c2'],
    [8,2,'check','s08-check'],[8,3,'check','s08-check'],[8,5,'rule','s08-rule'],[8,7,'card','s08-c1'],
    [9,2,'check','s09-check'],[9,3,'check','s09-check'],[9,5,'rule','s09-rule'],[9,6,'card','s09-c1'],
    [11,3,'rule','s11-rule'],[11,5,'card','s11-c1'],[11,6,'check','s11-check'],[11,7,'check','s11-check'],
    [12,1,'rule','s12-rule'],[12,3,'rule','s12-wt'],[12,4,'check','s12-check'],[12,5,'check','s12-check'],
    [13,0,'prompt','s13-pr'],[13,5,'rule','s13-rule'],[13,6,'card','s13-c1'],[13,7,'check','s13-check'],[13,8,'check','s13-check'],
    [16,6,'row','s16-ydt'],[16,7,'row','s16-ydt'],[16,8,'row','s16-ydt'],[16,9,'row','s16-ydt'],[16,10,'row','s16-ydt']];
  /* the caption rows under each picture (the frame's line) and the model captions in the band (none for the pin, the card and the
     can's demonstration: B6) */
  const CAPROW={6:[[1,'s06-p0'],[3,'s06-p1'],[5,'s06-p2']],7:[[0,'s07-p0'],[0,'s07-p1'],[1,'s07-p2'],[3,'s07-p3'],[4,'s07-p4'],[7,'s07-p5'],[8,'s07-p6'],[10,'s07-p7']],
    8:[[0,'s08-p0'],[1,'s08-p1'],[4,'s08-p2'],[6,'s08-p3']],9:[[0,'s09-p0'],[0,'s09-p1'],[1,'s09-p2'],[1,'s09-p3'],[4,'s09-p4']],
    11:[[0,'s11-p0'],[1,'s11-p1'],[2,'s11-p2'],[4,'s11-p3'],[8,'s11-p4']],12:[[0,'s12-p0'],[0,'s12-p1'],[2,'s12-p2'],[6,'s12-p3']],13:[[1,'s13-p0'],[2,'s13-p1'],[3,'s13-p2'],[4,'s13-p3']]};
  const MCAP={7:[[0,1,3,4,7,8,10],'s07-row-m0'],8:[[0,1,4,6],'s08-row-m0'],9:[[0,1,4],'s09-row-m0'],11:[[0,1,2,4,8],'s11-row-m0'],12:[[0,2,6],'s12-row-m0'],
    13:[rg(1,4),'s13-row-m0'],14:[rg(0,2),'s14-cap-m0'],16:[rg(0,5),'s16-cap-m0']};
  /* every rule card, the Watch cards with them (the rule's worked line), on its frames */
  const RULES=[[6,[0],'s06-rule'],[6,[4],'s06-wt'],[7,[2],'s07-rule'],[8,[5],'s08-rule'],[9,[5],'s09-rule'],[10,[3],'s10-rule'],[10,[4],'s10-wt'],
    [11,[3],'s11-rule'],[12,[1],'s12-rule'],[12,[3],'s12-wt'],[13,[5],'s13-rule']];
  const CHECKS=[[6,7],[7,5],[8,2],[9,2],[10,5],[11,6],[12,4],[13,7]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames: ${Object.entries(H).map(([s,o])=>Object.entries(o).map(([id,v])=>id+' '+v.join('/')).join(', ')).join('; ')})`,
    nHF===48&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  [`each host's own sub-units, each a unit with fill 0.6 or more on every frame that shows it and on no other (${nP} part-frames); the pin's two areas on its area stage only, the barometer's plot on slide 13's places only, the gauge's bar from its bar stage on`,
    nP===74&&PARTS.every(([s,fs,id,ls])=>all(s,fs,ls,id))&&rec.filter(r=>r.kind==='part').length===nP&&none(6,[0],'the tiny area')&&none(9,[0,1,4],'the plot with its points')
    &&none(12,[0],'the bar with its labels')&&none(16,[0,1],'the bar with its labels')],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there (slide 16's you do: its rows)`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['the box\'s chips: slide 7\'s and slide 14\'s box, each with its chips (the molecules, the temperature, the hits) a unit of its own on every frame that shows the box',
    all(7,[0,1,3,4,7,8,10],['the box','the chips'],'s07-sim')&&all(14,rg(0,2),['the box','the chips'],'s14-sim')],
  ['the can\'s bars: slide 8\'s can with its arrows and its two bars with their labels, each a unit on every frame that shows the can (0, 1, 4, 6); slide 3\'s demonstration one unit',
    all(8,[0,1,4,6],['the can with its arrows','the two bars with their labels'],'s08-sim')&&all(3,rg(0,4),['the demonstration'],'s03-sim')],
  ['the barometer\'s plot: slide 13\'s tube and its plot with its points, each a unit on the four place frames (1 to 4); slide 9\'s tube on frames 0, 1, 4',
    all(13,rg(1,4),['the tube with its scale and labels','the plot with its points'],'s13-sim')&&all(9,[0,1,4],['the tube with its scale and labels'],'s09-sim')],
  ['the gauge\'s dial and bar: the dial with its chip on slide 12 frames 0, 2, 6 and slide 16 frames 0 to 5; the bar with its labels on slide 12 frames 2, 6 and slide 16 frames 2 to 5',
    all(12,[0,2,6],['the dial with its chip'],'s12-sim')&&all(12,[2,6],['the bar with its labels'],'s12-sim')&&all(16,rg(0,5),['the dial with its chip'],'s16-sim')&&all(16,rg(2,5),['the bar with its labels'],'s16-sim')],
  ['the pin and the card: slide 2\'s and slide 6\'s pin, thumb and board; slide 6\'s two areas on the area frame; the card with its arrows (frames 3, 5); slide 2\'s band and slide 3\'s band cards; the manometer with its labels (slide 11 frames 0, 1, 2, 4, 8)',
    all(2,rg(0,3),['the pin, the thumb and the board'],'s02-sim')&&all(6,[0,1],['the pin, the thumb and the board'],'s06-sim')&&all(6,[1],['the tiny area','the large area'],'s06-sim')
    &&all(6,[3,5],['the card with its arrows'],'s06-sim2')&&rg(0,3).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id)&&r.fill>=.6))&&rg(0,4).every(f=>kind(3,f,'card','s03-band'))
    &&all(11,[0,1,2,4,8],['the manometer with its labels'],'s11-sim')],
  ['slide 5: the targets card (frame 0); each of the six word cards a unit (1 to 3 on frame 1; 4 to 6 on frames 2 and 3); the four-entry color legend (frame 3)',
    kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===3&&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)
    &&rg(1,3).every(i=>kind(5,1,'wcard','s05-w'+i))&&rg(4,6).every(i=>[2,3].every(f=>kind(5,f,'wcard','s05-w'+i)))&&kind(5,3,'legend','s05-leg')],
  ['slide 10: each of the five rows of the units table a unit on frames 1 and 2 (the table, then the card beside it); the prediction (frame 0) and the card "Two names, one size" (frame 2)',
    [1,2].every(f=>rows(10,f,'s10-tbl')===5)&&rows(10,0,'s10-tbl')===0&&kind(10,0,'prompt','s10-pr')&&kind(10,2,'card','s10-c1')],
  ['slide 14: each of the five rows of the review table a unit (frame 0, beside the box); the line (frame 1) and the write card (frame 2) after the table steps back',
    rows(14,0,'s14-tbl')===5&&[1,2].every(f=>rows(14,f,'s14-tbl')===0)&&kind(14,1,'card','s14-th')&&kind(14,2,'card','s14-w')],
  ['slide 15, the warm-up: each row (question, then its answer) a unit (3) on every frame, the answers from frames 2, 3 and 4; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(15,f,'s15-tbl')===3)&&rg(1,4).every(f=>kind(15,f,'card'))&&!kind(15,0,'card')],
  ['slide 16: the gauge on frames 0 to 5; the steps card (frame 0), the I do card (1 to 5), the we do card (3 to 5), the ball card (5); each you-do row (task, frame and answer) a unit (3) on the you-do frames 6 to 10, the answers from frames 8, 9 and 10, with the word bank',
    rg(0,5).every(f=>anim(16,f,'s16-sim'))&&kind(16,0,'card','s16-steps')&&rg(1,5).every(f=>kind(16,f,'card','s16-i'))&&rg(3,5).every(f=>kind(16,f,'card','s16-w'))&&kind(16,5,'card','s16-c1')
    &&rg(6,10).every(f=>rows(16,f,'s16-ydt')===3&&kind(16,f,'bank'))],
  [`each caption row and model caption under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (slides ${Object.keys(MCAP).join(', ')})`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&Object.entries(MCAP).every(([s,[fs,id]])=>fs.every(f=>kind(+s,f,'caption',id)))
    &&rec.filter(r=>r.kind==='caprow').length===Object.values(CAPROW).reduce((a,v)=>a+v.length,0)],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))&&rec.filter(r=>r.kind==='rule').length===RULES.length],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s driving question (frames 5, 6) with its frames and bank (6); slide 4\'s finger scale and its three Predict now questions; slide 17\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 3), rail and phase cards (read, think, talk, write, self-check, sample); slide 21\'s three answers with "Hands up", the driving question, the rail, the frames card, the self-check and the two samples; slide 22\'s scale and three targets; slide 23\'s mission cards',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,6,'frames')&&kind(3,6,'bank')
    &&rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))
    &&rg(0,5).every(f=>kind(17,f,'prompt')&&kind(17,f,'rail')&&rg(1,5).every(i=>kind(17,f,'li','s17-s'+i)))
    &&[18,19,20].every(s=>rg(0,3).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-write')&&kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(21,f,'check','s21-p'+(f+1))&&kind(21,f,'handsup'))&&rg(3,8).every(f=>kind(21,f,'prompt')&&kind(21,f,'rail'))&&rg(3,7).every(f=>kind(21,f,'card','s21-fr'))
    &&[6,7].every(f=>kind(21,f,'card','s21-check'))&&kind(21,7,'card','s21-sample')&&kind(21,8,'card','s21-sample2')
    &&rg(0,3).every(f=>kind(22,f,'scale')&&rg(1,3).every(i=>kind(22,f,'li','s22-t'+i)))&&cnt(23,0,r=>r.kind==='card'&&r.id==='mission card'&&r.fill>=.6)===3],
  ['every check card with its options (the 8 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 21)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===14
    &&['s04-q1','s04-q2','s04-q3','s21-p1','s21-p2','s21-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))
    &&CHECKS.every(([s,f])=>[f,f+1].every(g=>kind(s,g,'check','s'+String(s).padStart(2,'0')+'-check')))]];};
