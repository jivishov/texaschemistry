// Lesson 1.2: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), read here independently of sims-12
// from the reading itself (unit1/reading-1-2.html): COL and RAD (the particle model's colors and radii), SAMPLES (the four samples'
// names, kinds and evenness), SDAYS (dish A's masses and dish B's nail on days 1, 4 and 8), the dishes' code (the dish's radius and wall,
// the seawater's levels over its base, so its depths 5.5 and 2.7 mm), PART and MIX (the separator's parts and mixtures), the separator's
// lines, GLOSS and ITEMS, each evaluated from the page's own source in a sandbox; the plan's own words (captions, tags, chips, labels,
// headings; revision 2, sections 3 and 4) written here once, each with its source; the deck's particle counts (cut to fit, reported).
// Pattern copied from parts/lessons/1-1/facts.js (block, evalIn, the contrast rule, the panel-margin probe, peak), adapted; lessons
// never import each other.
const fs=require('fs'),path=require('path'),vm=require('vm');
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit1/reading-1-2.html'),'utf8');
const NB='\u00a0',nb=s=>String(s).replace(/&nbsp;/g,' ').replace(/\u00a0/g,' ').replace(/\u2009/g,' ');
const strip=s=>nb(String(s).replace(/<\/?(p|br|li|td|th|tr|div)\b[^>]*>/g,' ').replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
/* one constant of the page's script: from "const NAME=" to the first line that closes it */
function block(name,end){const i=READ.indexOf('\nconst '+name+'=');if(i<0)throw new Error('reading: no '+name);const j=READ.indexOf(end,i);if(j<0)throw new Error('reading: '+name+' not closed');return READ.slice(i+1,j+end.length)}
function evalIn(src,names,extra){const ctx=Object.assign({NB,window:{}},extra||{});vm.createContext(ctx);vm.runInContext(src+'\n;this.__out={'+names.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':window.'+n).join(',')+'};',ctx);return ctx.__out}

/* the particle model: colors and radii (pm) */
const COL=evalIn(block('COL','};'),['COL']).COL,RAD=evalIn(block('RAD','};'),['RAD']).RAD;
/* the four samples: name, kinds of particle, the same all through */
const SAMPLES=evalIn(block('SAMPLES','}];'),['SAMPLES']).SAMPLES.map(x=>({n:x.n,name:x.name,kinds:x.kinds,even:x.even}));
/* the two dishes */
const SDAYS=evalIn(block('SDAYS','}];'),['SDAYS']).SDAYS.map(d=>({n:nb(d.n),a:nb(d.a),nail:nb(d.nail)}));
/* the dishes' code: R and H of the dish, the glass's wall and base, the water's levels on the three days (over the base) */
const DISHSRC=(()=>{const i=READ.indexOf('\nfunction dishes(day)');if(i<0)throw new Error('reading: no dishes()');const s=READ.slice(i,READ.indexOf('\nfunction ',i+10));
  const m=/AX=-75,BX=75,R=(\d+),H=(\d+)/.exec(s),g=/glass\(AX,0,R,H,\{wall:([\d.]+),base:([\d.]+)\}\)/.exec(s),l=/const lvl=\[([\d.,]+)\]\[day\]/.exec(s),c=/50\.0 g of seawater is about 49 mL, ([\d.]+) mm deep in this dish; 26\.0 g is about ([\d.]+) mm deep/.exec(s);
  if(!m||!g||!l||!c)throw new Error('reading: the dishes code');const base=+g[2],lvl=l[1].split(',').map(Number);
  return {R:+m[1],H:+m[2],wall:+g[1],base,lvl,depth:lvl.map(v=>v?Math.round((v-base)*10)/10:0),comment:[+c[1],+c[2]]}})();
/* the separator */
const SEP=evalIn(block('PART','};')+'\n'+block('MIX','};'),['PART','MIX']);const PART=SEP.PART,MIX=SEP.MIX;
const SEPLINES=['The magnet pulls out the iron filings. Iron is magnetic; sand, salt and water are not.','Nothing moves. None of the parts left is magnetic.',
  'This method needs a liquid, and no water is left.','Everything passes through the paper. Dissolved salt particles are far smaller than the holes in the paper.',
  'Filtration: solids stay on the paper','Evaporation: the water leaves as a gas','That works, but it adds a step: used first, the magnet takes the iron out while everything is still in the beaker.'];
