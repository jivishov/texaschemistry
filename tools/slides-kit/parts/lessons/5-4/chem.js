// Chemistry audit of Lesson 5.4 as placed in the deck (brief 01 V2; plan section 10 item 2): meta() of every placed animation at the
// deck's own stages (by slide id, host and stage), recomputed independently from the formulas with the course's masses (exact integer
// arithmetic); every printed division reproduces its printed result; label and shape floors and one tray radius per placed stage; the
// hook draws no number; the check frames show their subjects; slide 9's prediction comes before carbon dioxide's 27.29%; the deck's text
// facts (slides 5, 7, 14, 15, 20, 22, 25, 26); the period split and the check count against the registry; no console errors.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'); // DECK and OUT from the environment (suite.py)
const fs=require('fs'),path=require('path');
const AM={H:1008,C:12011,N:14007,O:15999,Na:22990,Mg:24305,K:39098,Ca:40078,Fe:55845,Cu:63546,Cl:35450,S:32060};
const F={H2O:{H:2,O:1},CO2:{C:1,O:2},CaCO3:{Ca:1,C:1,O:3},NaHCO3:{Na:1,H:1,C:1,O:3},NH3:{N:1,H:3},C2H6O:{C:2,H:6,O:1},urea:{C:1,H:4,N:2,O:1},H2O2:{H:2,O:2},
  CH2O:{C:1,H:2,O:1},C6H12O6:{C:6,H:12,O:6},KNO3:{K:1,N:1,O:3},Fe2O3:{Fe:2,O:3},Fe3O4:{Fe:3,O:4},FeO:{Fe:1,O:1},MgO:{Mg:1,O:1},Mg3N2:{Mg:3,N:2},NaCl:{Na:1,Cl:1},CuO:{Cu:1,O:1}};
const rnd=(a,b)=>{const A=BigInt(a),B=BigInt(b),q=A/B,r=A-q*B;return Number(2n*r>=B?q+1n:q)};
const fx=(v,d)=>{const s=String(v).padStart(d+1,'0');return d?s.slice(0,-d)+'.'+s.slice(-d):s};
const M=k=>Object.entries(F[k]).reduce((a,[s,n])=>a+AM[s]*n,0),M3=k=>fx(M(k),3),M2=k=>fx(rnd(M(k),10),2);
const pct=(k,s)=>fx(rnd(AM[s]*F[k][s]*10000,M(k)),2),apct=(k,s)=>fx(rnd(F[k][s]*10000,Object.values(F[k]).reduce((a,b)=>a+b,0)),2);
const tot=k=>fx(Object.keys(F[k]).reduce((a,s)=>a+rnd(AM[s]*F[k][s]*10000,M(k)),0),2);
const divOk=(t,r)=>{const m=t.match(/([\d.]+)(?: g)? ÷ ([\d.]+)(?: g)? × 100 =/),q=r.match(/^([\d.]+)%/);if(!m||!q)return false;const d=q[1].split('.')[1].length;
  return fx(rnd(Math.round(+m[1]*1000)*100*10**d,Math.round(+m[2]*1000)),d)===q[1]};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
