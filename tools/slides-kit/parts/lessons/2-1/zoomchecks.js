// Lesson 2.1: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows
// its options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame numbers are those of gen_slides.py (slides from 1, frames from 0). Every slide
// carries at most one host. The frames of an animation slide with its host hidden are covers (a card, a prediction, a rule card, a check
// that stands alone, slide 20's you do): there the cover card is the unit. Fix 01a: slide 12's check (frame 2) and slide 18's check and
// answer (frames 4 and 5) stand beside their pictures, so those frames are host-frames, not covers. The units of plan section 4 are
// the animations' sub-units, by their labels (sealedBox: the box with its probes, the candidates with their chips; atomRow: the field, the chip; daltonPair: each
// bar pair with its labels, the steps, the chip; atomModels: each model, each chip, the caption; cathodeTube: the tube, the plates, the
// labels, the chip; goldFoil: the source, the foil, the ring, the counters, the atom row; bohrLadder: the lamp, the prism and strip, the
// ladder, each drop; uncertainty: each curve with its label; cloud: the cloud, the counter, the ring).
const rg=(a,b)=>[...Array(b-a+1).keys()].map(i=>a+i);
const H={2:{'s02-sim':rg(1,8)},3:{'s03-sim':[0,1]},7:{'s07-sim':[0,1,2,3,5,6,7,8]},8:{'s08-sim':[2,5]},9:{'s09-sim':rg(0,5)},10:{'s10-sim':[0,1,5,6]},11:{'s11-sim':[2,3]},
  12:{'s12-sim':[0,2,3,4,5,6,7]},13:{'s13-sim':rg(0,2)},14:{'s14-sim':rg(0,3)},16:{'s16-sim':[0,1,2,5,6,7,8,9,10]},17:{'s17-sim':rg(2,4)},18:{'s18-sim':rg(0,5).concat([7])},19:{'s19-sim':rg(0,2)},
  20:{'s20-sim':[0,1,2,3,4,5,7]}};