/* the glossary and the bank */
const PAGE=(()=>{const w={};const ctx={window:w};vm.createContext(ctx);
  const run=(start,end)=>{let i=0,n=0;for(;;){const a=READ.indexOf(start,i);if(a<0)break;const b=READ.indexOf(end,a);if(b<0)throw new Error('reading: '+start.trim()+' not closed');vm.runInContext(READ.slice(a,b+end.length),ctx);i=b;n++}if(!n)throw new Error('reading: no '+start.trim())};
  run('\nwindow.GLOSS=Object.assign(','\n});');run('\nwindow.ITEMS=(window.ITEMS||[]).concat([','\n]);');return w})();
const GLOSS=PAGE.GLOSS,ITEMS=PAGE.ITEMS;
const ITEM=id=>{const x=ITEMS.find(i=>i.id===id);if(!x)throw new Error('reading: no item '+id);return {q:strip(x.q),opts:x.opts.map(([t,r,f])=>({t:strip(t),right:!!r,fb:strip(f)}))}};

/* ---------- checks of the reading's own data (a changed reading fails here, before any deck check) ---------- */
const want=(n,c)=>{if(!c)throw new Error('facts: the reading changed: '+n)};
want('COL',COL.O==='#ff3020'&&COL.H==='#e8e8e8'&&COL.Na==='#ab5cf2'&&COL.Cl==='#35c635'&&COL.Cu==='#c87533'&&COL.Fe==='#8a8f96'&&COL.Si==='#d8b26a');
want('RAD',RAD.H===36&&RAD.O===58&&RAD.Si===66&&RAD.Na===70&&RAD.Cl===88&&RAD.Fe===96&&RAD.Cu===100);
want('SAMPLES',SAMPLES.map(x=>x.name+':'+x.kinds+':'+x.even).join()==='Copper:1:yes,Water:1:yes,Salt water:3:yes,Sand in water:2:no');
want("SDAYS",SDAYS.map(d=>d.n+':'+d.a+':'+d.nail).join()==='Day 1:50.0 g:gray and shiny,Day 4:26.0 g:orange-brown spots,Day 8:1.8 g:flaky orange-brown coat');
want('the dishes code',DISHSRC.R===55&&DISHSRC.H===16&&DISHSRC.depth.join()==='5.5,2.7,0'&&DISHSRC.comment.join()==='5.5,2.7');
want('PART and MIX',MIX.sea.n==='Sand, salt and water'&&MIX.yard.n==='Iron filings, sand, salt and water'&&PART.iron.n==='iron filings'&&PART.iron.mag===1);
want('the separator lines',SEPLINES.every(t=>READ.includes(t.replace(/'/g,"'"))||strip(READ).includes(t)));

/* ---------- the lesson's numbers and words on the canvas ---------- */
/* the particle scale (plan section 4, the painter): H = 60 px across, every element at RAD's ratio; the deck's two unnamed kinds */
const PK=30/RAD.H,RPX=e=>RAD[e]*PK,AB={A:57,B:66},ABPX=k=>AB[k]*PK,HOH=104.5;
const NAME={O:'oxygen',H:'hydrogen',Na:'sodium',Cl:'chlorine',Cu:'copper',Fe:'iron',Si:'silicon'};
/* the captions (plan section 3; calls 10 and 13) */
const CAPS={part:'A particle model. Real particles are far smaller and far more numerous. The colors are a code.',
  two:'A particle model. Real particles are far smaller and far more numerous. The two colors are two kinds of atom.',
  dish:'Fictional classroom data. Seawater is about 3.5% salt by mass.',look:'A drawing of a test. Nothing is tasted.',lab:'A drawing of a lab setup.',dist:'A diagram of distillation.'};
/* boxes (plan section 4 item 3): headings, keys, the readouts (SAMPLES), the limit chips */
const BOX={copper:{head:'Copper',key:['copper'],sample:0},water:{head:'Water',key:['oxygen','hydrogen'],sample:1},salt:{head:'Table salt',key:['sodium','chlorine']},
  saltwater:{head:'Salt water',key:['oxygen','hydrogen','sodium','chlorine'],sample:2},sand:{head:'Sand in water',key:['silicon','oxygen','hydrogen'],sample:3},mixAB:{head:null,key:[]}};
const LIMS=[['lSize','drawn far too big'],['lNumber','far too few'],['lColor','the colors are a code'],['lMotion','held still']];
/* the deck's counts (plan section 4 allows a cut to fit, reported): particles and atoms per boxes picture */
const COUNTS={copper:[1,6],water:[5,15],salt:[1,6],saltwater:[6,14],sand:[3,14],mixAB:[12,12]};
/* dishes (plan section 4 item 2) */
const DAYN={1:0,4:1,8:2},SPOTS={1:0,4:6,8:22};
const DISHP={pA1:{dish:'A',day:1},pA4:{dish:'A',day:4},pA8:{dish:'A',day:8},pB1:{dish:'B',day:1},pB4:{dish:'B',day:4},pB8:{dish:'B',day:8}};
/* look (item 4) */
const LOOK={clear:{tags:['seen: clear and the same all through'],guess:null},guess:{tags:['seen: clear and the same all through'],guess:'a guess: both are pure water'},
  dried:{tags:['seen: white salt left','seen: nothing left'],guess:null}};
/* separate (item 5) */
const SEPS={mix:{tags:[],labels:['salt water','iron filings','sand'],cap:'lab',no:['filingsOnPoles']},magnet:{tags:['magnet: iron is magnetic'],labels:['salt water','sand'],cap:'lab'},
  pour:{tags:[],labels:[],cap:'lab'},filter:{tags:['on the paper: sand','through the paper: salt water'],labels:[],cap:'lab'},evap:{tags:[],labels:[],cap:'lab'},
  evapDone:{tags:['stays: salt','lost to the air: water'],labels:[],cap:'lab'},distill:{tags:[],labels:['flask','condenser','water out','cold water in','second flask'],cap:'dist'},
  distilled:{tags:['stays: salt','collected: water'],labels:['flask','condenser','water out','cold water in','second flask'],cap:'dist'}};
const GEO={mix:['magnet'],magnet:['magnet'],pour:['filter'],filter:['filter'],evap:['rig'],evapDone:['rig'],distill:['distill'],distilled:['distill']};
/* plan (item 6): the mixtures from MIX (first letter lower case on the canvas), the steps, the jars */
const low=s=>s[0].toLowerCase()+s.slice(1),M1=low(MIX.sea.n),M2=low(MIX.yard.n);
const PLANS={ido:{mix:M1,steps:[],jars:[]},ido1:{mix:M1,steps:['filter'],jars:['sand']},ido2:{mix:M1,steps:['filter','distill'],jars:['sand','water','salt']},
  wedo:{mix:M2,steps:[],jars:[]},wedo1:{mix:M2,steps:['magnet','filter','distill'],jars:['iron filings','sand','water','salt']},
  youdo:{mix:M1,steps:['?','?'],jars:[],goal:'only the salt'},youdo1:{mix:M1,steps:['filter','evaporate'],jars:['sand','salt'],goal:'only the salt',lost:'the water is lost'}};
/* the plays (section 4): from, length (ms) */
const PLAYS={'snack:hot':['start',2000],'dishes:bare8':['bare1',2000],'dishes:day4':['day1',1800],'dishes:day8':['day4',1800],'dishes:pA4':['pA1',2000],'dishes:pA8':['pA4',2000],
  'dishes:pB4':['pB1',1800],'dishes:pB8':['pB4',2000],'look:dried':['guess',2000],'separate:magnet':['mix',2200],'separate:filter':['pour',2000],'separate:evapDone':['evap',2000],
  'separate:distilled':['distill',2500]};
/* the deck's other forward changes (plan section 5: the checks and the jumps between stages that are not neighbours) */
const EXTRA=[['dishes','pA8','day8'],['dishes','day8','pB1'],['dishes','pB8','day8'],['dishes','modelA','modelB'],['dishes','modelB','modelA0'],['boxes','salt','water'],
  ['boxes','saltwater','lSize'],['boxes','lMotion','saltwater'],['separate','distilled','evap'],['boxes','sandR','mixAB'],['plan','ido2','wedo'],['plan','wedo1','youdo']];

/* ---------- contrast (WCAG) ---------- */
function lum(h){const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]}
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel-margin probe (1.1's PANEL11, copied): the closest label or shape to the panel's border, from the layout audit's records */
const PANEL12=`window.__panel12=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the peak speed of a play's moving points, from meta().motion (each paint's time and points) */
function peak(M){let p=0,at=null;if(!M||M.length<3)return {peak:null,n:M?M.length:0};for(let i=1;i<M.length;i++){const dt=(M[i].t-M[i-1].t)/1000;if(dt<=.004)continue;
  for(const k of Object.keys(M[i].P)){const a=M[i-1].P[k],b=M[i].P[k];if(!a||!b)continue;const v=Math.hypot(b[0]-a[0],b[1]-a[1])/dt;if(v>p){p=v;at={k,t:M[i].t-M[0].t}}}}return {peak:Math.round(p),at,n:M.length}}

/* ---------- the particle rules, recomputed from a stage's particle list (plan section 4, the painter; call 3) ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const F_=m=>m.facts||{};
function particleRules(P,clear,ab){const bad=[],T=.25;let gap=Infinity,inside=Infinity;
  P.forEach(p=>p.atoms.forEach(a=>{const want=ab?ABPX(a.e):RPX(a.e);if(!(Math.abs(a.r-want)<=.15))bad.push(p.id+' '+a.e+' r '+a.r+' (want '+want.toFixed(1)+')');
    if(clear)inside=Math.min(inside,a.x-a.r-clear.x0,clear.x1-a.x-a.r,a.y-a.r-clear.y0,clear.y1-a.y-a.r)}));
  P.forEach(p=>{if(p.joined&&p.atoms.length>1){p.atoms.forEach((a,i)=>{const d=Math.min(...p.atoms.filter((q,j)=>j!==i).map(q=>Math.abs(Math.hypot(q.x-a.x,q.y-a.y)-q.r-a.r)));if(d>1+T)bad.push(p.id+' atom '+i+' not touching ('+d.toFixed(1)+')')});
      p.atoms.forEach((a,i)=>p.atoms.slice(i+1).forEach((q,j)=>{const o=a.r+q.r-Math.hypot(q.x-a.x,q.y-a.y);if(o>1+T)bad.push(p.id+' atoms '+i+','+(i+j+1)+' overlap '+o.toFixed(1))}))}
    if(p.kind==='water'){const [o,h1,h2]=p.atoms,ang=Math.abs(Math.atan2(h1.y-o.y,h1.x-o.x)-Math.atan2(h2.y-o.y,h2.x-o.x))*180/Math.PI,an=ang>180?360-ang:ang;
      if(!(o.e==='O'&&h1.e==='H'&&h2.e==='H'&&Math.abs(an-HOH)<.8))bad.push(p.id+' H-O-H '+an.toFixed(1))}});
  P.forEach((p,i)=>P.slice(i+1).forEach(q=>p.atoms.forEach(a=>q.atoms.forEach(b=>{gap=Math.min(gap,Math.hypot(a.x-b.x,a.y-b.y)-a.r-b.r)}))));
  if(P.length>1&&!(gap>=16-T))bad.push('particles '+gap.toFixed(1)+' px apart (16 or more)');if(clear&&!(inside>=12-T))bad.push('an atom '+inside.toFixed(1)+' px inside the box (12 or more)');
  return {bad,gap:isFinite(gap)?Math.round(gap*10)/10:null,inside:isFinite(inside)?Math.round(inside*10)/10:null}}
const countOf=(P,e)=>P.reduce((n,p)=>n+p.atoms.filter(a=>a.e===e).length,0);
/* one box's atoms are another's moved by one translation (modelA reuses pA1 and pA8 atom for atom) */
function sameAtoms(P,Q){const a=[].concat(...P.map(p=>p.atoms.map((t,i)=>[p.id+':'+i,t]))),b=new Map([].concat(...Q.map(p=>p.atoms.map((t,i)=>[p.id+':'+i,t]))));
  if(a.length!==b.size)return false;let d=null;for(const [k,t] of a){const u=b.get(k);if(!u||u.e!==t.e)return false;const dd=[u.x-t.x,u.y-t.y];if(!d)d=dd;else if(Math.abs(dd[0]-d[0])>.6||Math.abs(dd[1]-d[1])>.6)return false}return true}
const allTrue=o=>Object.entries(o||{}).every(([k,v])=>typeof v!=='boolean'||v);

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const S=[];const add=(sim,st,fn)=>S.push([sim,st,fn]);
/* snack */
['start','hot','cool'].forEach(st=>add('snack',st,m=>{const f=F_(m),hot=st!=='start';
  return [`snack ${st}: the bar ${hot?'a flat puddle inside its wrapper, no segment lines':'whole with its segment lines'}, the marshmallow ${hot?'black':'white'} on the stick's tip, the stick's far end outside the panel, the marshmallow ${f.clear} px clear of the flame's tip, the flame ${st==='cool'?'out':'lit'}, the sun outside the glass, no caption`,
    f.melt===(hot?1:0)&&f.puddle&&f.puddle.inside&&f.segments===!hot&&f.mallow===(hot?'black':'white')&&f.onTip===true&&f.stickOut===true&&f.clear>0&&f.flame===(st!=='cool')&&f.sunOutside===true&&!f.caption,f]}));
