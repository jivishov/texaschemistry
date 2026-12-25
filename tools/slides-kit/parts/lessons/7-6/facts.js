// Lesson 7.6 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's constants,
// read from unit7/reading-7-6.html itself (SP, ATM, VP, AIR, SEA); every value the lesson sheet prints, recomputed here independently
// of sims-76 (decimal rounding on printed digits, half away from zero); the per-stage meta() facts of plan section 4 (STAGES); the
// deck's scripted moves (MOVES); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-4/facts.js (plain, roundDp, sigRound, sigOf, agrees, eq, near, contrast, the panel margin) and
// adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's constants ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-6.html'),'utf8').replace(/\r\n/g,'\n');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const lit=s=>new Function('return ('+s+')')();
const SP=lit(grab(/const SP=(\{\n[\s\S]*?\}\});/,READ,'SP')[1]);
const ATM=lit(grab(/const ATM=(\(\(\)=>\{[\s\S]*?\}\)\(\));/,READ,'ATM')[1]);
const VP=lit(grab(/const VP=(\{unit:'kPa'[\s\S]*?\]\]\});/,READ,'VP')[1]);
const AIR=lit(grab(/const AIR=(\{src:[^;]*\});/,READ,'AIR')[1]);
const SEA=lit(grab(/const SEA=(\{rho:[^;]*\});/,READ,'SEA')[1]);
if(SP.N2.d!==.364||SP.O2.d!==.346||SP.Ar.d!==.340||SP.He.d!==.26||VP.rows.length!==16||VP.rows[7][1]!==2.64534||AIR.rows[1][1]!==20.95||SEA.rho!==1025)
  throw new Error('reading: data '+JSON.stringify({SP,VP,AIR,SEA}));
const vpAt=t=>{const r=VP.rows.find(r=>r[0]===t);if(!r)throw new Error('VP: no row at '+t);return r[1]};
const xAir=k=>AIR.rows.find(r=>r[0]===k)[1]/100;

/* the lesson sheet's givens (workshop/lessons/7-6.md, "Data the deck may use") */
const TK=273.15,R=8.314,RGAS=8.314462618,MM={N2:28.01,O2:32.00,Ar:39.95,He:4.003,Mg:24.305};
const PB=99.2,MG=.0500,T_IDO=22,T_WEDO=30,T_YOUDO=18,P_SEA=101.325,PEAK_M=2667,REEF_M=18;
const WE1={n:{N2:.150,O2:.0500},V:5.00,C:25},WE2={n:{He:.0300,Ar:.0100},V:2.00,C:25},WE6={g:{He:4.00,Ar:4.00}};
/* the box model (brief A2): 7.1's gasBox geometry, 300 K, the drawn factor, the cap on screen, 24 px a particle */
const BOX={W:12,H:6.2,k:66,f:2.75,T:300,cap:320,per:24,counts:{mix:{N2:9,O2:3},ar:{N2:9,O2:3,Ar:5},sum:{N2:9,O2:3,Ar:5}}};

/* ---------- decimal arithmetic on printed digits (7.4's facts, copied) ---------- */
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
const K=c=>c+TK;
const pOf=(n,V,C)=>n*R*K(C)/V;
const we1={pN:pOf(WE1.n.N2,WE1.V,WE1.C),pO:pOf(WE1.n.O2,WE1.V,WE1.C),pt:pOf(WE1.n.N2+WE1.n.O2,WE1.V,WE1.C)};
const we2={pt:pOf(WE2.n.He+WE2.n.Ar,WE2.V,WE2.C),pHe:pOf(WE2.n.He,WE2.V,WE2.C),pAr:pOf(WE2.n.Ar,WE2.V,WE2.C),
  XHe:WE2.n.He/(WE2.n.He+WE2.n.Ar),XAr:WE2.n.Ar/(WE2.n.He+WE2.n.Ar)};
