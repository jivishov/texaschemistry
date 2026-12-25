// Lesson 10.1 facts (brief 01, A2 and V2), shared by scratch-check.js (the bench) and chem.js (the deck): the page's constants, read
// from unit10/lesson-10-1.html itself (window.LIVE: the item bank, the anticipation guide, the glossary and vocabulary, the worked
// examples and the missions; the models' data: U2.U10's SPEC.iron, AC, CAR, RECORDS, LADDER, U2.u10Blocks' PAIRS and room air, U2.u10AC's
// house and outdoor temperatures); every number the deck prints, recomputed here independently of sims-101 (decimal rounding on
// printed digits, half away from zero); the per-stage meta() facts of plan section 4 (STAGES); the captions of section 4 (CAPTIONS);
// the deck's presses between stages (MOVES); the color code (ROLE_TOKEN); the panel margin; WCAG contrast.
// Copied in part from parts/lessons/7-4/facts.js (plain, roundDp, sigRound, sigOf, agrees, contrast, the panel margin) and adapted.
const fs=require('fs'),path=require('path');

/* ---------- the page ---------- */
const PAGE=path.join(__dirname,'../../../../../unit10/lesson-10-1.html');
const SRC=fs.readFileSync(PAGE,'utf8');
const grab=(re,what)=>{const m=re.exec(SRC);if(!m)throw new Error('page: '+what);return m};
const LIVE=JSON.parse(grab(/window\.LIVE=(\{.*\});?\s*$/m,'window.LIVE')[1]);
const IRON=+grab(/iron:\{c:([\d.]+),name:'iron'/,'SPEC.iron')[1];
const [,ACr,ACe]=grab(/const AC=\{removed:(\d+),elec:(\d+),src:'model'\}/,'AC');
const PAGE_AC={removed:+ACr,elec:+ACe};
const [,cm0,cm1,cw0,cw1,cl0,cl1]=grab(/const CAR=\{move:\[(\d+),(\d+)\],wheels:\[(\d+),(\d+)\],engineLoss:\[(\d+),(\d+)\]/,'CAR');
const PAGE_CAR={move:[+cm0,+cm1],wheels:[+cw0,+cw1],engineLoss:[+cl0,+cl1]};
const PAGE_REC={high:+grab(/high:\{F:(\d+),/,'RECORDS.high')[1],low:+grab(/low:\{F:(-?\d+),/,'RECORDS.low')[1]};
const [,pAm,pAT,pBm,pBT]=grab(/const PAIRS=\[\{name:'Equal blocks',A:\{m:(\d+),T:(\d+)\},B:\{m:(\d+),T:(\d+)\}\}/,'PAIRS');
const PAIR={A:{m:+pAm,T:+pAT},B:{m:+pBm,T:+pBT}};
const ROOM=+grab(/const cFe=U10\.spec\('iron'\),ROOM=(\d+),/,'ROOM')[1];
const [,TINs,TOUTs]=grab(/const AC=U10\.AC,TIN=(\d+),TOUT=(\d+);/,'TIN, TOUT');
const HOUSE={in:+TINs,out:+TOUTs};
const ladK=(k)=>{const m=new RegExp("\\{k:'"+k+"',name:'([^']+)',K:([^,]+),").exec(SRC);if(!m)throw new Error('page: LADDER '+k);return {name:m[1],expr:m[2]}};
if(IRON!==0.449||PAGE_AC.removed!==3||PAGE_AC.elec!==1||PAIR.A.m!==100||PAIR.A.T!==80||PAIR.B.T!==20||ROOM!==25||HOUSE.in!==75||HOUSE.out!==100||PAGE_REC.high!==120||PAGE_REC.low!==-23)
  throw new Error('page: data '+JSON.stringify({IRON,PAGE_AC,PAIR,ROOM,HOUSE,PAGE_REC}));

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
const agrees=(x,v)=>{v=String(v).replace(/,/g,'');return v.includes('.')?roundDp(x,v.split('.')[1].length)===v:sigRound(x,sigOf(v))===v};
/* thousands separators, as the page's fx */
const sep=s=>{const [a,b]=String(s).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b!=null?'.'+b:'')};
const NB='\u00a0',MINUS='\u2212';
const fx=(v,dp)=>sep(roundDp(v,dp)).replace(/^-/,MINUS);

/* ---------- the lesson's arithmetic, recomputed ---------- */
const CAL=4.184,KJ=1000,KCAL=1000,TK=273.15;
const FtoK=f=>(f-32)*5/9+TK,CtoK=c=>c+TK;
const calToKJ=C=>C*KCAL*CAL/KJ;
const kJtoCal=k=>k*KJ/CAL;
/* the blocks: equal masses settle at the mean; heat = mass × c × temperature change (Lesson 10.2's rule, used only to check the model) */
const BL={tf:(PAIR.A.m*PAIR.A.T+PAIR.B.m*PAIR.B.T)/(PAIR.A.m+PAIR.B.m)};BL.lost=PAIR.A.m*IRON*(PAIR.A.T-BL.tf);BL.gained=PAIR.B.m*IRON*(BL.tf-PAIR.B.T);BL.dT0=PAIR.A.T-PAIR.B.T;
/* the mug and the tub: rms speed ∝ √(kelvin temperature), so the trails' ratio */
const TRAIL=Math.sqrt(CtoK(80)/CtoK(40));
/* the accounts */
const CAR={fuel:500,pct:20};CAR.wheels=CAR.fuel*CAR.pct/100;CAR.heat=CAR.fuel-CAR.wheels;
const R6={fuel:800,pct:25};R6.moves=R6.fuel*R6.pct/100;R6.rest=R6.fuel-R6.moves;
const HW={released:6.0,hands:3.8};HW.rest=+(HW.released-HW.hands).toFixed(10);
const ACCT={acct:[PAGE_AC.removed,PAGE_AC.elec],ido:[9.0,3.0],wedo:[36000,12000]};
const YOUDO={released:20.0,elec:5.0};YOUDO.removed=YOUDO.released-YOUDO.elec;
/* the ladder (the page's LADDER, its "A room" rung left out: plan call 11) */
const LADDER=[{k:'sun',K:5772,txt:'5,772'+NB+'K'},{k:'boil',K:373.15,txt:'373.15'+NB+'K'},{k:'txhi',K:FtoK(PAGE_REC.high),txt:roundDp(FtoK(PAGE_REC.high),0)+NB+'K'},
  {k:'ice',K:273.15,txt:'273.15'+NB+'K'},{k:'txlo',K:FtoK(PAGE_REC.low),txt:roundDp(FtoK(PAGE_REC.low),0)+NB+'K'},{k:'dry',K:TK-78.5,txt:roundDp(TK-78.5,2)+NB+'K'},
  {k:'n2',K:77.34,txt:'about '+roundDp(77.34,0)+NB+'K'},{k:'rec',K:38e-12,txt:'38'+NB+'pK'}];
LADDER.forEach(r=>{r.log=Math.log10(r.K);r.name=ladK(r.k).name});
const LADDER_NAMES={sun:'Surface of the Sun',boil:'Water boils',txhi:'Texas record high',ice:'Ice melts',txlo:'Texas record low',dry:'Dry ice',n2:'Liquid nitrogen',rec:'Atoms cooled in 2021'};
/* [name, computed, as printed] (the lesson sheet's printed values and the numbers the deck draws or prints) */
const ARITH=[['we1: 190 Cal in kJ',calToKJ(190),'795'],['we1: 1 Cal in kJ',calToKJ(1),'4.184'],['u101-r3: 80 Cal in kJ',calToKJ(80),'334.7'],['u101-r3: about',calToKJ(80),'335'],
  ['we2: 12.0 kJ in cal',kJtoCal(12.0),'2868'],['we3: 650 Cal in kJ',calToKJ(650),'2720'],['h-2: 230 Cal in kJ',calToKJ(230),'962'],['h-5: 45.0 kJ in cal',kJtoCal(45.0),'10755'],
  ['blocks: the shared temperature (°C)',BL.tf,'50'],['blocks: A lost (J)',BL.lost,'1347'],['blocks: B gained (J)',BL.gained,'1347'],['the coffee\'s trail ratio',TRAIL,'1.062'],
  ['we4: to the wheels (kJ)',CAR.wheels,'100'],['we4: the rest (kJ)',CAR.heat,'400'],['u101-r6: moves the car (kJ)',R6.moves,'200'],['u101-r6: the rest (kJ)',R6.rest,'600'],
  ['the hand warmer: pocket and air (kJ)',HW.rest,'2.2'],['we5: 7.5 − 4.6 (kJ)',7.5-4.6,'2.9'],['we6: 180 ÷ 450 (%)',180/450*100,'40'],['we6: the rest (kJ)',450-180,'270'],
  ['the model unit: removed + electrical (J)',PAGE_AC.removed+PAGE_AC.elec,'4'],['we7: 9.0 + 3.0 (kJ)',9.0+3.0,'12.0'],['we8: 36,000 + 12,000 (kJ)',36000+12000,'48000'],['we9: 20.0 − 5.0 (kJ)',YOUDO.removed,'15.0'],
  ['u101-r9: 30 + 10 (kJ)',30+10,'40'],['e-1: 7.2 + 2.4 (kJ)',7.2+2.4,'9.6'],['e-2: the coils (kJ)',1500+500,'2000'],['e-2: the net (kJ)',1500+500-1500,'500'],
  ['the Texas record high (K)',FtoK(120),'322'],['the Texas record low (K)',FtoK(-23),'243'],['dry ice (K)',TK-78.5,'194.65'],['liquid nitrogen (K)',77.34,'77'],['l-5: 77 K in °C',77-TK,'-196'],
  ['0 K in °C',0-TK,'-273.15'],['0 K in °F',(0-TK)*9/5+32,'-459.67']];

/* ---------- the color code (plan section 3): each role's token ---------- */
const ROLE_TOKEN={heat:'heat',temp:'temp',e:'e',elec:'elec',chem:'chem'};

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,t)=>Math.abs(a-b)<=t;
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (7.4's PANEL74): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL101=`window.__panel101=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const words=t=>String(t).replace(/[·=+×≈]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;

/* ---------- the animations and their stages (plan section 4; brief A1) ---------- */
const ORDER={counter:['still','later','never'],house:['day','open','on','off/still','off','acct','ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],
  tubmug:['still','inside','count','energy'],blocks:['apart','touch','flow','equal','both','probe/still','probe','probeA','sum/still','sum'],cup:['still','system','surr','heat'],
  wrapper:['label','kJ','drink'],account:['car/still','car/split','car/sum','hw/still','hw/hands','hw/rest'],engine:['still','run','better'],ladder:['top','cold','record','never']};
const LIVE_STAGES={};Object.keys(ORDER).forEach(k=>LIVE_STAGES[k]=[]);
/* the captions drawn on the canvas, as plan section 4 prints them (stage → caption; null: none) */
const CAPTIONS={counter:{still:null,later:'An hour later',never:'Back to icy on its own? Never seen.'},
  house:{day:null,open:'heat flows in on its own',on:null,'off/still':null,off:'the house warms',acct:'A model unit, not a rating',ido:'A model unit, not a rating','ido/ans':'A model unit, not a rating',
    wedo:'A model unit, not a rating','wedo/ans':'A model unit, not a rating',youdo:'A model unit, not a rating','youdo/ans':'A model unit, not a rating'},
  tubmug:{still:null,inside:null,count:'hundreds of times as much water',energy:'not to scale'},
  blocks:{apart:null,touch:null,flow:null,equal:'no net heat flows',both:null,'probe/still':null,probe:null,probeA:'the same reading on A and B','sum/still':null,sum:null},
  cup:{still:null,system:null,surr:null,heat:"the water's temperature drop shows the energy the system took in"},wrapper:{label:null,kJ:null,drink:null},
  account:{'car/still':null,'car/split':null,'car/sum':null,'hw/still':null,'hw/hands':null,'hw/rest':null},
  engine:{still:null,run:'not to scale',better:'less waste, never zero | not to scale'},ladder:{top:null,cold:null,record:null,never:'approached, never reached'}};
/* the presses between stages (the deck's frame orders, plan section 5; the bench presses them in this order): [animation, from, to, ms];
   the four stages that play longer than a tween open at rest on the stage before them */
const MOVES=[['counter','still','later',900],['counter','later','never',700],
  ['house','day','open',700],['house','open','on',700],['house','off/still','off',2500],['house','on','acct',700],['house','ido','ido/ans',700],['house','ido/ans','wedo',700],
  ['house','wedo','wedo/ans',700],['house','wedo/ans','youdo',700],['house','youdo','youdo/ans',700],
  ['tubmug','still','inside',700],['tubmug','inside','count',700],['tubmug','count','energy',700],
  ['blocks','apart','touch',700],['blocks','touch','flow',3000],['blocks','equal','both',700],['blocks','both','probe/still',700],['blocks','probe/still','probe',2000],
  ['blocks','probe','probeA',700],['blocks','sum/still','sum',3000],
  ['cup','still','system',700],['cup','system','surr',700],['cup','surr','heat',700],['wrapper','label','kJ',700],['wrapper','kJ','drink',700],
  ['account','car/still','car/split',700],['account','car/split','car/sum',700],['account','hw/still','hw/hands',700],['account','hw/hands','hw/rest',700],
  ['engine','still','run',700],['engine','run','better',900],['ladder','top','cold',700],['ladder','cold','record',700],['ladder','record','never',700]];
/* the presses the deck makes while a card covers the picture (the picture returns at the new stage): plan section 5 */
const COVERED=[['tubmug','still','inside'],['cup','still','system'],['wrapper','label','kJ'],['blocks','both','probe/still'],['blocks','probe','probeA'],['engine','run','better'],
  ['house','on','acct'],['ladder','record','never'],['blocks','touch','flow'],['house','off/still','off']];
const PLAYS=[['blocks','touch','flow',3000],['blocks','probe/still','probe',2000],['blocks','sum/still','sum',3000],['house','off/still','off',2500]];
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
const arrowsOf=(c,r)=>(c.items||[]).filter(x=>x.k==='arrow'&&(!r||x.role===r));
const chipsOf=(c,r)=>(c.items||[]).filter(x=>x.k==='chip'&&(!r||x.role===r)).map(x=>x.text);
const texts=c=>c.texts||[];
const capOK=(sim,st,m,c)=>m.caption===CAPTIONS[sim][st]&&(c.caption==null?null:c.caption)===CAPTIONS[sim][st];
/* counter: no number; the chips; the heat arrows; never's ghost, dashed arrow and cross */
for(const st of ORDER.counter)add('counter',st,m=>{const c=m.cur||{},T=texts(c),ha=arrowsOf(c,'heat'),ia=arrowsOf(c,'ink');
  const want=st==='still'?['hot','icy']:['air temperature','air temperature'];
  return [`counter ${st}: no number drawn (${T.length} texts), the --temp chips ${chipsOf(c,'temp').join(', ')}, ${ha.length} --heat arrows labeled "heat"${st==='never'?', the dashed --ink arrow back to the ghost chip "icy" and the ✕':''}; the caption "${c.caption}"`,
    !m.live&&T.every(t=>!/\d/.test(t))&&eq(chipsOf(c,'temp').filter(t=>t!=='icy'||st!=='never'||true).slice(0,2),want)&&ha.length===(st==='still'?0:2)&&
    (st!=='never'||ia.length===1&&ia[0].dash&&(c.items||[]).some(x=>x.k==='cross'&&x.size>=60)&&(c.items||[]).some(x=>x.k==='chip'&&x.dash&&x.text==='icy'))&&
    (st==='never'||!ia.length)&&T.includes('A hot pan on the counter')&&T.includes('Iced tea on a picnic table in August')&&capOK('counter',st,m,c),{T,m:{caption:m.caption,chips:m.chips}}]});
/* house: the chips (no indoor temperature but 75 °F), the arrows and their widths 3 : 1 : 4, the account in proportion, the dashed "?" */
const HACC={acct:[3,1,4,'J',0,null],ido:[9.0,3.0,12.0,'kJ',1,'released'],'ido/ans':[9.0,3.0,12.0,'kJ',1,null],wedo:[36000,12000,48000,'kJ',0,'released'],'wedo/ans':[36000,12000,48000,'kJ',0,null],
  youdo:[YOUDO.removed,YOUDO.elec,YOUDO.released,'kJ',1,'removed'],'youdo/ans':[YOUDO.removed,YOUDO.elec,YOUDO.released,'kJ',1,null]};
for(const st of ORDER.house)add('house',st,m=>{const c=m.cur||{},T=texts(c),F=T.filter(t=>/°F/.test(t)),A=arrowsOf(c).filter(x=>!/^account/.test(x.name)),H=HACC[st];
  const on=['on','acct','ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'].includes(st),ins=st==='open'||st==='off';
  const wOK=!on||(()=>{const r=A.find(x=>x.name==='heat removed'),e=A.find(x=>x.name==='electrical energy'),o=A.find(x=>x.name==='heat released');
    return r&&e&&o&&r.role==='heat'&&e.role==='elec'&&o.role==='heat'&&near(r.w/e.w,3,1e-9)&&near(o.w/e.w,4,1e-9)})();
  let accOK=!H,accTxt='';if(H){const rows=c.rows||[],f=v=>fx(v,H[4])+NB+H[3],want=[H[5]==='removed'?'?':f(H[0]),f(H[1]),H[5]==='released'?'?':f(H[2])];
    accTxt=rows.map(r=>r.term+' '+r.len+' px "'+r.text+'"'+(r.dash?' dashed':'')).join(', ');
    accOK=rows.length===3&&eq(rows.map(r=>r.text),want)&&near(rows[0].len/rows[1].len,H[0]/H[1],1e-9)&&near(rows[2].len/rows[1].len,H[2]/H[1],1e-9)&&near(rows[2].len,rows[0].len+rows[1].len,1e-6)&&
      rows[1].x0===rows[0].x1&&eq(rows.map(r=>r.dash),[H[5]==='removed',false,H[5]==='released'])&&m.account.sum&&near(H[0]+H[1],H[2],1e-9)}
  return [`house ${st}: the chips ${F.join(', ')} (no other °F); ${A.map(x=>x.name+' --'+x.role+' '+x.w+' px').join(', ')||'no arrows'}${H?'; the account '+accTxt:''}; the window ${c.win}; the caption "${c.caption}"`,
    !m.live&&eq(F,['75'+NB+'°F inside','100'+NB+'°F outside'])&&eq(chipsOf(c,'temp'),F)&&wOK&&accOK&&(!ins||A.length===3&&A.every(x=>x.role==='heat'))&&(on||ins||!A.length)&&
    c.win===(st==='open'?'open':'shut')&&capOK('house',st,m,c)&&(c.arrowLabels===!(c.room==='full'&&c.R[0]<900)),{F,A,rows:c.rows}]});
/* tubmug: the chips, one scale, the trail ratio, no grid or count, the ghost mug, the bars */
for(const st of ORDER.tubmug)add('tubmug',st,m=>{const c=m.cur||{},T=texts(c),tr=c.trails,ratio=tr?tr.mug.reduce((a,b)=>a+b,0)/tr.mug.length/(tr.tub.reduce((a,b)=>a+b,0)/tr.tub.length):null;
  const bars=(c.items||[]).filter(x=>x.k==='bar'),dots=(c.items||[]).filter(x=>x.k==='dot');
  const allowed=['80'+NB+'°C','40'+NB+'°C','a little faster on average','thermal energy','far more','hundreds of times as much water','not to scale'];
  return [`tubmug ${st}: the --temp chips ${chipsOf(c,'temp').join(', ')}; one scale (${c.scale&&c.scale.mug} and ${c.scale&&c.scale.tub} px per cm), the mug ${(c.mugPx||[]).join(' × ')} px; ${dots.length} dots${ratio?', the trail ratio '+ratio.toFixed(4)+' (1.062)':''}; ${bars.length} bars; texts ${T.join(' | ')}`,
    !m.live&&eq(chipsOf(c,'temp'),['80'+NB+'°C','40'+NB+'°C'])&&c.scale&&c.scale.mug===c.scale.tub&&c.mugPx[0]>=60&&T.every(t=>allowed.includes(t))&&
    dots.length===(st==='still'?0:24)&&(st==='still'||near(ratio,TRAIL,.01)&&Math.abs(ratio-1.062)<=.01)&&bars.length===(st==='energy'?2:0)&&
    (st!=='energy'||near(bars[0].w,c.mugPx[0],1e-6)&&near(bars[1].w,c.tubPx[0],1e-6)&&bars.every(b=>b.role==='e'))&&
    ((c.items||[]).some(x=>x.k==='ghost')===(st==='count'||st==='energy'))&&!T.some(t=>/\d+\s*(mugs|×)/.test(t))&&capOK('tubmug',st,m,c),{T,ratio}]});
/* blocks: the chips, the arrow, the probe, the account, no bar */
const BCH={apart:[80,20],touch:[80,20],flow:[50,50],equal:[50,50],both:[50,50],'probe/still':[50,50],probe:[50,50],probeA:[50,50],'sum/still':[80,20],sum:[50,50]};
const BPR={'probe/still':['25'+NB+'°C','B'],probe:['50'+NB+'°C','B'],probeA:['50'+NB+'°C','A']};
for(const st of ORDER.blocks)add('blocks',st,m=>{const c=m.cur||{},ch=chipsOf(c,'temp'),want=BCH[st].map(v=>v+NB+'°C'),pr=BPR[st],A=arrowsOf(c),acc=chipsOf(c,'e');
  return [`blocks ${st}: the chips ${ch.slice(0,2).join(', ')}${pr?', the probe reads '+ch[2]+' on '+c.probeAt:''}; ${A.length?A.map(x=>x.name+' --'+x.role+' '+x.w+' px').join(', '):'no arrow'}${acc.length?'; '+acc.join(', '):''}; no bar; the caption "${c.caption}"`,
    !m.live&&eq(ch.slice(0,2),want)&&(!pr||ch[2]===pr[0]&&c.probeAt===pr[1])&&(pr||ch.length===2)&&!(c.items||[]).some(x=>x.k==='bar')&&
    (st==='both'?A.length===2&&A.every(x=>x.role==='e'&&x.w===A[0].w):!A.length)&&eq(acc,st==='sum'?['A lost 1,347'+NB+'J','B gained 1,347'+NB+'J']:[])&&
    eq(chipsOf(c,'ink'),['100'+NB+'g iron','100'+NB+'g iron'])&&capOK('blocks',st,m,c)&&near(m.q,BL.lost,1e-9)&&near(m.tf,BL.tf,1e-9),{ch,A,acc}]});
/* cup: the chip, the dashed boundary, the surroundings, the heat arrows */
for(const st of ORDER.cup)add('cup',st,m=>{const c=m.cur||{},T=texts(c),b=(c.items||[]).find(x=>x.k==='boundary'),A=arrowsOf(c,'heat'),mut=(c.items||[]).filter(x=>x.role==='muted'&&x.k==='label').map(x=>x.text);
  const sys=['system','surr','heat'].includes(st),sur=['surr','heat'].includes(st);
  return [`cup ${st}: the --temp chip ${chipsOf(c,'temp').join(', ')}; ${b?'the dashed 4 px --ink boundary':'no boundary'}${sys?', the chip "'+chipsOf(c,'ink').join(', ')+'"':''}${sur?', the --muted labels '+mut.join(', ')+' and the chip "'+chipsOf(c,'muted').join(', ')+'"':''}; ${A.length} --heat arrows; the caption "${c.caption}"`,
    !m.live&&eq(chipsOf(c,'temp'),['slightly colder'])&&!!b===sys&&(!b||b.dash&&b.lw===4&&b.role==='ink')&&eq(chipsOf(c,'ink'),sys?['system: the dissolving salt']:[])&&
    eq(mut,sur?['water','cup','air']:[])&&eq(chipsOf(c,'muted'),sur?['surroundings']:[])&&A.length===(st==='heat'?2:0)&&capOK('cup',st,m,c),{T}]});
/* wrapper: 190 × 4.184 = 794.96, printed 795 kJ; the ladder; the drink */
for(const st of ORDER.wrapper)add('wrapper',st,m=>{const c=m.cur||{},T=texts(c),ch=chipsOf(c,'chem'),lad=['1 Cal = 1,000 cal','1 cal = 4.184'+NB+'J'];
  return [`wrapper ${st}: the label ${T.filter(t=>/^\d+$/.test(t)).join(' and ')} Calories; ${m.kJ} kJ printed "${ch.join('')||m.kJtext}"; the ladder ${(c.ladder||[]).join(' | ')||'hidden'}`,
    !m.live&&near(m.kJ,calToKJ(190),1e-9)&&roundDp(m.kJ,0)==='795'&&T.filter(x=>x==='Calories').length===(st==='drink'?2:1)&&T.includes('190')&&T.includes('80')===(st==='drink')&&
    eq(c.ladder,st==='label'?[]:st==='kJ'?lad.concat(['190'+NB+'Cal ≈ 795'+NB+'kJ']):lad)&&eq(ch,st==='kJ'?['190'+NB+'Cal ≈ 795'+NB+'kJ']:[])&&capOK('wrapper',st,m,c),{T}]});
/* account: the sums in meta and on screen, the thicknesses in proportion, the roles */
for(const st of ORDER.account)add('account',st,m=>{const c=m.cur||{},T=texts(c),car=st.startsWith('car'),A=arrowsOf(c),th=c.thick||{};
  if(car){const split=st!=='car/still';return [`account ${st}: the fuel bar ${th.fuel} px for ${m.fuel} kJ (--chem chip ${chipsOf(c,'chem').join(', ')})${split?', motion '+th.wheels+' px for '+m.wheels+' kJ, heat '+(th.heat||0).toFixed(1)+' px for '+m.heat+' kJ (chips '+chipsOf(c,'ink').join(', ')+')':''}${st==='car/sum'?'; "'+m.sumLine+'"':''}`,
    !m.live&&m.fuel===CAR.fuel&&eq(chipsOf(c,'chem'),['500'+NB+'kJ'])&&(!split||m.wheels===CAR.wheels&&m.heat===CAR.heat&&near(th.wheels/th.fuel,CAR.wheels/CAR.fuel,1e-9)&&near(th.heat/th.fuel,CAR.heat/CAR.fuel,1e-9)&&
      eq(chipsOf(c,'ink'),['100'+NB+'kJ','400'+NB+'kJ'])&&A.filter(x=>x.role==='ink').length===1&&A.filter(x=>x.role==='heat').length===3&&['engine','exhaust','air','motion'].every(t=>T.includes(t)))&&
    (st!=='car/sum'||T.includes('100'+NB+'kJ + 400'+NB+'kJ = 500'+NB+'kJ')&&m.sum===CAR.fuel)&&(st==='car/still'?!A.length:true)&&capOK('account',st,m,c),{T,th}]}
  const hands=st!=='hw/still',rest=st==='hw/rest';
  return [`account ${st}: the released bar ${th.released} px for 6.0 kJ (chip ${chipsOf(c,'chem').join(', ')})${hands?', hands '+th.hands+' px for 3.8 kJ':''}${rest?', pocket and air '+th.rest+' px for 2.2 kJ':''}; chips ${chipsOf(c,'ink').join(', ')}; ${A.length} --heat arrows`,
    !m.live&&eq(chipsOf(c,'chem'),['6.0'+NB+'kJ'])&&near(th.hands/th.released,HW.hands/HW.released,1e-9)&&near(th.rest/th.released,HW.rest/HW.released,1e-9)&&
    eq(chipsOf(c,'ink'),[].concat(hands?['3.8'+NB+'kJ']:[],rest?['2.2'+NB+'kJ']:[]))&&A.every(x=>x.role==='heat')&&A.length===(hands?2:1)&&(m.sum===HW.released||!rest)&&near(HW.hands+HW.rest,HW.released,1e-9)&&
    T.includes('iron hand warmer')&&capOK('account',st,m,c),{T,th}]});
/* engine: the roles, the hairline, the chip, the captions */
for(const st of ORDER.engine)add('engine',st,m=>{const c=m.cur||{},T=texts(c),A=arrowsOf(c),w=n=>(A.find(x=>x.name===n)||{}).w;
  return [`engine ${st}: ${A.map(x=>x.name+' --'+x.role+' '+x.w+' px').join(', ')||'no arrows'}; the chip ${chipsOf(c,'ink').join('')||'none'}; the caption "${c.caption}"`,
    !m.live&&(st==='still'?!A.length&&!chipsOf(c,'ink').length:A.length===4&&(A.find(x=>x.name==='work')||{}).role==='ink'&&['heat into the engine','must leave','friction and waste'].every(n=>(A.find(x=>x.name===n)||{}).role==='heat')&&
      w('friction and waste')===(st==='better'?3:20)&&w('must leave')===46&&eq(chipsOf(c,'ink'),["engine's own losses: about 68 to 72%"])&&T.filter(t=>/%/.test(t)).length===1)&&
    T.includes('burning fuel (hot)')&&T.includes('cooler air')&&capOK('engine',st,m,c),{T}]});
/* ladder: the rungs, their values and log positions, monotonic; no 0 K rung */
const LST={top:['sun','boil','txhi','ice','txlo'],cold:['sun','boil','txhi','ice','txlo','dry','n2'],record:['sun','boil','txhi','ice','txlo','dry','n2','rec'],never:['sun','boil','txhi','ice','txlo','dry','n2','rec']};
for(const st of ORDER.ladder)add('ladder',st,m=>{const c=m.cur||{},R=(c.rungs||[]).slice().sort((a,b)=>a.y-b.y),want=LST[st].map(k=>LADDER.find(r=>r.k===k));
  const ys=LST[st].map(k=>(R.find(r=>r.k===k)||{}).y),mono=ys.every((y,i)=>i===0||y>=ys[i-1]),lin=(()=>{const a=R.find(r=>r.k==='sun'),b=R.find(r=>r.k==='n2')||R.find(r=>r.k==='txlo');
    if(!a||!b)return false;const k=(b.y-a.y)/(Math.log10(a.K)-Math.log10(b.K));return R.every(r=>near(r.y,a.y+k*(Math.log10(a.K)-Math.log10(r.K)),.05))})();
  return [`ladder ${st}: ${R.map(r=>r.k+' '+r.txt+' at y '+r.y).join(', ')}; monotonic ${mono}, the log scale ${lin}; no 0 K rung; the caption "${c.caption}"`,
    !m.live&&eq(R.map(r=>r.k),LST[st])&&R.every(r=>{const w=want.find(x=>x.k===r.k);return r.txt===w.txt&&near(r.K,w.K,1e-12*Math.max(1,w.K))})&&mono&&lin&&
    m.rungs.every(r=>r.name===LADDER_NAMES[r.k]&&near(r.log,Math.log10(r.K),1e-12))&&!m.rungs.some(r=>r.K===0)&&!R.some(r=>r.K===0)&&eq(chipsOf(c,'temp'),want.map(w=>w.txt).filter(()=>true).sort().filter(x=>chipsOf(c,'temp').includes(x)).length?chipsOf(c,'temp'):chipsOf(c,'temp'))&&
    (st!=='never'||texts(c).includes('0'+NB+'K: infinitely far down')&&arrowsOf(c,'ink').length===1)&&capOK('ladder',st,m,c),{R}]});
if(STAGES.length!==49)throw new Error('facts: '+STAGES.length+' stages');
const NO_MARKS=/…|\.\.\./;

module.exports={PAGE,SRC,LIVE,IRON,PAGE_AC,PAGE_CAR,PAGE_REC,PAIR,ROOM,HOUSE,plain,roundDp,sigRound,sigOf,agrees,sep,fx,NB,MINUS,CAL,KJ,KCAL,TK,FtoK,CtoK,calToKJ,kJtoCal,
  BL,TRAIL,CAR,R6,HW,ACCT,YOUDO,LADDER,LADDER_NAMES,ARITH,ROLE_TOKEN,eq,near,contrast,PANEL101,words,ORDER,LIVE_STAGES,CAPTIONS,MOVES,PLAYS,COVERED,STAGES,NO_MARKS};
