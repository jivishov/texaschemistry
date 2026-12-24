// Lesson 7.2 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's data, read
// from unit7/reading-7-2.html itself (the SP nitrogen entry, the steam color of its canSim, PLACES (the four Texas places),
// the item bank, LESSON.ag and GLOSS (read by chem.js), the vapor pressure of water at 20 °C from VP); every value the lesson sheet prints,
// recomputed here independently of sims-72 (decimal rounding on printed digits, half away from zero); the per-stage meta() facts of
// plan section 4 (STAGES); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-1/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin, the slowdown
// and caption checks) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's data ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-2.html'),'utf8');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const N2=grab(/N2:\{f:'N2',name:'nitrogen',d:([.\d]+),color:'(#[0-9a-f]{6})'/,READ,'SP.N2');
const DN2=+N2[1],N2_COLOR=N2[2];
const STEAM_COLOR=grab(/col=st===0\?'(#[0-9a-f]{6})':'(#[0-9a-f]{6})'/,READ,'canSim colors')[2];
/* the U.S. Standard Atmosphere, 1976, written here from the standard's own definitions (not the reading's code): geopotential height
   h = r0 z / (r0 + z); base layers from 0 km at 288.15 K and 101,325 Pa with the lapse rates −6.5, 0, +1.0 and +2.8 K/km; in a layer with
   lapse L, P = Pb (Tb / T)^(g0 M / (R* L)); in an isothermal layer, P = Pb exp(−g0 M (h − hb) / (R* Tb)). Its constants are the
   standard's (g0 9.80665 m/s², M 0.0289644 kg/mol, R* 8.31432 J/(mol K), r0 6,356,766 m), not CODATA's. chem.js runs the reading's
   own U2.U7.atm in its page against it. */
const ATMF=(()=>{const g0=9.80665,M=0.0289644,Rs=8.31432,r0=6356766,LAY=[[0,-.0065],[11000,0],[20000,.001],[32000,.0028],[47000,0]],B=[];
  let Tb=288.15,Pb=101325;LAY.forEach(([hb,l],i)=>{B.push({hb,Tb,Pb,l});if(i+1<LAY.length){const h1=LAY[i+1][0],T1=Tb+l*(h1-hb);
    Pb=l?Pb*Math.pow(Tb/T1,g0*M/(Rs*l)):Pb*Math.exp(-g0*M*(h1-hb)/(Rs*Tb));Tb=T1}});
  return z=>{const h=r0*z/(r0+z);let b=B[0];for(const x of B)if(h>=x.hb)b=x;const T=b.Tb+b.l*(h-b.hb);
    return {T,h,P:b.l?b.Pb*Math.pow(b.Tb/T,g0*M/(Rs*b.l)):b.Pb*Math.exp(-g0*M*(h-b.hb)/(Rs*b.Tb))}}})();
