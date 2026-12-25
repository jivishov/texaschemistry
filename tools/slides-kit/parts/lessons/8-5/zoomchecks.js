// Lesson 8.5: the explicit zoom checks, run by audits/zoom.js after its generic checks (8.3's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Every slide carries at most one host. On the cover frames (a rule card, a card, a check that stands
// alone, the driving question) the host is hidden and the cover is the unit. Slides 7 to 9 hold Table 4.1 in HTML: each row a unit,
// the band's line under it a unit, and on the check frames the kept rows and the check. The unit names are those of sims.html
// (meta().units), read from a zoom run.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':[0,1]},6:{'s06-sim':[0,1,2,4]},10:{'s10-sim':rg(1,4)},11:{'s11-sim':rg(0,2)},12:{'s12-sim':rg(1,4)},13:{'s13-sim':rg(0,4)},
  15:{'s15-sim':[0,4]},16:{'s16-sim':[0]},17:{'s17-sim':[0,1,5]},18:{'s18-sim':[2,3,4,5,7,8]},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const sid=s=>'s'+String(s).padStart(2,'0'),nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,2,'card','card'],[3,3,'card','s03-tp'],[3,4,'prompt','s03-dq'],[6,3,'rule','s06-rule'],[6,5,'card','s06-c1'],[6,6,'card','s06-c2'],[7,0,'rule','s07-rule'],[7,3,'rule','s07-rule2'],
    [8,0,'rule','s08-rule'],[8,4,'card','s08-c1'],[10,0,'rule','s10-rule'],[10,5,'rule','s10-rule2'],[10,6,'card','s10-c1'],[10,7,'card','s10-e1'],[11,3,'rule','s11-rule'],[11,4,'card','s11-c1'],
    [12,0,'rule','s12-rule'],[12,5,'card','s12-c1'],[15,1,'rule','s15-rule'],[15,2,'card','s15-e1'],[15,3,'card','s15-e1'],[15,5,'card','s15-e1'],[15,6,'rule','s15-rule2'],[15,7,'card','s15-e2'],[15,8,'card','s15-c1'],
    [16,1,'card','s16-c1'],[16,2,'rule','s16-rule'],[16,3,'card','s16-i'],[16,4,'card','s16-i'],[16,5,'card','s16-w'],[16,6,'card','s16-w'],[17,2,'card','s17-e1'],[17,3,'card','s17-e1'],[17,4,'rule','s17-rule'],
    [17,6,'card','s17-c1'],[17,7,'card','s17-c2'],[18,0,'rule','s18-rule'],[18,1,'card','s18-hc'],[18,6,'card','s18-c1'],[18,9,'card','s18-c2']];
  const CHECK=[[6,7],[10,8],[11,5],[12,6],[15,9],[16,7],[17,8],[18,10]],SIDE=[[7,6,2],[8,7,2],[9,6,4]];
  /* the caption row of each picture frame: slide -> frame -> the row shown */
  const CAP={6:{0:0,1:1,2:2,4:3},7:{1:0,2:1,4:2,5:3},8:{1:0,2:1,3:2,5:3,6:4},9:{0:0,1:1,2:2,3:3,4:4,5:5},10:{1:0,2:1,3:2,4:3},11:{0:0,1:1,2:2},12:{1:0,2:1,3:2,4:3},15:{0:0,4:1},16:{0:0},17:{0:0,1:1,5:2},
    18:{2:0,3:1,4:2,5:3,7:4,8:5}};
  /* the model caption under the band, one unit a line (slide 13's two lines in its picture column) */
  const MCAP={6:[0,1,2,4],10:rg(1,4),11:rg(0,2),12:rg(1,4),13:rg(0,4),15:[0,4],16:[0],18:[2,3,4,5,7,8]},nM=Object.entries(MCAP).reduce((a,[s,v])=>a+v.length*(s==='13'?2:1),0);
  /* Table 4.1 on slides 7 to 9: the rows shown on each frame (7 on the picture frames of slides 7 and 8, 5 on slide 9, the kept rows on the check frames) */
  const T41={7:[[[1,2,4,5],7],[[6,7],2]],8:[[[1,2,3,5,6],7],[[7,8],2]],9:[[rg(0,5),5],[[6,7],4]]};
  const SOAP=['soap pair 1','soap pair 2','soap pair 3','soap pair 4'];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===44&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`every check that stands alone (${CHECK.length}) is a unit on its question frame and its answer frame, with no animation unit and no table row`,CHECK.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&!has(s,q,r=>r.kind==='animation'||r.kind==='row')))],
  ['the checks of slides 7, 8 and 9 stand under Table 4.1: the check and each kept row (2, 2 and 4) are units on the question frame and the answer frame',SIDE.every(([s,f,n])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&rows(s,q,sid(s)+'-tbl')===n))],
  ['Table 4.1: each row a unit on every frame that shows the table (7 rows on slides 7 and 8, 5 on slide 9; the kept rows on the check frames)',Object.entries(T41).every(([s,v])=>v.every(([fs,n])=>fs.every(f=>rows(+s,f,sid(s)+'-tbl')===n)))],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))],
  [`the model caption under the band is a unit on every frame that shows it, and nowhere else (${nM})`,Object.entries(MCAP).every(([s,v])=>v.every(f=>cnt(+s,f,r=>r.kind==='caption'&&r.fill>=.6)===(s==='13'?2:1)))&&rec.filter(r=>r.kind==='caption').length===nM],
  ['slide 1: the driving question and the keys card; slides 2 and 3: the band card with the picture on every frame',kind(1,0,'prompt')&&kind(1,0,'r800')&&rg(0,4).every(f=>kind(2,f,'card','s02-band'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))],
  ['slide 4: each Predict now question a check unit on its frame, with the scale; slide 24: its three answers with the hands-up line',rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))&&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))],
  ['slide 5: the two target cards, the eight word cards two a frame, the color legend with the last two',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4,5].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&kind(5,6,'legend','s05-leg')&&kind(5,6,'wcard','s05-w7')],
  ['slide 9: the formula card beside the table on every picture frame',rg(0,5).every(f=>kind(9,f,'card','s09-fc'))],
  ['slide 13: each step of the chain a unit from its press (step k from frame k minus 1); the write card on frame 5; slide 14: the three warm-up rows on every frame, the notebook card from frame 1',
    rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')&&rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the steps card (frame 0), the I do card (1, 2), the we do card (3, 4), the road on frames 0 to 4; the you do: the steps card and each row a unit (3) on frames 5 to 9',
    kind(19,0,'card','s19-steps')&&[1,2].every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))&&all(19,rg(0,4),['the road','the values'])&&rg(5,9).every(f=>kind(19,f,'card','s19-steps2')&&rows(19,f,'s19-ydt')===3)],
  ['the sub-units: slide 2 the stairs, the post, then the riders; slide 3 the bathtub, then the water heater; slide 6 the three tubes and 25 °C, then the amounts',
    all(2,rg(0,4),['the stairs and the sign','the height post'])&&all(2,rg(1,4),['the three riders'])&&all(3,[0,1],['the bathtub'])&&part(3,1,'the water heater')
    &&all(6,[0,1,2,4],['the sodium chloride tube','the calcium sulfate tube','the silver chloride tube','25 °C'])&&part(6,4,'the amounts')],
  ['the sub-units of the mixings: the two solutions, then the mixture, the ions and the chips (slides 10, 11, 13, 15); slide 12 the plate and its rows and columns, then the chips',
    all(10,[1,2],['the silver nitrate solution','the potassium chloride solution'])&&all(10,[3],['the mixture','the Ag⁺ and Cl⁻ ions','the chips'])&&all(10,[4],['the mixture','the solid: Ag⁺ and Cl⁻','the chips'])
    &&all(11,[0,1],['the calcium chloride solution','the sodium nitrate solution'])&&all(11,[2],['the mixture: no solid','the chips'])&&all(13,rg(0,4),['the mixture','the solid: Ag⁺ and Cl⁻','the chips'])
    &&all(15,[0,4],['the mixture','the solid: Ag⁺ and Cl⁻','the chips'])&&all(12,rg(1,4),['the well plate','the rows and the columns'])&&all(12,[3,4],['the chips'])],
  ['the sub-units: slide 16 the block and the radii; slide 17 the funnel and the flask, the balance, then the road and its values; slide 18 the four soap pairs and the chip, then the water heater',
    all(16,[0],['the block of silver chloride','the radii'])&&all(17,[0,1],['the funnel and the flask'])&&part(17,1,'the balance')&&all(17,[5],['the road','the values'])
    &&all(18,rg(2,5),SOAP)&&all(18,[2,3,5],['the chip'])&&all(18,[7,8],['the water heater'])&&part(18,8,'the chip')],
  ['slide 20: the prompt, the rail and the five steps on every frame',rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&cnt(20,f,r=>r.kind==='li'&&r.fill>=.6)===5)],
  ['every checkpoint: its read, think, talk and write cards in turn, its prompt on frames 0 to 4, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5',
    [21,22,23].every(s=>kind(s,0,'card','s'+s+'-read')&&kind(s,1,'card','s'+s+'-think')&&kind(s,2,'card','s'+s+'-talk')&&rg(3,5).every(f=>kind(s,f,'card','s'+s+'-write'))&&rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))
      &&!has(s,5,r=>r.kind==='prompt')&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))],
  ['slide 24: the driving question and the rail from frame 3, the frames card (3 to 7), the self-check (6, 7), the samples (7, then 8); slide 25 its scale and four targets; slide 26 the three mission cards and the Next card',
    rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))&&[6,7].every(f=>kind(24,f,'card','s24-check'))&&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')
    &&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)&&cnt(26,0,r=>r.kind==='card'&&r.id==='mission card'&&r.fill>=.6)===3&&kind(26,0,'card','card')]];};
