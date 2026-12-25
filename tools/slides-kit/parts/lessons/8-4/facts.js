// Lesson 8.4: every fact the deck states, recomputed here from the lesson sheet's own data (workshop/lessons/8-4.md: the sucrose table
// of U2.U8.SUCROSE, the rate model U2.soln.dissolve with DIS, the cube and the worked examples) and not from the deck's code. Used by
// chem.js (the placed deck) and scratch-check.js (the bench). Same shape as parts/lessons/8-3/facts.js: ARITH holds the printed values
// [name, value, as printed]; STAGES the facts of each of the 41 stages [animation, stage, meta => [name, pass, info]]; GEO the geometry
// checks of each animation [animation, meta => [[name, pass, info]]], run on every frame of the bench; NUM the lines of the slides that
// print a number [slide, text, true when it recomputes].
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const rel=(a,b,t)=>Math.abs(a-b)<=t*Math.abs(b);
/* ---------- data, copied from the lesson sheet ---------- */
const T10=[0,10,20,30,40,50,60,70,80,90,100];
const SUCROSE={T:T10,s:[179.2,190.5,203.9,219.5,238.1,260.4,287.3,320.5,362.1,415.7,487.2]};   // g per 100 g of water
/* the page's at() and its rate model (unit8/lesson-8-4.html, U2.soln.dissolve and DIS), byte for byte */
function at(t,T){const n=t.T.length;if(T<t.T[0]||T>t.T[n-1])return NaN;for(let i=1;i<n;i++)if(T<=t.T[i]){const a=t.T[i-1],b=t.T[i];
  return t.s[i-1]+(t.s[i]-t.s[i-1])*(T-a)/(b-a)}return t.s[n-1]}
const DIS={K:0.1,stir:4,dbl:30,near:0.01};
function dissolve(g,cs,o={}){const T=o.T==null?20:o.T,n=o.n||1,fin=Math.min(g,cs),why=g<=cs?'ran out':'saturated';
  const a=DIS.K*Math.cbrt(n)*(o.stir?DIS.stir:1)*Math.pow(2,(T-20)/DIS.dbl);
  const rate=c=>{const m=g-c;return m<=0?0:a*Math.pow(m,2/3)*Math.max(0,1-c/cs)};
  const guess=3*Math.cbrt(g)/a,dt=guess/4000;let c=0,t=0,tEnd=null;const raw=[[0,0]];
  for(let i=0;i<400000;i++){const k1=rate(c),k2=rate(Math.min(g,c+dt*k1/2)),k3=rate(Math.min(g,c+dt*k2/2)),k4=rate(Math.min(g,c+dt*k3));
    c=Math.min(g,c+dt*(k1+2*k2+2*k3+k4)/6);t+=dt;raw.push([t,c]);if(tEnd==null&&c>=fin*(1-DIS.near)){tEnd=t}
    if(tEnd!=null&&t>=tEnd*1.6)break}
  const step=Math.max(1,Math.floor(raw.length/300)),pts=raw.filter((p,i)=>i%step===0);
  return{g,cs,final:fin,left:Math.max(0,g-fin),why,tEnd,pts,at:tt=>{for(let i=1;i<raw.length;i++)if(raw[i][0]>=tt)return raw[i][1];return raw[raw.length-1][1]}}}
dissolve.P=DIS;
const cs=T=>at(SUCROSE,T);
/* the samples (lesson sheet, "The rate model"): grams per 100 g of water, temperature, the trace tint (css-84), one lump */
const TEA=5,JAR=250,REC8={sugar:300,water:150,T:20},REC9={sugar:90,water:40,T:30},BASIS=100;
const SAMP={iced:{g:TEA,T:0,tok:'t0'},room:{g:TEA,T:20,tok:'t20'},hot:{g:TEA,T:80,tok:'t80'},jar20:{g:JAR,T:20,tok:'j20'},jar40:{g:JAR,T:40,tok:'j40'},
  we8:{g:REC8.sugar*BASIS/REC8.water,T:REC8.T,tok:'j20'},we9:{g:REC9.sugar*BASIS/REC9.water,T:REC9.T,tok:'j30'},s5:{g:300,T:20,tok:'j20'}};
const RUNS={};const run=(k,stir)=>{const key=k+(stir?':s':':u');if(!RUNS[key]){const S=SAMP[k];RUNS[key]=dissolve(S.g,cs(S.T),{T:S.T,stir:!!stir})}return RUNS[key]};
/* the sheet's stated results: tEnd in model units, the levels and the solid left */
const SHEET={tEnd:{'iced:u':65.15,'room:u':40.94,'hot:u':10.16,'iced:s':16.29,'room:s':10.23,'hot:s':2.54,'jar20:u':533,'jar20:s':133,'jar40:u':654,'jar40:s':164,
  's5:u':369,'s5:s':92,'we8:s':280,'we8:u':1119,'we9:s':246,'we9:u':985},final:{iced:5,room:5,hot:5,jar20:203.9,jar40:238.1,s5:203.9,we8:200,we9:219.5},
  solid:{jar20:46.1,jar40:11.9,s5:96.1},more:34.2,we9solid:2.2,we9holds:87.8};
/* the cube (U8 CUBE, we1, we2): n pieces along each edge of a cube of edge E */
const cube=(E,n)=>({n,cubes:n*n*n,e:E/n,before:6*E*E,each:6*(E/n)*(E/n),after:6*E*E*n,ratio:n});
const CUBES={whole:[1,1],'cut2/still':[1,2],cut2:[1,2],'mm/still':[1,10],mm:[1,10],wedo:[2,4],'sum/blank':[1,10],sum:[1,10]};
/* the time axis of each slide of the trace (plan section 4) */
const AXIS={tea:{xmax:70,ymax:6},jar:{xmax:800,ymax:300},ex:{xmax:400,ymax:250}};
/* ---------- the numbers the deck prints, recomputed ---------- */
const W={solid20:run('jar20',0).left,more:run('jar40',0).final-run('jar20',0).final,solid40:run('jar40',0).left,s5solid:run('s5',0).left,we8per:SAMP.we8.g,we9per:SAMP.we9.g,
  we9holds:cs(30)*REC9.water/BASIS,we9solid:REC9.sugar-cs(30)*REC9.water/BASIS,iced:cs(0)-TEA};
