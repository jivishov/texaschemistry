// Lesson 8.6: every fact the deck states, recomputed here from the lesson sheet's own data (workshop/lessons/8-6.md, "Data the deck may
// use") and not from the deck's code. Used by chem.js (the placed deck) and scratch-check.js (the bench). Same shape as
// parts/lessons/8-3/facts.js: ARITH holds the printed values [name, value, as printed]; STAGES the facts of each of the 46 stages
// [animation, stage, meta => [name, pass, info]]; NUM the lines of the slides that print a number [slide, text, true when it recomputes];
// GEO the physical-sense assertions of plan 8-6 section 4 over each stage's recorded geometry (meta().cur.geo).
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* three significant figures, as the reading rounds molarities and masses */
const sf3=x=>+x.toPrecision(3);
/* ---------- data, copied from the lesson sheet ---------- */
const MM={KCl:74.55,glucose:180.16,Na2SO4:142.04,KNO3:101.10,MgSO4_7H2O:246.47,MgSO4:120.36,FeSO4_7H2O:278.01,NaCl:58.44,water:18.02,F:18.998,K3PO4:212.26};
const KG={nacl:58.44,mol:1.000,water:1000,rho:1.03621,T:25,mL:1021,M:0.979,flaskL:1.000,flaskM:1.00};
const FL={wells:48,high:16,limit:4,year:2001,stock:1000,v1:10.0,flask:100,mid:100,take:[1.00,2.00,4.00],std:[1.00,2.00,4.00],std100:100.0};
/* the worked examples the animations show */
const WE={we1:{mol:0.250,mL:500.0,M:0.500},we4:{g:7.46,mm:MM.KCl,mL:250.0,mol:0.1001,M:0.400},we7:{M:0.150,mL:250.0,mm:MM.KNO3,mol:0.0375,g:3.79},
  we8:{M:0.0500,mL:250.0,mm:MM.MgSO4_7H2O,mol:0.01250,g:3.08,alone:1.50},we10:{M:0.25,n:[2,1],ions:[0.50,0.25],all:0.75},we11:{M:0.150,n:[1,3],ions:[0.150,0.450]},
  we12:{M:0.120,n:[2,1],ions:[0.240,0.120],all:0.360},we13:{M1:2.00,V1:25.00,V2:500.0,M2:0.100,factor:20,water:475},we14:{M1:1.50,V2:250.0,M2:0.300,V1:50.0},
  we15:{M1:1.00,V1:10.00,Va:100.0,Vb:250.0,Ma:0.100,Mb:0.00400}};
/* ---------- the numbers the animations print, recomputed ---------- */
const W={m1:WE.we1.mol/(WE.we1.mL/1000),m4mol:WE.we4.g/WE.we4.mm,m4M:WE.we4.g/WE.we4.mm/(WE.we4.mL/1000),m7mol:WE.we7.M*WE.we7.mL/1000,m7g:WE.we7.M*WE.we7.mL/1000*WE.we7.mm,
  hydmol:WE.we8.M*WE.we8.mL/1000,hydg:WE.we8.M*WE.we8.mL/1000*WE.we8.mm,hydA:WE.we8.M*WE.we8.mL/1000*MM.MgSO4,liter:1.00/1.000,half:0.500/(500.0/1000),
  kgMass:KG.nacl+KG.water,kgmL:(KG.nacl+KG.water)/KG.rho,kgM:KG.mol/1.021,dilM:WE.we13.M1*WE.we13.V1/WE.we13.V2,dilF:WE.we13.V2/WE.we13.V1,dilW:WE.we13.V2-WE.we13.V1,
  mid:FL.stock*FL.v1/FL.flask,std:FL.take.map(v=>FL.stock*FL.v1/FL.flask*v/FL.std100),f1:FL.flask/FL.v1,f2:FL.take.map(v=>FL.std100/v),
  ido:WE.we14.M2*WE.we14.V2/WE.we14.M1,wedoA:WE.we15.M1*WE.we15.V1/WE.we15.Va,wedoB:WE.we15.M1*WE.we15.V1/WE.we15.Va*WE.we15.V1/WE.we15.Vb};
W.total=W.f2.map(f=>W.f1*f);
const ion=(M,n)=>M*n,ions=(M,ns)=>ns.reduce((q,n)=>q+M*n,0);
const ARITH=[['we1: 0.250 mol ÷ 0.5000 L (M)',W.m1,'0.500'],['we4: 7.46 g ÷ 74.55 g/mol (mol)',W.m4mol,'0.1001'],['we4: ÷ 0.2500 L (M)',W.m4M,'0.400'],
  ['we7: 0.150 M × 0.2500 L (mol)',W.m7mol,'0.0375'],['we7: × 101.10 g/mol (g)',sf3(W.m7g),'3.79'],['we8: 0.0500 M × 0.2500 L (mol)',W.hydmol,'0.01250'],
  ['we8: × 246.47 g/mol (g)',sf3(W.hydg),'3.08'],['we8: MgSO4 alone, × 120.36 g/mol (g)',sf3(W.hydA),'1.50'],['liter: 1.00 mol ÷ 1.000 L (M)',W.liter,'1.00'],['half: 0.500 mol ÷ 0.5000 L (M)',W.half,'1.00'],
  ['1 kg: 58.44 g + 1000 g (g)',W.kgMass,'1058.44'],['1 kg: ÷ 1.03621 g/mL (mL)',Math.round(W.kgmL),'1021'],['1 kg: 1.000 mol ÷ 1.021 L (M)',sf3(W.kgM),'0.979'],
  ['we10: [Na+] (M)',ion(.25,2),'0.50'],['we10: [SO4 2-] (M)',ion(.25,1),'0.25'],['we10: all ions (M)',ions(.25,[2,1]),'0.75'],['we11: [Al3+] (M)',ion(.150,1),'0.150'],
  ['we11: [Cl-] (M)',ion(.150,3),'0.450'],['we12: [NH4+] (M)',ion(.120,2),'0.240'],['we12: [SO4 2-] (M)',ion(.120,1),'0.120'],['we12: all ions (M)',ions(.120,[2,1]),'0.360'],
  ['we13: M2 (M)',W.dilM,'0.100'],['we13: the factor',W.dilF,'20'],['we13: about the water added (mL)',W.dilW,'475'],['EPA 5.9: 1,000 mg/L × 10.0 ÷ 100 (mg/L)',W.mid,'100'],
  ['the standards (mg/L)',W.std[0],'1.00'],['',W.std[1],'2.00'],['',W.std[2],'4.00'],['the factors',W.f2[0],'100'],['',W.f2[1],'50'],['',W.f2[2],'25'],
  ['in all',W.total[0],'1000'],['',W.total[1],'500'],['',W.total[2],'250'],['we14: V1 (mL)',W.ido,'50.0'],['we15: step 1 (M)',W.wedoA,'0.100'],['we15: step 2 (M)',W.wedoB,'0.00400']];
