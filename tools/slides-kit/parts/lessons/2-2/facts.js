// Lesson 2.2: the facts the bench check asserts (scratch-check.js; the deck's chem.js asserts the same on the deck), recomputed here
// independently of sims-22, from the lesson sheet (workshop/lessons/2-2.md, "Data the deck may use") and the reading itself
// (unit2/reading-2-2.html): the reading's EL, its particle masses (MP, MN, ME) and nucShare, its charge text, signed number and kind, its
// nucleons() packing (read from its source and run here); the lesson sheet's counts of every atom
// and ion the plan draws (parsed from its text); the nucleus share of carbon-12 (99.97%), the needle's angle (the reading's ang), the bend
// of a neutral beam (0, from charge × field), the speeds after a head-on elastic collision of equal masses, and the isotope notation
// (A over Z, A − Z = n), worked here. Also: Rutherford's convention (2.1's ruthConvention, copied), the visible share of each packed nucleon
// (the disc drawn later on top), the clear space between drawn discs and labels, the same carbon-12 drawing in its three copies, the panel
// margin (2.1's PANEL21, copied) and the WCAG contrast formula; the electrons never on one or two radii (orchestrator, P2: every drawn
// atom of 8 or more electrons spreads them over 40% or more of the band their centers may use, and no more than 5 lie within ±10 px of
// one radius); before slide 12's rule card the ion meter has no "anion" or "cation" (na, na+, proton; na+'s kind chip "ion").
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../../../../..');
const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8').replace(/\r\n/g,'\n');/* the reading has CRLF line ends */
const READ=rd('unit2/reading-2-2.html'),SHEET=rd('workshop/lessons/2-2.md');
const need=(src,re,what)=>{const m=re.exec(src);if(!m)throw new Error(what);return m};
const val=s=>new Function('return ('+s+');')();
const r1=v=>Math.round(v*10)/10;

/* ---------- the reading's data and helpers ---------- */
const EL=val(need(READ,/\nconst EL=(\{[\s\S]*?\});\n/,'reading: EL')[1]);
const [MP,MN,ME]=need(READ,/const MP=([\d.]+),MN=([\d.]+),ME=([\d.]+);/,'reading: MP, MN, ME').slice(1).map(Number);
need(READ,/const nucShare=\(p,n,e\)=>\{const a=p\*MP\+n\*MN;return 100\*a\/\(a\+e\*ME\)\};/,'reading: nucShare');
need(READ,/const kindOf=q=>q>0\?'cation':q<0\?'anion':'neutral atom';/,'reading: kindOf');
need(READ,/const chg=q=>q===0\?'':\(Math\.abs\(q\)>1\?Math\.abs\(q\):''\)\+\(q>0\?'\+':'−'\);/,'reading: chg');
need(READ,/const sgn=q=>q>0\?'\+'\+q:q<0\?'−'\+\(-q\):'0';/,'reading: sgn');
need(READ,/const ang=v=>Math\.PI-\(v\+3\)\/6\*Math\.PI;/,'reading: the meter\'s ang');
/* the packing: the reading's nucleons(), read from its source and run here */
const nucleonsR=new Function(need(READ,/\n(function nucleons\(p,n,rb\)\{[^\n]*\n[^\n]*\})\n/,'reading: nucleons()')[1]+'\nreturn nucleons;')();
const share=(p,n,e)=>{const a=p*MP+n*MN;return 100*a/(a+e*ME)};
const kindOf=q=>q>0?'cation':q<0?'anion':'neutral atom';
const chg=q=>q===0?'':(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'−');
const sgn=q=>q>0?'+'+q:q<0?'−'+(-q):'0';
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','−':'⁻'};
const ionSym=(p,q)=>EL[p][0]+[...chg(q)].map(c=>SUP[c]).join('');
const pl=(k,w)=>k+' '+w+(+k===1?'':'s');
const deg=v=>r1((Math.PI-(v+3)/6*Math.PI)*180/Math.PI);