const ARITH=[['jar 20 °C: solid left (g)',W.solid20,'46.1'],['jar 40 °C: more dissolved (g)',W.more,'34.2'],['jar 40 °C: solid left (g)',W.solid40,'11.9'],
  ['s5: solid left (g)',W.s5solid,'96.1'],['we8: per 100 g of water (g)',W.we8per,'200'],['we9: per 100 g of water (g)',W.we9per,'225'],['we9: what 40 g of water holds (g)',W.we9holds,'87.8'],
  ['we9: solid left (g)',W.we9solid,'2.2'],['we7: more could dissolve (g)',Math.round(W.iced),'174'],['we1: 1 cm cube cut into 1 mm cubes (cm²)',cube(1,10).after,'60'],
  ['we2: 2 cm cube cut into 0.5 cm cubes (cm²)',cube(2,4).after,'96'],['cut2: 8 cubes (cm²)',cube(1,2).after,'12']];
/* the two oxygen values slide 16's check quotes from Lesson 8.3 (the page's U2.U8.O2, mg/L at sea-level pressure; chem.js reads them
   there), and the page's missions (slide 26) */
const O2={0:14.62,30:7.56},MISSIONS=[['How much it can hold',6],['Cut it finer',4],['Is it fair?',4]];
/* every line of the slides that prints a number: [slide, text, true when it recomputes] (chem.js: each is on its slide, and no other
   digit is left there but timers, steps, question numbers, objective codes and slide lists) */
