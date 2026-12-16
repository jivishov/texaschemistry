// Lesson 6.3: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-63: formulas, equations and tallies parsed here; the oxidation numbers by the reading's ordered rules (OpenStax Chemistry 2e 4.2,
// as the reading's comment states them: an element alone 0; a monatomic ion its charge; F −1; group 1 +1 and group 2 +2 in compounds;
// H +1 with nonmetals, −1 with metals; O −2, or −1 in a peroxide; Cl, Br and I −1 unless bonded to O or a halogen above them; the sum
// equals the charge; a compound holding one of Unit 4's polyatomic ions read as its ions), written here from the rules; the changes
// across an equation (atoms at each number counted on both sides); the kinds by the three questions of the reading's "Check the
// oxidation numbers first" paragraph (a classifier of its own), compared with the reading's class sorter list (U2.classSorter.SORT);
// the reading's molecules, ions, reaction scenes, beakers, sorter list and oxidation-number lists read from unit6/reading-6-3.html
// itself; the full Cordero radius (carbon by its bonds, ions at their atoms' radii); scene positions recomputed from the reading's
// entries plus the moves and rigid turns report 01 lists, at each scene's one scale; particle gaps (12 px at every key, 60 px at start
// and form), the water mirror rule, the charge totals with the e⁻ chips (−1) and the H⁺ label (+1), the badge switches with the two
// early badges (plan call 5), the chips' givers, takers and segments recomputed from the oxidation numbers and the captions; motionRun
// samples the regrouping tweens at 60 Hz (6.1's and 6.2's, with the e⁻ chips sampled too).
// No mass, molar mass, mole or gram anywhere in the lesson (the teacher's word), and no "Unit 5": NO_TERMS names what no canvas may hold.
const fs=require('fs'),path=require('path');
const SUB='₀₁₂₃₄₅₆₇₈₉',SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',uni=f=>f.replace(/\d/g,d=>SUB[d]);
/* a formula with brackets: {element: count} in order of first appearance */
function parse(f){let i=0;const rd=()=>{const m={},add=(s,n)=>{m[s]=(m[s]||0)+n};
    while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;const inner=rd();i++;let d='';while(/\d/.test(f[i]||''))d+=f[i++];const k=d?+d:1;for(const s in inner)add(s,inner[s]*k)}
      else{let s=f[i++];while(/[a-z]/.test(f[i]||''))s+=f[i++];let d='';while(/\d/.test(f[i]||''))d+=f[i++];add(s,d?+d:1)}}return m};return rd()}
/* an equation "2H2 + O2 -> 2H2O" (state symbols allowed): terms {c, f, st} on each side */
const term=t=>{const m=/^(\d*)(.*?)(\((?:s|l|g|aq)\))?$/.exec(t.trim());return {c:m[1]?+m[1]:1,f:m[2],st:m[3]||''}};
const eqParse=s=>{const [l,r]=s.split('->');return {L:l.split(' + ').map(term),R:r.split(' + ').map(term)}};
/* the equation as the page prints it: subscripts, coefficients over 1, "→"; state symbols when st */
const eqText=(eq,st)=>{const E=typeof eq==='string'?eqParse(eq):eq,one=t=>(t.c>1?t.c:'')+uni(t.f)+(st?t.st:'');return E.L.map(one).join(' + ')+' → '+E.R.map(one).join(' + ')};
const countSide=T=>{const m={};T.forEach(t=>Object.entries(parse(t.f)).forEach(([s,n])=>{m[s]=(m[s]||0)+t.c*n}));return m};
const orderOf=E=>{const o=[];E.L.concat(E.R).forEach(t=>Object.keys(parse(t.f)).forEach(s=>{if(!o.includes(s))o.push(s)}));return o};
const tally=(eq,order)=>{const E=typeof eq==='string'?eqParse(eq):eq,a=countSide(E.L),b=countSide(E.R);
  return (order||orderOf(E)).map(s=>({s,l:a[s]||0,r:b[s]||0,mark:(a[s]||0)===(b[s]||0)?'=':'≠'}))};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lowest=eq=>{const E=typeof eq==='string'?eqParse(eq):eq;return E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1};
const balanced=(eq,order)=>tally(eq,order).every(r=>r.mark==='=');
const tallyEq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&JSON.stringify(a.map(r=>[r.s,r.l,r.r,r.mark||(r.ok?'=':'≠')]))===JSON.stringify(b.map(r=>[r.s,r.l,r.r,r.mark]));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

/* the reading's data (unit6/reading-6-3.html: const MOLS, IONS, the captions, const RX, POLY, BEAKERS, the class sorter's SORT, OXF, OXE),
   read from the reading itself */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-3.html'),'utf8');
const AT=READ.indexOf('\nconst dia=(a,b,L)=>');
const cutFrom=(at,a,b)=>{const i=READ.indexOf('\n'+a,at)+1,j=READ.indexOf(b,i);if(at<0||i<1||j<0)throw new Error('reading 6.3: '+a);return READ.slice(i,j+b.length)};
const cut=(a,b)=>cutFrom(AT,a,b);
const RD=new Function(cut('const dia=','\n')+cut('const MOLS={','\n};')+'\n'+cut('const tri=','\n')+cut('const one=','\n')+cut('const IONS={','\n};')+'\n'+
  cut('const ION_CAP=','\n')+cut('const SOLID_CAP=','\n')+cut('const MOL_CAP=','\n')+cut('const RX={','\n};')+'\nreturn {MOLS,IONS,RX,ION_CAP,SOLID_CAP};')();
const POLY=new Function(cutFrom(0,'const POLY=[','];')+'\nreturn POLY;')();
const BEAKERS=new Function(cut('const BEAKERS=[','}];')+'\nreturn BEAKERS;')();
const SORT=new Function(cutFrom(READ.indexOf('/* ---------- the class sorter ---------- */'),'const SORT=[','\']];')+'\nreturn SORT;')();
const listOf=n=>{const m=new RegExp('const '+n+'=U2\\.U6\\.'+n+'=(\\[[^\\n]*?\\]);').exec(READ);if(!m)throw new Error('reading 6.3: '+n);return new Function('return '+m[1])()};
const OXF_READ=listOf('OXF'),OXE_READ=listOf('OXE');
const {MOLS,IONS,RX}=RD,molOf=k=>MOLS[k]||IONS[k];
/* the scenes the lesson draws (plan section 4) and the sorter's labels as the plan words them */
const SCENES=['silver','vinegar','copper','halogen','mgo'];
const KIND_WORD={ab:'acid-base',ppt:'precipitation',redox:'redox',none:'none of the three'};
/* an ion key's printed name ("Cu2+" → "Cu²⁺", "NO3-" → "NO₃⁻", "O2-" → "O²⁻") and its formula and charge */
const ionName=k=>{const q=(IONS[k]||{}).q;if(!q)return k;const n=Math.abs(q),base=k.slice(0,k.length-(n>1?String(n).length+1:1));return uni(base)+(n>1?SUP[n]:'')+(q>0?'⁺':'⁻')};
const speciesOf=k=>{const q=(molOf(k)||{}).q||0;if(!q)return {f:k,q:0};const n=Math.abs(q);return {f:k.slice(0,k.length-(n>1?String(n).length+1:1)),q}};
const ION_Q={};Object.keys(IONS).forEach(k=>{if(IONS[k].q)ION_Q[ionName(k)]=IONS[k].q});
/* Cordero 2008 covalent radii (pm); carbon by its bonds (single 76, double 73, triple 69); ions at their atoms' radii */
const COV={H:31,N:71,O:66,Na:166,Mg:141,Cl:102,K:203,Br:120,Cu:132,Ag:145};
const radius=(k,i)=>{const m=molOf(k),e=m.a[i][0];if(e!=='C')return COV[e];const o=Math.max(1,...m.b.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]));return {1:76,2:73,3:69}[o]};
const K3=.968,px=(r,k)=>Math.round(2*r*(k||K3)*10)/10;

/* ---------- oxidation numbers, from the reading's ordered rules (written here; plan section 2) ----------
   The elements' facts the rules need, for every element of the lesson's formulas: group 1 (Li, Na, K) and group 2 (Mg, Ca); the
   metals; the halogens in group order. A value is a fraction {n, d}; v.d > 1 is an average (never shown). */
const G1=new Set(['Li','Na','K']),G2=new Set(['Mg','Ca']),METAL=new Set(['Li','Na','K','Mg','Ca','Al','Fe','Cu','Zn','Ag']),HALS=['F','Cl','Br','I'];
const frac=(n,d)=>{d=d||1;if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d)||1;return {n:n/g,d:d/g}};
const fval=v=>v.n/v.d;
/* sign first, "0" bare (plan section 3: "+5", "−2", "0") */
const ftext=v=>(v.n<0?'−':v.n>0?'+':'')+Math.abs(v.n)+(v.d>1?'/'+v.d:'');
const sgn=x=>(x<0?'−':x>0?'+':'')+Math.abs(x);
/* the rules in their order on one set of counts (order of first appearance) and a charge; null when two or more are left */
function byRules(counts,q){const els=Object.keys(counts),v={},why={};
  if(els.length===1){const e=els[0];if(!q){v[e]=frac(0);why[e]='an element alone'}else if(counts[e]===1){v[e]=frac(q);why[e]='a monatomic ion: its charge'}else{v[e]=frac(q,counts[e]);why[e]='the sum'}return {v,why}}
  if(counts.F){v.F=frac(-1);why.F='F'}
  els.forEach(e=>{if(G1.has(e)){v[e]=frac(1);why[e]='group 1'}else if(G2.has(e)){v[e]=frac(2);why[e]='group 2'}});
  if(counts.H){const metalsOnly=els.filter(e=>e!=='H').every(e=>METAL.has(e));v.H=frac(metalsOnly?-1:1);why.H=metalsOnly?'H with a metal':'H with nonmetals'}
  ['Cl','Br','I'].forEach(h=>{if(!counts[h]||v[h])return;if(counts.O||HALS.slice(0,HALS.indexOf(h)).some(a=>counts[a]))return;v[h]=frac(-1);why[h]='a halogen'});
  const known=()=>els.filter(e=>v[e]).reduce((s,e)=>s+fval(v[e])*counts[e],0);
  let open=els.filter(e=>!v[e]);
  if(open.includes('O')){if(open.length===1){const x=(q-known())/counts.O;if(x===-2||x===-1){v.O=frac(x);why.O=x===-1?'a peroxide':'O'}else return null;return {v,why}}
    v.O=frac(-2);why.O='O';open=open.filter(e=>e!=='O')}
  if(!open.length)return Math.abs(known()-q)<1e-9?{v,why}:null;
  if(open.length===1){const e=open[0];v[e]=frac(Math.round(q-known()),counts[e]);why[e]='the sum';return {v,why}}
  return null}
/* a species' numbers: the rules on the whole formula, else read as a polyatomic ion (POLY, written in brackets or at the end) and the
   rest; {v, why, ion} or null */
function oxNumbers(f,q){q=q||0;const whole=byRules(parse(f),q);if(whole)return Object.assign(whole,{f,q,ion:null});
  for(const [ion,iq] of POLY){let rest=null,k=1;const m=new RegExp('^(.+)\\('+ion+'\\)(\\d*)$').exec(f);
    if(m){rest=m[1];k=m[2]?+m[2]:1}else if(f.length>ion.length&&f.endsWith(ion))rest=f.slice(0,-ion.length);if(!rest)continue;
    const a=byRules(parse(ion),iq),b=byRules(parse(rest),q-iq*k);if(!a||!b)continue;
    if(Object.keys(a.v).some(e=>b.v[e]&&fval(b.v[e])!==fval(a.v[e])))continue;
    return {v:Object.assign({},b.v,a.v),why:Object.assign({},b.why,a.why),f,q,ion}}
  return null}