/* dishes: the bench */
['bare1','bare8','day1','day4','day8'].forEach(st=>add('dishes',st,m=>{const f=F_(m),day=+st.slice(-1),d=SDAYS[DAYN[day]],bare=st.startsWith('bare'),dep=DISHSRC.depth[DAYN[day]];
  return [`dishes ${st}: day ${day}, ${bare?'no readouts':'readouts "'+d.a+'" and "'+d.nail+'"'} (SDAYS), dish A ${dep} mm deep (the reading's levels; ratio ${f.depthRatio&&f.depthRatio.toFixed(3)} = 2.7 / 5.5), ${SPOTS[day]} rust spots, ${day===8?'flakes on the floor':'no flakes'}, the salt ${day===1?'none':day===4?'a ring':'a crust'}; the nail inside dish B on its floor, under water ${f.waterB&&f.waterB.deepmm} mm deep, its top ${f.nail&&f.nail.above} mm below the surface; the caption`,
    f.day===day&&f.mass===d.a&&f.seen===d.nail&&(bare?f.readouts===null:eq(f.readouts,{mass:d.a,seen:d.nail}))&&Math.abs(f.depthA-dep)<.01&&Math.abs(f.depthRatio-DISHSRC.depth[1]/DISHSRC.depth[0])<.005&&
    f.spots===SPOTS[day]&&(day===8?f.flakes>0:f.flakes===0)&&f.salt&&f.salt.inside&&f.salt.ring===(day>1)&&f.salt.crust===(day===8)&&f.nail&&f.nail.inside&&f.nail.onFloor&&f.nail.under&&f.nail.above>=2&&
    f.waterB&&f.waterB.inside&&f.waterA&&f.waterA.inside&&f.caption===CAPS.dish,f]}));
