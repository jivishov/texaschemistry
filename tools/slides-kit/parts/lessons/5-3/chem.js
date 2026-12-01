// Chemistry checks on the Lesson 5.3 animations as placed in the deck (meta() of each placed instance at the deck's own stages, by
// slide id, host and stage, as 5.1's chem.js does), the label and shape floors of every placed instance, the animation on screen with
// each check (its subject, never its answer), the calculator screens against an independent evaluator written here, and the deck's
// text facts (plan section 10, item 2). Brief 01a adds the panel margin of every placed stage (PANEL53 below, measured with the layout
// audit's painter instrumentation in a reduced-motion page, so each stage is at its end state) and the diamond close-ups' meta.
// Brief 02 (the teacher's angled cell): the cell's three-quarter view, and the label rule on four, cell and across from meta()'s
// ink-level count of hidden labels.
const L=require('../../../audits/lib'); // DECK and OUT from the environment (suite.py)
const {instrument}=require('../../../audits/layout');
const fs=require('fs'),path=require('path');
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
const AM={H:1.008,C:12.011,N:14.007,O:15.999,Na:22.990,Al:26.982,Cl:35.45,Fe:55.845,Cu:63.546,Au:196.97};
const sci=(v,sf)=>{const [m,e]=v.toExponential(sf-1).split('e');return m+' × 10'+String(+e).replace('-','−').split('').map(c=>SUP[c]).join('')};
const sig=(v,sf)=>{const e=Math.floor(Math.log10(Math.abs(v))+1e-12);return v.toFixed(Math.max(0,sf-1-e))};
/* the independent calculator (as scratch-check.js): tokens to postfix, EE tightest, then ^, then × and ÷ left to right */
function calc(keys){const out=[],ops=[],P={'EE':4,'^':3,'×':2,'÷':2},R={'EE':0,'^':1,'×':0,'÷':0};let neg=false;
  for(const k of keys){if(k==='=')break;if(k==='(−)'){neg=true;continue}
    if(/^[\d.]+$/.test(k)){out.push(neg?-parseFloat(k):parseFloat(k));neg=false;continue}
    if(k==='('){ops.push(k);continue}if(k===')'){while(ops.length&&ops[ops.length-1]!=='(')out.push(ops.pop());ops.pop();continue}
    while(ops.length&&ops[ops.length-1]!=='('&&(P[ops[ops.length-1]]>P[k]||P[ops[ops.length-1]]===P[k]&&!R[k]))out.push(ops.pop());ops.push(k)}
  while(ops.length)out.push(ops.pop());const st=[];
  for(const t of out){if(typeof t==='number'){st.push(t);continue}const b=st.pop(),a=st.pop();st.push(t==='EE'?Number(a+'e'+b):t==='^'?Math.pow(a,b):t==='×'?a*b:a/b)}return st[0]}