/* every line of the slides that prints a number: [slide, the text as the slide shows it (sub- and superscripts as characters), true when
   each of its numbers recomputes from the data above]; filled in with the deck (gen_slides.py) */
const NUM=[];
/* ---------- the captions (plan 8-6 section 4) ---------- */
const CAP={pail:'An everyday model: a dyed plant food in water.',sample:'U.S. Geological Survey, 2001. Each icon is one well, not its place. The fluoride occurs naturally.',
  lab:'Fluoride solutions are colorless. The tint is a code for concentration.',words:'The tint is a code for concentration.',bal:'The balance was set to zero with the empty boat.',
  flask:'A 250.0 mL volumetric flask. KCl solution is colorless.',kg:'Density from USGS Bulletin 1421-C, 1977.',ions:'Column heights show molarity. Each block is the compound\'s molarity.',
  sketch:'A sketch. Each square is 100 mL. Real solutions hold far more particles.',dil:'The tint is a code. KCl solutions are colorless.',
  chain:'U.S. EPA Method 9214, steps 5.8 and 5.9, then the course\'s standards. Fluoride solutions are colorless. The tint is a code.',acid:'In this course, a concentrated acid is diluted only on paper.'};
const texts=m=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' '));
const has=(m,...t)=>t.every(x=>texts(m).includes(x)),none=(m,re)=>!texts(m).some(s=>re.test(s)),count=(m,s)=>texts(m).filter(x=>x===s).length;
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{let p;try{p=fn(m)}catch(e){p=false}return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:undefined,texts:texts(m)})]}]);
/* pail: no word says why */
const pail=m=>m.caption===CAP.pail&&m.capfuls.small===1&&m.capfuls.big===1&&none(m,/why|because|more water|less|dilut|concentrat|strong|weak|\d/i);
S('pail','two/still','two buckets of clear water, a capful over each; no tint yet',m=>pail(m)&&m.tints.small===0&&m.tints.big===0&&count(m,'one capful')===2&&has(m,'small bucket','big bucket'));
S('pail','two','the small bucket deep, the big one pale (its tint the volume ratio)',m=>pail(m)&&m.tints.small===1&&near(m.tints.big,m.pale,1e-9)&&m.pale>0&&m.pale<.5&&count(m,'one capful')===2);
S('pail','top/still','the deep small bucket, the pale big one and an empty second big bucket',m=>pail(m)&&m.tints.big2===null&&has(m,'big bucket','small bucket','second big bucket')&&none(m,/capful/));
S('pail','top','the second big bucket pale to the same level; still one capful',m=>pail(m)&&near(m.tints.big2,m.pale,1e-9)&&has(m,'still one capful','second big bucket'));
/* wells */
S('wells','sample','48 icons, 16 marked; "16 of 48: 4 mg/L of fluoride or more"',m=>m.caption===CAP.sample&&m.icons===FL.wells&&m.marked===FL.high&&has(m,'16 of 48: 4 mg/L of fluoride or more'));
S('wells','lab','three standards 1.00, 2.00, 4.00 mg/L, deeper for more; the sample "? mg/L"',m=>m.caption===CAP.lab&&eq(m.standards,FL.std)&&m.tints.every((t,i)=>!i||t>m.tints[i-1])&&has(m,'1.00 mg/L','2.00 mg/L','4.00 mg/L','well water','? mg/L'));
/* bench */
const ch=m=>agrees(m.chips.m1,'0.500')&&agrees(m.chips.m4mol,'0.1001')&&agrees(m.chips.m4M,'0.400')&&agrees(m.chips.m7mol,'0.0375')&&agrees(m.chips.m7g,'3.79')&&agrees(m.chips.hydg,'3.08')&&agrees(m.chips.hydA,'1.50')&&agrees(m.chips.liter,'1.00')&&agrees(m.chips.half,'1.00')
  &&near(m.chips.m1,W.m1,1e-9)&&near(m.chips.m4M,W.m4M,1e-9)&&near(m.chips.m7g,W.m7g,1e-9)&&near(m.chips.hydg,W.hydg,1e-9)&&near(m.chips.hydA,W.hydA,1e-9);