/* the changes across an equation: per element, the atoms at each number on each side (coefficient × subscript); a number held by more
   atoms on one side than on the other has changed; dir up (oxidized) or down (reduced) */
function oxChanges(e){const E=typeof e==='string'?eqParse(e):e,unknown=[];
  const side=T=>{const m={};T.forEach(t=>{const r=oxNumbers(t.f,0);if(!r){unknown.push(t.f);return}Object.entries(parse(t.f)).forEach(([el,n])=>{const k=ftext(r.v[el]);(m[el]=m[el]||{})[k]=((m[el]||{})[k]||0)+t.c*n})});return m};
  const L=side(E.L),R=side(E.R),out=[],num=k=>{const [a,b]=k.replace('−','-').split('/');return +a/(b?+b:1)};
  orderOf(E).forEach(el=>{if(!L[el]||!R[el])return;const ks=[...new Set(Object.keys(L[el]).concat(Object.keys(R[el])))];
    const from=ks.filter(k=>(L[el][k]||0)>(R[el][k]||0)),to=ks.filter(k=>(R[el][k]||0)>(L[el][k]||0));
    from.forEach(a=>to.forEach(b=>{const up=num(b)>num(a);out.push({el,from:a,to:b,dir:up?'up':'down',word:up?'oxidized':'reduced'})}))});
  return {redox:out.length>0,changes:out,unknown,unchanged:orderOf(E).filter(el=>!out.some(c=>c.el===el))}}
const changeLine=c=>c.el+': '+c.from+' → '+c.to+', '+c.dir+': '+c.word;
const NO_CHANGE='No number changes.';
/* the Setup form of a formula's sum line (the reading's: "N + 3(−2) = −1"): each element in formula order, k(v) for k atoms of a known
   number, the unknown by its symbol; unknown null: the check line, every number filled in */
function setupLine(f,q,unknown){const c=parse(f),r=oxNumbers(f,q);return Object.keys(c).map(el=>{const k=c[el],t=el===unknown?el:ftext(r.v[el]);return k>1?k+'('+t+')':t}).join(' + ')+' = '+sgn(q)}
/* a sum line's arithmetic: the unknown at its number, every term added, equals the charge */
function lineValue(line,f,q){const r=oxNumbers(f,q),[lhs,rhs]=line.split(' = '),n=s=>{s=s.replace('−','-').replace('+','');return +s};
  const val=t=>{const m=/^(\d+)\((.+)\)$/.exec(t),k=m?+m[1]:1,x=m?m[2]:t;return k*(/^[A-Z]/.test(x)?fval(r.v[x]):n(x))};
  return {sum:lhs.split(' + ').reduce((a,t)=>a+val(t),0),charge:n(rhs)}}
/* Fe₂O₃'s line (plan section 4): "3 O: −6. 2 Fe: +6." (the known element's total, then the other's, which balances it) */
function eachLine(f){const c=parse(f),r=oxNumbers(f,0),[a,b]=Object.keys(c),kn=r.why[a]==='the sum'?b:a,un=kn===a?b:a,t=c[kn]*fval(r.v[kn]);return c[kn]+' '+kn+': '+sgn(t)+'. '+c[un]+' '+un+': '+sgn(-t)+'.'}
/* the named average: acetic acid's C (the rules give one number for two different C atoms); no chip may show it */
const AVERAGED=['C2H4O2','CH3COOH','CH3COO','NaCH3COO'];

/* ---------- the kinds: the three questions of the reading's paragraph, in order ("Check the oxidation numbers first. If any number
   changes, it is redox."; then H⁺ from an acid to a base; then a solid from two solutions). The first yes names the kind. ----------
   an acid: a compound whose formula starts with H (not H₂, H₂O, H₂O₂) or holds COOH; a base that takes H⁺: a metal hydroxide, a hydrogen
   carbonate or carbonate, ammonia; a solid from two solutions: every reactant (aq) and some product (s) */
const isAcid=f=>(/^H\d*[A-Z]/.test(f)&&!['H2O','H2O2'].includes(f))||/COOH/.test(f);
const isBase=f=>{const c=parse(f),els=Object.keys(c);return (/OH\)?\d*$/.test(f)&&METAL.has(els[0])&&!/COOH$/.test(f))||/HCO3|CO3$/.test(f)&&METAL.has(els[0])||f==='NH3'};
function kindRowsOf(e){const E=typeof e==='string'?eqParse(e):e,ch=oxChanges(E),L=E.L.map(t=>t.f);
  const q1=ch.redox,q2=L.some(isAcid)&&L.some(isBase),q3=E.L.every(t=>t.st==='(aq)')&&E.R.some(t=>t.st==='(s)');
  const ans=[q1,q2,q3],i=ans.indexOf(true);return {answers:ans.map(b=>b?'yes':'no'),kind:['redox','ab','ppt'][i]||'none',changes:ch.changes}}
const kindOf=e=>kindRowsOf(e).kind;
const sortLabel=e=>{const s=SORT.find(r=>r[0]===e);return s?s[1]:null};

/* ---------- the scenes (plan section 4 rules 1 to 9 and its scene table; report 01) ----------
   The reading's view; k each scene's one scale (px per pm): the deck's 0.968 where the scene fits its room at every key, else the largest
   that fits; the whole-particle moves (pm, the same at every key that uses the place: "r2" the third reactant instance, "p3" the fourth
   product instance); the rigid turns (Euler degrees about x, y, z, about the particle's centroid, before the reading's spin); runits /
   units: the ions of one formula unit, one particle (reactant and product instances); u60: reactant instances that count as one
   particle for the 60 px rule at start (vinegar: Na⁺ and HCO₃⁻, one formula unit of baking soda); whole: the product units are one
   particle at move too (copper: the two Ag atoms of the deposit). halogen, silver and mgo: 6.2's; vinegar: 6.1's moves and turns;
   copper: new (report 01: each Ag⁺ 65 pm out, Cu²⁺ 103 pm up, the deposit's Ag atoms 5 pm inward each, touching) */
const SCN={
  halogen:{view:[-10,14],k:.48,moves:{r1:[291.5,-127,48.4],r2:[465.9,-46.4,90.5],r3:[663.6,-127,188],r4:[838,-46.4,230.1],p0:[291.5,-127,48.4],p1:[448.9,-29,83.1],p2:[663.6,-127,188],p3:[821,-29,222.7],r0:[849.3,142.7,85.8],p4:[233.8,142.7,-22.7]},turns:{r0:[0,0,90],p4:[0,0,90]},runits:[[1,2],[3,4]],units:[[0,1],[2,3]]},
  silver:{view:[-10,14],k:.52,moves:{r0:[466.7,-250.7,59.7],r1:[608.4,-291.4,130.3],r2:[1031.8,-271.1,245.6],r3:[540.2,-209,178.5],p0:[275.7,-0.7,59.7],p3:[270,41,97],p1:[926.7,-291.4,186.4],p2:[1031.8,-271.1,245.6]},turns:{},runits:[[0,1],[2,3]],units:[[0,3],[1,2]]},
  mgo:{view:[-10,14],k:.79,moves:{r0:[-43,13.1,0],r1:[43,-13.1,0],p0:[-73,73.1,0],p1:[-84.5,141.8,0],p2:[73,-73.1,0],p3:[91.2,12.5,0]},turns:{},units:[[0,1],[2,3]]},
  vinegar:{view:[-10,14],k:K3,moves:{r0:[-35,30,0],r2:[150,50,0],p3:[150,50,0]},turns:{r0:[173.7,-42.7,8.1],p0:[173.7,-42.7,8.1],p1:[-14.2,0,0]},u60:[[1,2]]},
  copper:{view:[-10,14],k:.68,moves:{r1:[-65,0,0],r2:[65,0,0],p0:[0,103,0],p1:[5,0,0],p2:[-5,0,0]},turns:{},units:[[1,2]],whole:1}};
const READING_VIEW=[-10,14],KEYS=['start','break','move','form'];
/* the floor of every sphere at every key: 85% of its disc and all of its symbol's ink, but for the named exception: vinegar's acidic H at
   start, behind its O (6.1's named floor, brief 01c item 5 of 6.1; 0.788 measured there and here) */
const FLOOR_EXC=[{scene:'vinegar',key:'start',atom:'0.7 H',disc:.78,ink:1,cite:'6.1\'s named floor (brief 01c item 5 of 6.1), carried over by plan rule 5'}];
const FLOOR={disc:.85,ink:1};
const floorOf=(scene,key,atom)=>FLOOR_EXC.find(x=>x.scene===scene&&x.key===key&&x.atom===atom)||FLOOR;
const floorFails=(scene,key,shares)=>(shares||[]).filter(a=>{const f=floorOf(scene,key,a.atom);return !(a.disc>=f.disc&&a.ink>=f.ink)}).map(a=>({atom:a.atom,disc:a.disc,ink:a.ink,floor:floorOf(scene,key,a.atom).disc}));
/* a rigid turn: rotation matrices about x, then y, then z (degrees) */
const R3={x:a=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]],y:a=>[[Math.cos(a),0,Math.sin(a)],[0,1,0],[-Math.sin(a),0,Math.cos(a)]],
  z:a=>[[Math.cos(a),-Math.sin(a),0],[Math.sin(a),Math.cos(a),0],[0,0,1]]};
const mv=(M,q)=>M.map(r=>r[0]*q[0]+r[1]*q[1]+r[2]*q[2]);
const turn3=(q,t)=>t?['x','y','z'].reduce((v,ax,i)=>mv(R3[ax](t[i]*Math.PI/180),v),q):q;
/* the reading's placement: a particle's atoms about their centroid, turned by spin about y, at its place; the deck's rigid turn first */
const place=(m,at,spin,turn)=>{const n=m.a.length,c=[1,2,3].map(d=>m.a.reduce((s,a)=>s+a[d],0)/n),r=(spin||0)*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return m.a.map(a=>{const q=turn3([a[1]-c[0],a[2]-c[1],a[3]-c[2]],turn);return [q[0]*cs+q[2]*sn+at[0],q[1]+at[1],-q[0]*sn+q[2]*cs+at[2]]})};
const add3=(a,b)=>[a[0]+(b?b[0]:0),a[1]+(b?b[1]:0),a[2]+(b?b[2]:0)];
/* the reading's projection (yaw −view[0], pitch view[1], no perspective) in px at the scale k */
const proj=(p,v,k)=>{const Y=-v[0]*Math.PI/180,P=v[1]*Math.PI/180,x1=p[0]*Math.cos(Y)+p[2]*Math.sin(Y),z1=-p[0]*Math.sin(Y)+p[2]*Math.cos(Y);return [x1*k,-(p[1]*Math.cos(P)-z1*Math.sin(P))*k]};
/* the mirror rule for a whole water on screen: |O–H1| − |O–H2| within 2 px and the two angles to the bisector within 2° */
function mirror(O,H1,H2){const l=H=>Math.hypot(H[0]-O[0],H[1]-O[1]),mx=(H1[0]+H2[0])/2-O[0],my=(H1[1]+H2[1])/2-O[1],
  an=H=>{const a=Math.atan2(H[1]-O[1],H[0]-O[0])-Math.atan2(my,mx);return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*180/Math.PI};
  const dl=Math.abs(l(H1)-l(H2)),da=Math.abs(an(H1)-an(H2));return {dl:Math.round(dl*100)/100,da:Math.round(da*100)/100,ok:dl<=2&&da<=2}}
