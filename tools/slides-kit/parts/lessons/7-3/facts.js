// Lesson 7.3 facts (brief 01, A1, A3 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the reading's constants,
// read from unit7/reading-7-3.html itself (the syringe model's VOLS, TUBE, P0 and NOISE and its READ formula, the chip bag's BAG, the
// PLACES heights, nitrogen's SP entry and its atm() source, evaluated here); every value the lesson sheet prints, recomputed here
// independently of sims-73 (decimal rounding on printed digits, half away from zero; the least-squares lines by their own sums); the
// per-stage meta() facts of plan section 4 (STAGES); the captions; the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-1/facts.js (plain, roundDp, sigRound, sigOf, agrees, eq, near, contrast, the panel margin, the
// slowdown rule) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the reading's constants ---------- */
const RD=fs.readFileSync(path.join(__dirname,'../../../../../unit7/reading-7-3.html'),'utf8');
const grab=(re,src,what)=>{const m=re.exec(src);if(!m)throw new Error('reading: '+what);return m};
const SY=grab(/const VOLS=\[([\d,]+)\],TUBE=([\d.]+),P0=([\d.]+),NOISE=\[([-\d.,]+)\];/,RD,'the syringe model');
const VOLS=SY[1].split(',').map(Number),TUBE=+SY[2],P0=+SY[3],NOISE=SY[4].split(',').map(Number);
if(!RD.includes('const READ=VOLS.map((v,i)=>({V:v,P:+(P0*(VOLS[0]+TUBE)/(v+TUBE)+NOISE[i]).toFixed(1)}));'))throw new Error('reading: the READ formula');
const BG=grab(/const BAG=\{V1:([\d.]+),max:([\d.]+)\};/,RD,'the chip bag');const BAG={V1:+BG[1],max:+BG[2]};
const PL={};for(const k of ['houston','mcdonald']){const m=grab(new RegExp(k+":\\{name:'([^']+)',ft:(\\d+),m:(\\d+)"),RD,'PLACES.'+k);PL[k]={name:m[1],ft:+m[2],m:+m[3]}}
const N2=grab(/N2:\{f:'N2',name:'nitrogen',d:([.\d]+),color:'(#[0-9a-f]{6})'/,RD,'SP.N2');const DN2=+N2[1],CN2=N2[2];
/* the reading's own atm(): its source between "const ATM=" and the end of the expression, run here */
const AS=grab(/const ATM=(\(\(\)=>\{const g0=[\s\S]*?\}\}\)\(\));/,RD,'atm()');const atm=new Function('return '+AS[1])();
if(String(VOLS)!=='20,18,16,14,12,10'||TUBE!==.8||P0!==101.3||String(NOISE)!=='0,0.3,-0.2,0.4,-0.3,0.2'||BAG.V1!==1.5||BAG.max!==1.65||PL.houston.m!==15||PL.mcdonald.m!==2057||
  PL.houston.ft!==50||PL.mcdonald.ft!==6750||DN2!==.364||CN2!=='#3050f8')throw new Error('reading: data '+JSON.stringify({VOLS,TUBE,P0,NOISE,BAG,PL,DN2,CN2}));
/* the lesson sheet's givens (workshop/lessons/7-3.md, "Data the deck may use") */
const MN2=28.01,TK=300,WE7={V1:60.0,P1:101.3,V2:40.0},WE8={V1:50.0,P1:100.0,V2:20.0},WE9={V1:30.0,P1:98.0,P2:147},
  WE10={V1:.60,V2:.15,AIR:14.7},JT={L0:12,L1:6,HG:760,MM_IN:25.4},PS={W:12,H:6.2,k:66,f:2.5,n:10};
/* R = NA × k exactly (602214076 × 1380649), as 7.1's facts */
const R=Number((602214076n*1380649n).toString().replace(/^(\d)/,'$1.'));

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