const B=(st,what,fn)=>S('bench',st,what,m=>ch(m)&&fn(m));
B('words','two flasks, "dilute?" and "concentrated?"; no concentration number',m=>m.caption===CAP.words&&has(m,'dilute?','concentrated?')&&none(m,/ M\b|mol|g\/|mg/));
B('liter','1.00 mol of solute, 1.000 L of solution, 1.00 M',m=>has(m,'1.00 mol of solute','1.000 L of solution','1.00 M')&&none(m,/0\.5/));
B('half/still','a smaller 500.0 mL flask: 0.500 mol, 0.5000 L, ? M; no outcome (the prediction stands on it)',m=>has(m,'0.500 mol','0.5000 L','? M')&&count(m,'1.00 M')===1);
B('half','the 500.0 mL flask: 1.00 M',m=>has(m,'0.500 mol','0.5000 L')&&count(m,'1.00 M')===2&&!has(m,'? M'));
B('m1/still','0.250 mol KCl in a 500.0 mL flask; no molarity yet',m=>has(m,'0.250 mol KCl')&&none(m,/0\.500 M|0\.5000 L/));
B('m1','500.0 mL = 0.5000 L, 0.500 M KCl (we1)',m=>has(m,'0.250 mol KCl','500.0 mL = 0.5000 L','0.500 M KCl'));
B('m4/still','the balance 7.46 g, KCl in the boat, an empty flask; no molarity (the prediction stands on it)',m=>m.caption===CAP.bal&&m.reading==='7.46 g'&&!m.made&&has(m,'7.46 g')&&none(m,/ M\b|mol/));
B('m4','7.46 g ÷ 74.55 g/mol = 0.1001 mol, 0.400 M KCl; the balance back to 0.00 g (we4)',m=>m.caption===CAP.bal&&m.reading==='0.00 g'&&m.made&&has(m,'7.46 g ÷ 74.55 g/mol = 0.1001 mol','0.400 M KCl','0.00 g'));
B('m7/still','an empty flask tagged goal: 0.150 M KNO₃, the balance 0.00 g, ? g to weigh; no outcome',m=>m.caption===CAP.bal&&m.reading==='0.00 g'&&!m.made&&has(m,'goal: 0.150 M KNO₃','0.00 g','? g to weigh')&&none(m,/0\.0375|3\.79/));
B('m7','0.0375 mol, the balance 3.79 g with KNO₃ in the boat (we7)',m=>m.caption===CAP.bal&&m.reading==='3.79 g'&&!m.made&&has(m,'goal: 0.150 M KNO₃','0.0375 mol','3.79 g')&&!has(m,'? g to weigh'));
B('hyd/still','the crystals 246.47 g/mol, MgSO₄ alone 120.36 g/mol, the goal 0.0500 M MgSO₄; no outcome',m=>m.caption===CAP.bal&&m.reading==='0.00 g'&&has(m,'MgSO₄·7H₂O 246.47 g/mol','MgSO₄ alone: 120.36 g/mol','goal: 0.0500 M MgSO₄','? g to weigh')&&none(m,/3\.08|1\.50/));
B('hyd','the balance 3.08 g; MgSO₄ alone: 1.50 g (we8)',m=>m.caption===CAP.bal&&m.reading==='3.08 g'&&has(m,'3.08 g','MgSO₄ alone: 1.50 g','MgSO₄ alone: 120.36 g/mol')&&!has(m,'? g to weigh'));
/* flask */
const kgOK=m=>near(m.kg.mass,W.kgMass,1e-9)&&Math.round(m.kg.mL)===KG.mL&&agrees(m.kg.M,'0.979');
const P=(st,what,fn)=>S('flask',st,what,m=>kgOK(m)&&fn(m));
const proc=m=>m.caption===CAP.flask;
P('parts','the parts named: round bulb, long neck, the mark; a beaker\'s lines are a rough guide',m=>proc(m)&&m.level==='empty'&&has(m,'round bulb','long neck','the mark','a beaker\'s lines','are a rough guide'));
P('weigh','the balance 7.46 g, KCl in the boat, the flask empty',m=>proc(m)&&m.level==='empty'&&m.reading==='7.46 g'&&has(m,'7.46 g'));
P('half','the boat empty (0.00 g), the grains in the flask, water to about half the bulb',m=>proc(m)&&m.level==='below'&&m.reading==='0.00 g');
P('swirl','swirled: the grains gone',m=>proc(m)&&m.level==='below');
P('near','to just below the mark; the inset names the mark and the meniscus only (the side check stands on it)',m=>proc(m)&&m.level==='below'&&has(m,'the mark','meniscus')&&none(m,/lowest|read here|bottom|on the mark/i));
P('mark','drop by drop: the bottom of the meniscus on the mark',m=>proc(m)&&m.level==='on'&&has(m,'the mark','meniscus')&&none(m,/lowest|read here/i));
P('mix','stoppered, turned over several times: 0.400 M KCl',m=>proc(m)&&m.level==='on'&&has(m,'turn over','several times','0.400 M KCl'));
P('kg/still','1.000 kg of water, 58.44 g NaCl = 1.000 mol; no volume yet (the prediction stands on it)',m=>m.caption===''&&has(m,'1.000 kg of water','58.44 g NaCl = 1.000 mol','58.44 g')&&none(m,/1058|1021|0\.979|1\.03621/));
P('kg','1058.44 g ÷ 1.03621 g/mL at 25 °C = 1021 mL; 1.000 mol ÷ 1.021 L = 0.979 M',m=>m.caption===CAP.kg&&has(m,'1058.44 g','÷ 1.03621 g/mL at 25 °C','= 1021 mL','1.000 mol ÷ 1.021 L = 0.979 M','0.00 g'));
P('flask1','a 1 L flask to the mark: 1.000 L, 1.00 M',m=>m.caption===CAP.kg&&m.level==='on'&&has(m,'1.000 L','1.00 M','1.000 mol ÷ 1.021 L = 0.979 M'));
/* ions */
const IO={na2so4:{f:'Na₂SO₄',eq:'Na₂SO₄ → 2Na⁺ + SO₄²⁻',M:0.25,n:[2,1],ion:['Na⁺','SO₄²⁻'],p:['0.50','0.25'],all:'0.75',dp:2},alcl3:{f:'AlCl₃',eq:'AlCl₃ → Al³⁺ + 3Cl⁻',M:0.150,n:[1,3],ion:['Al³⁺','Cl⁻'],p:['0.150','0.450'],dp:3},
  total:{f:'(NH₄)₂SO₄',eq:'(NH₄)₂SO₄ → 2NH₄⁺ + SO₄²⁻',M:0.120,n:[2,1],ion:['NH₄⁺','SO₄²⁻'],p:['0.240','0.120'],all:'0.360',dp:3}};
