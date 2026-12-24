// Lesson 2.1: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-21, from the rules and from the reading itself (unit2/reading-2-1.html): the sealed box's four shapes, its hit scan and its
// 0.035 fit rule read from the reading's U2.blackBox and run here on the five probes of plan section 4; the mass table's samples read
// from U2.massTable, each % hydrogen and grams of oxygen per gram of hydrogen worked here and printed as the reading prints them; the
// worked examples' masses read from the reading's Watch, Finish it and On your own, each quotient and whole-number ratio worked here;
// the item bank (id, obj, sec, stem, options, right flags, feedback) and the glossary (meaning, Spanish) read from window.ITEMS and
// window.GLOSS; the models' parts from U2.TARGETS with their option words (OPT); the gold-foil constant (C = √(1/20,000)) checked in the
// reading's source and the shares past 90° (u < C²) and past 10° (u < C²/tan²5°) worked here, the bins by largest remainder (sims-21
// rounds cumulatively: two methods, one answer); hydrogen's E = −13.6/n² and λ = 1239.84/ΔE checked in the reading and worked here; the
// 1s distribution of the reading's sampler (r = −½·ln(u₁u₂u₃), a gamma density ∝ r²e^(−2r)): its most likely radius (a₀) and the share
// inside a₀ (1 − 5e^(−2) = 32.3%) worked here in closed form. Step 02 (R1): goldAtoms, the gold atoms of atoms/real against Rutherford's
// model (the count, the distances, the clear space to the alpha paths and heads, the discs, the turns), worked here from the meta's geometry.
// Step 02a: ruthConvention, every drawing of Rutherford's model (slides 14, 19, 20 and slide 13's gold atoms) with 2 electrons, 16 px or
// more clear of the nucleus disc and no more than 1 px across the dashed circle, worked here from the centers and radii.
const fs=require('fs'),path=require('path');
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit2/reading-2-1.html'),'utf8');
const need=(re,what)=>{const m=re.exec(READ);if(!m)throw new Error('reading: '+what);return m};
const val=src=>new Function('return ('+src+');')();