/* ---------- every printed value, recomputed ---------- */
/* the readings by the reading's formula, to 0.1 kPa by decimal rounding */
const READ=VOLS.map((v,i)=>+roundDp(P0*(VOLS[0]+TUBE)/(v+TUBE)+NOISE[i],1));
const PV=READ.map((p,i)=>p*VOLS[i]),PVT=READ.map((p,i)=>p*(VOLS[i]+TUBE)),INV=VOLS.map(v=>1/v),INVT=VOLS.map(v=>1/(v+TUBE));
/* least squares by its sums: slope = (nΣxy − ΣxΣy) ÷ (nΣx² − (Σx)²), intercept = (Σy − slope Σx) ÷ n */
function fit(xs,ys){const n=xs.length,sx=xs.reduce((a,b)=>a+b,0),sy=ys.reduce((a,b)=>a+b,0),sxy=xs.reduce((a,x,i)=>a+x*ys[i],0),sxx=xs.reduce((a,x)=>a+x*x,0);
  const m=(n*sxy-sx*sy)/(n*sxx-sx*sx);return {m,b:(sy-m*sx)/n}}
const FIT=fit(INV,READ),FITT=fit(INVT,READ),K=PV.reduce((a,b)=>a+b,0)/PV.length;
const Ph=atm(PL.houston.m).P/1000,Pm=atm(PL.mcdonald.m).P/1000;
const Ph4=+sigRound(Ph,4),Pm4=+sigRound(Pm,4);
const W={K,FIT,FITT,Ph,Pm,Ph4,Pm4,free:BAG.V1*Ph4/Pm4,factor:Ph4/Pm4,held:Ph4*BAG.V1/BAG.max,
  we3:PV[0]/15.0,we5:READ[3]*(14+TUBE),share20:TUBE/(20+TUBE)*100,share10:TUBE/(10+TUBE)*100,we7:WE7.P1*WE7.V1/WE7.V2,we8:WE8.P1*WE8.V1/WE8.V2,
  we9:WE9.P1*WE9.V1/WE9.P2,abs10:WE10.AIR*WE10.V1/WE10.V2,gauge10:WE10.AIR*WE10.V1/WE10.V2-WE10.AIR,rise:JT.HG/JT.MM_IN,
  area:PS.n*Math.PI*Math.pow(PS.f*DN2/2,2)/(PS.W*PS.H)};