const c12=cube(1,2),c22=cube(2,2),c110=cube(1,10),c24=cube(2,4),c14=cube(1,4),c33=cube(3,3),c15=cube(1,5);
const R=(k,s)=>run(k,s),r5=k=>['iced','room','hot'].every(x=>R(x,k).final===TEA);
const NUM=[
  ['s11','Its area is 6E².',cube(1,1).before===6],['s11','A 1 cm cube: six faces of 1 cm² each, so 6 cm².',cube(1,1).before===6&&cube(1,1).e*cube(1,1).e===1],
  ['s11','8 cubes, each 0.5 cm.',c12.cubes===8&&c12.e===0.5],['s11','New faces appear: 12 cm² in all.',c12.after===12],['s11','A 2 cm cube is cut into 1 cm cubes.',c22.e===1],
  ['s11','24 cm²',c22.before===24],['s11','48 cm²',c22.after===48],['s11','192 cm²',c22.before*c22.cubes===192],
  ['s11','8 cubes of 6 cm² each: 48 cm², twice the 24 cm².',c22.cubes===8&&c22.each===6&&c22.after===48&&c22.ratio===2],['s11','That is 24 cm² × 8.',c22.before*8===192],
  ['s11','Each small cube has only 6 cm².',c22.each===6],
  ['s12','Now cut the 1 cm cube into 1 mm cubes.',c110.e===0.1],['s12','Cut finer, into 1 mm cubes.',c110.e===0.1],['s12','More area than 12 cm², or less?',c12.after===12&&c110.after>12],
  ['s12','10 pieces along each edge: 10³ = 1,000 cubes.',c110.cubes===1000],['s12','One small cube: 6 × (0.1 cm)² = 0.06 cm².',near(c110.each,0.06,1e-12)],
  ['s12','1,000 × 0.06 cm² = 60 cm², ten times the area.',near(c110.after,60,1e-9)&&c110.ratio===10],['s12','One 1 mm cube, enlarged.',c110.e===0.1],['s12','1,000 of them: 60 cm².',c110.cubes===1000&&near(c110.after,60,1e-9)],
  ['s12','1 cm² = 10 mm × 10 mm = 100 mm²',10*10===100],['s12','A 2 cm cube is cut into 0.5 cm cubes.',c24.e===0.5],['s12','4 pieces along each edge: 64 cubes of 1.5 cm² each.',c24.n===4&&c24.cubes===64&&c24.each===1.5],
  ['s12','64 × 1.5 cm² = 96 cm², four times 24 cm².',c24.after===96&&c24.before===24&&c24.ratio===4],['s12','A 1 cm cube is cut into 0.25 cm cubes.',c14.e===0.25],
  ['s12','4 times',c14.ratio===4],['s12','16 times',c14.n*c14.n===16],['s12','64 times',c14.cubes===64],
  ['s12','4 pieces along each edge: 64 cubes and 4 times the area, 24 cm².',c14.cubes===64&&c14.ratio===4&&c14.after===24],['s12','16 is the count on one face.',c14.n*c14.n===16],['s12','64 is the number of cubes.',c14.cubes===64],
  ['s13','10 pieces along each edge make the area',c110.ratio===10],['s13','10 100 1,000',c110.ratio===10&&10*10===100&&c110.cubes===1000],
  ['s14','A 3 cm cube is cut into 1 cm cubes.',c33.e===1],['s14','27 6 162',c33.cubes===27&&c33.each===6&&c33.after===162],['s14','27 cubes × 6 cm² = 162 cm²',c33.cubes*c33.each===c33.after&&c33.after===162],
  ['s15','Iced, room and hot tea each get 5 g of sugar per 100 g of water.',['iced','room','hot'].every(k=>SAMP[k].g===TEA)&&TEA===5&&BASIS===100],['s15','All three stop at 5 g.',r5(0)],
  ['s15','5 g per 100 g is far below the solubility.',cs(0)>30*TEA],['s15','Even at 0 °C, it is 179.2 g.',cs(0)===179.2],['s15','Each still stops at 5 g.',r5(1)],
  ['s15','Both 20 °C glasses end at 5 g.',R('room',0).final===TEA&&R('room',1).final===TEA&&R('room',1).tEnd<R('room',0).tEnd],['s15','Both glasses end at the same 5 g.',R('room',0).final===R('room',1).final],
  ['s16','250 g of sugar goes into 100 g of water at 20 °C.',SAMP.jar20.g===250&&SAMP.jar20.T===20],['s16','It levels off at 203.9 g.',R('jar20',0).final===203.9],
  ['s16','46.1 g stays solid: saturated.',agrees(R('jar20',0).left,'46.1')&&R('jar20',0).why==='saturated'],['s16','Stirred, it levels off sooner, at the same 203.9 g.',R('jar20',1).final===203.9&&R('jar20',1).tEnd<R('jar20',0).tEnd],
  ['s16','Two jars at 20 °C each hold 300 g of sugar in 100 g of water.',SAMP.s5.g===300&&SAMP.s5.T===20],['s16','both near 204 g',Math.round(R('s5',0).final)===204&&Math.round(R('s5',1).final)===204],
  ['s16','both at 300 g',SAMP.s5.g===300],['s16','300 g stirred, 204 g not',Math.round(cs(20))===204],['s16','Both near 204 g, the stirred one sooner.',Math.round(R('s5',1).final)===204&&R('s5',1).tEnd<R('s5',0).tEnd],
  ['s16','About 96 g stays solid in each.',Math.round(R('s5',0).left)===96&&Math.round(R('s5',1).left)===96],['s16','Now warm the jar to 40 °C.',SAMP.jar40.T===40],
  ['s16','At 40 °C it levels off higher: 238.1 g, 34.2 g more.',R('jar40',0).final===238.1&&agrees(W.more,'34.2')],
  ['s16','Oxygen falls from 14.62 mg/L at 0 °C to 7.56 mg/L at 30 °C (Lesson 8.3).',O2[0]===14.62&&O2[30]===7.56&&O2[30]<O2[0]],['s16','The water holds only 203.9 g at 20 °C.',cs(20)===203.9],
  ['s16','Both level off near 204 g.',Math.round(cs(20))===204],
  ['s19','Scale the sugar to 100 g of water.',BASIS===100],['s19','300 g of sugar goes into 150 g of water at 20 °C.',REC8.sugar===300&&REC8.water===150&&REC8.T===20],
  ['s19','300 g × 100 g ÷ 150 g = 200 g per 100 g',W.we8per===200],['s19','Below 203.9 g: yes, all of it, though slowly.',W.we8per<cs(20)&&R('we8',1).final===200],
  ['s19','90 g of sugar goes into 40 g of water at 30 °C.',REC9.sugar===90&&REC9.water===40&&REC9.T===30],['s19','90 g × 100 g ÷ 40 g = 225 g per 100 g',W.we9per===225],
  ['s19','Above 219.5 g.',W.we9per>cs(30)&&cs(30)===219.5],['s19','40 g of water holds 219.5 g × 40 ÷ 100 = 87.8 g.',agrees(W.we9holds,'87.8')],['s19','90 g − 87.8 g = 2.2 g stays solid.',agrees(W.we9solid,'2.2')],
  ['s19','220 g of sugar in 100 g of water at 20 °C (203.9 g per 100 g).',cs(20)===203.9],['s19','220 g − 203.9 g = 16.1 g stays solid.',agrees(220-cs(20),'16.1')],
  ['s19','200 g of sugar in 80 g of water at 50 °C (260.4 g per 100 g).',cs(50)===260.4],['s19','200 g × 100 g ÷ 80 g = 250 g per 100 g.',200*BASIS/80===250],['s19','Below 260.4 g: yes, given time.',250<cs(50)],
  ['s19','300 g of sugar in 120 g of water at 30 °C (219.5 g per 100 g).',cs(30)===219.5],['s19','120 g of water holds 219.5 g × 120 ÷ 100 = 263.4 g.',agrees(cs(30)*120/BASIS,'263.4')],
  ['s19','300 g − 263.4 g = 36.6 g.',agrees(300-cs(30)*120/BASIS,'36.6')],['s19','g × 100 g ÷ g = g per 100 g',BASIS===100],['s19','g × ÷ 100 = g',BASIS===100],
  ['s22','A cube is cut into smaller cubes, 5 along each edge.',c15.n===5],['s22','5 25 125',c15.n===5&&c15.n*c15.n===25&&c15.cubes===125],['s22','125 small cubes?',c15.cubes===125],['s22','5 times the area?',c15.ratio===5],
  ['s22','There are 125 small cubes.',c15.cubes===125],['s22','The total area becomes 5 times as large.',c15.ratio===5],
  ['s24','Water at 0 °C holds 179.2 g per 100 g.',cs(0)===179.2],['s24','The model tea has 5 g.',SAMP.iced.g===5],['s24','Stirred or not, the jar leveled off at 203.9 g.',R('jar20',0).final===203.9&&R('jar20',1).final===203.9],
  ['s24','179.2 5',cs(0)===179.2&&TEA===5],['s24','Water at 0 °C holds g of sugar per 100 g.',BASIS===100],['s24','Water at 0 °C holds 179.2 g of sugar per 100 g.',cs(0)===179.2],['s24','The model tea has only 5 g.',SAMP.iced.g===5],
  ['s26','6 cases',MISSIONS[0][1]===6],['s26','4 cases',MISSIONS[1][1]===4&&MISSIONS[2][1]===4]];
/* ---------- the captions (plan section 4) ---------- */
const CAP={towel:'An everyday model: two towels on a line.',tea:'A kitchen example. Nothing in the lab is ever tasted.',surface:'A sketch, not to scale. Real particles are far smaller and more numerous.',
  pieces:'A drawing of what is seen, not a measurement.',trace:'A simulation from a stated model, not measured data. Time is in model units.',fair:'A sketch of the idea, not measured times.'};
