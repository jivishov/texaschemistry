// Lesson 5.3 bench check (step 01): opens the scratch deck (build.py 5 3 --scratch), visits every stage of the six animations and
// asserts every meta() fact of plan section 4, the painter's smallest label (36 px or more), the smallest primary shape (60 px or
// more), the live flag (only diamondStone crystal), the reduced-motion still frame of the live stage and its motion with motion on,
// the calculator's key caps lit all at once under reduced motion, and the calculator screens against an independent evaluator
// written here (shunting-yard to postfix; not the deck's calcEval). Brief 01a adds the panel margin on every stage (PANEL53 below)
// and the diamond close-ups' meta (atoms drawn, no ghost atoms, the sphere radius, no covered label). Brief 02 (the teacher's angled
// cell): the cell's three-quarter view, and the label rule on four, cell and across from meta()'s ink-level count of hidden labels.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/5-3/scratch-check.js
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout');
const near=(a,b,r)=>Math.abs(a/b-1)<=(r||.005);
/* brief 01a: the panel margin. Every canvas label recorded by the layout audit's painter instrumentation (host.__boxes, from
   instrument() of audits/layout.js), taken at its glyph extents (each run measured with measureText's actual bounding box at the
   painter's sizes and offsets: raised runs 0.7 of the size, 0.36 of it up; lowered runs 0.28 down), and every recorded shape box
   (circles, discs and rings with half their stroke, rounded rectangles) lies inside the animation's panel with 12 px or more to the
   inner edge of its 2 px border. The panel is the first shape painted (panel() in sims-53). Defined in the page as window.__panel53. */
const PANEL53=`window.__panel53=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0];if(P.kind!=='rrect'||P.x0>4||P.y0>4)return {min:null,err:'the first shape is not the panel'};
  const I={x0:P.x0+2,y0:P.y0+2,x1:P.x1-2,y1:P.y1-2},cv=document.createElement('canvas').getContext('2d');
  const FAM=["'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif","'IBM Plex Mono', ui-monospace, 'DejaVu Sans Mono', monospace"];
  const runs=s=>{const o=[],re=/([_^])(\\{[^}]*\\}|.)/g;let i=0,m;while((m=re.exec(s))){if(m.index>i)o.push({t:s.slice(i,m.index),k:0});o.push({t:m[2].replace(/[{}]/g,''),k:m[1]==='_'?1:2});i=re.lastIndex}if(i<s.length)o.push({t:s.slice(i),k:0});return o};
  const glyph=l=>{const px=Math.round(l.y1-l.y0),y=(l.y0+l.y1)/2,R=l.kind==='chem'?runs(l.text):[{t:l.text,k:0}];let best=null;
    for(const fam of FAM)for(const wt of [700,600,400]){let x=l.x0,a=1e9,b=1e9,c=-1e9,d=-1e9,w=0;
      R.forEach(r=>{const sz=r.k?Math.round(px*.7):px;cv.font=wt+' '+sz+'px '+fam;cv.textBaseline='middle';cv.textAlign='left';const M=cv.measureText(r.t),yy=y+(r.k===1?px*.28:r.k===2?-px*.36:0);
        a=Math.min(a,x-M.actualBoundingBoxLeft);c=Math.max(c,x+M.actualBoundingBoxRight);b=Math.min(b,yy-M.actualBoundingBoxAscent);d=Math.max(d,yy+M.actualBoundingBoxDescent);x+=M.width;w+=M.width});
      const err=Math.abs(w-(l.x1-l.x0));if(!best||err<best.err)best={err,x0:a,y0:b,x1:c,y1:d}}
    return best};
  const mg=b=>Math.min(b.x0-I.x0,b.y0-I.y0,I.x1-b.x1,I.y1-b.y1),all=[];
  B.labels.forEach(l=>{const g=glyph(l);all.push({what:'label "'+l.text+'"',m:mg(g),box:[g.x0,g.y0,g.x1,g.y1].map(v=>Math.round(v))})});
  B.shapes.slice(1).forEach(q=>all.push({what:q.kind,m:mg(q),box:[q.x0,q.y0,q.x1,q.y1].map(v=>Math.round(v))}));
  all.sort((a,b)=>a.m-b.m);return {min:all.length?+all[0].m.toFixed(1):null,n:all.length,under:all.filter(x=>x.m<12).slice(0,6).map(x=>x.what+' '+x.m.toFixed(1)+' px '+JSON.stringify(x.box))}};`;

const NA=6.022e23,SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'};
/* printed forms, computed here from the lesson sheet's data */
const sci=(v,sf)=>{const [m,e]=v.toExponential(sf-1).split('e');return m+' × 10'+String(+e).replace('-','−').split('').map(c=>SUP[c]).join('')};
const sig=(v,sf)=>{const e=Math.floor(Math.log10(Math.abs(v))+1e-12);return v.toFixed(Math.max(0,sf-1-e))};
/* the independent calculator: tokens to postfix (EE binds tightest, then ^, then × and ÷ left to right), then a stack machine */
function calc(keys){const out=[],ops=[],P={'EE':4,'^':3,'×':2,'÷':2},R={'EE':0,'^':1,'×':0,'÷':0};let neg=false;
  for(const k of keys){if(k==='=')break;if(k==='(−)'){neg=true;continue}
    if(/^[\d.]+$/.test(k)){out.push(neg?-parseFloat(k):parseFloat(k));neg=false;continue}
    if(k==='('){ops.push(k);continue}if(k===')'){while(ops.length&&ops[ops.length-1]!=='(')out.push(ops.pop());ops.pop();continue}
    while(ops.length&&ops[ops.length-1]!=='('&&(P[ops[ops.length-1]]>P[k]||P[ops[ops.length-1]]===P[k]&&!R[k]))out.push(ops.pop());ops.push(k)}
  while(ops.length)out.push(ops.pop());const st=[];
  for(const t of out){if(typeof t==='number'){st.push(t);continue}const b=st.pop(),a=st.pop();
    st.push(t==='EE'?Number(a+'e'+b):t==='^'?Math.pow(a,b):t==='×'?a*b:a/b)}return st[0]}