W.above=W.held-Pm4;
/* the height where the bag turns taut: atm(z) = atm(15 m) × 1.50 ÷ 1.65, by bisection on the reading's atm() */
W.tautZ=(()=>{const target=atm(PL.houston.m).P*BAG.V1/BAG.max;let a=PL.houston.m,b=PL.mcdonald.m;for(let i=0;i<60;i++){const c=(a+b)/2;if(atm(c).P>target)a=c;else b=c}return (a+b)/2})();
/* [name, computed, as printed] */
const ARITH=[].concat(
  READ.map((p,i)=>['the reading at '+VOLS[i]+'.0 mL (kPa)',P0*(VOLS[0]+TUBE)/(VOLS[i]+TUBE)+NOISE[i],['101.3','112.4','125.2','142.8','164.3','195.3'][i]]),
  PV.map((x,i)=>['P × V on the scale at '+VOLS[i]+'.0 mL (kPa·mL)',x,['2026','2023','2003','1999','1972','1953'][i]]),
  PVT.map((x,i)=>['P × V with the tube at '+VOLS[i]+'.0 mL (kPa·mL)',x,['2107','2113','2103','2113','2103','2109'][i]]),
  INV.map((x,i)=>['1/V at '+VOLS[i]+'.0 mL (mL⁻¹)',x,['0.0500','0.0556','0.0625','0.0714','0.0833','0.1000'][i]]),
  [['the fit of P against 1/V on the scale: slope (kPa·mL)',FIT.m,'1876'],['its intercept (kPa), "about 8 kPa"',FIT.b,'8.04'],
   ['the fit with the tube counted: slope (kPa·mL)',FITT.m,'2107'],['its intercept (kPa), "close to zero"',FITT.b,'0.10'],
   ['the tube\'s share at 20.0 mL (%)',W.share20,'3.8'],['the tube\'s share at 10.0 mL (%)',W.share10,'7.4'],
   ['we3: 2,026 ÷ 15.0 (kPa)',W.we3,'135.1'],['we5: 142.8 × 14.8 (kPa·mL)',W.we5,'2113'],['we7: 101.3 × 60.0 ÷ 40.0 (kPa)',W.we7,'152'],
   ['we8: 100.0 × 50.0 ÷ 20.0 (kPa)',W.we8,'250'],['we9: 98.0 × 30.0 ÷ 147 (mL)',W.we9,'20.0'],['we10: 14.7 × 0.60 ÷ 0.15 (psi absolute)',W.abs10,'58.8'],
   ['we10: the gauge (psi)',W.gauge10,'44'],['atm(15 m), Houston (kPa)',Ph,'101.1'],['atm(2,057 m), the McDonald Observatory (kPa)',Pm,'78.94'],
   ['the free volume, 1.50 × 101.1 ÷ 78.94 (L)',W.free,'1.92'],['the factor 101.1 ÷ 78.94',W.factor,'1.281'],['inside the taut bag, 101.1 × 1.50 ÷ 1.65 (kPa)',W.held,'91.9'],
   ['the taut bag above the air outside (kPa)',W.above,'13'],['760 mm ÷ 25.4 mm (units)',W.rise,'29.9'],['the discs\' share of the cylinder, full',W.area,'0.087']]);

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,rel)=>Math.abs(a-b)<=rel*Math.abs(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.1's PANEL71): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL73=`window.__panel73=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* a slowdown is nitrogen's real rms at 300 K over its screen rms, to two figures; the screen rms 320 px/s or less (7.1's rule) */
const vrms=(M,t)=>Math.sqrt(3*R*t/(M/1000));
const slowOK=m=>{const s=m.slowdown,b=s/1e9,screen=vrms(MN2,TK)*1e9*m.pxPerNm/s;
  return sigOf(String(b))<=2&&m.slowText===String(b)+' billion'&&Math.abs(screen-m.screenRmsMax)<.11&&screen<=320};
const NB='\u00a0';
const kpa=v=>v+NB+'kPa';

/* ---------- the captions (plan section 4) ---------- */
const CAPS={seal:['A drawing: the arrows show the push you feel.'],trip:['A drawing of the reading\'s trip.'],
  piston:m=>['A model, slowed about '+m.slowText+' times, in a cylinder 12'+NB+'nm long. Particles drawn 2.5 times their real size, and closer than in air. Colors are a code.'],
  lab:['A model of a school lab. Each reading scatters a few tenths of a kPa.'],plot:['The six readings of the syringe model.'],
  jtube:['A drawing to scale: one unit for each of Boyle\'s inches.','Mercury is toxic, so this lesson only draws the J-tube.'],
  boyle:['Pushed slowly, so the air stays at one temperature.'],pump:['Pushed slowly, so the air stays at one temperature.'],
  bag:['A model bag. Air pressures from the U.S. Standard Atmosphere, 1976.','The car keeps it near one temperature.']};
const capOf=(sim,m)=>typeof CAPS[sim]==='function'?CAPS[sim](m):CAPS[sim];

/* ---------- the stages ---------- */
const LIVE={seal:[],trip:[],piston:['full','half','sum'],lab:[],plot:[],jtube:[],boyle:[],pump:[],bag:[]};
const ORDER={seal:['still','push','let'],trip:['hou','drive','top'],piston:['full/still','full','half','sum/still','sum'],
  lab:['v20','v18','v16','v14','v12','v10','tube','v15','v14t'],plot:['pv','pv/curve','inv','inv/fit','tube'],jtube:['start','pour'],
  boyle:['v60','v40','ans'],pump:['start','push','bars'],bag:['hou','free','taut','held']};
const LABV={v20:20,v18:18,v16:16,v14:14,v12:12,v10:10,tube:10,v15:15,v14t:14};
/* [animation, stage, (meta) => [name, pass, info]] */
const STAGES=[];
const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
ORDER.seal.forEach(st=>add('seal',st,m=>{const c=m.cur||{},a=st==='push'?1:0;
  return [`seal ${st}: the plunger ${a?'in to half the barrel':'out'}, the arrows ${st==='push'?'push and the air pushing back (80 px to 160 px)':'none'} at rest, the labels ${JSON.stringify(m.labels)}`,
    m.plunger===a&&m.airShare===(a?.5:1)&&m.innerStart===80&&m.innerHalf===160&&c.a===a&&(st==='push'?c.push>0&&Math.abs(c.inner-160)<.5:c.push==null&&c.inner==null)&&
    m.labels[0]==='finger seals the tip'&&(st!=='push'||m.labels.includes('push')&&m.labels.includes('the air pushes back'))&&(st!=='let'||m.labels.includes('let go'))&&!m.live,m]}));
ORDER.trip.forEach(st=>add('trip',st,m=>{const c=m.cur||{},hou=st==='hou';
  return [`trip ${st}: ${m.place} (${m.height} m), the bag ${m.bagDrawn} L drawn (free ${m.bagFree} L), the chip ${m.chip||'none'}, the word ${m.word||'none'}; taut from ${m.tautHeight} m`,
    m.place===(hou?PL.houston.name:PL.mcdonald.name)&&m.height===(hou?15:2057)&&m.bagDrawn===(hou?1.5:1.65)&&(hou||agrees(m.bagFree,'1.92'))&&c.bagV<=BAG.max+1e-9&&
    m.chip===(hou?null:'car kept near one temperature')&&m.word===({hou:'slack',drive:null,top:'tight'})[st]&&Math.abs(m.tautHeight-W.tautZ)<1&&!m.live,m]}));
ORDER.piston.forEach(st=>add('piston',st,m=>{const c=m.cur||{},full=st==='full/still'||st==='full';
  return [`piston ${st}: ${m.counts.N2} N₂ discs ${m.discPx.N2} px (${m.factor} × ${DN2} nm at ${m.pxPerNm} px/nm) in ${m.boxNm.join(' × ')} nm = ${m.boxPx.join(' × ')} px; area ${(m.area*100).toFixed(1)}% full, ${(m.areaHalf*100).toFixed(1)}% at half; the piston at ${m.pistonEnd} nm; ${m.T} K; slowdown ${m.slowText} (screen ${m.screenRmsMax} px/s); live ${m.live}`,
    m.counts.N2===10&&m.factor===2.5&&m.pxPerNm===66&&eq(m.boxNm,[12,6.2])&&eq(m.boxPx,[792,409.2])&&m.discPx.N2>=60&&agrees(m.area,'0.087')&&Math.abs(m.areaHalf-2*W.area)<.001&&
    m.pistonEnd===(full?12:6)&&m.volumeShare===(full?1:.5)&&m.T===300&&slowOK(m)&&eq(m.captionSentences,['A model, slowed about '+m.slowText+' times, in a cylinder 12'+NB+'nm long.','Particles drawn 2.5 times their real size, and closer than in air.','Colors are a code.'])&&
    m.marks===LIVE.piston.includes(st)&&!!m.live===LIVE.piston.includes(st)&&eq(c.chips,['300'+NB+'K','10 molecules','volume: '+(full?100:50)+'% of full']),m]}));
ORDER.lab.forEach(st=>add('lab',st,m=>{const c=m.cur||{},v=LABV[st],i=VOLS.indexOf(v),tube=st==='tube'||st==='v14t',want=st==='v15'?'?':READ[i];
  return [`lab ${st}: the plunger at ${m.mark} mL (gas ${m.gas} mL), the window "${c.window}", the tube bracket ${!!c.bracket} and label ${!!c.tubeLabel}`,
    m.mark===v&&Math.abs(m.gas-(v+TUBE))<1e-9&&m.reading===want&&c.window===(st==='v15'?'?':roundDp(READ[i],1)+NB+'kPa')&&!c.dashes&&c.bracket===tube&&c.tubeLabel===tube&&
    m.tube===tube&&(m.tubeText===(tube?'the tube: 0.8'+NB+'mL of air the scale leaves out':null)||m.tubeText===(tube?'the tube: 0.8 mL of air the scale leaves out':null))&&m.moveSecs===1.5&&Math.abs(m.dashSecs-1.9)<1e-9&&!m.live,m]}));
ORDER.plot.forEach(st=>add('plot',st,m=>{const c=m.cur||{},line=st==='inv/fit'||st==='tube';
  return [`plot ${st}: the least ring distance ${c.ringMin} px (64 or more), the axes ${c.axis&&c.axis.Lx} × ${c.axis&&c.axis.Ly} px; the curve ${m.curve}, the line ${m.line}${line?', the marker "'+c.markerLabel+'" (an arrowhead, not a ring)':''}; k ${m.k}; fits ${m.fit.slope}/${m.fit.intercept} and ${m.fitTube.slope}/${m.fitTube.intercept}`,
    c.ringMin>=64&&m.curve===(st==='pv/curve')&&m.line===line&&c.line===line&&(line?c.marker&&c.markerLabel===(st==='tube'?'close to zero':'about 8 kPa'):!c.marker&&!c.markerLabel)&&
    agrees(m.k,String(m.k))&&Math.abs(m.k-K)<.5&&m.fit.slope===1876&&m.fit.intercept===8.04&&m.fitTube.slope===2107&&m.fitTube.intercept===.1&&near(c.fit.m,st==='tube'?FITT.m:FIT.m,1e-9)&&near(c.fit.b,st==='tube'?FITT.b:FIT.b,1e-6)&&!m.live,m]}));
ORDER.jtube.forEach(st=>add('jtube',st,m=>{const c=m.cur||{},s=st==='start';
  return [`jtube ${st}: the trapped air ${m.air} units at ${m.P} atm, the open arm ${m.rise} units higher (${c.riseUnits} drawn), P × L ${c.boyle}; the dimension line ${!!c.dimension}`,
    m.air===(s?12:6)&&m.P===(s?1:2)&&m.rise===(s?0:29.9)&&agrees(c.riseUnits||0.0001,s?'0.0001':'29.9')&&Math.abs(c.boyle-12)<=.12&&c.dimension===!s&&m.unitsPerAtm===29.9&&!m.live,m]}));
ORDER.boyle.forEach(st=>add('boyle',st,m=>{const c=m.cur||{},chips=['V₁ = 60.0'+NB+'mL','P₁ = 101.3'+NB+'kPa'].concat(st==='v60'?[]:['V₂ = 40.0'+NB+'mL','P₂ = '+(st==='ans'?'152'+NB+'kPa':'?')]);
  const norm=a=>(a||[]).map(x=>x.replace(/ /g,' ').replace(/\u00a0/g,' '));
  return [`boyle ${st}: the plunger at ${c.mark} mL, the chips ${JSON.stringify(c.chips)}`,c.mark===(st==='v60'?60:40)&&eq(norm(c.chips),norm(chips))&&m.V1===60&&m.P1===101.3&&
    (st==='ans'?agrees(W.we7,'152')&&m.P2===152:true)&&!m.live,m]}));
ORDER.pump.forEach(st=>add('pump',st,m=>{const c=m.cur||{},s=st==='start';
  return [`pump ${st}: ${m.V} L, gauge ${m.gauge}, air ${m.air}, absolute ${m.absolute} psi; the needle ${c.needle}° at ${c.needlePsi} psi, the chip "${c.reading}"; the bar ${m.bar}`,
    m.V===(s?.6:.15)&&m.gauge===(s?0:44.1)&&m.air===14.7&&m.absolute===(s?14.7:58.8)&&Math.abs(c.needlePsi-(s?0:W.gauge10))<=.01*Math.max(1,W.gauge10)&&
    c.reading===(s?'0':'44')+NB+'psi'&&m.bar===(st==='bars')&&c.bar===(st==='bars')&&!m.live,m]}));
ORDER.bag.forEach(st=>add('bag',st,m=>{const c=m.cur||{},hou=st==='hou',inside=st==='hou'||st==='held',out=hou?Ph4:Pm4,inn=hou?Ph4:W.held;
  const ar=c.arrows||[],ratio=inside?ar[2]/ar[0]:null;
  return [`bag ${st}: ${m.place}, the bag ${c.solid?c.V+' L solid':'faded'}${c.free?', the free outline '+c.free+' L':''}, outside ${m.outside} kPa${inside?', inside '+m.inside+' kPa':''}; arrows ${JSON.stringify(ar)} (${(m.arrowPerKPa).toFixed(3)} px per kPa)`,
    m.outside===out&&(inside?Math.abs(m.inside-+roundDp(inn,1))<1e-9:m.inside===null)&&c.arrowsIn===inside&&ar.length===(inside?4:2)&&Math.abs(ar[0]-out*m.arrowPerKPa)<.02&&
    (!inside||Math.abs(ratio-inn/out)<.001)&&(!c.solid||c.V<=BAG.max+1e-9)&&c.solid===(st!=='free')&&(st==='hou'?c.free==null:agrees(c.free,'1.92'))&&!m.live,m]}));
const NO_MARKS=/…|\.\.\./;

module.exports={R,VOLS,TUBE,P0,NOISE,BAG,PL,DN2,CN2,MN2,TK,atm,READ,PV,PVT,INV,INVT,FIT,FITT,K,W,ARITH,plain,roundDp,sigRound,sigOf,agrees,eq,near,contrast,PANEL73,
  vrms,slowOK,NB,kpa,CAPS,capOf,LIVE,ORDER,STAGES,NO_MARKS};
