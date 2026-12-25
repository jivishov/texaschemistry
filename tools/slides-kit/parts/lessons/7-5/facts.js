// Lesson 7.5 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's constants,
// read from unit7/reading-7-5.html itself (the Avogadro and Boltzmann constants of its U2.gas, the species table SP, the constants of
// its ATM model, the worked examples' Given lines); every value the lesson sheet and the plan print, recomputed here independently of
// sims-75 (R from N_A × k, kelvins, PV = nRT four ways, RT/P, the atmosphere rerun from the constants read from the reading, the
// flight's factors and cube roots, the reaction path, the cube edges, the masses in u; decimal rounding on printed digits, half away
// from zero); the per-stage meta() facts of plan section 4 (STAGES); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-1/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's constants ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-5.html'),'utf8');
const TXT=READ.replace(/&nbsp;/g,' ').replace(/<sub>([^<]*)<\/sub>/g,'_$1').replace(/<sup>([^<]*)<\/sup>/g,'^$1');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const [,NA_S,KB_S]=grab(/const NA=([\d.e+-]+),KB=([\d.e+-]+);/,READ,'NA and KB in U2.gas');
const NA=+NA_S,KB=+KB_S;
/* R = N_A × k, in whole numbers as the reading's U2.gas computes it (602214076 × 1380649), here from the digits read above */
const digits=s=>s.replace(/e.*$/,'').replace('.','');
const R=Number((BigInt(digits(NA_S))*BigInt(digits(KB_S))).toString().replace(/^(\d)/,'$1.'));
if(NA!==6.02214076e23||KB!==1.380649e-23||String(R).slice(0,11)!=='8.314462618')throw new Error('reading: constants '+[NA,KB,R]);
const KPA_ATM=101.325,TORR_ATM=760,TK=273.15;
const RU={kPa:R,atm:R/KPA_ATM,torr:R/KPA_ATM*TORR_ATM};
/* the reading's species table SP (diameters in nm and colors): helium, argon, carbon dioxide */
const SPT={};for(const m of READ.matchAll(/(\w+):\{f:'([^']+)',name:'([^']+)',d:([.\d]+),color:'(#[0-9a-f]{6})'/g))SPT[m[1]]={f:m[2],name:m[3],d:+m[4],color:m[5]};
if(!SPT.He||!SPT.Ar||!SPT.CO2||SPT.He.d!==.26||SPT.Ar.d!==.34||SPT.CO2.d!==.33)throw new Error('reading: SP '+JSON.stringify(SPT));
/* the U.S. Standard Atmosphere: the constants of the reading's ATM, read from its source, and the layered model run here on its own */
const [,G0,MAIR,RS,R0,LAY]=grab(/const g0=([\d.]+),M=([\d.]+),Rs=([\d.]+),r0=(\d+),L=(\[\[.*?\]\]);/,READ,'ATM constants');
const AT={g0:+G0,M:+MAIR,Rs:+RS,r0:+R0,L:JSON.parse(LAY.replace(/(-?[\d.]+e-?\d+)/g,'"$1"')).map(r=>r.map(Number))};
function atm(z){const h=AT.r0*z/(AT.r0+z),k=AT.g0*AT.M/AT.Rs;let T=288.15,P=101325;
  for(let i=0;i<AT.L.length;i++){const [hb,l]=AT.L[i],top=i+1<AT.L.length?AT.L[i+1][0]:Infinity,dh=Math.min(h,top)-hb;
    if(dh<=0)break;const T1=T+l*dh;P=l?P*Math.pow(T/T1,k/l):P*Math.exp(-k*dh/T);T=T1;if(h<=top)break}
  return {T,P}}
/* the worked examples' Given lines (we1, we4, we7, we10, we13) */
const GIVEN=[...TXT.matchAll(/<span class="k">Given<\/span><span>([^<]*(?:<[^>]*>[^<]*)*?)<\/span><\/li>/g)].map(m=>m[1].replace(/<[^>]+>/g,''));
const has=(re,what)=>{if(!GIVEN.some(g=>re.test(g)))throw new Error('reading: Given '+what+' '+JSON.stringify(GIVEN));return true};
has(/V_1 = 2\.40 L, n_1 = 0\.100 mol, n_2 = 0\.150 mol/,'we1');has(/P = 101\.325 kPa, V = 1,767 L, T = 15 °C = 288\.15 K/,'we4');
has(/P_0 = 101\.325 kPa, T_0 = 288\.15 K; P = 1\.197 kPa, T = 226\.5 K/,'we10');has(/0\.486 g Mg; T = 297\.15 K, P = 98\.9 kPa/,'we13');
/* the lesson sheet's givens (workshop/lessons/7-5.md, "Data the deck may use") */
const MM={He:4.003,Ar:39.95,air:29,Mg:24.305};

/* ---------- decimal arithmetic on printed digits (7.1's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;return o.replace(/^0+(?=\d)/,'')}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(+r))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s).replace(/,/g,'');return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
/* a printed value v agrees with a computed x when x rounded to v's significant figures is v (commas dropped) */
const agrees=(x,v)=>sigRound(x,sigOf(v))===String(v).replace(/,/g,'');

/* ---------- the computations (plan section 2 and 7) ---------- */
const K=c=>c+TK;
const n_=(P,V,T,r)=>P*V/(r*T),V_=(n,T,P,r)=>n*r*T/P,P_=(n,T,V,r)=>n*r*T/V,T_=(P,V,n,r)=>P*V/(n*r);
const vm=(c,P)=>R*K(c)/P;
const factor=z=>{const a=atm(0),b=atm(z);return (a.P/b.P)*(b.T/a.T)};
const sphereL=D=>4/3*Math.PI*Math.pow(D/2,3)*1000;
const edgeCm=V=>Math.cbrt(V*1000);
const W={
  Vb:sphereL(1.50),
  nL:n_(101.325,1767,288.15,+sigRound(RU.kPa,4)),
  Pi:P_(4.00,K(25),10.0,+sigRound(RU.atm,4)),
  Tw:T_(101.3,2.00,0.0800,+sigRound(RU.kPa,4)),
  we1:2.40*0.150/0.100,
  we2:0.200*3.60/4.80,
  vm25:RU.atm*K(25)/1,vm0:vm(0,KPA_ATM),vm100:vm(0,100),vm10:vm(10,KPA_ATM),vmPeak:vm(10,73.14),vmHou:+sigRound(RU.kPa,4)*K(35)/101.1,
  a30:atm(30000),a20:atm(20000),a10:atm(10000),
  f30:factor(30000),f20:factor(20000),f10:factor(10000),
  pk:101.325/1.197,tk:226.5/288.15,
  nMg:0.486/MM.Mg,
  we14:{n:90.0*0.250/(+sigRound(RU.kPa,4)*K(22))},
  massHe:6*MM.He,massAr:6*MM.Ar
};
W.V13=V_(W.nMg,K(24),98.9,R);W.we14.g=+sigRound(W.we14.n,4)*MM.Mg;
W.w30=Math.cbrt(W.f30);W.w20=Math.cbrt(W.f20);W.w10=Math.cbrt(W.f10);W.D30=1.50*+sigRound(W.w30,4);
/* every value the lesson sheet and the plan print (deck and canvas), against the computation */
const ARITH=[
  ['R, L·kPa/(mol·K)',RU.kPa,'8.314'],['R, L·atm/(mol·K)',RU.atm,'0.08206'],['R, L·atm/(mol·K), the bank\'s link',RU.atm,'0.082057'],['R, L·torr/(mol·K)',RU.torr,'62.36'],
  ['0.082057 × 101.325',0.082057*101.325,'8.314'],['0.082057 × 760',0.082057*760,'62.36'],
  ['we1 V₂ = 2.40 × 0.150 ÷ 0.100, L',W.we1,'3.60'],['we2 n₂, mol',W.we2,'0.150'],
  ['we4 the balloon\'s volume, L',W.Vb,'1,767'],['we4 n, mol',W.nL,'74.7'],['we4 T, K',K(15),'288.15'],
  ['we5 P, atm',W.Pi,'9.79'],['we5 T, K',K(25),'298.15'],['we6 T, K',W.Tw,'304.61'],['we6 T, °C',W.Tw-TK,'31.5'],['we6 T, °C to two places',+roundDp(W.Tw,2)-TK,'31.46'],
  ['we7 V/n at 25 °C and 1 atm, L/mol',W.vm25,'24.47'],['V/n at 0 °C and 1 atm',W.vm0,'22.41'],['V/n at 0 °C and 100 kPa',W.vm100,'22.71'],['V/n at 10 °C and 101.325 kPa',W.vm10,'23.23'],
  ['we9 V/n at 10 °C and 73.14 kPa',W.vmPeak,'32.19'],['32.19 ÷ 23.23',32.19/23.23,'1.39'],['we8 Houston V/n, L/mol',W.vmHou,'25.34'],
  ['ATM 30 km P, kPa',W.a30.P/1000,'1.197'],['ATM 30 km T, K',W.a30.T,'226.5'],['ATM 20 km P, kPa',W.a20.P/1000,'5.529'],['ATM 20 km T, K',W.a20.T,'216.65'],
  ['101.325 ÷ 1.197',W.pk,'84.6'],['226.5 ÷ 288.15',W.tk,'0.786'],['V/V₀ at 30 km',W.f30,'66.54'],['V/V₀ at 30 km, printed',W.f30,'66.5'],['∛66.54',Math.cbrt(66.54),'4.052'],
  ['the width factor at 30 km',W.w30,'4.05'],['1.50 m × 4.052',W.D30,'6.08'],['V/V₀ at 20 km',W.f20,'13.78'],['∛13.78',Math.cbrt(13.78),'2.40'],['width factor at 10 km',W.w10,'1.44'],
  ['width factor at 20 km',W.w20,'2.40'],['3.6 m across at 20 km',1.50*Math.cbrt(13.78),'3.6'],
  ['we13 mol Mg',W.nMg,'0.019996'],['we13 V of H₂, L',W.V13,'0.4995'],['we13 V of H₂, L, three figures',W.V13,'0.500'],['we13 T, K',K(24),'297.15'],
  ['we14 mol H₂',W.we14.n,'0.009169'],['we14 g Mg',W.we14.g,'0.223'],
  ['6 helium atoms, u',W.massHe,'24.02'],['6 argon atoms, u',W.massAr,'239.7'],['argon ÷ helium',MM.Ar/MM.He,'9.98'],['√(39.95 ÷ 4.003)',Math.sqrt(MM.Ar/MM.He),'3.16'],
  ['air ÷ helium',MM.air/MM.He,'7'],['9 ÷ 6',9/6,'1.5'],
  ['the cube edge of 22.41 L, cm',edgeCm(W.vm0),'28.2'],['the cube edge of 32.19 L, cm',edgeCm(W.vmPeak),'31.8'],['the cube edge of 24.47 L, cm',edgeCm(W.vm25),'29.0'],['the cube edge of 22.71 L, cm',edgeCm(W.vm100),'28.3'],['the cube edge of 23.23 L, cm',edgeCm(W.vm10),'28.5'],
];

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71, copied): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px
   border; the panel is the first shape of the paint */
