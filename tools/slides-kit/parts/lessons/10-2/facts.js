// Lesson 10.2 facts (brief 01, A2 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the page's constants, read
// from unit10/lesson-10-2.html itself (window.LIVE: the item bank, the anticipation guide, the glossary and vocabulary, the worked
// examples and the missions; the unit data U2.U10's SPEC, NORMALS and PIER in its script); every number the deck prints, recomputed here
// independently of sims-102 (decimal rounding on printed digits, half away from zero); the per-stage meta() facts of plan section 4
// (STAGES); the captions of section 4 (CAPTIONS); the deck's presses between stages (MOVES); the color code; the panel margin; WCAG
// contrast. Copied in part from parts/lessons/10-1/facts.js (plain, roundDp, sigRound, sigOf, agrees, sep, fx, contrast, the panel
// margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the page ---------- */
const PAGE=path.join(__dirname,'../../../../../unit10/lesson-10-2.html');
const SRC=fs.readFileSync(PAGE,'utf8');
const grab=(re,what)=>{const m=re.exec(SRC);if(!m)throw new Error('page: '+what);return m};
const LIVE=JSON.parse(grab(/window\.LIVE=(\{.*\});?\s*$/m,'window.LIVE')[1]);
/* U2.U10.SPEC: each substance's c, J/(g·°C) (OpenStax Table 5.1) */
const PAGE_SPEC={};['water','ethanol','air','aluminum','iron','copper','gold','lead'].forEach(k=>{PAGE_SPEC[k]=+grab(new RegExp('\\b'+k+':\\{c:([\\d.]+),name:'),'SPEC.'+k)[1]});
/* U2.U10.NORMALS: name, max, min, range, note (NOAA 1991–2020) */
const PAGE_NORMALS=[...SRC.matchAll(/\{k:'(\w+)',name:'([^']+)',st:'\w+',max:([\d.]+),min:([\d.]+),range:([\d.]+),jul:\[[\d.,]+\],elev:[\d.]+,note:'([^']+)'\}/g)]
  .map(m=>({k:m[1],name:m[2],hi:+m[3],lo:+m[4],range:+m[5],set:m[6]}));