/* dishes: the particle stages */
const PCOUNT={A:{na:2,cl:2},B:{fe:2,pairsO:4}};
/* dish B's water particle (brief 01a item 3): its three atoms in the box's content coordinates, the same on pB1, pB4 and pB8 (O at
   526, 49, turned 130 degrees) */
const WBX=(()=>{const oh=RPX('O')+RPX('H'),ha=HOH/2*Math.PI/180,a=130*Math.PI/180;return [['O',526,49],['H',526+oh*Math.cos(a-ha),49+oh*Math.sin(a-ha)],['H',526+oh*Math.cos(a+ha),49+oh*Math.sin(a+ha)]]})();
function waterB(f,P){const bad=[],W=P.filter(p=>p.kind==='water');if(W.length!==1)return {bad:['water particles '+W.length],gap:null};const c=f.box&&f.box.clear;if(!c)return {bad:['no box'],gap:null};
  const rel=W[0].atoms.map(a=>[a.e,a.x-c.x0-12,a.y-c.y0-12]);if(!rel.every((a,i)=>a[0]===WBX[i][0]&&Math.abs(a[1]-WBX[i][1])<=.6&&Math.abs(a[2]-WBX[i][2])<=.6))bad.push('the water particle moved '+JSON.stringify(rel));
  let gap=Infinity;P.filter(p=>p!==W[0]).forEach(p=>p.atoms.forEach(b=>W[0].atoms.forEach(a=>{gap=Math.min(gap,Math.hypot(a.x-b.x,a.y-b.y)-a.r-b.r)})));if(!(gap>=16-.25))bad.push('an atom joined to the water ('+gap.toFixed(1)+' px)');
  return {bad,gap:Math.round(gap*10)/10}}