const io=(m,k)=>{const c=IO[k];return m.caption===CAP.ions&&m.compound.replace(/_|\{|\}|\^/g,'')!==''&&near(m.M,c.M,1e-9)&&eq(m.ions.map(q=>q.n),c.n)&&has(m,c.eq,c.f+' '+c.M.toFixed(c.dp)+' M',...c.ion,'molarity (M)')};
const filled=(m,k)=>{const c=IO[k];return m.ions.every((q,i)=>near(q.M,c.M*c.n[i],1e-9)&&agrees(q.M,c.p[i]))&&c.ion.every((x,i)=>has(m,'['+x+'] = '+c.p[i]+' M'))};
S('ions','na2so4/still','Na₂SO₄ 0.25 M, two empty slots; no ion molarity (the prediction stands on it)',m=>io(m,'na2so4')&&m.slots===2&&count(m,'?')===2&&none(m,/0\.50 M|0\.75 M|\] =/));
S('ions','na2so4','[Na⁺] = 0.50 M (two blocks), [SO₄²⁻] = 0.25 M (one) (we10)',m=>io(m,'na2so4')&&filled(m,'na2so4')&&m.total===null&&none(m,/0\.75/));
S('ions','all','the three blocks in one column: 0.75 M of ions in all',m=>io(m,'na2so4')&&filled(m,'na2so4')&&agrees(m.total,'0.75')&&has(m,'0.75 M of ions in all','all ions'));
S('ions','alcl3/still','AlCl₃ 0.150 M, two empty slots; no ion molarity (the prediction stands on it)',m=>io(m,'alcl3')&&m.slots===2&&none(m,/0\.450|\] =/));
S('ions','alcl3','[Al³⁺] = 0.150 M (one block), [Cl⁻] = 0.450 M (three) (we11)',m=>io(m,'alcl3')&&filled(m,'alcl3'));
S('ions','total/still','(NH₄)₂SO₄ 0.120 M, three empty slots; no total (the prediction stands on it)',m=>io(m,'total')&&m.slots===3&&count(m,'?')===3&&has(m,'all ions')&&none(m,/0\.240|0\.360|\] =/));
S('ions','total','NH₄⁺ 0.240 M, SO₄²⁻ 0.120 M, all ions 0.360 M (we12)',m=>io(m,'total')&&filled(m,'total')&&agrees(m.total,'0.360')&&has(m,'0.360 M','all ions'));
/* dil */
S('dil','same/still','8 particles in 100 mL, three empty squares; no outcome',m=>m.caption===CAP.sketch&&m.particles.before===8&&m.squares===1&&has(m,'100 mL')&&none(m,/400|after|before/));
S('dil','same','400 mL: still 8 particles, 2 in each square',m=>m.caption===CAP.sketch&&m.particles.after===8&&m.perSquare===2&&m.squares===4&&has(m,'400 mL','8 particles before','8 particles after'));
S('dil','pipette','25.00 mL of 2.00 M KCl in the pipette, the 500.0 mL flask; no M₂ (the prediction stands on it)',m=>m.caption===CAP.dil&&m.M2===null&&has(m,'stock:','2.00 M KCl','V₁ = 25.00 mL','M₁ = 2.00 M')&&none(m,/0\.100|475|V₂|M₂/));
S('dil','fill','to the mark: V₂ = 500.0 mL, M₂ = 0.100 M; water added about 475 mL (we13)',m=>m.caption===CAP.dil&&agrees(m.M2,'0.100')&&m.factor===W.dilF&&agrees(m.water,'475')&&has(m,'V₂ = 500.0 mL','M₂ = 0.100 M','water added: about 475 mL','V₁ = 25.00 mL'));
/* serial */
const chain=m=>m.caption===CAP.chain&&m.stock===FL.stock;
S('serial','stock','the stock: 1,000 mg/L fluoride',m=>chain(m)&&m.mid===null&&has(m,'stock','1,000 mg/L fluoride'));
S('serial','step1','10.0 mL to 100 mL: 100 mg/L, a factor of 10',m=>chain(m)&&agrees(m.mid,'100')&&has(m,'10.0 mL','100 mg/L','÷ 10: a factor of 10'));
S('serial','step2','1.00, 2.00, 4.00 mL each to 100.0 mL: 1.00, 2.00, 4.00 mg/L; no factor chips (the prediction stands on it)',m=>chain(m)&&eq(m.standards.map(v=>+v.toFixed(2)),FL.std)&&has(m,'1.00 mL','2.00 mL','4.00 mL','1.00 mg/L','2.00 mg/L','4.00 mg/L','1,000 mg/L')&&none(m,/÷|times|factor/));
S('serial','times','÷ 100, ÷ 50, ÷ 25; 1,000, 500 and 250 times in all',m=>chain(m)&&eq(m.factors,[W.f1,...W.f2])&&eq(m.total,W.total)&&has(m,'÷ 100','÷ 50','÷ 25','10 × 100 =','1,000 times','10 × 50 =','500 times','10 × 25 =','250 times'));
S('serial','acid','acid into water, slowly; no number and no acid name',m=>m.caption===CAP.acid&&m.numbers===0&&has(m,'a concentrated acid','acid into water, slowly')&&none(m,/\d|sulfur|hydrochlor|nitric|HCl|H₂SO₄/i));
S('serial','ex/ido','1.50 M KNO₃ stock, ? mL, the goal 0.300 M KNO₃ in 250.0 mL; no answer (we14)',m=>agrees(m.V1,'50.0')&&has(m,'stock:','1.50 M KNO₃','? mL','goal: 0.300 M KNO₃')&&none(m,/(^|[^\d])50\.0/));
S('serial','ex/wedo','1.00 M stock, 10.00 mL twice, two flasks ? M; no answer (we15)',m=>agrees(m.step1,'0.100')&&agrees(m.step2,'0.00400')&&count(m,'10.00 mL')===2&&count(m,'? M')===2&&has(m,'stock:','1.00 M')&&none(m,/0\.100|0\.00400/));
/* ---------- physical sense (plan section 4), from the stage's recorded geometry ----------
   ALWAYS: what holds at every moment, also while a change plays (scratch-check.js tests it at six moments of every change): every liquid
   inside its vessel and below its rim, a bulb wider than its neck and the mark on the neck, a meniscus curving down, a pipette vertical with
   its filler on top and its tip inside a neck and above the liquid, a stopper in the neck's top, every vessel and the balance on the bench
   (the floor), the boat on the pan, the cap above its bucket's rim and its pour inside it, a handle meeting the rim, a print inside the
   bulb's inner outline, particles inside the sketch's outline, every object inside the room.
   REST: what each stage itself shows (scratch-check.js tests it on every bench frame): the levels against the marks, the display's mass,
   48 icons and 16 marked, the arrows from source to target's neck, the columns to scale, 8 particles and 2 per square, the inset's
   meniscus, the larger nominal volume the larger drawing. */
