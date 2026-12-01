// Lesson 5.4 bench check (brief 01, A3): opens the scratch deck (build.py 5 4 --scratch), visits every stage of the seven animations
// (71 stages, plan section 4) and asserts every meta() fact of section 4: every percent, molar mass, element mass, reading, run and
// direction, recomputed here independently from the formulas and the lesson sheet's masses (exact integer arithmetic); the painter's
// smallest label (36 px or more) and the smallest primary shape (60 px or more) per stage; one tray radius per pctBuilder stage (from
// meta() and from the instrumented discs); no number drawn by ballBag (meta() and the instrumented labels); at least one zoom sub-unit
// per stage; no canvas text cut at an edge; no console errors.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/5-4/scratch-check.js
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout');
/* independent chemistry: the course's masses in 0.001 u; percent = round(m × 10000 / M) half away from zero, exactly */
const AM={H:1008,C:12011,N:14007,O:15999,Na:22990,Mg:24305,K:39098,Ca:40078,Fe:55845,Cu:63546,Cl:35450,S:32060};
const F={H2O:{H:2,O:1},CO2:{C:1,O:2},CaCO3:{Ca:1,C:1,O:3},NaHCO3:{Na:1,H:1,C:1,O:3},NH3:{N:1,H:3},C2H6O:{C:2,H:6,O:1},urea:{C:1,H:4,N:2,O:1},H2O2:{H:2,O:2},
  CH2O:{C:1,H:2,O:1},C6H12O6:{C:6,H:12,O:6},KNO3:{K:1,N:1,O:3},Fe2O3:{Fe:2,O:3},Fe3O4:{Fe:3,O:4},FeO:{Fe:1,O:1},MgO:{Mg:1,O:1},Mg3N2:{Mg:3,N:2},NaCl:{Na:1,Cl:1},CuO:{Cu:1,O:1}};
