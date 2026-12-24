// Lesson 7.4 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's constants,
// read from unit7/reading-7-4.html itself (U2.bathSim's BATHS, V0, P0, T0, NV, NP; U2.tireSim's NIGHT, FILL, PLACARD, PATM, WARN);
// every value the lesson sheet prints, recomputed here independently of sims-74 (decimal rounding on printed digits, half away from
// zero); the per-stage meta() facts of plan section 4 (STAGES); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-1/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's constants ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-4.html'),'utf8');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const lit=s=>new Function('return ('+s+')')();
const BATHS=lit(grab(/const BATHS=(\[\{n:[^;]*\]);/,READ,'BATHS')[1]);
const [,V0s,P0s,T0s,NVs,NPs]=grab(/const V0=([\d.]+),P0=([\d.]+),T0=([\d.]+),NV=(\[[^\]]*\]),NP=(\[[^\]]*\]);/,READ,'V0 to NP');
const V0=+V0s,P0=+P0s,T0=+T0s,NV=lit(NVs),NP=lit(NPs);
const NIGHT=lit(grab(/const NIGHT=(\[\{n:'4 PM'[^;]*\]);/,READ,'NIGHT')[1]);
const [,FILLs,PLs,PATMs,FRs,MINs]=grab(/const FILL=(\[[^\]]*\]),PLACARD=(\d+),PATM=([\d.]+),WARN=Math\.max\(PLACARD\*([\d.]+),(\d+)\);/,READ,'FILL to WARN');
const FILL=lit(FILLs),PLACARD=+PLs,PATM=+PATMs,WARN=Math.max(PLACARD*+FRs,+MINs);
if(BATHS.map(b=>b.n+' '+b.t).join(',')!=='Ice water 0,Room 22,Warm 50,Hot 80'||V0!==300||P0!==101.3||T0!==22||NIGHT.length!==5||PLACARD!==35||PATM!==14.7||WARN!==26.25)
  throw new Error('reading: data '+JSON.stringify({BATHS,V0,P0,T0,NIGHT,PLACARD,PATM,WARN}));
/* the lesson sheet's givens (workshop/lessons/7-4.md, "Data the deck may use") */
const TK=273.15,FLASK=250,MN2=28.01,DN2=.364,R=8.314462618,FACTOR=2.5,PX_NM=66,HNM=6.2,WNM=12,N_MOL=10;
const WE10={P1:100.0,V1:4.00,T1:27,P2:80.0,T2:-3};

