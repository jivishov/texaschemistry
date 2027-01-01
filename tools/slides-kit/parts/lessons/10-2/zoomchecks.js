// Lesson 10.2: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 10.1's pattern (parts/lessons/10-1/zoomchecks.js). rec: one row per zoomed
// state {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of
// gen_slides.py (slides from 1, frames from 0). The frames of an animation slide with every host hidden are covers (a check that stands
// alone, a rule card, a Watch, a card): there the cover is the unit. Each animation's sub-units are its own fixed clips (sims-102 units():
// every part a fixed clip drawn from the geometry, 10 px clear of the objects it holds; "Zoom: the clip rule" of handoff-10-1.md). The
// review table of slide 12 and the warm-up table of slide 13 zoom row by row (the runtime makes each row of a .tbl a unit).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
/* each host and the frames that show it */
const H={2:{'s02-sim':rg(0,4)},3:{'s03-sim':rg(0,2)},6:{'s06-sim':[0,4,5]},7:{'s07-sim':[0,4]},8:{'s08-sim':[0,1,3,4,5,8]},9:{'s09-sim':[0,4,6,9]},
  10:{'s10-sim':rg(0,11)},11:{'s11-sim':[1,6,8,11]},12:{'s12-sim':rg(0,5)},14:{'s14-sim':[0,4,5]},15:{'s15-sim':rg(1,4)},16:{'s16-sim':rg(0,10)},
  17:{'s17-sim':[0,1,4,5]},18:{'s18-sim':[0,1,2,3,4,6]}};
/* each host's own sub-units, frame by frame (sims-102 units(): the fixed clips of the stage it shows) */
const BENCH=['the sample, its stand and its thermometer','the setup'],NL='the number line and the four metals',PIN='the pin and its chip';
const SH3=['the heat into each','the axis label','the scale','water','aluminum','copper','the specific heats'];
const CT2=['the axis label','the °F scale','Galveston','El Paso'],CT4=['the axis label','the °F scale','Galveston','Houston','El Paso','Amarillo'];
const PIER=['the axis label','the water and air summaries','the °C scale','the week of water and air','the station'];
const PARTS=(s,f)=>({2:['the water, its pan and burner','the iron nails, their pan and burner'].concat(f>=2?['the same heat']:[]),3:CT2,
  6:f===0?['the heat and the start','water and ethanol','aluminum and iron','copper and gold']:['the heat into each','the axis label','the scale','water and ethanol','aluminum and iron','copper and gold'].concat(f===5?['the specific heats']:[]),
  7:['the metal bench','the wooden bench'],8:BENCH,9:BENCH,10:BENCH,16:BENCH,11:[NL,'the sample and its numbers'].concat(f===6||f===11?[PIN]:[]),12:SH3,
  14:f===0?[NL,'the measured value']:f===4?[NL,'the measured value',PIN]:[NL,PIN],15:f<4?['the heat and the start','water','aluminum','copper']:SH3,
  17:f===0?CT2:f===5?PIER:CT4,18:['the Gulf','desert ground'].concat(f<4?['the sun']:['the moon'])})[s];
/* fix round 01b (brief 01b, item 3): the zoom-fit checks. zoomfit.js (beside this file) zooms every unit of every frame in its own
   browser, as the audit does, and measures each re-flowed clone: (1) in a zoomed check every option's text inside its own option box
   and no two option boxes overlapping; (2) every text line inside the box it sits in; (3) no line ending in "=" after a right-hand
   side and no answer letter alone on a line, outside the fill-in frames and word banks. The audit gives this file no page, so it runs
   zoomfit.js with the audit's environment (DECK) and theme (the audit's first argument) and reads its JSON. A failing check names
   its first states. */
