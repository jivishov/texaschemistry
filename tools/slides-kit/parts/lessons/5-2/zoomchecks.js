// Lesson 5.2: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows its
// options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame counts are those of gen_slides.py's TIMES.
const NF={2:6,6:10,7:8,8:9,9:8,10:9,11:10,12:9,15:8,16:10,17:10,18:11,19:12};
const fr=s=>[...Array(NF[s]).keys()];
const MAPF=[[17,5],[18,4],[19,3],[19,7]],BENCH=['copper','aluminum','sodium chloride','sucrose','water'];
module.exports=(rec,{has,cnt})=>[
  ['every animation host is a unit with fill 0.6 or more on every frame that shows it',Object.keys(NF).every(s=>fr(+s).every(f=>has(+s,f,r=>r.kind==='animation'&&r.id==='s'+String(s).padStart(2,'0')+'-sim'&&r.fill>=.6)))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['slide 5: each of the eight word cards is a unit',cnt(5,1,r=>r.kind==='wcard')===8&&cnt(5,2,r=>r.kind==='wcard')===8],
  ['slide 5: the color legend is a unit',has(5,2,r=>r.kind==='legend')],
  ['slide 13: each of the four columns of the summary table is a unit, and the row labels (the only unit of the empty table)',[4,5,6].every(f=>cnt(13,f,r=>r.kind==='column'&&/^s13-k/.test(r.id))===4)&&[0,4].every(f=>has(13,f,r=>r.id==='s13-rh'))],
  ['slide 14: each warm-up answer row is a unit (3)',cnt(14,4,r=>r.kind==='row')===3],
  ['slide 19: each you-do answer row is a unit (3)',cnt(19,11,r=>r.kind==='row')===3],
  ['slides 17 to 19: each station, the bridge, the fraction and the result of massMap are units',MAPF.every(([s,f])=>['grams','moles','particles','the bridge','the fraction','the result'].every(l=>has(s,f,r=>r.kind==='part'&&r.label===l)))],
  ['slide 12: each bench sample with its chips, and the ruler, are units',[1,3].every(f=>BENCH.concat(['the ruler']).every(l=>has(12,f,r=>r.kind==='part'&&r.label===l)))],
  ['the cards with a chip row are units (slide 6)',has(6,2,r=>r.id==='s06-c1')],
  ['every rule card is a unit on its frame',[[6,7],[7,5],[8,6],[9,5],[10,6],[11,7],[15,5],[16,7],[17,7],[18,8]].every(([s,f])=>has(s,f,r=>r.kind==='rule'))&&cnt(12,6,r=>r.kind==='p')===3],
  ['every prompt of the routine slides is a unit (slides 4, 20 to 25)',[[4,0],[20,0],[21,0],[22,0],[23,0],[24,3],[25,0]].every(([s,f])=>s===25?has(s,f,r=>r.kind==='scale'):has(s,f,r=>r.kind==='prompt'))],
  ['the caption under the picture is a unit (slides 10 and 11)',has(10,0,r=>r.kind==='caption')&&has(11,3,r=>r.kind==='caption')],
  ['every check card with its options (11)',new Set(rec.filter(r=>r.kind==='check'&&/-check$/.test(r.id)).map(r=>r.id)).size===11]];