const AXT=['Sugar dissolved (g per 100 g of water)','Time (model units)'];
const texts=m=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' '));
const has=(m,...t)=>t.every(x=>texts(m).includes(x)),none=(m,re)=>!texts(m).filter(s=>!AXT.includes(s)).some(s=>re.test(s));
const only=(m,...t)=>texts(m).every(s=>t.includes(s));
const joined=(m,s)=>texts(m).join(' ').includes(s);
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{let p;try{p=fn(m)}catch(e){p=false}return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:undefined})]}]);
/* towel */
const tw=m=>m.caption===CAP.towel&&none(m,/dr(y|ied)|first|faster|sooner|same water|left/i);
S('towel','wet','both towels wet, "just as wet"; no word of which dries first',m=>tw(m)&&eq(m.wet,{open:1,folded:1})&&only(m,'just as wet','open towel','folded towel'));
S('towel','later','the open towel dry, the folded one still wet; no word of which dried first',m=>tw(m)&&m.wet.open<m.wet.folded&&m.wet.open===0&&only(m,'open towel','folded towel'));
S('towel','dry','both dry',m=>tw(m)&&eq(m.wet,{open:0,folded:0}));
/* tea */
S('tea','pour','a heap in each; the labels only',m=>m.caption===CAP.tea&&eq(m.grains,{mug:9,pitcher:9})&&only(m,'hot tea','iced tea'));
S('tea','later','the mug\'s grains gone, the pitcher\'s still there',m=>m.caption===CAP.tea&&eq(m.grains,{mug:0,pitcher:9})&&m.smaller===3&&only(m,'hot tea','iced tea'));
/* surface */
const sf=m=>m.caption===CAP.surface&&none(m,/\d|join|counter/i);
S('surface','crystal','the block and five waters, none touching; no label (the prediction stands on it)',m=>sf(m)&&m.leaving===0&&m.touching===0&&!texts(m).length);
S('surface','hit','two waters strike the top, two particles leave; "surface", "inside"',m=>sf(m)&&m.leaving===2&&m.touching===2&&has(m,'surface','inside'));
S('surface','warm/still','four waters, one particle leaving; "room temperature" only (the prediction stands on it)',m=>sf(m)&&m.leaving===1&&only(m,'room temperature'));
S('surface','warm','three touching, three particles leaving; "warmer"',m=>sf(m)&&m.leaving===3&&m.touching===3&&has(m,'warmer'));
S('surface','still','the crowd at the surface; nothing of stirring (the prediction stands on it)',m=>sf(m)&&m.crowd===true&&only(m,'dissolved sugar crowds the water at the surface'));
S('surface','stir','the crowd gone downstream, fresh water at the surface',m=>sf(m)&&m.crowd===false&&has(m,'fresh water is carried to the surface'));
S('surface','three','three panels with the reading\'s lines',m=>sf(m)&&m.panels===3&&has(m,'Not stirred','Stirred','Warmer')&&joined(m,'dissolved sugar crowds')&&joined(m,'fresh water is carried to')&&joined(m,'often, harder'));
/* pieces */
const pc=m=>m.caption===CAP.pieces&&none(m,/fast|slow|first|sooner|dissolve/i);
S('pieces','same','a cube and a heap, "the same mass"',m=>pc(m)&&m.grains===36&&m.cube&&!m.beakers&&has(m,'the same mass','sugar cube','granulated sugar'));
S('pieces','drop/still','both in water, "same water, same temperature", "not stirred"; no outcome (the prediction stands on it)',m=>pc(m)&&m.grains===36&&m.beakers&&has(m,'same water, same temperature','not stirred'));
S('pieces','drop','the grains gone, the cube smaller',m=>pc(m)&&m.grains===0&&m.cube&&m.beakers);
/* cube: the numbers of every stage, then each stage's own words */
const cb=(st,m)=>{const [E,n]=CUBES[st],q=cube(E,n);return m.E===E&&m.n===q.n&&m.cubes===q.cubes&&near(m.before,q.before,1e-9)&&near(m.after,q.after,1e-9)&&m.ratio===n&&near(m.each,q.each,1e-9)};
S('cube','whole','n 1: 6 cm²; no word of the cut (the prediction stands on it)',m=>cb('whole',m)&&m.before===6&&has(m,'edge 1 cm','each face 1 cm²','area 6 cm²')&&none(m,/12|8 cubes|1\.5/));
S('cube','cut2/still','the cut lines; the numbers of the whole cube stay; no count or area of the pieces (the prediction stands on it)',m=>cb('cut2/still',m)&&m.after===12&&has(m,'2 pieces along each edge')&&only(m,'2 pieces along each edge','edge 1 cm','each face 1 cm²','area 6 cm²'));
S('cube','cut2','8 cubes of 1.5 cm²: 12 cm²',m=>cb('cut2',m)&&m.cubes===8&&near(m.each,1.5,1e-9)&&m.after===12&&has(m,'new faces','8 cubes, each 0.5 cm','each 1.5 cm²','12 cm² in all'));
S('cube','mm/still','the 10 by 10 grid; no count or area (the prediction stands on it)',m=>cb('mm/still',m)&&only(m,'10 pieces along each edge'));
S('cube','mm','1,000 cubes of 0.06 cm²: 60 cm²',m=>cb('mm',m)&&m.cubes===1000&&near(m.each,.06,1e-9)&&near(m.after,60,1e-9)&&has(m,'one 1 mm cube, enlarged','6 × (0.1 cm)² = 0.06 cm²','1,000 cubes','60 cm² in all'));
S('cube','wedo','a 2 cm cube cut into 0.5 cm cubes; no count and no area (the we do asks both)',m=>cb('wedo',m)&&m.before===24&&m.after===96&&m.cubes===64&&only(m,'edge 2 cm','cut into 0.5 cm cubes'));
S('cube','sum/blank','the two cubes, "the same mass"; no area (slide 13\'s write)',m=>cb('sum/blank',m)&&only(m,'the same mass','1 cm cube','cut into 1 mm cubes'));
S('cube','sum','6 cm² and 60 cm²',m=>cb('sum',m)&&near(m.after/m.before,10,1e-9)&&has(m,'6 cm²','60 cm²','the same mass'));
/* trace: every stage's traces recomputed (final, why, tEnd within 0.5% of the sheet), then each stage's own */
const trOK=m=>m.traces.every(q=>{const S2=SAMP[q.k],r=run(q.k,q.stirred),sh=SHEET.tEnd[q.id];return near(q.g,S2.g,1e-9)&&near(q.cs,cs(S2.T),1e-9)&&near(q.final,r.final,1e-9)&&q.why===r.why&&near(q.tEnd,r.tEnd,1e-9)&&sh!=null&&rel(q.tEnd,sh,.005)&&
  (SHEET.final[q.k]==null||agrees(q.final,String(SHEET.final[q.k])))})&&near(m.chips.solid,SHEET.solid.jar20,.05)&&near(m.chips.more,SHEET.more,.05)&&m.chips.we8===200&&m.chips.we9===225;