const k=(G,kind)=>G.filter(o=>o.kind===kind);
const innerHalf=(f,y)=>{if(y<=f.yJi)return f.nwi/2;const d=y-f.yc;return d*d<f.rbi*f.rbi?Math.sqrt(f.rbi*f.rbi-d*d):0};
function ALWAYS(G,R){const out=[],A=(n,p,i)=>out.push([n,!!p,p?undefined:i]);const benches=k(G,'bench').map(b=>b.y).concat(k(G,'floor').map(b=>b.y));
  const onBench=y=>benches.some(b=>Math.abs(b-y)<=1);
  G.filter(o=>o.box).forEach(o=>A(`${o.kind} ${o.id||''} inside the room`,o.box.x0>=R.x0-1&&o.box.x1<=R.x1+1&&o.box.y0>=R.y0-1&&o.box.y1<=R.y1+1,o.box));
  k(G,'flask').forEach(f=>{A(`flask ${f.id}: the bulb wider than the neck`,2*f.rb>f.nw*1.5&&f.nwi>0,[f.rb,f.nw]);A(`flask ${f.id}: one mark, on the neck`,f.yMark>f.yTop&&f.yMark<f.yJ,[f.yTop,f.yMark,f.yJ]);
    A(`flask ${f.id}: on the bench line`,onBench(f.yB),[f.yB,benches]);
    if(f.level!=null){A(`flask ${f.id}: the liquid inside, below the rim`,f.level>f.yTop+4&&f.level<f.yBi,[f.level,f.yTop,f.yBi]);if(f.level<f.yJi)A(`flask ${f.id}: the meniscus curves down`,f.men>0,f.men)}
    if(f.print){const p=f.print,dy=Math.max(Math.abs(p.y0+p.r-f.yc),Math.abs(p.y1-p.r-f.yc));A(`flask ${f.id}: the print inside the bulb`,p.y0>f.yJ&&p.y1<f.yBi&&p.x1-f.cx<=Math.sqrt(Math.max(0,f.rbi*f.rbi-dy*dy)),p)}
    if(f.stopper){const s=f.stopper;A(`flask ${f.id}: the stopper in the neck's top`,s.x0>=f.cx-f.nwi/2-.5&&s.x1<=f.cx+f.nwi/2+.5&&s.bot>f.yTop&&s.bot<f.yJi&&s.head.y1<=f.yTop&&(f.level==null||s.bot<f.level),s)}});
  k(G,'pipette').forEach(p=>{const F=k(G,'flask').filter(f=>Math.abs(p.x-f.cx)+p.tube/2<=f.nwi/2-1&&p.yTip>f.yTop&&p.yTip<f.yJi);
    A(`pipette ${p.id}: its filler on top`,p.filler&&p.filler.r>=30&&p.filler.cy<p.yT&&Math.abs(p.filler.cx-p.x)<.5,p.filler);
    A(`pipette ${p.id}: vertical, its tip inside one flask's neck`,F.length===1,{x:p.x,yTip:p.yTip});
    F.forEach(f=>{A(`pipette ${p.id}: its bulb above the neck's mouth`,p.yB0<f.yTop,[p.yB0,f.yTop]);A(`pipette ${p.id}: its tip above the liquid`,f.level==null||p.yTip<f.level-2,[p.yTip,f.level])})});
  k(G,'dropper').forEach(d=>{const F=k(G,'flask').filter(f=>Math.abs(d.x-f.cx)<1);A(`dropper ${d.id}: its bulb on top, its tip above a neck's mouth`,d.filler&&d.filler.r>=30&&F.length===1&&d.yTip<F[0].yTop,{d,F:F.map(f=>f.yTop)})});
  k(G,'balance').forEach(b=>A(`balance: on the bench line`,onBench(b.yB),[b.yB,benches]));
  k(G,'boat').forEach(o=>{const b=k(G,'balance');A(`boat: on the pan`,b.length===1&&Math.abs(o.yBottom-b[0].panY)<=1&&o.x0>=b[0].panX0-1&&o.x1<=b[0].panX1+1,{boat:o,pan:b[0]})});
  ['beaker','bottle','jar'].forEach(kd=>k(G,kd).forEach(o=>{A(`${kd} ${o.id}: on the bench line`,onBench(o.yB),[o.yB,benches]);if(o.level!=null)A(`${kd} ${o.id}: the liquid inside, below the rim`,o.level>(o.yTop!=null?o.yTop:o.top)&&o.level<o.yB,o)}));
  k(G,'bucket').forEach(b=>{A(`bucket ${b.id}: on the floor`,onBench(b.yF),[b.yF,benches]);A(`bucket ${b.id}: the handle meets the rim at both ends`,b.handle.x0===b.x0&&b.handle.x1===b.x1&&b.handle.y0===b.rimY&&b.handle.y1===b.rimY,b.handle);
    if(b.level!=null)A(`bucket ${b.id}: the water inside, below the rim`,b.level>b.rimY&&b.level<b.yF,b.level)});
  k(G,'cap').forEach(c=>{const b=k(G,'bucket').find(b=>'cap-'+b.id===c.id);A(`${c.id}: above its bucket's rim, its lip over the inside`,b&&c.bottom<b.handle.apex&&c.lipX>b.ix0&&c.lipX<b.ix1,{c,b})});
  k(G,'pour').forEach(p=>{const b=k(G,'bucket').find(b=>b.id===p.into);A(`the pour from ${p.cap} lands inside the ${p.into} bucket`,b&&p.x>b.ix0&&p.x<b.ix1&&b.level!=null&&Math.abs(p.y1-b.level-2)<1,{p,b})});
  k(G,'grains').forEach(q=>{const f=k(G,'flask')[0];A('the grains on the flask\'s bottom, inside its inner outline',f&&Math.abs(q.y1-f.yBi+1)<1.5&&q.x0-f.cx>=-innerHalf(f,q.y1)&&q.x1-f.cx<=innerHalf(f,q.y1),{q,f:f&&[f.cx,f.yBi]})});
  k(G,'sketch').forEach(s=>A('every particle inside the outline',s.particles.every(p=>p.x-p.r>=s.x0&&p.x+p.r<=s.x1&&p.y-p.r>=s.y0&&p.y+p.r<=s.y1),s));
  return out}