const PLACES={};for(const m of READ.matchAll(/(\w+):\{name:'([^']+)',ft:(\d+),m:(\d+),src:/g))PLACES[m[1]]={name:m[2],ft:+m[3],m:+m[4]};
const VP20=+grab(/\[20,([\d.]+)\]/,READ,'VP at 20 °C')[1];
if(DN2!==.364||N2_COLOR!=='#3050f8'||STEAM_COLOR!=='#8a9bb0'||VP20!==2.33932||Object.keys(PLACES).join()!=='galveston,houston,mcdonald,guadalupe')
  throw new Error('reading: data '+JSON.stringify([DN2,N2_COLOR,STEAM_COLOR,VP20,PLACES]));
if(Math.abs(ATMF(30000).P-1197)>1)throw new Error('reading: ATM at 30 km '+ATMF(30000).P);

/* ---------- the lesson sheet's givens (workshop/lessons/7-2.md, "Data the deck may use") ---------- */
/* the units by their definitions (NIST SP 811): 1 atm = 101,325 Pa and 760 torr; 1 mm Hg = 1 torr (the sheet's rule); 1 bar = 10⁵ Pa;
   1 psi = 1 lbf/in² = 0.45359237 kg × 9.80665 m/s² ÷ (0.0254 m)² */
const U={Pa:1,kPa:1000,atm:101325,torr:101325/760,'mm Hg':101325/760,bar:100000,psi:0.45359237*9.80665/(0.0254*0.0254)};
const conv=(v,a,b)=>v*U[a]/U[b];
const G={card:10.0,phone:[15.0,7.00],card20:20,air:745,galv:759,hA:82,hC:60,tire:35,air1470:14.70,ball:8.0,torr620:620,steamC:100,coldC:20,TK:273.15,
  hits:3e23,letter:[1644,'June 11'],T:{n10:200,hot:400,sum:300},R:8.314462618,MN2:28.014};

/* ---------- decimal arithmetic on printed digits (7.1's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;return o.replace(/^0+(?=\d)/,'')}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(+r))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s);return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
/* a printed value v agrees with a computed x when x rounded to v's significant figures is v */
const agrees=(x,v)=>sigRound(x,sigOf(v))===String(v);

/* ---------- every printed value, recomputed (brief A1's list) ---------- */
const place=k=>{const z=PLACES[k],P=ATMF(z.m).P;return {k,name:z.name,ft:z.ft,m:z.m,Pa:P,kPa:P/1000,mmHg:conv(P,'Pa','mm Hg'),psi:conv(P,'Pa','psi'),atm:P/101325}};
const PL=Object.fromEntries(Object.keys(PLACES).map(k=>[k,place(k)]));
const AIR_KPA=101.325,COOL=AIR_KPA*(G.coldC+G.TK)/(G.steamC+G.TK);
const W={card:101325*Math.pow(G.card/100,2),card20:4*+roundDp(101325*Math.pow(G.card/100,2),0),perCm2:101325*1e-4,phone:101325*G.phone[0]*G.phone[1]*1e-4,
  cool:COOL,cond:VP20,pushCond:(AIR_KPA-VP20)*1000*1e-4,pushCool:(AIR_KPA-COOL)*1000*1e-4,
  air745:conv(G.air,'mm Hg','kPa'),galv759:conv(G.galv,'mm Hg','kPa'),tire241:conv(G.tire,'psi','kPa'),torr620:conv(G.torr620,'torr','atm'),
  gasA:G.air+G.hA,gasB:G.air,gasC:G.air-G.hC,tireAbs:G.tire+G.air1470,tireKpa:conv(G.tire+G.air1470,'psi','kPa'),ballAbs:G.ball+14.7,
  peakAir:PL.guadalupe.psi,peakGauge:G.ball+14.7-PL.guadalupe.psi,share:+roundDp(PL.guadalupe.kPa,1)/+roundDp(PL.galveston.kPa,1)*100};
/* [name, computed, as printed] */
const ARITH=[['the 10.0 cm card: 101,325 Pa × 0.0100 m² (N)',W.card,'1013'],['the 20 cm card: 4 × 1,013 N',W.card20,'4052'],['on each cm²: 101,325 Pa × 1 × 10⁻⁴ m² (N)',W.perCm2,'10.13'],
  ['the phone: 101,325 Pa × 0.01050 m² (N)',W.phone,'1064'],['the gas only cooled: 101.325 kPa × 293.15 K ÷ 373.15 K (kPa)',W.cool,'79.6'],['water\'s vapor pressure at 20 °C (kPa)',W.cond,'2.34'],
  ['the extra push per cm² after condensing (N)',W.pushCond,'9.9'],['the extra push per cm² if the gas only cooled (N)',W.pushCool,'2.2'],
  ['745 mm Hg in kPa',W.air745,'99.3'],['759 mm Hg in kPa',W.galv759,'101.2'],['35 psi in kPa',W.tire241,'241'],['620 torr in atm',W.torr620,'0.816'],
  ['flask A: 745 + 82 (mm Hg)',W.gasA,'827'],['flask B (mm Hg)',W.gasB,'745'],['flask C: 745 − 60 (mm Hg)',W.gasC,'685'],
  ['the tire: 35 psi + 14.70 psi',W.tireAbs,'49.7'],['49.70 psi in kPa',W.tireKpa,'343'],['the ball: 8.0 psi + 14.7 psi',W.ballAbs,'22.7'],
  ['the air at Guadalupe Peak (psi)',W.peakAir,'10.6'],['the ball\'s gauge at the peak: 22.7 − 10.608 (psi)',W.peakGauge,'12.1'],
  ['Galveston (kPa)',PL.galveston.kPa,'101.3'],['Houston (kPa)',PL.houston.kPa,'101.1'],['McDonald Observatory (kPa)',PL.mcdonald.kPa,'78.9'],['Guadalupe Peak (kPa)',PL.guadalupe.kPa,'73.1'],
  ['Galveston (mm Hg)',PL.galveston.mmHg,'760'],['Houston (mm Hg)',PL.houston.mmHg,'759'],['McDonald Observatory (mm Hg)',PL.mcdonald.mmHg,'592'],['Guadalupe Peak (mm Hg)',PL.guadalupe.mmHg,'549'],
  ['73.1 kPa ÷ 101.3 kPa (%)',W.share,'72']];

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL72=`window.__panel72=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0';
/* the box's rms speed and slowdown (7.1's): the fastest rms on screen 320 px/s or less, the slowdown to two figures */
const vrms=(M,t)=>Math.sqrt(3*G.R*t/(M/1000));
const slowOK=(m,t)=>{const s=m.slowdown,txt=m.slowText,b=s/1e9,screen=vrms(G.MN2,t)*1e9*m.pxPerNm/s;
  return sigOf(String(b))<=2&&txt===String(b)+' billion'&&Math.abs(screen-m.screenRmsMax)<.11&&screen<=320};
const wbSents=m=>['A model, slowed about '+m.slowText+' times, in a box 12'+NB+'nm long.','Particles drawn 2.5 times their real size, and closer than in air.','Colors are a code.'];

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const LIVE={pin:[],can:[],card:[],wall:['n10','hot','n20','sum'],baro:[],mano:[],gauge:[]};
const ORDER={pin:['still','push','area'],can:['start','heat','flip','crush','bal','steam','cond','cool'],card:['side','both'],
  wall:['n10/still','n10','hot','n20/still','n20','vac','sum/still','sum'],baro:['fill','flip','push','galv','hou','mcd','guad'],mano:['start','A','B','C'],
  gauge:['full','bar','flat','ball','ball/abs','peak']};
const STAGES=[];
const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const liveOK=(sim,st,m)=>!!m.live===LIVE[sim].includes(st);
const txt=m=>((m.cur||{}).texts||[]).join(' | ');
for(const st of ORDER.pin)add('pin',st,m=>{const c=m.cur||{},want=st==='area'?['same push','same push','large area: low pressure','tiny area: high pressure']:st==='push'?['push']:[];
  return [`pin ${st}: the point sinks ${c.sunk} px (${st==='still'?'0':'about 40'}); labels ${want.map(t=>'"'+t+'"').join(', ')||'none'}; no number; head ${c.headPx} px`,
    !m.live&&m.travelEnd===(st==='still'?0:40)&&c.sunk===m.travelEnd&&eq(m.labels,want)&&eq([...(c.texts||[])].sort(),[...want].sort())&&!/\d/.test(txt(m))&&c.headPx>=180&&m.caption===null,m]});
const CAN_IN={bal:AIR_KPA,steam:AIR_KPA,cond:VP20,cool:COOL},CAN_CNT={bal:[6,0],steam:[1,5],cond:[1,1],cool:[1,5]};
for(const st of ORDER.can)add('can',st,m=>{const c=m.cur||{};
  if(m.scene)return [`can ${st} (the scene): no pressure, particle, arrow or bar; ${st==='crush'?'crushed':'not crushed'}; the caption "${m.caption}"`,
    !m.live&&!m.arrows&&!m.bars&&!m.particles&&!m.pressures&&m.inside==null&&c.arrowsIn===0&&c.arrowsOut===0&&!c.counts&&!/kPa|Pa\b|N\b|°C/.test(txt(m))&&
    m.crushed===(st==='crush')&&c.crushed===(st==='crush')&&m.caption==='A drawing of a teacher demonstration.',m];
  const pin=CAN_IN[st],push=(AIR_KPA-pin)*1000*1e-4,[air,steam]=CAN_CNT[st];
  return [`can ${st} (the cutaway ${c.cutPx&&c.cutPx.join(' × ')} px): inside ${m.inside} kPa (${pin.toFixed(5)}), outside ${m.outside} kPa; the extra push ${m.pushPerCm2.toFixed(3)} N per cm²; arrows ${c.arrowsOut} out, ${c.arrowsIn} in, lengths ${m.arrowLen.out} and ${m.arrowLen.in.toFixed(1)} px; inside ${c.counts.inAir} air + ${c.counts.inSteam} steam, ${c.counts.out} outside, drops ${c.drops}; least gaps disc ${c.gapDisc}, arrow ${c.gapArrow}, wall ${c.gapWall} px; ${m.crushed?'crushed':'not crushed'}; chips and labels outside the can ${c.labelsOutside}`,
    !m.live&&near(m.inside,pin,1e-12)&&m.outside===AIR_KPA&&near(m.pushPerCm2+1e-12,push+1e-12,1e-9)&&m.crushed===(st==='cond')&&c.crushed===(st==='cond')&&
    near(m.arrowLen.in,100*pin/AIR_KPA,1e-9)&&m.arrowLen.out===100&&c.arrowsOut===6&&c.arrowsIn===(st==='cond'?0:6)&&c.counts.inAir===air&&c.counts.inSteam===steam&&c.counts.out===8&&
    c.drops===(st==='cond'?2:0)&&c.gapDisc>=0&&c.gapArrow>=0&&c.gapWall>=0&&c.labelsOutside===true&&eq(c.cutPx,[320,400])&&
    m.caption==='A sketch, not to scale: particles drawn far larger, and far fewer.'&&eq(m.legend,['nitrogen (air)','steam (water vapor)'])&&
    (st==='cond')===/a few drops/.test(txt(m))&&(st==='cool')===/if the gas only cooled/.test(txt(m)),m]});
for(const st of ORDER.card)add('card',st,m=>{const c=m.cur||{};return [`card ${st}: ${m.areaM2} m², ${m.forceN} N printed "${m.forceText}", "${m.pressureText}"; arrows ${m.arrows.top} on top, ${m.arrows.bottom} under; the card ${c.cardPx} px`,
  !m.live&&near(m.areaM2,Math.pow(G.card/100,2),1e-12)&&near(m.forceN,W.card,1e-12)&&m.forceText==='1,013'+NB+'N'&&m.pressureText==='air: 101,325'+NB+'Pa'&&m.arrows.top===3&&m.arrows.bottom===(st==='both'?3:0)&&c.cardPx>=480&&
  (st==='both')===/balanced: no net push/.test(txt(m)),m]});
for(const st of ORDER.wall)add('wall',st,m=>{const sl=st.startsWith('sum')?'s14':'s7',n=st==='vac'?0:st.startsWith('n10')||st==='hot'?10:st.startsWith('n20')?20:15;
  const T=st==='vac'?null:st==='n10/still'||st==='n10'?G.T.n10:sl==='s14'?G.T.sum:G.T.hot,area=n*Math.PI*Math.pow(2.5*DN2/2,2)/(12*6.2);
  return [`wall ${st}: ${n} N₂ at ${T} K, ${m.factor}× (${m.discPx} px), box ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px (${m.pxPerNm} px/nm), area ${(m.area*100).toFixed(1)}%; slowed ${m.slowText} (${m.screenRmsMax} px/s); marks ${m.marks?'on':'off'}, hits chip ${m.hitsChip?'on':'off'}, thermometer ${m.thermometer?'on':'off'}; ${m.live?'live':'at rest'}`,
    liveOK('wall',st,m)&&m.count===n&&m.T===T&&m.factor===2.5&&m.pxPerNm===66&&eq(m.boxNm,[12,6.2])&&m.boxPx[0]===792&&Math.abs(m.boxPx[1]-409.2)<.11&&m.discPx>=60&&
    Math.abs(m.area-area)<.001&&m.area<=.21&&slowOK(m,sl==='s14'?G.T.sum:G.T.hot)&&m.caption===wbSents(m).join(' ')&&eq(m.captionSentences,wbSents(m))&&m.marks===LIVE.wall.includes(st)&&
    m.hitsChip===((LIVE.wall.includes(st)||st==='vac')&&sl==='s7')&&m.thermometer===(st!=='vac')&&m.ratio===false&&!/ratio|×\s*\d|times as/.test(txt(m)),m]});
const BARO_PL={galv:'galveston',hou:'houston',mcd:'mcdonald',guad:'guadalupe'};
for(const st of ORDER.baro)add('baro',st,m=>{const c=m.cur||{},k=BARO_PL[st],T=txt(m);
  if(!k)return [`baro ${st}: the column ${st==='fill'?'full':(+m.colMm).toFixed(2)+' mm'} (760 from 1 atm), the tube ${c.tubePx} px at ${c.pxPerMm} px per mm; dish arrows ${m.dishArrows}; the caption "${m.caption}"`,
    !m.live&&(st==='fill'?m.colMm>800:Math.abs(m.colMm-760)<1e-9)&&c.tubePx===380&&c.pxPerMm===.38&&m.dishArrows===(st==='push'?3:0)&&c.dishArrows===m.dishArrows&&
    m.caption==='A drawing: mercury is toxic, so it is never used in class.'&&(st==='push')===/the air pushes here/.test(T)&&(st!=='fill')===/760\u00a0mm/.test(T),m];
  const q=PL[k],pts=c.points||[],want=st==='galv'?['galveston']:st==='hou'?['houston']:st==='mcd'?['houston','mcdonald']:['houston','mcdonald','guadalupe'];
  const onF=pts.every(p=>Math.abs(p.kPa-PL[p.k].kPa)<.0005&&p.onCurve);
  return [`baro ${st}: the column ${m.colMm.toFixed(2)} mm (${q.mmHg.toFixed(2)} from ATM × 760 ÷ 101.325), ${q.kPa.toFixed(3)} kPa at ${q.ft} ft; points ${pts.map(p=>p.k).join(', ')} on the function; the axis from ${c.axisFrom} kPa; no atm, percent or psi; the caption "${m.caption}"`,
    !m.live&&Math.abs(m.colMm-q.mmHg)<1e-9&&Math.abs(c.colMm-q.mmHg)<.01&&eq(pts.map(p=>p.k),want)&&onF&&c.axisFrom===0&&!/\batm\b|%|psi/.test(T)&&m.dishArrows===0&&
    (st==='mcd'||st==='guad')===/Galveston, Houston/.test(T)&&T.includes(q.name+', '+q.ft.toLocaleString('en-US')+NB+'ft')&&T.includes(roundDp(q.kPa,1)+NB+'kPa')&&
    T.includes(roundDp(q.mmHg,0)+NB+'mm')&&m.caption==='Pressures from the U.S. Standard Atmosphere, 1976: average conditions, not a weather reading.',m]});
const MANO_W={start:[0,'level'],A:[82,'open'],B:[0,'level'],C:[60,'gas']};
for(const st of ORDER.mano)add('mano',st,m=>{const c=m.cur||{},[h,side]=MANO_W[st],T=txt(m);
  return [`mano ${st}: h ${c.h} mm on the ${c.side} side (${c.hPx} px at 1.6 px per mm); the gas ${m.gas[st]||m.gas.B} mm Hg${m.drawnGas?' drawn':' not drawn'}; texts "${T}"`,
    !m.live&&c.h===h&&c.side===side&&Math.abs(c.hPx-h*1.6)<.11&&m.gas.A===W.gasA&&m.gas.B===W.gasB&&m.gas.C===W.gasC&&m.drawnGas===(st==='C'?W.gasC:null)&&
    !/827/.test(T)&&(st==='C')===/685/.test(T)&&(st==='C'||!/gas:/.test(T))&&(st==='A')===/the gas pushes harder/.test(T)&&(st==='B')===/levels equal/.test(T)&&
    (st==='C')===/the air pushes harder/.test(T)&&T.includes('745'+NB+'mm'+NB+'Hg')&&m.caption==='A drawing of a mercury manometer. Mercury is never used in class.',m]});
const GA_W={full:[35,14.696,'35 psi',null],bar:[35,14.696,'35 psi','49.7 psi absolute'],flat:[0,14.696,'0 psi','14.7 psi absolute'],ball:[8,14.7,'8.0 psi',null],
  'ball/abs':[8,14.7,'8.0 psi','22.7 psi absolute'],peak:[W.peakGauge,PL.guadalupe.psi,'12.1 psi','22.7 psi absolute']};
for(const st of ORDER.gauge)add('gauge',st,m=>{const c=m.cur||{},[gg,air,rd,tot]=GA_W[st],T=txt(m),ball=/ball|peak/.test(st);
  return [`gauge ${st}: gauge ${(+m.gauge).toFixed(3)} + air ${(+m.air).toFixed(3)} = ${(+m.abs).toFixed(3)} psi; the reading "${m.reading}"; the bar ${m.bar?'shown':'hidden'}${tot?', "'+m.total+'"':''}; ${m.place||'no place chip'}`,
    !m.live&&Math.abs(m.gauge-gg)<.001&&Math.abs(m.air-air)<.001&&Math.abs(m.abs-(gg+air))<.001&&m.reading===rd.replace(' ',NB)&&m.bar===!!tot&&(tot?m.total===tot&&T.includes(tot.replace(' psi',NB+'psi')):m.total===null&&!/absolute/.test(T))&&
    (c.bar?Math.abs(c.bar.total-(gg+air))<.001:!tot)&&m.place===(st==='peak'?'Guadalupe Peak':ball?'Galveston':null)&&(st==='flat')===/flat tire/.test(T)&&
    m.caption===(ball?'Air pressures from the U.S. Standard Atmosphere, 1976. The ball\u2019s air does not change.':'A drawing of a tire gauge. The air outside is at 1 atm: 14.7 psi.'),m]});
if(STAGES.length!==38)throw new Error('facts: '+STAGES.length+' stages');

/* no ellipsis, no "STP" and none of plan section 10's forbidden names in canvas text */
const NO_MARKS=/…|\.\.\.|\bSTP\b|Boyle|Charles|Gay-Lussac|\bPV\b|ideal gas law|ρgh/;

module.exports={READ,DN2,N2_COLOR,STEAM_COLOR,ATMF,PLACES,PL,VP20,U,conv,G,W,ARITH,plain,roundDp,sigRound,sigOf,agrees,eq,near,contrast,PANEL72,NB,vrms,slowOK,
  LIVE,ORDER,STAGES,NO_MARKS,AIR_KPA,COOL};
