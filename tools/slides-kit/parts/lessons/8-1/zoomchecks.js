// Lesson 8.1: the explicit zoom checks, run by audits/zoom.js after its two generic checks (7.1's shape). rec: one row per zoomed state
// {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides from 1, frames from 0, as
// gen_slides.py numbers them. Slide 12 carries two hosts (the crystal s12-sim and the 3D shells s12-sim2). On the cover frames (a card,
// a rule card, a check that stands alone, the driving question) every host is hidden and the cover card is the unit.
// Written without a browser: the unit names are those of sims.html; the fills (0.6 or more) were never measured.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,3)},6:{'s06-sim':[0,1,2,4]},8:{'s08-sim':rg(0,4)},9:{'s09-sim':[1,2,3]},10:{'s10-sim':[0,2,3,4,5]},11:{'s11-sim':rg(0,4)},12:{'s12-sim':rg(0,3),'s12-sim2':[5,6]},
  13:{'s13-sim':rg(0,5)},15:{'s15-sim':rg(0,3)},16:{'s16-sim':[0,1,2,4,5,6,10]},17:{'s17-sim':rg(0,4)},18:{'s18-sim':rg(0,2)},19:{'s19-sim':rg(0,4)}};
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l))),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[3,4,'prompt','s03-dq'],[3,5,'prompt','s03-dq'],[6,3,'rule','s06-rule'],[6,5,'card','s06-c1'],[8,5,'rule','s08-rule'],[9,0,'card','s09-c1'],[9,4,'rule','s09-rule'],[9,5,'card','s09-c2'],[10,1,'card','s10-c1'],[10,6,'rule','s10-rule'],
    [11,5,'rule','s11-rule'],[11,6,'card','s11-c1'],[12,4,'rule','s12-rule'],[12,7,'prompt','s12-pr'],[12,8,'card','s12-c1'],[15,4,'card','s15-c1'],[15,7,'card','s15-c2'],[16,3,'card','s16-c1'],[16,7,'rule','s16-rule'],[16,11,'card','s16-c2'],
    [17,5,'rule','s17-rule'],[17,6,'card','s17-c1'],[18,3,'card','s18-c1'],[18,6,'rule','s18-rule'],[18,7,'card','s18-c2']];
  const CHECK=[[6,6],[7,5],[8,6],[9,6],[10,7],[11,7],[12,9],[15,5],[16,8],[17,7],[18,4]],sid=s=>'s'+String(s).padStart(2,'0');
  /* the caption row of each picture frame: slide -> the row's number on each frame of its host */
  const CAP={6:{0:0,1:1,2:2,4:3},8:{0:0,1:1,2:2,3:3,4:4},9:{1:0,2:1,3:2},10:{0:0,2:1,3:2,4:3,5:4},11:{0:0,1:1,2:2,3:3,4:4},12:{0:0,1:1,2:2,3:3,5:4,6:5},15:{0:0,1:1,2:2,3:3},16:{0:0,1:1,2:2,4:3,5:4,6:5,10:6},17:{0:0,1:1,2:2,3:3,4:4},18:{0:0,1:1,2:2}};
  const MCAP={8:rg(0,4),9:[1,2,3],10:[0,2,3,4,5],11:rg(0,4),12:rg(0,3),15:rg(0,3),16:[0,1,2,4,5,6,10],17:rg(0,4)};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===68&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the ${COVER.length} cover frames; the cover card is a unit there`,COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['every check is a unit on its question frame and its answer frame, with no animation unit',CHECK.every(([s,f])=>[f,f+1].every(q=>kind(s,q,'check',sid(s)+'-check')&&!has(s,q,r=>r.kind==='animation'))),],
  ['the caption row of each picture frame is a unit',Object.entries(CAP).every(([s,o])=>Object.entries(o).every(([f,k])=>kind(+s,+f,'caprow',sid(s)+'-p'+k)))],
  ['the model caption in the band is a unit on every frame that shows it',Object.entries(MCAP).every(([s,v])=>v.every(f=>kind(+s,f,'caption')))],
  ['slide 5: the two target cards, each of the eight word cards (two a frame) and the color legend',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&[2,3,4,5].every(f=>[1,2].every(k=>has(5,f,r=>r.kind==='wcard'&&r.id==='s05-w'+((f-2)*2+k)&&r.fill>=.6)))&&kind(5,6,'legend','s05-leg')],
  ['slide 7: each table row a unit from its press (1, 2, 3, 3, 4, then all 5 on the last frame); the prediction on frame 3 only',[[0,1],[1,2],[2,3],[3,3],[4,4],[7,5]].every(([f,n])=>rows(7,f,'s07-tl')===n)&&kind(7,3,'prompt','s07-pr')&&![0,1,2,4,7].some(f=>kind(7,f,'prompt','s07-pr'))],
  ['slide 13: each step of the chain a unit from its press (row k from frame k minus 1); the write card on frame 5, the chain gone',rg(0,4).every(f=>rows(13,f,'s13-tbl')===f+1)&&rows(13,5,'s13-tbl')===0&&kind(13,5,'card','s13-w')&&all(13,rg(0,5),['the sodium ion and its waters','the chloride ion and its waters'])],
  ['slide 14: each warm-up row is a unit (3) on every frame; the notebook card from frame 1',rg(0,4).every(f=>rows(14,f,'s14-tbl')===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: the steps card (frames 0 to 4), the I do card (1 to 4), the we do card (3 and 4); each you-do row a unit (3) on frames 5 to 9',rg(0,4).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&[3,4].every(f=>kind(19,f,'card','s19-w'))&&rg(5,9).every(f=>rows(19,f,'s19-ydt')===3)],
  ['the sub-units: slide 6 the beaker and the spoon, then the names; slide 8 the molecule and its facts; slide 9 the two molecules; slide 10 the molecule with its neighbors and the count',
    all(6,[0],['the beaker of water','the spoon'])&&all(6,[4],['the names'])&&all(8,rg(0,4),['the water molecule','the facts'])&&all(9,[1,2,3],['water','carbon dioxide'])&&all(10,[2,3,4,5],['the molecule and its four neighbors','the count'])],
  ['the sub-units: slide 11 the crystal and, from the water on, the sodium ion with it; slide 12 the chloride ion with its water, then each ion with its six molecules and the distances',
    all(11,rg(0,4),['the salt crystal'])&&all(11,rg(1,4),['the sodium ion and the water'])&&all(12,rg(0,3),['the chloride ion and the water'])&&all(12,[5,6],['the ion and its six water molecules','the distances'])],
  ['the sub-units: slide 15 the sugar crystal, then the large molecule; slide 16 the tubes; slide 17 the balance; slide 18 the three cylinders',
    all(15,[0,1,2],['the sugar crystal'])&&all(15,[3],['the sugar molecule'])&&all(16,[2],['the two layers'])&&all(16,[6],['iodine in water','iodine in hexane'])&&all(17,rg(0,4),['the balance'])&&all(18,rg(0,2),['the first cylinder','the second cylinder','the third cylinder'])],
  ['every checkpoint: its prompt on frames 0 to 4, its rail on every frame, the self-check card on frames 4 and 5 and the sample on frame 5; slide 24 its three answers; slide 25 its scale and four targets',
    [21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1)))&&rg(0,4).every(f=>kind(25,f,'scale')&&cnt(25,f,r=>r.kind==='li'&&r.fill>=.6)===4)]];};
