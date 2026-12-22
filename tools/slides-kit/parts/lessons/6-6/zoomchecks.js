// Lesson 6.6: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slides 9, 10, 15
// and 16 carry two hosts each (slide 9: the 3D scene s09-sim and the Avogadro boxes s09-box; slide 10: the molecule row s10-sim and the
// molar-volume boxes s10-box; slides 15 and 16: the yield lab s15-sim/s16-sim and the theoretical-yield map s15-map/s16-map). The frames of
// an animation slide with every host hidden are covers (a card, a prompt, a rule card, the talk, a check that stands alone, a we do, slide
// 18's box, slide 19's you-do table): there the cover card is the unit. Slides 11 and 12 show their answer's picture beside the check,
// where the map steps back and the setup line stays; slide 19's I do and we do run in the side room (the setup line, its factors and the
// result are the units). Slide 13's review rows sit on one panel that is not itself a unit (data-zoom none), so each chip row zooms.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':[3]},7:{'s07-sim':rg(0,3)},8:{'s08-sim':rg(0,3)},9:{'s09-sim':rg(0,3),'s09-box':[4]},
  10:{'s10-sim':[0],'s10-box':[1,3,4]},11:{'s11-sim':[1,2,3,4,6]},12:{'s12-sim':[1,2,3,4,6]},13:{'s13-sim':rg(0,4)},15:{'s15-sim':[0,1],'s15-map':rg(5,8)},
  16:{'s16-sim':[0,1,2,6],'s16-map':[4,5]},17:{'s17-sim':rg(0,4)},18:{'s18-sim':rg(0,3)},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nParts=(s,f,l)=>cnt(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,5,'prompt','s03-dq'],[3,6,'prompt','s03-dq'],[6,0,'prompt','s06-pr'],[6,1,'card','s06-c1'],[6,2,'card','s06-c2'],[6,4,'rule','s06-rule'],[6,5,'prompt'],[6,6,'card','s06-c3'],
    [6,7,'check','s06-check'],[6,8,'check','s06-check'],[7,4,'card','s07-c1'],[7,5,'rule','s07-rule'],[7,6,'check','s07-check'],[7,7,'check','s07-check'],[8,4,'card','s08-c1'],[8,5,'card','s08-w1'],
    [8,6,'card','s08-w2'],[8,7,'check','s08-check'],[8,8,'check','s08-check'],[9,5,'rule','s09-rule'],[9,6,'card','s09-c1'],[9,7,'check','s09-check'],[9,8,'check','s09-check'],[10,2,'card','s10-c1'],
    [10,5,'rule','s10-rule'],[10,6,'card','s10-c2'],[10,7,'check','s10-check'],[10,8,'check','s10-check'],[11,0,'rule','s11-rule'],[11,5,'check','s11-check'],[12,0,'rule','s12-rule'],[12,5,'check','s12-check'],
    [15,2,'card','s15-c1'],[15,3,'prompt','s15-pr'],[15,4,'rule','s15-rule'],[15,9,'card','s15-w1'],[15,10,'card','s15-w2'],[15,11,'check','s15-check'],[15,12,'check','s15-check'],[16,3,'rule','s16-rule'],
    [16,7,'check','s16-check'],[16,8,'check','s16-check'],[17,5,'rule','s17-rule'],[17,6,'check','s17-check'],[17,7,'check','s17-check'],[18,4,'rule','s18-rule'],[18,5,'check','s18-check'],
    [18,6,'check','s18-check'],[18,7,'card','s18-bx'],[18,8,'card','s18-c1'],...rg(5,9).map(f=>[19,f,'row','s19-yd'])];
  /* the caption row under each picture (one per frame) and the Hofmann simulation caption under slide 6's tubes */
  const CAPROW={6:[[3,'s06-p0']],7:rg(0,3).map(f=>[f,'s07-p'+f]),8:rg(0,3).map(f=>[f,'s08-p'+f]),9:rg(0,4).map(f=>[f,'s09-p'+f]),10:[[0,'s10-p0'],[1,'s10-p1'],[3,'s10-p2'],[4,'s10-p3']],
    11:rg(1,4).map(f=>[f,'s11-p'+(f-1)]),12:rg(1,4).map(f=>[f,'s12-p'+(f-1)]),15:[[0,'s15-p0'],[1,'s15-p1'],[5,'s15-p2'],[6,'s15-p3'],[7,'s15-p4'],[8,'s15-p5']],
    16:[[0,'s16-p0'],[1,'s16-p1'],[2,'s16-p2'],[4,'s16-p3'],[5,'s16-p4'],[6,'s16-p5']],17:rg(0,4).map(f=>[f,'s17-p'+f]),18:rg(0,3).map(f=>[f,'s18-p'+f])};
  const RULES=[[6,4,'s06-rule'],[7,5,'s07-rule'],[9,5,'s09-rule'],[10,5,'s10-rule'],[11,0,'s11-rule'],[12,0,'s12-rule'],[15,4,'s15-rule'],[16,3,'s16-rule'],[17,5,'s17-rule'],[18,4,'s18-rule']];
  /* the map: the map, each station, each arrow with its factor (and the conditions on a liters arrow), the setup line with each factor,
     the yield row and the result; nothing of a later step before its press */
  const M=(s,f,L,id)=>all(s,[f],['the setup line','the given',...L],id);
  const MAPS=[
    ['slide 11 frames 1 to 4 (moles and liters: the stations; × 24.5 L/mol with its conditions on frames 2 and 3; ÷ 24.5 L/mol on frame 4)',M(11,1,['the map','Moles of H2: 0.0601 mol','Liters of H2: ?'])&&!part(11,1,'the result')
      &&[2,3].every(f=>M(11,f,['the map','Moles of H2: 0.0601 mol','Liters of H2: 1.47 L','the factor × 24.5 L/mol','the conditions','the factor 24.5 L H2 / 1 mol H2','the result']))
      &&M(11,4,['the map','Moles of H2: 0.04082 mol','Liters of H2: 1.00 L','the factor ÷ 24.5 L/mol','the conditions','the factor 1 mol H2 / 24.5 L H2','the result'])],
    ['slide 11 frame 6 (the check\'s answer, 45.4 L of N₂ at 0 °C and 100 kPa)',M(11,6,['the map','Moles of N2: 2.00 mol','Liters of N2: 45.4 L','the factor × 22.71 L/mol','the conditions','the factor 22.71 L N2 / 1 mol N2','the result'])],
    ['slide 12 frames 1 to 4 (grams to liters: each station and arrow from its step; the conditions and the result on frame 4 only)',
      rg(1,4).every(f=>M(12,f,['the map','the equation','the badge','Grams of H2O: 1.00 g']))&&M(12,2,['Moles of H2O: 0.05549 mol','the factor ÷ 18.02 g/mol','the factor 1 mol H2O / 18.02 g H2O'])
      &&M(12,3,['Moles of O2: 0.02775 mol','the factor × 1/2','the factor 1 mol O2 / 2 mol H2O'])&&M(12,4,['Liters of O2: 0.680 L','the factor × 24.5 L/mol','the conditions','the factor 24.5 L O2 / 1 mol O2','the result'])
      &&[1,2,3].every(f=>!part(12,f,'the result')&&!part(12,f,'the conditions'))&&part(12,1,'Moles of H2O: ?')],
    ['slide 12 frame 6 (the check\'s answer, 1.22 L of O₂: the setup line\'s factors and the result)',M(12,6,['the equation','the badge','the factor 1 mol H2O2 / 34.01 g H2O2','the factor 1 mol O2 / 2 mol H2O2','the factor 24.5 L O2 / 1 mol O2','the result'])],
    ['slide 15 frames 5 to 8 (the theoretical yield: each station and arrow from its step; the result and the theoretical-yield row on frame 8 only)',
      rg(5,8).every(f=>M(15,f,['the map','the equation','the badge','Grams of CaCl2: 2.22 g'],'s15-map'))&&M(15,6,['Moles of CaCl2: 0.02000 mol','the factor ÷ 110.98 g/mol','the factor 1 mol CaCl2 / 110.98 g CaCl2'],'s15-map')
      &&M(15,7,['Moles of CaCO3: 0.02000 mol','the factor × 1/1','the factor 1 mol CaCO3 / 1 mol CaCl2'],'s15-map')&&M(15,8,['Grams of CaCO3: 2.002 g','the factor × 100.09 g/mol','the factor 100.09 g CaCO3 / 1 mol CaCO3','the result','the theoretical yield'],'s15-map')
      &&[5,6,7].every(f=>!part(15,f,'the result')&&!part(15,f,'the theoretical yield'))],
    ['slide 16 frames 4 and 5 (the percent yield: the map, the yield row "the two yields"; the percent and its note on frame 5 only)',
      [4,5].every(f=>all(16,[f],['the map','the equation','the badge','the two yields','Grams of CaCO3: 2.002 g'],'s16-map'))&&all(16,[5],['the percent yield','the note'],'s16-map')&&!part(16,4,'the percent yield','s16-map')],
    ['slide 19 frames 0 to 4 (the I do and we do in the side room: the setup line and the given; its factors and the result on frames 2 and 4 only)',
      rg(0,4).every(f=>M(19,f,['the badge']))&&M(19,2,['the factor 1 mol H2 / 24.5 L H2','the factor 2 mol H2O / 2 mol H2','the factor 18.02 g H2O / 1 mol H2O','the result'])
      &&M(19,4,['the factor 1 mol H2O2 / 34.01 g H2O2','the factor 1 mol O2 / 2 mol H2O2','the factor 22.71 L O2 / 1 mol O2','the result'])&&[0,1,3].every(f=>!part(19,f,'the result'))]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===70&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card, each of the five word cards a unit (2, then 3) and the four-entry color legend',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===2
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slide 13: each chip row of the summary a unit from its press (row 1 from frame 0, row 2 from frame 1, row 3 from frame 2), not before; the picture with its three boxes and two rules on every frame; the thread line on frame 3; the write frame and the bank on frame 4',
    rg(0,4).every(f=>kind(13,f,'strip','s13-r1'))&&rg(1,4).every(f=>kind(13,f,'strip','s13-r2'))&&rg(2,4).every(f=>kind(13,f,'strip','s13-r3'))&&!has(13,0,r=>r.id==='s13-r2'||r.id==='s13-r3')&&!has(13,1,r=>r.id==='s13-r3')
    &&rg(0,4).every(f=>anim(13,f,'s13-sim')&&nParts(13,f,'a mole of H₂')===2&&part(13,f,'a mole of O₂')&&nParts(13,f,'a rule')===2)&&kind(13,3,'line','s13-thread')&&kind(13,4,'frames')&&kind(13,4,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card with its frames from frame 1',
    rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: each you-do row (task, frame and answer) is a unit (3) on the you-do frames 5 to 9 with the bank; the steps card (frames 0 to 2), the I do card (1 to 4), the we do card (3, 4)',
    rg(5,9).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3&&kind(19,f,'bank'))&&rg(0,2).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))
    &&rg(3,4).every(f=>kind(19,f,'card','s19-w'))],
  [`the map: the map, each station, each arrow with its factor and conditions, the setup line, the yield row and the result (${MAPS.map(m=>m[0]).join('; ')})`,MAPS.every(m=>m[1])],
  ['the tubes: each tube with its label and the supply on every hofmann frame (slide 3 frames 0 to 4, slide 6 frame 3); the 2 : 1 chip on slide 6\'s ratio stage',
    all(3,rg(0,4),['the hydrogen tube','the oxygen tube','the supply and the solution'])&&all(6,[3],['the hydrogen tube','the oxygen tube','the supply and the solution','the ratio'])&&!rg(0,4).some(f=>part(3,f,'the ratio'))],
  ['the pump: the pump with its counter, the recipe and the three balloons on every frame (slide 2 frames 0 to 5); the same-size chip on frames 4 and 5 only',
    all(2,rg(0,5),['the pump and its counter','the recipe'])&&rg(0,5).every(f=>nParts(2,f,'a balloon')===3)&&all(2,[4,5],['the same-size chip'])&&!rg(0,3).some(f=>part(2,f,'the same-size chip'))],
  ['each box group: slide 7\'s reactant and product boxes with the equation and the badge (frames 0 to 3); slide 8\'s propane box, oxygen boxes and carbon dioxide boxes (frames 0 to 3), its setup line from frame 2; slide 9\'s two H₂ boxes, its O₂ box and the totals (frame 4); slide 10\'s three one-mole boxes with the conditions (frames 1 and 3) and its three boxes by conditions (frame 4)',
    all(7,rg(0,3),['the equation','the reactant boxes','the product boxes','the badge'])&&all(8,rg(0,3),['the equation','the badge','the propane box','the oxygen boxes','the carbon dioxide boxes'])&&all(8,[2,3],['the setup line'])&&![0,1].some(f=>part(8,f,'the setup line'))
    &&all(9,[4],['the equation','a box of O₂','the totals','the badge','the model caption'],'s09-box')&&nParts(9,4,'a box of H₂')===2
    &&all(10,[1,3],['one mole of H₂','one mole of O₂','one mole of Cl₂','the conditions'],'s10-box')&&all(10,[4],['the box at 25 °C and 1 atm','the box at 0 °C and 100 kPa','the box at 0 °C and 101.325 kPa'],'s10-box')],
  ['the yield lab: the beakers (slide 15 frames 0 and 1, the white solid on frame 1); the funnel and flask with its label (slide 16 frames 0 and 1, slide 18 frames 0 and 1); the balance with its readout line (slide 16 frame 2, slide 17 frames 0, 1 and 4, slide 18 frame 2); each bar with the percent (slide 16 frame 6, slide 17 frames 2 and 3, slide 18 frame 3); the wet label and the chip on slide 17 frame 4, the chip on slide 18 frame 3; the badge and the simulation caption on every frame',
    all(15,[0,1],['the equation','the CaCl₂ beaker','the Na₂CO₃ beaker','the badge','the simulation caption'],'s15-sim')&&part(15,1,'the white solid')&&!part(15,0,'the white solid')
    &&[[16,[0,1]],[18,[0,1]]].every(([s,fs])=>all(s,fs,['the funnel and flask','the label','the badge','the simulation caption']))
    &&[[16,[2]],[17,[0,1,4]],[18,[2]]].every(([s,fs])=>all(s,fs,['the balance','the balance line','the badge','the simulation caption']))
    &&[[16,[6]],[17,[2,3]],[18,[3]]].every(([s,fs])=>all(s,fs,['the theoretical yield bar','the actual yield bar','the percent yield','the badge','the simulation caption']))
    &&all(17,[4],['the wet label','the chip'])&&!rg(0,3).some(f=>part(17,f,'the chip')||part(17,f,'the wet label'))&&part(18,3,'the chip')&&!rg(0,2).some(f=>part(18,f,'the chip'))],
  ['the 3D scene: the 3D view, its tally, the equation, the badge and the model caption on every frame (slide 9 frames 0 to 3); the molecule counts and the 2 : 1 chip from frame 2, not before; slide 10\'s four molecules (frame 0)',
    all(9,rg(0,3),['the equation','the 3D view','the tally','the badge','the model caption'],'s09-sim')&&all(9,[2,3],['the molecule counts','the ratio'],'s09-sim')&&![0,1].some(f=>part(9,f,'the molecule counts')||part(9,f,'the ratio'))
    &&all(10,[0],['the H₂ molecule','the O₂ molecule','the Cl₂ molecule','the HCl molecule'],'s10-sim')],
  [`each caption under a picture is a unit on every frame that shows it (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); slide 3's band (frames 0 to 4) and the Hofmann simulation caption on slide 6 frame 3`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rg(0,4).every(f=>kind(3,f,'card','s03-band'))&&kind(6,3,'caption','s06-row-m0')],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale and the three targets; slide 26 the mission cards), the driving question (slides 1 and 3), each phase card of the checkpoints, slide 24\'s three answers with "Hands up", its frames card, self-check and samples; slide 12\'s path chip on its check frame',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(20,f,'prompt')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))&&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr')))
    &&rg(3,8).every(f=>kind(24,f,'prompt'))&&rg(0,3).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===3)&&kind(1,0,'prompt')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4
    &&[21,22,23].every(s=>['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&kind(s,4,'card','s'+s+'-check')&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))&&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,8,'card','s24-sample')&&kind(24,8,'card','s24-sample2')
    &&kind(12,5,'strip','s12-mc')],
  ['every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
