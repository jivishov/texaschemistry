// Lesson 8.2: the explicit zoom checks, run by audits/zoom.js after its two generic checks (8.1's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill and more}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Every slide carries one host at most. On the cover frames (a card, a rule card, a check that stands
// alone) every host is hidden and the cover card is the unit. The unit names are those of sims.html; the frames and fills were measured
// on the built deck (light theme: 718 zoomed states, the least fill 0.62).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,2)},6:{'s06-sim':[0,1]},7:{'s07-sim':rg(0,4)},8:{'s08-sim':rg(0,3)},9:{'s09-sim':[0,2,3,5,6]},10:{'s10-sim':[0,1,2,3,4,6]},
  11:{'s11-sim':[0,1,3,4,5,6]},12:{'s12-sim':[0,1]},13:{'s13-sim':rg(0,5)},15:{'s15-sim':rg(0,2)},16:{'s16-sim':[0,1,2,4,5,6]},17:{'s17-sim':[0,1,2,4,5,6,7]},18:{'s18-sim':rg(1,5)},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),parts=(s,f,l)=>cnt(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[6,2,'rule','s06-rule'],[6,3,'card','s06-c1'],[7,5,'rule','s07-rule'],[7,6,'card','s07-c1'],[8,4,'rule','s08-rule'],[9,1,'card','s09-c1'],[9,4,'rule','s09-rule'],[9,7,'card','s09-c2'],
    [10,5,'card','s10-c1'],[10,7,'rule','s10-rule'],[10,8,'card','s10-c2'],[11,2,'rule','s11-rule'],[11,7,'rule','s11-rule2'],[12,2,'rule','s12-rule'],[12,3,'card','s12-c1'],[12,4,'card','s12-c1'],
    [15,3,'rule','s15-rule'],[15,4,'card','s15-c1'],[16,3,'card','s16-c1'],[16,7,'rule','s16-rule'],[16,8,'card','s16-tc'],[17,3,'card','s17-c1'],[17,8,'card','s17-c2'],[17,9,'rule','s17-rule'],
    [18,0,'card','s18-c1'],[18,6,'rule','s18-rule']];
  const CHECK=[[6,4],[7,7],[8,5],[9,8],[10,9],[11,8],[12,5],[15,5],[16,9],[17,10],[18,7]],sid=s=>'s'+String(s).padStart(2,'0');
  /* the caption row of each picture frame: slide -> the row's number on each frame of its host */
  const CAP={6:{0:0,1:1},7:{0:0,1:1,2:2,3:3,4:4},8:{0:0,1:1,2:2,3:3},9:{0:0,2:1,3:2,5:3,6:4},10:{0:0,1:1,2:2,3:3,4:4,6:5},11:{0:0,1:1,3:2,4:3,5:4,6:5},12:{0:0,1:1},15:{0:0,1:1,2:2},
    16:{0:0,1:1,2:2,4:3,5:4,6:5},17:{0:0,1:1,2:2,4:3,5:4,6:5,7:6},18:{1:0,2:1,3:2,4:3,5:4}};
  const MCAP={8:rg(0,3),9:[0,2,3,5,6],10:[0,1,2,3,4,6],11:[0,1,3,4,5,6],12:[0,1],13:rg(0,5),15:rg(0,2),16:[0,1,2,6],17:[0,1,2,4,5,6,7],18:rg(1,5),19:rg(0,4)};
  const CELL=['the battery and the switch','the tank between the electrodes','the positive electrode','the negative electrode'];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===70&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`every check (${CHECK.length}) is a unit on its question frame and its answer frame, with no animation unit`,CHECK.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&!has(s,q,r=>r.kind==='animation')))],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))],
  ['the model caption in the band is a unit on every frame that shows it',Object.entries(MCAP).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))],
  ['slide 1: the driving question; slide 3: the three meters, then the driving question alone, then with its frames and bank; slide 4: each question with the scale',
    kind(1,0,'prompt')&&all(3,rg(0,2),['the distilled water','the river at Goliad','the seawater'])&&kind(3,3,'prompt','s03-dq')&&!has(3,3,r=>r.kind==='animation')&&kind(3,4,'frames')&&kind(3,4,'bank')
    &&rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))],
  ['slide 2: the sink and the tag (frames 0 to 2), then the two glasses (3 and 4); slide 5: the two target cards, each of the eight word cards (two a frame) and the color legend',
    all(2,rg(0,2),['the sink and the hair dryer','the tag on the cord'])&&all(2,[3,4],['the glass of tap water','the glass of pure water'])
    &&kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4,5].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&kind(5,6,'legend','s05-leg')],
  ['the meters: slide 6 the bulb tester, then the meter, its check standard and its probe; slide 7 the meter and the beaker on every frame',
    all(6,[0],['the battery and the bulb','the beaker and the electrodes'])&&all(6,[1],['the meter','the beaker of the check standard','the probe'])&&all(7,rg(0,4),['the meter','the beaker and its sample'])],
  ['slide 8: the scale\'s rows a unit each from their press (pure and distilled, then tap and the river, then salt water and seawater), the axis on every frame',
    all(8,rg(0,3),['the row: pure water (calculated)','the row: distilled water','the axis'])&&all(8,[2,3],['the row: tap water','the row: river at Goliad'])&&all(8,[3],['the row: 0.100 M sodium chloride','the row: seawater (computed)'])
    &&![0,1].some(f=>part(8,f,'the row: tap water'))&&![0,1,2].some(f=>part(8,f,'the row: seawater (computed)'))],
  ['the cell: its battery, its tank and each electrode a unit on every frame of slides 9, 10 and 13',[9,10,13].every(s=>all(s,H[s][sid(s)+'-sim'],CELL))],
  ['slides 11 and 12: the formula unit on each unit frame, each ion on each apart frame (2, then 3, then 3) with the count, the water on all; slide 12 the atom and charge checks',
    all(11,[0,3,5],['the formula unit','the water'])&&[[1,2],[4,3],[6,3]].every(([f,n])=>parts(11,f,'an ion')===n&&part(11,f,'the count')&&part(11,f,'the water'))
    &&[0,1].every(f=>parts(12,f,'an ion')===3&&part(12,f,'the count'))&&all(12,[1],['the atom check','the charge check'])],
  ['slide 13: each step of the chain a unit from its press (row k from frame k minus 1); the write card on frame 5, the chain gone',rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')],
  ['slide 14: each warm-up row is a unit (3) on every frame; the notebook card from frame 1',rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))&&!kind(14,0,'card')],
  ['slide 15: 1 mol NaCl and its ions on frames 0 to 2, 1 mol CaCl2 and its ions on frame 2; slide 19: the 0.500 mol, then the 0.200 mol, with the water',
    all(15,rg(0,2),['1 mol NaCl and its ions','the water'])&&all(15,[2],['1 mol CaCl2 and its ions'])&&!part(15,1,'1 mol CaCl2 and its ions')
    &&all(19,rg(0,2),['0.500 mol CaCl2 and its ions','the water'])&&all(19,[3,4],['0.200 mol Na2SO4 and its ions'])],
  ['slide 16: the molecules, then the ions; the two meters and beakers; the two readings with their close-ups',
    all(16,[0,1],['the HCl molecule','the water molecule','the water'])&&all(16,[2],['the chloride ion','the H3O+ ion'])
    &&all(16,[4,5],['the meter in hydrogen chloride','the beaker of hydrogen chloride','the meter in acetic acid','the beaker of acetic acid'])
    &&all(16,[6],['hydrogen chloride and its reading','acetic acid and its reading','the hydrogen chloride close-up','the acetic acid close-up'])],
  ['slides 17 and 18: each bar a unit from its press, the scale on every frame',
    all(17,[0,1],['the bar of NaCl','the bar of CaCl₂','the scale'])&&all(17,[2,4],['the bar of Na₂SO₄'])&&all(17,[5,6],['the bar of KCl','the bar of Na₂SO₄'])&&all(17,[7],['the bar of NaCl','the bar of HCl','the scale'])
    &&all(18,rg(1,4),['the bar of acetic acid','the bar of sodium chloride','the scale'])&&all(18,[5],['the bar of potassium chloride','the bar of acetic acid','the scale'])],
  ['slide 19: the steps card (frames 0 to 4), the I do card (1 to 4), the we do card (3 and 4); each you-do row a unit (3) on frames 5 to 9',rg(0,4).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))&&rg(5,9).every(f=>rows(19,f,'s19-ydt')===3)],
  ['slide 20: the prompt, the rail and the five steps on every frame; every checkpoint: its prompt on frames 0 to 4, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5',
    rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&cnt(20,f,r=>r.kind==='li'&&r.fill>=.6)===5)
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))],
  ['slide 24: its three answers with hands up, then the CER prompt and its frames, the self-check and the two samples; slide 25 its scale and four targets; slide 26 the three mission cards',
    rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))
    &&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')
    &&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)===4]];};