/* the flasks' levels per stage: at the mark, below it (with a level), or empty */
const LV={wells:{lab:{std1:'at',std2:'at',std3:'at'}},bench:{words:{f1:'at',f2:'at'},liter:{L1:'at'},'half/still':{L1:'at',L5:'at'},half:{L1:'at',L5:'at'},'m1/still':{m1:'at'},m1:{m1:'at'},
  'm4/still':{m4:'empty'},m4:{m4:'at'},'m7/still':{m7:'empty'},m7:{m7:'empty'},'hyd/still':{hyd:'empty'},hyd:{hyd:'empty'}},
  flask:{parts:{flask:'empty'},weigh:{flask:'empty'},half:{flask:'below'},swirl:{flask:'below'},near:{flask:'below'},mark:{flask:'at'},mix:{flask:'at'},flask1:{'one-liter':'at'}},
  dil:{pipette:{flask:'empty'},fill:{flask:'at'}},serial:{stock:{stock:'at'},step1:{stock:'below',mid:'at'},step2:{stock:'below',mid:'below',std1:'at',std2:'at',std3:'at'},times:{stock:'below',mid:'below',std1:'at',std2:'at',std3:'at'},
  acid:{flask:'below'},'ex/ido':{flask:'empty'},'ex/wedo':{f100:'below',f250:'at'}}};
const READING={bench:{'m4/still':'7.46 g',m4:'0.00 g','m7/still':'0.00 g',m7:'3.79 g','hyd/still':'0.00 g',hyd:'3.08 g'},flask:{weigh:'7.46 g',half:'0.00 g','kg/still':'58.44 g',kg:'0.00 g'}};
/* a flask's inner volume (px³) up to its mark, as sims.html's fvol: from a bulb radius (FVOL), or from a flask's recorded geometry (FVOLG) */
const FVOLG=f=>{const hc=f.rbi-(f.yBi-f.yc);return 4/3*Math.PI*f.rbi**3-Math.PI*hc*hc*(3*f.rbi-hc)/3+Math.PI*(f.nwi/2)**2*(f.yJi-f.yMark)};
const FVOL=rb=>{const t=Math.max(5,Math.round(rb*.055)),nw=Math.max(44,Math.round(rb*.36)),nwi=nw-2*t,rbi=rb-t,yc=-rb*.82,yBi=-t;
  const yJ=yc-Math.sqrt(rb*rb-nw*nw/4),yJi=yc-Math.sqrt(rbi*rbi-nwi*nwi/4),nl=rb*1.45;return FVOLG({rbi,yBi,yc,nwi,yJi,yMark:yJ-nl+nl*.36})};
