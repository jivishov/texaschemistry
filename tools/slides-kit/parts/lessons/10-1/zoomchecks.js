// Lesson 10.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 7.4's pattern. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0).
// The frames of an animation slide with every host hidden are covers (a check that stands alone, a rule card, a Watch, a card): there
// the cover is the unit. Each animation's sub-units are its own (sims-101 units(), cropped by 6.6's rule as 7.1's and 7.4's: its own
// labels whole, no neighbour's text; chem.js checks every crop against every label on every frame). The review table of slide 13 and the
// warm-up table of slide 14 zoom row by row (the runtime makes each row of a .tbl a unit).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* each host and the frames that show it */
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,5)},6:{'s06-sim':[0,4,5,6]},7:{'s07-sim':[0,1,5]},8:{'s08-sim':[0,4,5,6]},9:{'s09-sim':[1,5,6]},
  10:{'s10-sim':[0,1,2,4,5,6,10]},11:{'s11-sim':rg(1,4)},12:{'s12-sim':rg(0,3)},13:{'s13-sim':rg(0,6)},15:{'s15-sim':[0,4]},16:{'s16-sim':[0,1,2,4]},
  17:{'s17-sim':[0,4,5]},18:{'s18-sim':rg(0,10)},19:{'s19-sim':[0,1,2,3,7]}};
/* each host's own sub-units, frame by frame (sims-101 units(): what the stage draws) */
const HOUSE=['the house and its chip','the outdoor unit, the power line and the outdoors'],BLK='the blocks on their bench, with their chips',
  ENG=['the burning fuel','the engine','the cooler air'],LAD=['the scale','the rungs between 194 K and 373 K','the Sun and liquid nitrogen'];