const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
/* the badges that appear one key before the reading's lab (plan call 5): at break, copper's Cu²⁺ (as its two e⁻ chips leave) and
   vinegar's acetate (with the H⁺ label); each on the product particle of that ion */
const EARLY={copper:'Cu2+',vinegar:'CH3COO-'};
/* everything a scene should be, from the reading: atoms by name (element, radius at start and at form), the start and form positions,
   the map, the kept bonds, the particles per key (start: the reactant particles, a formula unit as one; break: each particle's
   fragments; move: each product particle's fragments, or the product units where whole; form: the product particles, a formula unit as
   one), the 60 px groups at start (u60), the waters, the charges, lab and say; each atom's oxidation number at start and at form */
function sceneWant(name){const X=RX[name],C=SCN[name],atoms={},start={},form={},B0=new Set(),B3=new Set(),reac=[],prod=[],errs=[],qR=[],qP=[];
  X.react.forEach(([k,at,,spin],ri)=>{const m=molOf(k),P=place(m,add3(at,C.moves['r'+ri]),spin,C.turns['r'+ri]),ids=m.a.map((a,ai)=>ri+'.'+ai),s=speciesOf(k),o=oxNumbers(s.f,s.q);
    m.a.forEach((a,ai)=>{atoms[ids[ai]]={el:a[0],pm0:radius(k,ai),ox0:o?fval(o.v[a[0]]):null,k0:k};start[ids[ai]]=P[ai]});m.b.forEach(([i,j])=>B0.add(pk(ids[i],ids[j])));reac.push({k,ids});qR.push(m.q||0)});
  const used={};X.prod.forEach(([k,at,map,spin],pi)=>{const m=molOf(k),P=place(m,add3(at,C.moves['p'+pi]),spin,C.turns['p'+pi]),s=speciesOf(k),o=oxNumbers(s.f,s.q);
    if(map.length!==m.a.length)errs.push(k+': map length');map.forEach((id,ai)=>{if(!atoms[id])errs.push(id+' not a reactant atom');else{if(atoms[id].el!==m.a[ai][0])errs.push(id+' changes element');atoms[id].pm3=radius(k,ai);atoms[id].ox3=o?fval(o.v[m.a[ai][0]]):null;atoms[id].k3=k}
      used[id]=(used[id]||0)+1;form[id]=P[ai]});m.b.forEach(([i,j])=>B3.add(pk(map[i],map[j])));prod.push({k,ids:map.slice()});qP.push(m.q||0)});
  Object.keys(atoms).forEach(id=>{if(!used[id])errs.push(id+' lost');else if(used[id]>1)errs.push(id+' repeated')});
  const kept=new Set([...B0].filter(b=>B3.has(b)));
  const frags=ids=>{const par={};ids.forEach(i=>par[i]=i);const f=i=>par[i]===i?i:(par[i]=f(par[i]));kept.forEach(b=>{const [i,j]=b.split('|');if(ids.includes(i)&&ids.includes(j))par[f(i)]=f(j)});
    const g={};ids.forEach(i=>{const r=f(i);(g[r]=g[r]||[]).push(i)});return Object.values(g)};
  const groups=(list,U)=>{const us=(U||[]).map(u=>[].concat(...u.map(n=>list[n].ids)));return us.concat(list.filter((I,n)=>!(U||[]).some(u=>u.includes(n))).map(I=>I.ids))};
  const rU=groups(reac,C.runits),pU=groups(prod,C.units),r60=groups(reac,(C.runits||[]).concat(C.u60||[]));
  const brk=[].concat(...rU.map(ids=>reac.filter(I=>I.ids.every(i=>ids.includes(i))).length>1?[ids]:frags(ids))),
    mov=C.whole?pU:[].concat(...pU.map(ids=>[].concat(...prod.filter(I=>I.ids.every(i=>ids.includes(i))).map(I=>frags(I.ids)))));
  const waters={start:reac.filter(I=>I.k==='H2O').map(I=>I.ids),form:prod.filter(I=>I.k==='H2O').map(I=>I.ids)};
  return {atoms,start,form,waters,map:X.prod.map(([k,,map])=>[k,map]),kept:[...kept],broken:[...B0].filter(b=>!kept.has(b)),made:[...B3].filter(b=>!kept.has(b)),errs,
    particles:{start:rU,break:brk,move:mov,form:pU},p60:{start:r60,form:pU},reac,prod,charge:{react:qR.reduce((a,b)=>a+b,0),prod:qP.reduce((a,b)=>a+b,0)},lab:X.lab||[{},{},{},{}],say:X.say,eq:X.eq}}
/* the smallest screen gap between particles at a key, from positions (pm), each atom at its radius at that key */
function gapOf(pos,atoms,parts,view,k,key){const r=i=>(key==='move'||key==='form')&&atoms[i].pm3?atoms[i].pm3:atoms[i].pm0;let min=Infinity,who='';
  for(let a=0;a<parts.length;a++)for(let b=a+1;b<parts.length;b++)for(const i of parts[a])for(const j of parts[b]){
    const A=proj(pos[i],view,k),B=proj(pos[j],view,k),g=Math.hypot(A[0]-B[0],A[1]-B[1])-(r(i)+r(j))*k;if(g<min){min=g;who=i+' / '+j}}return {min:Math.round(min*10)/10,who}}
/* the badges a key must carry: one per ion particle (reactant ions at start and break, product ions at move and form), its printed name,
   and at break the early badge of plan call 5 */
function badgesWant(name,ki){const W=sceneWant(name),L=ki<2?W.reac:W.prod,out=L.filter(I=>(IONS[I.k]||{}).q).map(I=>({text:ionName(I.k),particle:I.ids.slice().sort()}));
  if(ki===1&&EARLY[name]){const I=W.prod.find(p=>p.k===EARLY[name]);out.push({text:ionName(I.k),particle:I.ids.slice().sort(),early:true})}return out}
/* the reading's lab at a key: an ion's name on its atom's particle; a neutral atom's name with no badge on it */
function labCheck(name,ki,badges){const bad=[],lab=(RX[name].lab||[])[ki]||{};
  Object.entries(lab).forEach(([id,t])=>{const b=(badges||[]).find(x=>x.particle.includes(id));if(/[⁺⁻]/.test(t)){if(!b||b.text!==t)bad.push(id+' should carry '+t+(b?', carries '+b.text:''))}else if(b)bad.push(id+' is '+t+' (no charge) but carries '+b.text)});return bad}
/* the e⁻ chips a scene must carry (plan rule 9), from the oxidation numbers: an atom whose number goes up by n gives n chips, one whose
   number goes down by n takes n; a chip leaves in the segment whose caption says the atom gives or loses electrons and arrives in the
   segment whose caption says it gains or takes them (or "gives … to"); segment s runs from key s to key s + 1 */
function chipsWant(name){const W=sceneWant(name);if(name==='vinegar')return {give:{},take:{},leave:null,arrive:null,n:0};const give={},take={};
  Object.entries(W.atoms).forEach(([id,a])=>{const d=a.ox3-a.ox0;if(d>0)give[id]=d;else if(d<0)take[id]=-d});
  const seg=re=>{const i=W.say.findIndex((t,j)=>j>0&&re.test(t));return i<1?null:i-1};
  return {give,take,leave:seg(/\b(gives|loses)\b[^.]*\belectrons?\b/),arrive:seg(/\b(gains|takes)\b[^.]*\belectrons?\b|\bgives\b[^.]*\belectrons?\b[^.]*\bto\b/),n:Object.values(give).reduce((a,b)=>a+b,0)}}
function chipCheck(name,spec){const W=chipsWant(name),bad=[],g={},t={};(spec||[]).forEach(c=>{g[c.from]=(g[c.from]||0)+1;t[c.to]=(t[c.to]||0)+1;
    if(c.leave!==W.leave)bad.push('a chip from '+c.from+' leaves in segment '+c.leave+', the captions say '+W.leave);if(c.arrive!==W.arrive)bad.push('a chip to '+c.to+' arrives in segment '+c.arrive+', the captions say '+W.arrive)});
  if(!eq(Object.entries(g).sort(),Object.entries(W.give).sort()))bad.push('givers '+JSON.stringify(g)+', the numbers give '+JSON.stringify(W.give));
  if(!eq(Object.entries(t).sort(),Object.entries(W.take).sort()))bad.push('takers '+JSON.stringify(t)+', the numbers give '+JSON.stringify(W.take));
  if((spec||[]).length!==W.n)bad.push((spec||[]).length+' chips, the numbers move '+W.n+' electrons');return bad}
/* the H⁺ that leaves the acid (vinegar): the acid's H atom that ends in the water */
function hPlusAtom(name){const W=sceneWant(name),acid=W.reac.find(I=>isAcid(I.k==='C2H4O2'?'CH3COOH':I.k)),w=W.prod.find(I=>I.k==='H2O');if(!acid||!w)return null;
  const id=acid.ids.find(i=>W.atoms[i].el==='H'&&w.ids.includes(i));return id?id+' H':null}
/* the badge-gap rule (6.2's brief 01a item 4): a charge badge reads as its own particle's when its disc's gap to the particle's nearest
   sphere is at most one third of its gap to any other sphere. discs: the badge discs as painted (the layout instrument's records, in
   paint order, which is sc.badges' order); spheres: this file's projection of sc.atoms about the drawn scene origin */
const BADGE_GAP=1/3;
function badgeGaps(sc,discs){const o=sc.placed||{ox:0,oy:0},r1=v=>Math.round(v*10)/10;
  const P=sc.atoms.map(a=>{const q=proj(a.pos,sc.view,sc.scale);return {name:a.name,x:o.ox+q[0],y:o.oy+q[1],r:a.px/2}});
  return (sc.badges||[]).map((b,i)=>{const d=(discs||[])[i],id=b.text+' ('+b.particle.join(' ')+')';
    if(!d)return {badge:b.text,particle:b.particle.join(' '),id,own:null,other:null,nearest:null,ratio:null,pass:false,missing:true};
    const g=p=>Math.hypot(d.cx-p.x,d.cy-p.y)-p.r-d.r,go=Math.min(...P.filter(p=>b.particle.includes(p.name)).map(g)),
      oth=P.filter(p=>!b.particle.includes(p.name)).map(p=>({n:p.name,g:g(p)})).sort((a,c)=>a.g-c.g),gt=oth.length?oth[0].g:Infinity;
    return {badge:b.text,particle:b.particle.join(' '),id,own:r1(go),other:isFinite(gt)?r1(gt):null,nearest:oth.length?oth[0].n:null,ratio:isFinite(gt)?+(go/gt).toFixed(2):0,pass:go>=0&&go<=gt*BADGE_GAP}})}
/* badge clearance (6.2's slide 9 item): in the scenes with unit badges (halogen, silver, mgo), every badge's disc edge 24 px or more from
   every sphere outside its own ion */
const BADGE_CLEAR=24;
const badgeClear=(sc,discs)=>badgeGaps(sc,discs).map(b=>({badge:b.badge,particle:b.particle,clear:b.other,nearest:b.nearest,pass:!b.missing&&b.other!=null&&b.other>=BADGE_CLEAR}));
/* 6.2's brief 02a items 2 and 3: each ionic compound reads as one unit (halogen, silver, mgo; copied with the scenes): the units are the
   brief's pairs; each ion's badge on top of it, over its centre (2 px), touching it (-0.5 to 2.5 px); a unit's two badges level (2 px);
   the gap inside a unit smaller than every gap to another particle, 12 px or more where the unit is dissolved (AgCl and MgO, solids, keep
   the reading's 277 pm and 211 pm); at start and form every unit 60 px or more from every other particle */
