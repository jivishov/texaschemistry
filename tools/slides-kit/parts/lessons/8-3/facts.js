// Lesson 8.3: every fact the deck states, recomputed here from the lesson sheet's own data (workshop/lessons/8-3.md, "Data the deck may
// use") and not from the deck's code. Used by chem.js (the placed deck) and scratch-check.js (the bench). Same shape as
// parts/lessons/8-1/facts.js: ARITH holds the printed values [name, value, as printed]; STAGES the facts of each of the 46 stages
// [animation, stage, meta => [name, pass, info]]; NUM the lines of the slides that print a number [slide, text, true when it recomputes].
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* rounding half up, in tenths (plan section 4: 11.45 shows as "about 11.5 g") */
const r1=x=>Math.floor(x*10+.5+1e-9)/10;
/* ---------- data, copied from the lesson sheet ---------- */
const T10=[0,10,20,30,40,50,60,70,80,90,100];
const SOL={KNO3:[13.6,21.4,31.9,45.6,62.9,84.2,109.2,138.1,170.3,205.8,242.5],NaNO3:[73.0,79.9,87.3,95.3,104.1,113.7,123.7,135.3,147.5,161.1,176.2],
  KCl:[27.8,30.9,34.0,37.1,40.0,42.9,45.8,48.5,51.2,53.8,56.4],NaCl:[35.6,35.7,35.9,36.1,36.4,36.7,37.0,37.5,37.9,38.5,39.0],
  NH4Cl:[29.7,33.5,37.5,41.6,45.9,50.4,55.0,59.9,65.0,70.4,76.2],NaC2H3O2:[36.1,40.4,46.6,55.0,66.4,82.1,139.8,145.7,153.2,161.1,169.5]};