const ids=m=>m.traces.map(q=>q.id).sort().join(' ');
const T=(st,what,fn)=>S('trace',st,what,m=>trOK(m)&&(st==='tea3'?m.caption===null||m.caption==='':m.caption===CAP.trace)&&fn(m));
T('tea3','three glasses, 5 g each; no chart and no outcome',m=>!m.traces.length&&has(m,'iced, 0 °C','room, 20 °C','hot, 80 °C','each: 5 g of sugar in 100 g of water')&&none(m,/first|fast|slow|sooner|stir/i));
T('axes','the empty chart, 0 to 6 g and 0 to 70; "5 g added"; no outcome (the prediction stands on it)',m=>m.axis==='tea'&&!m.traces.length&&has(m,'5 g added')&&none(m,/first|fast|slow|sooner|stir/i));
T('race','three unstirred traces level at 5 g: hot first, iced last; nothing of stirring',m=>ids(m)==='hot:u iced:u room:u'&&eq(m.order,['hot:u','room:u','iced:u'])&&m.traces.every(q=>q.final===5&&q.why==='ran out')&&none(m,/stir/i));
T('stir','four traces: the 20 °C unstirred and the three stirred; still 5 g',m=>ids(m)==='hot:s iced:s room:s room:u'&&m.traces.filter(q=>q.stirred).length===3&&m.traces.every(q=>q.final===5)&&has(m,'room, 20 °C, not stirred','iced, 0 °C, stirred','room, 20 °C, stirred','hot, 80 °C, stirred'));
T('jar/still','0 to 300 g, 0 to 800; 250 g added, the 20 °C solubility; no trace, no level (the prediction stands on it)',m=>m.axis==='jar'&&!m.traces.length&&has(m,'250 g added','solubility at','20 °C: 203.9 g')&&none(m,/46\.1|solid|level|238\.1/));
T('jar','the unstirred trace levels at 203.9 g: 46.1 g solid; nothing of stirring or 40 °C',m=>ids(m)==='jar20:u'&&m.traces[0].why==='saturated'&&has(m,'46.1 g stays solid')&&none(m,/(?<!not )stirred|238\.1|40 °C/));
T('jar/stir','the stirred trace beside it, the same level, sooner; no 40 °C value',m=>ids(m)==='jar20:s jar20:u'&&m.traces.every(q=>near(q.final,cs(20),1e-9))&&m.order[0]==='jar20:s'&&none(m,/238\.1|40 °C/));
T('jar/warm','two traces, both unstirred: 20 °C and 40 °C; 34.2 g more',m=>ids(m)==='jar20:u jar40:u'&&m.traces.every(q=>!q.stirred)&&has(m,'solubility at','40 °C: 238.1 g','34.2 g more','40 °C'));
T('ex/ido/still','0 to 250 g, 0 to 400; the we8 jar, the 20 °C solubility; no trace, no per-100 g value',m=>m.axis==='ex'&&!m.traces.length&&has(m,'20 °C: 203.9 g')&&none(m,/200 g per|all can|dissolve/));
T('ex/ido','200 g per 100 g added; the stirred trace rises to 200 g (ran out)',m=>ids(m)==='we8:s'&&m.traces[0].why==='ran out'&&m.traces[0].final===200&&has(m,'200 g per','100 g added','all can dissolve, given time'));
T('ex/wedo/still','the we9 jar, the 30 °C solubility; no trace, no per-100 g value (the we do asks it)',m=>!m.traces.length&&has(m,'30 °C: 219.5 g')&&none(m,/225|2\.2|solid|200 g per/));
T('ex/wedo','225 g per 100 g added; the stirred trace levels at 219.5 g (saturated); no solid chip',m=>ids(m)==='we9:s'&&m.traces[0].why==='saturated'&&near(m.traces[0].final,219.5,1e-9)&&has(m,'225 g per','100 g added')&&none(m,/2\.2|stays solid/));
/* fair */
const fa=m=>m.A.length===4&&m.B.length===4;
S('fair','flaw/still','A hot and stirred, B cold and not; no word of the flaw (the prediction stands on it)',m=>fa(m)&&m.differ===2&&none(m,/two variables|changed|no solid|spread/));
S('fair','flaw','the two that differ ringed: "two variables changed"',m=>fa(m)&&m.differ===2&&has(m,'two variables changed'));
S('fair','plan','only stirring differs; nothing of the result (the prediction stands on it)',m=>fa(m)&&m.differ===1&&has(m,'only this differs')&&none(m,/no solid|next day|spread/));
S('fair','end','next day, no solid in either',m=>fa(m)&&m.differ===1&&has(m,'next day','no solid left in either'));
S('fair','time','a new trial, timed; nothing of the spread (the prediction stands on it)',m=>fa(m)&&m.measured==='time until all dissolved'&&has(m,'a new trial','time until all dissolved')&&none(m,/spread/));
S('fair','repeat','three trials each on one time line, a spread each',m=>fa(m)&&m.trials===3&&has(m,'spread','time')&&m.caption===CAP.fair);
/* ---------- geometry, every frame (meta().cur.geo, .traces, .labels) ---------- */
/* an ice cube floats (review 01, fix 2): its top above the liquid's surface y by 5% to 15% of its height, its bottom below it */
const floats=(b,y)=>{const h=b.y1-b.y0,up=y-b.y0;return h>0&&up>=.05*h-1e-9&&up<=.15*h+1e-9&&b.y1>y};
const ov=(a,b,m)=>a.x0<b.x1-(m||0)&&b.x0<a.x1-(m||0)&&a.y0<b.y1-(m||0)&&b.y0<a.y1-(m||0);
const inside=(b,o,m)=>b.x0>=o.x0+(m||0)-.5&&b.x1<=o.x1-(m||0)+.5&&b.y0>=o.y0+(m||0)-.5&&b.y1<=o.y1-(m||0)+.5;
const dbox=([x,y,r])=>({x0:x-r,y0:y-r,x1:x+r,y1:y+r});
const dB=(x,y,b)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
const inPoly=(x,y,Q,e)=>{let s=0;for(let i=0;i<Q.length;i++){const [ax,ay]=Q[i],[bx,by]=Q[(i+1)%Q.length],L=Math.hypot(bx-ax,by-ay),v=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/L;if(Math.abs(v)<=(e||0))continue;const z=Math.sign(v);if(s&&z!==s)return false;s=z}return true};
const GEO={};const G=(sim,fn)=>{GEO[sim]=m=>{const out=[];const ok=(n,p,i)=>out.push([n,!!p,p?undefined:i]);try{fn(m.cur.geo||{},m,ok)}catch(e){ok('geometry readable',false,String(e))}return out}};
G('towel',(g,m,ok)=>{const L=g.line,o=g.open,f=g.folded;
  ok('each towel\'s top edge on the line',o.y===L.y&&f.layers.every(q=>q.y===L.y),{o,L});
  ok('the pegs on the line and on the open towel\'s top edge',g.pegs.length===2&&g.pegs.every(q=>q.y0<L.y&&q.y1>L.y&&q.x0>=o.x&&q.x1<=o.x+o.w),g.pegs);
  ok('the folded towel\'s two layers the same length, both from the line',f.layers.length===2&&f.layers[0].h===f.layers[1].h&&f.layers[0].h===f.h,f);
  const wet={open:m.wet.open,folded:m.wet.folded};
  ok('a wet towel darkest along its lower edge',(wet.open<=0||o.lumBot<o.lumTop)&&(wet.folded<=0||f.layers.every(q=>q.lumBot<q.lumTop)),{o,f});
  const D=g.drips||[],bot=w=>w==='open'?o.y+o.h:f.layers[0].y+f.h;
  ok('every drip below its towel\'s lower edge and above the ground',D.every(d=>d.top>=bot(d.towel)&&d.bottom<g.ground),D);
  const n=w=>D.filter(d=>d.towel===w).length,want={wet:[3,3],later:[0,2],dry:[0,0]}[m.stage];
  ok('the drips: '+want.join(' and '),n('open')===want[0]&&n('folded')===want[1],D);
  ok(m.stage==='dry'?'the sun low':'the sun high',m.stage==='dry'?g.sun.y>(L.y+g.ground)/2:g.sun.y<L.y,g.sun)});