const UNIT_WANT={halogen:[[['K+','Br-'],['K+','Br-']],[['K+','Cl-'],['K+','Cl-']]],silver:[[['Ag+','NO3-'],['Na+','Cl-']],[['Ag+','Cl-'],['Na+','NO3-']]],mgo:[[],[['Mg2+','O2-'],['Mg2+','O2-']]]};
const SOLID_UNIT={'Ag+|Cl-':277,'Mg2+|O2-':211};
function unitCheck(sc,discs,name,key){const bad=[],W=sceneWant(name),C=SCN[name],ki=KEYS.indexOf(key),r1=v=>Math.round(v*10)/10;if(!sc)return ['no scene'];
  const list=ki<2?W.reac:W.prod,U=(ki<2?C.runits:C.units)||[],units=U.map(u=>u.map(n=>list[n])),srt=a=>a.slice().sort();
  const kinds=units.map(u=>srt(u.map(I=>I.k)).join('+')).sort(),want=UNIT_WANT[name][ki<2?0:1].map(u=>srt(u).join('+')).sort();
  if(!eq(kinds,want))bad.push('units '+kinds.join(', ')+' not '+want.join(', '));
  const ids=units.map(u=>srt([].concat(...u.map(I=>I.ids))).join(' ')).sort(),got=(sc.units||[]).map(u=>srt(u).join(' ')).sort();
  if(!eq(ids,got))bad.push('the sim\'s units '+JSON.stringify(sc.units)+' not '+JSON.stringify(ids));
  const o=sc.placed||{ox:0,oy:0},P={};sc.atoms.forEach(a=>{const q=proj(a.pos,sc.view,sc.scale);P[a.name]={x:o.ox+q[0],y:o.oy+q[1],r:a.px/2,pos:a.pos}});
  const gap=(A,B)=>Math.min(...[].concat(...A.map(i=>B.map(j=>Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y)-P[i].r-P[j].r))));
  const out=[];units.forEach(u=>{const all=[].concat(...u.map(I=>I.ids)),rest=Object.keys(P).filter(n=>!all.includes(n)),nm=u.map(I=>ionName(I.k)).join(' ');
    const D=u.map(I=>{const i=(sc.badges||[]).findIndex(b=>eq(srt(b.particle),srt(I.ids))),d=(discs||[])[i];if(!d){bad.push(nm+': no badge drawn for '+I.k);return null}
      const cx=I.ids.reduce((a,n)=>a+P[n].x,0)/I.ids.length,top=Math.min(...I.ids.map(n=>P[n].y)),touch=Math.min(...I.ids.map(n=>Math.hypot(d.cx-P[n].x,d.cy-P[n].y)-P[n].r-d.r));
      if(!(Math.abs(d.cx-cx)<=2&&d.cy<top))bad.push(nm+': the '+ionName(I.k)+' badge is not on top of its ion ('+r1(d.cx-cx)+' px off its centre)');
      if(!(touch>=-.5&&touch<=2.5))bad.push(nm+': the '+ionName(I.k)+' badge does not touch its ion (gap '+r1(touch)+' px)');return d});
    if(D[0]&&D[1]&&!(Math.abs(D[0].cy-D[1].cy)<=2))bad.push(nm+': badges '+r1(Math.abs(D[0].cy-D[1].cy))+' px apart in height');
    const inU=gap(u[0].ids,u[1].ids),oth=rest.length?gap(all,rest):Infinity,solid=SOLID_UNIT[srt(u.map(I=>I.k)).join('|')];
    if(!(inU<oth))bad.push(nm+': its ions '+r1(inU)+' px apart, '+r1(oth)+' px from another particle');
    if(solid){const a=P[u[0].ids[0]].pos,b=P[u[1].ids[0]].pos,dd=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(key==='form'&&Math.abs(dd-solid)>.5)bad.push(nm+': '+r1(dd)+' pm apart, the reading\'s '+solid)}
    else if(!(inU>=12))bad.push(nm+': its ions '+r1(inU)+' px apart (12 or more)');
    if((key==='start'||key==='form')&&!(oth>=60))bad.push(nm+': '+r1(oth)+' px from another particle at '+key+' (60 or more)');
    out.push({unit:nm,inU:r1(inU),other:r1(oth),level:D[0]&&D[1]?r1(Math.abs(D[0].cy-D[1].cy)):null})});
  bad.units=out;return bad}
/* the charge at a key from what is drawn there: the badges (their printed charges), the e⁻ chips at rest (−1 each), the H⁺ label (+1) */
function chargeAt(sc,marks){const b=(sc.badges||[]).reduce((a,x)=>a+(ION_Q[x.text]||NaN),0),c=-((marks&&marks.chips)||[]).length,l=marks&&marks.label?1:0;return {badges:b,chips:c,label:l,total:b+c+l}}
/* the tally of the atoms a scene draws (plan rule 1), by element, left at start and right at form, in the equation's order */
function drawnTally(name){const W=sceneWant(name),E=eqParse(W.eq),els=orderOf(E).filter(e=>Object.values(W.atoms).some(a=>a.el===e)),n={};
  Object.values(W.atoms).forEach(a=>{n[a.el]=(n[a.el]||0)+1});return els.map(s=>({s,l:n[s],r:n[s],mark:'='}))}
/* a scene's meta (sims-63 sceneFacts) against the reading and the rules of A2: [] when every fact holds */
function sceneCheck(sc,name,key){const W=sceneWant(name),C=SCN[name],bad=[].concat(W.errs),ki=KEYS.indexOf(key);if(!sc)return ['no scene'];
  if(sc.scene!==name)bad.push('scene '+sc.scene);if(sc.key!==key)bad.push('key '+sc.key+' not '+key);
  if(!eq(sc.view,C.view)||!eq(C.view,READING_VIEW))bad.push('view '+JSON.stringify(sc.view));
  if(sc.scale!==C.k)bad.push('scale '+sc.scale+' not '+C.k);
  const norm=o=>JSON.stringify(Object.keys(o||{}).sort().map(k=>[k,o[k]]));
  if(norm(sc.moves)!==norm(C.moves))bad.push('moves '+JSON.stringify(sc.moves));if(norm(sc.turns)!==norm(C.turns))bad.push('turns '+JSON.stringify(sc.turns));
  if(sc.errs&&sc.errs.length)bad.push('sim errors: '+sc.errs.join('; '));if(!eq(sc.map,W.map))bad.push('atom map differs from the reading');
  if(sc.eq!==W.eq)bad.push('equation '+sc.eq);if(sc.say!==W.say[ki])bad.push('caption is not the reading\'s say['+ki+']');
  const pos={};sc.atoms.forEach(a=>{pos[a.name]=a.pos;const w=W.atoms[a.name];if(!w){bad.push('atom '+a.name+' not in the reading');return}
    const pm=ki>=2&&w.pm3?w.pm3:w.pm0;if(a.el!==w.el)bad.push(a.name+' element '+a.el);if(a.pm!==pm)bad.push(a.name+' radius '+a.pm+' pm, Cordero '+pm);if(a.px!==px(pm,C.k)||a.px<60)bad.push(a.name+' diameter '+a.px+' px')});
  if(sc.atoms.length!==Object.keys(W.atoms).length)bad.push(sc.atoms.length+' atoms, the reading has '+Object.keys(W.atoms).length);
  const near=(a,b,t)=>!!a&&Math.max(...[0,1,2].map(d=>Math.abs(a[d]-b[d])))<=(t||.06);
  /* start and form: the reading's positions plus the reported moves and turns; break and move: each fragment a translation of its start
     (break) or form (move) positions; where no bond breaks and none forms (silver, copper) break holds the start places, and move holds
     the form places where the products move as whole units (copper); silver's two ions are separate fragments at move, spread from
     their form places by 1 pm or less to keep the 12 px gap between particles (the formula unit closes at form) */
  const R=key==='start'||key==='break'?W.start:W.form,none=!W.broken.length&&!W.made.length,exact=key==='start'||key==='form'||none&&(key==='break'||C.whole);
  if(exact)Object.keys(R).forEach(id=>{if(!near(pos[id],R[id].map(v=>Math.round(v*10)/10)))bad.push(id+' at '+JSON.stringify(pos[id])+' not '+JSON.stringify(R[id].map(v=>+v.toFixed(1))))});
  else W.particles[key].forEach(fr=>{const d=[0,1,2].map(q=>pos[fr[0]][q]-R[fr[0]][q]);fr.forEach(id=>{if(!near(pos[id],add3(R[id],d),.11))bad.push('fragment of '+fr[0]+' not rigid at '+id)});
    if(none&&Math.hypot(...d)>1.0001)bad.push('fragment of '+fr[0]+' spread '+Math.hypot(...d).toFixed(2)+' pm from its form place')});
  const g=gapOf(pos,W.atoms,W.particles[key],C.view,C.k,key);if(!(g.min>=12))bad.push('particles '+g.min+' px apart ('+g.who+')');
  if(Math.abs(g.min-sc.gap.min)>.3)bad.push('reported gap '+sc.gap.min+', recomputed '+g.min);
  if(key==='start'||key==='form'){const g6=gapOf(pos,W.atoms,W.p60[key],C.view,C.k,key);if(!(g6.min>=60))bad.push('separate particles '+g6.min+' px apart at '+key+' (60 or more; '+g6.who+')');
    if(!sc.gap60||Math.abs(sc.gap60.min-g6.min)>.3)bad.push('reported 60 px gap '+JSON.stringify(sc.gap60)+', recomputed '+g6.min)}
  if((sc.shares||[]).length!==sc.atoms.length)bad.push((sc.shares||[]).length+' visible shares reported for '+sc.atoms.length+' spheres');
  const ff=floorFails(name,key,sc.shares);if(ff.length)bad.push('spheres under their floor: '+ff.map(a=>a.atom+' disc '+a.disc+' (floor '+a.floor+'), ink '+a.ink).join('; '));
  const ws=(W.waters[key]||[]).map(ids=>mirror(...ids.map(i=>proj(pos[i],C.view,C.k))));ws.forEach((w,i)=>{if(!w.ok)bad.push('water '+W.waters[key][i].join(' ')+' off its mirror: '+w.dl+' px, '+w.da+'°')});
  if((sc.waters||[]).length!==ws.length)bad.push((sc.waters||[]).length+' waters reported, '+ws.length+' whole at '+key);
  if(!(sc.placed&&sc.placed.minDiam>=60))bad.push('a drawn sphere under 60 px');
  const want=badgesWant(name,ki).map(b=>b.text+' '+b.particle.join(',')).sort(),got=(sc.badges||[]).map(b=>b.text+' '+b.particle.slice().sort().join(',')).sort();
  if(!eq(want,got))bad.push('badges '+got.join('; ')+' not '+want.join('; '));
  labCheck(name,ki,sc.badges).forEach(x=>bad.push('lab: '+x));
  if(!tallyEq(sc.tally,tally(W.eq)))bad.push('tally '+JSON.stringify(sc.tally));
  /* copper (plan call 8): the deposit's two Ag atoms touch at form (290 pm apart, two Ag radii) */
  if(name==='copper'&&key==='form'){const a=pos['1.0'],b=pos['2.0'],d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(Math.abs(d-2*COV.Ag)>.5)bad.push('the deposit\'s Ag atoms '+d.toFixed(1)+' pm apart, not touching ('+2*COV.Ag+')')}
  return bad}

