// Lesson 11.2: the explicit zoom checks of brief 01 (B10), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 11.1's pattern (parts/lessons/11-1/zoomchecks.js, copied in part and
// adapted). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up.
// Frame numbers are those of gen_slides.py (slides from 1, frames from 0). The frames of an animation slide with every host hidden are
// covers (a check that stands alone, a rule card, a prediction, a Watch, Finish-it or On-your-own card, a card, a table): there the cover
// is the unit. Each animation's sub-units are its own (sims-112 units(), cropped by 6.6's rule; the chem audit checks every crop against
// every label on every frame). Tables zoom row by row (slide 7's and slide 16's tables, the review table of slide 12, the warm-up of
// slide 13, the you-do rows of slide 18).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the frames on which each host shows, and the number of its own sub-units there at least */
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,3)},6:{'s06-sim':[0,4,5,6,7]},7:{'s07-sim':[0,1,3]},8:{'s08-sim':[0,2,6,8]},9:{'s09-sim':[0,5,6]},10:{'s10-sim':[0,2]},
  11:{'s11-sim':[6]},12:{'s12-sim':rg(0,4)},14:{'s14-sim':[0,4]},16:{'s16-sim':[0,4]},17:{'s17-sim':[0,2,6,8,9,11]},18:{'s18-sim':rg(0,7)}};
/* the cover frames: [slide, frames, kind, id] */
const COVER=[[6,[1,2],'check','s06-check'],[6,[3],'rule','s06-rule'],[7,[2],'prompt','s07-pr'],[7,[5],'rule','s07-rule'],
  [8,[1],'prompt','s08-pr'],[8,[3,4],'check','s08-check'],[8,[5],'rule','s08-rule'],[8,[7],'prompt','s08-pr2'],[8,[9],'rule','s08-rule2'],
  [9,[1],'card','s09-c0'],[9,[2,3],'check','s09-check'],[9,[4],'rule','s09-rule'],[9,[7],'card','s09-c1'],
  [10,[1],'prompt','s10-pr'],[10,[3],'rule','s10-rule'],[10,[4,5,6],'card','s10-w'],[10,[7,8],'check','s10-check'],[10,[9,10],'card','s10-f'],[10,[11,12],'card','s10-o'],
  [11,[0,1],'check','s11-check'],[11,[2],'rule','s11-rule'],[11,[3,4,5],'card','s11-w'],[11,[7,8],'card','s11-f'],[11,[9,10],'card','s11-o'],[11,[11],'card','s11-c1'],
  [14,[1,2],'check','s14-check'],[14,[3],'rule','s14-rule'],[14,[5],'card','s14-c1'],[14,[6,7,8],'card','s14-e'],
  [15,[0,1,2,3],'card','s15-w'],[15,[4,5],'card','s15-f'],[15,[6,7],'check','s15-check'],[15,[8,9],'card','s15-o'],
  [16,[1,2],'check','s16-check'],[16,[3],'rule','s16-rule'],[16,[5],'card','s16-e'],[16,[6],'card','s16-c1'],
  [17,[1],'prompt','s17-pr'],[17,[3,4],'check','s17-check'],[17,[5],'rule','s17-rule'],[17,[7],'prompt','s17-pr2'],[17,[10],'prompt','s17-pr3']];
/* the frame's caption row under each picture and the model caption in the band */
const CAPROW={6:[[0,'s06-p0'],[4,'s06-p1'],[5,'s06-p2'],[6,'s06-p3'],[7,'s06-p4']],7:[[0,'s07-p0'],[1,'s07-p1'],[3,'s07-p2']],8:[[0,'s08-p0'],[2,'s08-p1'],[6,'s08-p2'],[8,'s08-p3']],
  9:[[0,'s09-p0'],[5,'s09-p1'],[6,'s09-p2']],10:[[0,'s10-p0'],[2,'s10-p1']],11:[[6,'s11-p0']],14:[[0,'s14-p0'],[4,'s14-p1']],16:[[0,'s16-p0'],[4,'s16-p1']],
  17:[[0,'s17-p0'],[2,'s17-p1'],[6,'s17-p2'],[8,'s17-p3'],[9,'s17-p4'],[11,'s17-p5']]};
const MCAP=[[2,rg(1,4),'s02-band-m0'],[3,rg(0,3),'s03-band-m0'],[6,[0,4,5,6,7],'s06-row-m0'],[7,[0,1,3],'s07-row-m0'],[8,[0,2,6,8],'s08-row-m0'],[9,[0,5,6],'s09-row-m0'],[10,[0,2],'s10-row-m0'],
  [11,[6],'s11-row-m0'],[12,rg(0,4),'s12-cap-m0'],[14,[0,4],'s14-row-m0'],[16,[0,4],'s16-row-m0'],[17,[0,2,6,8,9,11],'s17-row-m0'],[18,rg(0,7),'s18-cap-m0']];