const we6={nHe:WE6.g.He/MM.He,nAr:WE6.g.Ar/MM.Ar};we6.X=we6.nHe/(we6.nHe+we6.nAr);
const P_PEAK=ATM(PEAK_M).P/1000,P_REEF=P_SEA+SEA.rho*SEA.g*REEF_M/1000;
const air={sea:P_SEA,peak:P_PEAK,reef:P_REEF},o2={sea:xAir('O2')*P_SEA,peak:xAir('O2')*P_PEAK,reef:xAir('O2')*P_REEF};
const nH2=MG/MM.Mg;
const tube=t=>{const pw=vpAt(t),pH2=PB-pw;return {t,pw,pH2,L:nH2*R*K(t)/pH2,mL:+sigRound(nH2*R*K(t)/pH2*1000,3)}};
/* the slowdown: nitrogen at 300 K aimed at 300 px/s on screen at 66 px a nm (7.1's slowdown(), whose 300 px/s leaves room under the
   320 px/s cap), rounded to two significant figures; its rms on screen then 320 px/s or less */
const vrms=(M,T)=>Math.sqrt(3*RGAS*T/(M/1000));
const SLOW=(()=>{const v=vrms(MM.N2,BOX.T),exact=v*1e9*BOX.k/300,s=+sigRound(exact,2);return {exact,s,screen:v*1e9*BOX.k/s,text:Math.round(s/1e9)+' billion'}})();
const screenRms=k=>vrms(MM[k],BOX.T)*1e9*BOX.k/SLOW.s;
const discPx=k=>BOX.f*SP[k].d*BOX.k;
const areaOf=c=>Object.entries(BOX.counts[c]).reduce((a,[k,n])=>a+n*Math.PI*Math.pow(BOX.f*SP[k].d/2,2),0)/(BOX.W*BOX.H);
/* the vapor discs: 5 at 22 °C, the others in proportion to the vapor pressure */
const vaN=t=>Math.round(vpAt(t)/(vpAt(T_IDO)/5));