const zfit=()=>{const cp=require('child_process'),path=require('path');let r;
  try{r=JSON.parse(cp.execFileSync('node',[path.join(__dirname,'zoomfit.js')],{env:Object.assign({},process.env,{ZF_THEME:process.argv[2]||'light'}),maxBuffer:64e6,timeout:1200000}).toString())}
  catch(e){r={error:String(e.message||e)}}
  if(r.error)return [['zoom fit: zoomfit.js ran ('+r.error.slice(0,200)+')',false]];
  const f=a=>a.length?': '+a.slice(0,4).join(' | ')+(a.length>4?' | and '+(a.length-4)+' more':''):'';
  return [['zoom fit: in every zoomed check every option\'s text stands inside its own box and no two option boxes overlap ('+r.checks+' zoomed check states'+f(r.opt)+')',r.checks>0&&!r.opt.length],
    ['zoom fit: in every re-flowed zoomed state no text line runs past the box it sits in ('+r.reflow+' of '+r.states+' zoomed states re-flowed'+f(r.text)+')',r.reflow>0&&!r.text.length],
    ['zoom fit: no zoomed line ends with "=" after a right-hand side, and no answer letter stands alone on a line (fill-in frames and banks aside'+f(r.brk)+')',!r.brk.length]]};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&(!id||r.id===id)&&r.fill>=.6);
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const rows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id&&r.fill>=.6),nRows=(s,f,id)=>cnt(s,f,r=>r.kind==='row'&&r.id===id);
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  /* the covers: each check, rule card, Watch and card that takes the picture's place, a unit on its frames, with no animation unit */
  const COVER=[[3,3,'card','s03-card'],[3,4,'prompt','s03-dq'],[3,5,'prompt','s03-dq'],[3,6,'card','s03-hold'],
    [6,1,'check','s06-check'],[6,2,'check','s06-check'],[6,3,'rule','s06-rule'],[6,6,'card','s06-c1'],[6,7,'card','s06-c2'],[6,8,'card','s06-c3'],
    [7,1,'check','s07-check'],[7,2,'check','s07-check'],[7,3,'rule','s07-rule'],[7,5,'card','s07-c1'],
    [8,2,'rule','s08-rule'],[8,6,'check','s08-check'],[8,7,'check','s08-check'],[8,9,'card','s08-c1'],
    [9,1,'check','s09a-check'],[9,2,'check','s09a-check'],[9,3,'rule','s09-rule'],[9,5,'card','s09-c1'],[9,7,'check','s09b-check'],[9,8,'check','s09b-check'],
    [11,0,'rule','s11-rule'],[11,2,'card','s11-w'],[11,3,'card','s11-w'],[11,4,'card','s11-w'],[11,5,'card','s11-w'],[11,7,'card','s11-c1'],[11,9,'check','s11-check'],[11,10,'check','s11-check'],
    [12,6,'card','s12-th'],[14,1,'check','s14-check'],[14,2,'check','s14-check'],[14,3,'rule','s14-rule'],
    [15,0,'rule','s15-rule'],[15,5,'check','s15a-check'],[15,6,'check','s15a-check'],[15,7,'check','s15b-check'],[15,8,'check','s15b-check'],
    [17,2,'check','s17a-check'],[17,3,'check','s17a-check'],[17,6,'check','s17b-check'],[17,7,'check','s17b-check'],[17,8,'rule','s17-rule'],[18,5,'rule','s18-rule'],[18,7,'card','s18-c1']];
  /* the caption row under each picture, on every frame that shows the picture (the frame's line) */
  const CAPROW={6:[[0,0],[4,1],[5,2]],7:[[0,0],[4,1]],8:[[0,0],[1,1],[3,2],[4,3],[5,4],[8,5]],9:[[0,0],[4,1],[6,2],[9,3]],11:[[1,0],[6,1],[8,2],[11,3]],
    14:[[0,0],[4,1],[5,2]],15:[[1,0],[2,0],[3,0],[4,1]],17:[[0,0],[1,1],[4,2],[5,3]],18:[[0,0],[1,1],[2,2],[3,3],[4,4],[6,5]]};
  const CHK={s06:1,s07:1,s08:6,s09a:1,s09b:7,s11:9,s14:1,s15a:5,s15b:7,s17a:2,s17b:6};
  const RULE=[[6,3,'s06-rule'],[7,3,'s07-rule'],[8,2,'s08-rule'],[9,3,'s09-rule'],[11,0,'s11-rule'],[14,3,'s14-rule'],[15,0,'s15-rule'],[17,8,'s17-rule'],[18,5,'s18-rule']];
  const pad=n=>String(n).padStart(2,'0');
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===73&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['each animation\'s own sub-units on every frame that shows it, exactly its stage\'s fixed clips (the pans and the label; the cities\' axis label, scale and lanes, or Pier 21\'s five; the same-heat groups, axis, scale and the specific heats; the benches; the bench\'s sample and setup; the number line, the sample, the measured value and the pin; the Gulf, the ground and the sun or the moon), fill 0.6 or more; every unit and sub-unit fills 0.6 or more',
    Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>PARTS(+s,f).every(l=>part(+s,f,l,id))&&cnt(+s,f,r=>r.kind==='part'&&r.id===id)===PARTS(+s,f).length)))
    &&rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`each caption row under a picture is a unit on its frames (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); slides 2 and 3 their bands`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,k])=>kind(+s,f,'caprow','s'+pad(s)+'-p'+k)))&&rg(0,4).every(f=>kind(2,f,'card','s02-band'))&&rg(0,2).every(f=>kind(3,f,'card','s03-band'))],
  ['slide 5: the targets card (frame 0), each of the six word cards a unit (4, then 2) and the five-entry color legend (frame 2)',
    kind(5,0,'card','s05-ican')&&cnt(5,1,r=>r.kind==='wcard'&&r.fill>=.6)===4&&cnt(5,2,r=>r.kind==='wcard'&&r.fill>=.6)===2&&rg(1,6).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))
    &&kind(5,2,'legend','s05-leg')],
  [`every check card with its options on its check and answer frames (${Object.entries(CHK).map(([id,f])=>id+' '+f+'/'+(f+1)).join(', ')}), the three Predict now questions on slide 4 and the three answers on slide 23`,
    Object.entries(CHK).every(([id,f])=>[f,f+1].every(g=>kind(+id.slice(1,3),g,'check',id+'-check')))&&rg(0,2).every(f=>kind(4,f,'check','s04-q'+(f+1))&&kind(4,f,'scale'))
    &&rg(0,2).every(f=>kind(23,f,'check','s23-p'+(f+1))&&kind(23,f,'handsup'))],
  [`every rule card is a unit on its frame (${RULE.map(r=>'slide '+r[0]).join(', ')})`,RULE.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['slide 11: the Watch over the picture (frames 2 to 5) and the check card (frame 7); slide 15: the Watch in the side column beside the picture (frames 2 to 4)',
    rg(2,5).every(f=>kind(11,f,'card','s11-w'))&&kind(11,7,'card','s11-c1')&&rg(2,4).every(f=>kind(15,f,'card','s15-w')&&anim(15,f,'s15-sim'))],
  ['slide 12: the three samples (frames 0 to 5); each row of the review table a unit from its press (row k from frame k), not before; the five rows and the thread (frame 6)',
    rg(0,5).every(f=>anim(12,f,'s12-sim'))&&!nRows(12,0,'s12-tbl')&&rg(1,5).every(f=>rows(12,f,'s12-tbl')===f&&nRows(12,f,'s12-tbl')===f)&&rows(12,6,'s12-tbl')===5&&kind(12,6,'card','s12-th')],
  ['slide 13: each warm-up row (question, then its answer) a unit (3) on every frame; the notebook card with its frames and bank from frame 1',
    rg(0,4).every(f=>rows(13,f,'s13-tbl')===3)&&rg(1,4).every(f=>kind(13,f,'card'))],
  ['slides 10 and 16: the bench on every frame; the steps card (frame 0), the I do card, the we do card, the you do card, the you-do frames (with the timer) and the answer card on their frames',
    rg(0,11).every(f=>anim(10,f,'s10-sim'))&&kind(10,0,'card','s10-steps')&&rg(1,5).every(f=>kind(10,f,'card','s10-i'))&&rg(6,8).every(f=>kind(10,f,'card','s10-w'))&&rg(9,11).every(f=>kind(10,f,'card','s10-y'))
    &&kind(10,10,'frames')&&kind(10,11,'card','s10-ya')
    &&rg(0,10).every(f=>anim(16,f,'s16-sim'))&&kind(16,0,'card','s16-steps')&&rg(1,4).every(f=>kind(16,f,'card','s16-i'))&&rg(5,7).every(f=>kind(16,f,'card','s16-w'))&&rg(8,10).every(f=>kind(16,f,'card','s16-y'))
    &&kind(16,9,'frames')&&kind(16,10,'card','s16-ya')],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and the R800 card; slide 3\'s card, driving question, starter and bank and the hold card; slide 19\'s prompt, rail and five steps; each checkpoint\'s prompt (frames 0 to 4), rail and phase cards; slide 23\'s driving question, rail, starters card and sample; slide 24\'s scale and four targets; slide 25\'s three mission cards and the Next line',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&kind(3,3,'card','s03-card')&&[4,5,6].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,5,'frames')&&kind(3,5,'bank')&&kind(3,6,'card','s03-hold')
    &&rg(0,5).every(f=>kind(19,f,'prompt')&&kind(19,f,'rail')&&rg(1,5).every(i=>kind(19,f,'li','s19-s'+i)))
    &&[20,21,22].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&rg(0,5).every(f=>kind(s,f,'rail'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))
      &&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(3,6).every(f=>kind(23,f,'prompt')&&kind(23,f,'rail')&&kind(23,f,'card','s23-fr'))&&[5,6].every(f=>kind(23,f,'card','s23-sm'))
    &&rg(0,4).every(f=>kind(24,f,'scale')&&cnt(24,f,r=>r.kind==='li'&&r.fill>=.6)===4)&&cnt(25,0,r=>r.kind==='card'&&r.fill>=.6)===4]].concat(zfit());};