function disp(x){const p=x.toPrecision(10);if(/e/.test(p)){let [m,e]=p.split('e');m=m.replace(/0+$/,'').replace(/\.$/,'');const n=parseInt(e,10);
    if(Math.abs(n)>9)return m+'E'+n;return String(Number(x.toPrecision(10)))}return String(Number(p))}
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(PANEL53);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s}}));
  const seen={};
  const at=async(sim,stage)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {missing:true,meta:{}};seen[sim+':'+stage]=1;
    return page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];const B=m.host.__boxes;
      return {meta:m.meta(),minFont:m.minFont,live:!!m.host.__live,units:(m.units&&m.units()||[]).length,rings:B?B.shapes.filter(q=>q.kind==='rrect'&&!q.opaque).length:null,panel:window.__panel53(id)}},[x.i,x.host])};
  const T=m=>(m.texts||[]).join(' | '),J=m=>(m.texts||[]).join(' '),has=(m,s)=>(m.texts||[]).some(t=>t.includes(s)),none=(m,arr)=>arr.every(s=>!T(m).includes(s));
  const NOSHAPE=new Set(['calcKeys:notation','calcKeys:small','sizeLine:line','sizeLine:ask12','sizeLine:ask12/x','sizeLine:zones','sizeLine:moles46']);
  /* every stage: label floor, shape floor, live flag, at least one zoom sub-unit, no ellipsis drawn */
  for(const r of list){const v=await at(r.sim,r.stage),m=v.meta,key=r.sim+':'+r.stage,live=key==='diamondStone:crystal';
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (${m.minShape==null?'none on this stage: text, the line and its marks only':'smallest '+m.minShape})`,m.minShape==null?NOSHAPE.has(key):m.minShape>=60);
    ok(`${key}: live flag ${live} (meta and instrumentation)`,!!m.live===live&&v.live===live,{meta:m.live,inst:v.live});
    ok(`${key}: zoom sub-units`,v.units>=1,v.units);
    ok(`${key}: no ellipsis character drawn`,!/…/.test(T(m)));
    ok(`${key}: every canvas label (glyph extents, superscripts included) and every shape 12 px or more inside the panel's border (smallest ${v.panel.min} px, ${v.panel.n} boxes)`,v.panel.min!=null&&v.panel.min>=12,v.panel.err||v.panel.under)}
  let m,v;
  /* 1. nickelChain */
  m=(await at('nickelChain','bag')).meta;ok('nickelChain bag: 1,250.0 g, the readout "Mass of the nickels", three stations grams, rolls, nickels',m.bag===1250&&has(m,'1,250.0 g')&&has(m,'Mass of the nickels')&&m.stations.join()==='grams,rolls,nickels'&&m.rolls===null,m.texts);
  m=(await at('nickelChain','roll')).meta;ok('nickelChain roll: one roll of nickels, 40 nickels and 200.0 g',has(m,'One roll of nickels')&&has(m,'40 nickels')&&has(m,'200.0 g')&&m.roll.mass===200&&m.roll.count===40,m.texts);
  m=(await at('nickelChain','rolls')).meta;ok('nickelChain rolls: 1,250.0 g ÷ 200.0 g = 6.25 rolls, the bridge 1 roll / 200.0 g, g struck, six whole rolls and a quarter drawn',
    m.rolls===1250/200&&has(m,'6.25 rolls')&&m.bridges[0]==='1 roll / 200.0 g'&&m.struck.join()==='g'&&m.pile.whole===6&&m.pile.quarter===1&&6+.25===m.rolls,m);
  m=(await at('nickelChain','nickels')).meta;ok('nickelChain nickels: 6.25 × 40 = 250 nickels, the bridge 40 nickels / 1 roll, struck g then rolls',m.nickels===6.25*40&&has(m,'250 nickels')&&m.bridges[1]==='40 nickels / 1 roll'&&m.struck.join()==='g,rolls',m);
  m=(await at('nickelChain','middle')).meta;ok('nickelChain middle: the rolls station ringed; same as 1,250.0 g ÷ 5.000 g = 250; 200.0 g ÷ 40 = 5.000 g',m.ringed==='rolls'&&m.direct===1250/5&&m.check==='Same as 1,250.0 g ÷ 5.000 g = 250'&&has(m,'Same as 1,250.0 g ÷ 5.000 g = 250')&&200/40===m.perNickel&&Object.values(m.sums).every(Boolean),m);
  /* 2. convMap */
  m=(await at('convMap','map')).meta;ok('convMap map: forward ÷ molar mass, × 6.022 × 10²³ above; backward × molar mass, ÷ 6.022 × 10²³ below; the caption',
    m.bridges.fwd.join('|')==='÷ molar mass|× 6.022 × 10²³'&&m.bridges.bwd.join('|')==='× molar mass|÷ 6.022 × 10²³'&&J(m).includes('Moles are the middle stop: one factor on each side.'),m);
  ok('convMap: every printed molar mass agrees with its formula to the printed decimals (H₂O, CO₂, CH₄, NH₃, NaCl, sucrose)',Object.values(m.mm).every(x=>x.ok)&&Object.keys(m.mm).length===6,m.mm);
  const S1={C:[.200,12.011],NH3:[25.0,17.03],suc:[5.00,342.30],CO2:[11.0,44.01],Alf:[10.0,26.982]};
  m=(await at('convMap','C/given')).meta;ok('convMap C/given: 0.200 g of carbon, the molar mass on the first bridge (÷ 12.011 g/mol), no result',m.given==='0.200 g'&&m.bridges.fwd[0]==='÷ 12.011 g/mol'&&has(m,'treated as pure')&&m.result===null&&none(m,['0.01665','1.00 × 10²²']),m);
  m=(await at('convMap','C/f1')).meta;ok('convMap C/f1: × 1 mol / 12.011 g, g struck twice, mol circled',m.factors.length===1&&m.factors[0].num==='1 mol'&&m.factors[0].den==='12.011 g'&&m.canceled.join()==='g,g'&&m.remains.join()==='mol',m);
  m=(await at('convMap','C/mol')).meta;ok('convMap C/mol: 0.200 g ÷ 12.011 g/mol = 0.01665 mol',m.middle==='0.01665 mol'&&sig(.200/12.011,4)==='0.01665',m.middle);
  m=(await at('convMap','C/f2')).meta;ok('convMap C/f2: × 6.022 × 10²³ C atoms / 1 mol, mol struck twice, C atoms circled',m.factors[1].num==='6.022 × 10²³ C atoms'&&m.factors[1].den==='1 mol'&&m.canceled.join()==='g,g,mol,mol'&&m.remains.join()==='mol,C atoms',m);
  m=(await at('convMap','C/result')).meta;ok('convMap C/result: 1.00 × 10²² C atoms; the check line',m.result==='1.00 × 10²² C atoms'&&sci(.2/12.011*NA,3)==='1.00 × 10²²'&&J(m).includes('A visible stone: a huge count, a small number of moles.'),m);
  m=(await at('convMap','C/wrongM')).meta;ok('convMap C/wrongM: × 12.011 g / 1 mol, struck as a whole, the two g circled in red, 1.45 × 10²⁴, about 144 times too many',
    m.whole&&m.notCanceled.join()==='g,g'&&m.wrong.shown==='1.45 × 10²⁴'&&sci(.2*12.011*NA,3)==='1.45 × 10²⁴'&&Math.round(m.wrong.ratio)===144&&has(m,'about 144 times too many'),m);
  m=(await at('convMap','C/wrongNA')).meta;ok('convMap C/wrongNA: × 6.022 × 10²³ atoms / 1 mol, struck as a whole, g and mol circled, 1.20 × 10²³ is the count in 0.200 mol',
    m.whole&&m.notCanceled.join()==='g,mol'&&m.wrong.shown==='1.20 × 10²³'&&sci(.2*NA,3)==='1.20 × 10²³'&&J(m).includes('1.20 × 10²³ is the count in 0.200 mol, not 0.200 g'),m);
  m=(await at('convMap','C/combined')).meta;ok('convMap C/combined: 6.022 × 10²³ ÷ 12.011 = 5.014 × 10²² C atoms per gram; 0.200 g × that = 1.00 × 10²²; moles ringed, still through the mole; two steps',
    m.combined.shown==='5.014 × 10²²'&&sci(NA/12.011,4)==='5.014 × 10²²'&&m.result==='1.00 × 10²²'&&sci(.2*5.014e22,3)==='1.00 × 10²²'&&m.ringedStation==='moles'&&has(m,'still through the mole')&&J(m).includes('We write two steps, so each unit is easy to check.')&&has(m,'C atoms per gram'),m);
  m=(await at('convMap','NH3/given')).meta;ok('convMap NH3/given (check stage): 25.0 g of ammonia, ÷ 17.03 g/mol, never a result',m.given==='25.0 g'&&m.bridges.fwd[0]==='÷ 17.03 g/mol'&&m.result===null&&m.middle===null&&none(m,['8.84','1.468','2.56','2.44']),m);
  m=(await at('convMap','NH3/result')).meta;ok('convMap NH3/result: 25.0 g ÷ 17.03 g/mol = 1.468 mol; × 6.022 × 10²³ = 8.84 × 10²³ NH₃ molecules',m.middle==='1.468 mol'&&sig(25/17.03,4)==='1.468'&&m.result==='8.84 × 10²³ NH₃ molecules'&&sci(25/17.03*NA,3)==='8.84 × 10²³',m);
  m=(await at('convMap','suc/given')).meta;ok('convMap suc/given (check stage): 5.00 g of sucrose, ÷ 342.30 g/mol, no setup, no result',m.given==='5.00 g'&&m.bridges.fwd[0]==='÷ 342.30 g/mol'&&m.factors.length===0&&m.result===null&&none(m,['8.80']),m);
  m=(await at('convMap','suc/result')).meta;ok('convMap suc/result: the right setup, g and mol struck, 8.80 × 10²¹ sucrose molecules',m.canceled.join()==='g,g,mol,mol'&&m.result==='8.80 × 10²¹ sucrose molecules'&&sci(5/342.3*NA,3)==='8.80 × 10²¹'&&m.factors[0].den==='342.30 g',m);
  m=(await at('convMap','H2Ob/given')).meta;ok('convMap H2Ob/given: a glass of water, 2.41 × 10²⁴ molecules, backward, × 18.02 g/mol on the bridge',m.given==='2.41 × 10²⁴ molecules'&&m.route==='particles to grams'&&m.bridges.bwd[0]==='× 18.02 g/mol'&&m.result===null,m);
  m=(await at('convMap','H2Ob/f1')).meta;ok('convMap H2Ob/f1: × 1 mol / 6.022 × 10²³ molecules, molecules struck, mol circled',m.factors[0].num==='1 mol'&&m.factors[0].den==='6.022 × 10²³ molecules'&&m.canceled.join()==='molecules,molecules'&&m.remains.join()==='mol',m);
  m=(await at('convMap','H2Ob/mol')).meta;ok('convMap H2Ob/mol: 4.002 mol',m.middle==='4.002 mol'&&sig(2.41e24/NA,4)==='4.002',m.middle);
  m=(await at('convMap','H2Ob/f2')).meta;ok('convMap H2Ob/f2: × 18.02 g / 1 mol, mol struck',m.factors[1].num==='18.02 g'&&m.canceled.slice(2).join()==='mol,mol',m);
  m=(await at('convMap','H2Ob/result')).meta;ok('convMap H2Ob/result: 72.1 g of water; about 4 moles, so about 4 × 18 g = 72 g',m.result==='72.1 g of water'&&sig(2.41e24/NA*18.02,3)==='72.1'&&has(m,'About 4 moles, so about 4 × 18 g = 72 g.'),m);
  m=(await at('convMap','Al/given')).meta;ok('convMap Al/given (check stage): 3.01 × 10²³ Al atoms, × 26.982 g/mol, never a result',m.given==='3.01 × 10²³ Al atoms'&&m.bridges.bwd[0]==='× 26.982 g/mol'&&m.result===null&&none(m,['13.5','0.500','54.0','8.12']),m);
  m=(await at('convMap','Al/result')).meta;ok('convMap Al/result: 0.500 mol; 13.5 g of aluminum; half a mole, half of 26.982 g',m.middle==='0.500 mol'&&sig(3.01e23/NA,3)==='0.500'&&m.result==='13.5 g of aluminum'&&sig(3.01e23/NA*26.982,3)==='13.5'&&has(m,'Half a mole: half of 26.982 g.'),m);
  m=(await at('convMap','one/ask')).meta;ok('convMap one/ask (check stage): 18.02 g, 1 mol, 6.022 × 10²³ molecules of water, one molecule with "? g", no answer',has(m,'18.02 g')&&has(m,'1 mol')&&has(m,'6.022 × 10²³ molecules')&&has(m,'? g')&&none(m,['2.99','1.09']),m.texts);
  m=(await at('convMap','one/H2O')).meta;ok('convMap one/H2O: 18.02 g ÷ 6.022 × 10²³ = 2.99 × 10⁻²³ g per molecule = 18.02 u',m.result==='2.99 × 10⁻²³ g per molecule'&&sci(18.02/NA,3)==='2.99 × 10⁻²³'&&has(m,'18.02 g ÷ 6.022 × 10²³ =')&&has(m,'g per molecule')&&has(m,'18.02'),m);
  m=(await at('convMap','one/Cu')).meta;ok('convMap one/Cu: an average copper atom (63.546 u), 63.546 g ÷ 6.022 × 10²³ = 1.055 × 10⁻²² g',m.result==='1.055 × 10⁻²² g'&&sci(63.546/NA,4)==='1.055 × 10⁻²²'&&has(m,'An average copper atom (63.546 u)'),m);
  m=(await at('convMap','CO2/given')).meta;ok('convMap CO2/given: 11.0 g of carbon dioxide, ÷ 44.01 g/mol',m.given==='11.0 g'&&m.bridges.fwd[0]==='÷ 44.01 g/mol'&&m.result===null,m);
  m=(await at('convMap','CO2/mol')).meta;ok('convMap CO2/mol: 11.0 g × 1 mol / 44.01 g = 0.250 mol',m.middle==='0.250 mol'&&sig(11/44.01,3)==='0.250',m);
  m=(await at('convMap','CO2/molec')).meta;ok('convMap CO2/molec: × 6.022 × 10²³ = 1.51 × 10²³ CO₂ molecules',has(m,'1.51 × 10²³')&&has(m,'CO₂ molecules')&&sci(11/44.01*NA,3)==='1.51 × 10²³',m.texts);
  m=(await at('convMap','CO2/O')).meta;ok('convMap CO2/O: a fourth factor 2 O atoms / 1 molecule = 3.01 × 10²³ O atoms, the CO₂ model with both O ringed',m.fourth&&m.factors.some(f=>f.num==='2 O atoms'&&f.den==='1 molecule')&&m.result==='3.01 × 10²³ O atoms'&&sci(11/44.01*NA*2,3)==='3.01 × 10²³',m);
  m=(await at('convMap','CO2/check')).meta;ok('convMap CO2/check: a quarter of a mole, two O atoms in each molecule',J(m).includes('A quarter of a mole. Two O atoms in each molecule.')&&m.result==='3.01 × 10²³ O atoms',m.texts);
  m=(await at('convMap','Alf/f1')).meta;ok('convMap Alf/f1: 10.0 g ÷ 26.982 g/mol = 0.3706 mol',m.given==='10.0 g'&&m.middle==='0.3706 mol'&&sig(10/26.982,4)==='0.3706',m);
  m=(await at('convMap','Alf/result')).meta;ok('convMap Alf/result: 2.23 × 10²³ Al atoms; less than one molar mass, so fewer than 6.022 × 10²³',m.result==='2.23 × 10²³ Al atoms'&&sci(10/26.982*NA,3)==='2.23 × 10²³'&&J(m).includes('Less than one molar mass, so fewer than 6.022 × 10²³.'),m);
  /* 3. diamondStone */
  const off=y=>{const m=((y%(Math.PI/2))+Math.PI/2)%(Math.PI/2);return Math.min(m,Math.PI/2-m)};
  m=(await at('diamondStone','scale')).meta;ok('diamondStone scale: the stone 6.5 mm, the nickel 21.21 mm and 1.95 mm, the 20 mm ruler, one scale of 18 px per mm or more, sizes proportional within 2%',
    m.pxPerMm>=18&&m.proportional&&m.drawn.stone>=117&&m.mm===6.5&&m.nickelMm===21.21&&m.thickMm===1.95&&m.rulerMm===20&&has(m,'about 6.5 mm across')&&has(m,'nickel: 21.21 mm')&&has(m,'drawn to the same scale'),m);
  ok('diamondStone scale: the round brilliant profile, table 57%, crown 15%, pavilion 43%, a thin girdle',Math.abs(m.profile.table-.57)<1e-3&&Math.abs(m.profile.crown-.15)<1e-3&&Math.abs(m.profile.pav-.43)<1e-3&&m.profile.girdle==='thin',m.profile);
  m=(await at('diamondStone','count')).meta;ok('diamondStone count: one carat, treated as pure carbon: 0.200 g → 0.01665 mol → 1.00 × 10²² C atoms',has(m,'One carat, treated as pure carbon')&&has(m,'0.200 g')&&has(m,'0.01665 mol')&&has(m,'1.00 × 10²² C atoms')&&m.count.mol===sig(.2/12.011,4),m);
  m=(await at('diamondStone','crystal')).meta;ok('diamondStone crystal: 2 × 2 × 2 cells of diamond-cubic carbon (95 atoms), C–C 154.5 pm from 356.7 pm, turning (live), "carbon atoms in a crystal", treated as pure carbon',
    m.crystal.atoms===95&&m.crystal.a===356.7&&Math.abs(m.crystal.cc-356.7*Math.sqrt(3)/4)<.06&&m.live&&has(m,'carbon atoms in a crystal')&&has(m,'treated as pure carbon'),m);
  m=(await at('diamondStone','four')).meta;ok('diamondStone four: one atom lit, its four bonds and four neighbors marked, "each atom bonds to four others"',m.crystal.litBonds===4&&m.crystal.ringed===4&&m.crystal.bondsPerAtom===4&&has(m,'each atom bonds to')&&has(m,'four others')&&has(m,'treated as pure carbon'),m);
  ok('diamondStone four (briefs 01a and 02): 5 atoms drawn, no ghost atoms, ball and stick (0.6 × 76 pm = 45.6 pm, 30 px or more), rings 3 px or less; no "C" under a nearer sphere, another atom\'s bond, a ring or a chip (the lit atom\'s own bond may touch its own "C", as in the accepted step 01a)',
    m.close&&m.close.atoms===5&&m.close.ghosts===0&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring<=3&&m.close.bySphere===0&&m.close.byBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.coveredAtoms.every(c=>c.atom==='the lit atom'&&c.ownBond<=.05&&c.sphere+c.bond+c.ring+c.line===0),m.close);
  m=(await at('diamondStone','cell')).meta;ok('diamondStone cell: edge 356.7 pm, 8 atoms per cell (8 × 1/8 + 6 × 1/2 + 4), shared corner and face atoms, no measuring claim',
    m.crystal.perCell===8&&m.crystal.cornerFaceInside===8&&has(m,'edge 356.7 pm')&&has(m,'8 atoms per cell')&&has(m,'corner and face atoms')&&!/X-ray/.test(T(m)),m);
  ok('diamondStone cell (brief 02): the 18 atoms that touch the cell, its 16 bonds and 12 edges, no ghost atoms, ball and stick (45.6 pm, 30 px or more), no rings; a three-quarter view (0.4 rad or more off a cube axis, 0.3 rad or more from above; each of the three faces in sight 100 px or more)',
    m.close&&m.close.atoms===18&&m.close.ghosts===0&&m.close.bonds===16&&m.close.edges===12&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring===0&&off(m.close.view.yaw)>=.4&&m.close.view.pitch>=.3&&m.close.faces.wide>=100&&m.close.faces.narrow>=100&&m.close.faces.top>=100&&m.crystal.ringed===0,m.close);
  ok('diamondStone cell (brief 02): the "C" of each of the 9 atoms nearer the viewer wholly visible; no "C" under a bond (its own included), a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer sphere, each keeping a quarter of its ink or more',
    m.close&&m.close.front.atoms===9&&m.close.front.hidden===0&&m.close.byBond===0&&m.close.byOwnBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.covered===m.close.bySphere&&m.close.coveredAtoms.every(c=>c.half==='back'&&c.sphere>0&&c.sphere<=.75&&c.bond+c.ownBond+c.ring+c.line===0),m.close);
  m=(await at('diamondStone','across')).meta;ok('diamondStone across: 6.5 mm ÷ 356.7 pm = 1.82 × 10⁷, about 18 million cells across',near(m.cellsAcross.value,6.5e-3/356.7e-12,1e-9)&&m.cellsAcross.sci==='1.82 × 10⁷'&&has(m,'about 18 million')&&has(m,'cells across'),m);
  ok('diamondStone across (brief 02): the same cell: the 18 atoms that touch the cell, its 16 bonds and 12 edges, no ghost atoms, ball and stick (45.6 pm, 30 px or more), no rings; a three-quarter view (0.4 rad or more off a cube axis, 0.3 rad or more from above; each of the three faces in sight 100 px or more)',m.close&&m.close.atoms===18&&m.close.ghosts===0&&m.close.bonds===16&&m.close.edges===12&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring===0&&off(m.close.view.yaw)>=.4&&m.close.view.pitch>=.3&&m.close.faces.wide>=100&&m.close.faces.narrow>=100&&m.close.faces.top>=100,m.close);
  ok('diamondStone across (brief 02): the "C" of each of the 9 atoms nearer the viewer wholly visible; no "C" under a bond (its own included), a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer sphere, each keeping a quarter of its ink or more',m.close&&m.close.front.atoms===9&&m.close.front.hidden===0&&m.close.byBond===0&&m.close.byOwnBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.covered===m.close.bySphere&&m.close.coveredAtoms.every(c=>c.half==='back'&&c.sphere>0&&c.sphere<=.75&&c.bond+c.ownBond+c.ring+c.line===0),m.close);
  /* 4. calcKeys: the screens against the independent evaluator */
  const SEQ={type:['6.022','EE','23','='],neg:['2.99','EE','(−)','23','='],diamond:['0.200','÷','12.011','×','6.022','EE','23','='],ask10:['6.022','×','10','EE','23','='],tenEE:['6.022','×','10','EE','23','='],
    paren:['1.505','EE','24','÷','6.022','×','10','^','23','=']},WANT={type:'6.022E23',neg:'2.99E-23',diamond:'1.002747481E22',ask10:'6.022E24',tenEE:'6.022E24',paren:'2.499169711E46'};
  for(const [s,keys] of Object.entries(SEQ)){v=await at('calcKeys',s);m=v.meta;const mine=disp(calc(keys));
    ok(`calcKeys ${s}: keys ${keys.join(' ')}, screen ${m.screen} = the independent evaluator's ${mine} = ${WANT[s]}`,JSON.stringify(m.keys)===JSON.stringify(keys)&&m.screen===mine&&mine===WANT[s]&&has(m,WANT[s]),{deck:m.screen,check:mine});
    ok(`calcKeys ${s}: under reduced motion every pressed cap is lit at once`,v.rings===keys.length-(s==='tenEE'?2:0),v.rings)}
  m=(await at('calcKeys','notation')).meta;ok('calcKeys notation: 6.022 × 10²³, coefficient: 6.022, exponent: 23',has(m,'coefficient: 6.022')&&has(m,'exponent: 23')&&m.keys===null,m.texts);
  m=(await at('calcKeys','small')).meta;ok('calcKeys small: 2.99 × 10⁻²³ g written out with 22 zeros after the decimal point, no ellipsis',has(m,'2.99 × 10⁻²³ g')&&m.zeros.count===22&&(m.texts.some(t=>t.replace(/[ g]/g,'')==='0.'+'0'.repeat(22)+'299'))&&(m.zeros.written.split('.')[1].match(/^0*/)[0].length===22)&&has(m,'22 zeros after the decimal point'),m);
  m=(await at('calcKeys','key')).meta;ok('calcKeys key: the EE key, EE (or EXP): × 10 to the power',has(m,'EE')&&J(m).includes('EE (or EXP): × 10 to the power'),m.texts);
  m=(await at('calcKeys','neg')).meta;ok('calcKeys neg: (−) key, not the minus key',has(m,'(−) key, not the minus key'),m.texts);
  m=(await at('calcKeys','diamond')).meta;ok('calcKeys diamond: written 1.00 × 10²² C atoms, three significant figures, like 0.200 g',has(m,'1.00 × 10²² C atoms')&&has(m,'three significant figures, like 0.200 g'),m.texts);
  m=(await at('calcKeys','read')).meta;ok('calcKeys read (check stage): the screen alone, 1.505E24',m.screen==='1.505E24'&&m.texts.join()==='1.505E24',m.texts);
  m=(await at('calcKeys','ask10')).meta;ok('calcKeys ask10 (check stage): 6.022E24 is ten times 6.022E23; "ten times too large" and no reason',m.tenTimes&&has(m,'ten times too large')&&!has(m,'EE already means'),m.texts);
  m=(await at('calcKeys','tenEE')).meta;ok('calcKeys tenEE: × and 10 struck, EE already means × 10',m.struck.join()==='×,10'&&has(m,'EE already means × 10'),m);
  m=(await at('calcKeys','paren')).meta;ok('calcKeys paren: the task 1.505 × 10²⁴ molecules: how many moles?, the screen struck, left to right ÷ 6.022 then × 10²³',has(m,'1.505 × 10²⁴ molecules: how many moles?')&&m.struck.join()==='screen'&&has(m,'left to right: ÷ 6.022,')&&has(m,'then × 10²³'),m.texts);
  m=(await at('calcKeys','fix')).meta;ok('calcKeys fix: 1.505 EE 24 ÷ 6.022 EE 23 = and 1.505 EE 24 ÷ ( 6.022 × 10 ^ 23 ) = both show 2.499169711; 2.499 mol of molecules',
    m.fix.every(f=>f.screen===disp(calc(f.keys))&&f.screen==='2.499169711')&&has(m,'2.499 mol of molecules')&&sig(1.505e24/NA,4)==='2.499'&&has(m,'1.505 × 10²⁴ molecules: how many moles?'),m.fix);
  ok('calcKeys: the independent evaluator reproduces checkpoint 2\'s 2.992361342E23 and the warm-up\'s 2.99E-23',disp(calc(['18.02','÷','6.022','×','10','^','23','=']))==='2.992361342E23'&&disp(calc(['2.99','EE','(−)','23','=']))==='2.99E-23');
  /* 5. sizeLine */
  const pin=(m,k)=>m.pins.find(p=>p.key===k);
  m=(await at('sizeLine','line')).meta;ok('sizeLine line: 10⁻³⁰ to 10⁵⁰, the marks 1 and one mole: 6.022 × 10²³, no pins',m.range.join()==='-30,50'&&has(m,'one mole: 6.022 × 10²³')&&m.texts.includes('1')&&m.pins.length===0&&Math.abs(m.oneMole-Math.log10(NA))<1e-3,m.texts);
  m=(await at('sizeLine','right')).meta;ok('sizeLine right: the diamond, pin 1.00 × 10²² C atoms ringed right, at 10^22.00',pin(m,'right').shown==='1.00 × 10²² C atoms'&&pin(m,'right').judged==='ok'&&Math.abs(pin(m,'right').exp-Math.log10(.2/12.011*NA))<1e-3&&m.sample==='stone',m.pins);
  m=(await at('sizeLine','divided')).meta;ok('sizeLine divided: pin 2.77 × 10⁻²⁶ C atoms struck, less than one atom (0.200 ÷ 12.011 ÷ 6.022 × 10²³)',pin(m,'divided').shown==='2.77 × 10⁻²⁶ C atoms'&&sci(.2/12.011/NA,3)==='2.77 × 10⁻²⁶'&&pin(m,'divided').judged==='bad'&&pin(m,'divided').label==='less than one atom'&&m.pins.length<=3,m.pins);
  m=(await at('sizeLine','ask12')).meta;ok('sizeLine ask12 (check stage): pin 1.66 × 10⁻²⁴ atoms, the student\'s answer for 12.0 g of carbon, not judged',pin(m,'ask12').shown==='1.66 × 10⁻²⁴ atoms'&&sci(12/12.011/NA,3)==='1.66 × 10⁻²⁴'&&pin(m,'ask12').judged==='none'&&has(m,"the student's answer for 12.0 g of carbon")&&!has(m,'less than one atom'),m.pins);
  m=(await at('sizeLine','ask12/x')).meta;ok('sizeLine ask12/x (answer): the same pin struck, less than one atom',pin(m,'ask12').judged==='bad'&&pin(m,'ask12').label==='less than one atom',m.pins);
  m=(await at('sizeLine','zones')).meta;ok('sizeLine zones: particles 10²⁰ to 10²⁵, moles 10⁻³ to a few hundred, one small molecule 10⁻²³ to 10⁻²² g; three labels',m.zones.particles.join()==='20,25'&&m.zones.moles[0]===-3&&m.zones.mass.join()==='-23,-22'&&
    has(m,'particles in a sample you can see:')&&has(m,'about 10²⁰ to 10²⁵')&&has(m,'moles in a sample you can see:')&&has(m,'about 10⁻³ to a few hundred')&&has(m,'mass of one small molecule:')&&has(m,'about 10⁻²³ to 10⁻²² g')&&m.pins.length===0,m.texts);
  m=(await at('sizeLine','clip/ask')).meta;ok('sizeLine clip/ask (check stage): the paper clip, about 1 g of iron (55.845 g/mol), no pins',m.sample==='clip'&&J(m).includes('about 1 g of iron (55.845 g/mol)')&&m.pins.length===0,m.texts);
  m=(await at('sizeLine','clip')).meta;ok('sizeLine clip: pin 3.0 × 10⁻²⁶ atoms struck, fails check 1: size',pin(m,'clip').shown==='3.0 × 10⁻²⁶ atoms'&&sci(1/55.845/NA,2)==='3.0 × 10⁻²⁶'&&pin(m,'clip').judged==='bad'&&pin(m,'clip').label==='fails check 1: size',m.pins);
  m=(await at('sizeLine','careful')).meta;ok('sizeLine careful: 1/50 of 6.022 × 10²³; pin 1.1 × 10²² atoms ringed, passes checks 1 and 2 (1/55.845 × 6.022 × 10²³ = 1.08 × 10²²)',pin(m,'careful').shown==='1.1 × 10²² atoms'&&sci(1/55.845*NA,3)==='1.08 × 10²²'&&m.facts.clipShown==='1.08 × 10^{22}'&&pin(m,'careful').judged==='ok'&&pin(m,'careful').label==='passes checks 1 and 2'&&J(m).includes('1 g is about 1/50 of 55.845 g, so expect about 1/50 of 6.022 × 10²³')&&m.pins.length<=3,m);
  m=(await at('sizeLine','timesM')).meta;ok('sizeLine timesM: pin 1.45 × 10²⁴ atoms past one mole, struck, fails check 2',pin(m,'timesM').shown==='1.45 × 10²⁴ atoms'&&m.facts.over&&pin(m,'timesM').exp>Math.log10(NA)&&pin(m,'timesM').judged==='bad'&&pin(m,'timesM').label==='fails check 2: 0.200 g is under one molar mass',m.pins);
  m=(await at('sizeLine','moles46')).meta;ok('sizeLine moles46: the moles band lit, pin 2.499 × 10⁴⁶ mol beyond it, struck, no visible sample holds 10⁴⁶ moles',m.zones.lit==='m'&&pin(m,'moles46').shown==='2.499 × 10⁴⁶ mol'&&sci(1.505e24/6.022*1e23,4)==='2.499 × 10⁴⁶'&&m.facts.beyond&&pin(m,'moles46').label==='no visible sample holds 10⁴⁶ moles',m.pins);
  for(const s of ['line','right','divided','ask12','ask12/x','zones','clip/ask','clip','careful','timesM','moles46']){m=(await at('sizeLine',s)).meta;ok(`sizeLine ${s}: at most three pins, each at its value's power of ten`,m.pins.length<=3&&m.pins.every(p=>Math.abs(p.exp-Math.log10(p.value))<1e-3))}
  /* 6. atomCount */
  m=(await at('atomCount','H2O/formula')).meta;ok('atomCount H2O/formula: H₂O, 2 H atoms and 1 O atom, 5.00 g of water, atoms (no ions)',m.formula==='H₂O'&&m.subscripts.H===2&&m.subscripts.O===1&&has(m,'2 H atoms')&&has(m,'1 O atom')&&m.label==='5.00 g of water'&&!m.ions,m);
  m=(await at('atomCount','H2O/molecules')).meta;ok('atomCount H2O/molecules: 5.00 g ÷ 18.02 g/mol × 6.022 × 10²³ = 1.671 × 10²³ molecules',m.chain.join()==='= 1.671 × 10²³ molecules'&&sci(5/18.02*NA,4)==='1.671 × 10²³'&&has(m,'5.00 g ÷ 18.02 g/mol × 6.022 × 10²³'),m.chain);
  m=(await at('atomCount','H2O/H')).meta;ok('atomCount H2O/H: both H ringed, × 2 = 3.342 × 10²³ H atoms',m.ringed==='H'&&m.chain[1]==='= 3.342 × 10²³ H atoms'&&sci(5/18.02*NA*2,4)==='3.342 × 10²³'&&has(m,'× 2 H atoms per molecule'),m);
  m=(await at('atomCount','H2O/all')).meta;ok('atomCount H2O/all: all three ringed, × 3 = 5.013 × 10²³ atoms',m.ringed==='all'&&m.chain[1]==='= 5.013 × 10²³ atoms'&&sci(5/18.02*NA*3,4)==='5.013 × 10²³',m);
  m=(await at('atomCount','CH4/H')).meta;ok('atomCount CH4/H: methane, the four H ringed, 10.0 g (16.04 g/mol), 3.754 × 10²³ molecules × 4 = 1.50 × 10²⁴ H atoms',m.formula==='CH₄'&&m.subscripts.H===4&&m.ringed==='H'&&m.chain.join('|')==='3.754 × 10²³ molecules|= 1.50 × 10²⁴ H atoms'&&sci(10/16.04*NA,4)==='3.754 × 10²³'&&sci(10/16.04*NA*4,3)==='1.50 × 10²⁴'&&m.label==='10.0 g of methane, CH₄ (16.04 g/mol)'&&!m.ions,m);
  m=(await at('atomCount','NaCl/units')).meta;ok('atomCount NaCl/units: one Na⁺ and one Cl⁻ (ions), 1.00 g (58.44 g/mol), 1.03 × 10²² formula units, not molecules',m.ions&&!m.atomsDrawn&&m.chain[0]==='1.03 × 10²² formula units'&&sci(1/58.44*NA,3)==='1.03 × 10²²'&&m.chain.includes('not molecules: NaCl has none'),m);
  m=(await at('atomCount','NaCl/ions')).meta;ok('atomCount NaCl/ions: × 2 ions per formula unit = 2.06 × 10²² ions',m.ions&&m.chain[1]==='= 2.06 × 10²² ions'&&sci(1/58.44*NA*2,3)==='2.06 × 10²²',m);
  m=(await at('atomCount','glu/formula')).meta;ok('atomCount glu/formula (check stage): a formula card C₆H₁₂O₆, 0.100 mol of glucose, no molecule, no count',m.drawing==='card'&&m.formula==='C₆H₁₂O₆'&&m.label==='0.100 mol of glucose'&&m.chain.length===0&&none(m,['3.61','0.600','6.02','1.45']),m);
  m=(await at('atomCount','glu/C')).meta;ok('atomCount glu/C: 0.100 mol × 6 = 0.600 mol of C atoms; × 6.022 × 10²³ = 3.61 × 10²³ C atoms',m.chain.join('|')==='0.600 mol of C atoms|3.61 × 10²³ C atoms'&&sci(.6*NA,3)==='3.61 × 10²³'&&!m.ions,m);
  for(const s of ['H2O/formula','H2O/molecules','H2O/H','H2O/all','CH4/H','glu/formula','glu/C']){m=(await at('atomCount',s)).meta;ok(`atomCount ${s}: no ions (atoms only)`,!m.ions)}
  /* reduced motion: the live stage holds one still frame; with motion on it turns */
  {const x=list.find(r=>r.sim==='diamondStone'&&r.stage==='crystal');await page.evaluate(i=>Deck.go(i,0),x.i);await L.wait(page,300);const a=await page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),x.host);await L.wait(page,900);
    const b=await page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),x.host);ok('diamondStone crystal: one still frame (a fixed three-quarter view) under reduced motion',a===b);
    const mo=await L.open({browser,reduced:false});await mo.page.evaluate(i=>Deck.go(i,0),x.i);await L.wait(mo.page,1200);const c=await mo.page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),x.host);await L.wait(mo.page,1000);
    const d=await mo.page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),x.host);ok('diamondStone crystal: turns slowly with motion on',c!==d);
    errors.push(...mo.errors)}
  const N=5+32+6+11+11+9;
  ok(`every stage of section 4 and sizeLine ask12/x has a scratch slide (${N})`,list.length===N&&Object.keys(seen).length===N,{slides:list.length,seen:Object.keys(seen).length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-53.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 5.3: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