/* ---------- decimal arithmetic on printed digits (7.1's facts, copied) ---------- */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
function roundDp(v,dp){const neg=v<0,s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;o=o.replace(/^0+(?=\d)/,'');return neg&&/[1-9]/.test(o)?'-'+o:o}
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(Math.abs(+r)))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
const sigOf=s=>{s=String(s).replace(/^-/,'');return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
/* a printed value v agrees with a computed x when x rounded to v's decimal places (a value with a point) or significant figures is v */
const agrees=(x,v)=>{v=String(v);return v.includes('.')?roundDp(x,v.split('.')[1].length)===v:sigRound(x,sigOf(v))===v};

/* ---------- the lesson's arithmetic, recomputed ---------- */
const K=c=>c+TK,KF=f=>(f-32)*5/9+TK,FofK=k=>(k-TK)*9/5+32;
/* the bath model's readings (the reading's DATA, rounded here on decimal digits) */
const DATA={V:BATHS.map((b,i)=>({t:b.t,v:+roundDp(V0*K(b.t)/K(T0)+NV[i],1)})),P:BATHS.map((b,i)=>({t:b.t,v:+roundDp(P0*K(b.t)/K(T0)+NP[i],1)}))};
/* least squares by the normal equations (sums), not the reading's centred form */
function fit(pts){const n=pts.length,sx=pts.reduce((a,p)=>a+p[0],0),sy=pts.reduce((a,p)=>a+p[1],0),sxx=pts.reduce((a,p)=>a+p[0]*p[0],0),sxy=pts.reduce((a,p)=>a+p[0]*p[1],0);
  const sl=(n*sxy-sx*sy)/(n*sxx-sx*sx),ic=(sy-sl*sx)/n;return {sl,ic,x0:-ic/sl}}
const FIT={VC:fit(DATA.V.map(d=>[d.t,d.v])),PC:fit(DATA.P.map(d=>[d.t,d.v])),PK:fit(DATA.P.map(d=>[K(d.t),d.v]))};
const PT=DATA.P.map(d=>d.v/K(d.t));
/* the tire's night: Gay-Lussac's law on absolute pressures */
const tireAt=(p0,i)=>(p0+PATM)*KF(NIGHT[i].f)/KF(NIGHT[0].f)-PATM;
const LAST=NIGHT.length-1;
const THRESH=(WARN+PATM)*KF(NIGHT[0].f)/KF(NIGHT[LAST].f)-PATM;
const COLDK=KF(NIGHT[0].f)*(WARN+PATM)/(PLACARD+PATM);
/* the heat box: the slowdown (the 400 K rms at about 300 px/s, two figures, the screen rms 320 px/s or less), the area fractions */
const vrms=(M,t)=>Math.sqrt(3*R*t/(M/1000));
const SLOW=(()=>{const v=vrms(MN2,400)*1e9*PX_NM,s=v/300,e=Math.floor(Math.log10(s)),q=Math.pow(10,e-1),r=Math.round(s/q)*q;return {s:r,text:String(Math.round(r/1e9))+' billion',screen:v/r}})();
const area=x=>N_MOL*Math.PI*Math.pow(FACTOR*DN2/2,2)/(x*HNM);
/* the worked examples (the lesson sheet's printed values) */
const we={we1:KF(70),we2:K(20)/K(10),we3:KF(30),we3c:(30-32)*5/9,we4:2.50*K(60)/K(22),we4r:K(60)/K(22),we5:300.0*K(0)/K(22),we5r:K(0)/K(22),
  we6K:K(22)*360.0/300.0,we6:K(22)*360.0/300.0-TK,we7:101.3*K(80)/K(22),we7r:K(80)/K(22),we8:101.3*K(0)/K(22),we9:101.3*K(100)/K(20),
  we10:WE10.V1*(WE10.P1/WE10.P2)*(K(WE10.T2)/K(WE10.T1)),we10p:WE10.P1/WE10.P2,we10t:K(WE10.T2)/K(WE10.T1),
  we11:1.50*(101.1/78.94)*(K(10)/K(25)),we11p:101.1/78.94,we11t:K(10)/K(25),we12:101.3*(50.0/25.0)*(K(37)/K(20)),
  we13abs:PLACARD+PATM,we13T1:KF(75),we13T2:KF(30),we13P2:(PLACARD+PATM)*KF(30)/KF(75),we13:(PLACARD+PATM)*KF(30)/KF(75)-PATM,
  we14P2:WARN+PATM,we14P1:(WARN+PATM)*KF(75)/KF(30),we14:THRESH,we15K:KF(70)*(WARN+PATM)/(PLACARD+PATM),we15:FofK(KF(70)*(WARN+PATM)/(PLACARD+PATM)),
  we16T2:KF(60),we16P2:(PLACARD+PATM)*KF(60)/KF(70),we16:(PLACARD+PATM)-(PLACARD+PATM)*KF(60)/KF(70),
  we17T1:KF(90),we17T2:KF(80),we17P2:(PLACARD+PATM)*KF(80)/KF(90),we17:(PLACARD+PATM)-(PLACARD+PATM)*KF(80)/KF(90),we18:PLACARD-tireAt(PLACARD,LAST)};
/* [name, computed, as printed] */
const ARITH=[['we1: 70 °F in K',we.we1,'294.26'],['we2: 293.15 K ÷ 283.15 K',we.we2,'1.035'],['we3: 30 °F in K',we.we3,'272.04'],['we3: 30 °F in °C',we.we3c,'-1.11'],
  ['we4: 2.50 L × 333.15 ÷ 295.15 (L)',we.we4,'2.82'],['we4: the kelvin factor',we.we4r,'1.13'],['we5: 300.0 mL × 273.15 ÷ 295.15 (mL)',we.we5,'277.6'],['we5: the factor',we.we5r,'0.9255'],
  ['we6: 295.15 K × 1.200 (K)',we.we6K,'354.18'],['we6: in °C',we.we6,'81.0'],['we7: 101.3 kPa × 353.15 ÷ 295.15 (kPa)',we.we7,'121.2'],['we7: the factor',we.we7r,'1.197'],
  ['we8: 101.3 kPa × 273.15 ÷ 295.15 (kPa)',we.we8,'93.75'],['we9: 101.3 kPa × 373.15 ÷ 293.15 (kPa)',we.we9,'128.9'],['we10: V₂ (L)',we.we10,'4.50'],['we10: the pressure ratio',we.we10p,'1.25'],
  ['we10: the temperature ratio',we.we10t,'0.900'],['we11: V₂ (L)',we.we11,'1.82'],['we11: 101.1 ÷ 78.94',we.we11p,'1.281'],['we11: 283.15 ÷ 298.15',we.we11t,'0.9497'],['we12: P₂ (kPa)',we.we12,'214.3'],
  ['we13: 35 + 14.7 (psi)',we.we13abs,'49.7'],['we13: 75 °F (K)',we.we13T1,'297.04'],['we13: 30 °F (K)',we.we13T2,'272.04'],['we13: P₂ absolute (psi)',we.we13P2,'45.52'],['we13: the gauge at 6 AM (psi)',we.we13,'30.8'],
  ['we14: 26.25 + 14.7 (psi)',we.we14P2,'40.95'],['we14: P₁ absolute (psi)',we.we14P1,'44.71'],['we14: the gauge at 4 PM (psi)',we.we14,'30.0'],['we14: the answer (psi)',we.we14,'30.01'],
  ['we15: T₂ (K)',we.we15K,'242.45'],['we15: T₂ (°F)',we.we15,'-23.3'],['we16: 60 °F (K)',we.we16T2,'288.71'],['we16: P₂ absolute (psi)',we.we16P2,'48.76'],['we16: the fall (psi)',we.we16,'0.94'],
  ['we17: 90 °F (K)',we.we17T1,'305.37'],['we17: 80 °F (K)',we.we17T2,'299.82'],['we17: P₂ absolute (psi)',we.we17P2,'48.80'],['we17: the fall (psi)',we.we17,'0.904'],['we18: the fall (psi)',we.we18,'4.18'],
  ['bath V, ice water (mL)',DATA.V[0].v,'278.4'],['bath V, room (mL)',DATA.V[1].v,'300.0'],['bath V, warm (mL)',DATA.V[2].v,'327.9'],['bath V, hot (mL)',DATA.V[3].v,'359.5'],
  ['bath P, ice water (kPa)',DATA.P[0].v,'94.0'],['bath P, room (kPa)',DATA.P[1].v,'101.3'],['bath P, warm (kPa)',DATA.P[2].v,'110.7'],['bath P, hot (kPa)',DATA.P[3].v,'121.4'],
  ['the V line\'s slope (mL per °C)',FIT.VC.sl,'1.013'],['the V line\'s zero (°C)',FIT.VC.x0,'-274.41'],['the V line\'s zero, one place (°C)',FIT.VC.x0,'-274.4'],['the P line\'s slope (kPa per °C)',FIT.PC.sl,'0.342'],
  ['the P line\'s zero (°C)',FIT.PC.x0,'-274.3'],['the P line\'s zero (K)',FIT.PK.x0,'-1.2'],['P/T, ice water (kPa/K)',PT[0],'0.3441'],['P/T, room',PT[1],'0.3432'],['P/T, warm',PT[2],'0.3426'],['P/T, hot',PT[3],'0.3438'],
  ['the 35 psi tire at 6 PM',tireAt(35,1),'32.68'],['at 9 PM',tireAt(35,2),'31.75'],['at midnight',tireAt(35,3),'31.28'],['at 6 AM',tireAt(35,4),'30.82'],['the 29 psi tire at 6 AM',tireAt(29,4),'25.32'],
  ['the 32 psi tire at 6 AM',tireAt(32,4),'28.07'],['the threshold fill\'s 6 AM reading (psi)',tireAt(THRESH,4),'26.25'],['the full tire\'s cold point (°F, blueprint "about -19")',FofK(COLDK),'-19'],
  ['300 K to 400 K',400/300,'1.33'],['20 °C over 10 °C in kelvins, the rise (%)',(K(20)/K(10)-1)*100,'3.5'],['the area at 6 nm (%)',area(6)*100,'17.5'],['at 9 nm (%)',area(9)*100,'11.7'],['at 12 nm (%)',area(12)*100,'8.7']];

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL74=`window.__panel74=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0',MINUS='\u2212';
const fx=(v,dp)=>roundDp(v,dp).replace(/^-/,MINUS);

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const ORDER={bottle:['still','hot','ice'],norther:['pm','front','am'],heat:['f200/still','f200','f300','f400','r300/still','r300','r400','sum/still','sum'],
  bath:['v22','v0','v50','v80','p22','p0','p50','p80'],plot:['vC','vC/fit','three','three/az','three/K','pK'],soft:['start','move'],tire:['pm35','night35','low29','thr30']};
const LIVE={bottle:[],norther:[],heat:['f200','f300','f400','r300','r400','sum'],bath:[],plot:[],soft:[],tire:[]};
/* the deck's presses between stages (plan section 5): [animation, from, to, the move's time in ms (0: a change at once)] */
const MOVES=[['bottle','still','hot',2000],['bottle','hot','ice',2000],['norther','pm','front',2500],['norther','front','am',700],
  ['bath','v22','v0',1500],['bath','v0','v50',1500],['bath','v50','v80',1500],['bath','p22','p0',1500],['bath','p0','p50',1500],['bath','p50','p80',1500],['bath','p22','p80',1500],
  ['plot','vC','vC/fit',0],['plot','three','three/az',0],['plot','three/az','three/K',0],['soft','start','move',1500],
  ['tire','pm35','night35',3000],['tire','night35','low29',3000],['tire','pm35','thr30',3000]];
const STAGES=[];
const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const liveOK=(sim,st,m)=>!!m.live===LIVE[sim].includes(st);
const noNumber=t=>!/\d/.test(t);
/* bottle: the balloon's size and pose per stage, no number */
const BOT={still:{pose:'limp',up:90,w:70},hot:{pose:'standing',up:165,w:150},ice:{pose:'dented',up:-40,w:56}};
for(const st of ORDER.bottle)add('bottle',st,m=>{const c=m.cur||{},b=c.balloon||{},B=BOT[st];
  return [`bottle ${st}: the balloon ${m.balloon.pose} (${b.w} × ${b.h} px drawn, ${B.up} px above the mouth${st==='hot'?', '+b.w+' px across':''}), the bowl ${m.bowl}${m.water?' with '+m.water:''}; labels ${m.labels.join(', ')}; no number drawn (${(c.texts||[]).length} texts)`,
    !m.live&&m.balloon.pose===B.pose&&b.pose===B.pose&&m.balloon.up===B.up&&m.balloon.w===B.w&&(st!=='hot'||Math.abs(b.w-B.w)<=2)&&(c.texts||[]).every(noNumber)&&(c.texts||[]).length>=2&&
    m.cubes===(st==='ice'?4:0)&&m.wisps===(st==='hot'?3:0)&&m.caption===null&&m.dur===(st==='still'?null:2000),m]});
/* norther: the chip's clock and temperature from NIGHT; the lamp lit only on am */
const NCHIP={pm:NIGHT[0].n+' · '+NIGHT[0].f+NB+'°F',front:NIGHT[3].n+' · '+NIGHT[3].f+NB+'°F',am:NIGHT[4].n+' · '+NIGHT[4].f+NB+'°F'};
for(const st of ORDER.norther)add('norther',st,m=>{const c=m.cur||{};return [`norther ${st}: the chip "${c.chip}" (${NCHIP[st]} from NIGHT), the lamp ${c.lit?'lit':'unlit'}, the band ${m.band}, frost ${m.frost?'yes':'no'}; the caption "${m.caption}"`,
  !m.live&&m.chip===NCHIP[st]&&c.chip===NCHIP[st]&&m.lit===(st==='am')&&c.lit===(st==='am')&&m.frost===(st==='am')&&m.caption==='A drawing of one night in a blue norther.'&&near(m.K,KF(NIGHT[st==='pm'?0:st==='front'?3:4].f),1e-12)&&
  (c.panel||[])[2]>=220&&c.tire>=120&&c.car>=360,m]});
/* heat: the box, the piston, the counts, the area, the slowdown, the caption, no pressure or hit text */
const HX={'f200/still':6,f200:6,f300:9,f400:12,'r300/still':9,r300:9,r400:9,'sum/still':12,sum:12};
const HT={'f200/still':200,f200:200,f300:300,f400:400,'r300/still':300,r300:300,r400:400,'sum/still':400,sum:400};
const heatSents=m=>['A model, slowed about '+SLOW.text+' times, in a cylinder 12'+NB+'nm long.','Particles drawn 2.5 times their real size, and closer than in air.','Colors are a code.'];
const HEAT_TEXT=/^(free piston|pinned|the air outside pushes in|free piston, pushed in by the air outside|nitrogen|walls: [234]00\u00a0K|10 molecules|volume: (50|75|100)% of full)$/;
for(const st of ORDER.heat)add('heat',st,m=>{const c=m.cur||{},g=st[0]==='f'?'free':st[0]==='r'?'rigid':'sum',x=HX[st],sents=heatSents(m);
  const texts=c.texts||[],bad=texts.filter(t=>!HEAT_TEXT.test(t));
  return [`heat ${st}: ${m.counts.N2} N₂ at ${m.factor}× (discs ${m.discPx} px, radii ${(c.radii||[]).join(', ')} px), the gas space ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px of ${m.fullNm} nm (${m.pxPerNm} px/nm), area ${(m.area*100).toFixed(1)}%, ${m.T} K, ${m.pinned?'pinned':'free'}, volume ${m.volume}%${g==='sum'&&c.labels?`; one label "${SUM_LABEL}" at x ${c.labels[0][0]} to ${c.labels[0][2]} (room's right edge ${c.R[0]+16}), ${c.sumGap} px from the legend`:''}; slowed ${m.slowText} (screen rms ${m.screenRms} px/s, at 400 K ${m.screenRmsMax} px/s); ${m.live?'live':'at rest'}; no trail; texts ${texts.length}, none a pressure or a count of hits`,
    liveOK('heat',st,m)&&m.counts.N2===N_MOL&&m.factor===FACTOR&&m.pxPerNm===PX_NM&&m.boxNm[0]===x&&m.boxNm[1]===HNM&&m.fullNm===WNM&&Math.abs(m.insidePx-409.2)<.05&&m.fullPx===792&&
    m.discPx>=60&&near(m.area,area(x),.001)&&m.T===HT[st]&&m.pinned===(g==='rigid')&&m.volume===Math.round(x/WNM*100)&&m.slowdown===SLOW.s&&m.slowText===SLOW.text&&m.screenRmsMax<=320&&
    Math.abs(m.screenRmsMax-SLOW.screen)<.11&&m.caption===sents.join(' ')&&eq(m.captionSentences,sents)&&m.trail===false&&c.trail===false&&(c.radii||[]).length===1&&!bad.length&&
    m.arrow===(g!=='rigid')&&m.pins===(g==='rigid')&&(g==='sum'||eq(m.chips,['walls: '+HT[st]+NB+'K','10 molecules','volume: '+Math.round(x/WNM*100)+'% of full']))&&
    /* slide 14 (brief 01a fix 2): one label, "free piston, pushed in by the air outside", ending at the room's right edge, 24 px or more from the legend */
    (g!=='sum'||eq(m.labels,[SUM_LABEL,'nitrogen'])&&(!c.texts||c.texts.includes(SUM_LABEL)&&!c.texts.includes('free piston')&&!c.texts.includes('the air outside pushes in')&&
      c.sumGap>=24&&c.labels&&Math.abs(c.labels[0][2]-(c.R[0]+16))<=1)),{bad,m}]});
const SUM_LABEL='free piston, pushed in by the air outside';
/* bath: the readings from DATA, the dashes, the balloon's drawn area proportional to V - 250 mL, the hot label */
const bathI={v0:0,v22:1,v50:2,v80:3,p0:0,p22:1,p50:2,p80:3};
for(const st of ORDER.bath)add('bath',st,m=>{const i=bathI[st],vol=st[0]==='v',c=m.cur||{},want=vol?DATA.V[i].v:DATA.P[i].v,txt=vol?'V = '+roundDp(want,1)+NB+'mL':roundDp(want,1)+NB+'kPa';
  const chip=BATHS[i].n+' · '+BATHS[i].t+NB+'°C';
  return [`bath ${st}: ${chip}, the reading ${m.readingText} (${want} from DATA) shown at rest; dashes "${m.dashes}" during the 1.5 s move${vol?'; the balloon '+(m.balloon).toFixed(1)+' mL drawn '+m.d.toFixed(1)+' px across, area '+m.area.toFixed(0)+' px² ('+m.areaPerMl.toFixed(2)+' px² per mL)':''}; the hot label ${m.hot?'shown':'none'}; caption with the badge "${m.badge}"`,
    !m.live&&m.reading===want&&m.readingText===txt&&c.shown===txt&&m.chip===chip&&near(m.K,K(BATHS[i].t),1e-12)&&(!vol||near(m.balloon,DATA.V[i].v-FLASK,1e-9)&&near(m.areaPerMl,Math.PI*120*120/4/50,1e-9))&&
    m.hot===(i===3)&&c.hot===(i===3)&&(m.hotLabel===(i===3?'Hot water: the teacher handles it.':null))&&m.dur===1500&&m.dashes===(vol?'V = ---.-'+NB+'mL':'---.-'+NB+'kPa')&&
    m.caption==='A model of a school lab. Each reading scatters a little.'&&m.badge==='Simulation only.'&&(vol||near(m.PT,PT[i],1e-9)),m]});
/* plot: the points, the fits, the crossings, the labels */
const PLOT_LAB={vC:null,'vC/fit':'zero near '+MINUS+'274'+NB+'°C',three:MINUS+'273.15'+NB+'°C','three/az':'absolute zero: '+MINUS+'273.15'+NB+'°C','three/K':'absolute zero: '+MINUS+'273.15'+NB+'°C = 0'+NB+'K',pK:'close to zero at 0'+NB+'K'};
for(const st of ORDER.plot)add('plot',st,m=>{const c=m.cur||{},texts=c.texts||[],G=st[0]==='v'?'V':st[0]==='t'?'three':'P';
  const ringsOK=G==='three'?(c.rings||[]).length===1:(c.rings||[]).length===(st==='vC/fit'?5:4);
  const noAZ=st!=='three'||!texts.some(t=>/absolute zero|0\u00a0K|0 K/.test(t));
  return [`plot ${st}: ${(c.rings||[]).length} rings (60 px; centres ${c.ringMin==null?'one ring':c.ringMin+' px apart at least'}), the T axis ${c.axisT} px, the y axis ${c.axisY} px; ${m.fit?'the line '+m.fit.sl.toFixed(4)+' per degree, zero at '+m.fit.x0.toFixed(2):'no line'}; the ring's label ${m.ringLabel?'"'+m.ringLabel+'"':'none'}${m.kAxis?'; the K axis 0 to '+m.kAxisRange[1]+' K':''}; the caption "${m.caption}"${m.badge?' with the badge':''}`,
    !m.live&&c.minShape>=60&&(c.ringMin==null||c.ringMin>=64)&&c.axisT>=1080&&ringsOK&&m.ringLabel===PLOT_LAB[st]&&noAZ&&m.line===(st!=='vC')&&(st!=='vC'||(!c.fit&&c.cross==null))&&
    near(m.crossV,FIT.VC.x0,1e-9)&&roundDp(m.crossV,1)==='-274.4'&&roundDp(m.crossP,1)==='-274.3'&&m.kAxis===(st==='three/K')&&(st!=='three/K'||eq(m.kAxisRange,[0,TK+100]))&&
    (G==='three'?m.caption==="The reading's three samples."&&m.badge===null:m.caption==='The readings of the bath model.'&&m.badge==='Simulation only.')&&
    (G!=='V'||eq(m.points,DATA.V.map(d=>[d.t,d.v])))&&(G!=='P'||eq(m.points,DATA.P.map(d=>[K(d.t),d.v]))),m]});