Object.entries(DISHP).forEach(([st,{dish,day}])=>add('dishes',st,m=>{const f=F_(m),P=f.particles||[];
  const inside=particleRules(P.filter(p=>(f.out||[]).length?p.id!==(P.find(q=>q.kind==='water'&&q.atoms.every(a=>a.y+a.r<f.box.ext.y0))||{}).id:true),f.box&&f.box.clear);
  const bad=inside.bad.slice();const key=dish==='A'?(day===8?['sodium','chlorine']:['oxygen','hydrogen','sodium','chlorine']):['iron','oxygen','hydrogen'];const wb=dish==='B'?waterB(f,P):null;
  if(!eq(f.key,key))bad.push('key '+f.key);if(f.caption!==CAPS.part)bad.push('caption');if(f.label!==(dish==='A'?'Dish A':'Dish B, the nail\'s surface')||f.day!==day)bad.push('label or day');
  if(dish==='A'){if(countOf(P,'Na')!==PCOUNT.A.na||countOf(P,'Cl')!==PCOUNT.A.cl)bad.push('salt counts');if(day===8&&countOf(P,'O'))bad.push('water on day 8');
    if(day===4?!(f.chip==='water leaves as a gas'&&(f.out||[]).length>=1&&f.out.every(o=>o.clear>=16&&(o.chip==null||o.chip>=16)&&o.top>=0)):f.chip!=null||(f.out||[]).length)bad.push('the leaving water');
    const salt=P.filter(p=>p.kind==='sodium'||p.kind==='chlorine'||p.kind==='salt crystal');if(day===8&&!(salt.length===1&&salt[0].joined))bad.push('the crystal')}
  else{bad.push(...wb.bad);if(countOf(P,'Fe')!==PCOUNT.B.fe)bad.push('iron count');if(countOf(P.filter(p=>p.kind!=='water'),'O')!==PCOUNT.B.pairsO)bad.push('oxygen count');const rust=P.find(p=>p.id==='rust'),pairs=P.filter(p=>p.kind==='oxygen pair');
    if(!pairs.every(p=>p.atoms.length===2&&p.joined))bad.push('a pair broken');if(f.rustO!==(day===1?0:day===4?2:4)||f.pairs!==(day===1?2:day===4?1:0))bad.push('rust O '+f.rustO+', pairs '+f.pairs);if(day>1&&!(rust&&rust.joined))bad.push('the rust')}
  return [`dishes ${st}: dish ${dish} day ${day}; ${dish==='A'?'2 Na and 2 Cl on every day'+(day===4?', a water particle above the box with the chip':'')+(day===8?', packed as a crystal, no water':''):'2 Fe on every day; oxygen '+(day===1?'in 2 pairs':day===4?'1 pair joined to the rust, 1 pair whole':'both pairs in the rust')+'; one water particle at its place (526, 49), joined to nothing ('+wb.gap+' px clear)'}; joined atoms touching, particles ${inside.gap} px apart, atoms ${inside.inside} px inside the box; the key ${key.join(', ')}; the caption`,
    !bad.length,bad]}));