module.exports=(rec,{has,cnt})=>{
  const part=(s,f,l)=>has(s,f,r=>r.kind==='part'&&(r.label===l||(l.endsWith('*')&&(r.label||'').startsWith(l.slice(0,-1))))&&r.fill>=.6),all=(s,fs,ls)=>fs.every(f=>ls.every(l=>part(s,f,l)));
  const none=(s,fs,l)=>!fs.some(f=>has(s,f,r=>r.kind==='part'&&(r.label||'').startsWith(l)));
  const kind=(s,f,k,id)=>has(s,f,r=>r.kind===k&&(!id||r.id===id)&&r.fill>=.6),anim=(s,f,id)=>has(s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6);
  const nK=(s,f,k,pred)=>cnt(s,f,r=>r.kind===k&&r.fill>=.6&&(!pred||pred(r)));
  const nHF=Object.values(H).reduce((a,o)=>a+Object.values(o).reduce((b,v)=>b+v.length,0),0);
  const COVER=[[7,4,'rule','s07-law'],[8,0,'prompt','s08-pr'],[8,1,'card','s08-c1'],[8,3,'check','s08-check'],[8,4,'check','s08-check'],[8,6,'card','s08-c2'],[8,7,'card','s08-c3'],
    [10,2,'card','s10-c1'],[10,3,'prompt','s10-pr'],[10,4,'card','s10-c2'],[10,7,'check','s10-check'],[10,8,'check','s10-check'],[10,9,'rule','s10-key'],
    [11,0,'prompt','s11-pr'],[11,1,'card','s11-c1'],[11,4,'check','s11-check'],[11,5,'check','s11-check'],[11,6,'card','s11-c2'],[12,1,'card','s12-c1'],[12,8,'card','s12-c2'],
    [13,3,'rule','s13-rule'],[13,4,'check','s13-check'],[13,5,'check','s13-check'],[13,6,'card','s13-c1'],[13,7,'card','s13-c2'],[16,3,'card','s16-c1'],[16,4,'rule','s16-ra'],[16,11,'card','s16-c2'],[16,12,'card','s16-c3'],
    [17,0,'card','s17-c1'],[17,1,'card','s17-c2'],[17,5,'rule','s17-rule'],[17,6,'check','s17-check'],[17,7,'check','s17-check'],[18,6,'rule','s18-rule'],[18,8,'card','s18-c1'],
    [19,3,'check','s19-check'],[19,4,'check','s19-check'],[19,5,'rule','s19-key'],[20,6,'card']];
  /* the caption row under each picture (one per frame) */
  const CAPROW={7:[[0,'s07-p0'],[1,'s07-p1'],[2,'s07-p2'],[5,'s07-p3']],8:[[5,'s08-p0']],9:rg(0,3).map(f=>[f,'s09-p'+f]),10:[[0,'s10-p0'],[1,'s10-p1'],[5,'s10-p2'],[6,'s10-p3']],11:[[2,'s11-p0'],[3,'s11-p1']],
    12:[[0,'s12-p0'],[4,'s12-p1'],[6,'s12-p2'],[7,'s12-p3']],13:rg(0,2).map(f=>[f,'s13-p'+f]),16:[[0,'s16-p0'],[1,'s16-p1'],[2,'s16-p2'],[6,'s16-p3'],[7,'s16-p4'],[10,'s16-p5']],17:rg(2,4).map(f=>[f,'s17-p'+(f-2)]),
    18:[[0,'s18-p0'],[1,'s18-p1'],[2,'s18-p2'],[3,'s18-p3'],[7,'s18-p4']],19:rg(0,2).map(f=>[f,'s19-p'+f])};
  const RULES=[[6,1,'s06-law1'],[6,5,'s06-law2'],[7,4,'s07-law'],[8,2,'s08-post'],[10,9,'s10-key'],[13,3,'s13-rule'],[16,4,'s16-ra'],[16,5,'s16-rbc'],[17,5,'s17-rule'],[18,6,'s18-rule'],[19,5,'s19-key']];
  const CHECKS=['s04-q1','s04-q2','s04-q3','s06-check','s07-check','s08-check','s09-check','s10-check','s11-check','s12-check','s12-vote','s13-check','s16-check','s17-check','s18-check','s19-check','s25-p1','s25-p2','s25-p3'];
  const S4=[
    ['sealedBox: the box with its probes and the candidates with their chips (slide 2 frames 1 to 8)',all(2,rg(1,8),['the sealed box*','the candidates*'])],
    ['atomRow: the field (slide 3 frames 0 and 1) and the hair chip (frame 1 only)',all(3,[0,1],['the field of atoms'])&&part(3,1,'the hair chip')&&none(3,[0],'the hair chip')],
    ['daltonPair: each bar pair with its labels on every frame (slide 7), the steps and the chip on the ratio stages only (frames 3 and 6)',all(7,[0,1,2,3,5,6,7,8],['compound 1','compound 2'])&&all(7,[3,6],['the steps','the ratio chip'])&&none(7,[0,1,2,5,7,8],'the steps')&&none(7,[0,1,2,5,7,8],'the ratio chip')],
    ['atomModels: each model (slide 8 Dalton\'s atom, then carbon monoxide and carbon dioxide; slide 11 Thomson\'s model and its labels; slide 14 three, slide 19 five, slide 20 two per court stage), each evidence chip on slide 19 frame 2 only, the caption with every drawn center',
      part(8,2,"Dalton's atom")&&all(8,[5],['carbon monoxide','carbon dioxide'])&&all(11,[2,3],["Thomson's model",'the labels'])&&all(14,rg(0,3),['Dalton','Thomson','Rutherford','the caption'])
      &&all(19,rg(0,2),['Dalton','Thomson','Rutherford','Bohr','Quantum model','the caption'])&&['Dalton','Thomson','Rutherford','Bohr','Quantum model'].every(m=>part(19,2,'the evidence for '+m))&&none(19,[0,1],'the evidence')
      &&all(20,rg(0,4),['Dalton','Thomson'])&&all(20,[5],['Thomson','Rutherford','the caption'])&&all(20,[7],['Rutherford','Bohr','the caption'])&&none(20,rg(0,4),'the caption')],
    ['cathodeTube: the tube and its labels on every frame (slides 9 and 10), the plates from the plates stage (slide 9 frames 3 to 5; slide 10 frames 0, 1, 5 and 6), the magnet on balance, the materials and the chip on swap',
      all(9,rg(0,5),['the tube','the labels'])&&all(9,rg(3,5),['the plates'])&&none(9,[0,1,2],'the plates')&&all(10,[0,1,5,6],['the tube','the labels','the plates'])&&part(10,1,'the magnet')&&all(10,[6],['the metals and gases','the chip'])&&none(10,[0,1,5],'the chip')],
    ['goldFoil: the source, the foil, the ring and the counters on every lab frame (slide 12 frames 0 and 2 to 7); the atom row on slide 13 frames 0 to 2',
      all(12,[0,2,3,4,5,6,7],['the alpha source','the foil','the ring','the counters'])&&all(13,rg(0,2),['the gold atoms and the alpha particles'])],
    ['bohrLadder: the lamp (slide 16 frames 0 to 2), the prism and strip (frame 2), the ladder and the strip (frames 5 to 10), the chip on drop32 and drop62 (frames 7 to 9), each of the four drops on all (frame 10)',
      all(16,[0,1,2],['the lamp'])&&part(16,2,'the prism and the strip')&&none(16,[0,1],'the prism')&&all(16,rg(5,10),['the ladder','the strip'])&&all(16,rg(7,9),['the chip'])&&none(16,[5,6,10],'the chip')
      &&[3,4,5,6].every(n=>part(16,10,'the drop from n = '+n))&&none(16,rg(5,9),'the drop')],
    ['uncertainty: each curve with its label (slide 17 frames 2 to 4), the "narrow here, wide there" label on pin (frame 4) only',all(17,rg(2,4),['Where is it? (position)*','Where is it going? (momentum)*'])&&part(17,4,'the label')&&none(17,[2,3],'the label')],
    ['cloud: the cloud and the counter on every frame (slide 18 frames 0 to 5 and 7; frames 4 and 5 beside the check, in the narrow layout), the ring and its chip on orbit (frame 7) only',all(18,rg(0,5).concat([7]),['the cloud','the counter'])&&all(18,[7],['the ring','the orbit chip'])&&none(18,rg(0,5),'the ring')]];
  return [
  [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${Object.keys(H).length} slides, ${nHF} host-frames)`,
    nHF===75&&Object.entries(H).every(([s,o])=>Object.entries(o).every(([id,v])=>v.every(f=>anim(+s,f,id))))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  [`no animation unit on the cover frames (${COVER.length}: ${COVER.map(([s,f])=>s+'.'+f).join(', ')}); the cover card is a unit there`,
    COVER.every(([s,f,k,id])=>!has(s,f,r=>r.kind==='animation'||r.kind==='part')&&kind(s,f,k,id))],
  ['slide 5: the targets card (frame 0), each word card a unit (4, then 3, then 2: w1 to w9) and the color legend (frame 4); slide 15: the targets card (frame 5), each word card a unit (2, then 3: w1 to w5)',
    kind(5,0,'card','s05-ican')&&nK(5,1,'wcard')===4&&nK(5,2,'wcard')===3&&[3,4].every(f=>nK(5,f,'wcard')===2)&&rg(1,9).every(i=>rec.some(r=>r.s===5&&r.kind==='wcard'&&r.id==='s05-w'+i&&r.fill>=.6))&&kind(5,4,'legend','s05-leg')
    &&kind(15,5,'card','s15-ican')&&nK(15,6,'wcard')===2&&nK(15,7,'wcard')===3&&rg(1,5).every(i=>rec.some(r=>r.s===15&&r.kind==='wcard'&&r.id==='s15-w'+i&&r.fill>=.6))],
  ['slide 6: the mass table\'s rows each a unit: the three water rows (frames 2 and 4), the four rows with hydrogen peroxide (frames 6 to 8, beside the check on 7 and 8)',
    [2,4].every(f=>nK(6,f,'row',r=>r.id==='s06-tbl')===3)&&rg(6,8).every(f=>nK(6,f,'row',r=>r.id==='s06-tbl')===4)&&[7,8].every(f=>kind(6,f,'check','s06-check'))],
  [`every rule card is a unit on its frame (${RULES.map(([s,f,id])=>id+' '+f).join(', ')})`,RULES.every(([s,f,id])=>kind(s,f,'rule',id))],
  ['slide 14: each line under a model a unit from its press (Dalton from frame 0, Thomson from 1, Rutherford from 2), not before; the thread line on frame 3; the three models and the caption on every frame',
    rg(0,3).every(f=>kind(14,f,'strip','s14-l1'))&&rg(1,3).every(f=>kind(14,f,'strip','s14-l2'))&&rg(2,3).every(f=>kind(14,f,'strip','s14-l3'))&&!has(14,0,r=>r.id==='s14-l2'||r.id==='s14-l3')&&!has(14,1,r=>r.id==='s14-l3')
    &&kind(14,3,'line','s14-th')&&!rg(0,2).some(f=>has(14,f,r=>r.id==='s14-th'))],
  ['slide 15: each warm-up row (question and answer) a unit (3) on frames 0 to 4, the notebook card with its frames from frame 1',rg(0,4).every(f=>nK(15,f,'row',r=>r.id==='s15-tbl')===3)&&rg(1,4).every(f=>kind(15,f,'card'))&&!kind(15,0,'card')],
  ['slide 20: the court\'s heading and its rows each a unit: the I do row from frame 0, the we do row from frame 3, the you-do answer row on frame 7 (3 rows); the you do card on frame 6',
    rg(0,7).every(f=>kind(20,f,'card','s20-h')&&kind(20,f,'card','s20-i'))&&rg(3,7).every(f=>kind(20,f,'card','s20-w'))&&kind(20,7,'card','s20-ya')&&!rg(0,2).some(f=>has(20,f,r=>r.id==='s20-w'))&&!rg(0,6).some(f=>has(20,f,r=>r.id==='s20-ya'))
    &&nK(20,7,'card',r=>['s20-i','s20-w','s20-ya'].includes(r.id))===3],
  [`each caption row under a picture is a unit on every frame that shows it (${Object.entries(CAPROW).map(([s,v])=>'slide '+s+' '+v.map(x=>x[0]).join('/')).join('; ')}); the bands of slides 2 and 3`,
    Object.entries(CAPROW).every(([s,v])=>v.every(([f,id])=>kind(+s,f,'caprow',id)))&&rg(1,8).every(f=>kind(2,f,'card','s02-row'))&&[0,1].every(f=>kind(3,f,'card','s03-band'))],
  [`the units of plan section 4: ${S4.map(x=>x[0]).join('; ')}`,S4.every(x=>x[1])],
  ['every prompt of the routine slides is a unit: slide 4\'s prompt and each question, slide 21\'s prompt, rail and five steps, each checkpoint\'s prompt and phase cards (read, think, talk, write, self-check, sample), slide 25\'s three answers with "Hands up", the driving question with the frames card, the self-check and the samples, slide 26\'s scale and the three targets of each frame, slide 27\'s mission cards; the driving question on slides 1 and 3 and slide 3\'s starter',
    rg(0,2).every(f=>kind(4,f,'prompt')&&kind(4,f,'check','s04-q'+(f+1)))&&rg(0,5).every(f=>kind(21,f,'prompt')&&kind(21,f,'rail')&&rg(1,5).every(i=>kind(21,f,'li','s21-s'+i)))
    &&[22,23,24].every(s=>rg(0,4).every(f=>kind(s,f,'prompt','s'+s+'-pr'))&&['read','think','talk','write'].every((p,f)=>kind(s,f,'card','s'+s+'-'+p))&&[4,5].every(f=>kind(s,f,'card','s'+s+'-check'))&&kind(s,5,'card','s'+s+'-sample'))
    &&rg(0,2).every(f=>kind(25,f,'check','s25-p'+(f+1))&&kind(25,f,'handsup'))&&rg(3,8).every(f=>kind(25,f,'prompt'))&&rg(3,7).every(f=>kind(25,f,'card','s25-fr'))&&[6,7].every(f=>kind(25,f,'card','s25-check'))&&kind(25,7,'card','s25-sample')&&kind(25,8,'card','s25-sample2')
    &&[0,1].every(f=>kind(26,f,'scale')&&nK(26,f,'li')===3)&&nK(27,0,'card')>=4&&kind(1,0,'prompt')&&[2,3].every(f=>kind(3,f,'prompt','s03-dq'))&&kind(3,3,'frames')&&kind(3,3,'bank')],
  [`every check card with its options (the 12 checks, slide 12's vote, the three Predict now questions on slide 4 and the three answers on slide 25: ${CHECKS.length})`,
    new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size===CHECKS.length&&CHECKS.every(id=>rec.some(r=>r.kind==='check'&&r.id===id&&r.fill>=.6))]];};
