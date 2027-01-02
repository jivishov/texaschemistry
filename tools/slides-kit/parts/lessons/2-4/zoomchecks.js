// Lesson 2.4: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit), in 2.3's form. rec: one row per zoomed state {s, f, i, n, kind, label, id,
// mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. Slides count from 1, frames from 0 (gen_slides.py's frame order).
// Every slide carries at most one host. The frames of an animation slide with its host hidden are covers (the think card, the launch's
// question, slide 6's check, a check that stands alone, a rule card, a card, a table): there the cover card, the check or the table's
// rows are the units. The checks beside a picture (the side column) stand with the host: the host and the check both units.
// Slide 6's first check (frames 1 and 2) zooms as a card (data-zoom="card"): on its answer frame it sits in the band with its answer line
// and chips, its question and options stepped back (the generic rule would read that as options lost); its check frame's zoom, with the
// three options, was checked by hand. The two tables (slides 11 and 14) zoom row by row, with their reading line. Slide 15's three
// two-line word chips zoom as one unit (data-zoom="line").
// The units of plan section 4, by their labels: stove (the pot, the flame ring); fireworks (each burst with its label); emSpectrum (the
// bar, the visible band, the wave, the sources, each trend row, and the marker); waves (each wave, the point with its counts); photons
// (each beam, each packet with its label, the bar chart, each lamp with its patch, the two chips); flame (the burner with its flame, the
// label); scope (the instrument row, the strip; each strip in same); levels (the ladder, each drop with its labels, the strip); prints
// (each strip, the inset).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(0,2)},3:{'s03-sim':[0,1]},6:{'s06-sim':[0,2]},7:{'s07-sim':rg(0,2)},8:{'s08-sim':rg(0,10)},9:{'s09-sim':[0,2,3]},10:{'s10-sim':rg(0,7)},11:{'s11-sim':rg(1,5)},
  12:{'s12-sim':[0,1]},14:{'s14-sim':rg(0,5)},15:{'s15-sim':rg(0,4)},16:{'s16-sim':rg(0,5)},17:{'s17-sim':rg(0,9)},18:{'s18-sim':rg(0,5)}};