(async()=>{
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* the first frame of slide sid whose state puts host at stage; the meta, the painter's smallest label, the instrumented labels and tray discs */
  const at=(sid,host,stage)=>page.evaluate(([sid,host,stage])=>{const s=Deck.slides.findIndex(S=>S.id===sid);if(s<0)return {missing:sid};
    const S=Deck.slides[s],f=S.frames.findIndex((fr,i)=>{let st=null;for(let j=0;j<=i;j++)S.frames[j].stage.forEach(x=>{if(x.sim===host)st=x.s});return st===stage});
    if(f<0)return {missing:stage};Deck.go(s,f);const m=Deck.sims[host],B=m.host.__boxes||{labels:[],shapes:[]};
    return {f,meta:m.meta(),minFont:m.minFont,out:m.outText,labels:B.labels.map(l=>l.text),discs:B.shapes.filter(q=>q.disc&&q.scene===1).map(q=>Math.round(q.disc.r*10)/10)}},[sid,host,stage]);
  const placed=await page.evaluate(()=>{const out=[];Deck.slides.forEach((S,s)=>{const seen=new Set();S.frames.forEach(fr=>fr.stage.forEach(x=>{const k=x.sim+'|'+x.s;if(!seen.has(k)){seen.add(k);out.push({sid:S.id,host:x.sim,stage:x.s,sim:Deck.sims[x.sim].host.dataset.sim})}}))});return out});
  /* every placed stage: floors, nothing cut at the canvas edge, one tray radius (pctBuilder), no number (ballBag) */
  for(const p of placed){const v=await at(p.sid,p.host,p.stage),m=v.meta,t=`slide ${+p.sid.slice(1)} ${p.sim} ${p.stage}`;
    ok(`${t}: labels at 36 px or more (${v.minFont}), shapes at 60 px or more (${m.minShape}), no text cut at the edge`,v.minFont>=36&&m.minShape>=60&&!v.out,{font:v.minFont,shape:m.minShape,out:v.out});
    if(p.sim==='pctBuilder'&&p.stage!=='H2O/atoms'){const d=[...new Set(v.discs)];ok(`${t}: one tray radius (${(m.trayRadii||[]).join()}; discs ${d.join()})`,m.trayRadii&&m.trayRadii.length===1&&m.trayRadii[0]*2>=60&&d.length===1&&v.discs.length===m.traySpheres,{tr:m.trayRadii,d})}
    if(p.sim==='ballBag')ok(`${t}: no number drawn (meta and instrumented labels)`,!m.numberDrawn&&!v.labels.some(x=>/\d/.test(x)),v.labels)}
  ok(`placed stages: ${placed.length} (every one of them audited above)`,placed.length>=60,placed.length);
  let m,v;const A=async(sid,host,stage)=>(await at(sid,host,stage)).meta;
  /* slide 2: the hook */
  m=await A('s02','s02-sim','count');ok('slide 2 ballBag count: two of three (in words)',m.countShare==='two of three'&&m.balls.pingpong===2&&m.balls.golf===1,m);
  m=await A('s02','s02-sim','balance');ok('slide 2 ballBag balance: the golf ball\'s side tips down',m.heavier==='golf',m);
  m=await A('s02','s02-sim','share');ok('slide 2 ballBag share: a slice under one fifth, "illustration"',m.slice===.1&&m.sliceUnderFifth&&m.badge==='illustration',m);
  /* slides 6 and 7: the formula method */
  m=await A('s06','s06-sim','H2O/masses');ok('slide 6 H₂O masses: 2 × 1.008 g = 2.016 g, 15.999 g in 1 mol of H₂O',eq(m.chips,['× 1.008 g = 2.016 g','15.999 g'])&&m.line1==='Mass in 1 mol | 1 mol of H₂O',m);
  m=await A('s06','s06-sim','H2O/sum');ok('slide 6 H₂O sum: 18.015 g, the molar mass',m.sum==='Mass of 1 mol (the molar mass) '+M3('H2O')+' g',m.sum);
  m=await A('s06','s06-sim','H2O/divide');ok('slide 6 H₂O divide: 2.016 g ÷ 18.015 g × 100 = 11.19% H',m.divs.length===1&&divOk(m.divs[0].text,m.divs[0].result)&&m.divs[0].result===pct('H2O','H')+'% H',m.divs);
  m=await A('s06','s06-sim','H2O/all');ok('slide 6 H₂O all: 11.19% H, 88.81% O; 100.00%',eq(m.chips,[pct('H2O','H')+'% H',pct('H2O','O')+'% O'])&&m.check==='11.19 + 88.81 = '+tot('H2O')+'%',m);
  m=await A('s06','s06-sim','NH3/masses');ok('slide 6 check subject NH₃: masses and molar mass 17.031 g, no percent',m.sum==='Molar mass '+M3('NH3')+' g'&&!m.divs.length&&!m.chips.some(c=>/%/.test(c))&&m.molecule==='NH3',m);
  m=await A('s06','s06-sim','NH3/result');ok('slide 6 answer NH₃: 14.007 ÷ 17.031 × 100 = 82.24% N; 17.76% H',divOk(m.divs[0].text,m.divs[0].result)&&m.divs[0].result===pct('NH3','N')+'% N'&&m.chips.includes(pct('NH3','H')+'% H'),m);
  m=await A('s07','s07-sim','CaCO3/masses');ok('slide 7 CaCO₃ masses: 40.078 g, 12.011 g, 3 × 15.999 g = 47.997 g',eq(m.chips,['40.078 g','12.011 g','× 15.999 g = 47.997 g']),m.chips);
  m=await A('s07','s07-sim','CaCO3/divide');ok('slide 7 CaCO₃ divide: 40.04% Ca, 12.00% C, 47.96% O from 100.086 g, reproduced',m.divs.length===3&&m.divs.every(d=>divOk(d.text,d.result))&&m.divs.map(d=>d.result).join()===['Ca','C','O'].map(s=>pct('CaCO3',s)+'% '+s).join(),m.divs);
  m=await A('s07','s07-sim','CaCO3/all');ok('slide 7 CaCO₃ all: total 100.00%',m.check==='40.04 + 12.00 + 47.96 = '+tot('CaCO3')+'%',m.check);
  m=await A('s07','s07-sim','urea/atoms');ok('slide 7 check subject urea: N ringed 2, molar mass 60.056 g, no percent',m.rings.includes('N 2')&&m.sum==='Molar mass '+M3('urea')+' g'&&!m.divs.length&&!m.chips.length,m);
  m=await A('s07','s07-sim','urea/result');ok('slide 7 answer urea: 2 × 14.007 g = 28.014 g; 46.65% N; one N 23.32% struck',m.chips[0]==='× 14.007 g = 28.014 g'&&divOk(m.divs[0].text,m.divs[0].result)&&m.divs[0].result===pct('urea','N')+'% N'&&m.struck==='one N: '+fx(rnd(AM.N*10000,M('urea')),2)+'%',m);
  /* slides 8 to 10: the bars */
  m=await A('s08','s08-sim','H2O/lab');ok('slide 8 glacier and lab water: the same 11.19% H',m.labels.filter(t=>t==='H '+pct('H2O','H')+'%').length===2,m.labels);
  m=await A('s08','s08-sim','sums');ok('slide 8 sums: totals 100.00, 100.00, 100.00, 100.01 (rounding), every percent from its formula',m.bars.map(b=>b.total).join()===['H2O','CO2','CaCO3','NaHCO3'].map(tot).join()&&tot('NaHCO3')==='100.01'&&m.chips.includes('NaHCO3 rounding')&&['H2O','CO2','CaCO3','NaHCO3'].every((k,i)=>Object.keys(F[k]).every(s=>m.bars[i].mass[s]===pct(k,s))),m.bars);
  m=await A('s09','s09-sim','H2O/atoms');ok('slide 9 water of atoms: H 2 of 3: 66.67%',m.labels.includes('H 2 of 3: '+apct('H2O','H')+'%')&&!m.massShown,m.labels);
  m=await A('s09','s09-sim','H2O/why');ok('slide 9 why: 15.999 ÷ 1.008 = 15.87, "nearly 16 times"',m.why.ratio===fx(rnd(1599900,1008),2)&&m.chips.includes('nearly 16 times'),m.why);
  m=await A('s09','s09-sim','CO2');ok('slide 9 CO₂: 27.29% C by mass against 33.33% of the atoms',m.labels.includes('C '+pct('CO2','C')+'%')&&m.labels.includes('C '+apct('CO2','C')+'%'),m.labels);
  m=await A('s09','s09-sim','H2O2/atoms');ok('slide 9 check subject H₂O₂: 50.00% each of the atoms, the mass bar empty with "?"',m.massEmpty&&m.labels.includes('O 50.00%')&&!m.labels.some(t=>/94\.07/.test(t)),m.labels);
  m=await A('s09','s09-sim','H2O2/mass');ok('slide 9 answer H₂O₂: 94.07% O, 5.93% H',m.labels.includes('O '+pct('H2O2','O')+'%')&&m.labels.includes('H '+pct('H2O2','H')+'%'),m.labels);
  m=await A('s10','s10-sim','same');ok('slide 10 CH₂O and C₆H₁₂O₆: 40.00% C, 6.71% H, 53.28% O (99.99%); 1 C : 2 H : 1 O',m.pairs.length===2&&['C','H','O'].every(s=>m.pairs[0].mass[s]===pct('CH2O',s)&&m.pairs[1].mass[s]===pct('C6H12O6',s))&&tot('CH2O')==='99.99'&&m.ratio==='1 C : 2 H : 1 O',m);
  /* slides 11 and 12: the element in a sample */
  m=await A('s11','s11-sim','Fe2O3/hundred');ok('slide 11 hundred grams: 69.94 squares of iron (69 whole, 0.94 of the 70th), 30.06 g of oxygen',m.grid.squares===69.94&&m.grid.whole===69&&m.grid.iron===pct('Fe2O3','Fe')&&m.grid.oxygen==='30.06',m.grid);
  m=await A('s11','s11-sim','Fe2O3/multiply');ok('slide 11 250. g × 0.6994 = 174.9 g of iron',m.lines.includes('250. g × 0.6994 = 174.9 g of iron')&&fx(rnd(250*6994,1000),1)==='174.9',m.lines);
  m=await A('s11','s11-sim','Fe2O3/wrong');ok('slide 11 250. g ÷ 0.6994 = 357.4 g, struck',m.struck==='250. g ÷ 0.6994 = 357.4 g'&&fx(rnd(25000000,6994),1)==='357.4',m.struck);
  m=await A('s11','s11-sim','urea/given');ok('slide 11 check subject: 50.0 g of urea, 46.65% N, no result',m.sample==='50.0 g'&&m.percent===pct('urea','N')&&!m.shownResult,m);
  m=await A('s11','s11-sim','urea/result');ok('slide 11 answer: 50.0 g × 0.4665 = 23.3 g of nitrogen',m.lines.includes('50.0 g × 0.4665 = 23.3 g of nitrogen')&&fx(rnd(500*4665,10000),1)==='23.3',m.lines);
  m=await A('s12','s12-sim','NaCl/check');ok('slide 12 salt: 39.34% Na; 5.85 g × 0.3934 = 2.30 g = 2,300 mg; about 6 g; rounded',m.lines.includes('5.85 g of salt × 0.3934 = 2.30 g of sodium = 2,300 mg')&&pct('NaCl','Na')==='39.34'&&fx(rnd(585*3934,10000),2)==='2.30'&&m.chips.includes('one teaspoon is rounded')&&m.salt.spoon==='6',m);
  m=await A('s12','s12-sim','CaCO3/given');ok('slide 12 check subject: 500. mg calcium carbonate, 40.04% Ca, no result',m.texts.includes('500. mg calcium carbonate')&&m.percent===pct('CaCO3','Ca')&&!m.shownResult,m);
  m=await A('s12','s12-sim','CaCO3/result');ok('slide 12 answer: 500. mg × 0.4004 = 200. mg of calcium; the label gives the compound',m.lines.includes('500. mg × 0.4004 = 200. mg of calcium')&&rnd(500*4004,10000)===200&&m.chips.includes('the label gives the compound'),m);
  /* slide 13: the ores */
  m=await A('s13','s13-sim','iron');ok('slide 13 per tonne: 699.4 and 723.6 kg of iron; ingots in proportion',eq(m.kgPerTonne,{Fe2O3:fx(rnd(1000*rnd(AM.Fe*2*10000,M('Fe2O3')),1000),1),Fe3O4:fx(rnd(1000*rnd(AM.Fe*3*10000,M('Fe3O4')),1000),1)})&&m.kgPerTonne.Fe2O3==='699.4'&&m.kgPerTonne.Fe3O4==='723.6'&&Math.abs(m.ingots[0].w/m.ingots[0].kg-m.ingots[1].w/m.ingots[1].kg)<.01,m);
  m=await A('s13','s13-sim','molar');ok('slide 13 FeO 77.73%, 777.3 kg; molar masses 159.69, 231.53, 71.84; FeO never an ore',m.percent.FeO===pct('FeO','Fe')&&m.kgPerTonne.FeO==='777.3'&&eq(m.molar,{Fe2O3:M2('Fe2O3'),Fe3O4:M2('Fe3O4'),FeO:M2('FeO')})&&!m.feoCalledOre,m);
  v=await at('s13','s13-sim','percent');ok('slide 13 percent: 69.94% and 72.36% Fe',eq(v.meta.percent,{Fe2O3:pct('Fe2O3','Fe'),Fe3O4:pct('Fe3O4','Fe')}),v.meta);
  /* slide 13, revision 3: two minerals and a lab compound; FeO drawn as a powder in a dish (no rock, no pallet); the reading's real-ore line */
  m=await A('s13','s13-sim','three');ok('slide 13 three: hematite and magnetite are minerals drawn as rocks; iron(II) oxide is a lab compound drawn in a dish (no rock, no pallet), chip "lab compound"',
    eq(m.kind,{Fe2O3:'mineral',Fe3O4:'mineral',FeO:'lab compound'})&&eq(m.rocks,['Fe2O3','Fe3O4'])&&eq(m.dishes,['FeO'])&&m.texts.includes('lab compound')&&!m.feoCalledOre,m);
  m=await A('s13','s13-sim','molar');ok('slide 13 molar: FeO still the lab compound in its dish',m.kind.FeO==='lab compound'&&eq(m.dishes,['FeO'])&&!m.rocks.includes('FeO'),m);
  m=await A('s13','s13-sim','ore');ok('slide 13 ore: the ore rock with its badge, no caption inside the animation (the caption line says it; review 01a G1), no number; FeO gone',!m.texts.some(t=>/Real ore/.test(t))&&m.rocks.includes('ore')&&!m.shown.includes('FeO')&&eq(m.kind,{Fe2O3:'mineral',Fe3O4:'mineral'}),m);
  const f13=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s13'),S=Deck.slides[s],f=S.frames.findIndex(fr=>fr.show.includes('s13-check'));const g=i=>{Deck.go(s,i);const m=Deck.sims['s13-sim'];return {meta:m.meta(),minFont:m.minFont,out:m.outText}};return {f,q:g(f),a:g(f+1)}});
  ok('slide 13 check frame: ironOres at "two" with the tall band: atom counts and 1 tonne, no percents, no kilograms; floors kept, nothing cut',f13.q.meta.stage==='two'&&f13.q.meta.compact&&!f13.q.meta.percent&&!f13.q.meta.kgPerTonne&&f13.q.meta.texts.some(t=>/Atoms per formula unit: Fe 3, O 4/.test(t))&&f13.q.meta.chips.includes('1 tonne')&&f13.q.minFont>=36&&f13.q.meta.minShape>=60&&!f13.q.out,f13.q);
  ok('slide 13 answer frame: ironOres at "iron" with the tall band: 699.4 and 723.6 kg of iron, ingots in proportion; floors kept, nothing cut',f13.a.meta.stage==='iron'&&f13.a.meta.compact&&eq(f13.a.meta.kgPerTonne,{Fe2O3:'699.4',Fe3O4:'723.6'})&&f13.a.meta.ingots.length===2&&f13.a.minFont>=36&&f13.a.meta.minShape>=60&&!f13.a.out,f13.a);
  ok('slide 13 check: 723.6 kg against 699.4 kg is about 3% more (723.6 ÷ 699.4 = 1.035), not 1.5 times',rnd(7236*1000,6994)===1035&&rnd(7236*100,6994)-100===3,rnd(7236*1000,6994));
  /* slides 16 to 19: the crucible */
  const sub=(a,b)=>fx(Math.round(+a*1000)-Math.round(+b*1000),3),pc1=(a,b)=>fx(rnd(Math.round(+a*1000)*1000,Math.round(+b*1000)),1);
  m=await A('s16','s16-sim','masses');ok('slide 16 0.300 g of magnesium, 0.496 g of product',m.magnesium===sub('26.405','26.105')&&m.product===sub('26.601','26.105')&&m.magnesium==='0.300'&&m.product==='0.496',m);
  m=await A('s16','s16-sim','percent');ok('slide 16 60.5% Mg; pure MgO 60.30%',m.percent===pc1('0.300','0.496')&&m.percent==='60.5'&&m.pure===pct('MgO','Mg'),m);
  m=await A('s16','s16-sim','run/readings');ok('slide 16 check subject: three readings, nothing subtracted',eq(m.readings,['25.412','25.655','25.815'])&&!m.subtracted,m);
  m=await A('s16','s16-sim','run/product');ok('slide 16 answer: 0.403 g of product; 0.243 g Mg; 0.160 g O',m.product===sub('25.815','25.412')&&m.magnesium==='0.243'&&m.oxygen==='0.160',m);
  m=await A('s17','s17-sim','compare');ok('slide 17 the ruler: 60.30%, careful 60.5% and 60.3%',eq(m.compare.runs,['60.5','60.3'])&&m.compare.pure==='60.30',m);
  m=await A('s17','s17-sim','low');ok('slide 17 0.180 g ÷ 0.302 g = 59.6%, too low',m.low.percent===pc1('0.180','0.302')&&m.low.percent==='59.6',m);
  m=await A('s17','s17-sim','run/percent');ok('slide 17 answer: 0.243 ÷ 0.403 × 100 = 60.3%; 39.7% would be the oxygen; 166% the product ÷ magnesium',m.percent===pc1('0.243','0.403')&&pc1('0.160','0.403')==='39.7'&&rnd(403*100,243)===166,m);
  const Mg=AM.Mg,D0=100*3*Mg,care=243*M('MgO')*300,RUN={careful:care,smoke:care-15*D0,brief:(20*243*D0+80*care)/100,nitride:(85*care+15*243*M('Mg3N2')*100)/100,water:care+9*D0};
  const run=k=>{const p=rnd(Math.round(RUN[k]),D0);return [fx(p,3),fx(rnd(243000,p),1)]};
  for(const [sid,st,k,dir] of [['s18','rule','careful','careful'],['s18','smoke','smoke','too high'],['s18','water','water','too low'],['s18','brief','brief','too high'],['s19','brief','brief','too high'],['s19','nitride','nitride','too high'],['s19','rule','careful','careful'],['s19','water','water','too low']]){
    m=await A(sid,sid+'-sim',st);const [pr,pc]=run(k);ok(`slide ${+sid.slice(1)} crucibleErrors ${st}: Mg 0.243 g locked, product ${pr} g, ${pc}%, ${dir}; simulated runs`,m.mg==='0.243'&&m.locked&&m.product===pr&&m.percent===pc&&m.dir===dir&&m.simulated&&m.texts.includes('simulated runs'),m)}
  m=await A('s19','s19-sim','table');ok('slide 19 table: three too light and too high; water too heavy, too low',eq(m.table,['Smoke escapes: too light, too high','Heated too briefly: too light, too high','Nitride forms: too light, too high','Water absorbed: too heavy, too low']),m.table);
  /* slide 20 */
  m=await A('s20','s20-sim','NaHCO3/all');ok('slide 20 I do: 27.37% Na, 1.20% H, 14.30% C, 57.14% O; 100.01% rounding',eq(m.chips,['Na','H','C','O'].map(s=>pct('NaHCO3',s)+'% '+s))&&m.check==='100.01% rounding',m);
  m=await A('s20','s20-em','CuO/result');ok('slide 20 we do: 5.00 g × 0.7989 = 3.99 g of copper',m.lines.includes('5.00 g × 0.7989 = 3.99 g of copper')&&pct('CuO','Cu')==='79.89',m.lines);
  m=await A('s20','s20-sim','C2H6O/answer');ok('slide 20 you do 1: 24.022 ÷ 46.069 × 100 = 52.14% C',divOk(m.divs[0].text,m.divs[0].result)&&m.divs[0].result===pct('C2H6O','C')+'% C',m.divs);
  m=await A('s20','s20-em','KNO3/answer');ok('slide 20 you do 2: 200. g × 0.1385 = 27.7 g of nitrogen',m.lines.includes('200. g × 0.1385 = 27.7 g of nitrogen')&&pct('KNO3','N')==='13.85',m.lines);
  /* the check frames show their subjects (plan section 6 item 2) and the answer frames the result */
  const want={s06:['s06-sim','NH3/masses','NH3/result'],s07:['s07-sim','urea/atoms','urea/result'],s08:['s08-sim','sums','sums'],s09:['s09-sim','H2O2/atoms','H2O2/mass'],s10:['s10-sim','same','same'],
    s11:['s11-sim','urea/given','urea/result'],s12:['s12-sim','CaCO3/given','CaCO3/result'],s13:['s13-sim','two','iron'],s16:['s16-sim','run/readings','run/product'],
    s17:['s17-sim','run/product','run/percent'],s18:['s18-sim','rule','brief'],s19:['s19-sim','rule','water']};
  const cf=await page.evaluate(w=>Object.fromEntries(Object.entries(w).map(([sid,[sim]])=>{const s=Deck.slides.findIndex(S=>S.id===sid),S=Deck.slides[s],f=S.frames.findIndex(fr=>fr.show.includes(sid+'-check'));
    Deck.go(s,f);const a=Deck.sims[sim].get();Deck.go(s,f+1);return [sid,[a,Deck.sims[sim].get(),f]]})),want);
  Object.entries(want).forEach(([sid,[sim,q,r]])=>ok(`slide ${+sid.slice(1)}: the check frame shows ${sim} at "${q}", the answer frame at "${r}"`,cf[sid][0]===q&&cf[sid][1]===r,cf[sid]));
  /* slide 9: the prediction about carbon dioxide comes before 27.29%; no earlier frame shows it (cards or canvas) */
  const s9=await page.evaluate(()=>{const s=Deck.slides.findIndex(S=>S.id==='s09'),S=Deck.slides[s],out=[];S.frames.forEach((fr,f)=>{Deck.go(s,f);const vis=[...S.el.querySelectorAll('.acc>.card')].filter(e=>getComputedStyle(e).visibility==='visible'&&e.getClientRects().length).map(e=>e.textContent).join(' ');
    const B=Deck.sims['s09-sim'].host.__boxes;out.push({f,pred:fr.show.includes('s09-pred'),co2:Deck.sims['s09-sim'].get()==='CO2',text:/27\.29/.test(vis)||B.labels.some(l=>/27\.29/.test(l.text))})});return out});
  const pf=s9.findIndex(r=>r.pred),cf2=s9.findIndex(r=>r.co2);ok('slide 9: the prediction (frame '+pf+') comes before the CO₂ stage (frame '+cf2+'), and no frame before the CO₂ stage shows 27.29%',pf>=0&&pf<cf2&&s9.slice(0,cf2).every(r=>!r.text),s9);
  /* text facts */
  const T=await page.evaluate(()=>{const t=id=>{const e=document.querySelector('[id="'+id+'"],[data-b="'+id+'"]');return e?e.textContent.replace(/\s+/g,' ').trim():null};return {
    warm:[1,2,3].map(i=>t('s15-a'+i)),you:[1,2,3].map(i=>t('s20-a'+i)),s14:[...document.querySelectorAll('#s14 .g3 .cell')].map(c=>c.textContent.replace(/\s+/g,' ').trim()),
    s14h:[...document.querySelectorAll('#s14 .g3 .colh p')].map(c=>c.textContent.trim()),rate:[...document.querySelectorAll('#s26 .rev')].map(e=>e.textContent.trim()),
    pred:[1,2,3].map(i=>{const c=document.getElementById('s25-p'+i);return {right:c.querySelector('.opt.right span').textContent.replace(/\s+/g,' ').trim(),letter:c.querySelector('.opt.right b').textContent,reason:c.querySelector('.reason').textContent.replace(/\s+/g,' ').trim(),card:c.textContent.replace(/\s+/g,' ').trim()}}),
    q4:[1,2,3].map(i=>[...document.querySelectorAll('#s04-q'+i+' .opt span')].map(s=>s.textContent.replace(/\s+/g,' ').trim())),
    es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[w.querySelector('.t').firstChild.textContent.replace(/\s+/g,' ').trim(),w.querySelector('.es').textContent.replace(/[()]/g,'').replace(/\s+/g,' ').trim()]),
    legend:[...document.querySelectorAll('#s05-leg>span')].map(s=>s.textContent.replace(/\s+/g,' ').trim()),cap:[t('s07-cap'),t('s20-cap')],
    cp:[t('s22-sample'),t('s23-sample'),t('s24-sample')],s22p:(e=>e?e.textContent.replace(/\s+/g,' ').trim():null)(document.querySelector('#s22 .prompt')),
    exit:t('s25-sample'),ev:t('s25-f2'),s13txt:[...document.querySelectorAll('#s13 .caprow,#s13-rule p:not(.tag),#s13-q,#s13 .opt span,#s13-ans')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),
    s13fb:[...document.querySelectorAll('#s13 .opt')].map(e=>e.dataset.fb.replace(/\s+/g,' ')),s14w:t('s14-w'),
    txt:Object.fromEntries(['s13','s14','s25'].map(id=>{const c=document.getElementById(id).cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return [id,c.textContent.replace(/\s+/g,' ')+' '+[...document.querySelectorAll('#'+id+' [data-fb]')].map(e=>e.dataset.fb).join(' ')]})),checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"],.checkrow')).map(s=>+s.id.slice(1)),
    periods:Deck.slides.map(S=>+S.period),n:Deck.slides.length,ell:[...document.querySelectorAll('.slide')].some(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)})}});
  ok('slide 15 warm-up answers: no, 11.19%; 69.94 g (100 g × 0.6994); no, rounding',T.warm[0].startsWith('No: '+pct('H2O','H')+'%')&&T.warm[1].replace(/\s/g,'')==='69.94g(100g×0.6994)'&&/rounded/.test(T.warm[2]),T.warm);
  ok('slide 20 you-do answers: 52.14% C; 27.7 g of nitrogen; 0.170 g of O, 40.5% O, pure MgO 39.70%',T.you[0]==='52.14% C'&&T.you[1]==='27.7 g of nitrogen'&&T.you[2].includes('0.170 ÷ 0.420 × 100 = 40.5% O')&&T.you[2].includes('39.70%')&&sub('0.420','0.250')==='0.170'&&pc1('0.170','0.420')==='40.5'&&pct('MgO','O')==='39.70',T.you);
  ok('slide 14 table: from a formula, in a sample, mass not atoms; 11.19% H; 174.9 g of Fe; 66.67% of atoms and 11.19% of mass',T.s14h.join('|')==='From a formula|In a sample|Mass, not atoms'&&T.s14.length===9&&T.s14[3]==='water: 11.19% H'&&T.s14[4]==='250. g of hematite: 174.9 g of Fe'&&T.s14[5]==='water: 66.67% of atoms, 11.19% of mass',T.s14);
  ok('slide 26 review lines: slides 6 to 8; 9 to 13; 16 to 19',T.rate.join('|')==='Review: slides 6 to 8|Review: slides 9 to 13|Review: slides 16 to 19',T.rate);
  ok('slide 25 the three predictions: B much less than two thirds (11.19%, 88.81%); A multiply by 0.6994 (174.9 g); A too high',T.pred.map(p=>p.letter+' '+p.right).join('|')==='B much less than two thirds|A multiply 250. g by 0.6994|A too high'&&T.pred[0].card.includes('H 11.19%')&&T.pred[0].card.includes('O 88.81%')&&T.pred[0].reason.includes('11.19% of the mass')&&T.pred[1].reason.includes('174.9 g of iron')&&/too light/.test(T.pred[2].reason),T.pred);
  ok('slide 25 answers are slide 4\'s options',T.q4[0][1]==='much less than two thirds'&&T.q4[1][0]==='multiply 250. g by 0.6994'&&T.q4[2][0]==='too high',T.q4);
  const S13=['One tonne each of pure hematite and pure magnetite.','Predict: which holds more iron per tonne?','Hematite is 69.94% iron. Magnetite is 72.36% iron.','Per tonne of pure mineral: 699.4 kg of iron against 723.6 kg.',
    'Predict: FeO has the smallest formula of the three oxides. More iron, or less?','Iron(II) oxide, FeO, is a lab compound, not an ore. Its formula gives 77.73% iron.','FeO has the smallest molar mass, yet the largest share of iron.',
    'Real ore has rock in it too. It holds less iron than the pure mineral.','In pure compounds, a larger share of iron means more iron per tonne. A larger formula does not.',
    'Check: Magnetite has 3 Fe atoms, hematite 2. Per tonne of pure mineral, does magnetite hold 1.5 times the iron?','No, only a little more.','Yes, 3 atoms against 2.','No, hematite holds more.','A. 723.6 kg against 699.4 kg, about 3% more.'];
  ok('slide 13 captions, rule card, check stem, options and answer as plan revision 3 prints them',eq(T.s13txt,S13),T.s13txt);
  ok('slide 13 feedback lines as plan revision 3',eq(T.s13fb,['Right. Each formula unit also has more oxygen, so the iron share rises only a little.','That counts atoms. Shares of mass decide: 72.36% against 69.94%.',"Hematite's share is smaller: 69.94% against 72.36%."]),T.s13fb);
  ok('slide 13: every per-tonne statement names the pure mineral or pure compounds (the one without "pure" is the prediction question)',T.s13txt.filter(x=>/tonne/.test(x)&&!/\?$/.test(x)).every(x=>/pure/.test(x)),T.s13txt);
  ok('slides 13, 14, 25: "holds", never "gives more" about iron; the only "gives more" is slide 25\'s arithmetic line "Dividing gives more than the sample." (plan item 25)',
    ['s13','s14','s25'].every(id=>!/gives more iron|agnetite gives|ematite gives/.test(T.txt[id]))&&!/gives more/.test(T.txt.s13)&&!/gives more/.test(T.txt.s14)&&(T.txt.s25.match(/gives more/g)||[]).length===(T.txt.s25.match(/Dividing gives more than the sample\./g)||[]).length,
    ['s13','s14','s25'].map(id=>id+': '+(T.txt[id].match(/[^.]*gives[^.]*\./g)||[]).join(' | ')));
  ok('slide 14 write frame: "Pure magnetite holds more iron per tonne because ____."; slide 25 sample: "Pure magnetite holds more iron per kilogram."',/^Pure magnetite holds more iron per tonne because/.test(T.s14w)&&/^Sample answer ?Pure magnetite holds more iron per kilogram\./.test(T.exit),[T.s14w,T.exit]);
  ok('slide 25 evidence starter: "So 1 kg holds ____ and ____ of iron." (review 01a G2)',/So 1 kg holds\s+and\s+of iron\./.test(T.ev)&&!/gives/.test(T.ev),T.ev);
  ok('slide 25 exit sample: 72.36%, 69.94%, 723.6 g, 699.4 g (1 kg × the percents)',/72\.36%/.test(T.exit)&&/69\.94%/.test(T.exit)&&/723\.6 g/.test(T.exit)&&/699\.4 g/.test(T.exit)&&fx(rnd(1000*rnd(AM.Fe*3*10000,M('Fe3O4')),1000),1)==='723.6',T.exit);
  ok('slide 22 checkpoint 1: one O counted gives 36.35% and a total of 63.64%; oxygen is 72.71%',/36\.35% O/.test(T.s22p)&&/63\.64%/.test(T.cp[0])&&/72\.71%/.test(T.cp[0])&&fx(rnd(AM.O*10000,M('CO2')),2)==='36.35'&&fx(rnd(AM.O*10000,M('CO2'))+rnd(AM.C*10000,M('CO2')),2)==='63.64',[T.s22p,T.cp[0]]);
  ok('slides 23 and 24 samples: 11.19% of the mass; too light, too high',/11\.19%/.test(T.cp[1])&&/too light/.test(T.cp[2])&&/too high/.test(T.cp[2]),T.cp);
  const COG=[['percent composition','composición porcentual'],['law of definite proportions','ley de las proporciones definidas'],['molar mass','masa molar'],['average atomic mass','masa atómica promedio'],
    ['chemical formula','fórmula química'],['subscript','subíndice'],['compound','compuesto'],['formula unit','unidad fórmula']];
  ok('slide 5 the eight Spanish cognates of the lesson sheet',eq(T.es,COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(__dirname,'../../../../../unit5/reading-5-4.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit5/reading-5-4.html)',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 5 legend, 5.1\'s six entries word for word',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  ok('slides 7 and 20: "Atom colors show the element, not the charge."',T.cap.every(c=>c==='Atom colors show the element, not the charge.'),T.cap);
  ok('twelve checks on slides 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 19',T.checks.join()==='6,7,8,9,10,11,12,13,16,17,18,19',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===5&&d.lesson===4);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck`,T.checks.length===reg.checks&&T.n===reg.periods[1][1]&&T.periods.every((p,i)=>p===(i+1<=reg.periods[0][1]?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  ok('no ellipsis character in any student-facing text',!T.ell);
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','ball-pp','ball-golf'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();R.setAttribute('data-theme',was||'light');return {light,dark}});
  ok('Unit 5 colors: grams, moles and particles differ in both themes (dark particles #cc99ff, css-54); the two ball tokens in both themes, never a quantity color',new Set(TK.light.slice(0,3)).size===3&&TK.dark[2]==='#cc99ff'&&TK.light[3]&&TK.dark[3]&&![...TK.light.slice(0,3)].includes(TK.light[3]),TK);
  ok('no console errors',!errors.length,errors);
  L.save('chem54-deck.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem54 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