/* dishes: the model stages */
const MODEL={modelA:{dish:'A',from:['pA1','pA8'],rings:true,chip:'the same salt particles'},modelA0:{dish:'A',from:['pA1','pA8'],rings:false,chip:null},modelB:{dish:'B',from:['pB1','pB8'],rings:true,chip:'iron and oxygen, joined'}};
Object.entries(MODEL).forEach(([st,M])=>add('dishes',st,(m,metas)=>{const f=F_(m),bad=[],B=f.boxes||[];
  if(B.length!==2||B[0].day!==1||B[1].day!==8)bad.push('two boxes, days 1 and 8');
  M.from.forEach((src,i)=>{const s=metas&&metas['dishes:'+src];if(s&&B[i]&&!sameAtoms(F_(s).particles.filter(p=>!(F_(s).out||[]).length||p.atoms.every(a=>a.y+a.r>=F_(s).box.ext.y0)),B[i].particles))bad.push('box '+(i+1)+' not '+src+' atom for atom')});
  if(M.rings?!(f.rings.length&&f.rings.every(r=>r.what)):f.rings.length)bad.push('rings');if(f.chip!==M.chip)bad.push('chip');if(f.caption!==CAPS.part)bad.push('caption');
  if(M.dish==='A'&&!(eq(f.same.na,[2,2])&&eq(f.same.cl,[2,2])))bad.push('salt counts');if(M.dish==='B'&&!(eq(f.same.fe,[2,2])&&eq(f.same.o,[5,5])))bad.push('iron or oxygen counts');
  if(M.dish==='B'){const r=(f.rings||[]).find(r=>r.what==='the rust');if(!(r&&r.box===1&&r.waterOut!=null&&r.waterOut>=6))bad.push('the water inside the rust\'s outline '+JSON.stringify(r))}
  return [`dishes ${st}: ${M.from.join(' and ')} side by side atom for atom, "Day 1" and "Day 8", ${M.rings?f.rings.length+' solid rings and the chip "'+M.chip+'"':'no ring and no chip (slide 17\'s check)'}; the counts the same in both boxes; the key; the caption`,!bad.length,bad]}));