/* soft: 4.50 L from combined(); the area ratio 1.125 */
for(const st of ORDER.soft)add('soft',st,m=>{const c=m.cur||{};return [`soft ${st}: V₂ ${m.V2.toFixed(4)} L printed "${m.V2text}" (${roundDp(we.we10,2)} recomputed), ratios ${m.ratios.map(r=>r.name+' '+r.r.toFixed(4)+' ('+r.dir+')').join(' and ')}, the bag's drawn area ×${m.areaRatio.toFixed(4)}; chips ${m.chips.join(', ')}${c.W0?`; the bag (brief 01a fix 4) ${c.w} × ${c.h} px (${c.W0} × ${c.H0} px at 4.00 L), --${c.fill} with a ${c.edge} px edge, crimped seals ${c.seal} px deep at both ends (${c.teeth} teeth, ${c.crimps} crimp lines), outline area ×${c.drawnAreaRatio}`:''}`,
  !m.live&&near(m.V2,we.we10,1e-9)&&m.V2text==='4.50'+NB+'L'&&near(m.ratios[0].r,1.25,1e-12)&&roundDp(m.ratios[1].r,3)==='0.900'&&m.ratios[0].dir==='larger'&&m.ratios[1].dir==='smaller'&&Math.abs(m.areaRatio-(st==='move'?1.125:1))<1e-9&&
  Math.abs((c.areaRatio||0)-(st==='move'?1.125:1))<1e-3&&m.caption==='A drawing of the worked example.'&&
  (!m.cur||c.W0>=560&&c.W0<=640&&c.fill==='card2'&&c.edge===4&&c.seal>=60&&Math.abs((c.drawnAreaRatio||0)-(st==='move'?1.125:1))<2e-3)&&eq(m.chips,st==='start'?['100.0'+NB+'kPa','27'+NB+'°C','4.00'+NB+'L']:['80.0'+NB+'kPa',MINUS+'3'+NB+'°C','4.50'+NB+'L']),m]});