const PANEL75=`window.__panel75=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0';
/* the cylinder's slowdown: helium's real rms at 300 K over its screen rms, to two figures; the screen rms 320 px/s or less */
const vrms=(M,t)=>Math.sqrt(3*R*t/(M/1000));
const slowOK=m=>{const s=m.slowdown,b=s/1e9,screen=vrms(MM.He,300)*1e9*m.pxPerNm/s,a=vrms(MM.Ar,300)*1e9*m.pxPerNm/s;
  return sigOf(String(b))<=2&&m.slowText===String(b)+' billion'&&Math.abs(screen-m.screenRms.He)<.01&&Math.abs(a-m.screenRms.Ar)<.01&&screen<=320};
const AVCAP=m=>[['A model, slowed about '+m.slowText+' times, at 300'+NB+'K.'],['Atoms drawn 3.5 times their real size, and closer than in air.','Colors are a code.']];
const CAPS={avo:AVCAP,launch:()=>[['A sketch, not to scale.']],cube:()=>[['One mole of an ideal gas, drawn to scale as a cube.']],
  flight:()=>[['A model of average air:','the U.S. Standard Atmosphere.'],['Widths to scale; heights not to scale.']],rxn:()=>[['A drawing with calculated readings.']],
  realWall:()=>[['A sketch, not to scale.','Colors are a code.']],party:()=>[],tiles:()=>[]};

/* ---------- the stages (brief A1) and their facts ---------- */
const ORDER={party:['held','go'],launch:['ground','up'],avo:['n6/still','add9','pair/still','pair','pair/mass','sum/still','sum'],
  tiles:['launch','launch/n','ido','ido/P','wedo','wedo/T','youdo'],cube:['any','c0','c100','coast','peak'],flight:['ground','rise','vol','size','burst'],
  rxn:['start','fizz','read'],realWall:['apart','pull','pack']};
const LIVE={party:[],launch:[],avo:['add9','pair','pair/mass','sum'],tiles:[],cube:[],flight:[],rxn:[],realWall:[]};
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const area=(n,d,x,h)=>n*Math.PI*Math.pow(3.5*d/2,2)/(x*h);
for(const st of ORDER.avo)add('avo',st,m=>{const pair=st.startsWith('pair'),He=SPT.He.d,Ar=SPT.Ar.d;
  const want=st==='n6/still'?{n:{He:6},x:6,box:[12,6.2],area:{He:area(6,He,6,6.2)}}:st==='add9'||st.startsWith('sum')?{n:{He:9},x:9,box:[12,6.2],area:{He:area(9,He,9,6.2)}}:
    st==='pair/still'?{n:{He:12},x:6,box:[7.5,5.5],area:{He:area(6,He,6,5.5)}}:{n:{He:6,Ar:6},x:6,box:[7.5,5.5],area:{He:area(6,He,6,5.5),Ar:area(6,Ar,6,5.5)}};
  const masses=st==='pair/mass'?['mass of the gas: '+sigRound(W.massHe,4)+NB+'u',sigRound(W.massAr,4)+NB+'u','about '+roundDp(W.massAr/W.massHe,0)+' times']:null;
  const ok=!!m.live===LIVE.avo.includes(st)&&m.factor===3.5&&m.pxPerNm===66&&near(m.discPx.He,3.5*He*66,1e-9)&&m.discPx.He>=60&&near(m.discPx.Ar,3.5*Ar*66,1e-9)&&
    eq(m.boxNm,want.box)&&eq(m.counts,want.n)&&m.pistonEnd===want.x&&Object.keys(want.area).every(k=>near(m.area[k],want.area[k],1e-9))&&slowOK(m)&&m.T===300&&
    eq(m.caption,AVCAP(m))&&eq(m.masses,masses)&&near(m.massU.ratio,MM.Ar/MM.He,1e-12)&&m.snapGap>=0&&m.snapWall>=0&&(!pair||st==='pair/still'||m.snapWall>=0);
  return [`avo ${st}: ${JSON.stringify(m.counts)} at 3.5× (He ${m.discPx.He.toFixed(1)} px, Ar ${m.discPx.Ar.toFixed(1)} px), ${m.boxNm.join(' × ')} nm (${m.boxPx.map(v=>v.toFixed(1)).join(' × ')} px), the piston at ${m.pistonEnd} nm, area ${Object.entries(m.area).map(([k,v])=>k+' '+(v*100).toFixed(1)+'%').join(', ')}; slowed ${m.slowText} (He ${m.screenRms.He.toFixed(1)} px/s, Ar ${m.screenRms.Ar.toFixed(1)} px/s on screen); the snapshot's least gap ${m.snapGap.toFixed(1)} px, to a wall ${m.snapWall.toFixed(1)} px${masses?'; masses '+masses.join(', '):''}`,ok,m]});