function disp(x){const p=x.toPrecision(10);if(/e/.test(p)){let [m,e]=p.split('e');m=m.replace(/0+$/,'').replace(/\.$/,'');const n=parseInt(e,10);if(Math.abs(n)>9)return m+'E'+n;return String(Number(x.toPrecision(10)))}return String(Number(p))}
(async()=>{
  const {browser,page,errors}=await L.open({});const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const meta=(sid,sim,stage)=>page.evaluate(([sid,sim,stage])=>{const s=Deck.slides.findIndex(S=>S.id===sid),f=s<0?-1:Deck.slides[s].frames.findIndex(fr=>fr.stage.some(x=>x.sim===sim&&x.s===stage));
    if(f<0)return {missing:stage,texts:[]};Deck.go(s,f);const m=Deck.sims[sim];return Object.assign(m.meta(),{minFont:m.minFont})},[sid,sim,stage]);
  const NOSHAPE=new Set(['calcKeys:notation','calcKeys:small','sizeLine:line','sizeLine:ask12','sizeLine:ask12/x','sizeLine:zones','sizeLine:moles46']);
  const floors=(t,m,key)=>ok(`${t}: labels at 36 px or more, shapes at 60 px or more`,m.minFont>=36&&(m.minShape==null?NOSHAPE.has(key):m.minShape>=60),{font:m.minFont,shape:m.minShape});
  const J=m=>(m.texts||[]).join(' '),has=(m,s)=>(m.texts||[]).some(t=>t.includes(s)),none=(m,arr)=>arr.every(s=>!J(m).includes(s));
  let m;
  /* every placed stage: the label and shape floors, no ellipsis drawn */
  const placed=await page.evaluate(()=>{const o=[];Deck.slides.forEach(S=>S.frames.forEach(fr=>fr.stage.forEach(x=>{if(!o.some(q=>q.sid===S.id&&q.sim===x.sim&&q.s===x.s))o.push({sid:S.id,sim:x.sim,s:x.s,type:document.getElementById(x.sim).dataset.sim})})));return o});
  for(const q of placed){m=await meta(q.sid,q.sim,q.s);floors(`slide ${+q.sid.slice(1)} ${q.type} ${q.s}`,m,q.type+':'+q.s);ok(`slide ${+q.sid.slice(1)} ${q.type} ${q.s}: no ellipsis drawn`,!/…/.test(J(m)))}
  /* brief 01a: every placed stage, at its end state (reduced motion), keeps its labels and shapes 12 px or more inside the panel's border */
  {const rm=await L.open({browser,reduced:true,init:instrument});await rm.page.evaluate(PANEL53);
    for(const q of placed){const v=await rm.page.evaluate(([sid,sim,stage])=>{const s=Deck.slides.findIndex(S=>S.id===sid),f=Deck.slides[s].frames.findIndex(fr=>fr.stage.some(x=>x.sim===sim&&x.s===stage));
        Deck.go(s,f);return window.__panel53(sim)},[q.sid,q.sim,q.s]);
      ok(`slide ${+q.sid.slice(1)} ${q.type} ${q.s}: every canvas label (glyph extents, superscripts included) and every shape 12 px or more inside the panel's border (smallest ${v.min} px, ${v.n} boxes)`,v.min!=null&&v.min>=12,v.err||v.under)}
    errors.push(...rm.errors);await rm.page.context().close()}
  /* slide 2: nickelChain */
  m=await meta('s02','s02-sim','bag');ok('slide 2 nickelChain bag: 1,250.0 g of nickels, three stations grams, rolls, nickels',m.bag===1250&&has(m,'1,250.0 g')&&m.stations.join()==='grams,rolls,nickels',m);
  m=await meta('s02','s02-sim','roll');ok('slide 2 nickelChain roll: one roll, 40 nickels, 200.0 g',has(m,'One roll of nickels')&&has(m,'40 nickels')&&has(m,'200.0 g'),m.texts);
  m=await meta('s02','s02-sim','rolls');ok('slide 2 nickelChain rolls: 1,250.0 g ÷ 200.0 g = 6.25 rolls; six rolls and a quarter drawn; g struck',m.rolls===1250/200&&has(m,'6.25 rolls')&&m.pile.whole===6&&m.pile.quarter===1&&m.struck.join()==='g',m);
  m=await meta('s02','s02-sim','nickels');ok('slide 2 nickelChain nickels: 6.25 × 40 = 250 nickels; rolls struck',m.nickels===250&&6.25*40===250&&has(m,'250 nickels')&&m.struck.join()==='g,rolls',m);
  m=await meta('s02','s02-sim','middle');ok('slide 2 nickelChain middle: the roll ringed; 1,250.0 g ÷ 5.000 g = 250; 200.0 g ÷ 40 = 5.000 g',m.ringed==='rolls'&&m.direct===1250/5&&has(m,'Same as 1,250.0 g ÷ 5.000 g = 250')&&200/40===5,m);
  /* slides 6 to 9 and 18: convMap */
  m=await meta('s06','s06-sim','map');ok('slide 6 convMap map: ÷ molar mass, × 6.022 × 10²³ forward; × molar mass, ÷ 6.022 × 10²³ backward; moles the middle stop',m.bridges.fwd.join('|')==='÷ molar mass|× 6.022 × 10²³'&&m.bridges.bwd.join('|')==='× molar mass|÷ 6.022 × 10²³'&&J(m).includes('Moles are the middle stop: one factor on each side.'),m);
  ok('every printed molar mass agrees with its formula to the printed decimals: H₂O 18.02, CO₂ 44.01, CH₄ 16.04, NH₃ 17.03, NaCl 58.44, sucrose 342.30 (checked here too)',Object.values(m.mm).every(x=>x.ok)&&
    [[2*AM.H+AM.O,18.02],[AM.C+2*AM.O,44.01],[AM.C+4*AM.H,16.04],[AM.N+3*AM.H,17.03],[AM.Na+AM.Cl,58.44],[12*AM.C+22*AM.H+11*AM.O,342.30],[6*AM.C+12*AM.H+6*AM.O,180.16]].every(([a,b])=>Math.abs(a-b)<=.005+1e-9),m.mm);
  m=await meta('s06','s06-sim','C/given');ok('slide 6 C/given: 0.200 g, ÷ 12.011 g/mol, treated as pure carbon, no result',m.given==='0.200 g'&&m.bridges.fwd[0]==='÷ 12.011 g/mol'&&J(m).includes('treated as pure carbon')&&m.result===null&&none(m,['0.01665','1.00 × 10²²']),m);
  m=await meta('s06','s06-sim','C/f1');ok('slide 6 C/f1: × 1 mol / 12.011 g; g struck twice; mol circled',m.factors[0].num==='1 mol'&&m.factors[0].den==='12.011 g'&&m.canceled.join()==='g,g'&&m.remains.join()==='mol',m);
  m=await meta('s06','s06-sim','C/mol');ok('slide 6 C/mol: 0.200 ÷ 12.011 = 0.01665 mol',m.middle==='0.01665 mol'&&sig(.2/12.011,4)==='0.01665',m.middle);
  m=await meta('s06','s06-sim','C/f2');ok('slide 6 C/f2: × 6.022 × 10²³ C atoms / 1 mol; mol struck twice; C atoms circled',m.factors[1].num==='6.022 × 10²³ C atoms'&&m.canceled.join()==='g,g,mol,mol'&&m.remains.includes('C atoms'),m);
  m=await meta('s06','s06-sim','C/result');ok('slide 6 C/result: 0.01665 mol × 6.022 × 10²³ = 1.00 × 10²² C atoms; a huge count, a small number of moles',m.result==='1.00 × 10²² C atoms'&&sci(.2/12.011*NA,3)==='1.00 × 10²²'&&J(m).includes('A visible stone: a huge count, a small number of moles.'),m);
  m=await meta('s06','s06-sim','NH3/given');ok('slide 6 check stage NH3/given: 25.0 g of ammonia, 17.03 g/mol on the bridge, no setup and no answer',m.given==='25.0 g'&&m.bridges.fwd[0]==='÷ 17.03 g/mol'&&m.factors.length===0&&m.result===null&&none(m,['8.84','1.468','2.56','2.44']),m);
  m=await meta('s06','s06-sim','NH3/result');ok('slide 6 answer NH3/result: 25.0 ÷ 17.03 = 1.468 mol; × 6.022 × 10²³ = 8.84 × 10²³ NH₃ molecules (wrong: 2.56 × 10²⁶, 2.44 × 10⁻²⁴)',m.middle==='1.468 mol'&&m.result==='8.84 × 10²³ NH₃ molecules'&&sig(25/17.03,4)==='1.468'&&sci(25/17.03*NA,3)==='8.84 × 10²³'&&sci(25*17.03*NA,3)==='2.56 × 10²⁶'&&sci(25/17.03/NA,3)==='2.44 × 10⁻²⁴',m);
  m=await meta('s07','s07-sim','C/wrongM');ok('slide 7 C/wrongM: the setup struck as a whole, the two g circled in red, 1.45 × 10²⁴, about 144 times too many',m.whole&&m.notCanceled.join()==='g,g'&&m.wrong.shown==='1.45 × 10²⁴'&&sci(.2*12.011*NA,3)==='1.45 × 10²⁴'&&Math.round(m.wrong.ratio)===144&&has(m,'about 144 times too many'),m);
  m=await meta('s07','s07-sim','C/wrongNA');ok('slide 7 C/wrongNA: struck as a whole, g and mol circled, 1.20 × 10²³ is the count in 0.200 mol, not 0.200 g',m.whole&&m.notCanceled.join()==='g,mol'&&sci(.2*NA,3)==='1.20 × 10²³'&&J(m).includes('1.20 × 10²³ is the count in 0.200 mol, not 0.200 g'),m);
  m=await meta('s07','s07-sim','C/combined');ok('slide 7 C/combined: 6.022 × 10²³ ÷ 12.011 = 5.014 × 10²² atoms per gram; × 0.200 g = 1.00 × 10²²; the moles station ringed, still through the mole',m.combined.shown==='5.014 × 10²²'&&sci(NA/12.011,4)==='5.014 × 10²²'&&m.result==='1.00 × 10²²'&&m.ringedStation==='moles'&&has(m,'still through the mole'),m);
  m=await meta('s07','s07-sim','suc/given');ok('slide 7 check stage suc/given: 5.00 g of sucrose, 342.30 g/mol, no setup, no answer',m.given==='5.00 g'&&m.bridges.fwd[0]==='÷ 342.30 g/mol'&&m.factors.length===0&&m.result===null&&none(m,['8.80']),m);
  m=await meta('s07','s07-sim','suc/result');ok('slide 7 answer suc/result: grams cancel, then moles: 8.80 × 10²¹ sucrose molecules',m.canceled.join()==='g,g,mol,mol'&&m.result==='8.80 × 10²¹ sucrose molecules'&&sci(5/342.3*NA,3)==='8.80 × 10²¹',m);
  m=await meta('s08','s08-sim','H2Ob/given');ok('slide 8 H2Ob/given: 2.41 × 10²⁴ molecules, backward, 18.02 g/mol',m.given==='2.41 × 10²⁴ molecules'&&m.route==='particles to grams'&&m.bridges.bwd[0]==='× 18.02 g/mol',m);
  m=await meta('s08','s08-sim','H2Ob/mol');ok('slide 8 H2Ob/mol: 2.41 × 10²⁴ ÷ 6.022 × 10²³ = 4.002 mol',m.middle==='4.002 mol'&&sig(2.41e24/NA,4)==='4.002',m.middle);
  m=await meta('s08','s08-sim','H2Ob/result');ok('slide 8 H2Ob/result: 4.002 mol × 18.02 g/mol = 72.1 g of water; about 4 × 18 g = 72 g',m.result==='72.1 g of water'&&sig(2.41e24/NA*18.02,3)==='72.1'&&has(m,'About 4 moles, so about 4 × 18 g = 72 g.'),m);
  m=await meta('s08','s08-sim','Al/given');ok('slide 8 check stage Al/given: 3.01 × 10²³ Al atoms, 26.982 g/mol, no answer',m.given==='3.01 × 10²³ Al atoms'&&m.bridges.bwd[0]==='× 26.982 g/mol'&&m.result===null&&none(m,['13.5','0.500','54.0','8.12']),m);
  m=await meta('s08','s08-sim','Al/result');ok('slide 8 answer Al/result: 0.500 mol, 13.5 g of aluminum (wrong: 54.0 g = 26.982 ÷ 0.500, 8.12 × 10²⁴ g)',m.middle==='0.500 mol'&&m.result==='13.5 g of aluminum'&&sig(3.01e23/NA*26.982,3)==='13.5'&&sig(26.982/.5,3)==='54.0'&&sci(3.01e23*26.982,3)==='8.12 × 10²⁴',m);
  m=await meta('s09','s09-sim','one/ask');ok('slide 9 check stage one/ask: 18.02 g, 1 mol, 6.022 × 10²³ molecules of water and one molecule with "? g", no answer',has(m,'18.02 g')&&has(m,'1 mol')&&has(m,'6.022 × 10²³ molecules')&&has(m,'? g')&&none(m,['2.99','1.09']),m.texts);
  m=await meta('s09','s09-sim','one/H2O');ok('slide 9 one/H2O: 18.02 g ÷ 6.022 × 10²³ = 2.99 × 10⁻²³ g per molecule = 18.02 u (wrong: 1.09 × 10²⁵ g)',m.result==='2.99 × 10⁻²³ g per molecule'&&sci(18.02/NA,3)==='2.99 × 10⁻²³'&&sci(18.02*NA,3)==='1.09 × 10²⁵'&&has(m,'u'),m);
  m=await meta('s09','s09-sim','one/Cu');ok('slide 9 one/Cu: an average copper atom (63.546 u): 1.055 × 10⁻²² g',m.result==='1.055 × 10⁻²² g'&&sci(63.546/NA,4)==='1.055 × 10⁻²²'&&has(m,'An average copper atom (63.546 u)'),m);
  m=await meta('s18','s18-sim','CO2/mol');ok('slide 18 CO2/mol: 11.0 g ÷ 44.01 g/mol = 0.250 mol',m.given==='11.0 g'&&m.middle==='0.250 mol'&&sig(11/44.01,3)==='0.250',m);
  m=await meta('s18','s18-sim','CO2/molec');ok('slide 18 CO2/molec: 1.51 × 10²³ CO₂ molecules',has(m,'1.51 × 10²³')&&has(m,'CO₂ molecules')&&sci(11/44.01*NA,3)==='1.51 × 10²³',m.texts);
  m=await meta('s18','s18-sim','CO2/O');ok('slide 18 CO2/O: a fourth factor, × 2 O atoms / 1 molecule = 3.01 × 10²³ O atoms (molecules ≠ atoms)',m.fourth&&m.factors.some(f=>f.num==='2 O atoms'&&f.den==='1 molecule')&&m.result==='3.01 × 10²³ O atoms'&&sci(11/44.01*NA*2,3)==='3.01 × 10²³',m);
  m=await meta('s18','s18-sim','Alf/f1');ok('slide 18 Alf/f1: 10.0 g ÷ 26.982 g/mol = 0.3706 mol',m.middle==='0.3706 mol'&&sig(10/26.982,4)==='0.3706',m);
  m=await meta('s18','s18-sim','Alf/result');ok('slide 18 Alf/result: 2.23 × 10²³ Al atoms; fewer than 6.022 × 10²³',m.result==='2.23 × 10²³ Al atoms'&&sci(10/26.982*NA,3)==='2.23 × 10²³'&&J(m).includes('so fewer than 6.022 × 10²³.'),m);
  /* every result on the map names its particle or substance */
  {const R=[];for(const [sid,st] of [['s06','C/result'],['s06','NH3/result'],['s07','suc/result'],['s08','H2Ob/result'],['s08','Al/result'],['s09','one/H2O'],['s09','one/Cu'],['s18','CO2/O'],['s18','Alf/result']]){m=await meta(sid,sid+'-sim',st);R.push(m.result)}
    ok('every map result names its particle or substance (atoms, molecules, g of water, g of aluminum, g per molecule)',R.every(r=>/(atoms|molecules|of water|of aluminum|per molecule| g)$/.test(r||'')),R)}
  /* slide 10: diamondStone */
  const off=y=>{const m=((y%(Math.PI/2))+Math.PI/2)%(Math.PI/2);return Math.min(m,Math.PI/2-m)};
  m=await meta('s10','s10-sim','scale');ok('slide 10 diamondStone scale: one scale of 18 px per mm or more; the stone 6.5 mm, the nickel 21.21 mm and 1.95 mm, the 20 mm ruler, proportional within 2%; drawn to the same scale',m.pxPerMm>=18&&m.proportional&&has(m,'about 6.5 mm across')&&has(m,'nickel: 21.21 mm')&&has(m,'drawn to the same scale'),m);
  ok('slide 10 diamondStone scale: table 57%, crown 15%, pavilion 43%, a thin girdle',Math.abs(m.profile.table-.57)<1e-3&&Math.abs(m.profile.crown-.15)<1e-3&&Math.abs(m.profile.pav-.43)<1e-3&&m.profile.girdle==='thin',m.profile);
  m=await meta('s10','s10-sim','count');ok('slide 10 diamondStone count (and the check stage): 0.200 g → 0.01665 mol → 1.00 × 10²² C atoms, treated as pure carbon; no two-carat answer drawn',has(m,'0.200 g')&&has(m,'0.01665 mol')&&has(m,'1.00 × 10²² C atoms')&&has(m,'treated as pure carbon')&&none(m,['2 × 10²²','2.01','2.9 × 10²⁴']),m.texts);
  ok('slide 10 the two-carat check: 0.400 g gives 2.01 × 10²² ("about 2 × 10²²"); × 12.011 gives 2.9 × 10²⁴',sci(.4/12.011*NA,3)==='2.01 × 10²²'&&sci(.4*12.011*NA,2)==='2.9 × 10²⁴');
  m=await meta('s10','s10-sim','crystal');ok('slide 10 diamondStone crystal: 95 carbon atoms, 2 × 2 × 2 cells, 356.7 pm, C–C 154.5 pm, live; treated as pure carbon stays',m.crystal.atoms===95&&m.crystal.a===356.7&&Math.abs(m.crystal.cc-154.5)<.06&&m.live&&has(m,'treated as pure carbon')&&has(m,'carbon atoms in a crystal'),m);
  m=await meta('s10','s10-sim','four');ok('slide 10 diamondStone four: four bonds, four neighbors marked; not live',m.crystal.litBonds===4&&m.crystal.ringed===4&&!m.live&&has(m,'each atom bonds to'),m);
  ok('slide 10 diamondStone four (briefs 01a and 02): 5 atoms drawn, no ghost atoms, ball and stick (45.6 pm, 30 px or more), rings 3 px or less; no "C" under a nearer sphere, another atom\'s bond, a ring or a chip (the lit atom\'s own bond may touch its own "C", as in the accepted step 01a)',m.close&&m.close.atoms===5&&m.close.ghosts===0&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring<=3&&m.close.bySphere===0&&m.close.byBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.coveredAtoms.every(c=>c.atom==='the lit atom'&&c.ownBond<=.05&&c.sphere+c.bond+c.ring+c.line===0),m.close);
  m=await meta('s10','s10-sim','cell');ok('slide 10 diamondStone cell: edge 356.7 pm, 8 atoms per cell (8 × 1/8 + 6 × 1/2 + 4); no X-ray claim',m.crystal.perCell===8&&m.crystal.cornerFaceInside===8&&has(m,'edge 356.7 pm')&&has(m,'8 atoms per cell')&&!/X-ray/.test(J(m)),m);
  ok('slide 10 diamondStone cell (brief 02): the 18 atoms that touch the cell, its 16 bonds and 12 edges, no ghost atoms, ball and stick (45.6 pm, 30 px or more), no rings; a three-quarter view (0.4 rad or more off a cube axis, 0.3 rad or more from above; each of the three faces in sight 100 px or more)',m.close&&m.close.atoms===18&&m.close.ghosts===0&&m.close.bonds===16&&m.close.edges===12&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring===0&&off(m.close.view.yaw)>=.4&&m.close.view.pitch>=.3&&m.close.faces.wide>=100&&m.close.faces.narrow>=100&&m.close.faces.top>=100,m.close);
  ok('slide 10 diamondStone cell (brief 02): the "C" of each of the 9 atoms nearer the viewer wholly visible; no "C" under a bond (its own included), a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer sphere, each keeping a quarter of its ink or more',m.close&&m.close.front.atoms===9&&m.close.front.hidden===0&&m.close.byBond===0&&m.close.byOwnBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.covered===m.close.bySphere&&m.close.coveredAtoms.every(c=>c.half==='back'&&c.sphere>0&&c.sphere<=.75&&c.bond+c.ownBond+c.ring+c.line===0),m.close);
  m=await meta('s10','s10-sim','across');ok('slide 10 diamondStone across: 6.5 mm ÷ 356.7 pm = 1.82 × 10⁷, about 18 million cells across',m.cellsAcross.sci==='1.82 × 10⁷'&&near(6.5e-3/356.7e-12,1.82e7,.002)&&has(m,'about 18 million'),m);
  ok('slide 10 diamondStone across (brief 02): the same cell: the 18 atoms that touch the cell, its 16 bonds and 12 edges, no ghost atoms, ball and stick (45.6 pm, 30 px or more), no rings; a three-quarter view (0.4 rad or more off a cube axis, 0.3 rad or more from above; each of the three faces in sight 100 px or more)',m.close&&m.close.atoms===18&&m.close.ghosts===0&&m.close.bonds===16&&m.close.edges===12&&m.close.radiusPm===45.6&&m.close.radiusPx>=30&&m.close.ring===0&&off(m.close.view.yaw)>=.4&&m.close.view.pitch>=.3&&m.close.faces.wide>=100&&m.close.faces.narrow>=100&&m.close.faces.top>=100,m.close);
  ok('slide 10 diamondStone across (brief 02): the "C" of each of the 9 atoms nearer the viewer wholly visible; no "C" under a bond (its own included), a ring, the edge bar or a chip; only back atoms have a "C" partly under a nearer sphere, each keeping a quarter of its ink or more',m.close&&m.close.front.atoms===9&&m.close.front.hidden===0&&m.close.byBond===0&&m.close.byOwnBond===0&&m.close.byRing===0&&m.close.byLine===0&&m.close.chipGap>0&&m.close.covered===m.close.bySphere&&m.close.coveredAtoms.every(c=>c.half==='back'&&c.sphere>0&&c.sphere<=.75&&c.bond+c.ownBond+c.ring+c.line===0),m.close);
  /* slides 11 and 14: calcKeys, the screens against the independent evaluator */
  const SEQ={type:['6.022','EE','23','='],neg:['2.99','EE','(−)','23','='],diamond:['0.200','÷','12.011','×','6.022','EE','23','='],ask10:['6.022','×','10','EE','23','='],tenEE:['6.022','×','10','EE','23','='],paren:['1.505','EE','24','÷','6.022','×','10','^','23','=']};
  const WANT={type:'6.022E23',neg:'2.99E-23',diamond:'1.002747481E22',ask10:'6.022E24',tenEE:'6.022E24',paren:'2.499169711E46'};
  for(const [sid,st] of [['s11','type'],['s11','neg'],['s11','diamond'],['s14','type'],['s14','ask10'],['s14','tenEE'],['s14','paren']]){m=await meta(sid,sid+'-sim',st);const mine=disp(calc(SEQ[st]));
    ok(`slide ${+sid.slice(1)} calcKeys ${st}: ${SEQ[st].join(' ')} shows ${m.screen}, the independent evaluator ${mine}`,m.screen===mine&&mine===WANT[st]&&has(m,WANT[st]),{deck:m.screen,check:mine})}
  m=await meta('s14','s14-sim','fix');ok('slide 14 calcKeys fix: both right sequences show 2.499169711 (independent evaluator); 2.499 mol of molecules',m.fix.every(f=>disp(calc(f.keys))==='2.499169711'&&f.screen==='2.499169711')&&has(m,'2.499 mol of molecules')&&sig(1.505e24/NA,4)==='2.499',m.fix);
  m=await meta('s11','s11-sim','read');ok('slide 11 check stage read: the screen alone, 1.505E24',m.screen==='1.505E24'&&m.texts.join()==='1.505E24',m.texts);
  m=await meta('s14','s14-sim','ask10');ok('slide 14 check stage ask10: 6.022E24 and "ten times too large", no reason',has(m,'ten times too large')&&!has(m,'EE already means'),m.texts);
  m=await meta('s11','s11-sim','small');ok('slide 11 calcKeys small: 2.99 × 10⁻²³ g with 22 zeros after the decimal point, no ellipsis',m.zeros.count===22&&has(m,'22 zeros after the decimal point')&&m.texts.some(t=>t.replace(/[ g]/g,'')==='0.'+'0'.repeat(22)+'299'),m.texts);
  ok('checkpoint 2 and the warm-up: the independent evaluator gives 2.992361342E23 for 18.02 ÷ 6.022 × 10 ^ 23 =, 2.99E-23 for 2.99 EE (−) 23, and 2.992361342E-23 (written 2.99 × 10⁻²³ g) for 18.02 ÷ 6.022 EE 23 =',disp(calc(['18.02','÷','6.022','×','10','^','23','=']))==='2.992361342E23'&&disp(calc(['2.99','EE','(−)','23','=']))==='2.99E-23'&&disp(calc(['18.02','÷','6.022','EE','23','=']))==='2.992361342E-23'&&sci(18.02/NA,3)==='2.99 × 10⁻²³');
  /* slides 15 and 17: sizeLine */
  const pin=(m,k)=>(m.pins||[]).find(p=>p.key===k);
  m=await meta('s15','s15-sim','divided');ok('slide 15 sizeLine divided: 2.77 × 10⁻²⁶ C atoms struck, less than one atom; 1.00 × 10²² ringed',pin(m,'divided').shown==='2.77 × 10⁻²⁶ C atoms'&&sci(.2/12.011/NA,3)==='2.77 × 10⁻²⁶'&&pin(m,'divided').judged==='bad'&&pin(m,'right').judged==='ok'&&m.pins.length<=3,m.pins);
  m=await meta('s15','s15-sim','ask12');ok('slide 15 check stage ask12: 1.66 × 10⁻²⁴ atoms, the student\'s answer, not judged',pin(m,'ask12').shown==='1.66 × 10⁻²⁴ atoms'&&sci(12/12.011/NA,3)==='1.66 × 10⁻²⁴'&&pin(m,'ask12').judged==='none'&&!has(m,'less than one atom'),m.pins);
  m=await meta('s15','s15-sim','ask12/x');ok('slide 15 answer ask12/x: struck, less than one atom; 12.0 g gives 6.02 × 10²³ atoms',pin(m,'ask12').judged==='bad'&&pin(m,'ask12').label==='less than one atom'&&sci(12/12.011*NA,3)==='6.02 × 10²³',m.pins);
  m=await meta('s17','s17-sim','zones');ok('slide 17 sizeLine zones: particles 10²⁰ to 10²⁵, moles 10⁻³ to a few hundred, one small molecule 10⁻²³ to 10⁻²² g',m.zones.particles.join()==='20,25'&&m.zones.mass.join()==='-23,-22'&&m.zones.moles[0]===-3&&has(m,'about 10²⁰ to 10²⁵')&&has(m,'about 10⁻²³ to 10⁻²² g')&&has(m,'about 10⁻³ to a few hundred'),m);
  m=await meta('s17','s17-sim','clip/ask');ok('slide 17 check stage clip/ask: the paper clip, about 1 g of iron (55.845 g/mol), no pins',m.sample==='clip'&&m.pins.length===0&&J(m).includes('about 1 g of iron (55.845 g/mol)'),m);
  m=await meta('s17','s17-sim','careful');ok('slide 17 sizeLine careful: 1.1 × 10²² atoms ringed (1/55.845 × 6.022 × 10²³ = 1.08 × 10²²); 3.0 × 10⁻²⁶ struck',pin(m,'careful').shown==='1.1 × 10²² atoms'&&sci(1/55.845*NA,3)==='1.08 × 10²²'&&pin(m,'clip').shown==='3.0 × 10⁻²⁶ atoms'&&sci(1/55.845/NA,2)==='3.0 × 10⁻²⁶'&&pin(m,'careful').judged==='ok'&&pin(m,'clip').judged==='bad',m.pins);
  m=await meta('s17','s17-sim','timesM');ok('slide 17 sizeLine timesM: 1.45 × 10²⁴ atoms, past one mole, fails check 2',pin(m,'timesM').shown==='1.45 × 10²⁴ atoms'&&m.facts.over&&pin(m,'timesM').label.startsWith('fails check 2'),m.pins);
  m=await meta('s17','s17-sim','moles46');ok('slide 17 sizeLine moles46: 2.499 × 10⁴⁶ mol beyond the moles band',pin(m,'moles46').shown==='2.499 × 10⁴⁶ mol'&&m.facts.beyond&&m.zones.lit==='m',m.pins);
  for(const [sid,st] of [['s15','line'],['s15','right'],['s15','divided'],['s15','ask12'],['s15','ask12/x'],['s17','zones'],['s17','clip/ask'],['s17','clip'],['s17','careful'],['s17','timesM'],['s17','moles46']]){m=await meta(sid,sid+'-sim',st);
    ok(`slide ${+sid.slice(1)} sizeLine ${st}: at most three pins, each at its power of ten`,m.pins.length<=3&&m.pins.every(p=>Math.abs(p.exp-Math.log10(p.value))<1e-3))}
  /* slide 16: atomCount */
  m=await meta('s16','s16-sim','H2O/molecules');ok('slide 16 atomCount H2O/molecules: 5.00 g ÷ 18.02 g/mol × 6.022 × 10²³ = 1.671 × 10²³ molecules',m.chain[0]==='= 1.671 × 10²³ molecules'&&sci(5/18.02*NA,4)==='1.671 × 10²³',m.chain);
  m=await meta('s16','s16-sim','H2O/H');ok('slide 16 atomCount H2O/H: × 2 = 3.342 × 10²³ H atoms',m.chain[1]==='= 3.342 × 10²³ H atoms'&&sci(5/18.02*NA*2,4)==='3.342 × 10²³'&&m.ringed==='H',m.chain);
  m=await meta('s16','s16-sim','H2O/all');ok('slide 16 atomCount H2O/all: × 3 = 5.013 × 10²³ atoms',m.chain[1]==='= 5.013 × 10²³ atoms'&&sci(5/18.02*NA*3,4)==='5.013 × 10²³',m.chain);
  m=await meta('s16','s16-sim','CH4/H');ok('slide 16 atomCount CH4/H: 3.754 × 10²³ molecules × 4 = 1.50 × 10²⁴ H atoms',m.chain.join('|')==='3.754 × 10²³ molecules|= 1.50 × 10²⁴ H atoms'&&sci(10/16.04*NA,4)==='3.754 × 10²³'&&sci(10/16.04*NA*4,3)==='1.50 × 10²⁴',m.chain);
  m=await meta('s16','s16-sim','NaCl/units');ok('slide 16 atomCount NaCl/units: ions (Na⁺ and Cl⁻), 1.03 × 10²² formula units, not molecules',m.ions&&!m.atomsDrawn&&m.chain[0]==='1.03 × 10²² formula units'&&sci(1/58.44*NA,3)==='1.03 × 10²²'&&m.chain.includes('not molecules: NaCl has none'),m);
  m=await meta('s16','s16-sim','NaCl/ions');ok('slide 16 atomCount NaCl/ions: × 2 = 2.06 × 10²² ions',m.ions&&m.chain[1]==='= 2.06 × 10²² ions'&&sci(1/58.44*NA*2,3)==='2.06 × 10²²',m);
  m=await meta('s16','s16-sim','glu/formula');ok('slide 16 check stage glu/formula: a formula card C₆H₁₂O₆, 0.100 mol, no count',m.drawing==='card'&&m.formula==='C₆H₁₂O₆'&&m.chain.length===0&&none(m,['3.61','0.600','6.02','1.45']),m);
  m=await meta('s16','s16-sim','glu/C');ok('slide 16 answer glu/C: 0.100 mol × 6 = 0.600 mol of C atoms = 3.61 × 10²³ C atoms (wrong: 6.02 × 10²², 1.45 × 10²⁴)',m.chain.join('|')==='0.600 mol of C atoms|3.61 × 10²³ C atoms'&&sci(.6*NA,3)==='3.61 × 10²³'&&sci(.1*NA,3)==='6.02 × 10²²'&&sci(.1*24*NA,3)==='1.45 × 10²⁴',m);
  {const R=[];for(const st of ['H2O/formula','H2O/molecules','H2O/H','H2O/all','CH4/H','NaCl/units','NaCl/ions','glu/formula','glu/C']){m=await meta('s16','s16-sim',st);R.push(st+':'+m.ions)}
    ok('slide 16: ions only on the NaCl stages',R.every(x=>x.startsWith('NaCl')?x.endsWith('true'):x.endsWith('false')),R)}
  /* the animation on screen with each check shows the check's subject, never its answer */
  const want={s06:['s06-sim','NH3/given'],s07:['s07-sim','suc/given'],s08:['s08-sim','Al/given'],s09:['s09-sim','one/ask'],s10:['s10-sim','count'],s11:['s11-sim','read'],s14:['s14-sim','ask10'],s15:['s15-sim','ask12'],s16:['s16-sim','glu/formula'],s17:['s17-sim','clip/ask']};
  const at=await page.evaluate(w=>Object.fromEntries(Object.entries(w).map(([sid,[sim]])=>{const s=Deck.slides.findIndex(S=>S.id===sid),f=Deck.slides[s].frames.findIndex(fr=>fr.show.includes(sid+'-check'));Deck.go(s,f);return [sid,Deck.sims[sim].get()]})),want);
  Object.entries(want).forEach(([sid,[sim,st]])=>ok(`slide ${+sid.slice(1)}: the check frame shows ${sim} at "${st}"`,at[sid]===st,at[sid]));
  const ansAt=await page.evaluate(()=>Object.fromEntries(['s06','s07','s08','s09','s14','s15','s16','s17'].map(sid=>{const s=Deck.slides.findIndex(S=>S.id===sid),f=Deck.slides[s].frames.findIndex(fr=>fr.show.includes(sid+'-ans'));Deck.go(s,f);return [sid,Deck.sims[sid+'-sim'].get()]})));
  ok('the answer frames show the answer stages: 6 NH3/result, 7 suc/result, 8 Al/result, 9 one/H2O, 14 tenEE, 15 ask12/x, 16 glu/C, 17 clip',JSON.stringify(ansAt)===JSON.stringify({s06:'NH3/result',s07:'suc/result',s08:'Al/result',s09:'one/H2O',s14:'tenEE',s15:'ask12/x',s16:'glu/C',s17:'clip'}),ansAt);
  /* text facts */
  const T=await page.evaluate(()=>{const t=id=>{const e=document.querySelector('[id="'+id+'"],[data-b="'+id+'"]');return e?e.textContent.replace(/\s+/g,' ').trim():null};return {
    warm:[1,2,3].map(i=>t('s13-a'+i)),you:[1,2,3].map(i=>t('s18-a'+i)),
    s12:[...document.querySelectorAll('#s12 .g3 .cell')].map(c=>c.textContent.replace(/\s+/g,' ').trim()),s12h:[...document.querySelectorAll('#s12 .g3 .colh p')].map(c=>c.textContent.trim()),s12keys:[...document.querySelectorAll('#s12 .g3 .cell.keys')].map(c=>c.textContent.replace(/\s+/g,' ').trim()),
    rate:[...document.querySelectorAll('#s24 .rev')].map(e=>e.textContent.trim()),
    pred:[1,2,3].map(i=>{const c=document.getElementById('s23-p'+i);return {right:c.querySelector('.opt.right span').textContent.replace(/\s+/g,' ').trim(),letter:c.querySelector('.opt.right b').textContent,reason:c.querySelector('.reason').textContent.replace(/\s+/g,' ').trim()}}),
    q4:[1,2,3].map(i=>[...document.querySelectorAll('#s04-q'+i+' .opt span')].map(s=>s.textContent.replace(/\s+/g,' ').trim())),
    es:[...document.querySelectorAll('#s05 .wcard')].map(w=>[w.querySelector('.t').firstChild.textContent.trim(),w.querySelector('.es').textContent.replace(/[()]/g,'').trim()]),
    legend:[...document.querySelectorAll('#s05-leg>span')].map(s=>s.textContent.replace(/\s+/g,' ').trim()),
    cap:t('s16-cap'),thread:[t('s02-l6'),t('s12-thread')],s10:[...document.querySelectorAll('#s10 .caprow')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),
    checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"],.checkrow')).map(s=>+s.id.slice(1)),
    periods:Deck.slides.map(S=>+S.period),n:Deck.slides.length,
    student:[...document.querySelectorAll('#stage .slide')].map(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(n=>n.remove());return c.textContent}).join(' '),
    missions:[...document.querySelectorAll('#s25 .mission b')].map(b=>b.textContent.trim())}});
  ok('slide 13 warm-up answers: 2.99 × 10⁻²³ (less than 1); 0.2775 mol → 1.67 × 10²³ molecules; 1.661 mol → 73.1 g of CO₂',T.warm[0].startsWith('2.99 × 10−23: less than 1.')&&T.warm[1].includes('0.2775 mol')&&T.warm[1].includes('1.67 × 1023 molecules')&&T.warm[2].includes('1.661 mol × 44.01 g/mol')&&T.warm[2].includes('73.1 g of CO2')&&
    sig(5/18.02,4)==='0.2775'&&sci(5/18.02*NA,3)==='1.67 × 10²³'&&sig(1e24/NA,4)==='1.661'&&sig(1e24/NA*44.01,3)==='73.1',T.warm);
  ok('slide 18 you-do answers: 1.76 × 10²¹ sucrose molecules; 3.93 g of gold; 1.88 × 10²⁴ atoms (3.754 × 10²³ × 5)',T.you[0].startsWith('1.76 × 1021 sucrose molecules.')&&T.you[1].startsWith('3.93 g of gold.')&&T.you[2].startsWith('1.88 × 1024 atoms: 3.754 × 1023 molecules × 5')&&
    sci(1/342.3*NA,3)==='1.76 × 10²¹'&&sig(1.2e22/NA*196.97,3)==='3.93'&&sci(10/16.04*NA*5,3)==='1.88 × 10²⁴',T.you);
  ok('slide 12 table: three columns; do this, example and keys; the keys row in monospace evaluates to 1.00 × 10²², 72.1 g and 2.99 × 10⁻²³ g',T.s12h.join('|')==='Grams → particles|Particles → grams|One particle'&&T.s12.length===9&&T.s12keys.length===3&&
    sci(calc(T.s12keys[0].split(' ')),3)==='1.00 × 10²²'&&sig(calc(T.s12keys[1].split(' ')),3)==='72.1'&&sci(calc(T.s12keys[2].split(' ')),3)==='2.99 × 10⁻²³'&&T.s12[3].includes('1.00 × 1022 C atoms')&&T.s12[4].includes('72.1 g of water'),{keys:T.s12keys,cells:T.s12});
  ok('slide 24 review lines: slides 6 to 10 and 18; 11, 14 and 15; 16 to 18',T.rate.join('|')==='Review: slides 6 to 10 and 18|Review: slides 11, 14 and 15|Review: slides 16 to 18',T.rate);
  ok('slide 23 the three predictions return (B each): about 10²², 6.022 EE 23, twice as many, with their reasons',T.pred.map(p=>p.letter+' '+p.right).join('|')==='B about 1022|B 6.022 EE 23|B twice as many'&&T.pred[0].reason.includes('= 1.00 × 1022 atoms')&&T.pred[1].reason.includes('Never type × 10 before EE')&&T.pred[2].reason.includes('two H atoms'),T.pred);
  ok('slide 23 answers are the slide 4 options B',T.q4[0][1]==='about 1022'&&T.q4[1][1]==='6.022 EE 23'&&T.q4[2][1]==='twice as many',T.q4);
  const COG=[['dimensional analysis','análisis dimensional'],['conversion factor','factor de conversión'],['molar mass','masa molar'],['Avogadro\'s number','número de Avogadro'],['scientific notation','notación científica'],['coefficient','coeficiente'],['exponent','exponente'],['subscript','subíndice']];
  ok('slide 5 the eight Spanish cognates of the lesson sheet',JSON.stringify(T.es)===JSON.stringify(COG),T.es);
  let gl={};try{const r=fs.readFileSync(path.join(__dirname,'../../../../../unit5/reading-5-3.html'),'utf8');for(const m2 of r.matchAll(/"([^"]+)":\{d:"[^"]*",es:"([^"]+)"\}/g))gl[m2[1]]=m2[2]}catch(e){}
  ok('slide 5 the cognates match the reading\'s glossary (unit5/reading-5-3.html)',COG.every(([t,e])=>gl[t]===e),COG.map(([t])=>t+': '+gl[t]));
  ok('slide 5 the Unit 5 legend: grams, moles, particles, cation, anion, atom',T.legend.join('|')==='ggrams (mass)|molmoles (amount)|#particles (number)|+cation|−anion|Oatom (CPK color = element)',T.legend);
  ok('slide 16: "Atom colors show the element, not the charge." outside the canvas',T.cap==='Atom colors show the element, not the charge.',T.cap);
  ok('the thread: "A mole works like a roll" (slide 2) and "Weigh it. Stop at moles. Then count." (slide 12)',/Moles are the middle stop\.$/.test(T.thread[0])&&T.thread[1]==='Weigh it. Stop at moles. Then count.',T.thread);
  ok('slide 10: the cell named as the reading names it; 8 atoms shared; about 18 million cells; no X-ray claim',T.s10.some(x=>x==='The smallest repeating block, the cell, is a cube 356.7 pm on each edge.')&&T.s10.some(x=>x==='Corner and face atoms are shared: 8 atoms per cell.')&&T.s10.some(x=>x==='The stone is about 18 million cells across.')&&!/X-ray/.test(T.s10.join(' ')),T.s10);
  ok('slide 25: the four missions',T.missions.join('|')==='Grams to particles|Particles to grams|Atoms in compounds|Calculator trainer',T.missions);
  ok('no ellipsis character in any student-facing text',!/…/.test(T.student));
  ok('ten checks on slides 6, 7, 8, 9, 10, 11, 14, 15, 16, 17',T.checks.join()==='6,7,8,9,10,11,14,15,16,17',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===5&&d.lesson===3);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck`,T.checks.length===reg.checks&&T.n===reg.periods[1][1]&&T.periods.every((p,i)=>p===(i+1<=reg.periods[0][1]?1:2)),{checks:T.checks.length,periods:T.periods.join('')});
  /* the Unit 5 color code in both themes: grams --warm, moles --accent, particles --e; the dark --e is the lesson's violet (css-53) */
  const TK=await page.evaluate(()=>{const R=document.documentElement,was=R.getAttribute('data-theme'),v=()=>['warm','accent','e','stone','zone-n','zone-m','zone-g'].map(n=>getComputedStyle(R).getPropertyValue('--'+n).trim().toLowerCase());
    R.setAttribute('data-theme','light');const light=v();R.setAttribute('data-theme','dark');const dark=v();R.setAttribute('data-theme',was||'light');return {light,dark}});
  ok('Unit 5 colors: grams, moles and particles differ in both themes; particles #7a2fc0 (light) and #cc99ff (dark, css-53); the lesson tokens set in both themes and none is a quantity color',
    new Set(TK.light.slice(0,3)).size===3&&new Set(TK.dark.slice(0,3)).size===3&&TK.light[2]==='#7a2fc0'&&TK.dark[2]==='#cc99ff'&&TK.light.slice(3).every(c=>c&&!TK.light.slice(0,3).includes(c))&&TK.dark.slice(3).every(c=>c&&!TK.dark.slice(0,3).includes(c)),TK);
  ok('no console errors',!errors.length,errors);
  L.save('chem53-deck.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem53 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
