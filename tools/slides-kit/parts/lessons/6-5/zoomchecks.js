// Lesson 6.5: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Slide 18 carries
// two hosts: the four balloons (s18-sim, frames 1, 2 and 7) and the liters map (s18-map, frames 3, 4 and 6). The frames of an animation
// slide with every host hidden are covers (a rule taught first, a card, a prompt, a check that stands alone, slide 19's you-do table):
// there the cover card is the unit. Slides 10, 11, 16, 17 and 18 show their check beside the picture in its check-side state, where the
// badge and the stations step back (the setup line, the bars and the table stay units).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,6)},6:{'s06-sim':rg(0,2)},7:{'s07-sim':rg(0,4)},8:{'s08-sim':[1,2,3,6,7]},9:{'s09-sim':rg(1,5)},
  10:{'s10-sim':[0,1,2,3,5,6]},11:{'s11-sim':[0,1,2,3,6,7]},12:{'s12-sim':rg(1,3)},13:{'s13-sim':rg(0,4)},15:{'s15-sim':rg(3,7)},16:{'s16-sim':[0,1,2,3,6]},
  17:{'s17-sim':[1,2,3,4,5,8]},18:{'s18-sim':[1,2,7],'s18-map':[3,4,6]},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,7,'prompt','s03-dq'],[3,8,'prompt','s03-dq'],[6,3,'card','s06-c1'],[6,4,'rule','s06-rule'],[6,5,'check','s06-check'],[6,6,'check','s06-check'],
    [7,5,'rule','s07-rule'],[7,6,'check','s07-check'],[7,7,'check','s07-check'],[8,0,'rule','s08-rule'],[8,4,'check','s08-check'],[8,5,'check','s08-check'],
    [9,0,'rule','s09-rc'],[9,6,'rule','s09-rule'],[9,7,'check','s09-check'],[9,8,'check','s09-check'],[10,4,'rule','s10-rule'],[11,4,'card','s11-c1'],[11,5,'rule','s11-rule'],
    [12,0,'rule','s12-rc'],[15,0,'card','s15-c1'],[15,1,'prompt','s15-pr'],[15,2,'rule','s15-rule'],[15,8,'card','s15-c2'],[15,9,'check','s15-check'],[15,10,'check','s15-check'],
    [16,4,'card','s16-c1'],[16,5,'check','s16-check'],[17,0,'rule','s17-rc'],[17,6,'card','s17-c1'],[17,7,'check','s17-check'],[18,0,'rule','s18-rc'],[18,5,'check','s18-check'],
    [18,8,'card','s18-c1'],...rg(5,9).map(f=>[19,f,'row','s19-yd'])];
  /* the caption row under a picture (its step caption, one per frame) and the particle model's caption lines (the model, the rounding line on
     flask 4, the real flask) and the flasks' simulation caption */
  const CAPROW={6:[[0,'s06-p0'],[1,'s06-p1'],[2,'s06-p2']],7:rg(0,4).map(f=>[f,'s07-p'+f]),8:[[1,'s08-p0'],[2,'s08-p1'],[3,'s08-p2'],[6,'s08-p2'],[7,'s08-p3']],
    9:[[1,'s09-p0'],[2,'s09-p1'],[3,'s09-p2'],[4,'s09-p3'],[5,'s09-p3']],10:rg(0,3).map(f=>[f,'s10-p'+f]),11:rg(0,3).map(f=>[f,'s11-p'+f]),15:rg(3,7).map(f=>[f,'s15-p'+(f-3)]),
    16:rg(0,3).map(f=>[f,'s16-p'+f]),17:rg(1,5).map(f=>[f,'s17-p'+(f-1)]),18:[[1,'s18-p0'],[2,'s18-p1'],[3,'s18-p3'],[4,'s18-p4'],[7,'s18-p2']]};
  const CAPL=[[6,rg(0,2),['s06-row-m0']],[7,rg(0,4),['s07-row-m0','s07-row-m1','s07-row-m2']],[8,[1,2,3,6,7],['s08-row-m0','s08-row-m1']],[18,[1,2,7],['s18-row-m0']]];
  const RULES=[[6,4,'s06-rule'],[7,5,'s07-rule'],[8,0,'s08-rule'],[9,0,'s09-rc'],[9,6,'s09-rule'],[10,4,'s10-rule'],[11,5,'s11-rule'],[12,0,'s12-rc'],[15,2,'s15-rule'],[17,0,'s17-rc'],[18,0,'s18-rc']];
  /* the particle model: each row on every frame that shows it, the tally (flask 4, slide 7), the batch chip once a batch has played */
  const ROWS=['the Mg rows','the HCl rows','the MgCl₂ row','the H₂ row'];
  /* the flasks: the header and each flask with its labels (its Mg mass, its balloon); the status chips (slide 6 frame 2) and the volumes with their conditions (slide 18 frame 7) */
  const FL=['the header','flask 1','flask 2','flask 3','flask 4'];
  /* the bars: the table on every frame; each bar where it shows. Slide 10 draws each reactant's formula once, between its mass bar and
     its batch bar: once the batch bars show, a reactant's two bars are one unit, "the bars of H2" (brief 04) */
  const BARS=[[9,rg(1,3),[]],[9,[4,5],['the batch bar of Mg','the batch bar of HCl']],[10,[0,1,2,5],['the mass bar of H2','the mass bar of O2']],
    [10,[3,6],['the bars of H2','the bars of O2']],[11,[0,1,2,6],[]],[11,[3,7],['the batch bar of Mg','the batch bar of HCl']],
    [12,[1],[]],[12,[2,3],['the batch bar of CH4','the batch bar of O2']],[13,rg(0,4),['the batch bar of Mg','the batch bar of HCl']]];
  const NOBAR=[[9,rg(1,3),'the batch bar of Mg'],[11,[0,1,2,6],'the batch bar of Mg'],[12,[1],'the batch bar of CH4']];
  /* the map: the map, each station, each arrow with its factor, the setup line (each factor), the subtract row and the result */
  const M=(s,f,L,id)=>all(s,[f],['the setup line','the given',...L],id);
  const MAPS=[
    ['slide 15 frame 6 (H₂ from 4.38 g HCl)',M(15,6,['the map','Grams of HCl: 4.38 g','Moles of HCl: 0.1201 mol','Moles of H2: 0.06007 mol','Grams of H2: 0.121 g','the factor ÷ 36.46 g/mol','the factor × 1/2','the factor × 2.02 g/mol',
      'the factor 1 mol HCl / 36.46 g HCl','the factor 1 mol H2 / 2 mol HCl','the factor 2.02 g H2 / 1 mol H2','the result'])],
    ['slide 15 frames 3 to 5 (the stations before the result, none of it before its step)',M(15,3,['the map','Grams of HCl: 4.38 g','Moles of HCl: ?','Moles of H2: ?','Grams of H2: ?'])&&!part(15,3,'the result')
      &&M(15,4,['Moles of HCl: 0.1201 mol','the factor ÷ 36.46 g/mol','the factor 1 mol HCl / 36.46 g HCl'])&&!part(15,4,'the result')
      &&M(15,5,['Moles of H2: 0.06007 mol','the factor × 1/2','the factor 1 mol H2 / 2 mol HCl'])&&!part(15,5,'the result')],
    ['slide 15 frame 7 (the wrong start: its factors and the mistake word)',M(15,7,['the map','the factor 1 mol Mg / 24.305 g Mg','the factor 1 mol H2 / 1 mol Mg','the factor 2.02 g H2 / 1 mol H2','the result','the mistake'])],
    ['slide 16 frame 3 (water from 10.0 g O₂)',M(16,3,['the map','Grams of O2: 10.0 g','Moles of O2: 0.3125 mol','Moles of H2O: 0.625 mol','Grams of H2O: 11.3 g','the factor ÷ 32.00 g/mol','the factor × 2/1','the factor × 18.02 g/mol',
      'the factor 1 mol O2 / 32.00 g O2','the factor 2 mol H2O / 1 mol O2','the factor 18.02 g H2O / 1 mol H2O','the result'])],
    ['slide 16 frame 6 (the check\'s CO₂ beside it: the setup line\'s factors and the result)',M(16,6,['the factor 1 mol CO2 / 2 mol O2','the factor 44.01 g CO2 / 1 mol CO2','the result'])],
    ['slide 17 frames 3 to 5 (Mg that reacts; the subtract rows: the amount left from frame 4, the mass left on frame 5)',[3,4,5].every(f=>M(17,f,['the map','Moles of HCl (limiting): 0.1201 mol','Moles of Mg that react: 0.0601 mol','the factor × 1/2','the factor 1 mol Mg / 2 mol HCl','the result']))
      &&!part(17,3,'the amount left')&&all(17,[4,5],['the amount left'])&&part(17,5,'the mass left')&&!part(17,4,'the mass left')],
    ['slide 17 frame 8 (the check\'s CH₄ beside it: the setup line\'s factors, the result and the subtract row)',M(17,8,['the factor 1 mol CH4 / 2 mol O2','the factor 16.04 g CH4 / 1 mol CH4','the result','the amount left'])],
    ['slide 18 frames 3, 4 and 6 (liters of H₂ for flasks 4, 1 and 2, with the conditions)',[[3,'0.0601 mol','1.47 L'],[4,'0.0200 mol','0.490 L'],[6,'0.0400 mol','0.980 L']].every(([f,n,v])=>M(18,f,['the map','Moles of H2: '+n,'Liters of H2: '+v,'the factor × 24.5 L/mol','the conditions','the factor 24.5 L H2 / 1 mol H2','the result'],'s18-map'))],
    ['slide 19 frame 2 (I do: 0.806 g MgO)',M(19,2,['the map','Moles of Mg: 0.0200 mol','Moles of MgO: 0.0200 mol','Grams of MgO: 0.806 g','the factor × 2/2','the factor × 40.30 g/mol','the factor 2 mol MgO / 2 mol Mg','the factor 40.30 g MgO / 1 mol MgO','the result'])
      &&[0,1].every(f=>M(19,f,['the map','Moles of Mg: 0.0200 mol','Moles of MgO: ?','Grams of MgO: ?'])&&!part(19,f,'the result'))],
    ['slide 19 frame 4 (we do: the CH₄ left; the setup line\'s factors, the result and the subtract row)',M(19,4,['the factor 1 mol O2 / 32.00 g O2','the factor 1 mol CH4 / 2 mol O2','the factor 16.04 g CH4 / 1 mol CH4','the result','the amount left'])]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames, slide 18's liters map included)`,
    nHF===78&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))&&kind(15,1,'card','s15-c1')&&kind(15,2,'card','s15-c1')],
  ['slide 5: the targets card, each of the five word cards a unit (2, then 3) and the four-entry color legend',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===2
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,5).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['each chip row: slide 12\'s method chip on its check frame (1); slide 13\'s review lines (three chips) from frame 2, not before',
    kind(12,1,'strip','s12-mc')&&rg(2,4).every(f=>kind(13,f,'strip','s13-rs'))&&![0,1].some(f=>has(13,f,r=>r.id==='s13-rs'))],
  ['slide 13: each column of the summary on every frame: the bars (the picture, the equation, the table and both batch bars) and the review row; the thread line on frame 3; the write frame and the bank on frame 4',
    rg(0,4).every(f=>anim(13,f,'s13-sim')&&all(13,[f],['the equation','the table','the batch bar of Mg','the batch bar of HCl'])&&kind(13,f,'card','s13-r1'))
    &&kind(13,3,'line','s13-thread')&&kind(13,4,'frames')&&kind(13,4,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card from frame 1',
    rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: each you-do row (task and answer) is a unit (3) on the you-do frames 5 to 9 with the bank; the steps card (frames 0 to 2), the I do card (1, 2), the we do card (3, 4)',
    rg(5,9).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3&&kind(19,f,'bank'))&&rg(0,2).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,2).every(f=>kind(19,f,'card','s19-i'))
    &&rg(3,4).every(f=>kind(19,f,'card','s19-w'))],
  [`the map: the map, each station, each arrow with its factor, the setup line with each factor, the subtract row and the result (${MAPS.map(m=>m[0]).join('; ')})`,MAPS.every(m=>m[1])],
  ['the bars: the table on every frame that shows the bars, each bar where it shows (the mass bars of slide 10 throughout, each with its batch bar as one pair from the step of the batch bars; the batch bars from their step), no batch bar before its step',
    BARS.every(([s,fs,L])=>all(s,fs,['the table',...L]))&&NOBAR.every(([s,fs,l])=>fs.every(f=>!part(s,f,l)))&&all(9,[5],['the check line'])
    &&[[9,rg(1,5)],[10,rg(0,3)],[11,rg(0,3)],[12,rg(1,3)]].every(([s,fs])=>all(s,fs,['the badge','the equation']))&&all(13,rg(0,4),['the equation'])],
  ['the flasks: the header and each flask with its labels on every frame that shows them (slide 3 frames 0 to 6; slide 6 frames 0 to 2; slide 18 frames 1, 2 and 7); the status chips (slide 6 frame 2); the volumes and their conditions ("at 25 °C and 1 atm", brief 04) (slide 18 frame 7)',
    all(3,rg(0,6),FL)&&all(6,rg(0,2),FL)&&all(18,[1,2,7],FL,'s18-sim')&&part(6,2,'the status chips')&&!part(6,1,'the status chips')&&part(18,7,'the volumes')&&part(18,7,'the conditions','s18-sim')&&![1,2].some(f=>part(18,f,'the volumes'))&&rg(0,6).every(f=>kind(3,f,'card','s03-band'))],
  ['the particle model: each particle row on every frame that shows it (slide 7 frames 0 to 4; slide 8 frames 1, 2, 3, 6 and 7), the tally (slide 7), the batch chip once a batch has played (slide 7 frames 2 to 4; slide 8 frames 2 and 7) and not before',
    all(7,rg(0,4),[...ROWS,'the tally'])&&all(8,[1,2,3,6,7],ROWS)&&all(7,rg(2,4),['the batch chip'])&&all(8,[2,7],['the batch chip'])&&!part(7,0,'the batch chip')&&!part(7,1,'the batch chip')
    &&[1,3,6].every(f=>!part(8,f,'the batch chip'))],
  [`each caption under a picture is a unit on every frame that shows it (the step captions: ${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); each caption line of the particle model and the flasks' simulation caption (${CAPL.map(([s,fs,ids])=>ids.length+' on slide '+s+' '+fs.join('/')).join('; ')})`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&CAPL.every(([s,fs,ids])=>fs.every(f=>ids.every(id=>kind(s,f,'caption',id))))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['the hook (slide 2): the recipe line, the bread pile and the cheese pile on every frame (0 to 5); the sandwiches from frame 2; "5 sandwiches" and "3 cheese left" on frame 3; "bread: used up first", "5 sandwiches" and "cheese: left over" on frames 4 and 5',
    all(2,rg(0,5),['the recipe line','the bread pile','the cheese pile'])&&all(2,rg(2,5),['the sandwiches'])&&![0,1].some(f=>part(2,f,'the sandwiches'))&&all(2,[3],['5 sandwiches','3 cheese left'])
    &&all(2,[4,5],['bread: used up first','5 sandwiches','cheese: left over'])],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale and the three targets; slide 26 the three mission cards), the driving question (slides 1 and 3), each phase card of the checkpoints, slide 24\'s three predictions with "Hands up"',
    rg(0,2).every(f=>kind(4,f,'prompt'))&&rg(0,5).every(f=>kind(20,f,'prompt')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))&&[21,22,23].every(s=>rg(0,5).every(f=>kind(s,f,'prompt')))&&rg(3,8).every(f=>kind(24,f,'prompt'))
    &&rg(0,3).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===3)&&kind(1,0,'prompt')&&[7,8].every(f=>kind(3,f,'prompt','s03-dq'))&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4
    &&[21,22,23].every(s=>['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&kind(s,4,'card','s'+s+'-check')&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')],
  ['every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
