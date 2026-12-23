// Lesson 1.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). One animation
// host per animation slide (s<NN>-sim). The frames of an animation slide with its host hidden are covers (the driving question on slide 3,
// the first prediction of slides 9 and 15, slide 15's answer with its table): there the cover card is the unit. Slide 6's sort card is
// not itself a unit (data-zoom none): the entry to sort and each bin zoom. Slide 7's log card is not a unit either: each row of the log
// table zooms (the runtime's .tbl rows) with its caption. Slide 13's loop card is not a unit: each step, the loop label and the thread zoom.
// Pattern copied from parts/lessons/6-6/zoomchecks.js and adapted.
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:rg(0,7),3:rg(0,2),6:rg(0,8),8:rg(0,5),9:rg(1,6),10:rg(0,7),11:rg(0,5),12:rg(0,9),15:rg(1,5),16:rg(0,11),17:rg(0,7),18:rg(0,6),19:rg(0,11)};
const GHS=['Flame','Flame over circle','Exclamation mark','Corrosion','Skull and crossbones','Health hazard','Gas cylinder','Exploding bomb','Environment'];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f)=>has(s,f,r=>r.kind==='animation'&&r.id==='s'+String(s).padStart(2,'0')+'-sim'&&r.fill>=.6);
  const nParts=(s,f,re)=>cnt(s,f,r=>r.kind==='part'&&re.test(r.label)&&r.fill>=.6),lab=(s,f,k,l)=>has(s,f,r=>r.kind===k&&r.label===l&&r.fill>=.6);
  const nHF=Object.values(H).reduce((a,v)=>a+v.length,0);
  const COVER=[[3,3,'prompt','s03-dq'],[3,4,'prompt','s03-dq'],[9,0,'prompt','s09-pr'],[15,0,'prompt','s15-pr'],[15,6,'check','s15-check']];
  const RULES=[[6,1,'s06-rule'],[7,5,'s07-rule'],[8,2,'s08-rule'],[9,4,'s09-rule'],[10,2,'s10-iv'],[10,3,'s10-dv'],[11,3,'s11-rule'],[12,0,'s12-rule1'],[12,7,'s12-rule2'],
    [15,1,'s15-rule1'],[15,3,'s15-rule2'],[15,4,'s15-rule3'],[17,2,'s17-rule'],[18,0,'s18-rule']];
  const PRED=[[6,0,'s06-pr'],[7,4,'s07-th'],[8,1,'s08-pr'],[9,0,'s09-pr'],[10,1,'s10-pr'],[11,2,'s11-pr'],[12,3,'s12-pr'],[15,0,'s15-pr'],[15,2,'s15-pr2'],[16,1,'s16-pr'],[17,1,'s17-pr'],[18,1,'s18-pr']];
  const AQ=['the tank','the thermometer with its reading','the day','the probe with its readout','the caption'];
  const jars=(s,f,re)=>nParts(s,f,re)===4;
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,nHF===100&&Object.entries(H).every(([s,v])=>v.every(f=>anim(+s,f)))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there; slide 15's answer table zooms by row (3)`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))&&cnt(15,6,r=>r.kind==='row'&&r.id==='s15-tbl'&&r.fill>=.6)===3],
  ['the phone with its clock and battery on every frame of slide 2; the heat label from frame 3 (warm), not before',all(2,rg(0,7),['the phone with its clock and battery'])&&all(2,rg(3,7),['the heat label'])&&![0,1,2].some(f=>part(2,f,'the heat label'))],
  ['the tank: the tank, its thermometer, the day, its probe with its readout and the caption on every aquarium frame (slides 3, 6, 8; slide 19\'s you do); slide 8\'s food container and the probe\'s tag on ask (frames 4, 5) only; slide 3\'s band',
    all(3,rg(0,2),AQ)&&all(6,rg(0,8),AQ)&&all(8,rg(0,5),AQ)&&all(19,rg(7,11),AQ)&&all(8,[4,5],['the food container with its tag','the probe\'s tag'])&&!rg(0,3).some(f=>part(8,f,'the food container with its tag')||part(8,f,'the probe\'s tag'))
    &&rg(0,2).every(f=>kind(3,f,'card','s03-band'))],
  ['each study picture from its press (slide 9: descriptive from frame 1, comparative from 2, the experiment from 3), not before',all(9,rg(1,6),['the descriptive study'])&&all(9,rg(2,6),['the comparative study'])&&all(9,rg(3,6),['the experiment'])
    &&!part(9,1,'the comparative study')&&![1,2].some(f=>part(9,f,'the experiment'))],
  ['the jar test: each jar with its chip (four) on every frame; with its readout on slides 10 and 12; the probe with jar 1 from dv; the label lines (independent from iv, dependent from dv), the controlled chips from ctrl, the control group from control; none on the check frame (setup); the window on slide 11; the clock on days; the bars from results; the trend on trend; the caption throughout',
    rg(0,7).every(f=>jars(10,f,/^the \d pinch(es)? jar with its chip/))&&rg(0,5).every(f=>jars(11,f,/^the \d pinch(es)? jar with its chip$/))&&rg(0,9).every(f=>jars(12,f,/^the \d pinch(es)? jar with its chip.* and its readout$/))
    &&[0,1,2,6].every(f=>jars(10,f,/^the \d pinch(es)? jar with its chip and its readout$/))&&[3,4,5,7].every(f=>part(10,f,'the 1 pinch jar with its chip, the probe and its readout'))
    &&all(10,[2,3,4,5,7],['the label line of the independent variable'])&&all(10,[3,4,5,7],['the label line of the dependent variable'])&&all(10,[4,5,7],['the controlled variables'])&&all(10,[5,7],['the control group'])
    &&[0,1,6].every(f=>!part(10,f,'the label line of the independent variable')&&!part(10,f,'the label line of the dependent variable'))&&!part(10,2,'the label line of the dependent variable')&&!part(10,3,'the controlled variables')&&!part(10,4,'the control group')
    &&all(11,rg(0,5),['the label line of the independent variable','the window','the caption'])&&all(12,rg(0,9),['the label line of the independent variable','the label line of the dependent variable','the caption'])
    &&all(12,rg(0,4),['the controlled variables','the control group'])&&all(12,[4],['the clock'])&&![0,1,2,3,5].some(f=>part(12,f,'the clock'))&&all(12,rg(5,9),['the bars'])&&!rg(0,4).some(f=>part(12,f,'the bars'))
    &&all(12,rg(6,9),['the trend'])&&!part(12,5,'the trend')&&all(10,rg(0,7),['the caption'])],
  ['the law-and-theory model: each box and the mass chip with the caption on every frame (slide 15 frames 1 to 5); the tally and its chip from theory (frame 3), not before',all(15,rg(1,5),['the before box','the after box','the chip "total mass: the same"','the caption'])
    &&all(15,rg(3,5),['the tally and its chip'])&&![1,2].some(f=>part(15,f,'the tally and its chip'))],
  ['the lab scene: the lab, each of the eight markers with its item and the caption on every frame of slide 16; the two lists (frames 2, 3) with their keys and the rules card (frames 4 to 9)',
    rg(0,11).every(f=>part(16,f,'the lab')&&part(16,f,'the caption')&&rg(1,8).every(n=>part(16,f,'marker '+n+' with its item')))&&kind(16,2,'card','s16-eq')&&kind(16,3,'card','s16-hz')&&rg(4,9).every(f=>kind(16,f,'card','s16-rules'))],
  ['the SDS: the banner, the chip grid and the panel on every frame of slide 17',all(17,rg(0,7),['the banner','the sixteen sections','the panel'])],
  ['the pictograms: each of the nine with its name and the caption on every frame of slide 18; the meanings with the rings (frames 2, 3, 4, 6), none on nine (frames 0, 1 and the check frame 5)',
    all(18,rg(0,6),GHS.map(n=>'the pictogram '+n+' with its name').concat(['the caption']))&&all(18,[2,3,4,6],['the meanings'])&&![0,1,5].some(f=>part(18,f,'the meanings'))],
  ['the plan: the I do\'s label lines, four jars with their readouts, the "=" chip and the caption (slide 19 frames 0 to 4); the student pouring and the pictograms (frames 5, 6)',
    all(19,rg(0,4),['the label line of the independent variable','the label line of the dependent variable','the controlled variable','the caption'])&&rg(0,4).every(f=>nParts(19,f,/^the jar at (20|30) °C with its readout$/)===4)
    &&all(19,[5,6],['the student pouring ethanol','the pictograms','the caption'])],
  ['slide 5: the targets card (frames 0, 1), each of the eight word cards a unit (4 and 4) and the four-entry color legend with them',kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican')
    &&[2,3].every(f=>cnt(5,f,r=>r.kind==='wcard'&&r.fill>=.6)===4&&kind(5,f,'legend','s05-leg'))&&rg(1,8).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))],
  ['slide 6: each sort bin a unit from the sort (frames 2 to 6) and the entry to sort while one waits (frames 2 to 5); the check on frames 7, 8',rg(2,6).every(f=>lab(6,f,'bin','the Observation bin')&&lab(6,f,'bin','the Inference bin'))
    &&rg(2,5).every(f=>kind(6,f,'entry'))&&!kind(6,6,'entry')&&[7,8].every(f=>kind(6,f,'check','s06-check'))],
  ['slide 7: each row of the log table a unit from its press (1, 2, then 3 rows) and the caption on every frame',cnt(7,0,r=>r.kind==='row')===0&&[[1,1],[2,2],[3,3],[4,3],[5,3],[6,3],[7,3]].every(([f,n])=>cnt(7,f,r=>r.kind==='row'&&r.id==='s07-tbl'&&r.fill>=.6)===n)
    &&rg(0,7).every(f=>kind(7,f,'caption'))],
  ['slide 13: each step of the loop from its press (step 1 from frame 0, 2 from 1, 3 from 2, 4 from 3, 5 from 4), not before; the loop label from frame 5; the thread on frame 6; the frames and the bank on frame 7',
    rg(1,5).every(k=>rg(k-1,7).every(f=>kind(13,f,'step','s13-l'+k))&&rg(0,k-2).every(f=>!has(13,f,r=>r.id==='s13-l'+k)))&&rg(5,7).every(f=>kind(13,f,'step','s13-lp'))&&!rg(0,4).some(f=>has(13,f,r=>r.id==='s13-lp'))
    &&kind(13,6,'line','s13-thread')&&kind(13,7,'frames')&&kind(13,7,'bank')],
  ['slide 14: each warm-up row (question and answer) is a unit (3) on every frame, and the notebook card with its frames from frame 1',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3)&&rg(1,4).every(f=>kind(14,f,'card'))],
  ['slide 19: each you-do row (task, frame and answer) is a unit (3) on the you-do frames 7 to 11 with the notebook line and the bank; the steps card (frame 0), each I do card (frames 1 to 4), the we do card (5, 6)',
    rg(7,11).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3&&kind(19,f,'bank')&&kind(19,f,'line'))&&kind(19,0,'card','s19-steps')&&rg(1,4).every(f=>kind(19,f,'card','s19-i'+f))&&[5,6].every(f=>kind(19,f,'card','s19-w'))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  [`every prediction card is a unit on its frame (${PRED.map(([s,f,id])=>id+' '+f).join(', ')})`,PRED.every(([s,f,id])=>kind(s,f,'prompt',id))],
  ['every prompt of the routine slides is a unit: the driving question (slides 1 and 3), slide 4\'s key and each question, slide 20\'s prompt, rail and five steps, each checkpoint\'s prompt (frames 0 to 4), rail and phase cards, slide 24\'s three answers with "Hands up", the driving question, the frames card, the self-check and the samples, slide 25\'s scale and four targets, slide 26\'s mission cards',
    kind(1,0,'prompt')&&[3,4].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,4,'frames')&&rg(0,2).every(f=>kind(4,f,'scale','s04-sc')&&kind(4,f,'check','s04-q'+(f+1)))
    &&rg(0,5).every(f=>kind(20,f,'prompt')&&kind(20,f,'rail')&&rg(1,5).every(i=>kind(20,f,'li','s20-s'+i)))
    &&[21,22,23].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-write')&&kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(24,f,'check','s24-p'+(f+1))&&kind(24,f,'handsup'))&&rg(3,8).every(f=>kind(24,f,'prompt'))&&rg(3,6).every(f=>kind(24,f,'card','s24-fr'))&&kind(24,6,'card','s24-check')&&[7,8].every(f=>kind(24,f,'card','s24-sample'))&&kind(24,8,'card','s24-sample2')
    &&rg(0,4).every(f=>kind(25,f,'scale')&&rg(1,4).every(i=>kind(25,f,'li','s25-t'+i)))&&cnt(26,0,r=>r.kind==='card'&&r.fill>=.6)>=4],
  ['every check card with its options (the 11 checks, the three Predict now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
