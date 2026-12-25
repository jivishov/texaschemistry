// Lesson 8.2: every fact the deck states, recomputed here from the lesson sheet's own data and not from the deck's code. Used by
// chem.js (the placed deck) and scratch-check.js (the bench). Same shape as parts/lessons/8-1/facts.js: ARITH holds the printed values
// [name, value, as printed]; STAGES the facts of each of the 42 stages [animation, stage, meta => [name, pass, info]]; NUM the lines of
// the slides that print a number [slide, text, true when it recomputes].
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* data: the page's own COND (unit8/lesson-8-2.html, U2.U8.COND), read from the file, never copied: µS/cm and mS/cm at 25 °C unless
   marked; the CRC's by-mass rows at 20 °C. The molarities of those rows are the page's text ("about 0.14 M"), checked in PAGE below. */
const fs=require('fs'),path=require('path');
const HTML=fs.readFileSync(path.join(__dirname,'../../../../../unit8/lesson-8-2.html'),'utf8');
const PAGE=HTML.replace(/&nbsp;|&#160;/g,' ').replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span)\b[^>]*>/g,'').replace(/[\s\u00a0]+/g,' ');
const COND=(()=>{const i=HTML.indexOf('const COND={');if(i<0)throw new Error('facts: no COND in unit8/lesson-8-2.html');let k=HTML.indexOf('{',i),d=0,j=k;
  for(;j<HTML.length;j++){const c=HTML[j];if(c==='{')d++;else if(c==='}'&&!--d)break}return new Function('return '+HTML.slice(k,j+1))()})();
const C20=(row,p)=>COND.crc20[row][COND.crc20.pct.indexOf(p)];
const kappa=(f,C)=>{const t=COND.crc25,c=t.half.includes(f)?2*C:C,i=t.c.findIndex(x=>Math.abs(x-c)<1e-9);if(i<0)throw new Error('kappa '+f+' '+C);return t[f][i]*c};
const D={pure:COND.pure,distilled:COND.distilled,tap:COND.tap,goliad:COND.goliad,sea:COND.sea,kclStd:COND.kclStd.uS,
  at0100:COND.at0100,at0010:COND.at0010,
  crc20:{hcl:{M:0.14,mS:C20('HCl',0.5)},ac05:{M:0.083,mS:C20('acetic',0.5)},ac5:{M:COND.vinegarSaline.vinegar.M,mS:C20('acetic',5)},ac10:{M:1.7,mS:C20('acetic',10)},
    nacl:{M:COND.vinegarSaline.saline.M,mS:C20('NaCl',0.5)},nacl2:{M:0.34,mS:C20('NaCl',2)},ac20:{M:3.3,mS:C20('acetic',20)}},
  kcl20:{M:COND.kcl20.M,mS:+(COND.kcl20.uS/1000).toFixed(2)},molten:{S:COND.moltenNaCl.Scm,T:COND.moltenNaCl.T},acetic:{share:COND.aceticIonized.pct,inN:77}};
/* the page's sentences behind the CRC rows' molarities and the deck's other words (chem.js and the check below) */
const SAYS=[['0.5% hydrogen chloride','about 0.14 M'],['0.5% acetic acid','about 0.083 M'],['5% acetic acid','about 0.83 M'],['0.5% sodium chloride','about 0.086 M'],['10% acetic acid','about 1.7 M'],
  ['the vinegar and saline rows agree with COND','5% acetic acid is about as concentrated as vinegar, about 0.83 M. It reads 1.2 mS/cm'],['molten salt','3.60 S/cm at 807 °C'],['molten over salt water','about 340 times'],
  ['pure water','0.055 µS/cm'],['distilled water','about 1 µS/cm'],['two in a billion','two water molecules in a billion'],['acetic acid ionized','only about 1.3% of the molecules form ions'],
  ['the two acids','reads 45.1 mS/cm'],['acetic acid 0.5%','only 0.3 mS/cm'],['KCl at 20 °C','1.28 mS/cm'],['the trap','about 170 times'],['the three-ion salts','CaCl2 reads 2.31 mS/cm'],['HCl at 0.100 M','39.1 mS/cm'],
  ['Goliad','1,160'],['seawater','53,100'],['tap water','50 to 800'],['salt over acid','about seven times'],['acid over salt','nearly ten times'],['the Honors box','118.5'],['the Honors box','106.7'],['calcium chloride peak','183 mS/cm'],
  ['the safety box','only the teacher tests hydrochloric acid'],['the glossary','electrolito fuerte'],['the glossary','electrolito débil'],['the glossary','no electrolito'],['the glossary','ionización'],['the glossary','disociación'],
  ['the glossary','conductividad eléctrica']];
/* formula units: their ions with counts and charges, their atoms */
const FU={NaCl:{ions:{Na:1,Cl:1},atoms:2},CaCl2:{ions:{Ca:1,Cl:2},atoms:3},Na2SO4:{ions:{Na:2,SO4:1},atoms:7},K2CO3:{ions:{K:2,CO3:1},atoms:6},
  CaNO32:{ions:{Ca:1,NO3:2},atoms:9},K3PO4:{ions:{K:3,PO4:1},atoms:8},Al2SO43:{ions:{Al:2,SO4:3},atoms:17}};
const CHG={Na:1,K:1,Ca:2,Al:3,Cl:-1,NO3:-1,SO4:-2,CO3:-2,PO4:-3};
const ions=f=>Object.values(FU[f].ions).reduce((a,b)=>a+b,0),charge=f=>Object.entries(FU[f].ions).reduce((a,[k,n])=>a+CHG[k]*n,0);
const W={uS231:D.at0010.CaCl2*1000,uS107:D.at0100.NaCl*1000,uS092:0.92*1000,seaOverDist:D.sea/D.distilled,goliadOverDist:D.goliad.median/D.distilled,seaOverGoliad:D.sea/D.goliad.median,
  moltenOverSalt:D.molten.S*1000/D.at0100.NaCl,mol:{NaCl:ions('NaCl'),CaCl2:ions('CaCl2')},ratioIons:ions('CaCl2')/ions('NaCl'),
  ido:{Ca:0.500*1,Cl:0.500*2,all:0.500*3},wedo:{Na:0.200*2,SO4:0.200*1,all:0.200*3},yd:{Cl:0.30*2,Al:0.150*2,SO4:0.150*3,all:0.150*5},nitrate:0.10*2,nitrateAll:0.10*3,
  r10:D.at0010.CaCl2/D.at0010.NaCl,r11:D.at0100.HCl/D.at0100.NaCl,saltAcid:D.crc20.nacl.mS/D.crc20.ac5.mS,concAcid:D.crc20.ac5.M/D.crc20.nacl.M,trapConc:D.crc20.ac10.M/D.kcl20.M,
  acidPair:D.crc20.hcl.mS/D.crc20.ac05.mS,molarPair:D.crc20.hcl.M/D.crc20.ac05.M,s7:D.crc20.nacl2.mS/D.crc20.ac20.mS,s7conc:D.crc20.ac20.M/D.crc20.nacl2.M,ac77:100/77};
const ARITH=[['2.31 mS/cm in µS/cm',W.uS231,'2,310'],['10.7 mS/cm in µS/cm',W.uS107,'10,700'],['0.92 mS/cm in µS/cm',W.uS092,'920'],['seawater over Goliad (about 46 times)',W.seaOverGoliad,'46'],
  ['CaCl2 over NaCl ions',W.ratioIons,'1.5'],['I do: Ca2+ (mol)',W.ido.Ca,'0.500'],['I do: Cl- (mol)',W.ido.Cl,'1.00'],['I do: all (mol)',W.ido.all,'1.50'],['we do: Na+ (mol)',W.wedo.Na,'0.400'],
  ['we do: SO4 2- (mol)',W.wedo.SO4,'0.200'],['we do: all (mol)',W.wedo.all,'0.600'],['you do 2: Cl- (mol)',W.yd.Cl,'0.60'],['you do 3: Al3+ (mol)',W.yd.Al,'0.300'],['you do 3: SO4 2- (mol)',W.yd.SO4,'0.450'],
  ['you do 3: all (mol)',W.yd.all,'0.750'],['s5: nitrate (mol)',W.nitrate,'0.20'],['s5: all ions (mol)',W.nitrateAll,'0.30'],['we10: 2.31 / 1.18',W.r10,'1.96'],['we11: 39.1 / 10.7',W.r11,'3.65'],
  ['slide 18: salt over acid reading',W.saltAcid,'6.8'],['slide 18: acid over salt concentration (nearly ten times)',W.concAcid,'9.7'],['slide 18: trap concentration ratio (about 170 times)',W.trapConc,'170'],
  ['slide 16: 45.1 / 0.3',W.acidPair,'150'],['slide 16 notes: 0.14 / 0.083 (less than 2)',W.molarPair,'1.7'],['s7: 30.2 / 1.7 (about 18 times)',W.s7,'18'],['s7: 0.34 / 3.3 (about a tenth)',1/W.s7conc,'0.1'],
  ['about 1 in 77 is 1.3%',W.ac77,'1.3'],
  ['CRC 25 °C: NaCl at 0.010 M',kappa('NaCl',0.01),'1.18'],['CRC 25 °C: KCl at 0.010 M',kappa('KCl',0.01),'1.41'],['CRC 25 °C: CaCl2 at 0.010 M',kappa('CaCl2',0.01),'2.31'],
  ['CRC 25 °C: Na2SO4 at 0.010 M',kappa('Na2SO4',0.01),'2.13'],['CRC 25 °C: NaCl at 0.100 M',kappa('NaCl',0.1),'10.7'],['CRC 25 °C: HCl at 0.100 M',kappa('HCl',0.1),'39.1'],
  ['USGS 20 °C: 0.010 M KCl in mS/cm',COND.kcl20.uS/1000,'1.28']];
/* the values said with "about": [name, value, as said, the largest share it may be off] */
const APPROX=[['seawater over distilled water, about 48,000',W.seaOverDist,48000,.01],['Goliad over distilled water, about 1,000 times',W.goliadOverDist,1000,.06],
  ['molten salt over 0.100 M salt water, about 340 times',W.moltenOverSalt,340,.02],['slide 18: salt over acid reading, about seven times',W.saltAcid,7,.03],['slide 18: acid over salt concentration, nearly ten times',W.concAcid,10,.04],
  ['seawater more than 10,000 times distilled water',W.seaOverDist,10000,-1]];
/* the lines on the slides that print a number: [slide, the line as read, recomputed]; filled by gen_slides' wording (chem.js reads them) */
const NUM=[['s03','They differ by more than 10,000 times.',W.seaOverDist>10000],['s03','53,100 µS/cm',D.sea===53100],['s03','1,160 µS/cm',D.goliad.median===1160],
  ['s06','1 mS/cm = 1,000 µS/cm.',true],['s06','10.7 mS/cm = 10,700 µS/cm',agrees(W.uS107,'10,700')],['s06','2.31 × 1,000 = 2,310.',agrees(W.uS231,'2,310')],['s06','1,413 µS/cm',D.kclStd===1413],
  ['s07','0.100 M sodium chloride reads 10.7 mS/cm, or 10,700 µS/cm.',D.at0100.NaCl===10.7&&agrees(W.uS107,'10,700')],['s07','reads about 1 µS/cm.',Math.round(D.distilled)===1],
  ['s08','Pure water is calculated to read 0.055 µS/cm.',D.pure===0.055],['s08','Tap water reads about 50 to 800 µS/cm.',eq(D.tap,[50,800])],['s08','The river at Goliad: about 1,160.',D.goliad.median===1160],
  ['s08','0.100 M salt water reads 10,700 µS/cm.',agrees(W.uS107,'10,700')],['s08','Seawater: about 53,100.',D.sea===53100],
  ['s10','Molten sodium chloride conducts 3.60 S/cm.',D.molten.S===3.6],['s10','Molten salt at 807 °C',D.molten.T===807],['s10','That is about 340 times 0.100 M salt water at 25 °C.',Math.abs(W.moltenOverSalt/340-1)<.02],
  ['s11','The 2 means two Cl⁻ ions.',FU.CaCl2.ions.Cl===2],['s11','Three ions, not seven.',ions('Na2SO4')===3&&FU.Na2SO4.atoms===7],['s11','two K⁺ and one carbonate ion.',ions('K2CO3')===3],
  ['s12','Atoms: 1 Ca and 2 Cl on each side.',FU.CaCl2.ions.Ca===1&&FU.CaCl2.ions.Cl===2],['s12','Charges: (+2) + 2(−1) = 0.',charge('CaCl2')===0],['s12','5 ions. Charges: 2(+3) + 3(−2) = 0.',ions('Al2SO43')===5&&charge('Al2SO43')===0],
  ['s14','920 µS/cm. Multiply by 1,000.',agrees(W.uS092,'920')],['s14','CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). Three ions.',ions('CaCl2')===3&&charge('CaCl2')===0],
  ['s15','1 mol NaCl gives 1 mol Na⁺ and 1 mol Cl⁻: 2 mol of ions.',W.mol.NaCl===2],['s15','1 mol CaCl₂ gives 1 mol Ca²⁺ and 2 mol Cl⁻: 3 mol of ions.',W.mol.CaCl2===3],
  ['s15','1 mol CaCl₂ gives 3 mol of ions.',W.mol.CaCl2===3],['s15','3 mol ÷ 2 mol = 1.5',agrees(W.ratioIons,'1.5')],['s15','holds 1.5 times as many ions as NaCl.',agrees(W.ratioIons,'1.5')],
  ['s15','0.10 mol × 2 = 0.20 mol.',agrees(W.nitrate,'0.20')],
  ['s16','Hydrogen chloride reads 45.1 mS/cm. Acetic acid reads only 0.3 mS/cm.',D.crc20.hcl.mS===45.1&&D.crc20.ac05.mS===0.3],['s16','Only about 1.3% of acetic acid ionizes at 0.10 M.',D.acetic.share===1.3],
  ['s16','only about 1 molecule in 77 forms ions.',agrees(W.ac77,'1.3')],['s16','Two acids at 20 °C, both 0.5% by mass.',true],
  ['s17','CaCl₂ gives 1.5 times as many ions.',agrees(W.ratioIons,'1.5')],['s17','CaCl₂ reads 2.31 mS/cm, about 2 times NaCl.',Math.round(W.r10)===2],['s17','Na₂SO₄ reads 2.13.',D.at0010.Na2SO4===2.13],
  ['s17',"KCl reads 1.41 mS/cm, more than NaCl's 1.18.",D.at0010.KCl>D.at0010.NaCl],['s17','At 0.100 M, HCl reads 39.1 mS/cm and NaCl reads 10.7.',D.at0100.HCl===39.1&&D.at0100.NaCl===10.7],
  ['s18','At 20 °C: acetic acid, about 0.83 M, and salt water, about 0.086 M.',D.crc20.ac5.M===0.83&&D.crc20.nacl.M===0.086],['s18','The acid is nearly ten times as concentrated.',W.concAcid>9.5&&W.concAcid<10],
  ['s18','The salt water reads 8.2 mS/cm. The acid reads only 1.2 mS/cm.',D.crc20.nacl.mS===8.2&&D.crc20.ac5.mS===1.2],['s18','against acetic acid 170 times as concentrated.',agrees(W.trapConc,'170')],
  ['s18','At 20 °C, 0.010 M KCl reads 1.28 mS/cm. 10% acetic acid, about 1.7 M, reads 1.5.',D.kcl20.mS===1.28&&D.crc20.ac10.mS===1.5],
  ['s18','At 20 °C, 0.34 M NaCl reads 30.2 mS/cm and 3.3 M acetic acid 1.7.',D.crc20.nacl2.mS===30.2&&D.crc20.ac20.mS===1.7],['s18','NaCl: about 18 times the reading with about a tenth the solute.',agrees(W.s7,'18')&&agrees(1/W.s7conc,'0.1')],
  ['s19','Ca²⁺: 0.500 mol × 1 = 0.500 mol',agrees(W.ido.Ca,'0.500')],['s19','Cl⁻: 0.500 mol × 2 = 1.00 mol',agrees(W.ido.Cl,'1.00')],['s19','In all: 1.50 mol of ions',agrees(W.ido.all,'1.50')],
  ['s19','0.200 mol × 2 = 0.400 mol Na⁺',agrees(W.wedo.Na,'0.400')],['s19','K₃PO₄(s) → 3K⁺(aq) + PO₄³⁻(aq): 4 ions',ions('K3PO4')===4&&charge('K3PO4')===0],['s19','0.30 mol × 2 = 0.60 mol Cl⁻',agrees(W.yd.Cl,'0.60')],
  ['s19','Al³⁺: 0.300 mol. SO₄²⁻: 0.450 mol. In all 0.750 mol',agrees(W.yd.Al,'0.300')&&agrees(W.yd.SO4,'0.450')&&agrees(W.yd.all,'0.750')],
  ['s23','At 20 °C, 5% acetic acid reads 1.2 mS/cm. More dilute salt water reads 8.2.',D.crc20.ac5.mS===1.2&&D.crc20.nacl.mS===8.2&&D.crc20.nacl.M<D.crc20.ac5.M],
  ['s24','Pure water is calculated to read about 0.055 µS/cm.',D.pure===0.055],['s24','At 20 °C, dilute KCl read 1.28 mS/cm. Concentrated acetic acid read 1.5.',D.kcl20.mS===1.28&&D.crc20.ac10.mS===1.5],
  ['s24','Distilled water reads about 1 µS/cm',Math.round(D.distilled)===1],['s24','Seawater reads about 53,100 µS/cm',D.sea===53100]];
const CAP={scale:'Each gridline is ten times the one before. The tap water range has no stated temperature.',
  cellIons:'A model. Water molecules are left out, and the voltage is held steady. Atom colors show the element, not the charge.',
  cellSugar:'A model. Water molecules are left out. Sugar molecules have no charge.',atoms:'Atom colors show the element, not the charge.',
  cellPure:'A sketch. Water molecules have no overall charge.',dissoc:'A sketch, not to scale. Water molecules are left out. Atom colors show the element, not the charge.',
  ionizeStill:'A sketch. Other water molecules are left out.',ionize:'A sketch. Other water molecules are left out. Atom colors show the element, not the charge.',
  inside:'A sketch, not to scale. In 0.10'+NB+'M acetic acid only about 1 molecule in 77 forms ions.',bars25:'At 0.010'+NB+'M and 25'+NB+'°C. CRC Handbook.',
  bars100:'At 0.100'+NB+'M and 25'+NB+'°C. CRC Handbook.',bars20:'At 20'+NB+'°C, by mass. CRC Handbook.',trap:'KCl: USGS. Acetic acid: CRC Handbook.'};
const T=m=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' '));
const has=(m,...t)=>t.every(x=>T(m).includes(x)),none=(m,re)=>!T(m).some(s=>re.test(s)),count=(m,x)=>T(m).filter(s=>s===x).length;
const X=m=>(m.cur||{}).extra||{};
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{const p=fn(m);return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:m.cur&&{texts:m.cur.texts,extra:m.cur.extra}})]}]);
/* hook: no chemistry, no reading */
S('hook','sign','the sink, the dryer, the tag "keep away from water"; no reading',m=>has(m,'keep away from water')&&m.glasses===0&&none(m,/S\/cm|\?/)&&m.caption===null);
S('hook','glasses','two glasses, "tap water" and "pure water", each with a "?"; no reading',m=>has(m,'tap water','pure water')&&count(m,'?')===2&&m.glasses===2&&none(m,/S\/cm/));
/* meter: the displays */
const opener=m=>eq(m.opener,[D.distilled,D.goliad.median,D.sea])&&m.seaOverDistilled>10000&&near(m.seaOverDistilled,W.seaOverDist,1e-6);
S('meter','three/still','three samples named, every display "?" (the prediction stands)',m=>opener(m)&&has(m,'distilled water','river at Goliad','seawater')&&count(m,'?')===3&&none(m,/S\/cm/));
S('meter','three','1.1, 1,160 and 53,100 µS/cm, sea over distilled more than 10,000',m=>opener(m)&&has(m,'1.1 µS/cm','1,160 µS/cm','53,100 µS/cm')&&agrees(D.distilled,'1.1'));
S('meter','bulb','the tester: battery, bulb, potassium chloride solution, "bright, dim or dark"; no meter',m=>m.tester&&has(m,'battery','bright, dim or dark','potassium chloride','solution')&&none(m,/S\/cm/));
S('meter','probe','the meter in the check standard: 1,413 µS/cm, the probe and 25 °C named',m=>!m.tester&&has(m,'1,413 µS/cm','0.0100 M KCl,','the check standard','reading at 25 °C','probe: two')&&D.kclStd===1413);
S('meter','dist','distilled water, open to the air: 1.1 µS/cm; no sugar or salt reading yet',m=>has(m,'1.1 µS/cm','distilled water,','open to the air','reading at 25 °C')&&none(m,/about 1 µS|mS\/cm|sugar|sodium/));
S('meter','sugar','sugar water: about 1 µS/cm; no salt reading yet',m=>has(m,'about 1 µS/cm','sugar water','(pure sucrose)')&&none(m,/mS\/cm|sodium/));
S('meter','salt','0.100 M sodium chloride: 10.7 mS/cm',m=>has(m,'10.7 mS/cm','0.100 M sodium','chloride')&&agrees(W.uS107,'10,700'));
/* scale: the rows on the log axis */
const sc=(m,n)=>{const x=X(m);if(!x.rows||x.rows.length!==n)return false;const pos=v=>x.x0+x.dec*(Math.log10(v)+2);
  return m.gridRatio===10&&x.grid.every((g,i)=>near(g,pos(Math.pow(10,i-2)),.01))&&x.rows.every(r=>(r.v==null||near(r.x,pos(r.v),2))&&(r.lo==null||near(r.xlo,pos(r.lo),2)&&near(r.xhi,pos(r.hi),2)))&&m.caption===CAP.scale&&x.titleGap>=24};
