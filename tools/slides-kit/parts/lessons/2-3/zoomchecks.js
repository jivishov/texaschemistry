// Lesson 2.3: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 2.2's form. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// Slide 7 carries two hosts (the spectrometer on frames 0 to 3, the spectrum on 4 to 6), every other slide at most one. The frames of an
// animation slide with its host hidden are covers (the think card, the launch's question, the isotope table, a check that stands alone,
// a rule card, a card): there the cover card is the unit. The checks beside a picture (slides 7, 8, 9 and 10, in the side column) stand
// with the host: those frames are host-frames with the check a unit.
// The units of plan section 4, by their labels (baskets: the hoop, each tally row, the number line; tile: the tile, each disc with its
// chips; amu: the atom, the bar, each particle; massSpec: the whole instrument, each of the four parts, the detector with its counts;
// spectrum: the chart, each bar with its labels, the average pointer; isoJar: the jar, the key, the lines; massLine: the line, each dot
// with its labels, each marker, each callout).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,3)},3:{'s03-sim':[0,1]},6:{'s06-sim':[0,1]},7:{'s07-sim':rg(0,3),'s07-sim2':rg(4,6)},8:{'s08-sim':rg(0,3)},9:{'s09-sim':rg(0,9)},10:{'s10-sim':rg(0,4)},12:{'s12-sim':[0,1]}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&(r.label||'').startsWith(l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nK=(s,f,k,pred)=>cnt(s,f,r=>r.kind===k&&r.fill>=.6&&(!pred||pred(r)));
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[2,4,'prompt','s02-th'],[3,2,'prompt','s03-dq'],[6,2,'row','s06-tbl'],[6,3,'check','s06-check'],[6,4,'check','s06-check'],[6,5,'rule','s06-rule'],[7,7,'rule','s07-rule'],
    [8,4,'rule','s08-rule'],[8,5,'check','s08r-check'],[8,6,'check','s08r-check'],[10,5,'rule','s10-rule'],[10,6,'card','s10-c1'],[11,0,'card','s11-c1'],[11,1,'check','s11-check'],[11,2,'check','s11-check'],[11,3,'rule','s11-rule']];
  /* the checks beside a picture: the host and the check both units */
  const SIDE=[[7,[5,6],'s07-sim2','s07-check'],[8,[1,2],'s08-sim','s08-check'],[9,[8,9],'s09-sim','s09-check'],[10,[1,2],'s10-sim','s10-check'],[10,[3,4],'s10-sim','s10c-check']];
  /* the caption row under each picture (one per frame) */
  const CAPROW={6:[[0,'s06-p0'],[1,'s06-p1']],7:rg(0,4).map(f=>[f,'s07-p'+f]),8:[[0,'s08-p0'],[3,'s08-p1']],10:[[0,'s10-p0']]};
  const nCap=Object.values(CAPROW).reduce((a,v)=>a+v.length,0);
  const RULES=[[6,5,'s06-rule'],[7,7,'s07-rule'],[8,4,'s08-rule'],[10,5,'s10-rule'],[11,3,'s11-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s08r-check','s09-check','s10-check','s10c-check','s11-check','s17-p1','s17-p2','s17-p3'];
  const S4=[
    ['baskets: the hoop on every frame (slide 2 frames 0 to 3); the two chips on start (frame 0); each tally row from tally (frames 1 to 3); the average and the number line on avg (frame 3) only',
      all(2,rg(0,3),['the hoop'])&&all(2,[0],['the 2-point basket','the 3-point basket'])&&all(2,rg(1,3),['the 2-point baskets','the 3-point baskets'])&&all(2,[3],['the average','the number line'])&&none(2,rg(0,2),'the number line')&&none(2,[0],'the 2-point baskets')],
    ['tile: the tile on both frames (slide 3 frames 0 and 1); each disc with its chips and the caption on parts (frame 1) only',
      all(3,[0,1],['the tile'])&&all(3,[1],['chlorine-35','chlorine-37','the caption'])&&none(3,[0],'chlorine')&&none(3,[0],'the caption')],
    ['amu: the atom, its nucleus, the bar and the label with the caption on both frames (slide 6 frames 0 and 1); each particle on parts (frame 1) only',
      all(6,[0,1],['the carbon-12 atom','the nucleus','the 12 u bar','the label and the caption'])&&all(6,[1],['the proton','the neutron','the electron'])&&none(6,[0],'the proton')],
    ['massSpec: the whole instrument, each of the four parts and the caption on every frame (slide 7 frames 0 to 3); the detector with its counts on count (frame 3) only',
      all(7,rg(0,3),['the whole instrument','1 ionize','2 accelerate','3 bend','the caption'])&&all(7,rg(0,2),['4 detect'])&&all(7,[3],['4 detect, with the counts'])&&none(7,rg(0,2),'4 detect, with')],
    ['spectrum: the chart and each bar with its labels on every frame (slide 7 frames 4 to 6: chlorine then copper; slide 9 frames 0 to 9: chlorine, magnesium, boron); the average pointer on the -avg stages only (slide 9 frames 3, 7 and 9)',
      all(7,[4],['the chart','chlorine-35','chlorine-37'])&&all(7,[5,6],['the chart','copper-63','copper-65'])&&all(9,rg(0,3),['the chart','chlorine-35','chlorine-37'])&&all(9,rg(4,7),['the chart','magnesium-24','magnesium-25','magnesium-26'])
      &&all(9,[8,9],['the chart','boron-10','boron-11'])&&all(9,[3,7,9],['the average'])&&none(9,[0,1,2,4,5,6,8],'the average')&&none(7,rg(4,6),'the average')],
    ['isoJar: the jar, the key and the caption on every frame (slide 8 frames 0 to 3); the lines on avg (frame 3) only',
      all(8,rg(0,3),['the jar','the key','the caption'])&&all(8,[3],['the lines'])&&none(8,[0,1,2],'the lines')],
    ['massLine: the line and each dot with its labels on every frame (slide 10 frames 0 to 4, slide 12 frames 0 and 1); each marker (the plain mean, the average atomic mass) on every frame but cu-q (slide 10 frame 3), where "average = ?" stands; each callout on sum (slide 12 frames 0 and 1)',
      all(10,rg(0,2),['the mass line','chlorine-35','chlorine-37','the plain mean','the average atomic mass'])&&all(10,[3,4],['the mass line','copper-63','copper-65'])&&all(10,[4],['the plain mean','the average atomic mass'])&&all(10,[3],['the question'])&&none(10,[3],'the plain mean')&&none(10,[3],'the average')
      &&all(12,[0,1],['the mass line','chlorine-35','chlorine-37','the plain mean','the average atomic mass','the callout: isotopic masses','the callout: each mass × its fraction, then add','the callout: 35.45 u'])&&none(10,rg(0,4),'the callout')]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${Object.values(H).reduce((a,o)=>a+Object.keys(o).length,0)} hosts, ${nHF} host-frames)`,
    nHF===36&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`each check beside its picture: the host and the check both units (${SIDE.map(([s,fs,,id])=>id+' '+s+'.'+fs.join('/')).join(', ')})`,SIDE.every(([s,fs,h,id])=>fs.every(f=>anim(s,f,h)&&kind(s,f,'check',id)))],
  ['slide 5: the targets cards (2.3.1 and 2.3.2 on frame 0, 2.3.3 on frame 1), each word card a unit (2 on frame 2: w1 and w2; 2 on frames 3 and 4: w3 and w4) and the color legend (frame 4)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&!has(5,0,r=>r.id==='s05-ican2')&&!has(5,1,r=>r.id==='s05-ican')&&nK(5,2,'wcard')===2&&[3,4].every(f=>nK(5,f,'wcard')===2)
    &&[1,2].every(i=>kind(5,2,'wcard','s05-w'+i))&&[3,4].every(f=>[3,4].every(i=>kind(5,f,'wcard','s05-w'+i)))&&kind(5,4,'legend','s05-leg')&&!rg(0,3).some(f=>has(5,f,r=>r.kind==='legend'))],
  ['slide 6: the isotope table\'s rows each a unit (3: carbon-12, chlorine-35, chlorine-37; frame 2)',nK(6,2,'row',r=>r.id==='s06-tbl')===3],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))&&rec.filter(r=>r.kind==='rule').length===RULES.length],
  ['slide 12: the thread card a unit on both frames, beside the mass line and its three callouts',[0,1].every(f=>kind(12,f,'card','s12-th'))],
  ['slide 9: the example column\'s rows each a unit: the steps and the I do on frames 0 to 7, the we do on frames 4 to 8, the you do (the boron check) on frames 8 and 9; the steps and the I do step back on frame 8, the we do on frame 9',
    rg(0,7).every(f=>kind(9,f,'card','s09-h')&&kind(9,f,'card','s09-i'))&&rg(4,8).every(f=>kind(9,f,'card','s09-w'))&&!rg(0,3).some(f=>has(9,f,r=>r.id==='s09-w'))
    &&[8,9].every(f=>kind(9,f,'check','s09-check')&&!has(9,f,r=>r.id==='s09-h'||r.id==='s09-i'))&&!has(9,9,r=>r.id==='s09-w')&&!rg(0,7).some(f=>has(9,f,r=>r.id==='s09-check'))],
  [`each caption row under a picture is a unit on every frame that shows it (${nCap}: ${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the bands of slides 2 and 3`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rec.filter(r=>r.kind==='caprow').length===nCap&&rg(0,3).every(f=>kind(2,f,'card','s02-row'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))],
  [`the units of plan section 4: ${S4.map(x=>x[0]).join('; ')}`,S4.every(x=>x[1])],
  ['every prompt of the routine slides is a unit: slide 4\'s prompt and each question, slide 13\'s prompt, rail and five steps, each checkpoint\'s prompt and phase cards (read, think, talk, write, self-check, sample), slide 17\'s three answers with "Hands up", the driving question with the rail, the frames card, the self-check and the samples, slide 18\'s scale and the targets of each frame (2, then 1), slide 19\'s mission cards and the next lesson, the cover\'s driving question and R800 strip, slide 3\'s driving question with the frames and the bank',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(13,f,'prompt')&&kind(13,f,'rail')&&rg(1,5).every(i=>kind(13,f,'li','s13-s'+i)))
    &&[14,15,16].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check')&&kind(s,f,'card','s'+s+'-write'))&&kind(s,5,'card','s'+s+'-sample')&&rg(0,5).every(f=>kind(s,f,'rail')))
    &&rg(0,2).every(f=>kind(17,f,'check','s17-p'+(f+1))&&kind(17,f,'handsup'))&&rg(3,6).every(f=>kind(17,f,'prompt')&&kind(17,f,'rail'))&&rg(3,5).every(f=>kind(17,f,'card','s17-fr'))&&[4,5].every(f=>kind(17,f,'card','s17-check'))&&kind(17,5,'card','s17-sample')&&kind(17,6,'card','s17-sample2')
    &&[0,1].every(f=>kind(18,f,'scale'))&&nK(18,0,'li')===2&&nK(18,1,'li')===1&&kind(18,0,'li','s18-t1')&&kind(18,0,'li','s18-t2')&&kind(18,1,'li','s18-t3')&&nK(19,0,'card')===4&&kind(1,0,'prompt')&&kind(1,0,'r800')&&kind(3,2,'prompt','s03-dq')&&kind(3,2,'frames')&&kind(3,2,'bank')],
  [`every check card with its options (the 8 checks, the three Predict now questions on slide 4 and the three answers on slide 17: ${CHECKS.length})`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