/* ---------- the lesson sheet's counts (parsed from its text) ---------- */
const S1=(re,what)=>need(SHEET,re,'lesson sheet: '+what).slice(1).map(Number);
const C_N=S1(/carbon 6 protons \(carbon-12, -13, -14 with (\d+), (\d+), (\d+) neutrons\)/,'carbon');
const F19=S1(/fluorine-19 \((\d+), (\d+), (\d+)\)/,'fluorine-19'),AL27=S1(/aluminum-27 \((\d+), (\d+), (\d+)\)/,'aluminum-27'),FE56=S1(/iron-56 \((\d+), (\d+)\)/,'iron-56');
const I127=S1(/iodine 53 \(iodine-127: (\d+) neutrons; iodine-131: (\d+)\)/,'iodine');
const NITRO=S1(/nitrogen (\d+);/,'nitrogen')[0];
const ION=(sym,what)=>S1(new RegExp(sym+' \\((\\d+), (\\d+)\\)'),what);
const IONS={na:[11,11],'na+':ION('Na⁺','Na+'),'cl-q':ION('Cl⁻','Cl−'),'cl-':ION('Cl⁻','Cl−'),proton:[12,11],mg:[12,12],'mg2+':ION('Mg²⁺','Mg2+'),o:[8,8],'o2-':ION('O²⁻','O2−'),'al-q':ION('Al³⁺','Al3+'),'al3+':ION('Al³⁺','Al3+')};
need(SHEET,/sodium 11/,'sodium 11');need(SHEET,/magnesium 12/,'magnesium 12');need(SHEET,/oxygen 8/,'oxygen 8');need(SHEET,/the meter's range 3− to 3\+/,'the range');
const SHARE_SHEET=need(SHEET,/carbon-12 computes to ([\d.]+)%/,'carbon-12 share')[1];
const HE=S1(/helium nucleus charge \+(\d+), mass about (\d+) times a proton's/,'helium');
const YEARS=S1(/electron (\d+), nucleus (\d+)/,'years');
const BUILD={c12:[6,6,6],addp:[NITRO,6,NITRO],addn:[6,C_N[1],6],f19q:F19,f19:F19,al27q:AL27,al27:AL27,fe56q:[FE56[0],FE56[1],FE56[0]],fe56:[FE56[0],FE56[1],FE56[0]]};
const BADGE='Simulation only.',NOSCALE='Not to scale. A real nucleus is far too small to see here.',C12CAP='Not to scale.',RUTH_CAP="Rutherford's model (Lesson 2.1). Not to scale.";

const IM_EARLY=['na','na+','proton'];/* slide 12 before its rule card */
/* ---------- helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t);
const hasRe=(m,re)=>(m.texts||[]).some(t=>re.test(t));
const lumH=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest distance of every recorded label and shape to the panel's inner edge (2.1's PANEL21, copied: the panel is the first shape) */
const PANEL22=`window.__panel22=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the visible share of each disc of a packed nucleus, the later ones drawn on top (a 1 px grid) */
function visible(N){return N.map((q,i)=>{let t=0,v=0;for(let dx=-q.r;dx<=q.r;dx++)for(let dy=-q.r;dy<=q.r;dy++){if(dx*dx+dy*dy>q.r*q.r)continue;t++;const x=q.x+dx,y=q.y+dy;
  if(!N.some((o,j)=>j>i&&(x-o.x)**2+(y-o.y)**2<=o.r*o.r))v++}return v/t})}
/* the drawn atom's geometry, worked from its centres: electrons' least clear space to each other and to the nucleus's outer edge */
function atomGaps(A,p,n){const E=A.electrons,ee=[],en=[],dR=30+1.5;/* the electron disc with its 1.5 px keyline */
  const nR=A.count?A.count.r:A.q?A.qR:A.nucleons.length?nucleonsR(p,n,A.rb).R:0;/* the nucleus's edge: the reading's packing radius R */
  E.forEach((a,i)=>{E.forEach((b,j)=>{if(j>i)ee.push(Math.hypot(a[0]-b[0],a[1]-b[1])-2*dR)});if(nR)en.push(Math.hypot(a[0]-A.x,a[1]-A.y)-nR-1.5-dR)});
  return {ee:ee.length?r1(Math.min(...ee)):null,en:en.length?r1(Math.min(...en)):null,nR:r1(nR),inner:E.length?r1(Math.min(...E.map(a=>Math.hypot(a[0]-A.x,a[1]-A.y)))-dR):null}}
/* the electrons' spread (orchestrator, P2): the band their centers may use runs from the nucleus's edge (the reading's packing radius R,
   or the count disc, plus its 1.5 px keyline) 16 px out, plus the electron disc (31.5 px), to the cloud's edge less the disc; the
   electrons' distances from the center spread over 40% or more of it, and no radius has more than 5 electrons within ±10 px */
function eSpread(A,p,n){const dR=31.5,nR=A.count?A.count.r:nucleonsR(p,n,A.rb).R,b0=nR+1.5+16+dR,b1=A.Rc-dR,d=A.electrons.map(e=>Math.hypot(e[0]-A.x,e[1]-A.y));
  let win=0,at=null;for(let r=b0-10;r<=b1+10;r+=.25){const c=d.filter(x=>Math.abs(x-r)<=10+1e-9).length;if(c>win){win=c;at=r}}
  return {n:d.length,band:[r1(b0),r1(b1)],min:r1(Math.min(...d)),max:r1(Math.max(...d)),spread:r1((Math.max(...d)-Math.min(...d))/(b1-b0)*100),win,at:r1(at)}}
/* the packing the meta reports against the reading's nucleons() (relative positions within 0.6 px; the protons' flags) */
function packing(A,p,n,rb){const R=nucleonsR(p,n,rb).list,M=A.nucleons.map(q=>[q.x-A.x,q.y-A.y,q.p]);const pos=M.length===R.length&&M.every((q,i)=>Math.hypot(q[0]-R[i].x,q[1]-R[i].y)<=.6);
  return {pos,flags:M.map(q=>q[2]),readingFlags:R.map(q=>q.pr?1:0),n:M.length}}

/* ---------- Rutherford's convention (2.1's ruthConvention, copied: 2 electrons, 16 px or more clear of the nucleus, edge −1 or more) ---------- */
const RUTH_CONV={n:2,gap:16,edge:-1};
function ruthConvention(refs){const rows=[];
  const work=(c,es,R,dR)=>{const ds=es.map(e=>Math.hypot(e[0]-c[0],e[1]-c[1]));return {n:es.length,gap:r1(Math.min(...ds)-2*dR),edge:r1(Math.min(...ds.map(d=>R-d-dR)))}};
  const meets=w=>w.n===RUTH_CONV.n&&w.gap>=RUTH_CONV.gap&&w.edge>=RUTH_CONV.edge;
  if(!refs.length)rows.push(['the drawn-atom convention: no drawing of Rutherford\'s model found',false]);
  refs.forEach(({at,ruth:u})=>{const w=work(u.centre,u.electrons,u.r,u.discR),agree=Math.abs(w.gap-u.gap)<=.15&&Math.abs(w.edge-u.edge)<=.15,
      pos=u.electrons.every((e,k)=>{const a=[200,20][k]*Math.PI/180;return Math.hypot(e[0]-(u.centre[0]+Math.cos(a)*u.r*.72),e[1]-(u.centre[1]+Math.sin(a)*u.r*.72))<=.6});
    rows.push([`the drawn-atom convention, ${at}: Rutherford's atom (dashed radius ${r1(u.r)} px) with ${w.n} electrons (${RUTH_CONV.n}) at 0.72 of the radius at 200° and 20° (${pos}), ${w.gap} px clear of the nucleus disc (${RUTH_CONV.gap} or more), ${w.edge} px inside the dashed circle (${RUTH_CONV.edge} or more)`+(agree?'':`; the meta says gap ${u.gap}, edge ${u.edge}`),meets(w)&&agree&&pos,{worked:w,meta:{n:u.n,gap:u.gap,edge:u.edge}}])});
  return rows}

/* ---------- the forbidden words per stage (brief A2) and no answer on a stage a check or prediction stands on (brief A3) ----------
   each returns the offending items (canvas texts, readouts, chips, needle, rings, marker); the fills (fill events) are checked in
   scratch-check.js: no --neu fill on a stage before chadwick's knock, word chips --card2 */
const NEUTRAL=/neutral|no charge|neutron/i;
const hits=(m,res)=>(m.texts||[]).filter(t=>res.some(re=>re.test(t)));
const ionAsk=(m,chips)=>[...(eq(m.shown.chips,chips)?[]:['chips '+m.shown.chips.join(', ')]),...(m.needle?['the needle']:[]),...(m.rings?['rings '+m.rings]:[]),...(m.kind?['kind '+m.kind]:[]),
  ...(m.shown.charge==='charge ?'?[]:['"'+m.shown.charge+'"'])];
const qAsk=(m,keep)=>m.shown.filter(([l,v])=>!keep.includes(l)&&v!=='?').map(([l,v])=>l+' '+v).concat(m.atom&&(m.atom.electrons.length||m.atom.nucleons.length)?['a drawn nucleus or electron']:[]);
const NO_ANSWER={
  /* slide 2's prediction and slide 11's: what is different inside */
  'iodinePair:start':m=>hits(m,[/\d/,NEUTRAL,/stable|radioactive/i,/isotope/i]),
  'iodinePair:same':m=>hits(m,[NEUTRAL,/stable|radioactive/i,/\b(74|78|127|131)\b/,/isotope/i]),
  /* slide 7's prediction (the true size) and its check (mass) */
  'atomScale:c12':m=>hits(m,[/in here|true size/i,/mass|99|1836/i]).concat(m.marker?['the marker']:[]),
  'atomScale:scale':m=>hits(m,[/mass|99|1836/i]),
  /* slide 6: nothing says what the radiation is before knock */
  'chadwick:helium':m=>hits(m,[NEUTRAL]),'chadwick:setup':m=>hits(m,[NEUTRAL]),'chadwick:fire':m=>hits(m,[NEUTRAL]),'chadwick:fields':m=>hits(m,[NEUTRAL]),
  /* slide 8's check stands on c12 (carbon-13); slide 9's on the q stages */
  'buildAtom:c12':m=>hits(m,[/carbon-13|Mass number|^13$/]),
  'buildAtom:f19q':m=>hits(m,[/fluorine/,/^10$/]).concat(qAsk(m,['Atomic number Z','Mass number A'])),
  'buildAtom:al27q':m=>hits(m,[/aluminum/,/^14$/]).concat(qAsk(m,['Atomic number Z','Mass number A'])),
  'buildAtom:fe56q':m=>hits(m,[/iron|manganese|cobalt|zinc/,/^30$/]).concat(qAsk(m,['Mass number A','Protons'])),
  /* slide 10's prediction and check (chlorine-37) */
  'isoSymbol:pair':m=>hits(m,[/isotope/i,/\bCl\b|chlorine|\b37\b|\b17\b|\b20\b/]),
  'isoSymbol:notation':m=>hits(m,[/\bCl\b|chlorine|\b37\b|\b17\b|\b20\b/]),
  /* slide 12's prediction (na) and check (cl-q); slide 15's check (al-q) */
  'ionMeter:na':m=>hits(m,[/^charge [+−]/,/Na⁺/,/unmatched/,/^10 electrons/]).concat(m.rings?['rings']:[],m.shown.chips.includes('cation')?['the cation chip']:[]),
  'ionMeter:cl-q':m=>hits(m,[/\bCl\b|chlorine|argon/,/^charge [+−]/,/unmatched/]).concat(ionAsk(m,[])),
  'ionMeter:al-q':m=>hits(m,[/Al³|Al⁺/,/^charge [+−]/,/unmatched/]).concat(ionAsk(m,['aluminum']))};
/* the words a stage may not show for its place in the deck (plan section 9.2's forbidden list): no "neutral", "no charge" or "neutron"
   before slide 6's answer (iodinePair start and same on slide 2, atomScale known, chadwick before knock); no "isotope" before slide 10
   (atomScale but sum, chadwick, buildAtom); no "ion", "cation" or "anion" before slide 12 (all but ionMeter and atomScale sum) */
const EARLY_NEU=['iodinePair:start','iodinePair:same','atomScale:known','chadwick:helium','chadwick:setup','chadwick:fire','chadwick:fields'];
const PRE_ISO=k=>/^(atomScale:(known|c12|scale|mass)|chadwick:|buildAtom:|iodinePair:(start|same))/.test(k);
const PRE_ION=k=>!/^ionMeter:|^atomScale:sum/.test(k);
const ANY_STAGE=/…|\.\.\.|average atomic mass|1s²|1s2|configuration/i;
/* 2.1's RUTH_E (read from 2.1's sims, never changed): the known stage draws the same */
const RUTH_E_21=val(need(fs.readFileSync(path.join(ROOT,'tools/slides-kit/parts/lessons/2-1/sims.html'),'utf8'),/RUTH_E=(\[\[[^;]*\]\]);/,'2.1: RUTH_E')[1]);

/* ---------- the meta() facts of plan section 4 and brief A2, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const I=[53,I127[0]],J=[53,I127[1]];
const roShown=s=>{const [p,n,e]=BUILD[s],q=/q$/.test(s),A=p+n,el=EL[p][1],fam=/^(c12|addp|addn)$/.test(s)?'c':s.slice(0,2)==='fe'?'fe':'za',Q=v=>q?'?':String(v);
  const it={Z:['Atomic number Z',String(p)],A:['Mass number A',String(A)],El:['Element',q?'?':el],P:['Protons',fam==='fe'?String(p):Q(p)],N:['Neutrons',Q(n)],E:['Electrons',Q(e)]};
  const keys=fam==='c'?(s==='addn'?['El','A','P','N','E']:['El','P','N','E']):fam==='fe'?['A','El','P','N','E']:['Z','A','El','P','N','E'];return keys.map(k=>it[k])};
const STAGES=[
  ['iodinePair','start',m=>[`iodinePair start: the shaker and the capsule, an iodine atom beside each (CPK #940094, "I"), no number and no chip`,
    m.sides.length===2&&m.sides.every(s=>!s.chips.length)&&!m.neutronShown&&m.iodine==='#940094'&&has(m,'iodized table salt')&&has(m,'treatment capsule'),m.sides]],
  ['iodinePair','same',m=>[`iodinePair same: under each atom "${pl(53,'proton')}" and "${EL[53][1]}" (EL), no neutron count, no "stable" or "radioactive"`,
    m.sides.every(s=>eq(s.chips,[pl(53,'proton'),EL[53][1]]))&&!m.neutronShown&&!hasRe(m,/stable|radioactive|neutron/),m.sides.map(s=>s.chips)]],
  ['iodinePair','inside',m=>{const w=[[...I,'stable'],[...J,'radioactive']].map(([p,n,wd])=>({name:EL[p][1]+'-'+(p+n),chips:[pl(p,'proton'),pl(n,'neutron'),wd]}));
    return [`iodinePair inside: count discs (53 and ${I[1]}, 53 and ${J[1]}), ${w.map(x=>x.name+' '+x.chips.join(', ')).join('; ')} (A computed: ${53+I[1]}, ${53+J[1]}); the caption`,
      m.sides.every((s,k)=>s.name===w[k].name&&eq(s.chips,w[k].chips)&&s.A===[I,J][k][0]+[I,J][k][1]&&s.count&&s.count.p===53&&s.count.n===[I,J][k][1])&&m.caption===NOSCALE,m.sides]}],
  ['atomScale','known',m=>[`atomScale known: Rutherford's model labeled "electron (${YEARS[0]})" and "positive nucleus (${YEARS[1]})", the caption "${RUTH_CAP}"`,
    !!m.ruth&&has(m,'electron ('+YEARS[0]+')')&&has(m,'positive nucleus ('+YEARS[1]+')')&&m.caption===RUTH_CAP,m.labels]],
  ['atomScale','c12',m=>[`atomScale c12: carbon-12 (6, ${C_N[0]}, 6) drawn, the nucleus labeled "nucleus (drawn far too large)", "electron cloud", the caption "${C12CAP}" only (it does not answer slide 7's recall)`,
    m.p===6&&m.n===C_N[0]&&m.e===6&&m.atom.nucleons.length===12&&m.atom.electrons.length===6&&has(m,'nucleus (drawn far too large)')&&has(m,'electron cloud')&&m.caption===C12CAP&&has(m,C12CAP)&&!hasRe(m,/real nucleus|too small/)&&!m.marker,m.leaders]],
  ['atomScale','scale',m=>[`atomScale scale: the electrons and the cloud kept (${m.atom.electrons.length}), no nucleon drawn, only the dashed marker (${m.marker&&m.marker.d} px, ${m.marker&&m.marker.lw} px line) where the nucleus is`,
    m.atom.electrons.length===6&&m.atom.nucleons.length===0&&!!m.marker&&m.marker.d===60&&m.marker.lw===4&&has(m,'the nucleus is in here, far too small to see'),m.scale]],
  ['atomScale','mass',m=>{const sh=Math.round(share(6,C_N[0],6)*100)/100,nums=(m.texts||[]).filter(t=>/\d/.test(t));
    return [`atomScale mass: the share bars and their chips; the nucleus's share ${sh}% (worked here; the lesson sheet ${SHARE_SHEET}%; the meta ${m.share&&m.share.computed}%) shown only as "more than 99.9%" (canvas texts with a digit: ${nums.join(' | ')})`,
      !!m.share&&m.share.computed===sh&&String(sh)===SHARE_SHEET&&sh>99.9&&eq(nums,['nucleus: more than 99.9%'])&&(m.bars||[]).length===2&&has(m,'electron cloud: almost all'),m.bars]}],
  ['atomScale','sum',m=>{const want=[['protons (+1)','the element'],['neutrons (0)','the isotope'],['electrons (−1)','the charge']];
    return [`atomScale sum: the three callouts ${want.map(w=>'"'+w[0]+'" → "'+w[1]+'"').join(', ')}, each leader to its particle (clear of the electrons by ${Math.min(...(m.callouts||[]).map(c=>c.leaderGap))} px, crossing none), the caption`,
      eq((m.callouts||[]).map(c=>[c.label,c.chip]),want)&&!m.leadersBad&&(m.callouts||[]).every(c=>c.leaderGap>=14&&c.leaderNucGap>=0)&&m.caption===NOSCALE,m.callouts]}],
  ['chadwick','helium',m=>[`chadwick helium: ${HE[0]} protons in a dashed outline with "?", the chips "charge +${HE[0]}" and "mass: about ${HE[1]} times a proton's" (the lesson sheet), no neutron drawn, no badge, the caption`,
    m.protons===HE[0]&&m.neu===0&&eq(m.chips,['charge '+sgn(HE[0]),'mass: about '+HE[1]+" times a proton's"])&&m.question==='?'&&!m.badge&&m.caption===NOSCALE,m]],
  ['chadwick','setup',m=>[`chadwick setup: the alpha source, the beryllium, the paraffin wax, the detector; no beam yet; the badge`,eq(m.blocks,['alpha source','beryllium','paraffin wax','detector'])&&!m.radiation&&m.badge===BADGE&&m.neu===0,m]],
  ['chadwick','fire',m=>[`chadwick fire: alpha particles to the beryllium, "unknown radiation" across the gap, "protons knocked out fast" to the detector, which flashes; the badge`,
    m.alphas.length>0&&!!m.radiation&&m.protons.length>0&&m.flash&&has(m,'unknown radiation')&&has(m,'protons knocked out fast')&&m.badge===BADGE&&m.neu===0,m]],
  ['chadwick','fields',m=>[`chadwick fields: the plates and the magnet, the radiation's bend ${m.bend} (charge 0 × field: 0, worked here), "not bent", still "unknown radiation"; the badge`,
    m.plates&&m.magnet&&m.bend===0*1&&m.radiation&&m.radiation.bend===0&&has(m,'not bent')&&has(m,'unknown radiation')&&m.badge===BADGE&&m.neu===0,m]],
  ['chadwick','knock',m=>{const v=m.speeds.before.incoming,mi=1,ms=1,v1=(mi-ms)/(mi+ms)*v,v2=2*mi/(mi+ms)*v;
    return [`chadwick knock: "neutral radiation, not bent by fields"; one --neu particle strikes one proton at rest; equal masses (${mi}, ${ms}): after the hit the proton moves at ${r1(v2)} px/s (the incoming speed ${v}), the incoming one at ${r1(v1)} (worked here; the meta ${m.speeds.after.struck}, ${m.speeds.after.incoming}); the badge`,
      m.label==='neutral radiation, not bent by fields'&&m.neu===1&&m.masses.proton===m.masses.radiation&&Math.abs(m.speeds.after.struck-v2)<=.2&&Math.abs(m.speeds.after.incoming-v1)<=.2&&m.moved.struck===m.moved.incoming&&m.badge===BADGE,m.speeds]}],
  ...Object.keys(BUILD).map(s=>['buildAtom',s,m=>{const [p,n,e]=BUILD[s],q=/q$/.test(s),A=p+n,want=roShown(s),name=s==='addn'||s==='fe56'?EL[p][1]+'-'+A:null;
    return [`buildAtom ${s}: ${p} protons, ${n} neutrons, ${e} electrons (the lesson sheet) → Z ${p}, A ${A}, A − Z ${A-p}, ${EL[p][1]} (EL); the readouts ${want.map(w=>w[0]+' '+w[1]).join(', ')}${name?', the name "'+name+'"':''}${q?'; no answer: the nucleus a "?" disc, no electron drawn':''}; the caption`,
      m.p===p&&m.n===n&&m.e===e&&m.Z===p&&m.A===A&&m.nA===A-p&&m.element===EL[p][1]&&eq(m.shown,want)&&m.name===name&&m.q===q&&(!q||(m.atom.q&&m.atom.electrons.length===0&&m.atom.nucleons.length===0))&&m.caption===NOSCALE,{shown:m.shown,want}]}]),
  ['isoSymbol','pair',m=>{const w=[[6,C_N[0]],[6,C_N[2]]].map(([p,n])=>({name:EL[p][1]+'-'+(p+n),chip:pl(p,'proton')+', '+pl(n,'neutron'),nucleons:p+n,neu:n}));
    return [`isoSymbol pair: ${w.map(x=>x.name+' ("'+x.chip+'", '+x.nucleons+' nucleons)').join(' and ')}, the names above, the caption`,
      m.nuclei.length===2&&m.nuclei.every((x,k)=>x.name===w[k].name&&x.chip===w[k].chip&&x.nucleons===w[k].nucleons&&x.neu===w[k].neu&&x.A-x.Z===x.n)&&m.caption===NOSCALE,m.nuclei]}],
  ['isoSymbol','notation',m=>{const w=C_N.map(n=>({A:6+n,Z:6,n}));
    return [`isoSymbol notation: ${w.map(x=>'A '+x.A+' over Z '+x.Z+' (A − Z = '+(x.A-x.Z)+' = n '+x.n+')').join('; ')}, A above Z, both left of the symbol, the symbol ${m.symbols[0].symPx} px (120 or more), A and Z ${m.symbols[0].azPx} px (60 or more); the two leader labels on the first`,
      m.symbols.length===3&&m.symbols.every((x,k)=>x.A===w[k].A&&x.Z===6&&x.n===w[k].n&&x.A-x.Z===x.n&&x.aAboveZ&&x.leftOfSym&&x.symPx>=120&&x.azPx>=60&&x.boxes.A[3]<=x.boxes.Z[1]&&x.boxes.A[2]<=x.boxes.sym[0]&&x.boxes.Z[2]<=x.boxes.sym[0])
        &&m.labels&&m.labels.A.text==='mass number A: protons + neutrons'&&m.labels.Z.text==='atomic number Z: protons'&&m.labels.A.box[3]<=m.labels.Z.box[1],m.symbols.map(x=>[x.A,x.Z,x.n])]}],
  ...Object.keys(IONS).map(s=>['ionMeter',s,m=>{const [p,e]=IONS[s],q=p-e,ask=/-q$/.test(s),early=IM_EARLY.includes(s),kind=ask||s==='proton'?null:early&&q!==0?'ion':kindOf(q),sym=ask||s==='proton'?null:ionSym(p,q);
    const line=ask?'Compare the two rows.':s==='proton'?pl(p,'proton')+': a different element, not a '+EL[11][1]+' ion':q===0?'every proton is matched: no charge':Math.abs(q)+' unmatched '+(q>0?'proton':'electron')+(Math.abs(q)>1?'s':'')+': charge '+sgn(q);
    const chips=s==='cl-q'?[]:ask||s==='proton'?[EL[p][1]]:[EL[p][1],sym,kind],needle=ask?null:deg(Math.max(-3,Math.min(3,q)));
    return [`ionMeter ${s}: ${p} protons, ${e} electrons → charge ${sgn(q)} (p − e), ${kindOf(q)}, ${EL[p][1]}, ${ionSym(p,q)} (worked here); shown: "${ask?'charge ?':'charge '+sgn(q)}", the needle ${needle==null?'hidden':needle+'°'}, "${line}", the chips ${chips.join(', ')||'none'}, ${ask?0:Math.abs(q)} ringed; the dial's end words "anion" and "cation" ${early?'not drawn (before the rule card)':'drawn'}`,
      m.p===p&&m.e===e&&m.charge===q&&m.kind===kind&&m.symbol===sym&&m.shown.charge===(ask?'charge ?':'charge '+sgn(q))&&m.shown.line===line&&eq(m.shown.chips,chips)&&(needle==null?m.needle===null:m.needle&&m.needle.deg===needle)
        &&m.rings===(ask?0:Math.abs(q))&&eq(m.shown.rows,[pl(p,'proton')+' (+) in the nucleus',pl(e,'electron')+' (−) in the cloud'])&&m.dialR>=160&&m.disc>=48&&m.ends===!early&&(m.texts||[]).includes('anion')===!early&&(m.texts||[]).includes('cation')===!early,{shown:m.shown,needle:m.needle,rings:m.rings,ends:m.ends}]}]),
];
/* ---------- the deck's sources (chem.js): the item bank, the glossary, the anticipation guide, the two On your own examples ---------- */
const evalWin=re=>{const w={};[...READ.matchAll(re)].forEach(m=>new Function('window',m[0])(w));return w};
const ITEMS=evalWin(/window\.ITEMS=\(window\.ITEMS\|\|\[\]\)\.concat\(\[[\s\S]*?\n\]\);/g).ITEMS;
const GLOSS=evalWin(/window\.GLOSS=Object\.assign\(window\.GLOSS\|\|\{\},\{[\s\S]*?\n\}\);/g).GLOSS;
const LESSON=evalWin(/window\.LESSON=\{[\s\S]*?\n\};/g).LESSON;
if(!ITEMS||ITEMS.length!==18||!GLOSS||!LESSON||!LESSON.ag||LESSON.ag.length!==5)throw new Error('reading: ITEMS, GLOSS or LESSON.ag');
const item=id=>{const it=ITEMS.find(i=>i.id===id);if(!it)throw new Error('bank: '+id);return it};
/* the On your own examples (§2.2.3 and §2.2.5), their numbers in <b>, and their answers worked here */
const OYO=['An atom has <b>','An aluminum ion has <b>'].map(lead=>{const i=READ.indexOf('On your own</span> '+lead);if(i<0)throw new Error('reading: On your own '+lead);
  const t=READ.slice(i,READ.indexOf('</p>',i)),b=[...t.matchAll(/<b>(\d+)<\/b>/g)].map(m=>+m[1]);if(b.length!==2)throw new Error('reading: On your own numbers');
  return {text:t.replace(/<[^>]+>/g,'').replace(/^On your own /,''),nums:b}});
const IRON={p:OYO[0].nums[0],A:OYO[0].nums[1]};IRON.n=IRON.A-IRON.p;IRON.el=EL[IRON.p][1];
const AL={p:OYO[1].nums[0],e:OYO[1].nums[1]};AL.q=AL.p-AL.e;AL.el=EL[AL.p][1];AL.kind=kindOf(AL.q);AL.sym=ionSym(AL.p,AL.q);
module.exports={ITEMS,GLOSS,LESSON,item,OYO,IRON,AL,EL,MP,MN,ME,share,kindOf,chg,sgn,ionSym,pl,deg,nucleonsR,BUILD,IONS,C_N,HE,YEARS,I127,SHARE_SHEET,BADGE,NOSCALE,RUTH_CAP,eq,has,hasRe,contrast,lumH,PANEL22,
  visible,atomGaps,eSpread,IM_EARLY,C12CAP,packing,ruthConvention,RUTH_CONV,NEUTRAL,NO_ANSWER,EARLY_NEU,PRE_ISO,PRE_ION,ANY_STAGE,RUTH_E_21,STAGES,r1};