S('scale','low','rows 1 and 2 at 0.055 and 1.1 on the log axis (2 px); no tap water yet; the axis title 24 px or more clear of the 0.01 label',m=>sc(m,2)&&has(m,'pure water (calculated)','distilled water')&&none(m,/tap|Goliad/));
S('scale','natural','and tap water 50 to 800, Goliad 1,160 on 701 to 1,420',m=>sc(m,4)&&has(m,'tap water','river at Goliad')&&none(m,/sodium|seawater/));
S('scale','high','and 0.100 M sodium chloride 10,700 and seawater 53,100',m=>sc(m,6)&&has(m,'0.100 M sodium chloride','seawater (computed)')&&eq(m.values,[0.055,1.1,[50,800],1160,10700,53100]));
/* cell: which way each ion moves, the electrons in the wires */
const cell=(m,moves,el)=>{const x=X(m);if(!x.ions||!x.plates)return false;const I=x.ions,na=I.filter(q=>q.k==='Na'),cl=I.filter(q=>q.k==='Cl'),toNeg=Math.sign(x.plates.negative-x.plates.positive);
  if(na.length!==cl.length||!na.length)return false;
  const mv=moves?na.every(q=>Math.sign(q.x-q.x0)===toNeg&&near(Math.abs(q.x-q.x0),75,15))&&cl.every(q=>Math.sign(q.x-q.x0)===-toNeg&&near(Math.abs(q.x-q.x0),75,15)):I.every(q=>q.x===q.x0);
  const E=x.electrons||[],e=el?E.length===2&&E.every(a=>a.wire==='negative'?Math.sign(a.to-a.from)===Math.sign(x.plates.negative-x.terminals.minus):Math.sign(a.to-a.from)===Math.sign(x.terminals.plus-x.plates.positive)):!E.length;
  return mv&&e};