/* the volume (px³) below a level y in a flask of recorded geometry f, as sims.html's vbelow */
const VBELOW=(f,y)=>{const r=f.rbi,P=(a,b)=>Math.PI*(r*r*(b-a)-((b-f.yc)**3-(a-f.yc)**3)/3);return y>=f.yJi?P(y,f.yBi):P(f.yJi,f.yBi)+Math.PI*(f.nwi/2)**2*(f.yJi-y)};
function REST(sim,st,G,m){const out=[],A=(n,p,i)=>out.push([n,!!p,p?undefined:i]);const fl=k(G,'flask');
  const want=(LV[sim]||{})[st]||{};A(`the flasks drawn are ${Object.keys(want).join(', ')||'none'}`,eq(fl.map(f=>f.id).sort(),Object.keys(want).sort()),fl.map(f=>f.id));
  fl.forEach(f=>{const w=want[f.id],s=f.level==null?'empty':f.atMark?'at':f.level>f.yMark?'below':'above';A(`flask ${f.id}: ${w==='at'?'at the mark':w==='below'?'below the mark':'empty'}`,s===w,{level:f.level,mark:f.yMark})});
  for(let i=0;i<fl.length;i++)for(let j=0;j<fl.length;j++){const a=fl[i],b=fl[j];if(a.nominal>b.nominal)A(`the ${a.nominal} mL flask drawn larger than the ${b.nominal} mL flask`,a.rb>b.rb+4,[a.rb,b.rb]);
    if(i<j&&a.nominal===b.nominal)A(`the two ${a.nominal} mL flasks (${a.id}, ${b.id}) drawn the same size`,Math.abs(a.rb-b.rb)<.5,[a.rb,b.rb])}
  const r=(READING[sim]||{})[st];k(G,'balance').forEach(b=>A(`the balance shows ${r}`,b.reading===r&&m.reading===r,b.reading));
  if(r)A('the balance is drawn',k(G,'balance').length===1);
  if(sim==='pail'&&st==='top'){const b=k(G,'bucket'),B1=b.find(x=>x.id==='big'),B2=b.find(x=>x.id==='big2'),S=b.find(x=>x.id==='small');
    A('top: the two big buckets\' levels equal, the small bucket empty',B1&&B2&&S&&B1.level!=null&&Math.abs(B1.level-B2.level)<=1&&S.level===null,{B1:B1&&B1.level,B2:B2&&B2.level,S:S&&S.level})}
  if(sim==='pail'&&/^two/.test(st)){const b=k(G,'bucket');A('two: the two buckets\' water at the same height',b.length===2&&Math.abs(b[0].lvH-b[1].lvH)<.5&&k(G,'cap').length===2,b.map(x=>x.lvH))}
  if(sim==='wells'&&st==='sample'){const g=k(G,'grid')[0],I=g?g.icons:[],ov=[];for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){const a=I[i].box,b=I[j].box;if(a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1)ov.push([i,j])}
    A('sample: 48 well icons in an 8 × 6 grid, none overlapping, 16 marked',g&&g.cols===8&&g.rows===6&&I.length===48&&!ov.length&&I.filter(q=>q.marked).length===16,{n:I.length,ov})}
  k(G,'arrow').forEach(a=>{const [p0,p1]=a.pts,src=G.find(o=>o.id===a.from&&(o.kind==='flask'||o.kind==='bottle'||o.kind==='boat')),T=fl.find(f=>f.id===a.to);
    const inS=src&&p0[0]>=src.box.x0-12&&p0[0]<=src.box.x1+12&&p0[1]>=src.box.y0-14&&p0[1]<=src.box.y1;
    const atN=T&&p1[0]>=T.cx-T.nw/2-12&&p1[0]<=T.cx+T.nw/2+12&&p1[1]>=T.yTop-14&&p1[1]<=T.yJ;
    A(`the arrow ${a.from} to ${a.to}: from its source to the target's neck`,inS&&atN,{p0,p1,src:src&&src.box,T:T&&[T.cx,T.nw,T.yTop,T.yJ]})});
  k(G,'columns').forEach(c=>{const s=c.scale,px=(s.y0-s.y1)/(s.v1-s.v0),cm=c.cols[0];
    A('the columns: each height its molarity on one scale',c.cols.every(q=>Math.abs((q.bot-q.top)-q.M*px)<=1),c.cols.map(q=>[q.id,q.M,q.bot-q.top]));
    A('the columns: every block the compound\'s height',c.cols.every(q=>q.blocks.every(b=>Math.abs(b.h-(cm.bot-cm.top))<=1)),c.cols.map(q=>q.blocks.map(b=>b.h)));
    A('the columns: block counts equal the subscripts',c.cols.slice(1).every(q=>q.n==null||q.blocks.length===q.n),c.cols.map(q=>[q.id,q.n,q.blocks.length]))});
  k(G,'sketch').forEach(s=>{A('the sketch holds 8 particles',s.particles.length===8);if(st==='same'){const n=[0,0,0,0];s.particles.forEach(p=>n[Math.floor((p.x-s.x0)/s.S)]++);A('same: 2 particles in each square',eq(n,[2,2,2,2]),n)}});
  k(G,'inset').forEach(q=>{A('the inset names "the mark" and "meniscus" only',eq(q.labels,['the mark','meniscus']));
    if(st==='near')A('near: the meniscus\'s lowest point below the mark',q.menLow>q.markY+1&&q.men>0,[q.menLow,q.markY]);
    if(st==='mark')A('mark: the meniscus\'s lowest point on the mark',Math.abs(q.menLow-q.markY)<=.5&&q.men>0,[q.menLow,q.markY])});
  if(sim==='flask'&&(st==='near'||st==='mark'))A(`${st}: the inset is drawn`,k(G,'inset').length===1);
  if(sim==='flask'&&st==='mark')A('mark: the dropper above the neck',k(G,'dropper').length===1);
  if(sim==='flask'&&st==='mix')A('mix: the stopper in',fl[0]&&fl[0].stopper);
  if(sim==='flask'&&st==='half')A('half: the grains on the flask\'s bottom',k(G,'grains').length===1);
  /* a flask that has given some of its contents holds the rest: the volume below its level (a solid of revolution, VBELOW) is its volume
     up to the mark less what it gave (the stock 10.0 of 100 mL from step1 on, the 100 mg/L flask 7.00 of 100 mL from step2 on, ex/wedo's
     100.0 mL flask 10.00 of 100.0 mL) */
  const GAVE={serial:{step1:{stock:.10},step2:{stock:.10,mid:.07},times:{stock:.10,mid:.07},'ex/wedo':{f100:.10}}};
  Object.entries((GAVE[sim]||{})[st]||{}).forEach(([id,g])=>{const f=fl.find(q=>q.id===id),r=f&&f.level!=null?VBELOW(f,f.level)/VBELOW(f,f.yMark):null;
    A(`flask ${id}: it holds ${Math.round((1-g)*100)}% of its volume up to the mark, having given ${Math.round(g*100)}%`,r!=null&&Math.abs(r-(1-g))<.002,{ratio:r&&+r.toFixed(4)})});
  /* the kg scene on one scale: the beaker's water (a cylinder of its inner width) holds 1,000 mL (kg/still), then 1,021 mL (kg, flask1),
     where the 1 L flask's inner volume up to its mark (its bulb radius 90) is 1,000 mL; on flask1, the flask drawn is that flask */
  if(sim==='flask'&&/^(kg\/still|kg|flask1)$/.test(st)){const b=k(G,'beaker')[0],vf=FVOL(90),want=st==='kg/still'?1:KG.mL/1000;
    const vb=b&&b.level!=null?Math.PI*((b.ix1-b.ix0)/2)**2*(b.yB-6-b.level):null;
    A(`${st}: the beaker's water ${Math.round(want*1000)} mL on the 1 L flask's scale`,vb!=null&&Math.abs(vb/vf-want)<.01,{ratio:vb&&+(vb/vf).toFixed(4),want});
    if(st==='flask1'){const f=fl.find(q=>q.id==='one-liter');A('flask1: the 1 L flask is the scale\'s flask (bulb radius 90)',f&&f.rb===90&&Math.abs(FVOLG(f)/vf-1)<.01,f&&f.rb)}}
  if(sim==='serial'&&st==='step1')A('step1: one pipette, in the 100 mg/L flask\'s neck',k(G,'pipette').length===1);
  if(sim==='serial'&&/^(step2|times)$/.test(st))A(`${st}: no pipette (the transfers are arrows)`,k(G,'pipette').length===0);
  if(/^(dil|serial)$/.test(sim)&&/^(pipette|acid|ex\/ido)$/.test(st))A(`${st}: a pipette with its filler`,k(G,'pipette').length===1);
  return out}