/* boxes */
['copper','copperR','water','waterR','salt','saltwater','saltwaterR','sand','sandR','mixAB','lSize','lNumber','lColor','lMotion'].forEach(st=>add('boxes',st,m=>{const f=F_(m),base=/^l/.test(st)?'saltwater':st.replace(/R$/,''),B=BOX[base],R=/R$/.test(st),bad=[];
  const r=particleRules(f.particles||[],f.box&&f.box.clear,base==='mixAB');bad.push(...r.bad);
  if(f.heading!==B.head)bad.push('heading '+f.heading);if(!eq(f.key,B.key))bad.push('key');if(f.caption!==(base==='mixAB'?CAPS.two:CAPS.part))bad.push('caption');
  const s=B.sample!=null?SAMPLES[B.sample]:null;if(R?!(s&&eq(f.readouts,{kinds:s.kinds,same:s.even})):f.readouts!==null)bad.push('readouts '+JSON.stringify(f.readouts));
  if(!eq([f.nParticles,f.nAtoms],COUNTS[base]))bad.push('counts '+f.nParticles+'/'+f.nAtoms);
  const li=LIMS.findIndex(x=>x[0]===st),chips=li<0?[]:LIMS.slice(0,li+1).map(x=>x[1]);if(!eq(f.chips,chips))bad.push('chips');
  if((li>=0?(li>=2?2:1):0)!==f.rings.length)bad.push('rings '+f.rings.length);if(f.frame!==(li>=1?6:3))bad.push('frame');
  if(base==='salt'&&!(f.particles.length===1&&f.particles[0].joined))bad.push('salt not one joined pattern');
  if(base==='sand'){const g=f.particles.find(p=>p.kind==='sand grain');if(!(g&&countOf([g],'Si')===4&&countOf([g],'O')===4))bad.push('the grain')}
  return [`boxes ${st}: "${B.head||'no heading'}", ${COUNTS[base][0]} particles, ${COUNTS[base][1]} atoms; joined atoms touching (water at 104.5°), particles ${r.gap==null?'(one)':r.gap+' px apart'}, atoms ${r.inside} px inside the box; ${R?'readouts '+s.kinds+' and "'+s.even+'" (SAMPLES)':'no readout'}; ${chips.length?'chips '+chips.join(', '):'no limit chip'}; the key ${B.key.join(', ')||'(none)'}; the caption`,
    !bad.length&&f.layer===true,bad]}));