/* ---------- the reading's data ---------- */
/* the sealed box (U2.blackBox): the shapes, the inside test, the scan step 0.002 and the fit tolerance 0.035 */
const SH=val(need(/U2\.blackBox=function\(root\)\{\s*const SH=(\[[^\n]*\]);/,'blackBox SH')[1]);
need(/const hit=\(s,side,p\)=>\{for\(let t=0;t<=1;t\+=\.002\)/,'the hit scan 0.002');
need(/Math\.abs\(g-pr\.t\)>\.035/,'the fit tolerance 0.035');
const SCAN=.002,TOL=.035;
/* the mass table (U2.massTable) */
const MT=val(need(/U2\.massTable=function\(root\)\{[^\n]*\n\s*const R=(\[[^\n]*\]);/,'massTable R')[1]);
/* the worked examples: grams of oxygen per 1.00 g of the element (Watch, Finish it, On your own) */
const WE=[['C','Carbon forms two oxides'],['N','Nitrogen forms N<sub>2</sub>O and NO'],['S','Sulfur forms SO<sub>2</sub> and SO<sub>3</sub>']].map(([el,lead])=>{
  const i=READ.indexOf(lead);if(i<0)throw new Error('reading: worked example '+el);const p=READ.slice(i,READ.indexOf('</p>',i));
  const b=[...p.matchAll(/<b>([\d.]+) g<\/b>/g)].map(m=>m[1]);if(b.length!==2||!/1\.00 g of/.test(p))throw new Error('reading: worked example masses '+el);return {el,fix:'1.00',ox:b}});
/* the item bank and the glossary */
const evalWin=re=>{const w={};[...READ.matchAll(re)].forEach(m=>new Function('window',m[0])(w));return w};
const ITEMS=evalWin(/window\.ITEMS=\(window\.ITEMS\|\|\[\]\)\.concat\(\[[\s\S]*?\n\]\);/g).ITEMS;
const GLOSS=evalWin(/window\.GLOSS=Object\.assign\(window\.GLOSS\|\|\{\},\{[\s\S]*?\n\}\);/g).GLOSS;
if(!ITEMS||ITEMS.length!==21||!GLOSS)throw new Error('reading: ITEMS or GLOSS');
const item=id=>{const it=ITEMS.find(i=>i.id===id);if(!it)throw new Error('bank: '+id);return it};
const rightOf=id=>item(id).opts.find(o=>o[1]===1);
/* the models (U2.TARGETS) and their option words (OPT) */
const TARGETS=val(need(/\nconst TARGETS=(\{[\s\S]*?\}\}\});/,'TARGETS')[1]);
const OPT=val(need(/\nconst OPT=(\{[^\n]*\});/,'OPT')[1]);
const PARTS=Object.fromEntries(Object.entries(TARGETS).map(([k,t])=>[k,{pos:t.pos,e:t.e,m:t.m}]));
/* gold foil and hydrogen, as the reading computes them */
need(/const C=Math\.sqrt\(1\/20000\);/,'the gold-foil constant');need(/return 2\*Math\.atan\(C\/Math\.max\(b,1e-9\)\)/,'the deflection model');
need(/const En=n=>-13\.6\/\(n\*n\);/,'E = −13.6/n²');need(/lam=1239\.84\/dE/,'λ = 1239.84/ΔE');
need(/const r=-\.5\*Math\.log\(Math\.random\(\)\*Math\.random\(\)\*Math\.random\(\)/,'the 1s sampler');

/* ---------- worked here ---------- */
/* the sealed box: hits, the fit rule, the fits after 3 and 5 probes, and every probe that rules each shape out */
const PROBES=[['L',.50],['T',.50],['L',.55],['L',.25],['T',.25]],HIDDEN='Circle';
const inside=(s,x,y)=>{if(s.circ){const [a,b,r]=s.circ;return (x-a)**2+(y-b)**2<r*r}let c=false;const p=s.pts;
  for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hit=(s,side,p)=>{for(let k=0;k<=500;k++){const t=k/500,x=side==='L'?t:p,y=side==='L'?p:t;if(inside(s,x,y))return t}return null};
const HITS=Object.fromEntries(SH.map(s=>[s.n,PROBES.map(([sd,p])=>hit(s,sd,p))]));
const fails=(n,j)=>{const a=HITS[n][j],b=HITS[HIDDEN][j];return (a===null)!==(b===null)||(a!==null&&Math.abs(a-b)>TOL+1e-9)};
const failing=(n,k)=>PROBES.slice(0,k).map((_,j)=>fails(n,j)?j+1:0).filter(Boolean);
const fitsAfter=k=>SH.filter(s=>!failing(s.n,k).length).map(s=>s.n);
/* the mass table: % hydrogen to one decimal, grams of oxygen per gram of hydrogen to two, as the reading prints them */
const pct1=(a,b)=>(a/b*100).toFixed(1),q2=(a,b)=>(a/b).toFixed(2);
const MASS=MT.map(r=>({s:r.s,m:r.m.toFixed(2),h:r.h.toFixed(2),pctH:pct1(r.h,r.m),oPerH:q2(r.m-r.h,r.h),peroxide:!!r.pe}));
const OXR=(()=>{const w=MASS.find(r=>r.s==='Water, Lake Travis'),p=MASS.find(r=>r.peroxide);return {water:w.oPerH,peroxide:p.oPerH,ratio:(+p.oPerH/+w.oPerH).toFixed(1)}})();
/* the quotients and their whole-number ratios (to 1%) */
const wholeRatio=q=>{for(let b=1;b<=4;b++)for(let a=1;a<=8;a++)if(Math.abs(a/b-q)<=.01*q)return a+' : '+b;return null};
const PAIRS=Object.fromEntries(WE.map(w=>{const q=+w.ox[1]/+w.ox[0];return [w.el,{fix:w.fix,ox:w.ox,q,shown:w.el==='S'?q.toFixed(2):q.toFixed(1),ratio:wholeRatio(q)}]}));
/* gold foil: the shares and the bins (largest remainder) */
const C=Math.sqrt(1/20000),RAD=Math.PI/180;
const SHARE90=C*C,SHARE10=C*C/Math.tan(5*RAD)**2;
const BINS=N=>{const e=[N*(1-SHARE10),N*(SHARE10-SHARE90),N*SHARE90],f=e.map(Math.floor);let left=N-f.reduce((a,b)=>a+b,0);
  e.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0){f[i]++;left--}});return {fired:N,straight:f[0],turned:f[1],back:f[2]}};
