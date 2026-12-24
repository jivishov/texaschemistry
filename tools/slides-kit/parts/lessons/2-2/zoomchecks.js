// Lesson 2.2: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 2.1's form. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// Every slide carries at most one host. The frames of an animation slide with its host hidden are covers (a card, a prediction, a rule
// card, a check that stands alone, the particle table): there the cover card is the unit. Slide 10's check (frames 6 and 7) stands in
// the band under the notation and slide 12's (frames 4 and 5) beside the meter, so those frames are host-frames with the check a unit.
// The units of plan section 4 are the animations' sub-units, by their labels (iodinePair: each side, the object and its atom; atomScale:
// the atom, the nucleus on c12 and sum, the bars, each callout; chadwick: the nucleus, the apparatus row, the field parts, the zoom
// panel; buildAtom: the atom, the readouts; isoSymbol: each nucleus, each symbol with its labels; ionMeter: the dial, each row, the chips).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(1,3)},3:{'s03-sim':[0,1]},6:{'s06-sim':[0,1,2,3,4,5,8,9]},7:{'s07-sim':[0,1,2,6]},8:{'s08-sim':[0,1,2,7]},9:{'s09-sim':rg(0,8).concat([11])},
  10:{'s10-sim':[3,5,6,7]},11:{'s11-sim':[0,1]},12:{'s12-sim':[0,1,2,4,5,6,7]},13:{'s13-sim':[0,1]},15:{'s15-sim':rg(0,8).concat([11,12])}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&(r.label===l||(l.endsWith('*')&&(r.label||'').startsWith(l.slice(0,-1))))&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&(r.label||'').startsWith(l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nK=(s,f,k,pred)=>cnt(s,f,r=>r.kind===k&&r.fill>=.6&&(!pred||pred(r)));
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[2,0,'prompt','s02-c0'],[2,4,'prompt','s02-th'],[2,5,'prompt','s02-c1'],[6,6,'check','s06-check'],[6,7,'check','s06-check'],[6,10,'rule','s06-rule'],[6,11,'row','s06-tbl'],
    [7,3,'card','s07-c1'],[7,4,'check','s07-check'],[7,5,'check','s07-check'],[7,7,'rule','s07-rule'],[8,3,'rule','s08-r1'],[8,4,'rule','s08-r2'],[8,5,'check','s08-check'],[8,6,'check','s08-check'],
    [9,9,'check','s09-check'],[9,10,'check','s09-check'],[10,0,'card','s10-c1'],[10,1,'card','s10-c2'],[10,2,'prompt','s10-pr'],[10,4,'rule','s10-rule'],[10,8,'card','s10-c3'],
    [11,2,'card','s11-c1'],[11,3,'check','s11-check'],[11,4,'check','s11-check'],[11,5,'card','s11-c2'],[11,6,'card','s11-c3'],[12,3,'rule','s12-r1'],[12,8,'rule','s12-r2'],
    [15,9,'check','s15-check'],[15,10,'check','s15-check']];
  /* the caption row under each picture (one per frame) */
  const CAPROW={6:[[0,'s06-p0'],[1,'s06-p1'],[2,'s06-p2'],[3,'s06-p3'],[4,'s06-p4'],[5,'s06-p5'],[8,'s06-p5'],[9,'s06-p6']],7:rg(0,2).map(f=>[f,'s07-p'+f]),8:[[0,'s08-p0'],[1,'s08-p1'],[2,'s08-p2'],[7,'s08-p3']],
    10:[[3,'s10-p0'],[5,'s10-p1']],11:[[0,'s11-p0'],[1,'s11-p1']],12:[[0,'s12-p0'],[1,'s12-p1'],[2,'s12-p2'],[6,'s12-p3'],[7,'s12-p4']]};
  const nCap=Object.values(CAPROW).reduce((a,v)=>a+v.length,0);
  const RULES=[[6,10,'s06-rule'],[7,7,'s07-rule'],[8,3,'s08-r1'],[8,4,'s08-r2'],[10,4,'s10-rule'],[12,3,'s12-r1'],[12,8,'s12-r2']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s20-p1','s20-p2','s20-p3'];
  const SIDES=['iodized table salt','the iodine in the salt','treatment capsule','the iodine in the capsule'];
  const S4=[
    ['iodinePair: each side, the object and its atom (slide 2 frames 1 to 3, slide 11 frames 0 and 1), the caption on inside only (slide 11 frame 1)',
      all(2,rg(1,3),SIDES)&&all(11,[0,1],SIDES)&&part(11,1,'the caption')&&none(2,rg(1,3),'the caption')&&none(11,[0],'the caption')],
    ['atomScale: Rutherford\'s model with its labels and caption (slide 3 frames 0 and 1); the atom and its label on every frame of slide 7 that shows it, the nucleus on c12 (frames 0 and 1) only, the bars on mass (frame 6) only; the atom, the nucleus and each of the three callouts on sum (slide 13 frames 0 and 1)',
      all(3,[0,1],["Rutherford's model",'the labels','the caption'])&&all(7,[0,1,2,6],['the carbon-12 atom','the label'])&&all(7,[0,1],['the nucleus'])&&none(7,[2,6],'the nucleus')
      &&all(7,[6],['the share of the mass','the share of the space'])&&none(7,[0,1,2],'the share')&&all(13,[0,1],['the carbon-12 atom','the nucleus','the callout: protons (+1)','the callout: neutrons (0)','the callout: electrons (−1)'])],
    ['chadwick: the helium nucleus with its chips and caption (slide 6 frames 0 and 1); the apparatus row from setup (frames 2 to 5 and 8); the plates and the magnet on fields (frames 5 and 8) only; the radiation and the wax with the zoom panel on knock (frame 9)',
      all(6,[0,1],['the helium nucleus','the chips','the caption'])&&all(6,[2,3,4,5,8],['the apparatus'])&&all(6,[5,8],['the plates and the magnet'])&&none(6,[0,1,2,3,4,9],'the plates')
      &&all(6,[9],['the radiation and the wax','the zoom panel'])&&none(6,[0,1,2,3,4,5,8],'the zoom panel')&&none(6,[2,3,4,5,8,9],'the helium')],
    ['buildAtom: the atom, the readouts and the caption on every frame that shows it (slide 8 frames 0 to 2 and 7; slide 9 frames 0 to 8 and 11)',
      all(8,[0,1,2,7],['the atom','the readouts','the caption'])&&all(9,rg(0,8).concat([11]),['the atom','the readouts','the caption'])],
    ['isoSymbol: each nucleus with the caption on pair (slide 10 frame 3); each symbol with its labels on notation (frames 5 to 7, with the check in the band on 6 and 7)',
      all(10,[3],['the carbon-12 nucleus','the carbon-14 nucleus','the caption'])&&all(10,[5,6,7],['the symbol carbon-12 and its labels','the symbol carbon-13','the symbol carbon-14'])&&none(10,[5,6,7],'the carbon-1')&&none(10,[3],'the symbol')],
    ['ionMeter: the dial and each row (the protons, the electrons) on every frame that shows it (slide 12 frames 0 to 2 and 4 to 7, slide 15 frames 0 to 8, 11 and 12); the chips on every stage that draws one (all but cl-q, slide 12 frame 4, where the check stands beside the meter)',
      all(12,[0,1,2,4,5,6,7],['the dial','the protons','the electrons'])&&all(15,rg(0,8).concat([11,12]),['the dial','the protons','the electrons'])&&all(12,[0,1,2,5,6,7],['the chips'])&&none(12,[4],'the chips')&&all(15,rg(0,8).concat([11,12]),['the chips'])]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===57&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets cards (2.2.1 and 2.2.2 on frame 0, 2.2.3 to 2.2.5 on frame 1), each word card a unit (3 on frame 2: w1 to w3; 2 on frames 3 and 4: w4 and w5) and the color legend (frame 4)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&!has(5,0,r=>r.id==='s05-ican2')&&!has(5,1,r=>r.id==='s05-ican')&&nK(5,2,'wcard')===3&&[3,4].every(f=>nK(5,f,'wcard')===2)&&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,4,'legend','s05-leg')&&!has(5,3,r=>r.kind==='legend')],
  ['slide 6: the particle table\'s rows each a unit (3, frame 11)',nK(6,11,'row',r=>r.id==='s06-tbl')===3],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['slide 13: the thread card a unit on both frames, beside the atom and its three callouts',[0,1].every(f=>kind(13,f,'card','s13-th'))],
  ['slide 14: each warm-up row (question and answer) a unit (3) on frames 0 to 4, the notebook card with its frames and bank from frame 1, not on frame 0',
    rg(0,4).every(f=>nK(14,f,'row',r=>r.id==='s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))&&!kind(14,0,'card')],
  ['slides 9 and 15: the example column\'s rows each a unit: the steps and the I do from frame 0, the we do from frame 4, the you do from frame 8 and again on its result frame (slide 9 frame 11, slide 15 frames 11 and 12), slide 15\'s electrolytes card on frame 12',
    [9,15].every(s=>{const p='s'+String(s).padStart(2,'0');return rg(0,8).concat([11]).every(f=>kind(s,f,'card',p+'-h')&&kind(s,f,'card',p+'-i'))&&rg(4,8).concat([11]).every(f=>kind(s,f,'card',p+'-w'))&&!rg(0,3).some(f=>has(s,f,r=>r.id===p+'-w'))
      &&[8,11].every(f=>kind(s,f,'card',p+'-y'))&&!rg(0,7).some(f=>has(s,f,r=>r.id===p+'-y'))})&&kind(15,12,'card','s15-y')&&kind(15,12,'card','s15-c1')&&!rg(0,11).some(f=>has(15,f,r=>r.id==='s15-c1'))],
  [`each caption row under a picture is a unit on every frame that shows it (${nCap}: ${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the bands of slides 2 and 3`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rec.filter(r=>r.kind==='caprow').length===nCap&&rg(1,3).every(f=>kind(2,f,'card','s02-row'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))],
  [`the units of plan section 4: ${S4.map(x=>x[0]).join('; ')}`,S4.every(x=>x[1])],
  ['every prompt of the routine slides is a unit: slide 4\'s prompt and each question, slide 16\'s prompt, rail and five steps, each checkpoint\'s prompt and phase cards (read, think, talk, write, self-check, sample), slide 20\'s three answers with "Hands up", the driving question with the frames card, the self-check and the samples, slide 21\'s scale and the targets of each frame (2, then 3), slide 22\'s mission cards and the next lesson, the cover\'s driving question and R800 strip, slide 3\'s driving question with the frames and the bank',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(16,f,'prompt')&&kind(16,f,'rail')&&rg(1,5).every(i=>kind(16,f,'li','s16-s'+i)))
    &&[17,18,19].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(20,f,'check','s20-p'+(f+1))&&kind(20,f,'handsup'))&&rg(3,8).every(f=>kind(20,f,'prompt'))&&rg(3,7).every(f=>kind(20,f,'card','s20-fr'))&&[6,7].every(f=>kind(20,f,'card','s20-check'))&&kind(20,7,'card','s20-sample')&&kind(20,8,'card','s20-sample2')
    &&[0,1].every(f=>kind(21,f,'scale'))&&nK(21,0,'li')===2&&nK(21,1,'li')===3&&nK(22,0,'card')>=4&&kind(1,0,'prompt')&&kind(1,0,'r800')&&[2,3].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,3,'frames')&&kind(3,3,'bank')],
  [`every check card with its options (the 8 checks, the three Predict now questions on slide 4 and the three answers on slide 20: ${CHECKS.length})`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