G('tea',(g,m,ok)=>{const V=[['mug',g.mug,g.mugGrains],['pitcher',g.pitcher,g.pitcherGrains]];
  V.forEach(([n,v,gr])=>{ok(n+': grains inside the walls, on the floor, under the liquid\'s top',gr.every(b=>b.x0>=v.wall[0]+2&&b.x1<=v.wall[1]-2&&b.y0>v.top&&b.y1<=v.floor+.5)&&(!gr.length||Math.abs(Math.max(...gr.map(b=>b.y1))-v.floor)<=.5),{v,gr});
    ok(n+': the handle outside the wall',v.handle.x0>=v.wall[1],v.handle)});
  const P=g.pitcher;ok('the ice floats: each top above the surface by 5% to 15% of its height (6 px or more), its bottom below it; under the rim and the spout, inside the walls, the cubes apart',
    g.ice.length===3&&g.ice.every(b=>floats(b,P.top)&&P.top-b.y0>=6-1e-9&&b.y0>P.rim&&b.y0>P.spout[1]&&b.x0>=P.wall[0]+2&&b.x1<=P.wall[1]-2)&&g.ice.every((b,i)=>g.ice.every((c,j)=>i===j||!ov(b,c))),{ice:g.ice,top:P.top});
  ok('the steam above the mug\'s rim, over the mug',g.steam.length===3&&g.steam.every(s=>s.y0<g.mug.rim&&s.y1<s.y0&&s.x>g.mug.wall[0]&&s.x<g.mug.wall[1]),g.steam)});
/* the particles of the crystal: no two touch (atoms of one water excepted), none crosses the block, all inside the water */
const parts=(waters,discs,sq,water,ok,tag)=>{const P=[];waters.forEach((w,i)=>w.forEach(d=>P.push({d,o:'w'+i})));discs.forEach((d,i)=>P.push({d,o:'d'+i}));const bad=[];
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(a.o===b.o)continue;if(Math.hypot(a.d[0]-b.d[0],a.d[1]-b.d[1])<a.d[2]+b.d[2]-.5)bad.push([a.o,b.o])}
  ok((tag||'')+'no two particles overlap',!bad.length,bad.slice(0,6));
  const cut=P.filter(p=>sq.some(b=>dB(p.d[0],p.d[1],b)<p.d[2]-.5));ok((tag||'')+'no particle overlaps the block',!cut.length,cut.slice(0,4));
  const out=P.filter(p=>!water.some(W=>inside(dbox(p.d),W,0)));ok((tag||'')+'every particle inside the water',!out.length,out.slice(0,4))};