const NA2SO4={T:[0,10,15,20,25,30,35,40,50,60,70,80,90,100],s:[5.0,9.0,13.2,19.4,28.0,40.0,49.4,48.2,46.8,45.3,44.5,43.7,42.9,42.7],peak:{T:32.4,s:50}};
const CE={T:[0,15,21,31.6,45.6,50,60,65],s:[21.0,11.9,9.7,7.2,5.2,4.7,3.9,3.6]};
const SUC=[179.2,190.5,203.9,219.5,238.1,260.4,287.3,320.5,362.1,415.7,487.2];
const O2={T:[0,5,10,15,20,25,30,35],v:[14.62,12.77,11.29,10.08,9.09,8.26,7.56,6.95]};
const TCEQ={exceptional:[6.0,4.0],high:[5.0,3.0],intermediate:[4.0,3.0],limited:[3.0,2.0]},AGRI={stress:3,kill:2};
const CO2=[[0,3.31],[20,1.74],[40,1.07]];
const HEAT={from:58,all:79,trace:[[1,51.8],[8,54.8],[60,53.3]],boil:100};
const TOL=2;
/* each curve's points as plotted: the 10 °C table, Na2SO4 with its peak between 30 and 35 °C, Ce2(SO4)3 to 65 °C */
const PTS={};Object.keys(SOL).forEach(k=>PTS[k]=T10.map((t,i)=>[t,SOL[k][i]]));
PTS.Na2SO4=NA2SO4.T.map((t,i)=>[t,NA2SO4.s[i]]);PTS.Na2SO4.splice(6,0,[NA2SO4.peak.T,NA2SO4.peak.s]);PTS.Ce=CE.T.map((t,i)=>[t,CE.s[i]]);
const read=(c,T)=>{const P=PTS[c];for(let i=1;i<P.length;i++)if(T<=P[i][0]+1e-9)return P[i-1][1]+(P[i][1]-P[i-1][1])*(T-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[P.length-1][1]};
const tempFor=(c,v)=>{const P=PTS[c];for(let i=1;i<P.length;i++){const a=P[i-1][1],b=P[i][1];if(b>a&&v>=a&&v<=b)return P[i-1][0]+(P[i][0]-P[i-1][0])*(v-a)/(b-a)}return null};
const klass=(c,T,v)=>{const r=read(c,T);return v<r-TOL?'below':v>r+TOL?'above':'at'};
/* the crossing of KNO3 and NaCl, straight lines between their 10 °C points */
const CROSS=(()=>{for(let t=0;t<100;t+=10){const a=read('KNO3',t)-read('NaCl',t),b=read('KNO3',t+10)-read('NaCl',t+10);if(a*b<0)return t+10*a/(a-b)}return null})();
/* ---------- the numbers the deck prints, recomputed ---------- */
const W={cool:read('KNO3',60)-read('KNO3',20),ido:read('NH4Cl',80)-read('NH4Cl',20),wedo:read('KCl',90)-read('KCl',10),more:read('KNO3',40)-50,per100:30*100/50,
  solid:(30*100/50-read('KCl',50))*50/100,tempT:tempFor('NH4Cl',40),s15:(read('KNO3',50)-read('KNO3',20)),yd1:read('NaNO3',70)-read('NaNO3',20),yd2:read('NH4Cl',60)-read('NH4Cl',20),
  yd3:read('KCl',60)-read('KCl',0),r5:read('NaNO3',60)-110,o2half:O2.v[6]/O2.v[0],we6:null};
W.wedoHalf=W.wedo/2;W.s15half=W.s15/2;W.yd2half=W.yd2/2;
const ARITH=[['cooling KNO3, 60 to 20 °C (g)',W.cool,'77.3'],['I do: NH4Cl, 80 to 20 °C (g)',W.ido,'27.5'],['we do: KCl, 90 to 10 °C, per 100 g (g)',W.wedo,'22.9'],
  ['we do: half, for 50 g of water (g)',W.wedoHalf,'11.45'],['we do: as printed (g)',r1(W.wedoHalf),'11.5'],['below: room left at 40 °C (g)',W.more,'12.9'],['above: 30 g in 50 g of water, per 100 g (g)',W.per100,'60'],
  ['above: solid at the bottom in 50 g of water (g)',W.solid,'8.55'],['above: as printed (g)',r1(W.solid),'8.6'],['readT: the temperature for 40 g of NH4Cl (°C)',Math.round(W.tempT),'26'],
  ['the KNO3 and NaCl crossing (°C)',CROSS,'22.96']];
/* the deck's own constants: the curves' basis (g per 100 g of water), the bus model's seats, the checkpoint routine's think, talk and
   write seconds, the hours of the TCEQ mean, the dawn reading of u83-r11, the missions (lesson sheet, "Missions") */
const BASIS=100,BUS=8,ROUTINE=[30,60,90],MEANH=24,DAWN=4.2,MISSIONS=[['Reading the curves',6,'readings'],['Saturated or not',4,'cases'],['Ponds and hand warmers',4,'cases']];
const rd=Math.round,inc=a=>a.every((x,i)=>!i||x>a[i-1]),dec=a=>a.every((x,i)=>!i||x<a[i-1]),o2=T=>O2.v[O2.T.indexOf(T)];
/* every line of the slides that prints a number: [slide, the text as the slide shows it (sub- and superscripts as characters), true when
   each of its numbers recomputes from the data above]; the feedback lines of the checks (data-fb) count as the slide's text */
const NUM=[
  ['s02','Still 8 riders.',BUS===8],
  ['s04','Fresh water holds 14.62 mg/L of oxygen at 0 °C. About how much at 30 °C?',o2(0)===14.62&&o2(30)!==undefined],
  ['s06','At 20 °C, 100 g of water holds 35.9 g of salt, or 203.9 g of sugar.',read('NaCl',20)===35.9&&SUC[2]===203.9&&BASIS===100],
  ['s08','It is in grams per 100 g of water.',BASIS===100],
  ['s08','Potassium nitrate (KNO₃) rises from 13.6 g to 242.5 g.',read('KNO3',0)===13.6&&read('KNO3',100)===242.5&&inc(SOL.KNO3)],
  ['s08','Sodium chloride (NaCl) barely changes: 35.6 g to 39.0 g.',read('NaCl',0)===35.6&&read('NaCl',100)===39.0&&read('NaCl',100)-read('NaCl',0)<TOL*2],
  ['s08','Which dissolves more in 100 g of water at 20 °C: KNO₃ or NaCl? Which at 60 °C?',read('NaCl',20)>read('KNO3',20)&&read('KNO3',60)>read('NaCl',60)],
  ['s08','NaCl at 20 °C; KNO₃ at 60 °C',read('NaCl',20)>read('KNO3',20)&&read('KNO3',60)>read('NaCl',60)],
  ['s08','The curves cross. 20 °C: NaCl 35.9 g, KNO₃ 31.9 g. 60 °C: KNO₃ 109.2 g.',read('NaCl',20)===35.9&&read('KNO3',20)===31.9&&read('KNO3',60)===109.2&&CROSS>20&&CROSS<60],
  ['s08','At 20 °C, NaCl\'s 35.9 g is more than KNO₃\'s 31.9 g.',read('NaCl',20)===35.9&&read('KNO3',20)===31.9],
  ['s08','At 60 °C, KNO₃ dissolves 109.2 g, far more than NaCl\'s 37.0 g.',read('KNO3',60)===109.2&&read('NaCl',60)===37.0],
  ['s09','Sodium sulfate rises to about 50 g at 32.4 °C, then falls.',NA2SO4.peak.s===50&&NA2SO4.peak.T===32.4&&NA2SO4.s[NA2SO4.s.length-1]<NA2SO4.peak.s],
  ['s09','Cerium(III) sulfate falls from 21.0 g to 3.6 g.',CE.s[0]===21.0&&CE.s[CE.s.length-1]===3.6&&dec(CE.s)],
  ['s09','Sugar dissolves far more: 179.2 g at 0 °C, 487.2 g at 100 °C.',SUC[0]===179.2&&SUC[10]===487.2&&SUC[10]>BASIS*2],
  ['s09','It falls from 21.0 g at 0 °C to 3.6 g at 65 °C.',CE.T[0]===0&&CE.s[0]===21.0&&CE.T[CE.T.length-1]===65&&CE.s[CE.s.length-1]===3.6],
  ['s09','Sodium chloride rises slightly, from 35.6 g to 39.0 g.',read('NaCl',0)===35.6&&read('NaCl',100)===39.0],
  ['s09','Sodium sulfate rises steeply to 32.4 °C, then falls.',NA2SO4.peak.T===32.4],
  ['s09','Sodium sulfate: USGS, 1923. Cerium(III) sulfate: data of 1904, 0 to 65 °C.',CE.T[0]===0&&CE.T[CE.T.length-1]===65], // the years: the sources' dates (chem.js SAYS)
  ['s10','KCl at 40 °C: up to the curve, across: 40.0 g.',agrees(read('KCl',40),'40.0')],
  ['s10','At what temperature does 100 g of water hold just 40 g of NH₄Cl?',W.tempT>20&&W.tempT<30],
  ['s10','Across from 40 g to the NH₄Cl curve, then down: about 26 °C.',rd(W.tempT)===26],
  ['s10','A reading within ±2 g per 100 g of water is accepted.',TOL===2],
  ['s10','From the curves, about how much KCl dissolves in 100 g of water at 80 °C?',rd(read('KCl',80))===51],
  ['s10','about 38 g',rd(read('NaCl',80))===38],['s10','about 51 g',rd(read('KCl',80))===51],['s10','about 65 g',rd(read('NH4Cl',80))===65],
  ['s10','The KCl curve reads 51.2 g at 80 °C.',read('KCl',80)===51.2],
  ['s10','That is sodium chloride at 80 °C.',rd(read('NaCl',80))===38],['s10','That is ammonium chloride at 80 °C.',rd(read('NH4Cl',80))===65],
  ['s11','Plot the solute added per 100 g of water.',BASIS===100],
  ['s11','50 g of KNO₃ in 100 g of water at 40 °C.',klass('KNO3',40,50)==='below'],
  ['s11','The curve reads 62.9 g. About 12.9 g more could dissolve.',read('KNO3',40)===62.9&&agrees(W.more,'12.9')],
  ['s11','Within ±2 g of the curve, treat it as saturated.',TOL===2],
  ['s11','A clear solution holds 110 g of NaNO₃ in 100 g of water at 60 °C.',klass('NaNO3',60,110)==='below'],
  ['s11','The curve reads 123.7 g at 60 °C. About 14 g more could dissolve.',read('NaNO3',60)===123.7&&rd(W.r5)===14],
  ['s11','110 g is about 14 g below the curve. That is outside ±2 g.',rd(W.r5)===14&&W.r5>TOL],
  ['s11','The curve reads 123.7 g, more than 110 g.',read('NaNO3',60)===123.7&&123.7>110],
  ['s12','30 g of KCl goes into 50 g of water at 50 °C. Where is its point?',klass('KCl',50,W.per100)==='above'],
  ['s12','30 g in 50 g of water is 60 g per 100 g. The curve reads 42.9 g.',W.per100===60&&read('KCl',50)===42.9],
  ['s12','Curves are per 100 g of water.',BASIS===100],['s12','Scale first: for 50 g of water, double the grams.',BASIS/50===2],
  ['s15','100 g of water, saturated with KNO₃ at 60 °C: 109.2 g dissolved.',read('KNO3',60)===109.2],
  ['s15','Cool it to 20 °C. What will you see?',read('KNO3',20)<read('KNO3',60)],
  ['s15','At 20 °C it holds only 31.9 g. 77.3 g crystallizes.',read('KNO3',20)===31.9&&agrees(W.cool,'77.3')],
  ['s15','For 50 g of water, take half.',50/BASIS===.5],
  ['s15','50 g of water is saturated with KNO₃ at 50 °C (84.2 g per 100 g). It cools to 20 °C (31.9 g per 100 g). About how much crystallizes?',read('KNO3',50)===84.2&&read('KNO3',20)===31.9],
  ['s15','about 52 g',rd(W.s15)===52],['s15','about 26 g',rd(W.s15half)===26],['s15','about 42 g',rd(read('KNO3',50)/2)===42],
  ['s15','84.2 g − 31.9 g = 52.3 g per 100 g. Half for 50 g: 26.2 g.',agrees(W.s15,'52.3')&&agrees(r1(W.s15half),'26.2')],
  ['s15','That is for 100 g of water. Scale it to 50 g.',BASIS===100],['s15','That is half the solubility at 50 °C.',rd(read('KNO3',50)/2)===42],
  ['s16','In one tested pouch: 51.8 °C after 1 minute.',eq(HEAT.trace[0],[1,51.8])],
  ['s16','At most 54.8 °C, after 8 minutes.',eq(HEAT.trace[1],[8,54.8])&&HEAT.trace.every(([,t])=>t<=54.8)],
  ['s16','Still 53.3 °C after 60 minutes.',eq(HEAT.trace[2],[60,53.3])],
  ['s16','Above 58 °C the crystals begin to dissolve. All are dissolved at 79 °C.',HEAT.from===58&&HEAT.all===79],
  ['s17','Water at 0 °C holds 14.62 mg/L of oxygen. About how much at 30 °C?',o2(0)===14.62],
  ['s17','At 0 °C: 14.62 mg/L. At 30 °C: 7.56 mg/L, about half.',o2(0)===14.62&&o2(30)===7.56&&near(W.o2half,.5,.02)],
  ['s18','A 24-hour average (mean) of 5.0 mg/L. A minimum of 3.0 mg/L.',MEANH===24&&eq(TCEQ.high,[5.0,3.0])],
  ['s18','below 3 mg/L, most warmwater fish are stressed.',AGRI.stress===3],
  ['s19','3. Scale to the water: 50 g of water, take half.',50/BASIS===.5],
  ['s19','100 g of water, saturated with NH₄Cl at 80 °C, cools to 20 °C.',read('NH4Cl',80)===65.0&&read('NH4Cl',20)===37.5],
  ['s19','65.0 g − 37.5 g = 27.5 g',agrees(W.ido,'27.5')],
  ['s19','50 g of water, saturated with KCl at 90 °C, cools to 10 °C.',read('KCl',90)===53.8&&read('KCl',10)===30.9],
  ['s19','53.8 g − 30.9 g = 22.9 g. Half: about 11.5 g',agrees(W.wedo,'22.9')&&agrees(r1(W.wedoHalf),'11.5')],
  ['s19','1. 100 g of water, saturated with NaNO₃ at 70 °C (135.3 g), cools to 20 °C (87.3 g).',read('NaNO3',70)===135.3&&read('NaNO3',20)===87.3],
  ['s19','135.3 g − 87.3 g = 48.0 g',agrees(W.yd1,'48.0')],
  ['s19','2. 50 g of water is saturated with NH₄Cl at 60 °C (55.0 g per 100 g). It cools to 20 °C (37.5 g per 100 g).',read('NH4Cl',60)===55.0&&read('NH4Cl',20)===37.5],
  ['s19','g per 100 g. Half:',BASIS===100],
  ['s19','55.0 g − 37.5 g = 17.5 g per 100 g. Half: 8.75 g, about 8.8 g',agrees(W.yd2,'17.5')&&agrees(W.yd2half,'8.75')&&agrees(r1(W.yd2half),'8.8')],
  ['s19','3. 100 g of water, saturated with KCl at 60 °C (45.8 g), cools to 0 °C (27.8 g).',read('KCl',60)===45.8&&read('KCl',0)===27.8],
  ['s19','45.8 g − 27.8 g = 18.0 g',agrees(W.yd3,'18.0')],
  ['s20','Think · 30 s',ROUTINE[0]===30],['s20','Talk · 60 s',ROUTINE[1]===60],['s20','Write · 90 s',ROUTINE[2]===90],
  ['s22','58 79 dissolve',HEAT.from===58&&HEAT.all===79],
  ['s22','above 79 °C, all crystals dissolve?',HEAT.all<HEAT.boil],
  ['s22','Boiling water is well above 79 °C, so all crystals dissolve.',HEAT.all<HEAT.boil],
  ['s23','A pond reads 4.2 mg/L of oxygen at dawn.',DAWN<TCEQ.high[0]&&DAWN>TCEQ.high[1]],
  ['s23','What kind of number is 5.0 mg/L?',TCEQ.high[0]===5.0],
  ['s23','No. 5.0 mg/L is a mean.',TCEQ.high[0]===5.0],
  ['s23','4.2 mg/L is above the of 3.0 mg/L.',DAWN>TCEQ.high[1]],
  ['s23','24-hour test minimum',MEANH===24],['s23','a 24-hour mean?',MEANH===24],['s23','above the 3.0 mg/L minimum?',TCEQ.high[1]===3.0],
  ['s23','No, the student is not right. 5.0 mg/L is a 24-hour mean. One reading cannot test it. 4.2 mg/L is above the minimum of 3.0 mg/L.',MEANH===24&&TCEQ.high[0]===5.0&&DAWN>TCEQ.high[1]],
  ['s24','Fresh water holds 14.62 mg/L of oxygen at 0 °C. About how much at 30 °C?',o2(0)===14.62],
  ['s24','7.56 mg/L at 30 °C: about half.',o2(30)===7.56&&near(W.o2half,.5,.02)],
  ['s24','Fresh water holds mg/L of oxygen at 0 °C, but only mg/L at 30 °C.',o2(0)>o2(30)],
  ['s24','less oxygen 14.62 7.56',o2(0)===14.62&&o2(30)===7.56],
  ['s24','Warm water holds more sugar, but less oxygen. Fresh water holds 14.62 mg/L of oxygen at 0 °C, but only 7.56 mg/L at 30 °C.',inc(SUC)&&dec(O2.v)&&o2(0)===14.62&&o2(30)===7.56],
  ...MISSIONS.map(([n,k,w])=>['s26',`${n} ${k} ${w}`,k>0])];
/* ---------- the captions (plan section 4) ---------- */
const CAP={bus:'An everyday model: a full bus at a busy stop.',pondM:'An illustration of a stock pond on a still August morning.',pondD:'A sketch of the daily pattern. It is not measured data.',
  sat:'A model. Real solutions hold far more particles.',odd:'Sodium sulfate: USGS, 1923. Cerium(III) sulfate: data of 1904, 0 to 65 °C.',warmer:'The pouch stays sealed. Only the teacher resets it, with tongs.',
  gasCurve:'Fresh water in contact with air at sea-level pressure.',gasEsc:'A model. Real molecules are far smaller and more numerous.'};
const AXT=['Solubility (g per 100 g of water)','Temperature (°C)','Dissolved oxygen (mg/L)'];
const texts=m=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' '));
const has=(m,...t)=>t.every(x=>texts(m).includes(x)),none=(m,re)=>!texts(m).filter(s=>!AXT.includes(s)).some(s=>re.test(s));
const joined=(m,s)=>texts(m).join(' ').includes(s);
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{let p;try{p=fn(m)}catch(e){p=false}return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:undefined})]}]);
/* bus */
const bus=m=>m.riders===BUS&&m.seats===BUS&&m.caption===CAP.bus&&none(m,/same|stays|still|change/i);
S('bus','full','8 seats, all full; two waiting; no rider count yet',m=>bus(m)&&m.swaps===0&&m.newRiders===0&&has(m,'8 seats, all full','bus stop')&&none(m,/riders|new/));
S('bus','swap','two riders off, two on: 8 riders, 2 new',m=>bus(m)&&m.swaps===1&&m.newRiders===2&&has(m,'8 riders'));
S('bus','again','two more swap: 8 riders, 4 new',m=>bus(m)&&m.swaps===2&&m.newRiders===4&&has(m,'8 riders'));
/* pond */
const morning=m=>m.caption===CAP.pondM&&none(m,/oxygen|O₂/i)&&m.bar===null;
const daily=m=>m.caption===CAP.pondD&&m.barNumbers===false&&none(m,/\d/)&&m.order[0]>m.order[1]&&m.order[1]>m.order[2]&&has(m,'oxygen','more','less');
S('pond','calm','the fish below the surface; no word of oxygen',m=>morning(m)&&!m.fishAtSurface);
S('pond','gulp','the fish crowd the surface; no word of oxygen (the prediction stands on it)',m=>morning(m)&&m.fishAtSurface);
S('pond','day','sun high, bubbles, "oxygen from plants", the bar high; nothing of the night',m=>daily(m)&&m.bar===m.order[0]&&m.bubbles&&has(m,'oxygen from plants')&&none(m,/night|fall|drop|low/i));
S('pond','night','a moon, no bubbles, what still uses oxygen, the bar lower; nothing of dawn',m=>daily(m)&&m.bar===m.order[1]&&!m.bubbles&&has(m,'fish, algae and plants still use oxygen')&&none(m,/dawn|lowest|daylight/i));
S('pond','dawn','the sun low, the bar at its lowest, the fish at the surface',m=>daily(m)&&m.bar===m.order[2]&&m.fishAtSurface);
/* sat */
const sat=m=>m.caption===CAP.sat;
S('sat','one','4 particles dissolved, no solid',m=>sat(m)&&m.dissolved===4&&!m.heap);
S('sat','more','12 particles dissolved, no solid; no limit shown (the prediction stands on it)',m=>sat(m)&&m.dissolved===12&&!m.heap&&none(m,/limit|stays|bottom|left|joined/i));
S('sat','limit','12 dissolved and a heap at the bottom',m=>sat(m)&&m.dissolved===12&&m.heap&&!m.closeUp);
S('sat','close/still','the close view, both counters at 0; no outcome (the prediction stands on it)',m=>sat(m)&&m.dissolved===12&&m.closeUp&&m.left===0&&m.joined===0&&has(m,'left the solid: 0','joined the solid: 0')&&none(m,/still 12|: 2/));
S('sat','close','two leave and two join: the counters equal, dissolved still 12',m=>sat(m)&&m.dissolved===12&&m.left===2&&m.joined===2&&has(m,'left the solid: 2','joined the solid: 2','dissolved: still 12'));
/* seed */
const seed=m=>none(m,/saturated/i)&&has(m,'A','B','C');
S('seed','drop','one 60 px crystal in each beaker; no outcome (the prediction stands on it)',m=>seed(m)&&eq(m.size,{A:60,B:60,C:60})&&none(m,/dissolve|grow|spread|leave|join/i));
S('seed','A','A\'s crystal gone: "A: it dissolves"',m=>seed(m)&&m.size.A===0&&m.size.B===60&&joined(m,'A: it dissolves')&&!joined(m,'B:'));
S('seed','B','B\'s crystal the same, leave and join',m=>seed(m)&&m.size.B===60&&has(m,'leave','join')&&joined(m,'B: no more dissolves overall')&&!joined(m,'C:'));
S('seed','C','C\'s crystal larger, crystals spread',m=>seed(m)&&m.size.C>60&&m.spread>0&&joined(m,'C: it grows. Crystals spread.'));
/* curves: the shared checks of every stage, then each stage's own */
const AXR={250:1,80:1,60:1};
const curveOK=m=>{if(!AXR[m.range[1]])return false;for(const c of m.curves)if(!eq(m.points[c],PTS[c]))return false;
  for(const ch of m.chips){if(ch.c==='Na2SO4'&&ch.T===NA2SO4.peak.T){if(ch.v!==NA2SO4.peak.s)return false}else if(ch.c&&ch.temp==null&&!near(ch.v,read(ch.c,ch.T),.05))return false;
    if(!has(m,ch.txt.replace(/\u00a0/g,' ')))return false}
  return m.classes.every(k=>k.cls===klass(k.c,k.T,k.v))};