S('cell','off','4 Na+ and 4 Cl-, switched off, nothing moves, no electrons drawn',m=>!m.switch&&cell(m,false,false)&&m.ions.Na===4&&has(m,'switched off','positive','electrode','negative','battery')&&m.caption===CAP.cellIons);
S('cell','on','switched on: each Na+ 60 px toward the negative plate, each Cl- toward the positive; electrons from the battery\'s - terminal to the negative electrode and from the positive electrode to +',
  m=>m.switch&&cell(m,true,true)&&has(m,'switched on','electrons move in the wires')&&m.caption===CAP.cellIons);
S('cell','sugar','switched on, five sugar molecules, no charge, nothing moves, no electrons',m=>m.switch&&m.sugar===5&&!(X(m).ions||[]).length&&!(X(m).electrons||[]).length&&has(m,'sugar molecule')&&none(m,/[⁺⁻]/)&&m.caption===CAP.cellSugar);
S('cell','solid/still','the slab of 4 x 2 ions, switched off, nothing moves (the prediction stands)',m=>!m.switch&&cell(m,false,false)&&X(m).ions.length===8&&none(m,/held|molten/)&&m.caption===CAP.atoms);
S('cell','solid','switched on, no ion moves, "solid salt: each ion held in place"; no melt yet',m=>m.switch&&cell(m,false,false)&&has(m,'solid salt: each ion held in place')&&none(m,/molten/)&&m.caption===CAP.atoms);
S('cell','molten','molten salt at 807 °C, 3.60 S/cm, each ion toward its plate, the electrons in the wires',m=>m.switch&&cell(m,true,true)&&has(m,'molten sodium chloride, 807 °C','3.60 S/cm')&&m.liquid==='molten'&&m.caption===CAP.cellIons);
S('cell','pure','pure water, switched on, eight water molecules 24 px or more apart (atom to atom) inside the tank, no ions, "about 2 in a billion molecules form ions"',m=>m.switch&&m.water===8&&X(m).waters===8&&X(m).waterGap&&X(m).waterGap.gap>=24&&X(m).waterGap.inside&&!(X(m).ions||[]).length&&!(X(m).electrons||[]).length&&has(m,'about 2 in a billion molecules form ions')&&m.caption===CAP.cellPure);
/* dissoc: ions per unit, atoms, charges, moles */
const dsum=m=>eq(m.perUnit,{NaCl:2,CaCl2:3,Na2SO4:3})&&eq(m.atoms,{NaCl:2,CaCl2:3,Na2SO4:7})&&eq(m.charge,{NaCl:0,CaCl2:0,Na2SO4:0})&&eq(m.molTotal,{NaCl:2,CaCl2:3})&&m.ratio===1.5&&m.caption===CAP.dissoc
  &&ions('NaCl')===2&&ions('CaCl2')===3&&ions('Na2SO4')===3&&charge('NaCl')===0&&charge('CaCl2')===0&&charge('Na2SO4')===0;