/* U2.U10.PIER: the days, the water's and the air's daily lowest and highest hourly readings, °C (NOAA station 8771450) */
const pierM=grab(/const PIER=\{days:(\[[^\]]+\]),\s*water:(\[\[.*?\]\]),\s*air:(\[\[.*?\]\]),src/s,'PIER');
const PAGE_PIER={days:JSON.parse(pierM[1].replace(/'/g,'"')),water:JSON.parse(pierM[2]),air:JSON.parse(pierM[3])};
/* the lesson sheet's values ("Data the deck may use"): the page must still print them */
const SHEET={spec:{water:4.184,ethanol:2.376,air:1.007,aluminum:0.897,iron:0.449,copper:0.385,gold:0.129},
  normals:[['galv','Galveston',78.8,65.8,13.0,'on the Gulf'],['hou','Houston',80.4,60.5,19.9,'inland'],['elp','El Paso',78.6,53.8,24.8,'dry, high desert'],['ama','Amarillo',72.5,44.9,27.6,'high plains']],
  pier:{days:['Aug 5','Aug 6','Aug 7','Aug 8','Aug 9','Aug 10','Aug 11'],water:[[31.3,32.3],[31.5,32.8],[32.0,32.8],[32.3,33.3],[32.2,33.4],[31.4,33.2],[31.6,33.5]],
    air:[[27.9,33.9],[28.2,33.4],[28.3,33.3],[29.0,33.7],[28.8,32.5],[28.7,31.8],[29.4,32.5]]}};
{const bad=[];Object.entries(SHEET.spec).forEach(([k,v])=>{if(PAGE_SPEC[k]!==v)bad.push('SPEC.'+k)});
  if(PAGE_NORMALS.length!==4)bad.push('NORMALS length '+PAGE_NORMALS.length);
  SHEET.normals.forEach(([k,n,hi,lo,r,set],i)=>{const p=PAGE_NORMALS[i]||{};if(p.k!==k||p.name!==n||p.hi!==hi||p.lo!==lo||p.range!==r||p.set!==set)bad.push('NORMALS.'+k)});
  if(JSON.stringify(PAGE_PIER)!==JSON.stringify(SHEET.pier))bad.push('PIER');if(bad.length)throw new Error('page data differ from the lesson sheet: '+bad.join(', '))}

/* ---------- decimal arithmetic on printed digits (10.1's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const neg=v<0,s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;o=o.replace(/^0+(?=\d)/,'');return neg&&/[1-9]/.test(o)?'-'+o:o}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(Math.abs(+r)))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s).replace(/^-/,'');return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
/* a printed value v agrees with a computed x when x rounded to v's decimal places (a value with a point) or significant figures is v */
const agrees=(x,v)=>{v=String(v).replace(/,/g,'');return v.includes('.')?roundDp(x,v.split('.')[1].length)===v:sigRound(x,sigOf(v))===v};
const sep=s=>{const [a,b]=String(s).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b!=null?'.'+b:'')};
const NB='\u00a0',MINUS='\u2212';
const fx=(v,dp)=>sep(roundDp(v,dp)).replace(/^-/,MINUS);
const sgn=(v,dp)=>(v>0?'+':'')+fx(v,dp);
/* three significant figures, as the page's same-heat readouts (U2.thermo.fmt(v, 3)) */
const sig3=v=>fx(v,Math.max(0,2-Math.floor(Math.log10(Math.abs(v)))));

/* ---------- the lesson's arithmetic, recomputed (q = m c ΔT and its three rearrangements) ---------- */
const C=SHEET.spec,q=(m,c,d)=>m*c*d,cOf=(Q,m,d)=>Q/(m*d),dTof=(Q,m,c)=>Q/(m*c),mOf=(Q,c,d)=>Q/(c*d);
const SH=['water','ethanol','aluminum','iron','copper','gold'].map(k=>({k,c:C[k],dT:dTof(1000,100.0,C[k])}));SH.forEach(s=>s.txt='+'+sig3(s.dT)+NB+'°C');
const BENCH={warm:q(200,C.water,20),mass:q(400,C.water,20),al:q(200,C.aluminum,20),rev:q(200,C.water,-20)};
const R4={q:q(50.0,C.water,10.0),final:q(50.0,C.water,30.0),div:50.0*10.0/C.water};
const WE={we1:q(800,C.water,85-21),we2:q(250.0,C.water,45.0-85.0),we3:q(502,C.iron,250.0-25.0),we4:cOf(6640,348,43.6-22.4),we4dT:43.6-22.4,we5:cOf(1430,217,39.1-24.5),we5dT:39.1-24.5,we5mT:217*(39.1-24.5),
  we6:cOf(1200,125,45.0-20.0),we7:['water','aluminum','copper'].map(k=>dTof(1000,100.0,C[k])),we7mc:['water','aluminum','copper'].map(k=>100.0*C[k]),we8:dTof(250.0,50.0,C.gold),we8mc:50.0*C.gold,we9:mOf(10000,C.water,5.0)};
const R6=cOf(897,100.0,10.0),R8={m:mOf(770,C.copper,10.0),mul:770*C.copper*10.0,water:mOf(770,C.water,10.0)},R12={dT:dTof(359,20.0,C.aluminum),water:dTof(359,20.0,C.water)};R12.final=25.0+R12.dT;
const HALF=(C.copper+C.iron)/2;
const RANGES=SHEET.normals.map(([k,n,hi,lo,r])=>({k,name:n,hi,lo,range:hi-lo,given:r}));
const PIER=SHEET.pier.days.map((d,i)=>({d,wr:SHEET.pier.water[i][1]-SHEET.pier.water[i][0],ar:SHEET.pier.air[i][1]-SHEET.pier.air[i][0]}));
const PIER_W=[Math.min(...PIER.map(p=>p.wr)),Math.max(...PIER.map(p=>p.wr))],PIER_A=[Math.min(...PIER.map(p=>p.ar)),Math.max(...PIER.map(p=>p.ar))];
const METALS=[['gold',C.gold],['copper',C.copper],['iron',C.iron],['aluminum',C.aluminum]];
const closest=c=>METALS.slice().sort((a,b)=>Math.abs(a[1]-c)-Math.abs(b[1]-c))[0][0];
/* [name, computed, as printed] (the lesson sheet's printed values and the numbers the deck draws or prints) */
const ARITH=[...SH.map(s=>['same heat: '+s.k+' ΔT (°C)',s.dT,sig3(s.dT).replace(MINUS,'-')]),
  ['the bench: 200 g water, +20 °C (J)',BENCH.warm,'16736'],['the bench: 400 g water (J)',BENCH.mass,'33472'],['the bench: 200 g aluminum (J)',BENCH.al,'3588'],['the bench reversed (J)',BENCH.rev,'-16736'],
  ['u102-r5: aluminum ÷ water',C.aluminum/C.water,'0.21'],['u102-r3: ΔT (°C)',30-90,'-60'],['u102-r4: q (J)',R4.q,'2092'],['u102-r4: 2.09 kJ',R4.q/1000,'2.09'],['u102-r4 wrong: final as ΔT (J)',R4.final,'6276'],['u102-r4 wrong: divides (J)',R4.div,'119.5'],
  ['we1: ΔT (°C)',85-21,'64'],['we1: q (J)',WE.we1,'214221'],['we1: kJ',WE.we1/1000,'214'],['we1: 2 sig figs',WE.we1,'210000'],['we2: ΔT (°C)',45.0-85.0,'-40.0'],['we2: q (J)',WE.we2,'-41840'],['we2: kJ',WE.we2/1000,'-41.8'],
  ['we3: ΔT (°C)',250.0-25.0,'225.0'],['we3: q (J)',WE.we3,'50715'],['we3: kJ',WE.we3/1000,'50.7'],['we4: ΔT (°C)',WE.we4dT,'21.2'],['we4: c',WE.we4,'0.900'],['u102-r6: c',R6,'0.897'],
  ['we5: ΔT (°C)',WE.we5dT,'14.6'],['we5: m × ΔT',WE.we5mT,'3168.2'],['we5: c',WE.we5,'0.451'],['we6: c',WE.we6,'0.384'],
  ['we7: water ΔT',WE.we7[0],'2.39'],['we7: aluminum ΔT',WE.we7[1],'11.1'],['we7: copper ΔT',WE.we7[2],'26.0'],['we7: 100.0 × 4.184',WE.we7mc[0],'418.4'],['we7: 100.0 × 0.897',WE.we7mc[1],'89.7'],['we7: 100.0 × 0.385',WE.we7mc[2],'38.5'],
  ['we8: 50.0 × 0.129',WE.we8mc,'6.45'],['we8: ΔT (°C)',WE.we8,'38.8'],['we9: m (g)',WE.we9,'478'],
  ['u102-r8: m (g)',R8.m,'200'],['u102-r8 wrong: multiplies (g)',R8.mul,'2965'],['u102-r8 wrong: water\'s c (g)',R8.water,'18.4'],['u102-r12: ΔT (°C)',R12.dT,'20.0'],['u102-r12: final (°C)',R12.final,'45.0'],['u102-r12 wrong: water\'s c (°C)',25.0+R12.water,'29.3'],
  ...RANGES.map(r=>[r.name+': daily range (°F)',r.range,r.given.toFixed(1)]),['El Paso ÷ Galveston',RANGES[2].range/RANGES[0].range,'1.91'],['El Paso\'s low below Galveston\'s (°F)',RANGES[0].lo-RANGES[2].lo,'12.0'],
  ...PIER.map(p=>[p.d+': water range (°C)',p.wr,p.wr.toFixed(1)]),...PIER.map(p=>[p.d+': air range (°C)',p.ar,p.ar.toFixed(1)]),
  ['Pier 21: water, least',PIER_W[0],'0.8'],['Pier 21: water, most',PIER_W[1],'1.9'],['Pier 21: air, least',PIER_A[0],'3.1'],['Pier 21: air, most',PIER_A[1],'6.0'],
  ['water ÷ air',C.water/C.air,'4.15'],['water ÷ iron',C.water/C.iron,'9.32'],['copper ÷ water',C.copper/C.water,'0.092'],
  ['checkpoint 2 (fu-2): c',cOf(64600,1200,60.0),'0.897'],['checkpoint 1 (fu-4): ΔT (°C)',35.0-60.0,'-25.0'],['fu-4: q (kJ)',q(mOf(-125000,C.water,-25.0),C.water,-25.0)/1000,'-125'],
  ['halfway between copper and iron',HALF,'0.417']];

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,t)=>Math.abs(a-b)<=t;
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (10.1's PANEL101): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border */
const PANEL102=`window.__panel102=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* plan section 10 item 6's count: every token with a letter or a digit is a word (numbers and symbols counted) */
const words=t=>String(t).replace(/[·=+×÷→]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
const NO_MARKS=/…|\.\.\./;

/* ---------- the animations and their stages (plan section 4; brief A1) ---------- */
const ORDER={pans:['still','heat','later'],cities:['highs','ranges','four','pier'],sameheat:['still','rise','rank','three/still','three'],benches:['still','hands'],
  bench:['still','warm','mass','al','soup/still','soup','r4','r4/ans','ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],cline:['table','we4/still','we4','r6','r6/ans','r7','r7/ans','half'],
  solve:['ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],sun:['day/still','day','night','factors']};
/* the captions drawn on the canvas, as plan section 4 prints them (stage → caption; null: none; " | " joins two) */
const BNCAP='A cool morning, in the shade';
const CAPTIONS={pans:{still:null,heat:null,later:null},cities:{highs:null,ranges:null,four:null,pier:'NOAA station 8771450'},
  sameheat:{still:null,rise:null,rank:'smaller c, larger rise','three/still':null,three:null},benches:{still:BNCAP,hands:BNCAP+' | metal carries heat from your hand faster | not to scale'},
  bench:Object.fromEntries(ORDER.bench.map(s=>[s,null])),cline:Object.fromEntries(ORDER.cline.map(s=>[s,null])),solve:Object.fromEntries(ORDER.solve.map(s=>[s,null])),
  sun:{'day/still':null,day:null,night:'not to scale',factors:'not to scale'}};
/* the presses between stages (the deck's frame orders, plan section 5): [animation, from, to, ms]; covered: pressed while a card or a
   check covers the picture (the picture returns at the new stage) */
const MOVES=[['pans','still','heat',700],['pans','heat','later',700],['cities','highs','ranges',700],['cities','ranges','four',700],['cities','four','pier',900],
  ['sameheat','still','rise',900],['sameheat','rise','rank',700],['sameheat','three/still','three',900],['benches','still','hands',700],
  ['bench','still','warm',700],['bench','warm','mass',700],['bench','mass','al',700],['bench','soup/still','soup',700],['bench','soup','r4',700],['bench','r4','r4/ans',700],
  ['bench','ido','ido/ans',700],['bench','ido/ans','wedo',700],['bench','wedo','wedo/ans',700],['bench','wedo/ans','youdo',700],['bench','youdo','youdo/ans',700],
  ['cline','table','we4/still',700],['cline','we4/still','we4',700],['cline','we4','r6',700],['cline','r6','r6/ans',700],['cline','r7','r7/ans',700],['cline','r7/ans','half',700],
  ['solve','ido','ido/ans',700],['solve','ido/ans','wedo',700],['solve','wedo','wedo/ans',700],['solve','wedo/ans','youdo',700],['solve','youdo','youdo/ans',700],
  ['sun','day/still','day',700],['sun','day','night',700],['sun','night','factors',700]];
const COVERED=[['sameheat','still','rise'],['benches','still','hands'],['bench','still','warm'],['bench','mass','al'],['bench','soup/still','soup'],['bench','soup','r4'],['bench','r4','r4/ans'],
  ['cline','table','we4/still'],['cline','we4/still','we4'],['cline','we4','r6'],['cline','r6','r6/ans'],['cline','r7','r7/ans'],['sun','night','factors']];
/* the heat arrows' direction, by stage: 1 into the sample (q positive), -1 out of it (q negative), 0 none drawn (q unknown or no heat) */
const DIR={pans:{still:0,heat:1,later:1},sameheat:{still:1,rise:0,rank:0,'three/still':1,three:0},benches:{still:0,hands:1},
  bench:{still:0,warm:1,mass:1,al:1,'soup/still':0,soup:-1,r4:0,'r4/ans':1,ido:0,'ido/ans':1,wedo:0,'wedo/ans':-1,youdo:0,'youdo/ans':1},
  cline:{table:0,'we4/still':1,we4:1,r6:1,'r6/ans':1,r7:0,'r7/ans':0,half:0},solve:Object.fromEntries(ORDER.solve.map(s=>[s,1])),sun:{'day/still':0,day:0,night:-1,factors:-1}};
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const items=(c,k,r)=>(c.items||[]).filter(x=>x.k===k&&(!r||x.role===r));
const chipsOf=(c,r)=>items(c,'chip',r).map(x=>x.text);
const texts=c=>c.texts||[];
const capOK=(sim,st,m,c)=>m.caption===CAPTIONS[sim][st]&&(c.caption==null?null:c.caption)===CAPTIONS[sim][st];
const N=s=>String(s).replace(/\u00a0/g,' ');
/* pans: no number; equal arrows; the word chips; the iron's column higher at later */
for(const st of ORDER.pans)add('pans',st,m=>{const c=m.cur||{},T=texts(c),A=items(c,'arrow','heat'),th=items(c,'thermo');
  return [`pans ${st}: no number drawn (${T.length} texts: ${T.map(N).join(' | ')}), ${A.length} --heat arrows (${A.map(a=>a.w).join(', ')} px), the word chips ${chipsOf(c,'temp').join(', ')||'none'}, thermometers ${th.map(t=>t.frac).join(', ')}`,
    !m.live&&T.every(t=>!/\d/.test(N(t).replace(/^100 g /,'')))&&A.length===(st==='still'?0:2)&&(A.length<2||A[0].w===A[1].w)&&eq(chipsOf(c,'temp'),st==='later'?['warming slowly','hot first']:[])&&
    eq(chipsOf(c,'ink').map(N),['100 g water','100 g iron nails'])&&th.length===2&&(st!=='later'||th[1].frac>th[0].frac)&&(st==='later'||th[0].frac===th[1].frac)&&
    (st==='still'||T.includes('the same heat'))&&items(c,'pile').length===1&&items(c,'pile')[0].nails>=9&&capOK('pans',st,m,c),{T,A}]});
/* cities: each bar from its low to its high on the axis (±1 px), the ranges as section 4 lists them, Pier 21's water and air */
for(const st of ORDER.cities)add('cities',st,m=>{const c=m.cur||{},bars=c.bars||[],pb=c.pbars||[],ch=chipsOf(c,'temp').map(N),pier=st==='pier';
  const want=st==='highs'||st==='ranges'?['galv','elp']:['galv','hou','elp','ama'],R=RANGES.filter(r=>want.includes(r.k));
  const barOK=bars.every(b=>near(b.y0,b.Yhi,1)&&near(b.y1,b.Ylo,1))&&pb.every(b=>near(b.y0,b.Yhi,1)&&near(b.y1,b.Ylo,1));
  const rangeTxt=R.map(r=>fx(r.range,1)+' °F');
  return [`cities ${st}: ${pier?pb.length+' Pier 21 bars (water and air), the summaries '+ch.filter(t=>/a day/.test(t)).join(' | '):bars.length+' bars '+bars.map(b=>b.k+' '+b.lo+' to '+b.hi).join(', ')}; every bar on its axis (±1 px) ${barOK}; chips ${ch.join(', ')}; the caption "${c.caption}"`,
    !m.live&&barOK&&(pier?pb.length===14&&pb.filter(b=>b.kind==='water').length===7&&pb.every((b,i)=>{const P=SHEET.pier[b.kind][PIER.findIndex(p=>p.d===b.d)];return b.lo===P[0]&&b.hi===P[1]})&&
      ch.includes('water: 0.8 to 1.9 °C a day')&&ch.includes('air: 3.1 to 6.0 °C a day')&&!bars.length&&eq(m.pier.wr,PIER_W)&&eq(m.pier.ar,PIER_A):
      (st==='highs'?!bars.length&&eq(ch,R.map(r=>fx(r.hi,1)+' °F')):bars.length===R.length&&R.every(r=>bars.some(b=>b.k===r.k&&b.lo===r.lo&&b.hi===r.hi))&&rangeTxt.every(t=>ch.includes(t))&&
        R.every(r=>near(r.range,r.given,1e-9)&&ch.includes(fx(r.lo,1)+' °F')&&ch.includes(fx(r.hi,1)+' °F')))&&eq(m.cities.map(x=>x.k),want))&&
    (pier||texts(c).includes('°F, NOAA 1991–2020 normals'))&&capOK('cities',st,m,c),{bars,pb,ch}]});
/* sameheat: the six (or three) ΔT values and the columns to one scale (±1 px), the tiles one size, the c chips */
for(const st of ORDER.sameheat)add('sameheat',st,m=>{const c=m.cur||{},six=!st.startsWith('three'),list=six?SH:SH.filter(s=>['water','aluminum','copper'].includes(s.k));
  const cols=c.cols||[],tiles=items(c,'object').filter(o=>/ tile$/.test(o.name)),sz=[...new Set(tiles.map(t=>Math.round(t.box[2]-t.box[0])+'x'+Math.round(t.box[3]-t.box[1])))],A=items(c,'arrow','heat');
  const col=st==='rise'||st==='rank'||st==='three',cc=st==='rank'||st==='three';
  const prop=cols.every(x=>near(x.h,x.dT*c.scale,1));
  return [`sameheat ${st}: ${list.length} tiles (${sz.join(', ')}), ${A.length} equal --heat arrows, ${cols.length} columns in proportion (±1 px) ${prop}: ${cols.map(x=>x.k+' '+(x.h||0).toFixed(1)+' px').join(', ')}; chips ${chipsOf(c,'temp').map(N).join(', ')}; c ${chipsOf(c,'ink').join(', ')}; the caption "${c.caption}"`,
    !m.live&&tiles.length===list.length&&sz.length===1&&A.length===(col?0:list.length)&&(A.length<2||A.every(a=>a.w===A[0].w))&&cols.length===(col?list.length:0)&&prop&&
    (!col||eq(chipsOf(c,'temp').map(N).filter(t=>t.startsWith('+')),list.map(s=>N(s.txt))))&&eq(chipsOf(c,'ink'),cc?list.map(s=>fx(s.c,3)):[])&&eq(m.dT||[],col?list.map(s=>s.dT):[])&&
    (col||chipsOf(c,'temp').map(N).includes('all start at 20.0 °C'))&&texts(c).map(N).includes('1,000 J into each')&&(!cc||texts(c).includes('specific heat, J/(g·°C)'))&&capOK('sameheat',st,m,c),{cols,tiles:sz}]});
/* benches: no temperature chip at still; the chips and the metal's wider arrow at hands */
for(const st of ORDER.benches)add('benches',st,m=>{const c=m.cur||{},A=items(c,'arrow','heat'),h=st==='hands',mt=A.find(a=>/metal/.test(a.name)),wd=A.find(a=>/wooden/.test(a.name));
  return [`benches ${st}: temperature chips ${chipsOf(c,'temp').join(', ')||'none'}; ${A.map(a=>a.name+' '+a.w+' px').join(', ')||'no arrows'}; labels ${texts(c).filter(t=>t==='fast'||t==='slow').join(', ')}; the caption "${c.caption}"`,
    !m.live&&eq(chipsOf(c,'temp'),h?['air temperature','air temperature']:[])&&A.length===(h?2:0)&&(!h||mt&&wd&&mt.w>wd.w)&&(h===texts(c).includes('fast'))&&(h===texts(c).includes('slow'))&&
    !texts(c).some(t=>/\d/.test(t))&&capOK('benches',st,m,c),{A}]});
/* bench and solve: the chips as built; the "?" chips dashed until the answer; the arrows' direction against the sign of q; no arrow and no
   ΔT chip where q is the unknown; slide 8's widths 16,736 : 33,472 : 3,588 (±2%, recorded by the bench) */
const BEN={still:['200 g water','c = 4.184 J/(g·°C)','20 °C → ?'],warm:['200 g water','c = 4.184 J/(g·°C)','20 °C → 40 °C','ΔT = +20 °C','q = +16,736 J'],
  mass:['400 g water','c = 4.184 J/(g·°C)','20 °C → 40 °C','ΔT = +20 °C','q = +33,472 J'],al:['200 g aluminum','c = 0.897 J/(g·°C)','20 °C → 40 °C','ΔT = +20 °C','q = +3,588 J','about a fifth'],
  'soup/still':['90 °C → 30 °C'],soup:['90 °C → 30 °C','ΔT = 30 − 90 = −60 °C','q is negative: heat released'],
  r4:['50.0 g water','c = 4.184 J/(g·°C)','20.0 °C → 30.0 °C','q = ?'],'r4/ans':['50.0 g water','c = 4.184 J/(g·°C)','20.0 °C → 30.0 °C','ΔT = +10.0 °C','q = +2,092 J'],
  ido:['800 g water','c = 4.184 J/(g·°C)','21 °C → 85 °C','q = ?'],'ido/ans':['800 g water','c = 4.184 J/(g·°C)','21 °C → 85 °C','ΔT = +64 °C','q = +214,221 J'],
  wedo:['250.0 g coffee (mostly water)','c = 4.184 J/(g·°C)','85.0 °C → 45.0 °C','q = ?'],'wedo/ans':['250.0 g coffee (mostly water)','c = 4.184 J/(g·°C)','85.0 °C → 45.0 °C','ΔT = −40.0 °C','q = −41.8 kJ'],
  youdo:['502 g iron skillet','c = 0.449 J/(g·°C)','25.0 °C → 250.0 °C','q = ?'],'youdo/ans':['502 g iron skillet','c = 0.449 J/(g·°C)','25.0 °C → 250.0 °C','ΔT = +225.0 °C','q = +50.7 kJ']};
const SOL={ido:['217 g metal','c = ?','24.5 °C → 39.1 °C','1.43 kJ in'],'ido/ans':['217 g metal','c = 0.451 J/(g·°C)','24.5 °C → 39.1 °C','ΔT = +14.6 °C','1.43 kJ in','closest: iron, 0.449'],
  wedo:['50.0 g gold bar','c = 0.129 J/(g·°C)','ΔT = ?','250.0 J in'],'wedo/ans':['50.0 g gold bar','c = 0.129 J/(g·°C)','ΔT = +38.8 °C','250.0 J in'],
  youdo:['m = ?','c = 4.184 J/(g·°C)','ΔT = +5.0 °C','10.0 kJ in'],'youdo/ans':['m = 478 g','c = 4.184 J/(g·°C)','ΔT = +5.0 °C','10.0 kJ in']};
/* an arrow points into its sample when its tip lies nearer the sample's box than its tail */
const dist=(p,b)=>Math.hypot(Math.max(b[0]-p[0],0,p[0]-b[2]),Math.max(b[1]-p[1],0,p[1]-b[3]));
const dirOf=(a,box)=>dist(a.tip,box)<dist(a.tail,box)?1:-1;
for(const sim of ['bench','solve'])for(const st of ORDER[sim])add(sim,st,m=>{const c=m.cur||{},want=(sim==='bench'?BEN:SOL)[st],A=(c.arrows||[]),box=c.sample?[c.sample.x0,c.sample.y0,c.sample.x1,c.sample.y1]:null;
  const ch=(c.chips||[]).map(N),dash=(c.dashed||[]).map(N),q=want.find(t=>/\?/.test(t)),dirs=A.map(a=>dirOf(a,box)),D=DIR[sim][st];
  const unknownQ=sim==='bench'&&['r4','ido','wedo','youdo','still'].includes(st);
  return [`${sim} ${st}: chips ${ch.join(' | ')}; dashed ${dash.join(', ')||'none'}; ${A.length} --heat arrows ${A.map(a=>a.w+' px').join(', ')}, direction ${dirs.join(', ')||'none'} (${D>0?'into':D<0?'out of':'no arrow'} the sample); q ${m.q==null?'unknown':fx(m.q,1)} J`,
    !m.live&&eq(ch,want)&&eq(dash,q?[q]:[])&&A.length===(D===0?0:D>0?1:3)&&dirs.every(d=>d===D)&&A.every(a=>a.role==='heat')&&
    (!unknownQ||!A.length&&!ch.some(t=>t.startsWith('ΔT')))&&(D===0||m.q==null||Math.sign(m.q)===D)&&capOK(sim,st,m,c),{ch,dash,A:A.map(a=>({w:a.w,tip:a.tip,tail:a.tail}))}]});
/* cline: each mark and the pin at its c on the line (±1 px); copper's and iron's labels on opposite sides of their marks; the pin absent
   on table, we4/still, r6 and r7 */
const CLP={table:null,'we4/still':null,we4:WE.we4,r6:null,'r6/ans':R6,r7:null,'r7/ans':0.44,half:HALF};
const CLT={we4:'closest: aluminum, 0.897','r6/ans':'c = 0.897','r7/ans':'probably iron',half:'halfway: no strong match'};
for(const st of ORDER.cline)add('cline',st,m=>{const c=m.cur||{},X=v=>c.X0+(v-0.1)/0.9*(c.X1-c.X0),mk=c.marks||[],pin=c.pin,labs=items(c,'label').filter(l=>l.name==='metal label');
  const cu=labs.find(l=>/^copper/.test(l.text)),fe=labs.find(l=>/^iron/.test(l.text)),cx=b=>(b[0]+b[2])/2,mc=k=>(mk.find(x=>x.k===k)||{}).x;
  const marksOK=mk.length===4&&METALS.every(([k,v])=>near(mc(k),X(v),1))&&METALS.every(([k,v])=>(mk.find(x=>x.k===k)||{}).c===v);
  const sides=cu&&fe&&cx(cu.box)<mc('copper')&&cx(fe.box)>mc('iron');
  return [`cline ${st}: the line ${c.X1-c.X0} px from 0.1 to 1.0; marks ${mk.map(x=>x.k+' '+x.c+' at '+x.x).join(', ')} (±1 px ${marksOK}); copper's label left of its mark, iron's right of its mark ${sides}; ${pin?'the pin at '+pin.v.toFixed(3)+' ('+pin.x+' px)':'no pin'}; chips ${chipsOf(c).map(N).join(' | ')}`,
    !m.live&&c.X1-c.X0>=950&&marksOK&&sides&&(CLP[st]==null?!pin:pin&&near(pin.x,X(CLP[st]),1)&&near(pin.v,CLP[st],1e-9))&&(!CLT[st]||chipsOf(c).map(N).includes(CLT[st]))&&
    (st!=='we4'||closest(WE.we4)==='aluminum'&&chipsOf(c).map(N).includes('c = 0.900 J/(g·°C)'))&&(st!=='r7/ans'||closest(0.44)==='iron')&&(st!=='r6/ans'||closest(R6)==='aluminum')&&
    (!['r7','r7/ans'].includes(st)||chipsOf(c).map(N).includes('measured: c = 0.44'))&&(!['we4/still','we4','r6','r6/ans'].includes(st)||items(c,'arrow','heat').length===1)&&capOK('cline',st,m,c),{mk,pin,labs:labs.map(l=>l.text)}]});
/* sun: no chip at day/still; no --heat arrow at day/still or day; the rays --ink; the night arrows equal, the ground's wider at factors;
   the sea breeze "(by day)" */
for(const st of ORDER.sun)add('sun',st,m=>{const c=m.cur||{},A=(c.arrows||[]).filter(a=>a.role==='heat'),rays=items(c,'line').filter(l=>/^ray/.test(l.name)),g=A.find(a=>/Gulf/.test(a.name)),d=A.find(a=>/ground/.test(a.name));
  const night=st==='night'||st==='factors',T=texts(c);
  return [`sun ${st}: chips ${chipsOf(c).join(', ')||'none'}; ${rays.length} rays (--${[...new Set(rays.map(r=>r.role))].join(', ')}); --heat arrows ${A.map(a=>a.name+' '+a.w+' px').join(', ')||'none'}; ${T.includes('sea breeze (by day)')?'the sea breeze "(by day)"':'no sea breeze'}; the caption "${c.caption}"`,
    !m.live&&(st==='day/still'?!chipsOf(c).length:true)&&(night?A.length===2:!A.length)&&rays.every(r=>r.role==='ink')&&(st==='day/still'?rays.length===6:st==='day'?rays.length===9:!rays.length)&&
    (st!=='night'||g.w===d.w)&&(st!=='factors'||d.w>g.w)&&eq(chipsOf(c),st==='day'?['warms far less','warms far more']:night?['cools slowly','cools quickly']:[])&&
    (st==='factors')===T.includes('sea breeze (by day)')&&(st!=='factors'||['dry, clear air','humid air, clouds','over 1,000 m high'].every(t=>T.includes(t)))&&
    (st!=='day'||['waves mix it deep','a deep layer warms','only the top few inches'].every(t=>T.includes(t)))&&!T.some(t=>/\d/.test(t.replace('1,000 m','')))&&capOK('sun',st,m,c),{A,rays:rays.length}]});
if(STAGES.length!==46)throw new Error('facts: '+STAGES.length+' stages');

module.exports={PAGE,SRC,LIVE,PAGE_SPEC,PAGE_NORMALS,PAGE_PIER,SHEET,plain,roundDp,sigRound,sigOf,agrees,sep,fx,sgn,sig3,NB,MINUS,C,SH,BENCH,R4,WE,R6,R8,R12,HALF,RANGES,PIER,PIER_W,PIER_A,METALS,closest,
  ARITH,eq,near,contrast,PANEL102,words,NO_MARKS,ORDER,CAPTIONS,MOVES,COVERED,DIR,STAGES,BEN,SOL,CLP,CLT,dirOf};