const THOMSON_MAX=1;
/* hydrogen: the levels, the drops to n = 2, their wavelengths and color words (the lesson sheet's) */
const En=n=>-13.6/(n*n);
const WORD={3:'red',4:'blue-green',5:'blue-violet',6:'violet'};
const DROPS=[3,4,5,6].map(n=>{const dE=En(n)-En(2),nm=1239.84/dE;return {n,dE,nm,lambda:Math.round(nm*10)/10,shown:String(Math.round(nm)),word:WORD[n]}});
/* the 1s cloud: the most likely radius (the peak of r²e^(−2r)) and the share inside a₀ */
const PEAK_R=1,INSIDE=1-5*Math.exp(-2),INSIDE_SE=Math.sqrt(INSIDE*(1-INSIDE)/1000);

/* ---------- the words of plan section 4 ---------- */
const BADGE='Simulation only.';
const NOSCALE='Not to scale. A real nucleus is far too small to see here.';
const GF_CAP="A simulation: the counts follow Rutherford's 1911 result, about 1 in 20,000.",GF_CAP2='Not to scale. The real center is far too small to see.';
const CLOUD_CAP='A model: each dot is one measurement.',ROW_CAP='An illustration of a microscope image.';
const HAIR='1,000,000 atoms in a row ≈ the width of one hair',BOHR_CHIP='Red carries the least energy, violet the most.';
const EVID=['whole-number mass ratios','cathode rays','gold-foil scattering',"hydrogen's line spectrum",'uncertainty principle'];
/* no canvas may hold an ellipsis, an energy in eV, E = hf, a proton or neutron count or isotope notation */
const NO_MARKS=/…|\beV\b|E\s*=\s*hf|proton|neutron|\b\d+\s*[A-Z][a-z]?-\d+\b|^\d+[A-Z]/;