G('surface',(g,m,ok)=>{if(m.stage==='three'){const T=g.three;T.blocks.forEach((B,k)=>{const sq=T.squares.filter(b=>inside(b,B,0));
      ok('panel '+(k+1)+': the squares on the floor, in contact',sq.length===8&&sq.every(b=>b.y1===B.floor||sq.some(c=>Math.abs(c.y0-b.y1)<.5&&Math.abs(c.x0-b.x0)<.5)),sq);
      parts(T.waters.filter(w=>w[0][3]===k).map(w=>w.map(d=>d.slice(0,3))),T.discs.filter(d=>d[3]===k).map(d=>d.slice(0,3)),sq,[T.water[k]],ok,'panel '+(k+1)+': ')});return}
  const sq=g.squares,B=g.block;
  ok('the block\'s squares in contact, standing on the floor',sq.every(b=>Math.abs(b.y1-g.floor)<.5||sq.some(c=>Math.abs(c.y0-b.y1)<.5&&Math.abs(c.x0-b.x0)<.5))&&sq.every(b=>sq.some(c=>c!==b&&(Math.abs(c.x0-b.x1)<.5||Math.abs(c.x1-b.x0)<.5||Math.abs(c.y0-b.y1)<.5||Math.abs(c.y1-b.y0)<.5))),sq.length);
  parts(g.waters,g.discs,sq.concat(g.moving||[]),[g.water],ok);
  const touch=g.waters.filter(w=>w.some(d=>sq.some(b=>dB(d[0],d[1],b)<d[2]+1))).length,want={crystal:0,hit:2,'warm/still':0,warm:3,still:0,stir:2}[m.stage];
  ok(`${want} waters touching the surface`,touch===want,touch)});
G('pieces',(g,m,ok)=>{if(m.stage==='same'){ok('the cube and the heap on the table',Math.abs(g.cube.y1-Math.max(...g.heap.map(b=>b.y1)))<.5,{c:g.cube});return}
  const [A,B]=g.beakers,inW=(b,v)=>b.x0>=v.x0&&b.x1<=v.x1&&b.y0>v.top;
  ok('the cube on its inner floor, inside the walls, under the water line',Math.abs(g.cube.y1-A.floor)<.5&&inW(g.cube,A),{c:g.cube,A});
  ok('the heap on its inner floor, inside the walls, under the water line',!g.heap.length||Math.abs(Math.max(...g.heap.map(b=>b.y1))-B.floor)<.5&&g.heap.every(b=>inW(b,B)),{B})});
G('cube',(g,m,ok)=>{const P=g.pieces;if(P){const sep=(a,b)=>a.x1<=b.x0||b.x1<=a.x0||a.y1<=b.y0||b.y1<=a.y0||a.z1<=b.z0||b.z1<=a.z0;
    ok('the 8 pieces\' 3D boxes do not intersect',P.length===8&&P.every((a,i)=>P.every((b,j)=>i===j||sep(a.b,b.b))));
    ok('the pieces drawn back to front',P.every((q,i)=>!i||q.i+q.j+q.k>=P[i-1].i+P[i-1].j+P[i-1].k));
    ok('new faces only on the cut planes',P.every(q=>(q.fills.x==='cut')===(q.i===0)&&(q.fills.y==='cut')===(q.j===0)&&(q.fills.z==='cut')===(q.k===0)));
    const N=g.named;if(N)ok(`the face "new faces" names is a cut face, shows whole and is 60 px or more across (${N.map(q=>q.minW.toFixed(1)).join(', ')} px)`,N.length>0&&N.every(q=>q.cut&&!q.covered&&q.minW>=60),N)}
  (g.grid||[]).forEach((G2,i)=>ok('gridlines inside their face',G2.lines.every(([a,b])=>inPoly(a[0],a[1],G2.face,1.5)&&inPoly(b[0],b[1],G2.face,1.5))));
  if(g.inset)ok('the 1 mm cube in its inset, 60 px or more',g.inset.cube.x1-g.inset.cube.x0>=60&&inside(g.inset.cube,g.inset.box,0),g.inset)});
G('trace',(g,m,ok)=>{const c=m.cur,P=c.plot;(c.traces||[]).forEach(t=>{const pts=t.pts.map(([x,y])=>[(x-P.x0)/(P.x1-P.x0)*P.xmax,(P.y1-y)/(P.y1-P.y0)*P.ymax]);
    ok(`${t.id}: inside the plot box`,t.pts.every(([x,y])=>x>=P.x0-.5&&x<=P.x1+.5&&y>=P.y0-.5&&y<=P.y1+.5));
    const r=run(t.k,t.stirred),want=r.pts.filter(([q])=>q<=P.xmax+1e-9),drawn=t.model;
    ok(`${t.id}: every point the model's output (${pts.length} points)`,(drawn?pts.length===want.length:pts.length<=want.length)&&pts.every(([q,v],i)=>near(q,want[i][0],1e-6*P.xmax)&&near(v,want[i][1],1e-6*P.ymax)),pts.slice(0,3));
    ok(`${t.id}: never falls, never above its final amount`,pts.every(([,v],i)=>(!i||v>=pts[i-1][1]-1e-9)&&v<=r.final*1.001));
    ok(`${t.id}: ${t.stirred?'stirred, solid':'not stirred, dashed'}`,t.dashed===!t.stirred);
    ok(`${t.id}: drawn in its sample's tint`,t.tok===SAMP[t.k].tok)});
  const N=g.names||[];ok('every name in its trace\'s tint, no two names overlapping',N.every(n=>n.tok===SAMP[n.k].tok)&&N.every((a,i)=>N.every((b,j)=>i===j||!ov(a.b,b.b))),N);
  ok('the key\'s line samples dashed for the unstirred traces only',N.every(n=>n.dashed==null||n.dashed===/:u$/.test(n.id)),N);
  ok('every name and chip placed clear of the lines',!(g.miss||[]).length,g.miss);
  (g.jars||[]).forEach(j=>{const v=j.inner;ok(`jar ${j.k}: the solid on its inner floor, inside the walls`,j.grains.every(b=>b.x0>=v.x0&&b.x1<=v.x1&&b.y1<=v.floor+.5),j);
    if(j.rod){const R=j.rod,yr=v.y0,t=(yr-R.y0)/(R.y1-R.y0),xr=R.x0+(R.x1-R.x0)*t;ok(`jar ${j.k}: the rod enters over the rim, its tip inside the walls above the floor`,R.y0<yr&&xr>v.x0+7&&xr<v.x1-7&&R.x1>v.x0+7&&R.x1<v.x1-7&&R.y1+7<v.floor,{R,v})}});
  (g.glasses||[]).forEach(q=>{ok(`glass ${q.k}: inside its walls`,q.inner.x1>q.inner.x0);const I=q.ice||[],v=q.inner;
    if(q.k==='iced')ok('glass iced: the ice floats, each top above the surface by 5% to 15% of its height, its bottom below it; under the rim, inside the walls, the cubes apart',
      I.length===2&&I.every(b=>floats(b,v.top)&&b.y0>v.y0&&b.x0>=v.x0&&b.x1<=v.x1)&&I.every((b,i)=>I.every((c,j)=>i===j||!ov(b,c))),{ice:I,top:v.top});
    else ok(`glass ${q.k}: no ice`,!I.length,I)})});