const rnd=(a,b)=>{const A=BigInt(a),B=BigInt(b),q=A/B,r=A-q*B;return Number(2n*r>=B?q+1n:q)};
const fx=(v,d)=>{const s=String(v).padStart(d+1,'0');return d?s.slice(0,-d)+'.'+s.slice(-d):s};
const M=k=>Object.entries(F[k]).reduce((a,[s,n])=>a+AM[s]*n,0);
const pct=(k,s)=>fx(rnd(AM[s]*F[k][s]*10000,M(k)),2),apct=(k,s)=>{const N=Object.values(F[k]).reduce((a,b)=>a+b,0);return fx(rnd(F[k][s]*10000,N),2)};
const M3=k=>fx(M(k),3),M2=k=>fx(rnd(M(k),10),2),em=(k,s)=>fx(AM[s]*F[k][s],3);
/* a printed division "a ÷ b × 100 =" reproduces its printed result "r% X" */
const divOk=(t,r)=>{const m=t.match(/([\d.]+)(?: g)? ÷ ([\d.]+)(?: g)? × 100 =/),q=r.match(/^([\d.]+)%/);if(!m||!q)return false;const d=q[1].split('.')[1].length;
  const a=Math.round(+m[1]*1000),b=Math.round(+m[2]*1000);return fx(rnd(a*100*10**d,b),d)===q[1]};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length}}));
  const seen={};
  const at=async(sim,stage,f)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;
    return page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],B=m.host.__boxes||{labels:[],shapes:[]};
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,labels:B.labels.map(l=>l.text),
        discs:B.shapes.filter(q=>q.disc&&q.scene===1).map(q=>Math.round(q.disc.r*10)/10)}},[x.i,x.host,f])};
  /* every stage: label floor, shape floor, zoom sub-units, nothing cut at the canvas edge */
  for(const r of list){const v=await at(r.sim,r.stage),m=v.meta,key=r.sim+':'+r.stage;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    if(r.sim==='ballBag')ok(`${key}: no number drawn (meta and instrumented labels)`,!m.numberDrawn&&!v.labels.some(t=>/\d/.test(t)),v.labels);
    if(r.sim==='pctBuilder'&&r.stage!=='H2O/atoms'){const tr=m.trayRadii||[],d=[...new Set(v.discs)];
      ok(`${key}: one tray radius (meta ${tr.join()}; instrumented tray discs ${d.join()}) of 60 px diameter or more`,tr.length===1&&tr[0]*2>=60&&d.length===1&&v.discs.length===m.traySpheres,{tr,d,n:v.discs.length})}}
  let m,v;
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  /* 1. ballBag */
  m=(await at('ballBag','bag')).meta;ok('ballBag bag: two ping-pong balls and one golf ball in the bag; nothing else yet',m.balls.pingpong===2&&m.balls.golf===1&&!m.countShare&&!m.heavier,m);
  m=(await at('ballBag','count')).meta;ok('ballBag count: the share of the balls, "two of three" (in words)',m.countShare==='two of three'&&!m.guessBar,m);
  m=(await at('ballBag','guess')).meta;ok('ballBag guess: the empty mass bar with a "?"',m.guessBar&&m.texts.includes('?')&&!m.slice,m);
  m=(await at('ballBag','balance')).meta;ok('ballBag balance: the beam tips down on the golf ball\'s side',m.heavier==='golf',m);
  m=(await at('ballBag','share')).meta;ok('ballBag share: a drawn slice under one fifth (a tenth), "illustration", the caption',m.slice===.1&&m.sliceUnderFifth&&m.badge==='illustration'&&m.caption==='Most of the balls. Little of the mass.',m);
  /* 2. pctBuilder */
  m=(await at('pctBuilder','H2O/atoms')).meta;ok('pctBuilder H2O/atoms: the water molecule, no masses or percents',m.molecule==='H2O'&&!m.chips.length&&m.counts.H===2&&m.counts.O===1&&m.line1==='Water, H₂O',m);
  m=(await at('pctBuilder','H2O/masses')).meta;ok('pctBuilder H2O/masses: "Mass in 1 mol", the 1 mol of H₂O chip; 2 × 1.008 g = 2.016 g, 15.999 g',m.line1==='Mass in 1 mol | 1 mol of H₂O'&&eq(m.chips,['× 1.008 g = '+em('H2O','H')+' g',em('H2O','O')+' g'])&&!m.molecule,m);
  m=(await at('pctBuilder','H2O/sum')).meta;ok('pctBuilder H2O/sum: "Mass of 1 mol (the molar mass)" 18.015 g',m.sum==='Mass of 1 mol (the molar mass) '+M3('H2O')+' g'&&M3('H2O')==='18.015',m);
  m=(await at('pctBuilder','H2O/divide')).meta;ok('pctBuilder H2O/divide: 2.016 g ÷ 18.015 g × 100 = 11.19% H, reproduced',m.divs.length===1&&m.divs[0].result==='11.19% H'&&pct('H2O','H')==='11.19'&&divOk(m.divs[0].text,m.divs[0].result),m.divs);
  m=(await at('pctBuilder','H2O/all')).meta;ok('pctBuilder H2O/all: 11.19% H, 88.81% O; the bar; 11.19 + 88.81 = 100.00%',eq(m.chips,['11.19% H','88.81% O'])&&pct('H2O','O')==='88.81'&&m.check==='11.19 + 88.81 = 100.00%'&&m.shown.bar,m);
  m=(await at('pctBuilder','NH3/masses')).meta;ok('pctBuilder NH3/masses: 14.007 g, 3 × 1.008 g = 3.024 g, molar mass 17.031 g, no percent; the ammonia molecule',eq(m.chips,['14.007 g','× 1.008 g = 3.024 g'])&&m.sum==='Molar mass '+M3('NH3')+' g'&&M3('NH3')==='17.031'&&!m.divs.length&&m.molecule==='NH3'&&!m.shown.percents,m);
  m=(await at('pctBuilder','NH3/result')).meta;ok('pctBuilder NH3/result: 14.007 g ÷ 17.031 g × 100 = 82.24% N; 82.24% N, 17.76% H',m.divs[0].result==='82.24% N'&&divOk(m.divs[0].text,m.divs[0].result)&&eq(m.chips,['82.24% N','17.76% H'])&&pct('NH3','N')==='82.24'&&pct('NH3','H')==='17.76',m);
  m=(await at('pctBuilder','CaCO3/atoms')).meta;ok('pctBuilder CaCO3/atoms: the tray alone, 1 Ca, 1 C, 3 O, the O row ringed 3',eq(m.counts,{Ca:1,C:1,O:3})&&eq(m.rings,['O 3'])&&!m.chips.length&&m.line1==='Calcium carbonate, CaCO₃'&&!m.molecule,m);
  m=(await at('pctBuilder','CaCO3/masses')).meta;ok('pctBuilder CaCO3/masses: 40.078 g, 12.011 g, 3 × 15.999 g = 47.997 g',eq(m.chips,['40.078 g','12.011 g','× 15.999 g = '+em('CaCO3','O')+' g'])&&em('CaCO3','O')==='47.997',m);
  m=(await at('pctBuilder','CaCO3/divide')).meta;ok('pctBuilder CaCO3/divide: each mass ÷ 100.086 g × 100: 40.04% Ca, 12.00% C, 47.96% O, reproduced',m.divs.map(d=>d.result).join()==='40.04% Ca,12.00% C,47.96% O'&&m.divs.every(d=>divOk(d.text,d.result))&&M3('CaCO3')==='100.086'&&m.sum==='Molar mass 100.086 g',m.divs);
  m=(await at('pctBuilder','CaCO3/all')).meta;ok('pctBuilder CaCO3/all: Ca 40.04%, C 12.00%, O 47.96%; total 100.00%',eq(m.chips,['40.04% Ca','12.00% C','47.96% O'])&&m.check==='40.04 + 12.00 + 47.96 = 100.00%'&&['Ca','C','O'].map(s=>pct('CaCO3',s)).join()==='40.04,12.00,47.96',m);
  m=(await at('pctBuilder','urea/atoms')).meta;ok('pctBuilder urea/atoms (check subject): the N row ringed 2, molar mass 60.056 g, no percent',m.rings.includes('N 2')&&m.sum==='Molar mass '+M3('urea')+' g'&&M3('urea')==='60.056'&&!m.chips.length&&!m.divs.length&&!m.struck,m);
  m=(await at('pctBuilder','urea/result')).meta;ok('pctBuilder urea/result: 2 × 14.007 g = 28.014 g; 28.014 ÷ 60.056 × 100 = 46.65% N; "one N: 23.32%" struck',eq(m.chips,['× 14.007 g = 28.014 g'])&&m.divs[0].result==='46.65% N'&&divOk(m.divs[0].text,m.divs[0].result)&&m.struck==='one N: '+fx(rnd(AM.N*10000,M('urea')),2)+'%'&&m.struck==='one N: 23.32%',m);
  m=(await at('pctBuilder','NaHCO3/masses')).meta;ok('pctBuilder NaHCO3/masses: 22.990 g, 1.008 g, 12.011 g, 47.997 g; molar mass 84.006 g',eq(m.chips,['22.990 g','1.008 g','12.011 g','× 15.999 g = 47.997 g'])&&m.sum==='Molar mass 84.006 g'&&M3('NaHCO3')==='84.006',m);
  m=(await at('pctBuilder','NaHCO3/all')).meta;ok('pctBuilder NaHCO3/all: Na 27.37%, H 1.20%, C 14.30%, O 57.14%; total 100.01%, rounding',eq(m.chips,['27.37% Na','1.20% H','14.30% C','57.14% O'])&&m.check==='100.01% rounding'&&['Na','H','C','O'].map(s=>pct('NaHCO3',s)).join()==='27.37,1.20,14.30,57.14',m);
  m=(await at('pctBuilder','C2H6O/answer')).meta;ok('pctBuilder C2H6O/answer: 2 × 12.011 g = 24.022 g; 24.022 ÷ 46.069 × 100 = 52.14% C',eq(m.chips,['× 12.011 g = 24.022 g'])&&m.divs[0].result==='52.14% C'&&divOk(m.divs[0].text,m.divs[0].result)&&M3('C2H6O')==='46.069'&&M2('C2H6O')==='46.07',m);
  /* 3. pctBar */
  m=(await at('pctBar','H2O/glacier')).meta;ok('pctBar H2O/glacier: water from a glacier, H 11.19%, O 88.81% by mass',m.texts.includes('Water from a glacier')&&m.labels.includes('H 11.19%')&&m.labels.includes('O 88.81%')&&m.water.mass.H==='11.19',m);
  m=(await at('pctBar','H2O/lab')).meta;ok('pctBar H2O/lab: lab water, the same bar',m.sources.join()==='glacier,lab'&&m.labels.filter(t=>t==='H 11.19%').length===2,m);
  m=(await at('pctBar','sums')).meta;ok('pctBar sums: water, carbon dioxide, calcium carbonate, baking soda; totals 100.00, 100.00, 100.00, 100.01 (rounding)',m.bars.map(b=>b.total).join()==='100.00,100.00,100.00,100.01'&&m.chips.includes('NaHCO3 rounding')&&m.chips.includes('CaCO3 C 12.00%')&&['H2O','CO2','CaCO3','NaHCO3'].every((k,i)=>Object.keys(F[k]).every(s=>m.bars[i].mass[s]===pct(k,s))),m.chips);
  m=(await at('pctBar','H2O/atoms')).meta;ok('pctBar H2O/atoms: the atoms bar alone, H 2 of 3: 66.67%, O 33.33%',!m.massShown&&m.labels.includes('H 2 of 3: 66.67%')&&m.labels.includes('O 33.33%')&&!m.labels.includes('H 11.19%')&&apct('H2O','H')==='66.67',m.labels);
  m=(await at('pctBar','H2O/mass')).meta;ok('pctBar H2O/mass: the mass bar above it, H 11.19%, O 88.81%',m.massShown&&m.labels.includes('H 11.19%')&&m.labels.includes('O 88.81%'),m.labels);
  m=(await at('pctBar','H2O/why')).meta;ok('pctBar H2O/why: average atomic mass, O 15.999 u, H 1.008 u, nearly 16 times (15.87)',m.why.ratio==='15.87'&&m.chips.join('|')==='O 15.999 u|H 1.008 u|nearly 16 times',m);
  m=(await at('pctBar','CO2')).meta;ok('pctBar CO2: by mass C 27.29%, O 72.71%; of atoms C 33.33%, O 66.67%; C 12.011 u, O 15.999 u',m.labels.includes('C 27.29%')&&m.labels.includes('O 72.71%')&&m.labels.includes('C 33.33%')&&m.labels.includes('O 66.67%')&&pct('CO2','C')==='27.29'&&m.chips.join('|')==='C 12.011 u|O 15.999 u',m);
  m=(await at('pctBar','H2O2/atoms')).meta;ok('pctBar H2O2/atoms (check subject): 50.00% each; the mass bar empty with "?", no 94.07%',m.massEmpty&&m.labels.includes('H 50.00%')&&m.labels.includes('O 50.00%')&&m.labels.includes('?')&&!m.labels.some(t=>/94\.07/.test(t)),m.labels);
  m=(await at('pctBar','H2O2/mass')).meta;ok('pctBar H2O2/mass: H 5.93%, O 94.07%',m.labels.includes('H 5.93%')&&m.labels.includes('O 94.07%')&&pct('H2O2','O')==='94.07',m.labels);
  m=(await at('pctBar','CH2O')).meta;ok('pctBar CH2O: by mass C 40.00%, H 6.71%, O 53.28% (99.99%); of atoms 25.00%, 50.00%, 25.00%',eq(m.pairs[0].mass,{C:'40.00',H:'6.71',O:'53.28'})&&m.pairs[0].total==='99.99'&&eq(m.pairs[0].atoms,{C:'25.00',H:'50.00',O:'25.00'})&&pct('CH2O','O')==='53.28',m);
  m=(await at('pctBar','C6H12O6')).meta;ok('pctBar C6H12O6: glucose\'s bars the same lengths as formaldehyde\'s',m.pairs.length===2&&eq(m.pairs[0].mass,m.pairs[1].mass)&&eq(m.pairs[0].atoms,m.pairs[1].atoms)&&pct('C6H12O6','C')==='40.00',m);
  m=(await at('pctBar','same')).meta;ok('pctBar same: the ratio chip 1 C : 2 H : 1 O',m.ratio==='1 C : 2 H : 1 O'&&m.chips.includes('1 C : 2 H : 1 O'),m);
  /* 4. elementMass */
  m=(await at('elementMass','Fe2O3/hundred')).meta;ok('elementMass Fe2O3/hundred: 100 squares, 69.94 of iron (69 whole and 0.94 of the 70th); 69.94 g of iron, 30.06 g of oxygen',m.grid.squares===69.94&&m.grid.whole===69&&m.grid.part===.94&&m.chips.join('|')==='69.94 g of iron|30.06 g of oxygen'&&pct('Fe2O3','Fe')==='69.94',m);
  m=(await at('elementMass','Fe2O3/sample')).meta;ok('elementMass Fe2O3/sample: 250. g of hematite, Fe₂O₃: 69.94% Fe, no result',m.sample==='250. g'&&m.chips.includes('Fe₂O₃: 69.94% Fe')&&!m.shownResult,m);
  m=(await at('elementMass','Fe2O3/decimal')).meta;ok('elementMass Fe2O3/decimal: 69.94% ÷ 100 = 0.6994',m.lines.join('|')==='69.94% ÷ 100 = 0.6994',m.lines);
  m=(await at('elementMass','Fe2O3/multiply')).meta;ok('elementMass Fe2O3/multiply: 250. g × 0.6994 = 174.9 g of iron (250 × 0.6994 = 174.85); the check line',m.lines.includes('250. g × 0.6994 = 174.9 g of iron')&&fx(rnd(250*6994,1000),1)==='174.9'&&m.lines.some(l=>/less than 250\. g, a bit over two thirds/.test(l)),m.lines);
  m=(await at('elementMass','Fe2O3/wrong')).meta;ok('elementMass Fe2O3/wrong: 250. g ÷ 0.6994 = 357.4 g struck, "more than the whole: impossible"',m.struck==='250. g ÷ 0.6994 = 357.4 g'&&fx(rnd(250*10000*10,6994),1)==='357.4'&&m.lines.includes('more than the whole: impossible'),m);
  m=(await at('elementMass','urea/given')).meta;ok('elementMass urea/given (check subject): a 50.0 g bag, 46.65% N, no result',m.sample==='50.0 g'&&m.percent==='46.65'&&!m.shownResult&&!m.lines.length,m);
  m=(await at('elementMass','urea/result')).meta;ok('elementMass urea/result: 50.0 g × 0.4665 = 23.3 g of nitrogen',m.lines.includes('50.0 g × 0.4665 = 23.3 g of nitrogen')&&fx(rnd(500*4665,10000),1)==='23.3',m.lines);
  m=(await at('elementMass','NaCl/spoon')).meta;ok('elementMass NaCl/spoon: a level teaspoon, about 6 g',m.chips.includes('about 6 g'),m);
  m=(await at('elementMass','NaCl/limit')).meta;ok('elementMass NaCl/limit: less than 2,300 mg of sodium a day, ages 14 and up; Dietary Guidelines; FDA: about one teaspoon of salt',m.texts.includes('less than 2,300 mg of sodium a day, ages 14 and up')&&m.chips.includes('Dietary Guidelines')&&m.chips.includes('FDA: about one teaspoon of salt'),m);
  m=(await at('elementMass','NaCl/check')).meta;ok('elementMass NaCl/check: NaCl 39.34% Na; 5.85 g × 0.3934 = 2.30 g = 2,300 mg; 5.85 g a little less than about 6 g; one teaspoon is rounded',m.chips.includes('NaCl: 39.34% Na')&&m.lines.includes('5.85 g of salt × 0.3934 = 2.30 g of sodium = 2,300 mg')&&fx(rnd(585*3934,10000),2)==='2.30'&&m.texts.includes('5.85 g: a little less than about 6 g')&&m.chips.includes('one teaspoon is rounded')&&pct('NaCl','Na')==='39.34',m);
  m=(await at('elementMass','CaCO3/given')).meta;ok('elementMass CaCO3/given (check subject): a tablet labeled 500. mg calcium carbonate, CaCO₃: 40.04% Ca, no result',m.texts.includes('500. mg calcium carbonate')&&m.chips.includes('CaCO₃: 40.04% Ca')&&!m.shownResult,m);
  m=(await at('elementMass','CaCO3/result')).meta;ok('elementMass CaCO3/result: 500. mg × 0.4004 = 200. mg of calcium; the label gives the compound',m.lines.includes('500. mg × 0.4004 = 200. mg of calcium')&&m.chips.includes('the label gives the compound')&&rnd(500*4004,10000)===200,m);
  m=(await at('elementMass','CuO/given')).meta;ok('elementMass CuO/given: 5.00 g of CuO, 79.89% Cu, no result',m.sample==='5.00 g'&&m.percent==='79.89'&&!m.shownResult&&pct('CuO','Cu')==='79.89',m);
  m=(await at('elementMass','CuO/result')).meta;ok('elementMass CuO/result: 5.00 g × 0.7989 = 3.99 g of copper',m.lines.includes('5.00 g × 0.7989 = 3.99 g of copper')&&fx(rnd(500*7989,10000),2)==='3.99',m.lines);
  m=(await at('elementMass','KNO3/answer')).meta;ok('elementMass KNO3/answer: 200. g × 0.1385 = 27.7 g of nitrogen',m.lines.includes('200. g × 0.1385 = 27.7 g of nitrogen')&&pct('KNO3','N')==='13.85'&&M2('KNO3')==='101.10',m.lines);
  /* 5. ironOres */
  m=(await at('ironOres','two')).meta;ok('ironOres two: hematite and magnetite only, 1 tonne = 1,000 kg, no percent yet',eq(m.shown,['Fe2O3','Fe3O4'])&&!m.percent&&m.chips.includes('1 tonne = 1,000 kg'),m);
  m=(await at('ironOres','percent')).meta;ok('ironOres percent: 69.94% Fe, 72.36% Fe',eq(m.percent,{Fe2O3:'69.94',Fe3O4:'72.36'})&&pct('Fe3O4','Fe')==='72.36'&&!m.compact,m);
  v=await at('ironOres','two',1);ok('ironOres two, check band (slide 13 check): compact layout, atom counts and 1 tonne, no percents, no kilograms; floors kept, nothing cut',v.meta.compact&&v.meta.band>=240&&!v.meta.percent&&!v.meta.kgPerTonne&&v.meta.chips.includes('1 tonne')&&v.meta.texts.some(t=>/Atoms per formula unit: Fe 2, O 3/.test(t))&&v.minFont>=36&&v.meta.minShape>=60&&!v.out,v.meta);
  v=await at('ironOres','iron',1);ok('ironOres iron, check band (slide 13 answer): compact layout keeps the percents, 699.4 and 723.6 kg and the ingots; floors kept, nothing cut',v.meta.compact&&eq(v.meta.percent,{Fe2O3:'69.94',Fe3O4:'72.36'})&&eq(v.meta.kgPerTonne,{Fe2O3:'699.4',Fe3O4:'723.6'})&&v.meta.ingots.length===2&&v.minFont>=36&&v.meta.minShape>=60&&!v.out,v.meta);
  m=(await at('ironOres','iron')).meta;ok('ironOres iron: 699.4 and 723.6 kg of iron per tonne; ingots in proportion',eq(m.kgPerTonne,{Fe2O3:'699.4',Fe3O4:'723.6'})&&m.ingots.length===2&&Math.abs(m.ingots[0].w/m.ingots[0].kg-m.ingots[1].w/m.ingots[1].kg)<.01,m);
  m=(await at('ironOres','three')).meta;ok('ironOres three: iron(II) oxide, FeO, 77.73% Fe, 777.3 kg per tonne; never called an ore',m.shown.length===3&&m.percent.FeO==='77.73'&&m.kgPerTonne.FeO==='777.3'&&pct('FeO','Fe')==='77.73'&&m.names[2]==='iron(II) oxide'&&!m.feoCalledOre,m);
  ok('ironOres three: FeO is a lab compound drawn as a black powder in a dish (no rock, no pallet) with the chip "lab compound"; hematite and magnetite are minerals drawn as rocks',eq(m.kind,{Fe2O3:'mineral',Fe3O4:'mineral',FeO:'lab compound'})&&eq(m.columns.map(c=>c.kind),['mineral','mineral','lab compound'])&&eq(m.dishes,['FeO'])&&eq(m.rocks,['Fe2O3','Fe3O4'])&&m.texts.includes('lab compound')&&m.chips.includes('777.3 kg of iron')&&m.chips.includes('77.73% Fe'),m);
  m=(await at('ironOres','molar')).meta;ok('ironOres molar: FeO still in its dish, never a rock',eq(m.dishes,['FeO'])&&!m.rocks.includes('FeO')&&m.kind.FeO==='lab compound',m);
  m=(await at('ironOres','molar')).meta;ok('ironOres molar: 159.69, 231.53, 71.84 g/mol; order by share FeO, Fe₃O₄, Fe₂O₃ against order by molar mass Fe₃O₄, Fe₂O₃, FeO; the caption',eq(m.molar,{Fe2O3:M2('Fe2O3'),Fe3O4:M2('Fe3O4'),FeO:M2('FeO')})&&M2('FeO')==='71.84'&&m.byShare.join()==='FeO,Fe3O4,Fe2O3'&&m.byMolar.join()==='Fe3O4,Fe2O3,FeO'&&m.texts.includes('Smallest molar mass, largest share of iron.'),m);
  m=(await at('ironOres','ore')).meta;ok('ironOres ore: "Real ore has rock in it too: less iron than the pure mineral." (no number); FeO not an ore',m.ore&&m.texts.includes('Real ore has rock in it too: less iron than the pure mineral.')&&m.rocks.includes('ore')&&eq(m.kind,{Fe2O3:'mineral',Fe3O4:'mineral'})&&!m.feoCalledOre&&m.shown.length===2,m);
  /* 6. crucible */
  const sub=(a,b)=>fx(Math.round(+a*1000)-Math.round(+b*1000),3),pc1=(a,b)=>fx(rnd(Math.round(+a*1000)*1000,Math.round(+b*1000)),1);
  m=(await at('crucible','empty')).meta;ok('crucible empty: crucible and lid 26.105 g',eq(m.readings,['26.105']),m);
  m=(await at('crucible','ribbon')).meta;ok('crucible ribbon: with magnesium 26.405 g',eq(m.readings,['26.105','26.405']),m);
  m=(await at('crucible','heat')).meta;ok('crucible heat: on the burner, UV light',m.uv&&m.texts.includes('UV light'),m);
  m=(await at('crucible','cool')).meta;ok('crucible cool: after heating 26.601 g (more: oxygen joined)',eq(m.readings,['26.105','26.405','26.601'])&&+m.readings[2]>+m.readings[1],m);
  m=(await at('crucible','masses')).meta;ok('crucible masses: magnesium 26.405 − 26.105 = 0.300 g; product 26.601 − 26.105 = 0.496 g',m.magnesium==='0.300'&&m.product==='0.496'&&sub('26.405','26.105')==='0.300'&&sub('26.601','26.105')==='0.496'&&m.lines.length===2,m);
  m=(await at('crucible','percent')).meta;ok('crucible percent: 0.300 ÷ 0.496 × 100 = 60.5% Mg; pure MgO 60.30%',m.percent==='60.5'&&pc1('0.300','0.496')==='60.5'&&m.pure==='60.30'&&pct('MgO','Mg')==='60.30'&&m.chips.includes('pure MgO: 60.30%'),m);
  m=(await at('crucible','run/readings')).meta;ok('crucible run/readings (check subject): 25.412, 25.655, 25.815 g; nothing subtracted',eq(m.readings,['25.412','25.655','25.815'])&&!m.subtracted&&!m.product&&!m.lines.length,m);
  m=(await at('crucible','run/product')).meta;ok('crucible run/product: 25.815 − 25.412 = 0.403 g of product; magnesium 0.243 g; oxygen 0.160 g',m.product==='0.403'&&m.magnesium==='0.243'&&m.oxygen==='0.160'&&sub('25.815','25.412')==='0.403',m);
  m=(await at('crucible','run/percent')).meta;ok('crucible run/percent: 0.243 ÷ 0.403 × 100 = 60.3%',m.percent==='60.3'&&pc1('0.243','0.403')==='60.3',m);
  m=(await at('crucible','compare')).meta;ok('crucible compare: ruler 55% to 65%, pure MgO 60.30%, careful runs 60.5% and 60.3%',eq(m.compare.runs,['60.5','60.3'])&&m.compare.pure==='60.30'&&eq(m.compare.range,[55,65]),m);
  m=(await at('crucible','low')).meta;ok('crucible low: 0.180 g ÷ 0.302 g = 59.6%, too low',m.low.percent==='59.6'&&pc1('0.180','0.302')==='59.6'&&m.low.dir==='too low',m);
  /* 7. crucibleErrors: the model's runs recomputed here (0.243 g Mg; careful 0.243 × M(MgO) ÷ M(Mg); smoke − 0.015 g; brief 0.2 × 0.243 + 0.8 × careful;
     nitride 0.85 × careful + 0.15 × 0.243 × M(Mg₃N₂) ÷ (3 × M(Mg)); water + 0.009 g; each to 0.001 g) */
  const Mg=AM.Mg,MgO=M('MgO'),Mg3N2=M('Mg3N2'),D0=100*3*Mg,care=243*MgO*300;   // all over D0 (0.001 g)
  const RUN={careful:care,smoke:care-15*D0,brief:(20*243*D0+80*care)/100,nitride:(85*care+15*243*Mg3N2*100)/100,water:care+9*D0};
  const want={careful:['0.403','60.3','careful'],smoke:['0.388','62.6','too high'],brief:['0.371','65.5','too high'],nitride:['0.393','61.8','too high'],water:['0.412','59.0','too low']};
  for(const k of Object.keys(want)){const p=rnd(Math.round(RUN[k]),D0);ok(`model run ${k}: product ${want[k][0]} g, ${want[k][1]}%, ${want[k][2]} (recomputed: ${fx(p,3)} g, ${fx(rnd(243000,p),1)}%)`,fx(p,3)===want[k][0]&&fx(rnd(243000,p),1)===want[k][1])}
  for(const [st,k] of [['rule','careful'],['smoke','smoke'],['water','water'],['brief','brief'],['nitride','nitride'],['table','careful']]){m=(await at('crucibleErrors',st)).meta;
    ok(`crucibleErrors ${st}: Mg 0.243 g locked; product ${want[k][0]} g; ${want[k][1]}%; ${want[k][2]}; simulated runs; bar 0.403 g ≥ 400 px`,m.mg==='0.243'&&m.locked&&m.product===want[k][0]&&m.percent===want[k][1]&&m.dir===want[k][2]&&m.simulated&&m.careBarPx>=400&&
      Object.entries(want).every(([j,w])=>m.runs[j].product===w[0]&&m.runs[j].percent===w[1]&&m.runs[j].dir===w[2])&&(st==='table'||m.texts.includes('simulated runs')),m)}
  m=(await at('crucibleErrors','smoke')).meta;ok('crucibleErrors smoke: "MgO smoke"; finals 25.815, 25.800, 25.783, 25.805, 25.824 g',m.texts.includes('MgO smoke')&&['careful','smoke','brief','nitride','water'].map(k=>m.runs[k].final).join()==='25.815,25.800,25.783,25.805,25.824',m.runs);
  m=(await at('crucibleErrors','nitride')).meta;ok('crucibleErrors nitride: Mg₃N₂: 72.24% Mg',m.nitride==='72.24'&&pct('Mg3N2','Mg')==='72.24'&&m.texts.includes('Mg₃N₂: 72.24% Mg'),m);
  m=(await at('crucibleErrors','table')).meta;ok('crucibleErrors table: smoke, too briefly, nitride: too light, too high; water: too heavy, too low',eq(m.table,['Smoke escapes: too light, too high','Heated too briefly: too light, too high','Nitride forms: too light, too high','Water absorbed: too heavy, too low']),m.table);
  ok('every stage of section 4 has a scratch slide (71)',list.length===71&&Object.keys(seen).length===71,{slides:list.length,seen:Object.keys(seen).length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-54.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 5.4: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