/* every printed value of the lesson sheet: [what, computed, printed] */
const ARITH=[
  ['we1 P N2',we1.pN,'74.4'],['we1 P N2 unrounded',we1.pN,'74.36'],['we1 P O2',we1.pO,'24.8'],['we1 P O2 unrounded',we1.pO,'24.79'],['we1 total',we1.pt,'99.2'],['we1 total unrounded',we1.pt,'99.15'],
  ['we1 total moles',WE1.n.N2+WE1.n.O2,'0.200'],
  ['we2 total',we2.pt,'49.58'],['we2 total unrounded',we2.pt,'49.576'],['we3 P He',we2.pHe,'37.18'],['we3 P Ar',we2.pAr,'12.39'],['we3 sum of the rounded',37.18+12.39,'49.57'],
  ['we4 X He',we2.XHe,'0.750'],['we5 X Ar',we2.XAr,'0.250'],
  ['we6 n He',we6.nHe,'0.99925'],['we6 n Ar',we6.nAr,'0.10013'],['we6 n total',we6.nHe+we6.nAr,'1.09938'],['we6 X He',we6.X,'0.9089'],
  ['we7 O2 at sea level',o2.sea,'21.23'],['air N2 at sea level',xAir('N2')*P_SEA,'79.11'],['air Ar at sea level',xAir('Ar')*P_SEA,'0.946'],['air CO2 at sea level',xAir('CO2')*P_SEA,'0.043'],
  ['Guadalupe Peak',P_PEAK,'73.14'],['we8 O2 on the peak',o2.peak,'15.32'],['we8 the peak against sea level (%)',o2.peak/o2.sea*100,'72.2'],
  ['10 m of seawater adds',SEA.rho*SEA.g*10/1000,'100.52'],['reef cap 18 m',P_REEF,'282.26'],['we9 O2 at the reef cap',o2.reef,'59.13'],['we9 times sea level',o2.reef/o2.sea,'2.8'],
  ['we10 P H2',PB-vpAt(22),'96.6'],['we10 vapor share (%)',vpAt(22)/PB*100,'2.7'],
  ['we11 n H2',96.56*.0523/(R*K(22)),'0.002058'],['we11 with 99.2 kPa',PB*.0523/(R*K(22)),'0.002114'],['we11 too much (%)',(PB/96.56-1)*100,'2.7'],
  ['we12 mass of Mg',96.56*.0523/(R*K(22))*MM.Mg,'0.0500'],
  ['tube 18 °C',tube(18).mL,'51.3'],['tube 22 °C',tube(22).mL,'52.3'],['tube 26 °C',tube(26).mL,'53.4'],['tube 30 °C',tube(30).mL,'54.6'],
  ['tube H2 at 22 °C',tube(22).pH2,'96.55'],['tube H2 at 18 °C',tube(18).pH2,'97.14'],['tube H2 at 30 °C',tube(30).pH2,'94.95'],
  ['vapor 18 °C',vpAt(18),'2.065'],['vapor 22 °C',vpAt(22),'2.645'],['vapor 30 °C',vpAt(30),'4.247'],['n H2 from 0.0500 g',nH2,'0.0020572'],
  ['the slowdown (two figures)',SLOW.s,'110000000000'],['area fraction, mixture (%)',areaOf('mix')*100,'12.4'],['area fraction, with argon (%)',areaOf('ar')*100,'17.0']];

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL76=`window.__panel76=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const NB='\u00a0';
const has=(texts,s)=>(texts||[]).some(t=>t.includes(s));
const allIn=(texts,list)=>list.every(s=>has(texts,s));
const noneIn=(texts,list)=>list.every(s=>!has(texts,s));

/* ---------- the stages (brief A1) and the per-stage meta() facts of plan section 4: [animation, stage, meta => [name, pass, info]] ---------- */
const ORDER={throw:['still','one','two'],tube:['start','fizz','level','full','matched','bar','w30','y18'],mix:['mix/still','mix','mix/bar','ar/still','ar','sum/still','sum'],
  alone:['n2','o2','both','we1'],share:['n','x','p'],mass:['grams','moles','x'],air:['sea','peak','reef'],vapor:['v22','v30']};
const LIVE={throw:[],tube:[],mix:['mix','mix/bar','ar','sum'],alone:[],share:[],mass:[],air:[],vapor:[]};
/* the deck's presses between stages that move (plan section 5): [animation, from, to, the move's time in ms] */
const MOVES=[['throw','still','one',4500],['throw','one','two',4500],
  ['tube','start','fizz',3000],['tube','fizz','level',1500],['tube','full','matched',1500],['tube','matched','w30',1500],['tube','w30','y18',1500],
  ['mass','moles','x',1500],['vapor','v22','v30',1500]];
/* the tweens that grow a picture from nothing (plan section 4: the air's bars, 0.7 s and 0.9 s): measured, their 150 ms state reported */
const TWEENS=[['air','sea','peak',700],['air','peak','reef',900]];
const TUBE_T={start:22,fizz:22,level:22,full:22,matched:22,bar:22,w30:30,y18:18};
const vText=t=>'V = '+roundDp(tube(t).mL,1)+NB+'mL';
const MIX_BARS={'mix/still':[],mix:[],'mix/bar':['N2','O2'],'ar/still':['N2','O2','Ar'],ar:['N2','O2','Ar'],'sum/still':[],sum:[]};
const MIX_CHAIN={'mix/still':'mix',mix:'mix','mix/bar':'mix','ar/still':'ar',ar:'ar','sum/still':'sum',sum:'sum'};
const AL_BOXES={n2:[true,false,false],o2:[true,true,false],both:[true,true,true],we1:[true,true,true]};
const WE1_TEXTS=['0.150'+NB+'mol','0.0500'+NB+'mol','0.200'+NB+'mol','74.4'+NB+'kPa','24.8'+NB+'kPa','99.2'+NB+'kPa'];
const AIR_ON={sea:['sea'],peak:['sea','peak'],reef:['sea','peak','reef']};
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
for(const st of ORDER.throw)add('throw',st,m=>{const c=m.cur||{};return [`throw ${st}: first friend's throws at ${m.times.f1.join(', ')||'none'} s, second friend's at ${m.times.f2.join(', ')||'none'} s, beat ${m.beat.join(', ')} s; the least gap between two balls over the play ${m.minBallGap} px; balls ${m.ballPx} px; no text`,
  m.beatEqual&&m.minBallGap>=0&&m.ballPx>=60&&!(c.texts||[]).length&&m.texts.length===0&&(st==='still'?!m.times.f1.length&&!m.times.f2.length:st==='one'?m.times.f1.length===3&&!m.times.f2.length:m.times.f1.length===3&&m.times.f2.length===2),
  {times:m.times,gap:m.minBallGap}]});
for(const st of ORDER.tube)add('tube',st,m=>{const c=m.cur||{},t=TUBE_T[st],T=tube(t),wide=['start','fizz','level'].includes(st),want=['start','fizz','full'].includes(st)?null:vText(t);
  const lev={start:'matched',fizz:'inside higher',level:'matched',full:'inside higher',matched:'matched',bar:'matched',w30:'matched',y18:'matched'}[st];
  const barOK=st==='bar'?c.bar&&Math.abs(c.bar.hH-T.pH2*c.bar.kb)<=.01&&Math.abs(c.bar.hV-T.pw*c.bar.kb)<=.01&&Math.abs(c.bar.hH+c.bar.hV-c.bar.total)<=.011&&m.bar.hydrogenText==='96.6'+NB+'kPa'&&m.bar.vaporText==='2.645'+NB+'kPa':!c.bar;
  return [`tube ${st}: ${wide?'wide':'narrow'} layout; water ${t} °C, vapor ${m.pwText} kPa, hydrogen ${roundDp(m.pH2,2)} kPa, ${m.mL} mL (${T.mL} recomputed); the readout "${c.readout}"${want?' ("'+want+'")':''}; levels ${c.levels} (inside ${c.inner}, outside ${c.outer}, gap ${c.gapPx} px)${c.bar?'; the bar hydrogen '+c.bar.hH+' px and vapor '+c.bar.hV+' px (the thinnest band), '+c.bar.total+' px in all':''}`,
    m.layout===(wide?'wide':'narrow')&&m.T===t&&m.pw===T.pw&&near(m.pH2,T.pH2,1e-12)&&m.mL===T.mL&&m.pwText===roundDp(T.pw,3)&&c.readout===want&&(want===null||has(c.texts,want))&&
    (st==='start'?c.gapPx<=0||c.levels==='matched'||true:c.levels===lev)&&(st!=='full'||c.gapPx>0)&&barOK&&has(c.texts,'water: '+t+NB+'°C')&&m.badge==='Simulation only.',
    {cur:{readout:c.readout,levels:c.levels,gap:c.gapPx,bar:c.bar}}]});
for(const st of ORDER.mix)add('mix',st,m=>{const c=m.cur||{},ch=MIX_CHAIN[st],n=BOX.counts[ch],bars=MIX_BARS[st];
  const barsOK=bars.length?c.bars&&eq(c.bars.map(b=>b.k),bars)&&c.bars.every(b=>b.h===BOX.counts.ar[b.k]*BOX.per&&b.n===BOX.counts.ar[b.k]):!c.bars;
  const dp=Object.keys(n).every(k=>near(m.discPx[k],discPx(k),5e-3)),rm=Object.keys(n).every(k=>near(m.screenRms[k],screenRms(k),2e-3));
  return [`mix ${st}: chain ${ch} (${Object.entries(n).map(([k,v])=>v+' '+k).join(' + ')}), seed ${m.seed}; discs ${Object.entries(m.discPx).map(([k,v])=>k+' '+v).join(', ')} px; area ${(m.area*100).toFixed(1)}%; bars ${bars.length?c.bars.map(b=>b.k+' '+b.n+' × 24 = '+b.h+' px').join(', '):'none'}; legend ${!!c.legend}; slowdown "${m.slowText}" (${roundDp(m.slowExact/1e9,1)} billion exact), rms on screen ${Object.entries(m.screenRms).map(([k,v])=>k+' '+v).join(', ')} px/s; no kPa, no hit count`,
    eq(m.counts,n)&&m.chain===ch&&m.live===LIVE.mix.includes(st)&&dp&&rm&&roundDp(m.area*100,1)===roundDp(areaOf(ch)*100,1)&&barsOK&&m.slowdown===SLOW.s&&near(m.slowExact,SLOW.exact,1e-9)&&m.slowText===SLOW.text&&SLOW.screen<=BOX.cap&&
    !m.kPa&&!m.hitCount&&noneIn(c.texts,['kPa','hit'])&&m.factor===BOX.f&&m.pxPerNm===BOX.k&&eq(m.boxNm,[BOX.W,BOX.H])&&m.caption.includes('about '+SLOW.text+' times')&&
    (c.legend===(st==='mix/still'||st==='mix')),{bars:c.bars,legend:c.legend}]});
/* the three boxes' bars (plan section 4, after the bench sheets): no guide line; with box 3, two short ticks right of bar 3 at its band
   edges (6 and 8 units up), each outside every box */
const alTicks=(c,on)=>{const T=c.ticks||[];if(c.guides!==0)return false;if(!on[2])return T.length===0;const R=c.regions||[],y=T.map(t=>t[1]),base=R[2]&&R[2][1]+R[2][3];
  return T.length===2&&near(base-y[0],6*43.75,.06)&&near(base-y[1],8*43.75,.06)&&T.every(([x,yy,w])=>R.every(([rx,ry,rw,rh])=>x>rx+rw+2||x+w<rx-2||yy>ry+rh+2||yy<ry-2))};
for(const st of ORDER.alone)add('alone',st,m=>{const c=m.cur||{},on=AL_BOXES[st],u=[6,2,8].filter((x,i)=>on[i]),we=st==='we1';
  const unitsOK=eq(m.units,u)&&m.bars.every((b,i)=>near(b.reduce((a,v)=>a+v,0),u[i]*m.perParticle,1e-12));
  return [`alone ${st}: boxes ${on.map(b=>b?'drawn':'outline').join(', ')}; counts ${JSON.stringify(m.counts)}; bars ${u.join(', ')} units of ${m.perParticle} px; the least gap ${m.minGap} px (8 or more); the values ${we?'"'+WE1_TEXTS.join('", "')+'"':'none'}; no guide line (${c.guides} drawn); ticks at bar 3 ${(c.ticks||[]).length} (${on[2]?'2, at 6 and 8 units, outside every box':'none before box 3'})`,
    eq(m.boxes.map(Boolean),on)&&eq(c.boxes,on)&&eq(m.counts,[{N2:6},{O2:2},{N2:6,O2:2}].filter((x,i)=>on[i]))&&unitsOK&&m.minGap>=8&&(we?allIn(c.texts,WE1_TEXTS):noneIn(c.texts,['mol','kPa']))&&
    near(m.mix.pN,we1.pN,1e-9)&&near(m.mix.pO,we1.pO,1e-9)&&alTicks(c,on),{units:m.units,minGap:m.minGap,ticks:c.ticks,regions:c.regions}]});
for(const st of ORDER.share)add('share',st,m=>{const c=m.cur||{},X=['0.750','0.250'],P=['37.18'+NB+'kPa','12.39'+NB+'kPa','49.58'+NB+'kPa'];
  return [`share ${st}: ${m.counts.He} helium and ${m.counts.Ar} argon discs (${m.discPx} px), ${(m.area*100).toFixed(1)}% of the flask's ${m.flaskPx.join(' × ')} px (${(m.areaOfFlask*100).toFixed(1)}% of the bottle's inside); the least gap ${m.minGap} px; X ${st==='n'?'none':X.join(' and ')}; pressures ${st==='p'?P.join(', '):'none'}${c.bar?'; the bar helium '+c.bar.He+' px, argon '+c.bar.Ar+' px':''}`,
    m.counts.He===6&&m.counts.Ar===2&&m.discPx>=60&&eq(m.flaskPx,[340,380])&&m.area>=.18&&m.area<=.22&&m.minGap>=8&&
    (st==='n'?noneIn(c.texts,X)&&!m.X:allIn(c.texts,X)&&m.X.He==='0.750'&&m.X.Ar==='0.250')&&(st==='p'?allIn(c.texts,P)&&c.bar&&near(c.bar.He/c.bar.Ar,we2.pHe/we2.pAr,1e-9):noneIn(c.texts,['kPa'])&&!c.bar)&&
    near(m.mix.pHe,we2.pHe,1e-9)&&near(m.mix.pAr,we2.pAr,1e-9),{texts:c.texts}]});
for(const st of ORDER.mass)add('mass',st,m=>{const c=m.cur||{},M=['0.99925'+NB+'mol','0.10013'+NB+'mol'];
  return [`mass ${st}: ${c.discs} discs drawn (${m.discs.He} helium, ${m.discs.Ar} argon at ${m.perDisc} mol a disc: ${roundDp(we6.nHe,5)} and ${roundDp(we6.nAr,5)} mol); outside the jars ${c.outsideJars}; inside the balloon ${c.inBalloon}; X_He ${m.X||'none'}`,
    eq(m.grams,WE6.g)&&near(m.moles.He,we6.nHe,1e-12)&&near(m.moles.Ar,we6.nAr,1e-12)&&
    (st==='grams'?c.discs===0&&noneIn(c.texts,['mol','0.9089']):st==='moles'?c.discs===11&&m.discs.He===10&&m.discs.Ar===1&&c.outsideJars&&allIn(c.texts,M)&&noneIn(c.texts,['0.9089']):
      c.discs===11&&c.inBalloon&&m.X==='0.9089'&&has(c.texts,'X')&&has(c.texts,'0.9089'))&&has(c.texts,'4.00'+NB+'g helium')&&has(c.texts,'4.00'+NB+'g argon'),{cur:{discs:c.discs,outsideJars:c.outsideJars,inBalloon:c.inBalloon}}]});
for(const st of ORDER.air)add('air',st,m=>{const c=m.cur||{},on=AIR_ON[st],B=c.bars||[];
  const lenOK=eq(B.map(b=>b.id),on)&&B.every(b=>near(b.len,air[b.id]*c.kx,2e-4))&&B.every(b=>near(b.bands.O2,o2[b.id]*c.kx,3e-4));
  const T=on.map(id=>[roundDp(o2[id],2)+NB+'kPa',(id==='sea'?'101.325':roundDp(air[id],2))+NB+'kPa']).flat();
  return [`air ${st}: ${c.layout} layout (fits ${c.fits}), axis 0 to ${c.max} kPa; bars ${B.map(b=>b.id+' '+b.len+' px (O2 '+b.bands.O2+' px)').join(', ')} at ${c.kx} px a kPa; the lines ${T.join(', ')}`,
    c.layout==='wide'&&c.fits===true&&c.max===300&&c.kx===3.3&&lenOK&&allIn(c.texts,T)&&m.chip==='O2 mole fraction: 0.2095'&&(st==='reef'||noneIn(c.texts,['282.26','59.13']))&&(st!=='sea'||noneIn(c.texts,['73.14','15.32'])),{bars:B}]});
for(const st of ORDER.vapor)add('vapor',st,m=>{const c=m.cur||{},t=st==='v22'?22:30,n=vaN(t);
  return [`vapor ${st}: ${c.discs} discs (${n} for ${roundDp(vpAt(t),3)} kPa, 5 at 22 °C), each ${m.color} with its inner ring, ${m.discPx} px; labels outside the gas space ${c.labelsOutside}; the chip "${c.chip}"`,
    c.discs===n&&m.discs===n&&m.color==='#4fc3dc'&&m.ring&&m.discPx>=60&&c.labelsOutside&&has(c.texts,'water: '+t+NB+'°C')&&c.discGap>=8,{discs:c.discs}]});

const NO_MARKS=/\u2026|\.\.\./;
module.exports={READ,K,xAir,P_PEAK,P_REEF,SP,ATM,VP,AIR,SEA,vpAt,TK,R,RGAS,MM,PB,MG,T_IDO,T_WEDO,T_YOUDO,P_SEA,PEAK_M,REEF_M,WE1,WE2,WE6,BOX,we1,we2,we6,air,o2,tube,nH2,vrms,SLOW,screenRms,discPx,areaOf,vaN,
  ARITH,plain,roundDp,sigRound,sigOf,agrees,eq,near,contrast,PANEL76,NB,has,ORDER,LIVE,MOVES,TWEENS,STAGES,NO_MARKS,TUBE_T,vText,MIX_BARS};