/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t);
const hasRe=(m,re)=>(m.texts||[]).some(t=>re.test(t));
const lumH=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest distance of every recorded label and shape to the panel's inner edge (the panel is the first shape a paint records) */
const PANEL21=`window.__panel21=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
const ELNAME={C:'carbon',N:'nitrogen',S:'sulfur'};
const prop=(bars,tol)=>{const k=bars.map(b=>b.px/b.g);return Math.max(...k)/Math.min(...k)-1<=(tol||.005)};

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
/* each candidate's chip names every probe of the first k that rules it out */
const chipsAt=k=>SH.map(s=>{const f=failing(s.n,k);return s.n+': '+(f.length?'ruled out by probe'+(f.length>1?'s '+f.slice(0,-1).join(', ')+' and '+f[f.length-1]:' '+f[0]):'fits')});
const STAGES=[
  ['sealedBox','start',m=>[`sealedBox start: no probe drawn, no chip, the outline hidden (${m.probesDrawn})`,eq(m.probesDrawn,[])&&!m.chips.length&&!m.revealed,m]],
  ['sealedBox','p3',m=>[`sealedBox p3: probes 1 to 3 drawn, no chip yet (the class predicts first)`,eq(m.probesDrawn,[1,2,3])&&!m.chips.length&&!m.revealed,m.chips]],
  ['sealedBox','fit3',m=>[`sealedBox fit3: the fits after 3 probes ${fitsAfter(3).join(', ')} (worked here), the triangle ruled out by probes ${failing('Triangle',3).join(' and ')}; chips ${m.chips.join('; ')}`,
    eq(m.fitsAfter3,fitsAfter(3))&&eq(m.chips,chipsAt(3))&&eq(failing('Triangle',3),[1,3])&&!m.revealed,{meta:m.chips,facts:chipsAt(3)}]],
  ['sealedBox','p5',m=>[`sealedBox p5: probes 1 to 5 drawn, no chip, the outline hidden`,eq(m.probesDrawn,[1,2,3,4,5])&&!m.chips.length&&!m.revealed,m.chips]],
  ['sealedBox','fit5',m=>[`sealedBox fit5: only ${fitsAfter(5).join(', ')} fits all five (worked here); the triangle fails probes ${failing('Triangle',5).join(', ')}, the square ${failing('Square',5).join(' and ')}, the diamond ${failing('Diamond',5).join(' and ')}; the outline shown`,
    eq(m.fitsAfter5,['Circle'])&&eq(fitsAfter(5),['Circle'])&&eq(failing('Square',5),[4,5])&&eq(failing('Diamond',5),[4,5])&&eq(m.chips,chipsAt(5))&&m.revealed,{meta:m.chips,facts:chipsAt(5),triangle5:failing('Triangle',5)}]],
  ['atomRow','bumps',m=>[`atomRow bumps: bumps ${m.bump} px (60 or more), the caption "${ROW_CAP}", no chip`,m.bump>=60&&m.caption===ROW_CAP&&!m.chip,m]],
  ['atomRow','hair',m=>[`atomRow hair: the chip "${HAIR}"`,m.chip===HAIR&&m.caption===ROW_CAP,m.chip]],
  ...['c/one','c/two','c/ratio','n/given','n/ratio','s/given'].map(st=>['daltonPair',st,m=>{const el=st[0].toUpperCase(),P=PAIRS[el],ratio=st.endsWith('ratio'),n=st==='c/one'?3:4;
    const ok=m.el===el&&m.formula===false&&m.bars.length===n&&prop(m.bars)&&m.bars.every(b=>b.what==='oxygen'?P.ox.map(Number).includes(b.g):b.what===ELNAME[el]&&b.g===+P.fix)&&(ratio?m.quotientShown===P.shown&&eq(m.ratio,P.ratio.split(' : ').map(Number)):m.quotientShown===null&&m.ratio===null)
      &&(st!=='c/one'||!(m.texts||[]).some(t=>/2\.66/.test(t)))&&(st!=='s/given'||!(m.texts||[]).some(t=>/1\.50|3 : 2|÷/.test(t)));
    return [`daltonPair ${st}: ${n} bars ∝ mass on one scale (${m.bars.map(b=>b.g+' g '+Math.round(b.px)+' px').join(', ')}), no formula${ratio?', the quotient '+P.shown+' and the ratio '+P.ratio+' (worked here: '+P.ox[1]+' ÷ '+P.ox[0]+')':', no quotient and no ratio'}${st==='c/one'?', no 2.66 g':''}${st==='s/given'?' (the check stands on it)':''}`,ok,m]}]),
  ...['co','dalton','thomson/sphere','thomson/full','row3','row5','row5/ev','court/1','court/2','court/3'].map(st=>['atomModels',st,m=>{
    const parts=m.models.every(x=>eq(x.parts,PARTS[x.kind])),center=['row3','row5','row5/ev','court/2','court/3'].includes(st),kinds=m.models.map(x=>x.kind);
    const want={co:[],dalton:['dalton'],'thomson/sphere':['thomson'],'thomson/full':['thomson'],row3:['dalton','thomson','rutherford'],row5:['dalton','thomson','rutherford','bohr','quantum'],'row5/ev':['dalton','thomson','rutherford','bohr','quantum'],
      'court/1':['dalton','thomson'],'court/2':['thomson','rutherford'],'court/3':['rutherford','bohr']}[st];
    let extra=true,why='';
    if(st==='co'){extra=eq(m.molecules,[{formula:'CO',atoms:['C','O'],chip:'1 C : 1 O'},{formula:'CO₂',atoms:['O','C','O'],chip:'1 C : 2 O'}])&&m.cpk.C==='#50565c'&&m.cpk.O==='#e3332a';why=', CO 1 C : 1 O and CO₂ 1 C : 2 O in CPK';}
    if(st==='dalton')why=", the label \"Dalton's atom: a solid ball with no parts.\"";
    if(st==='row5/ev'){extra=eq(m.evidence,EVID);why=', the evidence chips '+EVID.join('; ')}
    if(st==='row3'||st==='row5'){extra=eq(m.evidence,[]);why=', no evidence chip'}
    if(st.startsWith('thomson'))extra=m.electrons===(st==='thomson/full'?3:0)&&m.labels[0]==='positive charge, spread out';
    return [`atomModels ${st}: models ${kinds.join(', ')||'none (the molecules)'} with the parts of U2.TARGETS${why}; caption ${center?'"'+NOSCALE+'"':'none'}`,
      eq(kinds,want)&&parts&&(center?m.caption===NOSCALE:m.caption===(st==='dalton'?"Dalton's atom: a solid ball with no parts.":null))&&extra,m]}]),
  ...['off','on','plates','balance','swap'].map(st=>['cathodeTube',st,m=>{const want={off:[false,false,false,'straight'],on:[true,false,false,'straight'],plates:[true,true,false,'toward the top plate (+)'],
      balance:[true,true,true,'straight'],swap:[true,true,false,'toward the top plate (+)']}[st];
    const same=m.perMetal.every(x=>x.bend===m.perMetal[0].bend)&&m.perGas.every(x=>x.bend===m.perMetal[0].bend);
    const ok=m.beam===want[0]&&m.plates===want[1]&&m.magnet===want[2]&&m.direction===want[3]&&m.badge===BADGE&&m.ratioShown===false&&same&&(st!=='balance'||m.net===0)
      &&!hasRe(m,/negative|electron|charge/i);
    return [`cathodeTube ${st}: beam ${want[0]?'on':'off'}, plates ${want[1]?'on':'off'}, magnet ${want[2]?'on':'off'}, the beam ${m.direction} (${m.bendPx} px at the screen)${st==='swap'?', the same bend for all '+m.perMetal.length+' metals and '+m.perGas.length+' gases':''}${st==='balance'?', the net bend 0':''}; no ratio, no charge word; the badge`,ok,m]}]),
  ...['lab','thomson','real100','real20k'].map(st=>['goldFoil',st,m=>{const want=st==='lab'?{fired:0,straight:0,turned:0,back:0}:st==='thomson'?{fired:20000,straight:20000,turned:0,back:0}:BINS(st==='real100'?100:20000);
    const cap=st==='real100'||st==='real20k',title=st==='lab'?null:st==='thomson'?"Thomson's prediction":'The real experiment';
    const ok=eq(m.counts,want)&&m.counts.straight+m.counts.turned+m.counts.back===m.counts.fired&&m.title===title&&m.caption===(cap?GF_CAP:null)&&m.badge===BADGE&&m.thomsonMax===THOMSON_MAX
      &&(st!=='real20k'||m.backAngle>90)&&(st!=='lab'||m.drawn===0);
    return [`goldFoil ${st}: counters ${want.fired} / ${want.straight} / ${want.turned} / ${want.back} (worked here by largest remainder from the shares ${SHARE90} past 90° and ${SHARE10.toFixed(6)} past 10°)${st==='thomson'?', every path within '+THOMSON_MAX+'°':''}${st==='real20k'?', the bounce-back flash at '+m.backAngle+'°':''}; ${m.drawn} paths drawn; the badge${cap?' and the simulation caption':', no caption'}`,ok,m]}]),
  ['goldFoil','atoms/thomson',m=>[`goldFoil atoms/thomson: Thomson atoms, ${m.heads} alpha heads, every path within ${THOMSON_MAX}° (${m.paths.join(', ')}°), no caption`,m.atoms==='thomson'&&m.caption===null&&m.paths.every(a=>a<=THOMSON_MAX)&&m.heads>=4,m]],
  ['goldFoil','atoms/real',m=>[`goldFoil atoms/real: a tiny center per atom, most paths straight, a near hit turned back (${m.nearHit}°), a near miss turned (${m.nearMiss}°); the caption "${GF_CAP2}"`,
    m.atoms==='rutherford'&&m.caption===GF_CAP2&&m.nearHit>90&&m.nearMiss>=10&&m.nearMiss<90&&m.paths.filter(a=>a===0).length>=2&&!hasRe(m,/nucleus/i),m]],
  ...['lamp','lines'].map(st=>['bohrLadder',st,m=>[`bohrLadder ${st}: the lamp${st==='lines'?', the four lines '+DROPS.map(d=>d.shown+' nm, '+d.word).join('; '):''}; the badge`,
    m.view==='lamp'&&m.badge===BADGE&&(st==='lamp'?!m.lines.length:eq(m.lines.map(l=>[l.nm,l.word]),DROPS.map(d=>[d.shown,d.word]))),m]]),
  ...['ladder','drop32','drop62','all'].map(st=>['bohrLadder',st,m=>{const lv=m.levels.map(l=>[l.n,Math.round(l.E*1e9)/1e9]),wl=[1,2,3,4,5,6].map(n=>[n,Math.round(En(n)*1e9)/1e9]);
    const y=Object.fromEntries(m.levels.map(l=>[l.n,l.y])),k=[3,4,5,6].map(n=>(y[2]-y[n])/(En(n)-En(2))),scale=Math.max(...k)/Math.min(...k)-1<.01;
    const want={ladder:[3,null,[],null],drop32:[2,3,['656'],BOHR_CHIP],drop62:[2,6,['410'],BOHR_CHIP],all:[2,null,['656','486','434','410'],null]}[st];
    const ok=eq(lv,wl)&&scale&&m.electronAt===want[0]&&(m.photon?m.photon.from:null)===want[1]&&eq(m.bright,want[2])&&m.chip===want[3]&&(st!=='all'||eq(m.arrows.map(a=>[a.from,a.nm]),DROPS.map(d=>[d.n,d.shown])))
      &&(st!=='drop32'||!m.arrows.length)&&!hasRe(m,/eV/);
    return [`bohrLadder ${st}: the levels E = −13.6/n² to scale above the break (px per unit ${k.map(v=>v.toFixed(2)).join(', ')}), the electron on n = ${want[0]}${want[1]?', the photon from n = '+want[1]+' ('+m.photon.nm+' nm)':''}${want[2].length?', bright '+want[2].join(', ')+' nm':''}${want[3]?', the chip':''}; no eV`,ok,m]}]),
  ...['start','pin'].map(st=>['uncertainty',st,m=>[`uncertainty ${st}: Δx ${m.dx.toFixed(3)} × Δp ${m.dp.toFixed(3)} = ${m.product.toFixed(3)}, the same on both stages; relative units${st==='pin'?', "narrow here, wide there"':''}`,
    Math.abs(m.product-1)<1e-9&&Math.abs(m.products.start-m.products.pin)<1e-9&&(st==='pin'?m.label==='narrow here, wide there'&&m.dx<1&&m.dp>1:m.label===null),m]]),
  ...['start','one','hundred','thousand','orbit'].map(st=>['cloud',st,m=>{const n={start:0,one:1,hundred:100,thousand:1000,orbit:1000}[st];
    const ok=m.dots===n&&m.caption===CLOUD_CAP&&Math.abs(m.peak-PEAK_R)<=.1*PEAK_R&&m.samples===1000&&Math.abs(m.insideShare-INSIDE)<=3*INSIDE_SE&&m.ring===(st==='orbit')&&(st!=='orbit'||m.inside===Math.round(m.insideShare*100))
      &&(st==='thousand'||st==='orbit'?m.yaw>0:m.yaw===0);
    return [`cloud ${st}: ${n} dots; the sample's histogram peak at ${m.peak} a₀ (a₀ within 10%), its share inside a₀ ${(m.insideShare*100).toFixed(1)}% against ${(INSIDE*100).toFixed(1)}% worked here (within 3 standard errors)${st==='orbit'?', the chip "inside the orbit: '+m.inside+'%"':''}; the caption`,ok,m]}])];