const PARTS=(s,f)=>({2:['the pan on the counter, its chips and labels','the iced tea on the table, its chips and labels'],3:HOUSE,15:HOUSE,
  6:['the mug, its close-up and chip','the tub, its close-up and chip'].concat(f?['the speed chip']:[]),7:[BLK],10:[BLK].concat([4,5,6,10].includes(f)?['the thermometer and its reading']:[]),
  8:['the cup, the salt and the water'].concat(f?['the labels of the system and the surroundings']:[]),9:['the granola bar and its label'].concat(f>=5?['the unit ladder']:[],f===6?['the sports drink and its label']:[]),
  11:['the car and its fuel tank','the fuel bar'].concat(f>=3?['the outputs']:[],f===4?['the sum']:[]),12:['the hand warmer in its pocket','the released bar'].concat(f>=1?['the hands and their share']:[],f===3?['the pocket and air']:[]),
  13:[BLK].concat(f?['the energy account']:[]),16:ENG.concat([2,4].includes(f)?['the work','the heat that leaves','the heat into the engine',"the engine's own losses"]:[]),
  17:HOUSE.concat(f?['the account']:[]),18:HOUSE.concat(['the account']),19:LAD.concat(f>=3?['the 2021 record']:[],f===7?['0 K']:[])})[s];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6);
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6),nRows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  /* the covers: each check, rule card, Watch and card that takes the picture's place, a unit on its frames, with no animation unit */
  const COVER=[[3,6,'prompt','s03-dq'],[3,7,'prompt','s03-dq'],[3,8,'card','s03-hold'],[6,1,'check','s06-check'],[6,2,'check','s06-check'],[6,3,'rule','s06-rule'],[7,2,'check','s07-check'],[7,3,'check','s07-check'],
    [7,4,'rule','s07-rule'],[7,6,'card','s07-c1'],[7,7,'card','s07-c2'],[8,1,'check','s08-check'],[8,2,'check','s08-check'],[8,3,'rule','s08-rule'],[9,0,'rule','s09-rule'],[9,2,'card','s09-w'],[9,3,'card','s09-w'],
    [9,4,'card','s09-w'],[9,7,'check','s09-check'],[9,8,'check','s09-check'],[10,3,'rule','s10-rule'],[10,7,'check','s10-check'],[10,8,'check','s10-check'],[10,9,'rule','s10-rule2'],[10,11,'card','s10-c1'],
    [11,0,'rule','s11-rule'],[11,5,'card','s11-c1'],[11,6,'check','s11-check'],[11,7,'check','s11-check'],[12,4,'card','s12-c1'],[12,5,'check','s12-check'],[12,6,'check','s12-check'],[12,7,'card','s12-c2'],
    [13,7,'card','s13-th'],[15,1,'check','s15-check'],[15,2,'check','s15-check'],[15,3,'rule','s15-rule'],[15,5,'card','s15-c1'],[15,6,'card','s15-c2'],[16,3,'rule','s16-rule'],[16,5,'card','s16-c1'],
    [16,6,'check','s16-check'],[16,7,'check','s16-check'],[17,1,'check','s17-check'],[17,2,'check','s17-check'],[17,3,'rule','s17-rule'],[19,4,'check','s19-check'],[19,5,'check','s19-check'],[19,6,'rule','s19-rule']];
  /* the caption row under each picture, on every frame that shows the picture (the frame's line) */
  const CAPROW={6:[[0,0],[4,1],[5,2],[6,3]],7:[[0,0],[1,1],[5,2]],8:[[0,0],[4,1],[5,2],[6,3]],9:[[1,0],[5,1],[6,2]],10:[[0,0],[1,1],[2,2],[4,3],[5,4],[6,5],[10,6]],11:[[1,0],[2,1],[3,2],[4,3]],
    12:[[0,0],[1,1],[2,2],[3,3]],15:[[0,0],[4,1]],16:[[0,0],[1,1],[2,2],[4,3]],17:[[0,0],[4,1],[5,2]],19:[[0,0],[1,1],[2,2],[3,3],[7,4]]};
  const CHK={6:1,7:2,8:1,9:7,10:7,11:6,12:5,15:1,16:6,17:1,19:4};
  const pad=n=>String(n).padStart(2,'0');
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===73&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['each animation\'s own sub-units on every frame that shows it, as its stage draws them (the house and the outdoor unit; the blocks on their bench and the thermometer; the bar, the ladder and the bottle; the car, the fuel bar, the outputs and the sum; the fuel, the engine, the cooler air and the arrows; the ladder\'s scale, rungs and record), fill 0.6 or more; every unit and sub-unit fills 0.6 or more',
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>PARTS(+s,f).every(l=>part(+s,f,l,id))&&cnt(+s,f,r=>r.kind==='part'&&r.id===id)===PARTS(+s,f).length)))
    &&rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`each caption row under a picture is a unit on its frames (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); slides 2 and 3 their bands`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,k])=>kind(+s,f,'caprow','s'+pad(s)+'-p'+k)))&&rg(0,5).every(f=>kind(2,f,'card','s02-band')&&kind(3,f,'card','s03-band'))],
  ['slide 5: the targets card (frame 0), each of the eight word cards a unit (4, then 4), the four laws\' card and the five-entry color legend (frame 3)',
    kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===4&&cnt(5,2,r=>r.kind==='wcard'&&r.fill>=.6)===4&&rg(1,8).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))
    &&kind(5,3,'card','s05-laws')&&kind(5,3,'legend','s05-leg')],
  [`every check card with its options on its check and answer frames (${Object.entries(CHK).map(([s,f])=>s+'.'+f+'/'+(f+1)).join(', ')}), the three Predict now questions on slide 4 and the three answers on slide 24`,
    Object.entries(CHK).every(([s,f])=>[f,f+1].every(g=>kind(+s,g,'check','s'+pad(s)+'-check')))&&rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))],
  ['every rule card is a unit on its frame (slides 6, 7, 8, 9, 10 twice, 11, 15, 16, 17, 19)',[[6,3,'s06-rule'],[7,4,'s07-rule'],[8,3,'s08-rule'],[9,0,'s09-rule'],[10,3,'s10-rule'],[10,9,'s10-rule2'],[11,0,'s11-rule'],
    [15,3,'s15-rule'],[16,3,'s16-rule'],[17,3,'s17-rule'],[19,6,'s19-rule']].every(([s,f,id])=>kind(s,f,'rule',id))],
  ['slide 13: the blocks (frames 0 to 6); each row of the review table a unit from its press (row k from frame k + 1), not before; the five rows and the thread (frame 7)',
    rg(0,6).every(f=>anim(13,f,'s13-sim'))&&[0,1].every(f=>!nRows(13,f,'s13-tbl'))&&rg(2,6).every(f=>rows(13,f,'s13-tbl')===f-1&&nRows(13,f,'s13-tbl')===f-1)&&rows(13,7,'s13-tbl')===5&&kind(13,7,'card','s13-th')],
  ['slide 14: each warm-up row (question, then its answer) a unit (3) on every frame; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 18: the house on every frame; the steps card (frame 0), the I do card (1 to 4), the we do card (5 to 7), the you do card (8 to 10), the you-do frames (9) and the answer card (10)',
    rg(0,10).every(f=>anim(18,f,'s18-sim'))&&kind(18,0,'card','s18-steps')&&rg(1,4).every(f=>kind(18,f,'card','s18-i'))&&rg(5,7).every(f=>kind(18,f,'card','s18-w'))&&rg(8,10).every(f=>kind(18,f,'card','s18-y'))
    &&kind(18,9,'frames')&&kind(18,10,'card','s18-ya')],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s driving question, its starter and bank and the hold card; slide 20\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards; slide 24\'s driving question, rail, starters card and sample; slide 25\'s scale and four targets; slide 26\'s mission cards and the Next line',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[6,7,8].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,7,'frames')&&kind(3,7,'bank')&&kind(3,8,'card','s03-hold')
    &&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(3,5).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail')&&kind(24,f,'card','s24-fr'))&&[4,5].every(f=>kind(24,f,'card','s24-sm'))
    &&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)===4]];};