G('fair',(g,m,ok)=>{const F=g.fair;['A','B'].forEach(n=>{const b=F.beakers[n],v=b.inner;
    ok(`${n}: the sugar on the inner floor, inside the walls`,b.grains.every(q=>q.x0>=v.x0&&q.x1<=v.x1)&&(!b.grains.length||Math.abs(Math.max(...b.grains.map(q=>q.y1))-v.floor)<.5),b.grains);
    if(b.rod){const R=b.rod,t=(b.rim-R.y0)/(R.y1-R.y0),xr=R.x0+(R.x1-R.x0)*t;ok(`${n}: the rod enters over the rim, its tip inside the walls above the floor`,R.y0<b.rim&&xr>b.wall[0]+9&&xr<b.wall[1]-9&&R.x1>b.wall[0]+9&&R.x1<b.wall[1]-9&&R.y1+7<v.floor,{R,b:b.wall})}
    if(b.watch)ok(`${n}: the stopwatch outside the beaker`,!ov(b.watch,b.box)&&!ov(b.watch,F.beakers[n==='A'?'B':'A'].box),b.watch);
    ok(`${n}: no chip over a beaker`,F.chips[n].every(q=>!ov(q,F.beakers.A.box)&&!ov(q,F.beakers.B.box)))});
  if(g.timeline){const T=g.timeline;ok('both groups of trial marks on the one time line',['A','B'].every(n=>T.marks[n].length===3&&T.marks[n].every(q=>q.y0===T.y&&q.x>T.x0&&q.x<T.x1))&&T.marks.A.every(q=>q.y1<T.y)&&T.marks.B.every(q=>q.y1>T.y),T)}});
/* contrast (WCAG) of #rrggbb or rgb() pairs */
const hexOf=s=>{s=String(s).trim();if(s[0]==='#')return s;const v=s.match(/\d+(\.\d+)?/g).slice(0,3).map(Number);return '#'+v.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('')};
const lum=h=>{h=hexOf(h);const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page; 8.3's PANEL83) */
const PANEL84=`window.__panel84=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
/* labels against lines (traces, reference lines, leaders, motion lines, arrows, brackets) of the last paint, from meta().cur (run in the
   page; 8.3's LINES83): a hit is a line whose stroke reaches a label's box; a leader is not tested against the label it ends at */
const LINES84=`window.__lines84=function(id){const m=Deck.sims[id].meta(),c=m.cur;if(!c)return {hits:['no paint'],n:0};const hits=[];
  const inb=(b,x,y)=>x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1,cr=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
  const ss=(a,b,c,d)=>cr(a,b,c)*cr(a,b,d)<0&&cr(c,d,a)*cr(c,d,b)<0,pb=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
  const ps=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
  const sb=(a,b,B)=>{if(inb(B,...a)||inb(B,...b))return 0;const K=[[B.x0,B.y0],[B.x1,B.y0],[B.x1,B.y1],[B.x0,B.y1]];for(let i=0;i<4;i++)if(ss(a,b,K[i],K[(i+1)%4]))return 0;return Math.min(pb(B,...a),pb(B,...b),...K.map(k=>ps(k[0],k[1],a,b)))};
  for(const L of c.lines){const end=L.pts[L.pts.length-1];for(const b of c.labels){if(L.kind==='leader'&&pb(b,...end)<=10)continue;
    for(let i=1;i<L.pts.length;i++){const d=sb(L.pts[i-1],L.pts[i],b);if(d<L.w/2){hits.push(L.kind+' '+(L.id||'')+' × '+b.s+' ('+d.toFixed(1)+' px)');break}}}}
  return {hits,n:c.lines.length*c.labels.length}};0`;
module.exports={NB,plain,agrees,near,eq,rel,T10,SUCROSE,at,DIS,dissolve,cs,TEA,JAR,REC8,REC9,BASIS,SAMP,run,SHEET,cube,CUBES,AXIS,W,ARITH,O2,MISSIONS,NUM,CAP,AXT,STAGES,GEO,contrast,hexOf,PANEL84,LINES84};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(NUM.filter(n=>!n[2]));
  const tb=Object.entries(SHEET.tEnd).filter(([k,v])=>{const [s,st]=k.split(':'),r=run(s,st==='s');return !rel(r.tEnd,v,.005)});
  console.log(`facts: ${ARITH.length} printed values, ${NUM.length} lines, ${STAGES.length} stages, ${Object.keys(SHEET.tEnd).length} tEnds: ${bad.length||tb.length?'FAIL '+JSON.stringify(bad.concat(tb)):'PASS'}`);process.exitCode=bad.length||tb.length?1:0}