const TV={launch:{P:'101.325',V:'1,767',T:'288.15',n:'?',R:'8.314'},'launch/n':{n:'74.7'},ido:{V:'10.0',n:'4.00',T:'298.15',P:'?',R:'0.08206'},'ido/P':{P:'9.79'},
  wedo:{P:'101.3',V:'2.00',n:'0.0800',T:'?',R:'8.314'},'wedo/T':{T:'304.61'},youdo:{P:'?',V:'?',n:'?',T:'?',R:'match the pressure unit'}};
for(const st of ORDER.tiles)add('tiles',st,m=>{const base=st.includes('/')?Object.assign({},TV[st.split('/')[0]],TV[st]):TV[st];
  const unk=Object.keys(base).filter(k=>base[k]==='?').sort();
  return [`tiles ${st}: ${Object.entries(m.values).map(([k,v])=>k+' '+v).join(', ')}; unknown ${m.unknown.join(', ')||'none'}`,
    !m.live&&Object.keys(base).every(k=>m.values[k]===base[k])&&eq(m.unknown.slice().sort(),unk)&&m.answers['launch/n']===sigRound(W.nL,3)&&m.answers['ido/P']===sigRound(W.Pi,3)&&m.answers['wedo/T']===roundDp(W.Tw,2),m]});
