// Lesson 7.1 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's constants,
// read from unit7/reading-7-1.html itself (the Avogadro and Boltzmann constants of its U2.gas, the molar masses, diameters, the
// molecules per liter and the diffusion coefficient its text prints); every value the lesson sheet prints, recomputed here
// independently of sims-71 (decimal rounding on printed digits, half away from zero); the speed chart's bin shares by an independent
// integration; the per-stage meta() facts of plan section 4 (STAGES); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/6-6/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's constants ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-1.html'),'utf8');
const TXT=READ.replace(/&nbsp;/g,' ').replace(/<sup>([^<]*)<\/sup>/g,'^$1');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const [,NA_S,KB_S]=grab(/const NA=([\d.e+-]+),KB=([\d.e+-]+);/,READ,'NA and KB in U2.gas');
const NA=+NA_S,KB=+KB_S;
/* R = NA × k exactly, in whole numbers as the reading's U2.gas computes it: 602214076 × 1380649 */
const R=Number((602214076n*1380649n).toString().replace(/^(\d)/,'$1.'));
if(NA!==6.02214076e23||KB!==1.380649e-23||String(R).slice(0,11)!=='8.314462618')throw new Error('reading: constants '+[NA,KB,R]);
const [,MN2_S,MHE_S]=grab(/√\((\d+\.\d+) ÷ (\d+\.\d+)\) = 2\.65/,TXT,'the molar masses');
const MN2=+MN2_S,MHE=+MHE_S;
const DN2=+grab(/nitrogen molecule is roughly a sphere (0\.\d+) nm across/,TXT,'the N2 diameter')[1];
const DHE=+grab(/3\.44 nm ÷ (0\.\d+) nm = 13\.2/,TXT,'the He diameter')[1];
const PERL=grab(/(\d\.\d{3}) × 10\^(\d+) molecules/,TXT,'molecules per liter');const PER_L=+(PERL[1]+'e'+PERL[2]);
const DETOH=+grab(/diffusion coefficient in air at 298 K is (0\.\d+) cm\^2\/s/,TXT,'ethanol D')[1];
if(MN2!==28.01||MHE!==4.003||DN2!==.364||DHE!==.26||PER_L!==2.461e22||DETOH!==.129)throw new Error('reading: data '+[MN2,MHE,DN2,DHE,PER_L,DETOH]);
/* the reading's species table SP (diameters in nm and colors): N2, He and the scent's EtOH */
const SPT={};for(const m of READ.matchAll(/(?:^|[\s{,])(?:SP\.)?(\w+)(?::|=)\{f:'([^']+)',name:'([^']+)',d:([.\d]+),color:'(#[0-9a-f]{6})'/g))SPT[m[1]]={f:m[2],name:m[3],d:+m[4],color:m[5]};
if(!SPT.N2||!SPT.He||!SPT.EtOH||SPT.N2.d!==DN2||SPT.He.d!==DHE)throw new Error('reading: SP '+JSON.stringify(SPT));
/* the lesson sheet's givens (workshop/lessons/7-1.md, "Data the deck may use") */
const T25=298.15,TK=273.15,ATM=101325,NM3_PER_L=1e24,V_AIR=500,ROOM_M=8,X_CM=800,DAY=86400;
const T={room:298,low:150,high:300,cold:80};

/* ---------- decimal arithmetic on printed digits (6.5's and 6.6's facts, copied) ---------- */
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

/* ---------- every printed value, recomputed (brief A1's list; the slowdowns are checked per stage) ---------- */
const vrms=(M,t)=>Math.sqrt(3*R*t/(M/1000)),vmp=(M,t)=>Math.sqrt(2*R*t/(M/1000));
const perL=ATM/(KB*T25)/1000,perMol=NM3_PER_L/PER_L,spacing=Math.cbrt(perMol);
const W={perL,perMol,spacing,ratio:+roundDp(spacing,2)/DN2,fill:Math.PI*Math.pow(DN2,3)/6/+roundDp(perMol,2)*100,heRatio:+roundDp(spacing,2)/DHE,
  ke:1.5*KB*T25,rmsN2:vrms(MN2,T25),rmsHe:vrms(MHE,T25),speedRatio:Math.sqrt(MN2/MHE),warm:(40*100+27315)/(20*100+27315),
  doubled:(2*(27*100+27315)-27315)/100,fly:ROOM_M/V_AIR,d1:Math.sqrt(6*DETOH*60),d10:Math.sqrt(6*DETOH*600),d60:Math.sqrt(6*DETOH*3600),
  cross:X_CM*X_CM/(6*DETOH),days:X_CM*X_CM/(6*DETOH)/DAY,root6:Math.sqrt(6)};
/* the deck's own derived values (plan section 10 item 2): the mean speed √(8RT/πM); the wall hits per cm² a second, n·v̄/4; the
   collisions a second at 475 m/s over 65 nm; the doubled-Celsius energy rise; the mass ratio; 15 times the distance */
const vmean=(M,t)=>Math.sqrt(8*R*t/(Math.PI*M/1000));
Object.assign(W,{vmeanN2:vmean(MN2,T25),hits:ATM/(KB*T25)*vmean(MN2,T25)/4/1e4,collide:475/65e-9,rise54:(54*100+27315)/(27*100+27315),massRatio:MN2/MHE,
  far:X_CM/53,d40:Math.sqrt(6*DETOH*40*60),cond:77-TK,sixtieth:1/60});
/* [name, computed, as printed] */
const ARITH=[['molecules per liter of air at 25 °C and 1 atm (× 10²²)',perL/1e22,'2.461'],['nm³ per molecule',perMol,'40.63'],['spacing (nm)',spacing,'3.44'],
  ['spacing in N₂ diameters, 3.44 ÷ 0.364',W.ratio,'9.45'],['the share molecules fill (%)',W.fill,'0.0622'],['spacing in He diameters, 3.44 ÷ 0.26',W.heRatio,'13.2'],
  ['(3/2)kT at 25 °C (× 10⁻²¹ J)',W.ke/1e-21,'6.17'],['N₂ rms speed at 25 °C (m/s)',W.rmsN2,'515'],['He rms speed at 25 °C (m/s)',W.rmsHe,'1363'],
  ['√(28.01 ÷ 4.003)',W.speedRatio,'2.65'],['313.15 K ÷ 293.15 K',W.warm,'1.068'],['27 °C doubled in kelvins (°C)',W.doubled,'327.2'],
  ['8 m ÷ 500 m/s (s)',W.fly,'0.016'],['√(6Dt), 1 min (cm)',W.d1,'6.8'],['√(6Dt), 10.0 min (cm)',W.d10,'21.5'],['√(6Dt), 1.00 h (cm)',W.d60,'52.8'],
  ['√(6Dt), 1.00 h, two figures (cm)',W.d60,'53'],['x² ÷ 6D for 800 cm (× 10⁵ s)',W.cross/1e5,'8.27'],['the same in days',W.days,'9.6'],['√6',W.root6,'2.45']];
/* the speed chart's bin shares: the Maxwell-Boltzmann density with a = √(2RT/M), integrated here by the trapezoid rule on 4,000 steps
   (sims-71 uses Simpson's rule on 400): they agree to 1e-6 */
function share(v0,v1,M,t){const a=vmp(M,t),f=v=>4/Math.sqrt(Math.PI)*v*v/(a*a*a)*Math.exp(-v*v/(a*a)),n=4000,h=(v1-v0)/n;let s=(f(v0)+f(v1))/2;for(let i=1;i<n;i++)s+=f(v0+i*h);return s*h}
/* the √(6Dt) distance in cm, t in minutes */
const dist=tmin=>Math.sqrt(6*DETOH*tmin*60);

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const same=(a,b)=>eq(Object.entries(a).sort(),Object.entries(b).sort());   // two {key: count} objects, in any key order
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (5.3's rule, 6.6's PANEL66): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px
   border; the panel is the first shape of the paint */
const PANEL71=`window.__panel71=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the reading's caption pattern (plan section 4): "A model, slowed about N billion times[, in a box L nm long]." */
const SLOW=/^A model, slowed about (\d+) billion times(, in a box (\d+) nm long)?\.$/;
/* a slowdown is the fastest species' real rms at the stage's temperature over its screen rms, to two figures; the screen rms 320 px/s
   or less: screen = vrms (nm/s) × px per nm ÷ slowdown */
const slowOK=(m,M,t)=>{const s=m.slowdown,txt=m.slowText,b=s/1e9,screen=vrms(M,t)*1e9*m.pxPerNm/s;
  return sigOf(String(b))<=2&&txt===String(b)+' billion'&&Math.abs(screen-m.screenRmsMax)<.11&&screen<=320};
const capOK=(m,sents)=>m.caption===sents.join(' ')&&eq(m.captionSentences,sents);
const NB='\u00a0';
const gbSents=(m,box)=>['A model, slowed about '+m.slowText+' times, in a box '+box+NB+'nm long.','Particles drawn '+m.factor+' times their real size, and closer than in air.']
  .concat(m.group==='mix'?['Both gases are at 300'+NB+'K.']:[]).concat(['Colors are a code.']);

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const LIVE={hockey:['glide','crowd'],room:['currents'],gasBox:['fill/play','hits','t150','t300','t300/bar','mix/play','mix/bars','sum'],syringes:[],spacing:[],speedChart:[],
  path:['play','count'],diffuse:['play','noair'],realGas:['room','squeeze','cold','stick'],rootChart:[]};
const ORDER={hockey:['still','glide','many','crowd'],room:['room','fly','wait','currents'],
  gasBox:['fill/still','fill/play','hits','t150/still','t150','t300','t300/bar','mix/still','mix/play','mix/bars','sum/still','sum'],syringes:['still','push','inside'],
  spacing:['cell','ruler'],speedChart:['n2','n2/rms','both','both/rms'],path:['still','play','count'],diffuse:['still','play','noair/still','noair'],
  realGas:['room/still','room','squeeze','cold','stick'],rootChart:['start','ido','wedo','youdo']};
const STAGES=[];
const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const liveOK=(sim,st,m)=>!!m.live===LIVE[sim].includes(st);
for(const st of ORDER.hockey)add('hockey',st,m=>[`hockey ${st}: ${m.pucks} puck${m.pucks>1?'s':''} of ${m.puckPx} px on a ${m.tablePx.join(' × ')} px table, no label; ${m.live?'live':'at rest'}`,
  liveOK('hockey',st,m)&&m.puckPx>=60&&m.pucks===(st==='still'||st==='glide'?1:12)&&!(m.texts||[]).length,m]);
for(const st of ORDER.room)add('room',st,m=>[`room ${st}: the flight ${m.fly.text} (8 m ÷ 500 m/s computed), currents ${m.currents?'drawn':'none'}, no trail; the caption "${m.caption}"`,
  liveOK('room',st,m)&&m.fly.text==='0.016'+NB+'s'&&agrees(m.fly.s,'0.016')&&m.currents===(st==='currents')&&m.trail===false&&m.caption==='A sketch, not to scale: the molecules are drawn far larger.',m]);
for(const st of ORDER.gasBox)add('gasBox',st,m=>{const g=m.group,warm=g==='warm',mix=g==='mix',M=mix?MHE:MN2,tt=g==='fill'||g==='sum'?T.room:st.startsWith('t150')?T.low:T.high;
  const sents=gbSents(m,12),bars=st==='t300/bar'?[{t:'150'+NB+'K',T:150,w:160},{t:'300'+NB+'K',T:300,w:320}]:st==='mix/bars'?[{t:'helium',T:300,w:320},{t:'nitrogen',T:300,w:320}]:null;
  const ok=liveOK('gasBox',st,m)&&m.boxPx[0]>=791&&m.boxNm[0]===12&&Object.values(m.discPx).every(d=>d>=60)&&m.factor===(mix?3.5:2.5)&&same(m.counts,mix?{He:8,N2:8}:{N2:12})&&
    m.T===tt&&slowOK(m,mix?MHE:MN2,mix?T.high:g==='warm'?T.high:T.room)&&capOK(m,sents)&&eq(m.bars,bars)&&m.chip===(st==='t300/bar'?'× 2':null)&&
    m.thermometer===(warm||g==='sum')&&m.marks===(st==='hits'||st==='sum')&&m.trail===false&&(g==='fill'?m.area*2<=.42:m.area<=.21)&&(!mix||near(m.rmsRatio,2.6452,.001));
  return [`gasBox ${st}: ${Object.entries(m.counts).map(([k,n])=>n+' '+k).join(' + ')} at ${m.factor}× (discs ${Object.values(m.discPx).join(', ')} px), box ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px (${m.pxPerNm} px/nm), area ${(m.area*100).toFixed(1)}%${g==='fill'?' ('+(m.area*200).toFixed(1)+'% of the half)':''}, ${m.T} K; slowed ${m.slowText} (screen rms ${m.screenRmsMax} px/s); bars ${m.bars?m.bars.map(b=>b.t+' '+b.w+' px').join(', '):'none'}${m.chip?' '+m.chip:''}; thermometer ${m.thermometer?'yes':'no'}; marks ${m.marks?'yes':'no'}; no trail`,ok,m]});
for(const st of ORDER.syringes)add('syringes',st,m=>[`syringes ${st}: air column ${(m.airColumnShare*100).toFixed(0)}% of the barrel, water plunger ${m.waterTravelPx} px; close-ups ${m.closeUp?m.closeUp.air+' / '+m.closeUp.water+' ('+m.closeUp.px+' px)':'none'}; the caption${m.sketch?'s':''}`,
  !m.live&&near(m.airColumnShare,st==='still'?1:1/3,.001)&&m.waterTravelPx<4&&(st==='inside'?eq(m.closeUp,{air:'far apart',water:'touching',px:240}):m.closeUp===null)&&
  m.caption==='A simulation: a drawing, not to scale.'&&m.sketch===(st==='inside'?'A sketch, not to scale.':null)&&m.barrelTallPx===120,m]);
for(const st of ORDER.spacing)add('spacing',st,m=>[`spacing ${st}: the square ${m.squarePx.toFixed(1)} px for ${m.spacingText}, the dot ${m.dotPx} px for ${m.dNm} nm: ratio ${m.ratio.toFixed(3)} (9.45 within 1%), printed ${m.ratioText}; ${m.rings} rings, ${m.chip||'no chip'}`,
  !m.live&&near(m.ratio,9.45,.01)&&m.ratioText==='9.45'&&m.dotPx>=60&&Math.abs(m.squarePx/m.dotPx-m.ratio)<1e-9&&m.spacingText==='3.44'+NB+'nm'&&near(m.perMoleculeNm3,perMol,1e-12)&&
  m.rings===(st==='ruler'?9:0)&&m.chip===(st==='ruler'?'about 9 diameters':null)&&m.caption==='To scale: each nitrogen molecule\'s average space in air at 25'+NB+'°C and 1'+NB+'atm.',m]);
for(const st of ORDER.speedChart)add('speedChart',st,m=>{const rows=st.startsWith('both')?['N2','He']:['N2'],bad=[];
  rows.forEach((sp,i)=>{const M=sp==='N2'?MN2:MHE;m.bins[i].forEach(b=>{const x=share(b.v0,b.v1,M,T25);if(Math.abs(x-b.share)>1e-6)bad.push(sp+' '+b.v0+': '+b.share+' vs '+x)})});
  const lines=st.endsWith('/rms')?rows:[];
  return [`speedChart ${st}: ${rows.join(' and ')} at ${m.T} K, ${m.bins[0].length} bins of ${m.bin} m/s to ${m.axis} m/s from √(2RT/M) (${bad.length} shares off by more than 1e-6); rms lines ${lines.map(s=>m.rmsText[s]).join(', ')||'none'}`,
    !m.live&&m.T===T25&&m.bin===200&&m.axis===4000&&eq(m.rows,rows)&&!bad.length&&m.bins.length===2&&m.bins.every(r=>r.length===20)&&eq(m.lines,lines)&&
    m.rmsText.N2==='515'+NB+'m/s'&&m.rmsText.He==='1,363'+NB+'m/s'&&agrees(m.rms.N2,'515')&&agrees(m.rms.He,'1363')&&m.ratioText==='2.65',{bad,m:Object.assign({},m,{bins:undefined})}]});
for(const st of ORDER.path)add('path',st,m=>[`path ${st}: ${m.counts.N2} N₂ at ${m.factor}× (${m.discPx.N2} px), ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px, area ${(m.area*100).toFixed(1)}%, ${m.T} K; slowed ${m.slowText} (${m.screenRmsMax} px/s); counter ${m.counter?'on':'none'}; trail ${m.trail?'yes':'no'}`,
  liveOK('path',st,m)&&m.factor===4&&m.discPx.N2>=60&&m.area<=.25&&m.T===T.high&&slowOK(m,MN2,T.high)&&m.counter===(st==='count')&&m.trail===(st!=='still')&&
  capOK(m,['A model, slowed about '+m.slowText+' times.','Molecules drawn 4 times their real size.','So they meet far more often.','Colors are a code.']),m]);
for(const st of ORDER.diffuse)add('diffuse',st,m=>{const air=!st.startsWith('noair');return [`diffuse ${st}: ${Object.entries(m.counts).map(([k,n])=>n+' '+k).join(' + ')} at ${m.factor}× (${m.discPx.N2} px), ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px, area ${(m.area*100).toFixed(1)}%; slowed ${m.slowText} (${m.screenRmsMax} px/s); seed ${m.seed}`,
  liveOK('diffuse',st,m)&&m.factor===4&&m.discPx.N2>=60&&m.boxNm[0]===24&&same(m.counts,air?{EtOH:6,N2:22}:{EtOH:6})&&m.area<=.25&&slowOK(m,MN2,T.room)&&
  capOK(m,['A model, slowed about '+m.slowText+' times, in a box 24'+NB+'nm long.','Molecules drawn 4 times their real size.','Colors are a code.']),m]});
for(const st of ORDER.realGas)add('realGas',st,m=>[`realGas ${st}: ${m.counts.N2} N₂ at ${m.factor}× (${m.discPx.N2} px), ${m.boxNm.join(' × ')} nm, area ${(m.area*100).toFixed(1)}% (${(m.areaSqueezed*100).toFixed(0)}% squeezed), ${m.T} K, attractions ${m.attraction?'on':'off'}; slowed ${m.slowText} (${m.screenRmsMax} px/s)`,
  liveOK('realGas',st,m)&&m.factor===3&&m.discPx.N2>=60&&m.counts.N2===12&&m.area<=.21&&m.areaSqueezed<=.42&&m.T===(st==='cold'||st==='stick'?T.cold:T.high)&&m.attraction===(st==='stick')&&slowOK(m,MN2,T.high)&&
  capOK(m,['A model, slowed about '+m.slowText+' times.','Molecules drawn 3 times their real size.','The attraction is a simplified pull.','Colors are a code.']),m]);
for(const st of ORDER.rootChart)add('rootChart',st,m=>{const pts=st==='ido'?[10]:st==='wedo'||st==='youdo'?[10,60]:[];
  return [`rootChart ${st}: D ${m.D} cm²/s; points ${m.points.map(p=>p.tmin+' min '+p.text).join(', ')||'none'}; the curve ${m.curve?'drawn':'none'}`,
    !m.live&&m.D===DETOH&&m.curve===(st!=='youdo')&&eq(m.points.map(p=>p.tmin),pts)&&m.points.every(p=>near(p.cm,dist(p.tmin),1e-12)&&agrees(p.cm,p.text.split(NB)[0])),m]});
if(STAGES.length!==45)throw new Error('facts: '+STAGES.length+' stages');

/* no ellipsis, no "STP", no hyphen-minus for a minus sign in canvas text */
const NO_MARKS=/…|\bSTP\b|\.\.\./;

module.exports={R,NA,KB,MN2,MHE,DN2,DHE,PER_L,DETOH,T25,TK,T,W,ARITH,SPT,vmean,ATM,plain,roundDp,sigRound,sigOf,agrees,share,dist,vrms,vmp,eq,near,contrast,PANEL71,SLOW,
  LIVE,ORDER,STAGES,NO_MARKS,NB};
