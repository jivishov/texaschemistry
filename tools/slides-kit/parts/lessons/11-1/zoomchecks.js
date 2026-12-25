// Lesson 11.1: the explicit zoom checks of brief 01 (B10), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 7.4's pattern (parts/lessons/7-4/zoomchecks.js, copied in part and adapted).
// rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers
// are those of gen_slides.py (slides from 1, frames from 0). Slide 11 carries two hosts (pairs and the tug's pn). The frames of an
// animation slide with every host hidden are covers (a check that stands alone, a rule card, a prediction, a Watch, Finish-it or
// On-your-own card, a card, the you-do table): there the cover is the unit. Each animation's sub-units are its own (sims-111 units(),
// cropped by 6.6's rule as 7.4's: its own labels whole, no neighbour's text; the chem audit checks every crop against every label on every
// frame). Tables zoom row by row (the review table of slide 12, the warm-up of slide 13, the you-do rows of slide 19).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* the frames on which each host shows */
const H={2:{'s02-sim':rg(0,5)},3:{'s03-sim':rg(0,4)},6:{'s06-sim':[0,4]},7:{'s07-sim':[0,4]},9:{'s09-sim':[...rg(0,7),11,12]},10:{'s10-sim':[0,2,6]},11:{'s11-sim':[0,1,2,3,8],'s11-sim2':[7]},
  12:{'s12-sim':rg(0,4)},14:{'s14-sim':[0,1,2,3,7]},15:{'s15-sim':[8,9]},16:{'s16-sim':[2,5]},17:{'s17-sim':[2,3]},18:{'s18-sim':rg(0,3)},19:{'s19-sim':rg(0,8)}};
/* each host's own sub-units (sims-111 units()), by stage where they differ */
const PARTS={'s02-sim':['egg 1 with its labels','egg 2 with its labels'],'s06-sim':['before, with its formula','after, with its formula and chip'],'s07-sim':['the nucleus with its chips','the electron with its label'],
  's09-sim':['the symbol with its callouts','the sketch with its name'],'s10-sim':['the pair with its arrows and labels','the scale bar'],'s11-sim2':['the pair with its arrows and labels','the scale bar'],
  's12-sim':['the nucleus with its links and labels'],'s14-sim':['the chart with its axes','the labels and the key'],'s15-sim':['the chart with its axes','the labels and the key'],'s16-sim':['the chart with its axes','the labels and the key'],
  's17-sim':['the chart with its axes','the labels and the key'],'s19-sim':['the chart with its axes','the labels and the key']};
const PARTF={'s03-sim':f=>f<2?['the salt shaker with its label','the capsule with its label']:['the shaker, the capsule and the + 4 neutrons chip','iodine-127 with its chips','iodine-131 with its chips'],
  's11-sim':f=>f<3?['the hexagon with its chip']:['the hexagon','the bars with their labels',"carbon-12's row","iron-56's row","tin-120's row","lead-208's row"],
  's18-sim':f=>f<3?['the bars with their labels']:['hydrogen-2 with its name','lithium-6 with its name','boron-10 with its name','nitrogen-14 with its name']};