/* ---------- motion (6.1's and 6.2's motionRun, copied; the e⁻ chips sampled too) ----------
   the regrouping tweens sampled at 60 Hz: a page of its own with reduced motion off and the page's clock under the test's control; every
   Deck.spheres call on the canvas of the job records the drawn sphere centres (px on the slide) at the page's clock, and every "e⁻" the
   canvas writes records the chip's centre (its text's anchor) in the same paint, in the painter's own px (the canvas's
   transform divided out: the chips are drawn under the painter's base scale only, as the spheres' centres are reported). Each job: prep, a page function (string) that brings
   the animation to rest at the key before and returns the host id; press, a page function that makes the press; ms, how long to run
   after the press. The page's animation frames come every 16 ms. */
async function motionRun(browser,deck,jobs,o){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:o&&o.reduced?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.clock.install({time:0});await page.goto('file://'+deck);
  await page.clock.pauseAt(await page.evaluate(()=>Date.now())+500);await page.clock.runFor(1500);
  await page.evaluate(()=>{const o=Deck.spheres;Deck.spheres=function(g){const P=o.apply(this,arguments),r=window.__rec;if(r&&g.ctx.canvas===r.cv){const t=performance.now(),L=r.frames[r.frames.length-1];
    const xy=P.map(q=>[q.x,q.y,q.r]);if(L&&L.paint===r.paint)L.P=L.P.concat(xy);else r.frames.push({t,paint:r.paint,P:xy})}return P};
    const ft=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(s,x,y){const r=window.__rec;
      if(r&&this.canvas===r.cv&&s==='e⁻'){const T=this.getTransform(),q=T.transformPoint(new DOMPoint(x,y)),L=r.chips[r.chips.length-1],c=[q.x/T.a,q.y/T.d,0];
        if(L&&L.paint===r.paint)L.P.push(c);else r.chips.push({t:performance.now(),paint:r.paint,P:[c]})}return ft.apply(this,arguments)}});
  const out=[];
  for(const j of jobs){const host=await page.evaluate(j.prep);await page.clock.runFor(600);
    await page.evaluate(host=>{const cv=document.getElementById(host).querySelector('canvas'),c=cv.getContext('2d');window.__rec={cv,frames:[],chips:[],paint:0};
      if(!c.__wrapped){const o=c.clearRect;c.clearRect=function(){if(window.__rec&&window.__rec.cv===cv)window.__rec.paint++;return o.apply(this,arguments)};c.__wrapped=1}window.__t0=performance.now();Deck.sims[host].redraw()},host);
    await page.evaluate(j.press);await page.clock.runFor(j.ms);
    const r=await page.evaluate(()=>{const o={t0:window.__t0,frames:window.__rec.frames,chips:window.__rec.chips,paints:window.__rec.paint};window.__rec=null;return o});
    const F=r.frames.map(f=>({t:f.t-r.t0,P:f.P})),st=motionStats(F),A=F[0],Z=F[F.length-1];st.overlap=overlapRule(F);if(j.keep)st.F=F;
    const CF=r.chips.map(f=>({t:f.t-r.t0,P:f.P}));st.chips=CF.length?motionStats(CF):null;st.chipFrames=CF.length;
    st.endsAt=A&&Z&&A.P.length===Z.P.length?Math.round(Math.max(...Z.P.map((p,i)=>Math.hypot(p[0]-A.P[i][0],p[1]-A.P[i][1])))*100)/100:null;
    out.push(Object.assign({name:j.name,meta:j.meta?await page.evaluate(j.meta):null},st))}
  await ctx.close();return {out,errors}}
/* speeds between consecutive frames (the fastest sphere, px/s); runs of motion between rests; the speed in the first and last frame of
   each run; jumps: a change with no time between two paints; snaps: a step more than twice the one before plus 3 px */
function motionStats(F){const v=[],jumps=[];for(let k=1;k<F.length;k++){const dt=F[k].t-F[k-1].t;if(F[k].P.length!==F[k-1].P.length)continue;
    let d=0;F[k].P.forEach((p,i)=>{d=Math.max(d,Math.hypot(p[0]-F[k-1].P[i][0],p[1]-F[k-1].P[i][1]))});if(dt<=0){if(d>1e-4)jumps.push({t:F[k].t,d:Math.round(d*10)/10});continue}v.push({a:F[k-1].t,b:F[k].t,dt,d,v:d/dt*1000})}
  const snaps=v.filter((x,i)=>i&&x.d/x.dt*16>2*v[i-1].d/v[i-1].dt*16+3).map(x=>({t:Math.round(x.a),d:Math.round(x.d*10)/10}));
  const runs=[];let cur=null;v.forEach(x=>{if(x.d>1e-4){if(!cur)runs.push(cur={from:x.a,to:x.b,peak:0,first:x.v,last:x.v,path:0});cur.to=x.b;cur.peak=Math.max(cur.peak,x.v);cur.last=x.v;cur.path+=x.d}else cur=null});
  const dts=v.map(x=>x.dt).sort((a,b)=>a-b);
  return {jumps,snaps,frames:F.length,dt:dts.length?dts[dts.length>>1]:null,peak:Math.round(Math.max(0,...v.map(x=>x.v))*10)/10,maxStep:Math.round(Math.max(0,...v.map(x=>x.d))*10)/10,
    runs:runs.map(r=>({start:Math.round(r.from),ms:Math.round(r.to-r.from),peak:Math.round(r.peak*10)/10,first:Math.round(r.first*10)/10,last:Math.round(r.last*10)/10,path:Math.round(r.path*10)/10})),
    rests:runs.slice(1).map((r,i)=>Math.round(r.from-runs[i].to))}}
/* the overlap rule on sampled frames: within each run of motion, for every pair of spheres, overlap = r₁ + r₂ − d no more than the larger
   of 0 and the pair's overlap at the two keys, plus 1 px */
function overlapRule(F){const runs=[];let a=null;
  for(let k=1;k<F.length;k++){if(F[k].P.length!==F[k-1].P.length){a=null;continue}const d=Math.max(0,...F[k].P.map((p,i)=>Math.hypot(p[0]-F[k-1].P[i][0],p[1]-F[k-1].P[i][1])));
    if(d>1e-4){if(a==null)a=k-1}else if(a!=null){runs.push([a,k-1]);a=null}}if(a!=null)runs.push([a,F.length-1]);
  const out={worst:null,breaks:[],runs:[]};
  runs.forEach(([s,e])=>{const A=F[s].P,B=F[e].P,n=A.length;let w=-Infinity;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const ov=P=>P[i][2]+P[j][2]-Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]),m=Math.max(0,ov(A),ov(B));let pw=-Infinity,po=-Infinity,pt=0;
      for(let k=s;k<=e;k++){const o=ov(F[k].P),x=o-m;if(x>pw){pw=x;po=o;pt=F[k].t}}if(pw>w)w=pw;
      if(pw>1)out.breaks.push({pair:[i,j],t:Math.round(pt),overlap:Math.round(po*10)/10,keys:Math.round(m*10)/10,excess:Math.round(pw*10)/10})}
    out.runs.push({from:Math.round(F[s].t),to:Math.round(F[e].t),worst:Math.round(w*100)/100});out.worst=out.worst==null?w:Math.max(out.worst,w)});
  out.worst=out.worst==null?null:Math.round(out.worst*100)/100;return out}
/* a run with a press in it: no jump and no snap; every run 1.0 s or more, eased (20 px/s or less leaving and reaching its keys), 400 px/s
   or less; rests of 0.3 s or more between runs; the overlap rule */