/* ---------- step 02, R1: slide 13's gold atoms (goldFoil atoms/real) against Rutherford's model of slides 14, 19 and 20 ----------
   m: the atoms/real meta (m.geom: the atoms' centers and dashed radius, the electrons, the paths' center lines, the heads at rest, the
   disc and head radii with their edges); refs: [{at, ruth}] from atomModels' meta on the stages that draw Rutherford's model.
   Returns [name, pass, info] rows: the counts; each electron 0.6 of the dashed radius or more from its center; each electron's clear
   space (disc edge to stroke edge) to every alpha path, to every head at rest and to every head moving along its path, at least the
   electron's radius (30 px); no two discs (centers, electrons, heads at rest) overlapping; the three atoms the same; the electrons at
   the model's fraction of the dashed radius; the near hit's and the near miss's turns as before R1 (165° and 12°, step 01's meta). */
const NEAR_TURNS={hit:165,miss:12},E_RADIUS=30;
const dSeg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;let t=L?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const dPoly=(p,P)=>{let m=Infinity;for(let i=1;i<P.length;i++)m=Math.min(m,dSeg(p,P[i-1],P[i]));return m};
const r1=v=>Math.round(v*10)/10;
function goldAtoms(m,refs){const G=m.geom||{},A=G.atoms||[],E=G.electrons||[],P=G.paths||[],H=G.rest||[],ar=G.ar,eR=G.discR,hR=G.headR,hw=(G.pathW||0)/2,rows=[];
  const counts=E.map(a=>a.length),RN=[...new Set(refs.map(r=>r.ruth.n))],RF=[...new Set(refs.map(r=>r.ruth.frac.join(', ')))];
  rows.push([`goldFoil atoms/real: ${A.length} atoms with ${counts.join(', ')} electrons, the count of atomModels' Rutherford (${RN.join(' or ')}, at ${refs.map(r=>r.at).join('; ')})`,
    A.length===3&&counts.length===3&&counts.every(n=>n===counts[0])&&refs.length>0&&RN.length===1&&counts[0]===RN[0],{counts,ruth:RN}]);
  const rel=E.map((es,k)=>es.map(e=>[r1(e[0]-A[k][0]),r1(e[1]-A[k][1])])),same=rel.every(r=>r.every((e,i)=>Math.abs(e[0]-rel[0][i][0])<=.15&&Math.abs(e[1]-rel[0][i][1])<=.15));
  rows.push([`goldFoil atoms/real: the three atoms the same (each electron at ${rel[0]&&rel[0].map(e=>'('+e.join(', ')+')').join(' and ')} px from its center, in all three)`,same&&rel.length===3,rel]);
  const ds=E.flatMap((es,k)=>es.map(e=>Math.hypot(e[0]-A[k][0],e[1]-A[k][1]))),fr=ds.map(d=>d/ar),gapN=Math.min(...ds)-2*eR,mf=refs.length?refs[0].ruth.frac:[];
  rows.push([`goldFoil atoms/real: each electron ${r1(Math.min(...ds))} to ${r1(Math.max(...ds))} px from its center, ${Math.min(...fr).toFixed(2)} of the dashed radius ${ar} px (0.6 or more; the model's fraction ${RF.join(' or ')}); ${r1(gapN)} px clear of the center's disc (never touching)`,
    ds.length===6&&fr.every(f=>f>=.6)&&gapN>0&&RF.length===1&&mf.every(f=>f===mf[0])&&fr.every(f=>Math.abs(f-mf[0])<.005),{ds:ds.map(r1),fr:fr.map(f=>+f.toFixed(3))}]);
  const cp=[],ch=[],cm=[];E.forEach((es,k)=>es.forEach((e,i)=>{P.forEach((Q,j)=>{const d=dPoly(e,Q);cp.push({atom:k+1,e:i+1,path:j+1,gap:r1(d-eR-hw)});cm.push(d-eR-hR)});
    H.forEach((h,j)=>ch.push({atom:k+1,e:i+1,head:j+1,gap:r1(Math.hypot(e[0]-h[0],e[1]-h[1])-eR-hR)}))}));
  const lp=cp.reduce((a,b)=>b.gap<a.gap?b:a,{gap:Infinity}),lh=ch.reduce((a,b)=>b.gap<a.gap?b:a,{gap:Infinity});
  rows.push([`goldFoil atoms/real: every electron's disc ${E_RADIUS} px (its radius) or more clear of every alpha path (closest ${lp.gap} px: atom ${lp.atom}, path ${lp.path}), of every head at rest (closest ${lh.gap} px) and of every head moving along its path (closest ${r1(Math.min(...cm))} px)`,
    cp.length===30&&ch.length===30&&lp.gap>=E_RADIUS&&lh.gap>=E_RADIUS&&Math.min(...cm)>=E_RADIUS,{lp,lh,moving:r1(Math.min(...cm))}]);
  const D=[...A.map((c,k)=>({w:'center '+(k+1),c,R:eR})),...E.flatMap((es,k)=>es.map((c,i)=>({w:'electron '+(k+1)+'.'+(i+1),c,R:eR}))),...H.map((c,j)=>({w:'head '+(j+1),c,R:hR}))];let lo={gap:Infinity};
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){const g=Math.hypot(D[i].c[0]-D[j].c[0],D[i].c[1]-D[j].c[1])-D[i].R-D[j].R;if(g<lo.gap)lo={gap:r1(g),a:D[i].w,b:D[j].w}}
  rows.push([`goldFoil atoms/real: no two of its ${D.length} discs overlap (3 centers, ${E.flat().length} electrons, ${H.length} heads at rest; closest pair ${lo.a} and ${lo.b}, ${lo.gap} px apart)`,D.length===14&&lo.gap>0,lo]);
  rows.push([`goldFoil atoms/real: the near hit turned back ${m.nearHit}° and the near miss turned ${m.nearMiss}°, as before R1 (${NEAR_TURNS.hit}° and ${NEAR_TURNS.miss}°)`,m.nearHit===NEAR_TURNS.hit&&m.nearMiss===NEAR_TURNS.miss,{hit:m.nearHit,miss:m.nearMiss}]);
  return rows}