/* contrast (WCAG) of #rrggbb pairs, and the hue of a color (degrees) */
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(!d)return null;
  let x=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;x*=60;return x<0?x+360:x};
const hdist=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page; 8.3's PANEL83) */
const PANEL86=`window.__panel86=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
/* labels against lines (arrows and leaders) of the last paint, from meta().cur (run in the page; 8.3's LINES83): a hit is a line whose
   stroke reaches a label's box; a leader is not tested against the label it ends at */
const LINES86=`window.__lines86=function(id){const m=Deck.sims[id].meta(),c=m.cur;if(!c)return {hits:['no paint'],n:0};const hits=[];
  const inb=(b,x,y)=>x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1,cr=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
  const ss=(a,b,c,d)=>cr(a,b,c)*cr(a,b,d)<0&&cr(c,d,a)*cr(c,d,b)<0,pb=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
  const ps=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
  const sb=(a,b,B)=>{if(inb(B,...a)||inb(B,...b))return 0;const K=[[B.x0,B.y0],[B.x1,B.y0],[B.x1,B.y1],[B.x0,B.y1]];for(let i=0;i<4;i++)if(ss(a,b,K[i],K[(i+1)%4]))return 0;return Math.min(pb(B,...a),pb(B,...b),...K.map(k=>ps(k[0],k[1],a,b)))};
  for(const L of c.lines){const end=L.pts[L.pts.length-1];for(const b of c.labels){if(L.kind==='leader'&&pb(b,...end)<=3)continue;
    for(let i=1;i<L.pts.length;i++){const d=sb(L.pts[i-1],L.pts[i],b);if(d<L.w/2){hits.push(L.kind+' '+(L.id||'')+' × '+b.s+' ('+d.toFixed(1)+' px)');break}}}}
  return {hits,n:c.lines.length*c.labels.length}};0`;
module.exports={NB,plain,agrees,near,eq,sf3,MM,KG,FL,WE,W,ion,ions,ARITH,NUM,STAGES,CAP,ALWAYS,REST,LV,READING,contrast,lum,hue,hdist,PANEL86,LINES86};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(NUM.filter(n=>!n[2]));console.log(`facts: ${ARITH.length} printed values, ${NUM.length} lines, ${STAGES.length} stages: ${bad.length?'FAIL '+JSON.stringify(bad):'PASS'}`);process.exitCode=bad.length?1:0}