const CV={any:[25,KPA_ATM],c0:[0,KPA_ATM],c100:[0,100],coast:[10,KPA_ATM],peak:[10,73.14]},CMP={c0:'any',c100:'c0',peak:'coast'};
/* the table of a one-cube stage (the reading's vmSim table): one row for each cube the slide has drawn so far, from RT/P */
const CROWS={c0:['any','c0'],c100:['any','c0','c100'],coast:['coast'],peak:['coast','peak']},PTXT={[KPA_ATM]:'1'+NB+'atm',100:'100'+NB+'kPa',73.14:'73.14'+NB+'kPa'};
const crow=k=>[CV[k][0]+NB+'°C, '+(k==='coast'?'101.325'+NB+'kPa':PTXT[CV[k][1]]),roundDp(vm(...CV[k]),2)+NB+'L'];
for(const st of ORDER.cube)add('cube',st,m=>{const V=vm(...CV[st]),e=edgeCm(V);const c=CMP[st],rows=(CROWS[st]||[]).map(crow),cur=m.cur;
  return [`cube ${st}: ${m.Vtxt} (V = RT/P = ${V.toFixed(4)} L), edge ${m.edgeTxt} = ∛V (${e.toFixed(3)} cm), ${m.edgePx.toFixed(2)} px at 8 px per cm${c?'; dashed '+c+' '+m.cmp.V.toFixed(2)+' L':''}; the table ${rows.length?rows.map(r=>r.join(': ')).join(' / '):'none (two cubes)'}${cur&&cur.table?' (drawn)':cur?' (not drawn: the room)':''}`,
    !m.live&&m.pxPerCm===8&&near(m.V,V,1e-12)&&m.Vtxt===roundDp(V,2)+NB+'L'&&m.edgeTxt===sigRound(e,3)+NB+'cm'&&Math.abs(m.edgePx-8*e)<=.5&&(c?m.cmp&&m.cmp.s===c&&near(m.cmp.V,vm(...CV[c]),1e-12):!m.cmp)
    &&eq(m.rows,rows)&&(!cur||!cur.table||eq(cur.table,rows))&&(st!=='any'||!cur||!cur.table),m]});