/* ---------- step 02a: the drawn-atom convention on every drawing of Rutherford's model (slides 14, 19 and 20, and slide 13's gold atoms) ----------
   refs: [{at, ruth}] from atomModels' meta; gold: {at, geom} from goldFoil atoms/real, or null. From the centers and radii alone (not
   the meta's own gap and edge), each electron's clear space to the nucleus disc (disc edge to disc edge) and to the dashed circle
   (the dashed radius less the electron's distance and its disc radius, negative where the disc crosses the circle). One row per
   drawing: 2 electrons, the gap 16 px or more, the edge −1 px or more (a disc may touch the dashed circle, as slide 13's top electron
   does at −0.7 px, but not cross it by more); for a ruth meta, its own gap and edge agree with the values worked here. */
const RUTH_CONV={n:2,gap:16,edge:-1};
function ruthConvention(refs,gold){const rows=[];
  const work=(c,es,R,dR)=>{const ds=es.map(e=>Math.hypot(e[0]-c[0],e[1]-c[1]));return {n:es.length,gap:r1(Math.min(...ds)-2*dR),edge:r1(Math.min(...ds.map(d=>R-d-dR)))}};
  const meets=w=>w.n===RUTH_CONV.n&&w.gap>=RUTH_CONV.gap&&w.edge>=RUTH_CONV.edge;
  const say=(at,w,R)=>`the drawn-atom convention, ${at}: Rutherford's atom (dashed radius ${r1(R)} px) with ${w.n} electrons (${RUTH_CONV.n}), ${w.gap} px clear of the nucleus disc (${RUTH_CONV.gap} or more), ${w.edge} px inside the dashed circle (${RUTH_CONV.edge} or more)`;
  if(!refs.length)rows.push(['the drawn-atom convention: no drawing of Rutherford\'s model found',false]);
  refs.forEach(({at,ruth:u})=>{const w=work(u.centre,u.electrons,u.r,u.discR),agree=Math.abs(w.gap-u.gap)<=.15&&Math.abs(w.edge-u.edge)<=.15;
    rows.push([say(at,w,u.r)+(agree?'':`; the meta says gap ${u.gap}, edge ${u.edge}`),meets(w)&&agree,{worked:w,meta:{n:u.n,gap:u.gap,edge:u.edge}}])});
  if(gold){const G=gold.geom||{},A=G.atoms||[],E=G.electrons||[],W=A.map((c,k)=>work(c,E[k]||[],G.ar,G.discR));
    const w=W.length?{n:W.every(x=>x.n===W[0].n)?W[0].n:NaN,gap:Math.min(...W.map(x=>x.gap)),edge:Math.min(...W.map(x=>x.edge))}:{n:0,gap:NaN,edge:NaN};
    rows.push([say(gold.at+`, ${A.length} gold atoms (the least of each)`,w,G.ar),A.length===3&&meets(w),{atoms:W}])}
  return rows}

module.exports={SH,MT,MASS,OXR,WE,PAIRS,ITEMS,GLOSS,item,rightOf,TARGETS,OPT,PARTS,PROBES,HITS,failing,fitsAfter,C,SHARE90,SHARE10,BINS,THOMSON_MAX,En,DROPS,PEAK_R,INSIDE,INSIDE_SE,
  BADGE,NOSCALE,GF_CAP,GF_CAP2,CLOUD_CAP,ROW_CAP,HAIR,BOHR_CHIP,EVID,NO_MARKS,eq,has,hasRe,contrast,lumH,PANEL21,STAGES,wholeRatio,goldAtoms,NEAR_TURNS,ruthConvention,RUTH_CONV};