const partsOf=(id,f)=>PARTF[id]?PARTF[id](f):PARTS[id];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6);
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6),nRows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  /* the cover frames: [slide, frame, kind, id] */
  const COVER=[[6,1,'check','s06-check'],[6,2,'check','s06-check'],[6,3,'rule','s06-rule'],[6,5,'card','s06-c1'],[7,1,'check','s07-check'],[7,2,'check','s07-check'],[7,3,'rule','s07-rule'],[7,5,'card','s07-c1'],
    [9,8,'check','s09-check'],[9,9,'check','s09-check'],[9,10,'card','s09-c1'],[10,1,'prompt','s10-pr'],[10,3,'check','s10-check'],[10,4,'check','s10-check'],[10,5,'rule','s10-rule'],
    [11,4,'check','s11-check'],[11,5,'check','s11-check'],[11,6,'rule','s11-rule'],[11,9,'card','s11-c1'],[14,4,'check','s14-check'],[14,5,'check','s14-check'],[14,6,'rule','s14-rule'],
    [15,0,'rule','s15-rule'],[15,1,'card','s15-w'],[15,2,'card','s15-w'],[15,3,'card','s15-w'],[15,4,'card','s15-f'],[15,5,'card','s15-f'],[15,6,'card','s15-o'],[15,7,'card','s15-o'],
    [16,0,'prompt','s16-pr'],[16,1,'rule','s16-rule'],[16,3,'check','s16-check'],[16,4,'check','s16-check'],[16,6,'card','s16-c1'],[17,0,'check','s17-check'],[17,1,'check','s17-check'],[17,4,'card','s17-c1'],[17,5,'card','s17-c2'],
    [18,4,'check','s18-check'],[18,5,'check','s18-check'],[18,6,'rule','s18-rule'],[19,9,'row','s19-ydt'],[19,10,'row','s19-ydt'],[19,11,'row','s19-ydt'],[19,12,'row','s19-ydt']];
  /* the caption row under each picture (the frame's line) and the model captions in the band */
  const CAPROW={6:[[0,'s06-p0'],[4,'s06-p1']],7:[[0,'s07-p0'],[4,'s07-p1']],9:[[0,'s09-p0'],[2,'s09-p1'],[3,'s09-p1'],[4,'s09-p1'],[5,'s09-p1'],[6,'s09-p2'],[7,'s09-p2'],[11,'s09-p3'],[12,'s09-p3']],
    10:[[0,'s10-p0'],[2,'s10-p1'],[6,'s10-p2']],11:[[0,'s11-p0'],[1,'s11-p1'],[2,'s11-p2'],[3,'s11-p3'],[7,'s11-p5'],[8,'s11-p4']],14:[[0,'s14-p0'],[1,'s14-p1'],[2,'s14-p2'],[3,'s14-p3'],[7,'s14-p4']],
    15:[[8,'s15-p0'],[9,'s15-p1']],16:[[2,'s16-p0'],[5,'s16-p1']],17:[[2,'s17-p0'],[3,'s17-p1']],18:[[0,'s18-p0'],[1,'s18-p1'],[2,'s18-p2'],[3,'s18-p3']]};
  const MCAP=[[6,[0,4],'s06-row-m0'],[7,[0,4],'s07-row-m0'],[9,[...rg(0,7),11,12],'s09-row-m0'],[10,[0,2,6],'s10-row-m0'],[11,[0,1,2,3,8],'s11-row-m0'],[11,[7],'s11-row2-m0'],
    [12,rg(0,4),'s12-cap-m0'],[14,[0,1,2,3,7],'s14-row-m0'],[15,[8,9],'s15-row-m0'],[16,[2,5],'s16-row-m0'],[17,[2,3],'s17-row-m0'],[18,[3],'s18-row-m0'],[19,rg(0,8),'s19-cap-m0']];
  const RULES=[[6,[3],'s06-rule'],[7,[3],'s07-rule'],[8,[8],'s08-rule'],[9,[1,2],'s09-rule'],[10,[5],'s10-rule'],[11,[6],'s11-rule'],[14,[6],'s14-rule'],[15,[0],'s15-rule'],[16,[1],'s16-rule'],[18,[6],'s18-rule']];
  const CARDS=[[6,[5],'s06-c1'],[7,[5],'s07-c1'],[8,rg(1,6),'s08-en'],[8,rg(2,4),'s08-w'],[8,[5,6],'s08-f'],[8,[9],'s08-c1'],[9,rg(3,5),'s09-w'],[9,[6,7],'s09-f'],[9,[10],'s09-c1'],[9,[11,12],'s09-o'],
    [11,[9],'s11-c1'],[12,[5,6,7],'s12-th'],[12,[7],'s12-sa'],[15,rg(1,3),'s15-w'],[15,[4,5],'s15-f'],[15,[6,7],'s15-o'],[16,[6],'s16-c1'],[17,[4],'s17-c1'],[17,[5],'s17-c2'],
    [19,[0],'s19-steps'],[19,rg(1,4),'s19-i'],[19,rg(5,8),'s19-w']];
  const PROMPTS=[[8,[0],'s08-pr'],[8,[7],'s08-pr2'],[10,[1],'s10-pr'],[16,[0],'s16-pr']];
  const CHK={6:1,7:1,9:8,10:3,11:4,14:4,16:3,17:0,18:4};
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===63&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  [`each animation's own sub-units on every frame that shows it, fill 0.6 or more (the iodine, pairs and evens sub-units by stage); every unit and sub-unit fills 0.6 or more`,
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>partsOf(id,f).every(l=>part(+s,f,l,id))&&cnt(+s,f,r=>r.kind==='part'&&r.id===id)===partsOf(id,f).length)))
    &&rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card (frame 0); each of the nine word cards a unit (3 per frame, frames 1 to 3); the legend and the cognate strip (frame 4)',kind(5,0,'card','s05-ican')
    &&[1,2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===3)&&rg(1,9).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,4,'card','s05-leg')&&has(5,4,r=>r.id==='s05-cog'&&r.fill>=.6)],
  ['slide 12: the sketch (frames 0 to 4); each row of the review table a unit from its press (row k from frame k), not before; the four rows with the thread (5), the write row (6) and the sample (7)',
    rg(0,4).every(f=>anim(12,f,'s12-sim'))&&!nRows(12,0,'s12-tbl')&&rg(1,4).every(f=>rows(12,f,'s12-tbl')===f&&nRows(12,f,'s12-tbl')===f)&&rg(5,7).every(f=>rows(12,f,'s12-tbl')===4)&&kind(12,5,'card','s12-th')&&kind(12,7,'card','s12-sa')],
  ['slide 13: each warm-up row (question, then its answer) a unit (3) on every frame; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(13,f,'s13-tbl')===3)&&rg(1,4).every(f=>kind(13,f,'card'))],
  ['slide 19: the steps card (frame 0), the I do card (1 to 4), the we do card (5 to 8); each you-do row (task, frame and answer) a unit (3) on the you-do frames 9 to 12',
    kind(19,0,'card','s19-steps')&&rg(1,4).every(f=>kind(19,f,'card','s19-i'))&&rg(5,8).every(f=>kind(19,f,'card','s19-w'))&&rg(9,12).every(f=>rows(19,f,'s19-ydt')===3)],
  [`each caption row under a picture is a unit on its frame (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the model captions (${MCAP.map(m=>m[2]).join(', ')}); slides 2 and 3 their bands (slide 3's caption inside its band card)`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&MCAP.every(([s,fs,id])=>fs.every(f=>kind(s,f,'caption',id)))
    &&rg(0,5).every(f=>has(2,f,r=>r.kind==='card'&&/band/.test(r.id||'')&&r.fill>=.6||r.kind==='line'&&r.fill>=.6))&&rg(0,4).every(f=>kind(3,f,'card','s03-band'))],
  [`every rule card is a unit on its frames (${RULES.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,RULES.every(([s,fs,id])=>fs.every(f=>kind(s,f,'rule',id)))],
  [`every card beside or in place of a picture is a unit on its frames (${CARDS.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')}); the energy strip's rows (slide 8) with it`,CARDS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'card',id)))],
  [`every prediction that covers a picture is a unit on its frame (${PROMPTS.map(([s,fs,id])=>id+' '+fs.join('/')).join(', ')})`,PROMPTS.every(([s,fs,id])=>fs.every(f=>kind(s,f,'prompt',id)))],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s driving question and its frame and bank; slide 4\'s finger scale and its three questions; slide 20\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards; slide 24\'s three answers with "Hands up", the driving question, the rail, the starters card, the self-check and the three samples; slide 25\'s scale and four targets; slide 26\'s cards',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&[5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,6,'frames')&&kind(3,6,'bank')
    &&rg(0,2).every(f=>kind(4,f,'scale')&&kind(4,f,'check','s04-q'+(f+1)))&&kind(20,0,'prompt')&&kind(20,0,'rail')&&rg(1,5).every(i=>kind(20,0,'li','s20-s'+i))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,8).every(f=>kind(24,f,'prompt')&&kind(24,f,'rail')&&kind(24,f,'card','s24-fr'))
    &&kind(24,5,'card','s24-check')&&[1,2,3].every(i=>kind(24,5+i,'card','s24-s'+i))&&kind(25,0,'scale')&&cnt(25,0,r=>r.kind==='li'&&r.fill>=.6)===4
    &&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4],
  ['every check card with its options (the 9 checks on their check and answer frames, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===15
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s09-check','s10-check','s11-check','s14-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))
    &&Object.entries(CHK).every(([s,f])=>[f,f+1].every(g=>kind(+s,g,'check','s'+String(s).padStart(2,'0')+'-check')))]];};
