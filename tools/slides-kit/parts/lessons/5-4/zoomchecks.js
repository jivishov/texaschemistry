// Lesson 5.4: the explicit zoom checks of brief 01 (V3), run by audits/zoom.js after its two generic checks (every zoomed check shows its
// options; every prompt on a routine slide is a unit). rec: one row per zoomed state {s, f, i, n, kind, label, id, mode, fill, …};
// has(s,f,pred) and cnt(s,f,pred) look rows up. Frame counts are those of gen_slides.py's TIMES.
const NF={2:6,6:10,7:8,8:8,9:9,10:7,11:9,12:9,13:11,16:10,17:7,18:8,19:7,20:10};
const HOST={2:'s02-sim',6:'s06-sim',7:'s07-sim',8:'s08-sim',9:'s09-sim',10:'s10-sim',11:'s11-sim',12:'s12-sim',13:'s13-sim',16:'s16-sim',17:'s17-sim',18:'s18-sim',19:'s19-sim'};
const fr=s=>[...Array(NF[s]).keys()];
module.exports=(rec,{has,cnt})=>{const parts=(s,f,labels)=>labels.every(l=>has(s,f,r=>r.kind==='part'&&r.label===l));return [
  ['every animation host is a unit with fill 0.6 or more on every frame that shows it',Object.entries(HOST).every(([s,id])=>fr(+s).every(f=>has(+s,f,r=>r.kind==='animation'&&r.id===id&&r.fill>=.6)))
    &&[0,1,2,7].every(f=>has(20,f,r=>r.kind==='animation'&&r.id==='s20-sim'&&r.fill>=.6))&&[3,4,5,6,8,9].every(f=>has(20,f,r=>r.kind==='animation'&&r.id==='s20-em'&&r.fill>=.6))],
  ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
  ['slide 5: each of the eight word cards is a unit (four per frame)',cnt(5,1,r=>r.kind==='wcard')===4&&cnt(5,2,r=>r.kind==='wcard')===4],
  ['slide 5: the color legend is a unit',has(5,3,r=>r.kind==='legend')],
  ['slide 14: each column of the summary table is a unit (the runtime zooms this table by column)',cnt(14,7,r=>r.kind==='column')===3],
  ['slide 15: each warm-up answer row is a unit (3)',cnt(15,4,r=>r.kind==='row')===3],
  ['slide 20: each you-do answer row is a unit (3)',cnt(20,9,r=>r.kind==='row')===3],
  ['pctBuilder: each tray row, the molar mass, the bar and the check line are units (slides 6, 7, 20)',parts(6,5,['H row','O row','the molar mass','the bar','the check'])&&parts(7,4,['Ca row','C row','O row','the bar','the check'])&&parts(20,2,['Na row','H row','C row','O row','the bar','the check'])
    &&parts(6,4,['H division'])&&parts(7,3,['Ca division','C division','O division'])],
  ['pctBar: each bar is a unit (slides 8, 9, 10)',parts(8,4,['water','carbon dioxide','calcium carbonate','baking soda'])&&parts(8,2,['water from a glacier','water made in a lab'])&&parts(9,4,['percent by mass','percent of atoms','the two atoms'])&&parts(10,3,['formaldehyde','glucose','the ratio'])],
  ['elementMass: each chain line is a unit (slides 11, 12, 20)',parts(11,4,['the sample','the sample bar','the decimal','the multiplication','the check'])&&parts(11,5,['the multiplication','the wrong division'])&&parts(11,0,['100 g of hematite'])
    &&parts(12,3,['a level teaspoon','the check'])&&parts(12,1,['the guideline'])&&parts(20,4,['the multiplication'])],
  ['ironOres: each ore column and each ingot is a unit (slide 13)',parts(13,5,['hematite','magnetite','iron(II) oxide','the iron in hematite','the iron in magnetite','the iron in iron(II) oxide'])&&parts(13,6,['molar masses'])&&parts(13,7,['real ore'])],
  ['crucible: the readings, each subtraction line, the percent and the ruler are units (slides 16, 17)',parts(16,6,['the readings','first subtraction','second subtraction','the percent'])&&parts(17,0,['the percent ruler','careful runs'])&&parts(17,2,['another group','too low'])],
  ['crucibleErrors: the fraction, the bar, the result, the ruler and each row of the error table are units (slides 18, 19)',parts(18,2,['the fraction','the product bar','the result','the percent ruler'])&&parts(19,3,['Smoke escapes','Heated too briefly','Nitride forms','Water absorbed'])],
  ['the card with a chip row is a unit (slide 25 answer 1)',has(25,0,r=>r.id==='s25-p1')],
  ['every rule card is a unit on its frame',[[6,7],[7,5],[8,5],[9,6],[10,4],[11,6],[12,6],[13,8],[16,7],[17,4],[18,5],[19,4]].every(([s,f])=>has(s,f,r=>r.kind==='rule'))],
  ['every prompt of the routine slides is a unit (slides 4, 21 to 26)',[[4,0],[21,0],[22,0],[23,0],[24,0],[25,3],[26,0]].every(([s,f])=>s===26?has(s,f,r=>r.kind==='scale'):has(s,f,r=>r.kind==='prompt'))],
  ['the caption under the picture is a unit (slides 7 and 20)',has(7,0,r=>r.kind==='caption')&&has(20,0,r=>r.kind==='caption')],
  ['every check card with its options (12)',new Set(rec.filter(r=>r.kind==='check').map(r=>r.id)).size>=12]]};
