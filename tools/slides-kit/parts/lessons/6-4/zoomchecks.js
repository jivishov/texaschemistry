// Lesson 6.4: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Two slides carry
// two hosts: slide 11 (the molecules, s11-sim, frames 0 to 3; the chip rows, s11-map, frames 4 to 6) and slide 17 (the gallon, s17-sim;
// the oxygen map, s17-map, frame 2). The frames of an animation slide with every host hidden are covers (a rule taught first, a prompt,
// a check that stands alone): there the cover card is the unit. One short caption (slide 6 frame 0, "Octane burns.": one short line,
// under 60% even at 2.2x) carries data-zoom="none", as 6.3's four oxNum captions.
const H={2:{'s02-sim':[0,8]},3:{'s03-sim':[0,4]},6:{'s06-sim':[0,10]},7:{'s07-sim':[1,7]},8:{'s08-sim':[0,8]},9:{'s09-sim':[0,3]},
  10:{'s10-sim':[1,9]},11:{'s11-sim':[0,3],'s11-map':[4,6]},12:{'s12-sim':[1,2,3,4,5,6,8]},13:{'s13-sim':[0,4]},15:{'s15-sim':[0,1,2,3,4,5,7]},
  16:{'s16-sim':[2,7]},17:{'s17-sim':[0,1,3,4,5,6,7],'s17-map':[2,2]},18:{'s18-sim':[0,6]},19:{'s19-sim':[0,9]}};
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i),frs=v=>v.length===2?rg(...v):v;
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+frs(v).length,0),0);
  const COVER=[[3,5,'prompt','s03-dq'],[3,6,'prompt','s03-dq'],[7,0,'rule','s07-rc'],[8,9,'check','s08-check'],[8,10,'check','s08-check'],[10,0,'rule','s10-rc'],
    [11,7,'check','s11-check'],[11,8,'check','s11-check'],[12,0,'rule','s12-rc'],[12,7,'check','s12-check'],[15,6,'check','s15-check'],[16,0,'card','s16-c0'],[16,1,'prompt','s16-pr']];
  /* the captions under a picture: one per frame that shows its band (slide 6 frame 0's short caption excepted); explicit frame lists */
  const CAP={6:[1,2,3,4,6,7,8],7:[1,2,3,4],8:[0,1,2,3,4,5],9:[0,1],10:[1,2,3,4,5,6,7],11:[0,1,2,3,4],12:[1,2,3,4,5,6],15:[0,1,2,3],16:[2,4],17:[0,1,2,3,4],18:[0,1,2]};
  const RULES={6:[[5],'s06-rule'],7:[[0],'s07-rc'],8:[[7,8],'s08-rule'],10:[[0],'s10-rc'],11:[[5,6],'s11-rule'],12:[[0],'s12-rc'],17:[[5],'s17-rule'],18:[[3,4],'s18-rule']};
  /* the gallon: [slide, frames, rows shown, EPA bar shown] (slide 3: fuel, epa, x3; slide 17: fuel, o2, prod, rule, s17/ask, prod, with no
     EPA bar (review 01 F3); slide 18: vsepa and s18/ask with the products row and EPA's bar) */
  const GAL=[[3,[0,1],['the reactants row'],0],[3,[2,3,4],['the reactants row'],1],[17,[0,1],['the reactants row'],0],[17,[3],['the reactants row'],0],
    [17,[4],['the reactants row','the products row'],0],[17,[5,6,7],['the reactants row','the products row'],0],[18,rg(0,6),['the products row'],1]];
  const STN=(s,f,L,id)=>all(s,[f],['the map','the setup line',...L],id);
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames, the second hosts of slides 11 and 17 included)`,
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>frs(v).every(f=>anim(+s,f,id))))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there (slide 11's check with its molar-mass chips card)`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))&&[7,8].every(f=>kind(11,f,'card','s11-mm'))],
  ['slide 5: the targets card, each of the seven word cards a unit (4, then 3) and the four-entry color legend',kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===4
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,7).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,3,'legend','s05-leg')],
  ['slide 13: the summary\'s columns are units on every frame (the map with each station and step; the review rows, moles to moles from frame 0 and grams to grams from frame 1), the conserves strip from frame 2 (not before), the thread line on frame 3, the write frame and the bank on frame 4',
    rg(0,4).every(f=>anim(13,f,'s13-sim')&&all(13,[f],['the map','Grams of A','Moles of A','Moles of B','Grams of B','the step ÷ molar mass of A','the step × mole ratio, B over A','the step × molar mass of B'])&&kind(13,f,'card','s13-r1'))
    &&rg(1,4).every(f=>kind(13,f,'card','s13-r2'))&&!kind(13,0,'card','s13-r2')&&rg(2,4).every(f=>kind(13,f,'strip','s13-rs'))&&![0,1].some(f=>kind(13,f,'strip','s13-rs'))
    &&kind(13,3,'line','s13-thread')&&kind(13,4,'frames')&&kind(13,4,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3&&kind(14,f,'card'))],
  ['slide 19: each you-do row (task and answer) is a unit (3) on the you-do frames 5 to 9; the steps card (frames 0 to 2), the I do card (1, 2), the we do card (3, 4)',
    rg(5,9).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3)&&rg(0,2).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,2).every(f=>kind(19,f,'card','s19-i'))
    &&rg(3,4).every(f=>kind(19,f,'card','s19-w'))],
  ['the map: the map, each station, each arrow with its factor, the setup line and the result (mole to mole: slide 6 frame 8, 7 frame 4, 9 frame 1; grams to grams: slide 10 frame 5, 15 frame 3, 16 frame 4, 17 frame 2, 19 frames 2 and 4); the given and the unknown stations before the result (slide 10 frames 1 to 2)',
    STN(6,8,['Moles of C8H18: 4.00 mol','Moles of CO2: 32.0 mol','the factor × 16/2','the result'])&&STN(7,4,['Moles of C8H18: 0.500 mol','Moles of O2: 6.25 mol','the factor × 25/2','the result'])
    &&STN(9,1,['Moles of CH4: 3.00 mol','Moles of H2O: 6.00 mol','the factor × 2/1','the result'])
    &&STN(10,5,['Grams of C8H18: 1.00 g','Moles of C8H18: 0.008754 mol','Moles of CO2: 0.07003 mol','Grams of CO2: 3.08 g','the factor ÷ 114.23 g/mol','the factor × 16/2','the factor × 44.01 g/mol','the result'])
    &&STN(15,3,['Grams of CH4: 10.0 g','Moles of CH4: 0.6234 mol','Moles of O2: 1.247 mol','Grams of O2: 39.9 g','the factor ÷ 16.04 g/mol','the factor × 2/1','the factor × 32.00 g/mol','the result'])
    &&STN(16,4,['Grams of C8H18: 2661 g','Moles of C8H18: 23.30 mol','Moles of CO2: 186.4 mol','Grams of CO2: 8202 g','the factor ÷ 114.23 g/mol','the factor × 16/2','the factor × 44.01 g/mol','the result'])
    &&STN(17,2,['Grams of C8H18: 2661 g','Moles of C8H18: 23.30 mol','Moles of O2: 291.2 mol','Grams of O2: 9318 g','the factor ÷ 114.23 g/mol','the factor × 25/2','the factor × 32.00 g/mol','the result'],'s17-map')
    &&STN(19,2,['Grams of N2: 14.0 g','Moles of N2: 0.4998 mol','Moles of NH3: 0.9996 mol','Grams of NH3: 17.0 g','the factor ÷ 28.01 g/mol','the factor × 2/1','the factor × 17.03 g/mol','the result'])
    &&STN(19,4,['Grams of C8H18: 1.00 g','Moles of C8H18: 0.008754 mol','Moles of H2O: 0.07879 mol','Grams of H2O: 1.42 g','the factor ÷ 114.23 g/mol','the factor × 18/2','the factor × 18.02 g/mol','the result'])
    &&[1,2].every(f=>STN(10,f,['Grams of C8H18: 1.00 g','Grams of CO2: ?'])&&!part(10,f,'the result'))],
  ['each chip row (slide 11 frames 4 to 6: the two chip rows and the two ratio lines; the molar-mass chips card with the check, frames 7 and 8)',
    all(11,rg(4,6),['the chips 2 mol C8H18 = 228.46 g','the chips 16 mol CO2 = 704.16 g','moles: 8 to 1','mass: about 3 to 1'],'s11-map')&&[7,8].every(f=>kind(11,f,'card','s11-mm'))],
  ['the methane scene (slide 8): the 3D view on every frame that shows it (0 to 8); the equation line and the tally at form and count (frames 4 and 5); the molecule count at count (frame 5); each step caption (frames 0 to 5)',
    all(8,rg(0,8),['the 3D view'],'s08-sim')&&all(8,[4,5],['the equation','the tally'],'s08-sim')&&all(8,[5],['the molecule count'],'s08-sim')&&!part(8,4,'the molecule count')
    &&rg(0,5).every(f=>kind(8,f,'caprow','s08-p'+f))],
  ['the molecules (slide 11): octane\'s band and each molecule with its label (frame 0), octane turning (frames 1 and 2), each molecule with its label and molar-mass chip (frame 3)',
    all(11,[0],['octane, C₈H₁₈','O2','CO2','H2O'],'s11-sim')&&all(11,[1,2],['octane, turning'],'s11-sim')
    &&all(11,[3],['octane, C₈H₁₈, 114.23 g/mol','O2, 32.00 g/mol','CO2, 44.01 g/mol','H2O, 18.02 g/mol'],'s11-sim')],
  ['the gallon (slides 3, 17, 18): each row, EPA\'s bar where it shows, the kg axis and the caption on every frame that shows it',
    GAL.every(([s,fs,rows,epa])=>all(s,fs,[...rows,'the kg axis','the caption'])&&fs.every(f=>part(s,f,'EPA, gasoline: 8.887 kg CO₂')===!!epa))],
  [`each caption under a picture is a unit on every frame that shows it (${Object.entries(CAP).map(([s,v])=>'slide '+s+' '+v.join('/')).join('; ')}); slide 6 frame 0's short caption is not`,
    Object.entries(CAP).every(([s,v])=>v.every(f=>kind(+s,f,'caprow')))&&!has(6,0,r=>r.kind==='caprow')],
  [`every rule card is a unit on its frames (${Object.entries(RULES).map(([s,[fs,id]])=>id+' '+fs.join('/')).join(', ')})`,Object.entries(RULES).every(([s,[fs,id]])=>fs.every(f=>kind(+s,f,'rule',id)))],
  ['the hook (slide 2): the recipe line and the snack kit (frames 0 to 2); the ten cups, 10 apples, 20 grapes and 10 snack cups (frame 3); the balance (frames 4 to 7); a filled cup, its two balances and its labels (frame 8)',
    all(2,rg(0,2),['the recipe line','the snack kit'])&&all(2,[3],['the ten cups','10 apples','20 grapes','10 snack cups'])&&all(2,rg(4,7),['the balance'])
    &&all(2,[8],['a filled cup','the balance: one apple, two grapes','the balance: the grapes add mass','count the pieces','pieces differ in mass','the grapes add mass'])],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale and the three targets), the driving question (slides 1 and 3), each phase card of the checkpoints',
    rg(0,2).every(f=>kind(4,f,'prompt'))&&rg(0,5).every(f=>kind(20,f,'prompt')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))&&[21,22,23].every(s=>rg(0,5).every(f=>kind(s,f,'prompt')))&&rg(3,8).every(f=>kind(24,f,'prompt'))
    &&rg(0,3).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===3)&&kind(1,0,'prompt')&&rg(5,6).every(f=>kind(3,f,'prompt','s03-dq'))
    &&[21,22,23].every(s=>['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&kind(s,4,'card','s'+s+'-check')&&kind(s,5,'card','s'+s+'-sample'))],
  ['every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
