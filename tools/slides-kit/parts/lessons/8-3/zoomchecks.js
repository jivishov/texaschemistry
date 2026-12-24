// Lesson 8.3: the explicit zoom checks, run by audits/zoom.js after its generic checks (8.1's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Every slide carries at most one host. On the cover frames (a rule card, a card, a check that stands
// alone, the driving question) the host is hidden and the cover is the unit; on slides 8, 10 and 11 the check stands in the side
// column beside its graph, so both are units there. The unit names are those of sims.html (meta().units), read from a zoom run.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':[0,1]},6:{'s06-sim':[0,1,2,3,5,6,7]},7:{'s07-sim':rg(1,5)},8:{'s08-sim':[1,2,3,4,6,7]},9:{'s09-sim':[0,1]},10:{'s10-sim':[1,3,4,5,6]},
  11:{'s11-sim':[1,3,4]},12:{'s12-sim':[0,2,4]},13:{'s13-sim':rg(0,5)},15:{'s15-sim':rg(0,2)},16:{'s16-sim':[1,2,3,4,6,9]},17:{'s17-sim':[0,1,3,4,5,6]},18:{'s18-sim':rg(0,4)},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,3,'card','s03-tp'],[3,4,'prompt','s03-dq'],[6,4,'rule','s06-rule'],[6,8,'card','s06-c1'],[6,9,'rule','s06-rule2'],[7,0,'rule','s07-rule'],[7,9,'card','s07-c1'],[8,0,'rule','s08-rule'],[8,5,'card','s08-c1'],
    [9,2,'rule','s09-rule'],[9,3,'card','s09-c1'],[10,0,'rule','s10-rule'],[10,2,'card','s10-c1'],[11,0,'rule','s11-rule'],[11,2,'card','s11-c1'],[12,1,'rule','s12-rule'],[12,3,'rule','s12-rule2'],[15,3,'rule','s15-rule'],[15,4,'card','s15-c1'],
    [16,0,'rule','s16-rule'],[16,5,'card','s16-c1'],[16,10,'card','s16-c2'],[17,2,'rule','s17-rule'],[17,9,'card','s17-c1'],[18,5,'card','s18-c1'],[18,8,'card','s18-c2'],[18,9,'card','s18-c3']];
  const CHECK=[[6,10],[7,6],[9,4],[12,5],[15,5],[16,7],[17,7],[18,6]],SIDE=[[8,6],[10,5],[11,3]],sid=s=>'s'+String(s).padStart(2,'0');
  /* the caption row of each picture frame: slide -> frame -> the row shown (a row stays while its picture holds: slide 7) */
  const CAP={6:{0:0,1:1,2:2,3:3,5:4,6:5,7:6},7:{1:0,2:1,3:1,4:1,5:1},8:{1:0,2:1,3:2,4:3},9:{0:0,1:2},10:{1:0,3:1,4:2},11:{1:1},12:{0:0,2:1,4:2},15:{0:0,1:1,2:2},16:{1:0,2:1,3:2,4:4,6:6,9:7},17:{0:0,1:1,3:2,4:3,5:4,6:5},18:rg(0,4)};
  /* the model caption in the band (plan section 3, capk: none on the curves but the odd salts, none on seed) */
  const MCAP={6:[0,1,2,3,5,6,7],9:[1],16:[1,2,3,4,6,9],17:[0,1,3],18:rg(0,4)};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===69&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`every check that stands alone (${CHECK.length}) is a unit on its question frame and its answer frame, with no animation unit`,CHECK.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&!has(s,q,r=>r.kind==='animation')))],
  ['the side checks of slides 8, 10 and 11: the check and its graph are units on the question frame and the answer frame',SIDE.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&anim(s,q,sid(s)+'-sim')&&part(s,q,'the graph')))],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))],
  ['the model caption in the band is a unit on every frame that shows it, and nowhere else',Object.entries(MCAP).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))&&rec.filter(r=>r.kind==='caption').length===Object.values(MCAP).reduce((a,v)=>a+v.length,0)],
  ['slides 2 and 3: the band card with the picture on every frame; slide 3 the prediction card (frame 2), the TPWD card (3) and the driving question (4)',rg(0,4).every(f=>kind(2,f,'card','s02-band'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))&&kind(3,2,'card')&&kind(3,3,'card','s03-tp')&&kind(3,4,'prompt','s03-dq')],
  ['slide 4: each Predict now question a check unit on its frame, with the scale',rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))],
  ['slide 5: the two target cards, each of the seven word cards (two a frame, then the seventh) and the color legend',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&[5,6].every(f=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w7'&&r.fill>=.6))&&kind(5,6,'legend','s05-leg')],
  ['slide 7: the three beakers, each a sub-unit from the drop; the summary table its three rows (frame 8)',all(7,rg(1,5),['beaker A','beaker B','beaker C'])&&rows(7,8,'s07-tbl')===3],
  ['slide 13: each row of the summary a unit from its press (row k from frame k minus 1); the write card on frame 5; the graph and the curve on every frame',rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')&&all(13,rg(0,5),['the graph','the KNO₃ curve'])&&all(13,rg(0,4),['a point'])],
  ['slide 14: each warm-up row is a unit (3) on every frame; the notebook card from frame 1',rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the steps card (frames 0 to 4), the I do card (1 to 4), the we do card (3 and 4); each you-do row a unit (3) on frames 5 to 9',rg(0,4).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))&&rg(5,9).every(f=>rows(19,f,'s19-ydt')===3)],
  ['the sub-units: slide 2 the bus and the stop; slide 3 the pond; slide 6 the beaker and the spoon with the sugar, then the beaker with the solid up close',
    all(2,rg(0,4),['the bus','the stop'])&&all(3,[0,1],['the pond'])&&all(6,rg(0,3),['the beaker and the spoon','the sugar'])&&all(6,[5,6,7],['the beaker','the solid up close'])],
  ['the sub-units of the curves: the graph on every frame; the curve that is read; a reading with its guide lines',
    all(8,[1,2,3,4,6,7],['the graph'])&&all(8,[3,4,6,7],['the KNO₃ curve'])&&all(8,[4,6,7],['the NaCl curve'])&&all(8,[3,4],['a reading'])&&all(9,[0,1],['the graph'])&&all(9,[1],['the Na₂SO₄ curve','the Ce₂(SO₄)₃ curve','a reading'])
    &&all(10,[1,3,4,5,6],['the graph','the KCl curve','the NaCl curve','the NH₄Cl curve'])&&all(10,[1,3,4],['a reading'])&&all(11,[1,3,4],['the graph','the KNO₃ curve','the NaNO₃ curve','a reading'])
    &&all(15,rg(0,2),['the graph','the KNO₃ curve','a reading','the beaker'])&&all(19,rg(0,4),['the graph','a reading'])&&all(19,rg(0,2),['the NH₄Cl curve'])&&all(19,[3,4],['the KCl curve'])],
  ['the sub-units: slide 12 the mixture, then the two flasks (no solid, solid at the bottom); slide 16 the pouch and its readings, then the pouch in boiling water; slide 17 the oxygen readings, the two beakers, the glass; slide 18 the pond and its oxygen bar',
    all(12,[0,2,4],['the graph','the KCl curve'])&&all(12,[0,2],['the mixture'])&&all(12,[4],['no solid','solid at the bottom'])&&all(16,[1,2,3,4,6],['the pouch','the readings'])&&all(16,[9],['the pouch in boiling water','the readings'])
    &&all(17,[0,1],['the graph','0 °C'])&&all(17,[1],['30 °C'])&&all(17,[3],['cold water','warm water'])&&all(17,[4,5,6],['the glass'])&&all(18,rg(0,4),['the pond','the oxygen bar'])],
  ['every checkpoint: its read, think, talk and write cards in turn, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5; slide 24 its three answers, its claim and its sample; slide 25 its scale and four targets',
    [21,22,23].every(s=>kind(s,0,'card','s'+s+'-read')&&kind(s,1,'card','s'+s+'-think')&&kind(s,2,'card','s'+s+'-talk')&&rg(3,5).every(f=>kind(s,f,'card','s'+s+'-write'))&&rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')&&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)],
  ['slide 1: the driving question and the keys card; slide 26: the three mission cards',kind(1,0,'prompt')&&kind(1,0,'r800')&&cnt(26,0,r=>r.kind==='card'&&r.id==='mission card'&&r.fill>=.6)===3]];};