const SRC=['the KUT radio','the microwave oven','the TV remote','the lamp','the UV lamp','the dental X-ray'];
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&(r.label||'').startsWith(l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nK=(s,f,k,pred)=>cnt(s,f,r=>r.kind===k&&r.fill>=.6&&(!pred||pred(r)));
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[2,3,'prompt','s02-th'],[3,2,'prompt','s03-dq'],[6,1,'card','s06-check'],[6,3,'check','s06s-check'],[6,4,'check','s06s-check'],[6,5,'rule','s06-rule'],[6,6,'rule','s06-rule2'],[7,3,'rule','s07-rule'],
    [9,1,'rule','s09-rule'],[9,4,'card','s09-c1'],[11,0,'row','s11-tbl'],[11,6,'rule','s11-rule'],[11,7,'card','s11-c1'],[14,6,'row','s14-tbl'],[14,7,'rule','s14-rule'],[16,6,'rule','s16-rule'],[16,7,'card','s16-c1']];
  /* the checks beside a picture: the host and the check both units; slide 6's answer frame: the spectrum and the check's cover */
  const SIDE=[[7,[1,2],'s07-sim','s07-check'],[9,[2,3],'s09-sim','s09-check'],[11,[4,5],'s11-sim','s11-check'],[14,[4,5],'s14-sim','s14-check'],[15,[2,3],'s15-sim','s15-check'],
    [16,[4,5],'s16-sim','s16-check'],[18,[1,2],'s18-sim','s18-check'],[18,[3,4],'s18-sim','s18s-check']];
  /* the caption row under each picture (one per frame) */
  const CAPROW={6:[[0,'s06-p0']],7:[[0,'s07-p0']],9:[[0,'s09-p0']],11:[[1,'s11-p0'],[2,'s11-p1'],[3,'s11-p2']],14:rg(0,3).map(f=>[f,'s14-p'+f]),15:[[0,'s15-p0'],[1,'s15-p1']],16:rg(0,3).map(f=>[f,'s16-p'+f]),18:[[0,'s18-p0']]};
  const nCap=Object.values(CAPROW).reduce((a,v)=>a+v.length,0);
  const RULES=[[6,5,'s06-rule'],[6,6,'s06-rule2'],[7,3,'s07-rule'],[9,1,'s09-rule'],[11,6,'s11-rule'],[14,7,'s14-rule'],[15,4,'s15-rule'],[16,6,'s16-rule']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06s-check','s07-check','s08-check','s09-check','s10-check','s11-check','s14-check','s15-check','s16-check','s17-check','s18-check','s18s-check','s23-p1','s23-p2','s23-p3'];
  const EX={8:{h:rg(0,8),i:rg(1,8),w:rg(5,8),c:[9,10]},10:{h:rg(0,5),i:rg(1,5),w:rg(3,5),c:[6,7]},17:{h:rg(0,6),i:rg(1,6),w:rg(4,6),c:[7,8,9]}};
  const S4=[
    ['stove: the pot and the flame ring on every frame that shows it (slide 2 frames 0 to 2)',all(2,rg(0,2),['the pot','the flame ring'])],
    ['fireworks: each burst (red, green, yellow, blue) with its label on sky and metals (slide 3 frames 0 and 1)',all(3,[0,1],['the red burst','the green burst','the yellow burst','the blue burst'])],
    ['emSpectrum: the visible band alone on visible (slide 6 frame 0); the bar, the wave and the six sources on regions (slide 6 frame 2), and no visible band part there (brief 02: it repeated the bar\'s); the bar, the visible band, the wave and the sources with the marker on h656, na589 and mw (slide 8 frames 0 to 10) and with the three trend rows on trends (slide 12 frames 0 and 1)',
      all(6,[0],['the visible band'])&&none(6,[0],'the wave')&&none(6,[0],'the bar')&&all(6,[2],['the bar','the wave'].concat(SRC))&&none(6,[2],'the visible band')&&all(8,rg(0,10),['the bar','the visible band','the wave','the marker'].concat(SRC))
      &&all(12,[0,1],['the bar','the visible band','the wave','the wavelength row','the frequency row','the energy per photon row'].concat(SRC))&&none(12,[0,1],'the marker')&&none(6,[0,2],'the marker')&&none(8,rg(0,10),'the wavelength row')],
    ['waves: each wave and the point with its counts on two and pass (slide 7 frames 0 to 2)',all(7,rg(0,2),['light A','light B','the point'])],
    ['photons: each beam on packets (slide 9 frames 0 and 2); the bar chart on bars and uv (slide 9 frame 3, slide 10 frame 7); each packet with its label on pair, e-red and e-violet (slide 10 frames 0 to 5) and on uv-q (the UV lamp and its packet, frame 6); each lamp with its patch on lamps, fade and each (slide 11 frames 1 to 5), the two chips on each (frame 5)',
      all(9,[0,2],['the red beam','the blue-green beam','the violet beam'])&&all(9,[3],['the bar chart'])&&none(9,[0,2],'the bar chart')&&all(10,rg(0,5),['the red packet','the violet packet'])&&all(10,[6],['the UV lamp','the UV packet'])&&all(10,[7],['the bar chart'])
      &&all(11,rg(1,5),['the bright red lamp','the dim UV lamp, 254 nm'])&&all(11,[5],['the chip "many photons, each about 3 × 10⁻¹⁹ J"','the chip "few photons, each 7.82 × 10⁻¹⁹ J"'])&&none(11,rg(1,4),'the chip')],
    ['flame: the burner with its flame and the label on every frame (slide 14 frames 0 to 5)',all(14,rg(0,5),['the burner with its flame','the label'])],
    ['scope: the instrument row and the strip on cont, emis, ask and abs (slide 15 frames 0 to 3); each strip on same (frame 4)',all(15,rg(0,3),['the instrument row','the strip'])&&all(15,[4],['the emission strip','the absorption strip'])&&none(15,[4],'the instrument row')],
    ['levels: the ladder on every frame (slides 16 and 17); the drop with its labels on drop32 and drop42 (slide 16 frames 3 and 5) and none on ladder, up and ask42; each drop on e32, e42 and ask52 (slide 17 frames 0 to 7); the four drops and the strip on all (frames 8 and 9)',
      all(16,rg(0,5),['the ladder'])&&all(16,[3,5],['the drop with its labels'])&&none(16,[0,1,2,4],'the drop')&&all(17,rg(0,9),['the ladder'])&&all(17,rg(0,3),['the drop from n = 3'])&&all(17,rg(4,6),['the drop from n = 4'])&&all(17,[7],['the drop from n = 5'])
      &&none(17,rg(0,7),'the strip')&&all(17,[8,9],['the drop from n = 3','the drop from n = 4','the drop from n = 5','the drop from n = 6','the strip'])],
    ['prints: each reference strip on library, mystery, match and lamp (slide 18 frames 0 to 4); the mystery lamp on mystery and match (frames 1 and 2); the street lamp and the inset on lamp (frames 3 and 4); the Sun\'s strip on sun (frame 5)',
      all(18,rg(0,4),['the hydrogen strip','the helium strip','the sodium strip','the mercury strip'])&&all(18,[1,2],['the mystery lamp'])&&all(18,[3,4],['the street lamp','the inset'])&&none(18,[0,3,4,5],'the mystery')&&all(18,[5],["the Sun's strip"])&&none(18,rg(0,2),'the inset')]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${Object.values(H).reduce((a,o)=>a+Object.keys(o).length,0)} hosts, ${nHF} host-frames)`,
    nHF===72&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))&&rec.filter(r=>r.kind==='animation').length===nHF],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card, the check or the table's rows are the units there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  [`each check beside its picture: the host and the check both units (${SIDE.map(([s,fs,,id])=>id+' '+s+'.'+fs.join('/')).join(', ')}); slide 6's answer frame: the spectrum and the check in the band (6.2)`,
    SIDE.every(([s,fs,h,id])=>fs.every(f=>anim(s,f,h)&&kind(s,f,'check',id)))&&anim(6,2,'s06-sim')&&kind(6,2,'card','s06-check')],
  ['slide 6\'s first check zooms as a card (data-zoom="card") on its check frame, alone with its question and options, and on its answer frame, the answer line and the chips in the band (6.1 and 6.2); no other check is a card',
    [1,2].every(f=>kind(6,f,'card','s06-check'))&&!has(6,1,r=>r.id!=='s06-check')&&rec.filter(r=>/-check$/.test(r.id||'')&&r.kind==='card'&&r.id!=='s06-check'&&!/^s2[0-3]-check$/.test(r.id)).length===0&&!rec.some(r=>r.kind==='cover')],
  ['slide 5: the targets cards (2.4.1 and 2.4.2 on frame 0, 2.4.3 and 2.4.4 on frame 1, 2.4.5 and 2.4.6 on frame 2), each word card a unit (2 on frame 3: w1 and w2; 2 on frames 4 and 5: w3 and w4) and the color legend (frame 5)',
    kind(5,0,'card','s05-ican')&&kind(5,1,'card','s05-ican2')&&kind(5,2,'card','s05-ican3')&&!has(5,0,r=>r.id==='s05-ican2')&&!has(5,1,r=>r.id==='s05-ican')&&nK(5,3,'wcard')===2&&[4,5].every(f=>nK(5,f,'wcard')===2)
    &&[1,2].every(i=>kind(5,3,'wcard','s05-w'+i))&&[4,5].every(f=>[3,4].every(i=>kind(5,f,'wcard','s05-w'+i)))&&kind(5,5,'legend','s05-leg')&&!rg(0,4).some(f=>has(5,f,r=>r.kind==='legend'))],
  [`the two tables row by row: slide 11's six rows of the reading's table (frame 0) and slide 14's ${nK(14,6,'row',r=>r.id==='s14-tbl')} rows of the seven salts (frame 6), each with its reading line; slide 13's three warm-up rows on every frame`,
    nK(11,0,'row',r=>r.id==='s11-tbl')===6&&nK(14,6,'row',r=>r.id==='s14-tbl')===4&&kind(11,0,'line')&&kind(14,6,'line')&&rg(0,4).every(f=>nK(13,f,'row',r=>r.id==='s13-tbl')===3)],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))&&rec.filter(r=>r.kind==='rule').length===RULES.length],
  ['slide 12, the summary: each trend row (wavelength, frequency, energy per photon) a unit, with the chart, and the thread card, on both frames',[0,1].every(f=>kind(12,f,'card','s12-th')&&anim(12,f,'s12-sim'))&&all(12,[0,1],['the wavelength row','the frequency row','the energy per photon row'])],
  [`the example columns' rows each a unit (slides 8, 10 and 17): the steps, the I do and the we do on their frames, then the you do alone (the check, ${Object.entries(EX).map(([s,e])=>s+'.'+e.c.join('/')).join(', ')}); slide 17's four-lines card on frame 9`,
    Object.entries(EX).every(([s,e])=>{s=+s;const P='s'+String(s).padStart(2,'0');return e.h.every(f=>kind(s,f,'card',P+'-h'))&&e.i.every(f=>kind(s,f,'card',P+'-i'))&&e.w.every(f=>kind(s,f,'card',P+'-w'))
      &&!rg(0,e.i[0]-1).some(f=>has(s,f,r=>r.id===P+'-i'))&&!rg(0,e.w[0]-1).some(f=>has(s,f,r=>r.id===P+'-w'))&&e.c.every(f=>kind(s,f,'check',P+'-check')&&!has(s,f,r=>[P+'-h',P+'-i',P+'-w'].includes(r.id)))&&!e.h.some(f=>has(s,f,r=>r.id===P+'-check'))})
    &&kind(17,9,'card','s17-four')&&!rg(0,8).some(f=>has(17,f,r=>r.id==='s17-four'))],
  [`each caption row under a picture is a unit on every frame that shows it (${nCap}: ${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the bands of slides 2 and 3`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>has(+s,f,r=>r.kind==='caprow'&&r.id===id)))&&rec.filter(r=>r.kind==='caprow').length===nCap&&rg(0,2).every(f=>kind(2,f,'card','s02-row'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))],
  [`the units of plan section 4: ${S4.map(x=>x[0]).join('; ')}`,S4.every(x=>x[1])],
  ['every prompt of the routine slides is a unit: the cover\'s driving question and R800 strip; slide 3\'s driving question with the frames and the bank; slide 4\'s prompt and each question; slide 13\'s word bank and rows; slide 19\'s prompt, rail and five steps; each checkpoint\'s prompt and phase cards (read, think, talk, write, self-check, sample); slide 23\'s three answers with "Hands up", the driving question with the rail, the frames card, the self-check and the samples; slide 24\'s scale and its targets (2 a frame); slide 25\'s three mission cards and the next lesson',
    kind(1,0,'prompt')&&kind(1,0,'r800')&&kind(3,2,'prompt','s03-dq')&&kind(3,2,'frames')&&kind(3,2,'bank')&&rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(1,4).every(f=>kind(13,f,'card'))
    &&rg(0,5).every(f=>kind(19,f,'prompt')&&kind(19,f,'rail')&&rg(1,5).every(i=>kind(19,f,'li','s19-s'+i)))
    &&[20,21,22].every(s=>rg(0,3).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check')&&kind(s,f,'card','s'+s+'-write'))&&kind(s,5,'card','s'+s+'-sample')&&rg(0,5).every(f=>kind(s,f,'rail')))
    &&rg(0,2).every(f=>kind(23,f,'check','s23-p'+(f+1))&&kind(23,f,'handsup'))&&rg(3,6).every(f=>kind(23,f,'prompt')&&kind(23,f,'rail'))&&rg(3,5).every(f=>kind(23,f,'card','s23-fr'))&&[4,5].every(f=>kind(23,f,'card','s23-check'))&&kind(23,5,'card','s23-sample')&&kind(23,6,'card','s23-sample2')
    &&rg(0,2).every(f=>kind(24,f,'scale')&&nK(24,f,'li')===2&&kind(24,f,'li','s24-t'+(2*f+1))&&kind(24,f,'li','s24-t'+(2*f+2)))&&nK(25,0,'card')===4],
  [`every check card with its options (twelve of the thirteen checks, the three Predict now questions on slide 4 and the three answers on slide 23: ${CHECKS.length}; the thirteenth, slide 6's first, zooms in its cover)`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