module.exports=(rec,{has,cnt})=>{
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const parts=(s,f,id)=>cnt(s,f,r=>r.kind==='part'&&r.id===id&&r.fill>=.6),rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const out=[];
  out.push([`every frame with a picture zooms to the picture whole, then to each of its own sub-units (${nHF} host-frames)`,
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,fs])=>fs.every(f=>anim(+s,f,id)&&parts(+s,f,id)>=1)))]);
  out.push([`on the covers of the wide slides the cover is the unit: each check, rule card, prediction, Watch, Finish-it and On-your-own card and card zooms whole (${COVER.reduce((a,c)=>a+c[1].length,0)} frames)`,
    COVER.every(([s,fs,k,id])=>fs.every(f=>kind(s,f,k,id)))]);
  out.push(['the caption row under each picture is a unit of its own on its frame',Object.entries(CAPROW).every(([s,L])=>L.every(([f,id])=>kind(+s,f,'caprow',id)))]);
  out.push(['each model caption is a unit of its own on every frame with its picture',MCAP.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)))]);
  out.push(['the hook\'s and the launch\'s lines and their last cards each zoom on their frames',[[2,0,'s02-l0'],[2,1,'s02-l1'],[2,2,'s02-l2'],[2,3,'s02-l3'],[3,0,'s03-l0'],[3,1,'s03-l1'],[3,2,'s03-l2']].every(([s,f,id])=>kind(s,f,'line',id))&&
    has(2,4,r=>r.id==='s02-an'&&r.fill>=.6)&&has(3,3,r=>r.id==='s03-an'&&r.fill>=.6)&&kind(3,4,'prompt','s03-dq')]);
  out.push(['slide 4: each Predict-now card zooms whole',[0,1,2].every(f=>kind(4,f,'check','s04-q'+(f+1)))]);
  out.push(['slide 5: the targets, the nine word cards (three a frame), the legend and the cognate strip each zoom',kind(5,0,'card','s05-ican')&&[1,2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&
    has(5,4,r=>r.id==='s05-leg'&&r.fill>=.6)&&has(5,4,r=>r.id==='s05-cog'&&r.fill>=.6)]);
  out.push(['slide 7\'s table and slide 16\'s table zoom row by row (three rows each)',rows(7,4,'s07-kt')===3&&rows(16,7,'s16-dt')===3]);
  out.push(['slide 12: the review table zooms row by row as its rows appear (1 to 4); the thread, the write row and the sample each zoom',[1,2,3,4].every(f=>rows(12,f,'s12-tbl')===f)&&
    has(12,5,r=>r.id==='s12-th'&&r.fill>=.6)&&has(12,6,r=>/s12-wr|frames|bank/.test(r.id+r.kind)&&r.fill>=.6)&&kind(12,7,'card','s12-sa')]);
  out.push(['slide 13: the questions zoom row by row, the write card with its frames and bank',rows(13,0,'s13-tbl')===3&&has(13,1,r=>r.kind==='card'&&r.fill>=.6)]);
  out.push(['slide 15: the Watch, Finish-it and On-your-own cards and the check zoom whole',[0,1,2,3].every(f=>kind(15,f,'card','s15-w'))]);
  out.push(['slide 18: the steps card, the I do and we do cards beside the picture; the you-do rows one by one on the you do',kind(18,0,'card','s18-steps')&&[1,2,3,4].every(f=>kind(18,f,'card','s18-i'))&&
    [5,6,7].every(f=>kind(18,f,'card','s18-w'))&&[8,9,10,11].every(f=>rows(18,f,'s18-ydt')===3)]);
  out.push(['slides 20 to 22: each prompt and each phase card zooms',[20,21,22].every(s=>kind(s,0,'prompt',`s${s}-pr`)&&has(s,3,r=>r.id===`s${s}-write`&&r.fill>=.6)&&has(s,5,r=>r.id===`s${s}-sample`&&r.fill>=.6))]);
  out.push(['slide 23: each returned answer card zooms whole; the exit ticket\'s question, starters and each sample part',[0,1,2].every(f=>kind(23,f,'check','s23-p'+(f+1)))&&kind(23,3,'prompt')&&
    has(23,3,r=>r.id==='s23-fr'&&r.fill>=.6)&&[5,6,7,8].every((f,k)=>kind(23,f,'card','s23-s'+(k+1)))]);
  out.push(['slide 25: the three mission cards and the Next card each zoom',cnt(25,0,r=>r.kind==='card'&&r.fill>=.6)>=4]);
  return out};