/* look */
['clear','guess','dried'].forEach(st=>add('look',st,m=>{const f=F_(m),L=LOOK[st],dry=st==='dried';
  return [`look ${st}: tags ${L.tags.join(' / ')}, ${L.guess?'the guess chip':'no guess chip'}, both dishes ${dry?'dry, dish 1 with a crust':'8 mm deep'}, the caption`,
    eq(f.tags,L.tags)&&f.guess===L.guess&&eq(f.depth,dry?[0,0]:[8,8])&&eq(f.crust,dry?[true,false]:[false,false])&&f.apart===true&&f.caption===CAPS.look,f]}));
/* separate */
Object.entries(SEPS).forEach(([st,X])=>add('separate',st,m=>{const f=F_(m),g=f.geo||{},bad=[];
  if(!eq(f.tags,X.tags))bad.push('tags');if(!eq(f.labels,X.labels))bad.push('labels');if(f.caption!==CAPS[X.cap])bad.push('caption');if((f.clash||[]).length)bad.push('clash '+f.clash);
  GEO[st].forEach(k=>{const o=Object.assign({},g[k]);(X.no||[]).forEach(q=>{o[q]=o[q]===false});if(!g[k]||!allTrue(o))bad.push(k+' '+JSON.stringify(g[k]))});
  if(g.filter&&!(g.filter.dropSpeed<=400))bad.push('drops '+g.filter.dropSpeed+' px/s');if(g.distill&&g.distill.dropSpeed!=null&&!(g.distill.dropSpeed<=400))bad.push('drops '+g.distill.dropSpeed+' px/s');
  return [`separate ${st}: tags ${X.tags.join(' / ')||'none'}, labels ${X.labels.join(', ')||'none'}, the geometry (${GEO[st].map(k=>Object.keys(g[k]||{}).filter(q=>typeof g[k][q]==='boolean').join(', ')).join('; ')}) all true, the caption "${CAPS[X.cap]}"`,!bad.length,bad]}));
/* plan */
Object.entries(PLANS).forEach(([st,X])=>add('plan',st,m=>{const f=F_(m),bad=[];
  if(f.mixture!==X.mix)bad.push('mixture');if(!eq(f.steps,X.steps))bad.push('steps');if(!eq(f.jars,X.jars))bad.push('jars');if(f.goal!==(X.goal||null))bad.push('goal');if(f.lost!==(X.lost||null))bad.push('lost');
  if(f.slots!==X.steps.filter(s=>s==='?').length)bad.push('slots');if((f.clash||[]).length)bad.push('clash');Object.entries(f.geo||{}).forEach(([k,o])=>{if(!allTrue(o))bad.push(k+' '+JSON.stringify(o))});
  return [`plan ${st}: "${X.mix}" (MIX), steps ${X.steps.join(' → ')||'none'}, jars ${X.jars.join(', ')||'none'}${X.goal?', the goal "'+X.goal+'"':''}${X.lost?', "'+X.lost+'"':''}; every icon in its column, standing on the bench or held`,!bad.length,bad]}));
const STAGES=S;
if(STAGES.length!==49)throw new Error('facts: '+STAGES.length+' stages');
/* the canvas words never allowed (plan section 10): a kind word, "ion", a formula, an ellipsis */
const FORBID=t=>/\b(element|elements|compound|compounds|mixture|mixtures|homogeneous|heterogeneous|ion|ions)\b/i.test(t)||/…|\.\.\.|[A-Z][a-z]?\d|[₀-₉]/.test(t);
module.exports={READ,COL,RAD,SAMPLES,SDAYS,DISHSRC,PART,MIX,SEPLINES,GLOSS,ITEMS,ITEM,PK,RPX,NAME,CAPS,BOX,LIMS,COUNTS,SPOTS,LOOK,SEPS,PLANS,PLAYS,EXTRA,
  contrast,lum,PANEL12,peak,eq,strip,particleRules,sameAtoms,STAGES,FORBID};