const nums=m=>texts(m).filter(s=>!AXT.includes(s)&&!/^\d+$/.test(s));
const C=(st,what,fn)=>S('curves',st,what,m=>curveOK(m)&&fn(m));
C('rise/still','the axes, 0 to 250 g, no curve and no word of the outcome',m=>m.range[1]===250&&!m.curves.length&&!nums(m).length);
C('rise','KNO₃ drawn; 13.6 g at 0 °C, 242.5 g at 100 °C',m=>eq(m.curves,['KNO3'])&&has(m,'KNO₃','13.6 g at 0 °C','242.5 g at 100 °C'));
C('flat','NaCl added: 35.6 g at 0 °C, 39.0 g at 100 °C; the crossing between 20 and 30 °C',m=>eq(m.curves,['KNO3','NaCl'])&&has(m,'NaCl','35.6 g at 0 °C','39.0 g at 100 °C')&&m.cross>20&&m.cross<30&&near(m.cross,CROSS,1e-9)&&agrees(CROSS,'22.96'));
C('flat/q','two guides and four dots, no numbers (slide 8\'s check)',m=>m.rings.length===4&&m.rings.every(r=>near(r.v,read(r.c,r.T),1e-9))&&eq(m.rings.map(r=>r.T),[20,20,60,60])&&nums(m).every(s=>/^(KNO₃|NaCl)$/.test(s)));
C('odd/still','the axes, 0 to 60 g, no curve (the prediction stands on it)',m=>m.range[1]===60&&!m.curves.length&&!nums(m).length);
C('odd','Na₂SO₄ to its peak and down, Ce₂(SO₄)₃ falling to 65 °C; about 50 g at 32.4 °C',m=>eq(m.curves,['Na2SO4','Ce'])&&eq(m.peak,NA2SO4.peak)&&m.points.Ce[m.points.Ce.length-1][0]===65&&has(m,'about 50 g at 32.4 °C','Na₂SO₄','Ce₂(SO₄)₃')&&m.caption===CAP.odd);
C('read','KCl at 40 °C: 40.0 g (we1)',m=>eq(m.curves,['KCl','NaCl','NH4Cl'])&&has(m,'40.0 g')&&near(read('KCl',40),40.0,.05));
C('readT','40 g of NH₄Cl: about 26 °C (we3, ±4 °C)',m=>near(m.tempFor,W.tempT,1e-9)&&has(m,'about 26 °C')&&near(26,W.tempT,4));
C('read/q','the three curves, no guide and no number (slide 10\'s check)',m=>eq(m.curves,['KCl','NaCl','NH4Cl'])&&!m.chips.length&&nums(m).every(s=>/^(KCl|NaCl|NH₄Cl)$/.test(s)));
C('below','50 g of KNO₃ at 40 °C, below 62.9 g: 12.9 g more could dissolve (we4)',m=>eq(m.curves,['KNO3','NaNO3'])&&m.classes[0].cls==='below'&&near(m.more,W.more,1e-9)&&agrees(W.more,'12.9')&&has(m,'12.9 g more','could dissolve')&&m.rings.length===1);
C('above/still','KCl alone, the mixture beside it; no point yet (the prediction stands on it)',m=>eq(m.curves,['KCl'])&&!m.rings.length&&has(m,'30 g of KCl','in 50 g of water','at 50 °C')&&none(m,/60 g|42\.9/));
C('above','60 g per 100 g at 50 °C, above 42.9 g (we5)',m=>m.classes[0].cls==='above'&&m.mix.per100===W.per100&&has(m,'60 g at 50 °C','42.9 g','30 g in 50 g of water = 60 g per 100 g'));
C('above/two','the two cases beside the graph; about 8.6 g of solid',m=>near(m.solid,W.solid,1e-9)&&has(m,'Solid at the bottom:','the liquid is','saturated.','No solid at all:','supersaturated.','about 8.6 g of solid'));
C('sum','three points at 40 °C: unsaturated, saturated, supersaturated',m=>eq(m.classes.map(k=>k.cls),['below','at','above'])&&has(m,'unsaturated','saturated','supersaturated'));
C('sum/blank','the same three points, no class words (slide 13\'s write)',m=>eq(m.classes.map(k=>k.cls),['below','at','above'])&&none(m,/saturated/));
C('cool/still','109.2 g at 60 °C, the beaker clear; no outcome (the prediction stands on it)',m=>has(m,'109.2 g','60 °C','100 g of water')&&none(m,/31\.9|77\.3|crystal/)&&m.inset.temp===60&&!m.inset.crystals);
C('cool','down the curve to 31.9 g at 20 °C: 77.3 g crystallizes (we7)',m=>near(m.crystals,W.cool,1e-9)&&agrees(W.cool,'77.3')&&has(m,'31.9 g','109.2 g − 31.9 g =','77.3 g crystallizes','20 °C','crystals')&&m.inset.crystals);
C('ex/ido','NH₄Cl: 65.0 g at 80 °C, 37.5 g at 20 °C (we8)',m=>eq(m.curves,['NH4Cl'])&&has(m,'65.0 g','37.5 g')&&near(m.diff,W.ido,1e-9)&&none(m,/27\.5/));
C('ex/wedo','KCl: 53.8 g at 90 °C, 30.9 g at 10 °C (we9)',m=>eq(m.curves,['KCl'])&&has(m,'53.8 g','30.9 g')&&near(m.diff,W.wedo,1e-9)&&none(m,/22\.9|11\.5/));
/* warmer */
const wm=m=>m.caption===CAP.warmer&&m.belowMelt===HEAT.trace.every(([,t])=>t<HEAT.from)&&m.belowMelt&&m.melt===HEAT.from&&m.dissolved===HEAT.all&&HEAT.all<HEAT.boil;
S('warmer','clear','the liquid clear, room temperature; no crystal and no reading (the prediction stands on it)',m=>wm(m)&&!m.crystals&&has(m,'room temperature')&&none(m,/°C|crystal|heat/i));
S('warmer','flex','crystals start on the disc',m=>wm(m)&&m.crystals&&!m.filled);
S('warmer','spread','crystals through the pouch: 51.8 °C after 1 minute',m=>wm(m)&&m.filled&&eq(m.readings,[[1,51.8]])&&has(m,'one tested pouch: 51.8 °C after 1 minute'));
S('warmer','max','54.8 °C at most after 8 minutes, 53.3 °C after 60, all under 58 °C',m=>wm(m)&&eq(m.readings,HEAT.trace)&&m.readings.every((r,i)=>!i||r[0]>m.readings[i-1][0])&&has(m,'54.8 °C at most, after 8 minutes','53.3 °C after 60 minutes'));
S('warmer','reset','in boiling water with tongs: above 58 °C, all dissolved at 79 °C',m=>wm(m)&&m.pot&&has(m,'crystals begin to dissolve above 58 °C','all dissolved at 79 °C'));
/* gas */
const gasNo=/air|oxygen|vapor|bubble|gas|O₂/i;
S('gas','curve/still','the 0 °C point alone, 14.62 mg/L; no other value (the prediction stands on it)',m=>eq(m.points,[[0,O2.v[0]]])&&has(m,'14.62 mg/L at 0 °C')&&none(m,/7\.56/)&&m.caption===CAP.gasCurve);
S('gas','curve','the eight points, falling; 7.56 mg/L at 30 °C, about half',m=>eq(m.points,O2.T.map((t,i)=>[t,O2.v[i]]))&&m.falls&&has(m,'14.62 mg/L at 0 °C','7.56 mg/L at 30 °C')&&near(W.o2half,.5,.02)&&m.caption===CAP.gasCurve);
S('gas','escape','cold holds more, one leaves; warm, three leave',m=>eq(m.leaving,{cold:1,warm:3})&&m.held.cold>m.held.warm&&has(m,'cold','warm')&&m.caption===CAP.gasEsc);
S('gas','glass/cold','a glass of chilled water, no bubbles; no word names them',m=>!m.bubbles&&has(m,'chilled')&&none(m,gasNo));
S('gas','glass/warm','bubbles inside the glass, room temperature; no word names them',m=>m.bubbles&&has(m,'room temperature')&&none(m,gasNo));
/* contrast (WCAG) of #rrggbb pairs */
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page; 8.1's PANEL81) */
const PANEL83=`window.__panel83=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
/* labels against lines (curves, guides, brackets, leaders) of the last paint, from meta().cur (run in the page): a hit is a line whose
   stroke reaches a label's box; a leader is not tested against the label it ends at */
const LINES83=`window.__lines83=function(id){const m=Deck.sims[id].meta(),c=m.cur;if(!c)return {hits:['no paint'],n:0};const hits=[];
  const inb=(b,x,y)=>x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1,cr=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
  const ss=(a,b,c,d)=>cr(a,b,c)*cr(a,b,d)<0&&cr(c,d,a)*cr(c,d,b)<0,pb=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
  const ps=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
  const sb=(a,b,B)=>{if(inb(B,...a)||inb(B,...b))return 0;const K=[[B.x0,B.y0],[B.x1,B.y0],[B.x1,B.y1],[B.x0,B.y1]];for(let i=0;i<4;i++)if(ss(a,b,K[i],K[(i+1)%4]))return 0;return Math.min(pb(B,...a),pb(B,...b),...K.map(k=>ps(k[0],k[1],a,b)))};
  for(const L of c.lines){const end=L.pts[L.pts.length-1];for(const b of c.labels){if(L.kind==='leader'&&pb(b,...end)<=3)continue;
    for(let i=1;i<L.pts.length;i++){const d=sb(L.pts[i-1],L.pts[i],b);if(d<L.w/2){hits.push(L.kind+' '+(L.id||'')+' × '+b.s+' ('+d.toFixed(1)+' px)');break}}}}
  return {hits,n:c.lines.length*c.labels.length}};0`;
/* the plotted points against the tables, from meta().cur (run in the page): every vertex of a curve and every ring, read back from the
   graph's pixel scale, within 0.05 g (0.005 mg/L for oxygen) and 0.05 °C */
const PLOT83=`window.__plot83=function(id){const m=Deck.sims[id].meta(),c=m.cur,P=c&&c.plot;if(!P)return null;
  const T=x=>P.xmin+(x-P.x0)/(P.x1-P.x0)*(P.xmax-P.xmin),V=y=>(P.y1-y)/(P.y1-P.y0)*P.ymax;
  return {curves:c.lines.filter(l=>l.kind==='curve').map(l=>({id:l.id,pts:l.pts.map(q=>[T(q[0]),V(q[1])])})),rings:c.rings.map(q=>[T(q[0]),V(q[1])])}};0`;
module.exports={BASIS,BUS,ROUTINE,MEANH,DAWN,MISSIONS,NB,plain,agrees,near,eq,r1,T10,SOL,NA2SO4,CE,SUC,O2,TCEQ,AGRI,CO2,HEAT,TOL,PTS,read,tempFor,klass,CROSS,W,ARITH,NUM,STAGES,CAP,AXT,contrast,PANEL83,LINES83,PLOT83};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(NUM.filter(n=>!n[2]));console.log(`facts: ${ARITH.length} printed values, ${NUM.length} lines, ${STAGES.length} stages: ${bad.length?'FAIL '+JSON.stringify(bad):'PASS'}`);process.exitCode=bad.length?1:0}