/* tire: the rings at tireAt(), the finals, the lamp, the warning label, the clock labels */
/* thr30 is filled at the exact threshold (step 02, R1): its night ends at WARN, 26.25 psi; its 4 PM chip prints 30.0 */
const TFILL={pm35:35,night35:35,low29:29,thr30:THRESH};
for(const st of ORDER.tire)add('tire',st,m=>{const c=m.cur||{},texts=c.texts||[],tr=m.traces[m.traces.length-1],full=TIRE_RINGS(35);
  const ringsOK=st==='pm35'?eq(tr.rings.map(v=>roundDp(v,2)),['35.00']):m.traces.every(t=>t.rings.length===5&&t.rings.every((v,i)=>near(v,tireAt(t.fill,i),1e-9)));
  const clocks=NIGHT.map(n=>n.n).every(n=>texts.includes(n));
  return [`tire ${st}: the ${Number.isInteger(tr.fill)?tr.fill:roundDp(tr.fill,3)} psi trace ${tr.rings.map(v=>roundDp(v,2)).join(', ')} psi${m.traces.length>1?' over the 35 psi trace (muted)':''}, ending "${tr.finalText}"; the chips ${m.chipsStart.join(', ')} at 4 PM and ${m.chips.join(', ')} at the end; the lamp ${m.lit?'lit':'unlit'}; "${m.warnLabel}" at the left end, ${c.warnClear} px clear of every ring; the least ring distance ${c.ringMin} px; the clock labels ${clocks?'all drawn':'missing'}; the caption with the badge`,
    !m.live&&near(tr.fill,TFILL[st],1e-9)&&ringsOK&&m.lit===(st==='low29'||st==='thr30')&&c.lit===(st==='low29'||st==='thr30')&&m.warn===WARN&&m.warnLabel==='latest warning point · '+WARN+NB+'psi'&&
    texts.includes(m.warnLabel)&&c.warnClear>=0&&clocks&&(st!=='night35'||eq(full.map(v=>roundDp(v,2)),['35.00','32.68','31.75','31.28','30.82']))&&(st!=='low29'||roundDp(tr.final,2)==='25.32')&&(st!=='thr30'||roundDp(tr.final,2)==='26.25'&&Math.abs(tr.final-WARN)<1e-9&&tr.finalText==='26.25'&&m.chips[1]==='gauge: 26.25'+NB+'psi'&&m.chipsStart[1]==='gauge: 30.0'+NB+'psi'&&(!m.cur||c.chipG==='gauge: 26.25'+NB+'psi'))&&
    (st==='thr30'||m.chips[1]==='gauge: '+roundDp(tr.final,1)+NB+'psi'||st==='pm35')&&
    near(m.threshold,THRESH,1e-9)&&m.caption==='An illustrative night, not a recorded one.'&&m.badge==='Simulation only.'&&c.tire>=(c.mode==='ex'?120:260)&&c.minShape>=60,m]});
function TIRE_RINGS(p){return NIGHT.map((s,i)=>tireAt(p,i))}
if(STAGES.length!==35)throw new Error('facts: '+STAGES.length+' stages');
/* no ellipsis, no "STP" in canvas text */
const NO_MARKS=/…|\bSTP\b|\.\.\./;
const CAPTIONS={bottle:null,norther:'A drawing of one night in a blue norther.',bath:'A model of a school lab. Each reading scatters a little.',soft:'A drawing of the worked example.',tire:'An illustrative night, not a recorded one.'};

module.exports={READ,BATHS,V0,P0,T0,NV,NP,NIGHT,FILL,PLACARD,PATM,WARN,TK,FLASK,MN2,DN2,R,K,KF,FofK,DATA,FIT,PT,tireAt,THRESH,COLDK,SLOW,area,we,ARITH,vrms,
  plain,roundDp,sigRound,sigOf,agrees,eq,near,contrast,PANEL74,NB,MINUS,fx,ORDER,LIVE,MOVES,STAGES,NO_MARKS,CAPTIONS,HX,HT,heatSents};
