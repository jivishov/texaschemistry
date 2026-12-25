// Lesson 8.4: the explicit zoom checks, run by audits/zoom.js after its generic checks (8.3's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill and the rest}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Every slide carries at most one host. On the cover frames (a rule card, a card, a table, a check that
// stands alone) the host is hidden and the cover is the unit. The unit names are those of sims.html (meta().units).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':[0,2]},6:{'s06-sim':[1,4]},7:{'s07-sim':rg(0,2)},8:{'s08-sim':rg(0,2)},9:{'s09-sim':rg(0,3)},10:{'s10-sim':[1]},11:{'s11-sim':rg(1,4)},
  12:{'s12-sim':[0,1,5,7]},13:{'s13-sim':rg(0,5)},15:{'s15-sim':[0,1,2,3,7,8]},16:{'s16-sim':[0,1,2,4,5,8,9]},17:{'s17-sim':[1,2,3,4,6,7]},18:{'s18-sim':rg(0,2)},19:{'s19-sim':rg(0,9)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[6,0,'rule','s06-rule'],[6,5,'card','s06-c1'],[6,6,'rule','s06-rule2'],[7,3,'rule','s07-rule'],[7,6,'card','s07-c1'],[8,3,'rule','s08-rule'],[8,4,'card','s08-c1'],
    [9,4,'rule','s09-rule'],[9,5,'card','s09-c1'],[9,6,'card','s09-c2'],[10,0,'rule','s10-rule'],[10,2,'card','s10-c1'],[10,3,'card','s10-c1'],[10,4,'card','s10-c1'],[11,0,'rule','s11-rule'],[11,5,'rule','s11-rule2'],
    [11,6,'card','s11-c1'],[12,2,'card','s12-i'],[12,3,'card','s12-i'],[12,4,'card','s12-i'],[12,6,'card','s12-c1'],[12,8,'card','s12-w'],[12,9,'card','s12-w'],[12,10,'card','s12-c2'],[15,4,'rule','s15-rule'],
    [15,5,'card','s15-c1'],[15,6,'card','s15-c1'],[16,3,'rule','s16-rule'],[16,10,'card','s16-c1'],[17,0,'rule','s17-rule'],[17,8,'rule','s17-rule2'],[18,3,'rule','s18-rule'],[18,4,'card','s18-c1'],[18,7,'card','s18-c2']];
  const CHECK=[[6,2,'s06'],[7,4,'s07'],[8,5,'s08'],[9,7,'s09'],[10,5,'s10'],[11,7,'s11'],[12,11,'s12'],[15,9,'s15'],[16,6,'s16'],[16,11,'s16b'],[17,9,'s17'],[18,5,'s18']],sid=s=>'s'+String(s).padStart(2,'0');
  /* the caption row of each picture frame: slide -> frame -> the row shown */
  const CAP={6:{1:0,4:1},7:{0:0,1:1,2:2},8:{0:0,1:1,2:2},9:{0:0,1:1,2:2,3:3},10:{1:0},11:{1:0,2:1,3:2,4:3},12:{0:0,1:1,5:2,7:3},15:{0:0,1:1,2:2,3:3,7:4,8:5},16:{0:0,1:1,2:2,4:3,5:4,8:5,9:6},
    17:{1:0,2:1,3:2,4:3,6:4,7:5},18:{0:0,1:1,2:2}};
  /* the model caption (plan section 4): every particle sketch, the pieces, the traces but the tea glasses alone (two lines, one unit:
     the group in the band of slides 15 and 16 and under slide 19's chart), the repeats; none on the towels' band, the tea, the cube or
     the beakers' plan */
  const MCAP={6:[1,4],7:rg(0,2),8:rg(0,2),9:rg(0,3),10:[1],15:[1,2,3,7,8],16:[0,1,2,4,5,8,9],18:[2],19:rg(0,9)};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===67&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there; slide 17's variables table its three rows (frame 5)`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))
    &&rows(17,5,'s17-tbl')===3&&!has(17,5,r=>r.kind==='animation')],
  [`every check stands alone (${CHECK.length}, two on slide 16): a unit on its question frame and its answer frame, with no animation unit`,CHECK.every(([s,f,p])=>[f,f+1].every(q=>kind(s,q,'check',p+'-check')&&!has(s,q,r=>r.kind==='animation')&&cnt(s,q,r=>r.kind==='check')===1))],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))],
  ['the model caption is a unit on every frame that shows it, and nowhere else; the two lines of the traces one unit (slides 15, 16 and 19)',Object.entries(MCAP).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))
    &&[15,16,19].every(s=>MCAP[s].every(f=>kind(s,f,'caption','capgrp')))&&rec.filter(r=>r.kind==='caption').length===Object.values(MCAP).reduce((a,v)=>a+v.length,0)],
  ['slides 2 and 3: the band card with the picture on every frame that shows it; slide 3 the prediction card (frame 1), the CK-12 card (3), the two questions (4) and the driving question (5)',
    rg(0,5).every(f=>kind(2,f,'card','s02-band'))&&[0,2].every(f=>kind(3,f,'card','s03-band'))&&kind(3,1,'card')&&kind(3,3,'card','s03-tp')&&kind(3,4,'card','s03-tq')&&kind(3,5,'prompt','s03-dq')],
  ['slide 4: each Predict now question a check unit on its frame, with the scale',rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))],
  ['slide 5: the two target cards, each of the seven word cards (two a frame, then the seventh) and the color legend',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&[5,6].every(f=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w7'&&r.fill>=.6))&&kind(5,6,'legend','s05-leg')],
  ['slide 13: each row of the chain a unit from its press (row k from frame k minus 1); the write card on frame 5; the two cubes and the same mass on every frame',rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')&&all(13,rg(0,5),['1 cm cube','cut into 1 mm cubes','the same mass'])],
  ['slide 14: each warm-up row is a unit (3) on every frame; the notebook card from frame 1',rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the steps card (frames 0 to 9), the I do card (1 to 9), the we do card (5 to 9); each you-do row a unit (3) on frames 10 to 14, with no animation unit',rg(0,9).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,9).every(f=>kind(19,f,'card','s19-i'))&&rg(5,9).every(f=>kind(19,f,'card','s19-w'))
    &&rg(10,14).every(f=>rows(19,f,'s19-ydt')===3&&!has(19,f,r=>r.kind==='animation'))],
  ['the sub-units: slide 2 the two towels and the sun (and "just as wet" while both are); slide 3 the mug and the pitcher; slides 6 to 8 the crystal in water; slide 9 the cube and the grains, then the two beakers; slide 10 the three crystals',
    all(2,rg(0,5),['the open towel','the folded towel','the sun'])&&all(2,[0,1],['just as wet'])&&all(3,[0,2],['the mug of hot tea','the pitcher of iced tea'])&&all(6,[1,4],['the crystal in water'])&&all(7,rg(0,2),['the crystal in water'])&&all(8,rg(0,2),['the crystal in water'])
    &&all(9,[0],['the sugar cube','the granulated sugar','the same mass'])&&all(9,rg(1,3),['the beaker with the sugar cube','the beaker with the granulated sugar','same water, same temperature'])&&all(10,[1],['not stirred','stirred','warmer'])],
  ['the sub-units of the cube: the cube and its numbers on every frame of slides 11 and 12; the new faces once the pieces move apart',all(11,rg(1,4),['the cube','the numbers'])&&all(11,[4],['new faces'])&&all(12,[0,1,5,7],['the cube','the numbers'])],
  ['the sub-units of the traces: the glasses of tea alone first; then the chart, the glasses or jars and the reference lines; on slide 19 the chart and the jar with its lines',
    all(15,[0],['three glasses of tea'])&&all(15,[1,2,3,7,8],['the chart','the three glasses','the reference lines'])&&all(16,[0,1,2,4,5,8,9],['the chart','the jars','the reference lines'])&&all(19,rg(0,9),['the chart','the jar and the lines'])],
  ['the sub-units of the beakers: beaker A and beaker B on every frame; the middle (the rings, then the stopwatches and the time line) from slide 17\'s frame 3',
    all(17,[1,2,3,4,6,7],['beaker A','beaker B'])&&all(17,[3,4,6,7],['the middle'])&&all(18,rg(0,2),['beaker A','beaker B','the middle'])],
  ['every checkpoint: its read, think, talk and write cards in turn, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5; slide 20 its five steps; slide 24 its three answers, its claim and its samples; slide 25 its scale and four targets',
    [21,22,23].every(s=>kind(s,0,'card','s'+s+'-read')&&kind(s,1,'card','s'+s+'-think')&&kind(s,2,'card','s'+s+'-talk')&&rg(3,5).every(f=>kind(s,f,'card','s'+s+'-write'))&&rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&cnt(20,f,r=>r.kind==='li'&&r.fill>=.6)===5)
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))&&rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')
    &&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)],
  ['slide 1: the driving question and the keys card; slide 26: the three mission cards and the Next card',kind(1,0,'prompt')&&kind(1,0,'r800')&&cnt(26,0,r=>r.kind==='card'&&r.id==='mission card'&&r.fill>=.6)===3&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)===4]];};