for(const st of ORDER.flight)add('flight',st,m=>{const A=[0,10000,20000,30000].map(z=>atm(z));
  const ok=m.atm.every((a,i)=>near(a.P,A[i].P,1e-12)&&near(a.T,A[i].T,1e-12))&&near(m.factor,W.f30,1e-12)&&near(m.cube,W.w30,1e-12)&&near(m.widthPx.top/m.widthPx.launch,4.05,.01)&&
    (m.atm[3].width-m.atm[2].width)>(m.atm[2].width-m.atm[1].width)&&m.texts.g.P==='101.325'+NB+'kPa'&&m.texts.g.T==='288.15'+NB+'K'&&m.texts.top.P==='1.197'+NB+'kPa'&&m.texts.top.T==='226.5'+NB+'K'&&
    m.texts.vol==='66.5 times the launch volume'&&m.texts.wide==='4.05 times as wide'&&m.texts.D0==='1.50'+NB+'m'&&m.texts.D==='6.08'+NB+'m';
  return [`flight ${st}: ATM ${m.atm.map(a=>a.z/1000+' km '+(a.P/1000).toFixed(3)+' kPa '+a.T.toFixed(2)+' K, width × '+a.width.toFixed(3)).join('; ')}; V/V₀ ${m.factor.toFixed(3)}, ∛ ${m.cube.toFixed(4)}; drawn ${m.widthPx.top.toFixed(1)} ÷ ${m.widthPx.launch} px = ${(m.widthPx.top/m.widthPx.launch).toFixed(3)}`,ok,m]});
for(const st of ORDER.rxn)add('rxn',st,m=>[`rxn ${st}: ${m.nMg.toFixed(6)} mol Mg, ${m.nH2.toFixed(6)} mol H₂, ${m.V.toFixed(5)} L (${m.Vtxt}); the plunger at ${m.mL.toFixed(1)} mL`,
  near(m.nMg,W.nMg,1e-12)&&near(m.V,W.V13,1e-12)&&m.Vtxt==='0.500'+NB+'L'&&(st==='start'?m.mL===0:Math.abs(m.mL-500)<=1),m]);
for(const st of ORDER.realWall)add('realWall',st,m=>[`realWall ${st}: push arrow ${m.push} px, hit marks ${m.marks}, molecules ${m.count}`,
  m.push===(st==='apart'?170:st==='pull'?90:0)&&m.marks===(st==='pack'?4:0)&&m.count===(st==='apart'?4:st==='pull'?7:16),m]);
for(const st of ORDER.party)add('party',st,m=>[`party ${st}: two balloons of ${m.diameters.join(' and ')} px, no number`,m.diameters[0]===m.diameters[1]&&m.diameters[0]>=60&&m.numbers===0,m]);
for(const st of ORDER.launch)add('launch',st,m=>[`launch ${st}: the dimension "${m.dim}", no other number`,m.dim==='1.5'+NB+'m'&&m.numbers===0,m]);
if(STAGES.length!==34)throw new Error('facts: '+STAGES.length+' stages');

/* no ellipsis, no "STP" in canvas text */
const NO_MARKS=/…|\bSTP\b|\.\.\./;

module.exports={R,RU,NA,KB,TK,KPA_ATM,MM,SPT,AT,atm,GIVEN,W,ARITH,K,n_,V_,P_,T_,vm,factor,edgeCm,plain,roundDp,sigRound,sigOf,agrees,eq,near,contrast,PANEL75,NB,
  slowOK,CAPS,ORDER,LIVE,STAGES,NO_MARKS,vrms};
