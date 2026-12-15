// Lesson 6.2: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py: slide 3 ends on its driving question (the weld
// hidden), slide 6 opens on the dancers' prompt and the rule card (its five patterns each a start frame and a play frame, f2 to f11; brief 02c), slides 12 and 15 on their rule cards, and slide 17's series card covers
// the beakers from frame 5 on. Slide 18 has two hosts: the thermite scene (s18-sim, frames 0 to 7) and the weld (s18-weld, frames 8
// to 10: frame 8 the weld at rest before the pour, clamp; frame 9 the pour, brief 02d).
// Slide 13's summary builds row by row (one row per reaction type), so the runtime zooms it by row (tbody rows are its units), not by column.
const AF={2:[0,7],3:[0,4],6:[2,14],7:[0,10],8:[0,10],9:[0,8],10:[0,8],11:[0,9],12:[1,9],15:[1,9],16:[0,8],17:[0,4],18:[0,7],19:[0,12]};
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i),fr=s=>rg(...AF[s]),hid=s=>'s'+String(s).padStart(2,'0')+'-sim';
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l,id)=>has(s,f,r=>r.kind==='part'&&r.label===l&&r.id===(id||hid(s))&&r.fill>=.6),all=(s,fs,ls,id)=>fs.every(f=>ls.every(l=>part(s,f,l,id)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const AT=s=>s===18?'s18-sim':hid(s);
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (14 slides, ${Object.keys(AF).reduce((a,s)=>a+fr(+s).length,0)+3} frames; slide 18: the scene on frames 0 to 7, the weld on 8 to 10)`,
    Object.keys(AF).every(s=>fr(+s).every(f=>anim(+s,f,AT(+s))))&&[8,9,10].every(f=>anim(18,f,'s18-weld'))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['no animation unit while the animation is hidden or covered (slide 3 frames 5, 6; slide 6 frames 0, 1; slide 12 frame 0; slide 15 frame 0; slide 17 frames 5 to 9); the driving question, prompt, rule and series cards are units there',
    [[3,5],[3,6],[6,0],[6,1],[12,0],[15,0],...rg(5,9).map(f=>[17,f])].every(([s,f])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part'))
    &&kind(3,5,'prompt','s03-dq')&&kind(6,0,'prompt','s06-c0')&&kind(6,1,'rule','s06-rc')&&kind(12,0,'rule')&&kind(15,0,'rule')&&rg(5,9).every(f=>kind(17,f,'card','s17-ser'))],
  ['slide 5: each of the eight word cards is a unit (4 and 4), the targets card and the color legend',cnt(5,1,r=>r.kind==='wcard')===4&&cnt(5,2,r=>r.kind==='wcard')===4
    &&rg(1,8).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,0,'card','s05-ican')&&kind(5,3,'legend','s05-leg')],
  ['slide 13: each row of the summary is a unit as it builds (1 to 5; the runtime zooms this table by row), the thread line, the write frame and the bank',
    rg(0,4).every(f=>cnt(13,f,r=>r.kind==='row'&&r.id==='s13-tbl'&&r.fill>=.6)===f+1)&&rg(5,6).every(f=>cnt(13,f,r=>r.kind==='row'&&r.id==='s13-tbl')===5)
    &&kind(13,5,'line','s13-thread')&&kind(13,6,'frames')&&kind(13,6,'bank')],
  ['slide 14: each warm-up answer row is a unit (3) on every frame, and the timer card',rg(0,4).every(f=>cnt(14,f,r=>r.kind==='row'&&r.id==='s14-tbl'&&r.fill>=.6)===3&&kind(14,f,'card'))],
  ['slide 19: each you-do row is a unit (3) on the you-do frames and the answers, with the you-do card',rg(8,12).every(f=>cnt(19,f,r=>r.kind==='row'&&r.id==='s19-yd'&&r.fill>=.6)===3&&kind(19,f,'card'))],
  ['slide 19: the steps card, the I do card and the we do cards are units',rg(0,5).every(f=>kind(19,f,'card','s19-steps'))&&rg(1,5).every(f=>kind(19,f,'card','s19-i'))&&kind(19,6,'card','s19-w')&&kind(19,7,'card','s19-w2')],
  ['the scenes (slides 7 to 11, 18): the 3D view on every key, the equation line and the tally on the form key',
    [7,8,9,10,11].every(s=>all(s,rg(0,3),['the 3D view'])&&all(s,[4],['the 3D view','the equation','the tally']))&&all(18,rg(0,2),['the 3D view'])&&all(18,[3],['the 3D view','the equation','the tally'])
    &&all(7,[5,6,7,8],['the 3D view'])&&all(8,[5,6],['the 3D view'])&&all(9,[5,6],['the 3D view'])&&all(10,[5],['the 3D view'])&&all(11,[5,6],['the 3D view'])&&all(18,rg(4,5),['the 3D view'])],
  ['the scenes\' equation lines on their check frames (slides 7, 8, 9, 10, 18; slides 10 and 18 show the equation alone, brief 01a), the products (11) and the tally where the answer shows it (8)',
    all(7,[9,10],['the equation'])&&all(8,rg(7,10),['the equation'])&&all(8,rg(8,10),['the tally'])&&all(9,[7,8],['the equation'])&&all(10,rg(6,8),['the equation'])&&all(18,[6,7],['the equation'])
    &&rg(6,8).every(f=>!has(10,f,r=>r.kind==='part'&&r.label==='the 3D view'))&&[6,7].every(f=>!has(18,f,r=>r.kind==='part'&&r.label==='the 3D view'))&&all(11,rg(7,9),['the products'])],
  ['each chip row of the scenes: slide 11\'s two pictures (too little oxygen, CO, plenty of oxygen, no color, no smell) and the canvas badge (No class activity makes CO.) on the answer frames',
    all(11,[8,9],['too little oxygen','plenty of oxygen','no color, no smell','the status badge'])&&[8,9].every(f=>cnt(11,f,r=>r.kind==='part'&&r.label==='CO, carbon monoxide'&&r.fill>=.6)===2)],
  ['the hook (slide 2): the floor with its dancers and the count line on every frame',rg(0,7).every(f=>part(2,f,'the floor and the dancers')&&has(2,f,r=>r.kind==='part'&&/alone|pair/.test(r.label)&&r.fill>=.6))],
  ['each beaker with its labels is a unit (slide 17: zinc from frame 0, copper from frame 3), and the status badge',all(17,rg(0,4),['the zinc beaker','the status badge'])&&all(17,[3,4],['the copper beaker'])],
  ['the weld drawing with its labels, its chip (molten iron) and its badge (slide 3 frames 0 to 4, slide 18 frames 8 to 10, the chip from the pour on, frames 9 and 10)',
    all(3,rg(0,4),['the weld','the status badge'])&&part(3,2,'Molten iron: about 2500 °C')&&all(18,[8,9,10],['the weld','the status badge'],'s18-weld')&&all(18,[9,10],['Molten iron: about 2500 °C'],'s18-weld')
    &&!has(18,8,r=>r.kind==='part'&&r.label==='Molten iron: about 2500 °C')],
  ['the bench: each term box row (the equation) and the tally on every frame (slides 15, 16, 19), and the step line where shown (19)',
    all(15,rg(1,9),['the equation','the tally'])&&all(16,rg(0,8),['the equation','the tally'])&&all(19,rg(0,12),['the equation','the tally'])&&all(19,[4,6],['the step line'])],
  ['the sorter (slide 12): the equation, the ladder and the result line',all(12,rg(1,7),['the equation','the ladder'])&&all(12,rg(4,7),['the result line'])&&all(12,[8,9],['the ladder'])&&all(12,[9],['the equation','the result line'])],
  ['the series card (slide 17) is one unit on frames 5 to 9 (a cover card; its four rows are not separate units)',rg(5,9).every(f=>cnt(17,f,r=>r.kind==='card'&&r.id==='s17-ser'&&r.fill>=.6)===1)],
  ['every rule card is a unit on its frames (slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18)',
    kind(6,1,'rule','s06-rc')&&rg(2,14).every(f=>kind(6,f,'rule','s06-rule'))&&rg(8,10).every(f=>kind(7,f,'rule','s07-rule'))&&rg(6,10).every(f=>kind(8,f,'rule','s08-rule'))
    &&rg(6,8).every(f=>kind(9,f,'rule','s09-rule'))&&kind(10,5,'rule','s10-rule')&&rg(5,6).every(f=>kind(11,f,'rule','s11-rule'))&&kind(12,0,'rule')&&kind(15,0,'rule')
    &&rg(5,8).every(f=>kind(16,f,'rule','s16-rule'))&&rg(6,9).every(f=>kind(17,f,'rule','s17-rule'))&&rg(4,7).every(f=>kind(18,f,'rule','s18-rule'))],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 24; slide 25 its scale) and the driving question (slides 1, 3)',
    rg(0,2).every(f=>kind(4,f,'prompt'))&&[[20,0],[21,0],[22,0],[23,0],[24,3]].every(([s,f])=>kind(s,f,'prompt'))&&kind(25,0,'scale')&&kind(1,0,'prompt')&&rg(5,6).every(f=>kind(3,f,'prompt','s03-dq'))],
  ['the caption under each scene, sorter and bench picture is a unit on every frame that shows it (slide 8 frame 3 and slide 12 frame 3: data-zoom="none"; slide 18 frame 8, the weld at rest before the pour: no caption yet)',
    [[6,2,12],[7,0,4],[8,0,2],[8,4,4],[9,0,4],[10,0,4],[11,0,4],[12,1,2],[12,4,7],[15,1,6],[16,0,4],[17,0,4],[18,0,3],[18,9,10]].every(([s,a,b])=>rg(a,b).every(f=>kind(s,f,'caprow')))
    &&!has(8,3,r=>r.kind==='caprow')&&!has(12,3,r=>r.kind==='caprow')&&!has(18,8,r=>r.kind==='caprow')],
  ['every check card with its options (the 11 checks, the three predict-now questions on slide 4 and the three answers on slide 24)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===17
    &&['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s15-check','s16-check','s17-check','s18-check','s24-p1','s24-p2','s24-p3'].every(id=>rec.some(r=>r.kind==='check'&&r.id===id))]];};