const drawn=(m,want)=>{const I=X(m).ions||[],c={};I.forEach(q=>c[q.k]=(c[q.k]||0)+1);return eq(Object.keys(c).sort().map(k=>k+c[k]),Object.keys(want).sort().map(k=>k+want[k]))&&I.reduce((a,q)=>a+({Na:1,Ca:2,Cl:-1,SO4:-2})[q.k],0)===0};
const so4=m=>{const s=(X(m).ions||[]).find(q=>q.k==='SO4');if(!s)return false;const a=s.atoms;return a.length===5&&near(a[0][0],s.x,.01)&&a.slice(1).every(([x,y],i)=>near(Math.hypot(x-s.x,y-s.y),56,.01)&&near(Math.atan2(y-s.y,x-s.x)*180/Math.PI,[45,135,-135,-45][i],.01))};
S('dissoc','nacl/unit','one Na+ and one Cl-, touching, "one formula unit, NaCl"',m=>dsum(m)&&drawn(m,{Na:1,Cl:1})&&has(m,'one formula unit, NaCl','water')&&none(m,/ions/));
S('dissoc','nacl/apart','apart, "2 ions"',m=>dsum(m)&&drawn(m,{Na:1,Cl:1})&&has(m,'2 ions'));
S('dissoc','cacl2/unit','Ca2+ between two Cl-, "one formula unit, CaCl₂"; no ion count yet (the prediction stands)',m=>dsum(m)&&drawn(m,{Ca:1,Cl:2})&&has(m,'one formula unit, CaCl₂')&&none(m,/ions/));
S('dissoc','cacl2/apart','apart, "3 ions"',m=>dsum(m)&&drawn(m,{Ca:1,Cl:2})&&has(m,'3 ions'));
S('dissoc','na2so4/unit','two Na+ touching one sulfate group, "Na₂SO₄: 7 atoms"; no ion count yet',m=>dsum(m)&&drawn(m,{Na:2,SO4:1})&&so4(m)&&has(m,'Na₂SO₄: 7 atoms','SO₄²⁻')&&none(m,/ions/));
S('dissoc','na2so4/apart','the Na+ off, the sulfate group whole (its five atoms as in the unit), "3 ions, not 7"',m=>dsum(m)&&drawn(m,{Na:2,SO4:1})&&so4(m)&&has(m,'3 ions, not 7','SO₄²⁻'));
S('dissoc','cacl2/check','the two checks: atoms 1 Ca and 2 Cl, charges (+2) + 2(−1) = 0',m=>dsum(m)&&drawn(m,{Ca:1,Cl:2})&&has(m,'atoms: 1 Ca and 2 Cl on each side','charges: (+2) + 2(−1) = 0','3 ions')&&2+2*-1===0);
S('dissoc','moles/nacl','1 mol NaCl: 1 mol under each ion, 2 mol of ions; no CaCl₂ yet (the prediction stands)',m=>dsum(m)&&drawn(m,{Na:1,Cl:1})&&has(m,'1 mol NaCl','2 mol of ions')&&count(m,'1 mol')===2&&none(m,/CaCl|3 mol/));
S('dissoc','moles','and 1 mol CaCl₂: 1 mol Ca2+, 2 mol Cl-, 3 mol of ions',m=>dsum(m)&&drawn(m,{Na:1,Cl:3,Ca:1})&&has(m,'1 mol NaCl','1 mol CaCl₂','2 mol of ions','3 mol of ions','2 mol')&&count(m,'1 mol')===3);
S('dissoc','ex/ido','0.500 mol CaCl₂, its ions, a "? mol" chip under each kind',m=>dsum(m)&&drawn(m,{Ca:1,Cl:2})&&has(m,'0.500 mol CaCl₂')&&count(m,'? mol')===2&&none(m,/1\.00|1\.50/));
S('dissoc','ex/wedo','0.200 mol Na₂SO₄, its ions, "? mol Na⁺"',m=>dsum(m)&&drawn(m,{Na:2,SO4:1})&&so4(m)&&has(m,'0.200 mol Na₂SO₄','? mol Na⁺')&&none(m,/0\.400/));
/* acid */
S('acid','ionize/still','one HCl molecule, one water molecule, no ion (the prediction stands)',m=>has(m,'HCl molecule','water molecule')&&none(m,/ion$|[⁺⁻]/)&&X(m).parts.HCl===1&&m.caption===CAP.ionizeStill);
S('acid','ionize','the H on the water\'s O: one H₃O⁺ and one Cl⁻, each ringed and labeled',m=>has(m,'H₃O⁺ ion','Cl⁻ ion')&&none(m,/molecule/)&&X(m).parts.H3O===1&&X(m).parts.Cl===1&&near(X(m).parts.H.x,X(m).parts.H.O-62,.01)&&m.caption===CAP.ionize);
S('acid','pair/still','two acids at 20 °C, 0.5% by mass, about 0.14 M and 0.083 M; displays "?"',m=>has(m,'hydrogen chloride, 0.5% by mass,','about 0.14 M','acetic acid, 0.5% by mass,','about 0.083 M')&&count(m,'reading at 20 °C')===2&&count(m,'?')===2&&none(m,/S\/cm/)&&m.readings===null);
S('acid','pair','45.1 and 0.3 mS/cm at 20 °C, 45.1 / 0.3 = 150',m=>has(m,'45.1 mS/cm','0.3 mS/cm')&&eq(m.readings,[45.1,0.3])&&near(m.ratio,W.acidPair,1e-9)&&agrees(W.acidPair,'150'));
S('acid','inside','hydrogen chloride: four H₃O⁺ and four Cl⁻, no molecule; acetic acid: nine molecules, one H₃O⁺, one CH₃COO⁻; the readings kept',m=>{const P=X(m).parts||{},c=a=>{const o={};(a||[]).forEach(k=>o[k]=(o[k]||0)+1);return o};
  return eq(c(P.hcl),{H3O:4,Cl:4})&&eq(c(P.acetic),{CH3COOH:9,H3O:1,CH3COO:1})&&has(m,'45.1 mS/cm at 20 °C','0.3 mS/cm at 20 °C','CH₃COOH molecule','CH₃COO⁻ ion')&&none(m,/HCl/)&&m.caption===CAP.inside});