function pressCheck(s){const bad=[];if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.snaps.length)bad.push('snaps '+JSON.stringify(s.snaps));
  s.runs.forEach((r,i)=>{if(!(r.ms>=1000-34))bad.push('run '+i+' moves '+r.ms+' ms');if(!(r.first<=20&&r.last<=20))bad.push('run '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
/* a sampled regroup against its meta motion (segs, rest): one run per segment, each 1.0 s or more and within two frames of its schedule,
   peak 400 px/s or less, 20 px/s or less at each key, the rests 0.3 s or more */
function motionCheck(s,M){const bad=[];if(!M||!M.segs)return ['no motion reported'];
  if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.runs.length!==M.segs.length)bad.push(s.runs.length+' runs of motion, '+M.segs.length+' segments');
  s.runs.forEach((r,i)=>{const g=M.segs[i];if(!(r.ms>=1000-34))bad.push('segment '+i+' moves '+r.ms+' ms');if(g&&Math.abs(r.ms-g.ms)>34)bad.push('segment '+i+' '+r.ms+' ms, scheduled '+g.ms);
    if(!(r.first<=20&&r.last<=20))bad.push('segment '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  M.segs.forEach((g,i)=>{if(!(g.ms>=1000))bad.push('scheduled segment '+i+' '+g.ms+' ms')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(M.segs.length>1&&M.rest!==300)bad.push('rest '+M.rest);
  if(!M.segs.length)return bad;   // a key with no motion (silver's break: no bond breaks)
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
/* entering a scene (a frame whose stage is a scene key, reached from another stage, another scene or Back) shows that key from its
   first paint and holds it: at each of ENTRY_AT ms after the press every sphere within ENTRY_TOL px of where it rests; no run of motion */
const ENTRY_AT=[0,50,100,200,400],ENTRY_TOL=.5;
function entryCheck(o){const F=(o.F||[]).filter(f=>f.P.length),Z=F[F.length-1],bad=[];if(!Z)return {bad:['no scene drawn in '+(o.F||[]).length+' paints'],samples:[]};
  const samples=ENTRY_AT.map(T=>{const fr=F.filter(f=>f.t<=T+.5).pop();if(!fr)return {t:T,drawn:false,dev:null};
    const dev=fr.P.length!==Z.P.length?Infinity:Math.max(...fr.P.map((q,i)=>Math.hypot(q[0]-Z.P[i][0],q[1]-Z.P[i][1])));return {t:T,paint:Math.round(fr.t),drawn:true,dev:Math.round(dev*100)/100}});
  samples.forEach(x=>{if(!x.drawn)bad.push(x.t+' ms: the scene is not drawn yet');else if(!(x.dev<=ENTRY_TOL))bad.push(x.t+' ms: a sphere '+x.dev+' px from its place at the key')});
  if(o.runs.length)bad.push(o.runs.length+' run(s) of motion '+JSON.stringify(o.runs.map(r=>({start:r.start,ms:r.ms,path:r.path}))));
  return {bad,samples}}
/* a reported schedule (meta motion): n segments, key to key, each 1.0 s or more at 400 px/s or less, 0.3 s rests between, the total */
function scheduleCheck(M,n){const bad=[];if(!M||!M.segs)return ['no schedule reported'];if(M.segs.length!==n)bad.push(M.segs.length+' segments, not '+n);let t=0;
  M.segs.forEach((g,i)=>{if(i)t+=M.rest;if(g.t0!==t)bad.push('segment '+i+' starts at '+g.t0);if(Math.abs(g.k1-g.k0)!==1)bad.push('segment '+i+' spans '+g.k0+' to '+g.k1);
    if(!(g.ms>=1000))bad.push('segment '+i+' '+g.ms+' ms');if(!(g.peak<=400&&g.peak>=g.path/g.ms*1000-.1))bad.push('segment '+i+' peak '+g.peak+' px/s, path '+g.path+' px in '+g.ms+' ms');t+=g.ms});
  if(n>1&&M.rest!==300)bad.push('rest '+M.rest);if(M.total!==t)bad.push('total '+M.total);return bad}
/* WCAG contrast of two #rrggbb colors */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel margin (5.3's rule): every recorded label and shape 12 px or more inside the inner edge of the panel's 2 px border; the
   panel is the first shape of the paint */
const PANEL63=`window.__panel63=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the words no canvas text of the lesson may hold (the teacher's word: no mass, molar mass, mole or gram; no "Unit 5") */
const NO_TERMS=/(?<!\p{L})(?:mol|moles?|grams?|mass(?:es)?)(?!\p{L})|molar|g\/mol|avogadro|unit 5/iu;

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]]; scratch-check.js asserts them
   on the bench and chem.js on the deck ---------- */
const tidy=t=>t.replace(/[\s ]+\(/g,'(');
const has=(m,t)=>(m.texts||[]).includes(t);
const digit=t=>/[0-9]/.test(t);
/* movers (the hook, no chemistry, no number): the kids drawn, who holds what, the start pictures equal to their play stage at k = 0 */
const MVW={'ball/start':{kids:'AB',holds:{ball:'A'},play:'ball/pass'},'ball/pass':{kids:'AB',holds:{ball:'B'}},
  'pair/start':{kids:'CDEF',holds:{pair:[],standing:['C','D','E','F']},play:'pair/sit'},'pair/sit':{kids:'CDEF',holds:{pair:['C','D'],standing:['E','F']}},
  'coins/start':{kids:'GHI',holds:{coins:{G:2,H:0,I:0}},play:'coins/give'},'coins/give':{kids:'GHI',holds:{coins:{G:0,H:1,I:1}}},
  all:{kids:'ABCDEFGHI',holds:{ball:'B',pair:['C','D'],coins:{G:0,H:1,I:1}},chips:['a ball','a pair sits','coins']}};
const MV_KID=100;
const mover=st=>['movers',st,m=>{const W=MVW[st],d=m.drawn||{},bad=[],K=(d.kids||[]).map(k=>k.kid).sort().join('');
  if(K!==W.kids)bad.push('kids '+K);if(!eq(m.holds,W.holds))bad.push('holds '+JSON.stringify(m.holds));
  const h=W.holds;if(h.ball&&(!d.ball||d.ball.who!==h.ball))bad.push('the drawn ball with '+(d.ball&&d.ball.who));
  if(h.coins){const n={G:0,H:0,I:0};(d.coins||[]).forEach(c=>{n[c.who]=(n[c.who]||0)+1});if(!eq(n,h.coins))bad.push('the drawn coins '+JSON.stringify(n))}
  if(h.pair){const sit=(d.kids||[]).filter(k=>k.sit).map(k=>k.kid).sort();if(!eq(sit,h.pair.slice().sort()))bad.push('sitting '+sit.join(''));
    if(h.pair.length){const [c,e]=h.pair.map(L=>d.kids.find(k=>k.kid===L).x);if(!(Math.abs(c-e)<=150))bad.push('C and D '+Math.abs(c-e)+' px apart: not together')}}
  const kidH=Math.min(...(d.kids||[]).map(k=>Math.round(258*k.z)));if(!(kidH>=MV_KID))bad.push('a kid '+kidH+' px tall');
  if(!eq(m.chips,W.chips||[])||!eq(d.chips||[],W.chips||[]))bad.push('chips '+JSON.stringify(m.chips));
  const want=(W.chips||[]).concat(W.kids.split('')).sort();if(!eq((m.texts||[]).slice().sort(),want))bad.push('texts '+JSON.stringify(m.texts));
  if((m.texts||[]).some(digit))bad.push('a number drawn');
  if(W.play){if(!m.start||m.play!==W.play||!m.k0)bad.push('start '+m.start+' '+m.play);else if(!eq(m.k0,{kids:d.kids,ball:d.ball,coins:d.coins}))bad.push('the start picture differs from '+W.play+' at k = 0')}
  else if(m.start)bad.push('a play stage marked start');
  return [`movers ${st}: kids ${W.kids.split('').join(', ')} (${kidH} px tall or more), ${JSON.stringify(W.holds)}${W.chips?', the chips "'+W.chips.join('", "')+'"':''}; letters${W.chips?' and the chips':''} only, no number${W.play?'; at rest: the picture of '+W.play+' at k = 0':''}`,
    !bad.length,bad]}];
/* beakers: what is drawn per stage, the labels (the reading's "see" lines, cut), the kind labels (the classifier on the beaker's
   reaction, the reading's box words), the badges (plan section 7; s1 none: its subject was shown with its badges on the same slide, B7) */
const SN='Silver nitrate stains skin: gloves and eye protection.',EYE='Class activity: wear eye protection.';
const BK_KIND={ab:'H⁺ moves: acid-base',ppt:'ions meet, a solid forms: precipitation',redox:'electrons move: redox'};
const BK_ALL={1:'Beaker 1',2:'Beaker 2',3:'Beaker 3'};
const BKW={'b1/start':{pics:[[1,0]],labels:['copper wire','clear silver nitrate solution'],badges:[SN]},'b1/after':{pics:[[1,1]],labels:['gray crystals','the solution turns blue'],badges:[SN]},
  'b2/start':{pics:[[2,0]],labels:['silver nitrate solution','sodium chloride solution'],badges:[SN]},'b2/after':{pics:[[2,1]],labels:['a cloudy white solid forms'],badges:[SN]},
  'b3/start':{pics:[[3,0]],labels:['baking soda, a white powder','vinegar'],badges:[EYE]},'b3/after':{pics:[[3,1]],labels:['it fizzes','a colorless gas escapes'],badges:[EYE]},
  all:{pics:[[1,1],[2,1],[3,1]],kinds:[],badges:[SN,EYE]},'all/b3':{pics:[[1,1],[2,1],[3,1]],kinds:[3],badges:[SN,EYE]},'all/b2':{pics:[[1,1],[2,1],[3,1]],kinds:[3,2],badges:[SN,EYE]},
  'all/b1':{pics:[[1,1],[2,1],[3,1]],kinds:[3,2,1],badges:[SN,EYE]},
  's1/subject':{pics:[[1,0],[1,1]],labels:['start','an hour later'],badges:[],subject:1},'s1/answer':{pics:[[1,0],[1,1]],labels:['start','an hour later','gray crystals: silver','blue: Cu²⁺ ions'],badges:[]}};
const BK_RX={1:'copper',2:'silver',3:'vinegar'};
const stem=w=>w.toLowerCase().replace(/[,.;:]/g,'').replace(/s$/,'');
const inSee=(label,n)=>{const see=BEAKERS[n-1].see.split(/\s+/).map(stem);return label.split(/\s+/).every(w=>see.includes(stem(w)))};
const beaker=st=>['beakers',st,m=>{const W=BKW[st],bad=[],d=m.drawn||{},P=m.pictures||[];
  if(!eq(P.map(p=>[p.beaker,p.after?1:0]),W.pics))bad.push('pictures '+JSON.stringify(P.map(p=>[p.beaker,p.after])));
  if(!eq((d.beakers||[]).map(b=>[b.beaker,b.after?1:0]),W.pics)||(d.beakers||[]).some(b=>b.a!==(b.after?1:0)))bad.push('drawn '+JSON.stringify(d.beakers));
  const kindsLab=(W.kinds||[]).map(n=>BK_KIND[kindOf(RX[BK_RX[n]].eq)]);
  const labels=W.labels||[];let want=labels;if(st.startsWith('all'))want=[1,2,3].reduce((a,n)=>a.concat([BK_ALL[n]],(W.kinds||[]).includes(n)?[BK_KIND[kindOf(RX[BK_RX[n]].eq)]]:[]),[]);
  if(!eq(d.labels,want))bad.push('labels '+JSON.stringify(d.labels)+' not '+JSON.stringify(want));
  if(/^b\d/.test(st))labels.forEach(l=>{if(!inSee(l,+st[1]))bad.push('"'+l+'" is not a cut of the reading\'s see line for beaker '+st[1])});
  (W.kinds||[]).forEach(n=>{const k=kindOf(RX[BK_RX[n]].eq),s=sortLabel(RX[BK_RX[n]].eq);if(k!==s)bad.push('beaker '+n+': the classifier gives '+k+', the sorter '+s);
    const p=P.find(q=>q.beaker===n);if(!p||p.kind!==BK_KIND[k])bad.push('beaker '+n+' kind '+(p&&p.kind))});
  P.filter(p=>!(W.kinds||[]).includes(p.beaker)).forEach(p=>{if(p.kind)bad.push('beaker '+p.beaker+' labeled early: '+p.kind)});
  (m.kinds||[]).forEach(k=>{const own=kindOf(k.eq);if(k.eq!==RX[BK_RX[k.beaker]].eq||k.kind!==own||k.reading!==sortLabel(k.eq)||k.label!==BK_KIND[own])bad.push('kind of beaker '+k.beaker+' '+JSON.stringify(k))});
  if(!eq(d.badges,W.badges)||!eq(m.badges,W.badges))bad.push('badges '+JSON.stringify(d.badges));
  if(!!m.subject!==!!W.subject)bad.push('subject '+m.subject);if(W.subject&&(d.labels||[]).some(l=>!['start','an hour later'].includes(l)))bad.push('the check subject shows '+JSON.stringify(d.labels));
  /* a label wrapped over two drawn lines counts as one text: neighbours joined with a space when the join is a wanted text */
  const all=want.concat(W.badges),T=[];(m.texts||[]).forEach(t=>{const j=T.length?T[T.length-1]+' '+t:null;if(j&&!all.includes(T[T.length-1])&&all.some(w=>w.startsWith(j)))T[T.length-1]=j;else T.push(t)});
  if(!eq(T.slice().sort(),all.slice().sort()))bad.push('texts '+JSON.stringify(m.texts));
  return [`beakers ${st}: beaker${W.pics.length>1?'s':''} ${W.pics.map(p=>p[0]+(p[1]?' after':' start')).join(', ')}; the labels "${want.join('", "')}"${kindsLab.length?' (the kinds by the three questions, equal to the sorter\'s)':''}; badges ${W.badges.length?'"'+W.badges.join('", "')+'"':'none (B7)'}${W.subject?'; the check subject: no other word':''}`,!bad.length,bad]}];
/* rxnScenes: the scene against the reading and the rules; the equation and the drawn tally at form; the charge with chips and label; the
   chips' givers, takers and segments; the H⁺ label; the press's schedule */
const SC_MOT={silver:[null,[],['break → move'],[]],vinegar:[null,['start → break'],['break → move'],['move → form']],copper:[null,['start → break'],['break → move'],[]],
  halogen:[null,['start → break'],['break → move'],['move → form']],mgo:[null,['start → break'],['break → move'],['move → form']]};
const CHARGE_WANT={silver:0,vinegar:0,copper:2,halogen:0,mgo:0};
const MARKS=['+','−','2+','2−','e⁻','H⁺'];
const scn=st=>['rxnScenes',st,m=>{const [name,key]=st.split('/'),ki=KEYS.indexOf(key),sc=m.scene,W=sceneWant(name),E=eqParse(W.eq),bad=sceneCheck(sc,name,key),CW=chipsWant(name);
  if(m.eqAll!==W.eq)bad.push('equation '+m.eqAll);if(!tallyEq(m.tally,drawnTally(name))||m.balanced!==true||!balanced(E)||!lowest(E))bad.push('tally '+JSON.stringify(m.tally)+' not the drawn atoms '+JSON.stringify(drawnTally(name)));
  const q=CHARGE_WANT[name];if(W.charge.react!==q||W.charge.prod!==q)bad.push('the reading\'s ions sum to '+W.charge.react+' | '+W.charge.prod);
  if(!(m.charge||[]).length||!(m.charge||[]).every(c=>c.total===q))bad.push('charge '+JSON.stringify(m.charge));
  if(sc&&m.marks){const c=chargeAt(sc,m.marks[ki]);if(!eq(c,m.charge[ki]))bad.push('the charge drawn at '+key+' '+JSON.stringify(c)+', reported '+JSON.stringify(m.charge[ki]))}
  chipCheck(name,m.chipSpec).forEach(x=>bad.push('chips: '+x));
  const rest=(m.chipSpec||[]).filter(c=>c.leave<ki&&c.arrive>=ki),mk=(m.marks||[])[ki]||{};
  if(!eq(((mk.chips)||[]).map(c=>c.from+'>'+c.to).sort(),rest.map(c=>c.from+' '+W.atoms[c.from].el+'>'+c.to+' '+W.atoms[c.to].el).sort()))bad.push('chips at rest at '+key+' '+JSON.stringify(mk.chips));
  const hp=name==='vinegar'&&key==='break'?hPlusAtom(name):null;if(hp?!(mk.label&&mk.label.text==='H⁺'&&mk.label.atom===hp):!!mk.label)bad.push('label '+JSON.stringify(mk.label)+(hp?', the H⁺ is '+hp:''));
  const T=drawnTally(name),wide=!!m.wide,narrow=!!m.narrow;
  if(key==='form'&&!m.covered){if(!wide&&m.eq!==eqText(E,true))bad.push('equation drawn '+m.eq);if(wide&&m.eq)bad.push('the wide room draws '+m.eq);
    if(!T.every(r=>has(m,r.l+' | '+r.r))||!(has(m,'Atoms (left | right)')||has(m,'Atoms')&&has(m,'(left | right)')))bad.push('the tally drawn '+JSON.stringify(m.texts))}
  else if(key!=='form'&&(m.texts||[]).some(t=>!MARKS.includes(t)))bad.push('texts at '+key+' '+JSON.stringify(m.texts));
  if(narrow&&!sc)bad.push('narrow');
  const mot=SC_MOT[name][ki];if(mot){const M=m.motion;if(!M)bad.push('no motion');else{scheduleCheck(M,mot.length).forEach(x=>bad.push(x));if(!eq(M.segs.map(g=>g.from+' → '+g.to),mot))bad.push('segments '+M.segs.map(g=>g.from+' → '+g.to).join(', '))}}
  return [`rxnScenes ${st}: the ${name} scene at ${key} (the reading's entry plus the reported moves and turns, scale ${SCN[name].k} px per pm, every sphere 60 px or more, gaps 12 px and 60 px at start and form${SCN[name].u60?' (Na⁺ and HCO₃⁻ one formula unit)':''}, 85% of every disc but the named floor, the reading's caption and badges${EARLY[name]?' with '+ionName(EARLY[name])+' one key early':''}; the total charge ${q} at every key, e⁻ chips −1 and the H⁺ label +1${CW.n?'; '+CW.n+' e⁻ chip'+(CW.n>1?'s':'')+' from '+Object.keys(CW.give).join(', ')+' to '+Object.keys(CW.take).join(', ')+', leaving in segment '+CW.leave+', arriving in segment '+CW.arrive:''}${hp?'; the H⁺ label on '+hp:''})${key==='form'?', the drawn tally'+(m.wide?'':' and the equation'):''}${mot&&mot.length?', the press: '+mot.join(', then '):''}`,
    !bad.length,bad.length?bad:{size:sc&&sc.size,gap:sc&&sc.gap}]}];
/* oxNum formula stages (plan section 4): the formula and its charge; the chips the step names, each computed here; the tags; the sum line
   in the reading's Setup form and its arithmetic; the check line; Fe₂O₃'s line; the bracket; no number on a check subject. PLAN_OX: the
   lines and chips plan section 4 prints, against which the computed ones are checked too */
const OXFW={'no3/f':['NO3',-1,{}],'no3/O':['NO3',-1,{chips:['O'],tags:['rule 3']}],'no3/sum':['NO3',-1,{chips:['O'],tags:['rule 3','rule 4'],sum:'N'}],
  'no3/N':['NO3',-1,{chips:['N','O'],tags:['rule 3','rule 4'],sum:'N',check:1}],'so4/f':['SO4',-2,{subject:1}],'so4/S':['SO4',-2,{chips:['S','O'],tags:['rule 4'],sum:'S'}],
  cuno3:['Cu(NO3)2',0,{chips:['Cu','N','O'],unit:'one formula unit'}],'h2o2/f':['H2O2',0,{subject:1}],'h2o2/O':['H2O2',0,{chips:['H','O'],tags:['a peroxide','rule 4'],sum:'O'}],
  nah:['NaH',0,{chips:['Na','H'],tags:['H with a metal']}],'fe2o3/f':['Fe2O3',0,{subject:1}],'fe2o3/each':['Fe2O3',0,{chips:['Fe','O'],each:1}],
  'co3/f':['CO3',-2,{}],'co3/O':['CO3',-2,{chips:['O'],tags:['rule 3']}],'co3/sum':['CO3',-2,{chips:['O'],tags:['rule 3','rule 4'],sum:'C'}],'co3/C':['CO3',-2,{chips:['C','O'],tags:['rule 3','rule 4'],sum:'C'}],
  'h2so4/f':['H2SO4',0,{subject:1}],'h2so4/S':['H2SO4',0,{chips:['H','S','O'],tags:['rule 4'],sum:'S'}],'nh3/f':['NH3',0,{subject:1}],'nh3/N':['NH3',0,{chips:['N','H'],tags:['rule 4'],sum:'N'}]};
const PLAN_OX={'no3/O':{chips:['O −2']},'no3/sum':{line:'N + 3(−2) = −1'},'no3/N':{chips:['N +5'],check:'+5 + 3(−2) = −1'},'so4/S':{chips:['S +6'],line:'S + 4(−2) = −2'},
  cuno3:{chips:['Cu +2','N +5','O −2']},'h2o2/O':{chips:['H +1','O −1'],line:'2(+1) + 2(O) = 0'},nah:{chips:['Na +1','H −1']},'fe2o3/each':{chips:['O −2','Fe +3'],check:'3 O: −6. 2 Fe: +6.'},
  'co3/sum':{line:'C + 3(−2) = −2'},'co3/C':{chips:['C +4']},'h2so4/S':{chips:['H +1','S +6','O −2'],line:'2(+1) + S + 4(−2) = 0'},'nh3/N':{chips:['N −3','H +1'],line:'N + 3(+1) = 0'}};
/* the tags a rule's chip carries, by the rule this file applied; O left alone is solved by the sum, and a result of −1 is the peroxide
   case, so H₂O₂'s O carries both "a peroxide" and "rule 4" */
const TAG_OF={O:['rule 3'],'a peroxide':['a peroxide','rule 4'],'H with a metal':['H with a metal'],'the sum':['rule 4']};
const chipOf=(f,q,el)=>el+' '+ftext(oxNumbers(f,q).v[el]);
const oxf=st=>['oxNum',st,m=>{const [f,q,o]=OXFW[st],r=oxNumbers(f,q),d=m.drawn||{},bad=[],P=PLAN_OX[st]||{};
  if(!r)return [`oxNum ${st}: ${f}`,false,['the rules give no numbers']];
  if(m.formula!==f||m.charge!==q||d.formula!==uni(f)||d.charge!==(q?'charge '+Math.abs(q)+(q>0?'+':'−'):null))bad.push('formula '+JSON.stringify([m.formula,m.charge,d.formula,d.charge]));
  Object.keys(parse(f)).forEach(el=>{if((m.values||{})[el]!==ftext(r.v[el]))bad.push(el+' '+(m.values||{})[el]+', the rules give '+ftext(r.v[el]))});
  const want=(o.chips||[]).map(el=>chipOf(f,q,el)).sort();if(!eq((d.chips||[]).slice().sort(),want))bad.push('chips '+JSON.stringify(d.chips)+' not '+JSON.stringify(want));
  (P.chips||[]).forEach(c=>{if(!want.includes(c))bad.push('the plan\'s chip "'+c+'" is not the computed one')});
  (d.chips||[]).forEach(c=>{if(/\//.test(c))bad.push('a fraction shown: '+c)});
  if(!eq((d.tags||[]).slice().sort(),(o.tags||[]).slice().sort()))bad.push('tags '+JSON.stringify(d.tags));
  (o.tags||[]).forEach(t=>{const el=Object.keys(r.why).find(e=>(TAG_OF[r.why[e]]||[]).includes(t));if(!el)bad.push('no element takes the tag "'+t+'" by the rules')});
  const sum=o.sum?setupLine(f,q,o.sum):null;if((d.sum||null)!==sum)bad.push('sum line '+d.sum+' not '+sum);if(P.line&&sum!==P.line)bad.push('the computed sum line '+sum+' is not the plan\'s '+P.line);
  if(sum){if(!['the sum','a peroxide'].includes(r.why[o.sum]))bad.push(o.sum+' is not the one left for the sum');const a=lineValue(sum,f,q);if(Math.abs(a.sum-a.charge)>1e-9||a.charge!==q)bad.push('the sum line adds to '+a.sum)}
  const chk=o.check?setupLine(f,q,null):o.each?eachLine(f):null;if((d.check||null)!==chk)bad.push('check line '+d.check+' not '+chk);if(P.check&&chk!==P.check)bad.push('the computed line '+chk+' is not the plan\'s '+P.check);
  if(o.check){const a=lineValue(chk,f,q);if(Math.abs(a.sum-q)>1e-9)bad.push('the check line adds to '+a.sum)}
  if(o.each){const c=parse(f);if(Object.keys(c).reduce((s,e)=>s+c[e]*fval(r.v[e]),0)!==q)bad.push('Fe₂O₃ does not sum to 0')}
  if((d.unit||null)!==(o.unit||null))bad.push('bracket '+d.unit);if(!!m.subject!==!!o.subject)bad.push('subject '+m.subject);
  if(o.subject&&((d.chips||[]).length||(d.tags||[]).length||d.sum||d.check))bad.push('the check subject shows a number');
  if((m.texts||[]).some(t=>NO_TERMS.test(t)))bad.push('a banned word');
  return [`oxNum ${st}: ${uni(f)}${q?' (charge '+sgn(q)+')':''}${want.length?'; chips '+want.join(', '):''}${(o.tags||[]).length?'; tags '+o.tags.join(', '):''}${sum?'; "'+sum+'" (adds to '+sgn(q)+')':''}${chk?'; "'+chk+'"':''}${o.unit?'; "'+o.unit+'"':''}${o.subject?'; the check subject: no number':''}`,!bad.length,bad]}];
/* oxNum equation stages: the equation; every species' chips by the rules; the changed numbers outlined; the change lines (or "No number
   changes."); no answer on a check subject; neut/h's H⁺ arrow and brackets; chalk/solid's "(s)" */
const NEUT='HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)',CHALK='CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)',CUAG='Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)',NA='2Na(s) + Cl2(g) -> 2NaCl(s)',
  ZNCU='Zn + CuSO4 -> ZnSO4 + Cu',CUOH='CuSO4(aq) + 2NaOH(aq) -> Cu(OH)2(s) + Na2SO4(aq)',CH4='CH4 + 2O2 -> CO2 + 2H2O',ZNHCL='Zn + 2HCl -> ZnCl2 + H2',AGCL='AgNO3 + NaCl -> AgCl + NaNO3';
const OXEW={'neut/eq':[NEUT,{subject:1}],'neut/h':[NEUT,{arc:1}],'chalk/eq':[CHALK,{subject:1}],'chalk/solid':[CHALK,{solid:1}],'cuag/ox':[CUAG,{ox:1,more:1}],
  'halogen/eq':[RX.halogen.eq,{subject:1}],'halogen/ox':[RX.halogen.eq,{ox:1}],'mgo/ox':[RX.mgo.eq,{ox:1}],'ch4/ox':[CH4,{ox:1}],'znhcl/ox':[ZNHCL,{ox:1}],'agcl/ox':[AGCL,{ox:1}],
  'na/eq':[NA,{subject:1}],'na/ox':[NA,{ox:1}],'zncu/eq':[ZNCU,{}],'zncu/ox':[ZNCU,{ox:1}],'cuoh/eq':[CUOH,{}],'cuoh/ox':[CUOH,{ox:1}]};
const PLAN_CHG={'cuag/ox':['Cu: 0 → +2, up: oxidized','Ag: +1 → 0, down: reduced','N and O do not change.'],'halogen/ox':['Cl: 0 → −1, down: reduced','Br: −1 → 0, up: oxidized'],
  'mgo/ox':['Mg: 0 → +2, up: oxidized','O: 0 → −2, down: reduced'],'ch4/ox':['C: −4 → +4, up: oxidized','O: 0 → −2, down: reduced'],'znhcl/ox':['Zn: 0 → +2, up: oxidized','H: +1 → 0, down: reduced'],
  'agcl/ox':[NO_CHANGE],'na/ox':['Na: 0 → +1, up: oxidized','Cl: 0 → −1, down: reduced'],'zncu/ox':['Zn: 0 → +2, up: oxidized','Cu: +2 → 0, down: reduced'],'cuoh/ox':[NO_CHANGE]};
const andList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const oxe=st=>['oxNum',st,m=>{const [e,o]=OXEW[st],E=eqParse(e),C=oxChanges(E),d=m.drawn||{},bad=[];
  if(m.eq!==eqText(E,true)||d.eq!==m.eq)bad.push('equation '+m.eq);if(m.redox!==C.redox)bad.push('redox '+m.redox);
  if(!eq((m.changes||[]).map(changeLine),C.changes.map(changeLine)))bad.push('changes '+JSON.stringify(m.changes));if(C.unknown.length)bad.push('the rules leave '+C.unknown.join(', '));
  const lines=o.ox?(C.redox?C.changes.map(changeLine).concat(o.more?[andList(C.unchanged)+' do not change.']:[]):[NO_CHANGE]):[];
  if(!eq(d.lines||[],lines))bad.push('lines '+JSON.stringify(d.lines)+' not '+JSON.stringify(lines));if(PLAN_CHG[st]&&!eq(lines.slice().sort(),PLAN_CHG[st].slice().sort()))bad.push('the computed lines '+JSON.stringify(lines)+' are not the plan\'s');
  const chips=o.ox?[].concat(...['L','R'].map(side=>E[side].map(t=>Object.keys(parse(t.f)).map(el=>{const v=ftext(oxNumbers(t.f,0).v[el]);
    return {species:uni(t.f),side,text:el+' '+v,changed:C.changes.some(c=>c.el===el&&(side==='L'?c.from===v:c.to===v))}})))).reduce((a,b)=>a.concat(b),[]):[];
  if(!eq(d.chips||[],chips))bad.push('chips '+JSON.stringify(d.chips)+' not '+JSON.stringify(chips));
  (d.chips||[]).forEach(c=>{if(/\//.test(c.text))bad.push('a fraction shown: '+c.text)});
  if((d.chips||[]).some(c=>AVERAGED.includes(c.species.replace(/[₀-₉]/g,x=>SUB.indexOf(x)))&&/^C /.test(c.text)))bad.push('an averaged C shown');
  if(!!m.subject!==!!o.subject)bad.push('subject '+m.subject);if(o.subject&&((d.chips||[]).length||(d.lines||[]).length||d.arc||d.marks||d.brackets))bad.push('the check subject shows an answer');
  if(o.arc){if(!d.arc||d.arcLabel!=='H⁺'||d.arc.from!=='H of HCl'||d.arc.to!=='OH of NaOH'||!eq((d.brackets||[]).slice().sort(),['a salt','water']))bad.push('the H⁺ arrow '+JSON.stringify([d.arc,d.arcLabel,d.brackets]));
    if(!isAcid('HCl')||!isBase('NaOH'))bad.push('HCl, NaOH not acid and base')}else if(d.arc||d.arcLabel||d.brackets)bad.push('an arrow drawn');
  if(o.solid){const s=E.R.filter(t=>t.st==='(s)').map(t=>t.f);if(!eq(d.marks,['(s) outlined','solid'])||!eq(s,['CaCO3'])||!E.L.every(t=>t.st==='(aq)'))bad.push('marks '+JSON.stringify(d.marks))}else if(d.marks)bad.push('marks drawn');
  const texts=[eqText(E,true)].concat(o.arc?['H⁺','a salt','water']:[],o.solid?['solid']:[],o.ox?['Oxidation numbers']:[],chips.map(c=>c.text),lines);
  if(!eq((m.texts||[]).map(tidy).sort(),texts.sort()))bad.push('texts '+JSON.stringify(m.texts));
  return [`oxNum ${st}: "${eqText(E,true)}"${o.ox?'; chips by the rules on every species, the changed ones outlined; '+(lines.length?'"'+lines.join('", "')+'"':''):''}${o.subject?'; the check subject: the equation alone':''}${o.arc?'; the H⁺ arrow from the H of HCl to the OH of NaOH, "a salt", "water"':''}${o.solid?'; "(s)" outlined on CaCO₃, "solid"':''}`,!bad.length,bad]}];
/* sortKinds: the three rows as the plan words them; the answers by this file's classifier, the kind equal to the sorter's label; the rows
   shown, the reasons and the result line (plan section 4); the check subject alone */
const QUESTIONS=['1. Does any oxidation number change?','2. Does H⁺ move from an acid to a base?','3. Does a solid form from two solutions?'];
const SKW={zn:[ZNHCL,0],'zn/q1':[ZNHCL,1,{reasons:['chg'],result:'redox'}],neut:['HCl + NaOH -> NaCl + H2O',0],'neut/q1':['HCl + NaOH -> NaCl + H2O',1,{reasons:['no number changes']}],
  'neut/q2':['HCl + NaOH -> NaCl + H2O',2,{reasons:['no number changes','HCl gives H⁺'],result:'acid-base'}],lioh:['2LiOH + CO2 -> Li2CO3 + H2O',0],
  'lioh/all':['2LiOH + CO2 -> Li2CO3 + H2O',3,{reasons:['no number changes','CO₂ has no H⁺ to give','no solutions are mixed'],result:'none of the three'}],
  s7:['NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2',0,{subject:1}],'s7/ans':['NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2',2,{reasons:['each number stays','the acid gives H⁺'],result:'acid-base'}]};
const bare=e=>e.replace(/\((?:s|l|g|aq)\)/g,'');
const sorter=st=>['sortKinds',st,m=>{const [e,shown,o={}]=SKW[st],bad=[],S=SORT.find(r=>bare(r[0])===e);
  if(!S)return [`sortKinds ${st}: ${e}`,false,['not in the reading\'s class sorter list']];
  const K=kindRowsOf(S[0]),first=K.answers.indexOf('yes'),reasons=(o.reasons||[]).map(r=>r==='chg'?K.changes.map(c=>c.el+' '+c.from+' → '+c.to).join(', '):r);
  if(!eq(m.questions,QUESTIONS))bad.push('questions '+JSON.stringify(m.questions));if(m.eq!==eqText(e))bad.push('equation '+m.eq);if(m.sortEq!==S[0])bad.push('sorter entry '+m.sortEq);
  if(!eq(m.answers,K.answers))bad.push('answers '+JSON.stringify(m.answers)+', the three questions give '+JSON.stringify(K.answers));
  if(K.kind!==S[1])bad.push('the classifier gives '+K.kind+', the sorter '+S[1]);if(m.kind!==KIND_WORD[K.kind]||m.reading!==KIND_WORD[S[1]])bad.push('kind '+m.kind+' / '+m.reading);
  if((K.kind==='redox')!==K.changes.length>0)bad.push('redox is not "some number changes"');
  if(m.shown!==shown)bad.push('rows shown '+m.shown);if(shown>(first<0?3:first+1))bad.push('rows past the first yes');
  (m.rows||[]).forEach((r,i)=>{if(r.q!==QUESTIONS[i])bad.push('row '+(i+1));if(i<shown&&r.answer!==K.answers[i])bad.push('row '+(i+1)+' '+r.answer);if(i>=shown&&(r.answer!=null||r.reason!=null))bad.push('row '+(i+1)+' answered early')});
  if(!eq((m.reasons||[]).filter(x=>x!=null),reasons))bad.push('reasons '+JSON.stringify(m.reasons)+' not '+JSON.stringify(reasons));
  if((m.result||null)!==(o.result||null)||(m.resultDrawn||null)!==(o.result||null))bad.push('result '+m.result);if(o.result&&o.result!==KIND_WORD[K.kind])bad.push('the result line is not the classifier\'s '+KIND_WORD[K.kind]);
  if(!!m.subject!==!!o.subject)bad.push('subject '+m.subject);if(o.subject&&(m.shown||m.result))bad.push('the check subject shows an answer');
  return [`sortKinds ${st}: the three rows as the plan words them; "${eqText(e)}" (the sorter's "${S[0]}", ${S[1]}): ${K.answers.map((a,i)=>(i+1)+' '+a).join(', ')} by the three questions, ${shown} answered${reasons.length?' ("'+reasons.join('", "')+'")':''}${o.result?', "'+o.result+'"':''}${o.subject?'; the check subject: the empty ladder':''}`,!bad.length,bad]}];
const STAGES=[...Object.keys(MVW).map(mover),...Object.keys(BKW).map(beaker),
  ...[].concat(...SCENES.map(n=>KEYS.map(k=>scn(n+'/'+k)))),
  ...Object.keys(OXFW).map(oxf),...Object.keys(OXEW).map(oxe),...Object.keys(SKW).map(sorter)];
/* every formula and equation the bench and the deck show oxidation numbers for (the reading's U2.rxn.ox is run on each by the checks) */
const OX_FORMULAS=[...new Set(Object.values(OXFW).map(([f,q])=>f+'|'+q).concat([].concat(...Object.values(OXEW).map(([e])=>{const E=eqParse(e);return E.L.concat(E.R).map(t=>t.f+'|0')}))))].map(s=>{const [f,q]=s.split('|');return {f,q:+q}});
module.exports={parse,eqParse,eqText,tally,tallyEq,lowest,balanced,uni,eq,MOLS,IONS,RX,POLY,BEAKERS,SORT,OXF_READ,OXE_READ,SCENES,KIND_WORD,ionName,speciesOf,COV,radius,px,K3,
  oxNumbers,oxChanges,changeLine,NO_CHANGE,setupLine,lineValue,eachLine,ftext,fval,AVERAGED,isAcid,isBase,kindRowsOf,kindOf,sortLabel,
  SCN,KEYS,READING_VIEW,FLOOR_EXC,FLOOR,floorOf,floorFails,place,proj,mirror,sceneWant,gapOf,badgesWant,labCheck,chipsWant,chipCheck,hPlusAtom,EARLY,
  BADGE_GAP,badgeGaps,BADGE_CLEAR,badgeClear,UNIT_WANT,unitCheck,chargeAt,drawnTally,sceneCheck,CHARGE_WANT,
  motionRun,motionStats,overlapRule,pressCheck,motionCheck,ENTRY_AT,ENTRY_TOL,entryCheck,scheduleCheck,lumH,contrast,PANEL63,NO_TERMS,
  STAGES,MVW,BKW,OXFW,OXEW,SKW,QUESTIONS,PLAN_OX,PLAN_CHG,OX_FORMULAS,SN,EYE};
