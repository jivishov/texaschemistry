// Lesson 8.6: the explicit zoom checks, run by audits/zoom.js after its generic checks (8.3's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Every slide carries at most one host. On the cover frames (a rule card, a card, a we-do prompt, a check
// that stands alone, the driving question) the host is hidden and the cover is the unit; on slide 11 the flask-reading check stands in
// the side column beside the magnified neck, so both are units there. The unit names are those of sims.html (meta().units), read from
// a zoom run.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,6)},3:{'s03-sim':[0,2]},6:{'s06-sim':[0,4,5,6,7]},7:{'s07-sim':[0,2,3]},8:{'s08-sim':[0,1,3]},9:{'s09-sim':rg(1,3)},10:{'s10-sim':rg(1,3)},
  11:{'s11-sim':[0,...rg(2,9)]},12:{'s12-sim':[0,1,2,4]},13:{'s13-sim':rg(0,5)},15:{'s15-sim':[1,2,4,5]},16:{'s16-sim':[0,1,3,4,5]},17:{'s17-sim':[0,1,2,4,5,6]},
  18:{'s18-sim':[0,2,3,4,6,11]},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,1,'card','s03-tp'],[3,3,'card'],[3,4,'prompt','s03-dq'],[6,1,'card','s06-c1'],[6,2,'rule','s06-rule'],[6,3,'rule','s06-rule2'],[7,1,'card','s07-c1'],[7,4,'card','s07-c2'],
    [7,5,'card','s07-wd'],[7,6,'card','s07-wd'],[8,2,'rule','s08-rule'],[8,4,'card','s08-c1'],[8,5,'card','s08-wd'],[8,6,'card','s08-wd'],[9,0,'rule','s09-rule'],[9,4,'card','s09-c1'],
    [10,0,'card','s10-c1'],[10,4,'rule','s10-rule'],[10,5,'card','s10-c2'],[10,6,'card','s10-c3'],[11,1,'rule','s11-rule'],[12,3,'card','s12-c1'],[12,8,'card','s12-c2'],
    [15,0,'rule','s15-rule'],[15,3,'rule','s15-rule2'],[15,6,'card','s15-c1'],[16,2,'rule','s16-rule'],[17,3,'rule','s17-rule'],[17,7,'card','s17-c1'],[17,8,'card','s17-c2'],
    [18,1,'card','s18-c1'],[18,5,'rule','s18-rule'],[18,9,'prompt','s18-pa'],[18,10,'rule','s18-rule2']];
  const sid=s=>'s'+String(s).padStart(2,'0');
  const CHECK=[[6,8],[7,7],[8,7],[9,5],[10,7],[11,10,'s11k-check'],[12,6],[15,7],[16,6],[17,9],[18,7]],SIDE=[[11,6]];
  /* the caption row of each picture frame: slide -> frame -> the row shown */
  const CAP={6:{0:0,4:1,5:2,6:3,7:4},7:{0:0,2:1,3:2},8:{0:0,1:1,3:2},9:{1:0,2:1,3:2},10:{1:0,2:1,3:2},11:{0:0,2:1,3:2,4:3,5:4,8:5,9:6},12:{0:0,1:1,2:2,4:3},
    15:{1:0,2:1,4:2,5:3},16:{0:0,1:1,3:2,4:3,5:4},17:{0:0,1:1,2:2,4:3,5:4,6:5},18:{0:0,2:1,3:2,4:3,6:4,11:5}};
  /* the model caption in the band (plan section 3), and the side column's on slide 11's flask-reading check */
  const MCAP={6:[0],8:[0,1,3],9:rg(1,3),10:rg(1,3),11:[0,2,3,4,5,8,9],12:[2,4],13:rg(0,5),15:[1,2,4,5],16:[0,1,3,4,5],17:[0,1,2,4,5,6],18:[0,2,3,4,6,11]},MSIDE={11:[6,7]};
  const nM=Object.values(MCAP).concat(Object.values(MSIDE)).reduce((a,v)=>a+v.length,0);
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===71&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`every check that stands alone (${CHECK.length}) is a unit on its question frame and its answer frame, with no animation unit`,CHECK.every(([s,f,id])=>[f,f+1].every(q=>kind(s,q,'check',id||sid(s)+'-check')&&!has(s,q,r=>r.kind==='animation')))],
  ['the side check of slide 11: the check, the flask with its magnified neck and the side caption are units on the question frame and the answer frame',SIDE.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&anim(s,q,sid(s)+'-sim')&&part(s,q,'the flask')&&part(s,q,'the neck, magnified')&&kind(s,q,'caption',sid(s)+'-side-m0')))],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))&&rec.filter(r=>r.kind==='caprow').length===Object.values(CAP).reduce((a,o)=>a+Object.keys(o).length,0)],
  ['the model caption in the band is a unit on every frame that shows it, and nowhere else',Object.entries(MCAP).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))&&Object.entries(MSIDE).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))&&rec.filter(r=>r.kind==='caption').length===nM],
  ['slides 2 and 3: the band card with the picture on every frame; slide 3 the source card (frame 1), the prediction card (3) and the driving question (4)',rg(0,6).every(f=>kind(2,f,'card','s02-band'))&&[0,2].every(f=>kind(3,f,'card','s03-band'))&&kind(3,1,'card','s03-tp')&&kind(3,3,'card')&&kind(3,4,'prompt','s03-dq')],
  ['slide 4: each Predict now question a check unit on its frame, with the scale',rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))],
  ['slide 5: the two target cards, each of the eight word cards (two a frame) and the color legend',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&[5,6].every(f=>['s05-w7','s05-w8'].every(id=>has(5,f,r=>r.kind==='wcard'&&r.id===id&&r.fill>=.6)))&&kind(5,6,'legend','s05-leg')],
  ['slide 12: the table its two rows (frame 5); slide 13: each row of the summary a unit from its press (row k from frame k minus 1), the write card on frame 5, the flask on every frame',
    rows(12,5,'s12-tbl')===2&&!has(12,5,r=>r.kind==='animation')&&rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')&&all(13,rg(0,5),['the flask'])],
  ['slide 14: each warm-up row is a unit (3) on every frame; the notebook card from frame 1',rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the steps card (frames 0 to 4), the I do card (1 to 4), the we do card (3 and 4); each you-do row a unit (3) on frames 5 to 9, the picture hidden',
    rg(0,4).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))&&rg(5,9).every(f=>rows(19,f,'s19-ydt')===3&&!has(19,f,r=>r.kind==='animation'))],
  ['the sub-units of the pail, the wells and the flasks: slide 2 the buckets; slide 3 the wells, then the standards and the well water; slide 6 the two pails, then the 1 L flask and the 500.0 mL flask',
    all(2,rg(0,6),['the small bucket','the big bucket'])&&all(2,rg(3,6),['the second big bucket'])&&all(3,[0],['the 48 wells','16 of 48'])&&all(3,[2],['1.00 mg/L','2.00 mg/L','4.00 mg/L','the well water'])
    &&all(6,[0],['dilute','concentrated'])&&all(6,rg(4,7),['the 1 L flask'])&&all(6,rg(5,7),['the 500.0 mL flask'])],
  ['the sub-units of the bench: slide 7 the flask and its chips; slides 8 to 10 the balance and the flask, the conversion, the crystals; slide 11 the beaker, the balance, the flask and its magnified neck',
    all(7,[0,2,3],['the flask and its chips'])&&all(8,[0,1,3],['the balance','the flask'])&&all(8,[3],['grams to moles'])&&all(9,rg(1,3),['the balance','the flask and its goal'])
    &&all(10,rg(1,3),['the balance','the flask and its goal','the crystals','MgSO₄ alone'])&&all(10,[3],['MgSO₄ alone: 1.50 g'])
    &&all(11,[0],['the beaker'])&&all(11,[0,...rg(2,9)],['the flask'])&&all(11,[2,3],['the balance'])&&all(11,rg(5,8),['the neck, magnified'])],
  ['the sub-units of the kilogram: slide 12 the sodium chloride and the beaker of water, the volume and the molarity, then the 1 L flask',
    all(12,rg(0,2),['the sodium chloride'])&&all(12,[0,1,2,4],['the beaker of water'])&&all(12,[2,4],['the volume and the molarity'])&&all(12,[4],['the 1 L flask'])],
  ['the sub-units of the ions: slide 15 the compound, Na⁺ and SO₄²⁻, the equation and the scale, then all ions; slide 16 Al³⁺ and Cl⁻, then NH₄⁺, SO₄²⁻ and all ions',
    all(15,[1,2,4,5],['the compound','Na⁺','SO₄²⁻','the equation','the scale'])&&all(15,[5],['all ions'])&&all(16,[0,1,3,4,5],['the compound','the equation','the scale'])&&all(16,[0,1],['Al³⁺','Cl⁻'])&&all(16,rg(3,5),['NH₄⁺','SO₄²⁻','all ions'])],
  ['the sub-units of the dilutions: slide 17 the sketch before and after, then the stock, the flask and the numbers; slide 18 the stock, the 100 mg/L flask and its pipette, the three standards and their pipettes, then the acid into water; slide 19 the stock and the two flasks',
    all(17,rg(0,2),['the sketch','before'])&&all(17,[2],['after'])&&all(17,rg(4,6),['the stock','the flask','the volumes and molarities'])
    &&all(18,[0,2,3,4,6],['the stock'])&&all(18,[2,3,4,6],['the 100 mg/L flask','10.0 mL'])&&all(18,[2],['a factor of 10'])&&all(18,[3,4,6],['1.00 mg/L','1.00 mL','2.00 mg/L','2.00 mL','4.00 mg/L','4.00 mL'])
    &&all(18,[11],['the flask and the pipette','acid into water'])&&all(19,rg(0,4),['the stock'])&&all(19,rg(0,2),['the flask, the pipette and the goal'])&&all(19,[3,4],['the 100.0 mL flask','the 250.0 mL flask','10.00 mL','10.00 mL, again'])],
  ['slide 20: the routine prompt, its rail and its five steps on every frame',rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(k=>has(20,f,r=>r.kind==='li'&&r.id==='s20-s'+k&&r.fill>=.6)))],
  ['every checkpoint: its read, think, talk and write cards in turn, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5; slide 24 its three answers, its prompt and frames, its self-check and its three samples; slide 25 its scale and four targets',
    [21,22,23].every(s=>kind(s,0,'card','s'+s+'-read')&&kind(s,1,'card','s'+s+'-think')&&kind(s,2,'card','s'+s+'-talk')&&rg(3,5).every(f=>kind(s,f,'card','s'+s+'-write'))&&rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,9).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail'))&&rg(3,7).every(f=>kind(24,f,'card','s24-fr'))&&[6,7].every(f=>kind(24,f,'card','s24-check'))
    &&kind(24,7,'card','s24-sample')&&kind(24,8,'card','s24-sample2')&&kind(24,9,'card','s24-sample3')&&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)],
  ['slide 1: the driving question and the keys card; slide 26: the three mission cards and the next-lesson card',kind(1,0,'prompt')&&kind(1,0,'r800')&&cnt(26,0,r=>r.kind==='card'&&r.id==='mission card'&&r.fill>=.6)===3&&kind(26,0,'card','card')]];};