/* bars: each bar as long as its reading on the stage's one scale */
const bars=(m,key,want)=>{const C=(X(m).charts||[]).filter(c=>c.a>.99);if(C.length!==1||C[0].key!==key)return false;const R=C[0].rows;
  return eq(R.map(r=>[r.name,r.shown]),want)&&R.every(r=>near(r.len,r.shown*C[0].scale,.5))};
S('bars','ions/still','at 0.010 M: NaCl 1.18; CaCl₂ empty with "?" (the prediction stands)',m=>bars(m,'c1',[['NaCl, 2 ions',1.18],['CaCl₂, 3 ions',0]])&&has(m,'1.18 mS/cm','?')&&none(m,/2\.31|2\.13|KCl/)&&m.caption===CAP.bars25);
S('bars','ions','CaCl₂ 2.31, Na₂SO₄ 2.13; 2.31 / 1.18 = 1.96; no KCl yet',m=>bars(m,'c1',[['NaCl, 2 ions',1.18],['CaCl₂, 3 ions',2.31],['Na₂SO₄, 3 ions',2.13]])&&near(m.ratios.CaCl2_NaCl,W.r10,1e-9)&&agrees(W.r10,'1.96')&&none(m,/KCl|\?/)&&m.caption===CAP.bars25);
S('bars','kcl','KCl 1.41 under NaCl',m=>bars(m,'c1',[['NaCl, 2 ions',1.18],['KCl, 2 ions',1.41],['CaCl₂, 3 ions',2.31],['Na₂SO₄, 3 ions',2.13]])&&has(m,'1.41 mS/cm')&&none(m,/HCl/)&&m.caption===CAP.bars25);
S('bars','speed','at 0.100 M: NaCl 10.7, HCl 39.1; 39.1 / 10.7 = 3.65',m=>bars(m,'c2',[['NaCl, 2 ions',10.7],['HCl, 2 ions',39.1]])&&agrees(W.r11,'3.65')&&m.caption===CAP.bars100);
S('bars','conc/still','at 20 °C: acetic acid about 0.83 M, sodium chloride about 0.086 M, both "?"',m=>bars(m,'c3',[['acetic acid, weak',0],['sodium chloride, strong',0]])&&has(m,'about 0.83 M','about 0.086 M')&&count(m,'?')===2&&none(m,/\d mS\/cm/)&&m.caption===CAP.bars20);
S('bars','conc','1.2 and 8.2 mS/cm; 8.2 / 1.2 = 6.8, 0.83 / 0.086 = 9.7; no trap yet',m=>bars(m,'c3',[['acetic acid, weak',1.2],['sodium chloride, strong',8.2]])&&agrees(W.saltAcid,'6.8')&&agrees(W.concAcid,'9.7')&&none(m,/potassium|1\.7 M/)&&m.caption===CAP.bars20);
S('bars','trap','potassium chloride 0.010 M 1.28; acetic acid about 1.7 M 1.5',m=>bars(m,'c4',[['potassium chloride, strong',1.28],['acetic acid, weak',1.5]])&&has(m,'0.010 M','about 1.7 M','1.28 mS/cm','1.5 mS/cm')&&near(W.trapConc,170,.01)&&m.caption===CAP.trap);
const close=([,x,v,t])=>t<0?x>v:Math.abs(x-v)<=t*v;
/* contrast (WCAG) of #rrggbb pairs */
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page) */
const PANEL82=`window.__panel82=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
module.exports={close,NB,plain,agrees,near,eq,D,COND,PAGE,SAYS,kappa,FU,CHG,ions,charge,W,ARITH,APPROX,NUM,STAGES,CAP,contrast,lum,PANEL82};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(APPROX.filter(a=>!close(a)),NUM.filter(n=>!n[2]),SAYS.filter(([,t])=>!PAGE.includes(t)));console.log(`facts: ${ARITH.length} printed values, ${APPROX.length} rounded ones, ${NUM.length} lines, ${SAYS.length} page phrases, ${STAGES.length} stages: ${bad.length?'FAIL '+JSON.stringify(bad):'PASS'}`);process.exitCode=bad.length?1:0}
