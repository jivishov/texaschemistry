// Lesson 6.4: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-64, from the rules and the reading itself (unit6/reading-6-4.html): formulas and equations parsed here (a parser of its own),
// tallies and balance; the atomic masses read from the reading's element table (const DATA: H 1.008, C 12.011, N 14.007, O 15.999 as
// the table prints them), each molar mass summed here in units of 0.0001 and printed by the reading's display rule (an element alone as
// the table prints it; a compound or a diatomic element to two decimals, half away from zero); the reading's PATHS, the gallon
// constants (3.785 L, 0.703 g/mL) and EPA's 8887 g read from its 6.4 section; every path's arithmetic done here with the reading's
// rounding (intermediate amounts to four significant figures, half away from zero on the decimal digits; the result to the given's
// significant figures, the chain unrounded); every cancelled unit found here by pairing a denominator unit with a numerator unit;
// every wrong path recomputed from its faulty setup and from its rule; the gallon's masses, totals and the gap to EPA's figure.
// The methane scene is 6.2's, checked by 6.2's facts (copied below with the reading's MOLS and RX of 6.4): Cordero radii (carbon by
// its bonds), positions from the reading's entries plus 6.2's moves and turns at 0.968 px per pm, the atom map, the 12 px and 60 px
// gaps, the visible shares and the named floor, the water mirror rule; motionRun samples the regroups at 60 Hz (6.1's, copied).
const fs=require('fs'),path=require('path');
/* ---------- formulas and equations (6.2's parser, copied) ---------- */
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
/* the elements in order of first appearance, left to right */
const orderOf=E=>{const o=[];E.L.concat(E.R).forEach(t=>Object.keys(parse(t.f)).forEach(s=>{if(!o.includes(s))o.push(s)}));return o};
const tally=(eq,order)=>{const E=typeof eq==='string'?eqParse(eq):eq,a=countSide(E.L),b=countSide(E.R);
  return (order||orderOf(E)).map(s=>({s,l:a[s]||0,r:b[s]||0,mark:(a[s]||0)===(b[s]||0)?'=':'≠'}))};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lowest=eq=>{const E=typeof eq==='string'?eqParse(eq):eq;return E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1};
const balanced=(eq,order)=>tally(eq,order).every(r=>r.mark==='=');
const coefs=eq=>{const E=typeof eq==='string'?eqParse(eq):eq;return E.L.concat(E.R).map(t=>t.c)};
const tallyEq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&JSON.stringify(a.map(r=>[r.s,r.l,r.r,r.mark||(r.ok?'=':'≠')]))===JSON.stringify(b.map(r=>[r.s,r.l,r.r,r.mark]));

/* ---------- the reading's data, read from unit6/reading-6-4.html itself ---------- */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-4.html'),'utf8');
/* the element table (const DATA, shared/elements.js inlined): symbol -> mass as printed */
const DATA=JSON.parse((/\nconst DATA=(\[[^\n]*\]);\r?\n/.exec(READ)||[])[1]||'[]');
const AMASS=Object.fromEntries(DATA.filter(e=>e.mass).map(e=>[e.s,e.mass]));
if(AMASS.H!=='1.008'||AMASS.C!=='12.011'||AMASS.N!=='14.007'||AMASS.O!=='15.999')throw new Error('reading: the element table '+JSON.stringify([AMASS.H,AMASS.C,AMASS.N,AMASS.O]));
const AT=READ.indexOf('\nconst dia=(a,b,L)=>');
const cut=(a,b,from)=>{const i=READ.indexOf('\n'+a,from==null?AT:from)+1,j=READ.indexOf(b,i);if(AT<0||i<1||j<0)throw new Error('reading: '+a);return READ.slice(i,j+b.length)};
const RD=new Function(cut('const dia=','\n')+cut('const MOLS={','\n};')+'\n'+cut('const tri=','\n')+cut('const one=','\n')+cut('const IONS={','\n};')+'\n'+
  cut('const ION_CAP=','\n')+cut('const SOLID_CAP=','\n')+cut('const MOL_CAP=','\n')+cut('const RX={','\n};')+'\nreturn {MOLS,IONS,RX};')();
const MOLS=RD.MOLS,IONS=RD.IONS,RX={methane:RD.RX.methane},molOf=k=>MOLS[k]||IONS[k];
/* the 6.4 section: PATHS, the gallon (3.785 L × 1000 × 0.703 g/mL) and EPA's figure */
const AT64=READ.indexOf('Lesson 6.4 simulations');
const PATHS=new Function(cut('const PATHS=[','];',AT64)+'\nreturn PATHS;')();
const GALM=/C\(\)\.round\(([\d.]+)\*1000\*([\d.]+),1\)/.exec(READ.slice(AT64)),EPAM=/const EQ='([^']+)',EPA=(\d+);/.exec(READ.slice(AT64));
if(!GALM||!EPAM)throw new Error('reading: the gallon constants');
const GAL={L:GALM[1],density:GALM[2],eq:EPAM[1],epaG:+EPAM[2]};
if(GAL.L!=='3.785'||GAL.density!=='0.703'||GAL.epaG!==8887)throw new Error('reading: gallon '+JSON.stringify(GAL));
const OCT=GAL.eq;   // '2C8H18 + 25O2 -> 16CO2 + 18H2O', the reading's octane equation (PATHS[0] too)
if(PATHS[0].eq!==OCT)throw new Error('reading: PATHS[0] is not the gallon equation');

/* ---------- decimal arithmetic on printed digits (this file's own) ---------- */
/* a float as a plain decimal string (its shortest round-trip digits, no exponent) */
function plain(v){let s=String(Math.abs(v));const m=/^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);if(m){const d=m[1]+(m[2]||''),e=+m[3];
    s=e>=0?(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length)):'0.'+'0'.repeat(-e-1)+d}return s}
/* round a positive value to dp decimals, half away from zero, on its decimal digits */
function roundDp(v,dp){const s=plain(v);let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const digits=(a+b.slice(0,dp)).split('').map(Number);
  if(+b[dp]>=5){let i=digits.length-1;for(;i>=0;i--){if(digits[i]<9){digits[i]++;break}digits[i]=0}if(i<0)digits.unshift(1)}
  let o=digits.join('');o=dp?o.slice(0,o.length-dp)+'.'+o.slice(o.length-dp):o;return o.replace(/^0+(?=\d)/,'')}
/* n significant figures */
function sigRound(v,n){const e=Math.floor(Math.log10(Math.abs(v))),dp=n-1-e;if(dp>=0){let r=roundDp(v,dp);if(Math.floor(Math.log10(+r))>e&&dp>0)r=roundDp(v,dp-1);return r}
  const k=Math.pow(10,-dp);return roundDp(v/k,0)+'0'.repeat(-dp)}
/* the significant figures of a printed number ("1.00" 3, "2661" 4, "0.500" 3) */
const sigOf=s=>{s=String(s);return s.includes('.')?s.replace('.','').replace(/^0+/,'').length:s.replace(/^0+/,'').replace(/0+$/,'').length};
/* a molar mass in units of 0.0001 g/mol, summed from the printed atomic masses */
const toU=s=>{const [a,b='']=String(s).split('.');return +(a+(b+'0000').slice(0,4))};
const mmU=f=>Object.entries(parse(f)).reduce((u,[e,n])=>{if(!AMASS[e])throw new Error('no mass for '+e);return u+n*toU(AMASS[e])},0);
const uText=(u,dp)=>{const q=Math.pow(10,4-dp);let r=Math.floor(u/q);if(2*(u-r*q)>=q)r++;const s=String(r).padStart(dp+1,'0');return dp?s.slice(0,s.length-dp)+'.'+s.slice(s.length-dp):s};
/* the display rule: an element alone (one atom) as the table prints it; a compound or a diatomic element to two decimals */
const mmText=f=>{const c=parse(f),k=Object.keys(c);return k.length===1&&c[k[0]]===1?AMASS[k[0]]:uText(mmU(f),2)};
const atomsOf=f=>Object.values(parse(f)).reduce((a,b)=>a+b,0);

/* ---------- the paths ---------- */
const coefOf=(eq,f)=>{const E=eqParse(eq),t=E.L.concat(E.R).find(x=>x.f===f);if(!t)throw new Error(f+' not in '+eq);return t.c};
/* grams of a to grams of b: the printed molar masses, the mole ratio (b's coefficient over a's), the amounts unrounded and printed */
function pathOf(eq,a,b,g){const Ma=mmText(a),Mb=mmText(b),num=coefOf(eq,b),den=coefOf(eq,a),n1=+g/+Ma,n2=n1*num/den,gB=n2*+Mb;
  return {eq,a,b,g,Ma,Mb,num,den,n1,n2,gB,na:sigRound(n1,4),nb:sigRound(n2,4),gb:sigRound(gB,sigOf(g))}}
/* moles of a to moles of b */
function molPath(eq,a,b,n){const num=coefOf(eq,b),den=coefOf(eq,a),v=+n*num/den;return {eq,a,b,n,num,den,v,shown:sigRound(v,sigOf(n))}}
/* the units of a setup: the given's unit and each factor's top on the top, each factor's bottom on the bottom; a bottom unit cancels a
   top unit that is the same; struck in the order of the bottoms, then what is left */
const unitOf=s=>String(s).replace(/^(?:[\d.]+\s*×\s*)*[\d.]*\s*/,'').trim();
const numOf=s=>{const m=/^((?:[\d.]+\s*×\s*)*[\d.]+)/.exec(String(s).trim());return m?m[1].split('×').reduce((a,x)=>a*+x.trim(),1):1};
function cancel(given,factors){const N=[unitOf(given)],Dn=[],struck=[];
  factors.forEach(f=>{if(f.slot)return;N.push(unitOf(f.num));Dn.push(unitOf(f.den))});
  const D=Dn.slice();for(let i=0;i<D.length;i++){const j=N.indexOf(D[i]);if(j>=0){struck.push(D[i]);N.splice(j,1);D.splice(i,1);i--}}
  return {struck,left:N,leftDen:D}}
/* a setup's value: the given's number times each factor's top over its bottom (a missing factor, the slot, counts 1) */
const setupValue=(given,factors)=>factors.reduce((v,f)=>f.slot?v:v*numOf(f.num)/numOf(f.den),numOf(given));
/* the factors of a right path, as the setup prints them */
const pathFactors=P=>[{num:'1 mol '+P.a,den:P.Ma+' g '+P.a},{num:P.num+' mol '+P.b,den:P.den+' mol '+P.a},{num:P.Mb+' g '+P.b,den:'1 mol '+P.b}];
/* the five wrong paths of slide 12 (1.00 g of octane to CO₂), each from its rule */
const WRONG_RULE={
  'upside down':P=>+P.g/+P.Ma*P.den/P.num*+P.Mb,          // the mole ratio flipped
  'no mole ratio':P=>+P.g/+P.Ma*+P.Mb,                     // the mole ratio left out
  'grams by coefficients':P=>+P.g*P.num/P.den,             // the coefficients used on grams
  'coefficient used twice':P=>+P.g/+P.Ma*P.num/P.den*P.num*+P.Mb,   // × 16 again with the molar mass
  'grams as moles':P=>+P.g*P.num/P.den*+P.Mb};             // the given's grams taken as moles

/* ---------- the gallon ---------- */
const GALL=(()=>{const raw=+GAL.L*1000*+GAL.density,gS=sigRound(raw,4),g=+gS,P={};['O2','CO2','H2O'].forEach(b=>P[b]=pathOf(OCT,'C8H18',b,gS));
  const kg=v=>roundDp(v/1000,2),react=g+P.O2.gB,prod=P.CO2.gB+P.H2O.gB,gap=(GAL.epaG-P.CO2.gB)/GAL.epaG*100;
  return {raw,g:gS,P,kg:{C8H18:kg(g),O2:kg(P.O2.gB),CO2:kg(P.CO2.gB),H2O:kg(P.H2O.gB),EPA:roundDp(GAL.epaG/1000,3),react:kg(react),prod:kg(prod)},
    gap,gapShown:'about '+Math.round(gap)+'% lower',times:GAL.epaG/g,timesShown:'about '+Math.round(GAL.epaG/g)+' times'}})();

/* ---------- the methane scene: 6.2's facts, copied (brief 01 A2: 6.2's methane exactly as accepted) ---------- */
/* an ion's name as printed (no ion in 6.4: the methane scene has none, so no badge) */
const ionName=k=>{const q=(IONS[k]||{}).q;if(!q)return k;const n=Math.abs(q),base=k.slice(0,k.length-(n>1?String(n).length+1:1));return uni(base)+(n>1?SUP[n]:'')+(q>0?'⁺':'⁻')};
/* Cordero 2008 covalent radii (pm); carbon by its bonds (single 76, double 73, triple 69) */
const COV={H:31,N:71,O:66};
const radius=(k,i)=>{const m=molOf(k),e=m.a[i][0];if(e!=='C')return COV[e];const o=Math.max(1,...m.b.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]));return {1:76,2:73,3:69}[o]};
const K3=.968,px=(r,k)=>Math.round(2*r*(k||K3)*10)/10;
/* 6.2's methane scene (its report 01): the reading's view at 0.968 px per pm; the whole-particle moves of the two waters and the rigid
   turns (CH₄ (132, 196, 76), the S4 view of 6.2's brief 02a item 5; the waters (−14.2, 0, 0) about their bisector) */
const SCN={methane:{view:[-10,14],k:K3,moves:{p1:[136,28,0],p2:[-136,28,0]},turns:{r0:[132,196,76],p1:[-14.2,0,0],p2:[-14.2,0,0]}}};
const READING_VIEW=[-10,14],KEYS=['start','break','move','form'];
/* the floor of every sphere at every key: 85% of its disc and all of its symbol's ink, but for the named exceptions: methane's start
   key, where CH₄'s two back H atoms sit behind its carbon. No rigid turn of CH₄ at the reading's view reaches 0.85 for every sphere
   (report 01), and none gives every H 0.85 with no H over the face of the C (report 02a: every such turn puts one H over the C, which
   then drops to 0.816). By the orchestrator's ruling on brief 02a item 5, CH₄ takes the turn (132, 196, 76), the S4 view: no H centre
   over the C disc, the two back H at 0.766 (0.3 H) and 0.769 (0.4 H), each named here at the floor 0.76 and no lower (HEAD's turn
   (54, 112, 20) named 0.1 H at 0.78 and 0.4 H at 0.80). scratch-check.js and chem.js read it from here. */
const FLOOR_EXC=[{scene:'methane',key:'start',atom:'0.3 H',disc:.76,ink:1,cite:'brief 02a item 5, the orchestrator\'s ruling: the S4 view, no H over the C face'},{scene:'methane',key:'start',atom:'0.4 H',disc:.76,ink:1,cite:'brief 02a item 5, the orchestrator\'s ruling: the S4 view, no H over the C face'}];
const FLOOR={disc:.85,ink:1};
const floorOf=(scene,key,atom)=>FLOOR_EXC.find(x=>x.scene===scene&&x.key===key&&x.atom===atom)||FLOOR;
const floorFails=(scene,key,shares)=>(shares||[]).filter(a=>{const f=floorOf(scene,key,a.atom);return !(a.disc>=f.disc&&a.ink>=f.ink)}).map(a=>({atom:a.atom,disc:a.disc,ink:a.ink,floor:floorOf(scene,key,a.atom).disc}));
/* brief 02a item 5, as ruled (the S4 view): at every key where CH₄ (the methane scene's particle 0) is whole (its four C–H distances
   within 2 pm of one another), no H centre lies inside the C disc as drawn, every H shows CH4_FLOOR of its disc or more and all of its
   symbol. sc: a scene meta (atoms in pm at the key, the drawn diameters, the shares). Returns null when the scene holds no whole CH₄ */
const CH4_FLOOR=.76;
function ch4Check(sc){const A=sc.atoms.filter(a=>/^0\.\d$/.test(a.name)),C=A.find(a=>a.el==='C'),H=A.filter(a=>a.el==='H');
  if(!C||H.length!==4)return null;const ds=H.map(h=>Math.hypot(...[0,1,2].map(i=>h.pos[i]-C.pos[i])));
  if(Math.max(...ds)-Math.min(...ds)>2)return null;const pc=proj(C.pos,sc.view,sc.scale),r1=v=>Math.round(v*10)/10;
  const hs=H.map(h=>{const q=proj(h.pos,sc.view,sc.scale),sh=(sc.shares||[]).find(a=>a.atom===h.name+' H')||{};
    return {atom:h.name+' H',fromC:r1(Math.hypot(q[0]-pc[0],q[1]-pc[1])),cR:r1(C.px/2),disc:sh.disc,ink:sh.ink}});
  return {bond:r1(ds[0]),h:hs,bad:hs.filter(h=>!(h.fromC>h.cR&&h.disc>=CH4_FLOOR&&h.ink>=1))}}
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
/* everything a scene should be, from the reading: atoms by name (element, radius at start and at form), the start and form positions,
   the map, the kept bonds, the particles per key (start: the reactant particles, a formula unit as one; break: each particle's
   fragments, a formula unit of ions as one, since no bond joins its ions; move: each product particle's fragments; form: the product
   particles, a formula unit as one), the waters, the charges, lab and say */
function sceneWant(name){const X=RX[name],C=SCN[name],atoms={},start={},form={},B0=new Set(),B3=new Set(),reac=[],prod=[],errs=[],qR=[],qP=[];
  X.react.forEach(([k,at,,spin],ri)=>{const m=molOf(k),P=place(m,add3(at,C.moves['r'+ri]),spin,C.turns['r'+ri]),ids=m.a.map((a,ai)=>ri+'.'+ai);
    m.a.forEach((a,ai)=>{atoms[ids[ai]]={el:a[0],pm0:radius(k,ai)};start[ids[ai]]=P[ai]});m.b.forEach(([i,j])=>B0.add(pk(ids[i],ids[j])));reac.push({k,ids});qR.push(m.q||0)});
  const used={};X.prod.forEach(([k,at,map,spin],pi)=>{const m=molOf(k),P=place(m,add3(at,C.moves['p'+pi]),spin,C.turns['p'+pi]);
    if(map.length!==m.a.length)errs.push(k+': map length');map.forEach((id,ai)=>{if(!atoms[id])errs.push(id+' not a reactant atom');else{if(atoms[id].el!==m.a[ai][0])errs.push(id+' changes element');atoms[id].pm3=radius(k,ai)}
      used[id]=(used[id]||0)+1;form[id]=P[ai]});m.b.forEach(([i,j])=>B3.add(pk(map[i],map[j])));prod.push({k,ids:map.slice()});qP.push(m.q||0)});
  Object.keys(atoms).forEach(id=>{if(!used[id])errs.push(id+' lost');else if(used[id]>1)errs.push(id+' repeated')});
  const kept=new Set([...B0].filter(b=>B3.has(b)));
  const frags=ids=>{const par={};ids.forEach(i=>par[i]=i);const f=i=>par[i]===i?i:(par[i]=f(par[i]));kept.forEach(b=>{const [i,j]=b.split('|');if(ids.includes(i)&&ids.includes(j))par[f(i)]=f(j)});
    const g={};ids.forEach(i=>{const r=f(i);(g[r]=g[r]||[]).push(i)});return Object.values(g)};
  const groups=(list,U)=>{const us=(U||[]).map(u=>[].concat(...u.map(n=>list[n].ids)));return us.concat(list.filter((I,n)=>!(U||[]).some(u=>u.includes(n))).map(I=>I.ids))};
  const rU=groups(reac,C.runits),pU=groups(prod,C.units);
  const brk=[].concat(...rU.map(ids=>reac.filter(I=>I.ids.every(i=>ids.includes(i))).length>1?[ids]:frags(ids))),mov=[].concat(...pU.map(ids=>[].concat(...prod.filter(I=>I.ids.every(i=>ids.includes(i))).map(I=>frags(I.ids)))));
  const waters={start:reac.filter(I=>I.k==='H2O').map(I=>I.ids),form:prod.filter(I=>I.k==='H2O').map(I=>I.ids)};
  return {atoms,start,form,waters,map:X.prod.map(([k,,map])=>[k,map]),kept:[...kept],errs,particles:{start:rU,break:brk,move:mov,form:pU},reac,prod,
    charge:{react:qR.reduce((a,b)=>a+b,0),prod:qP.reduce((a,b)=>a+b,0)},lab:X.lab||[{},{},{},{}],say:X.say,eq:X.eq}}
/* the smallest screen gap between particles at a key, from positions (pm), each atom at its radius at that key */
function gapOf(pos,atoms,parts,view,k,key){const r=i=>(key==='move'||key==='form')&&atoms[i].pm3?atoms[i].pm3:atoms[i].pm0;let min=Infinity,who='';
  for(let a=0;a<parts.length;a++)for(let b=a+1;b<parts.length;b++)for(const i of parts[a])for(const j of parts[b]){
    const A=proj(pos[i],view,k),B=proj(pos[j],view,k),g=Math.hypot(A[0]-B[0],A[1]-B[1])-(r(i)+r(j))*k;if(g<min){min=g;who=i+' / '+j}}return {min:Math.round(min*10)/10,who}}
/* the badges a key must carry: one per ion particle (reactant ions at start and break, product ions at move and form), its printed name;
   and the reading's lab at that key: an ion's name on its atom, a neutral atom's name with no badge on it */
function badgesWant(name,ki){const W=sceneWant(name),L=ki<2?W.reac:W.prod;return L.filter(I=>(IONS[I.k]||{}).q).map(I=>({text:ionName(I.k),particle:I.ids.slice().sort()}))}
function labCheck(name,ki,badges){const bad=[],lab=(RX[name].lab||[])[ki]||{};
  Object.entries(lab).forEach(([id,t])=>{const b=(badges||[]).find(x=>x.particle.includes(id));if(/[⁺⁻]/.test(t)){if(!b||b.text!==t)bad.push(id+' should carry '+t+(b?', carries '+b.text:''))}else if(b)bad.push(id+' is '+t+' (no charge) but carries '+b.text)});return bad}
/* a scene's meta (sims-62 sceneFacts) against the reading and the rules of A2: [] when every fact holds */
function sceneCheck(sc,name,key){const W=sceneWant(name),C=SCN[name],bad=[].concat(W.errs),ki=KEYS.indexOf(key);if(!sc)return ['no scene'];
  if(sc.scene!==name)bad.push('scene '+sc.scene);if(sc.key!==key)bad.push('key '+sc.key+' not '+key);
  if(JSON.stringify(sc.view)!==JSON.stringify(C.view)||JSON.stringify(C.view)!==JSON.stringify(READING_VIEW))bad.push('view '+JSON.stringify(sc.view));
  if(sc.scale!==C.k)bad.push('scale '+sc.scale+' not '+C.k);
  const norm=o=>JSON.stringify(Object.keys(o||{}).sort().map(k=>[k,o[k]]));
  if(norm(sc.moves)!==norm(C.moves))bad.push('moves '+JSON.stringify(sc.moves));if(norm(sc.turns)!==norm(C.turns))bad.push('turns '+JSON.stringify(sc.turns));
  if(sc.errs&&sc.errs.length)bad.push('sim errors: '+sc.errs.join('; '));if(JSON.stringify(sc.map)!==JSON.stringify(W.map))bad.push('atom map differs from the reading');
  if(sc.eq!==W.eq)bad.push('equation '+sc.eq);if(sc.say!==W.say[ki])bad.push('caption is not the reading\'s say['+ki+']');
  const pos={};sc.atoms.forEach(a=>{pos[a.name]=a.pos;const w=W.atoms[a.name];if(!w){bad.push('atom '+a.name+' not in the reading');return}
    const pm=ki>=2&&w.pm3?w.pm3:w.pm0;if(a.el!==w.el)bad.push(a.name+' element '+a.el);if(a.pm!==pm)bad.push(a.name+' radius '+a.pm+' pm, Cordero '+pm);if(a.px!==px(pm,C.k)||a.px<60)bad.push(a.name+' diameter '+a.px+' px')});
  if(sc.atoms.length!==Object.keys(W.atoms).length)bad.push(sc.atoms.length+' atoms, the reading has '+Object.keys(W.atoms).length);
  const near=(a,b,t)=>Math.max(...[0,1,2].map(d=>Math.abs(a[d]-b[d])))<=(t||.06);
  /* start and form: the reading's positions plus the reported moves and turns; break and move: each fragment a translation of its start
     (break) or form (move) positions, so atoms whose bonds survive stay touching and whole particles move */
  if(key==='start'||key==='form'){const R=key==='start'?W.start:W.form;Object.keys(R).forEach(id=>{if(!pos[id]||!near(pos[id],R[id].map(v=>Math.round(v*10)/10)))bad.push(id+' at '+JSON.stringify(pos[id])+' not '+JSON.stringify(R[id].map(v=>+v.toFixed(1))))})}
  else{const R=key==='break'?W.start:W.form;W.particles[key].forEach(fr=>{const d=[0,1,2].map(q=>pos[fr[0]][q]-R[fr[0]][q]);fr.forEach(id=>{if(!near(pos[id],add3(R[id],d),.11))bad.push('fragment of '+fr[0]+' not rigid at '+id)})})}
  const g=gapOf(pos,W.atoms,W.particles[key],C.view,C.k,key);if(!(g.min>=12))bad.push('particles '+g.min+' px apart ('+g.who+')');
  if(Math.abs(g.min-sc.gap.min)>.3)bad.push('reported gap '+sc.gap.min+', recomputed '+g.min);
  if(key==='start'||key==='form'){if(!(g.min>=60))bad.push('separate particles '+g.min+' px apart at '+key+' (60 or more)');if(!sc.gap60||Math.abs(sc.gap60.min-g.min)>.3)bad.push('reported 60 px gap '+JSON.stringify(sc.gap60))}
  if((sc.shares||[]).length!==sc.atoms.length)bad.push((sc.shares||[]).length+' visible shares reported for '+sc.atoms.length+' spheres');
  const ff=floorFails(name,key,sc.shares);if(ff.length)bad.push('spheres under their floor: '+ff.map(a=>a.atom+' disc '+a.disc+' (floor '+a.floor+'), ink '+a.ink).join('; '));
  const ws=(W.waters[key]||[]).map(ids=>mirror(...ids.map(i=>proj(pos[i],C.view,C.k))));ws.forEach((w,i)=>{if(!w.ok)bad.push('water '+W.waters[key][i].join(' ')+' off its mirror: '+w.dl+' px, '+w.da+'°')});
  if((sc.waters||[]).length!==ws.length)bad.push((sc.waters||[]).length+' waters reported, '+ws.length+' whole at '+key);
  if(!(sc.placed&&sc.placed.minDiam>=60))bad.push('a drawn sphere under 60 px');
  const want=badgesWant(name,ki).map(b=>b.text+' '+b.particle.join(',')).sort(),got=(sc.badges||[]).map(b=>b.text+' '+b.particle.slice().sort().join(',')).sort();
  if(JSON.stringify(want)!==JSON.stringify(got))bad.push('badges '+got.join('; ')+' not '+want.join('; '));
  labCheck(name,ki,sc.badges).forEach(x=>bad.push('lab: '+x));
  if(!tallyEq(sc.tally,tally(W.eq)))bad.push('tally '+JSON.stringify(sc.tally));
  return bad}


/* ---------- motion (6.1's and 6.2's, copied) ---------- */
/* the regrouping tweens sampled at 60 Hz (6.1's motionRun, copied): a page of its own with reduced motion off and the page's clock under
   the test's control; every Deck.spheres call on the canvas of the job records the drawn sphere centres (px on the slide) at the page's
   clock. Each job: prep, a page function (string) that brings the animation to rest at the key before and returns the host id; press, a
   page function that makes the press; ms, how long to run after the press. The page's animation frames come every 16 ms. */
async function motionRun(browser,deck,jobs,o){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:o&&o.reduced?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.clock.install({time:0});await page.goto('file://'+deck);
  await page.clock.pauseAt(await page.evaluate(()=>Date.now())+500);await page.clock.runFor(1500);
  await page.evaluate(()=>{const o=Deck.spheres;Deck.spheres=function(g){const P=o.apply(this,arguments),r=window.__rec;if(r&&g.ctx.canvas===r.cv){const t=performance.now(),L=r.frames[r.frames.length-1];
    const xy=P.map(q=>[q.x,q.y,q.r]);if(L&&L.paint===r.paint)L.P=L.P.concat(xy);else r.frames.push({t,paint:r.paint,P:xy})}return P}});
  const out=[];
  for(const j of jobs){const host=await page.evaluate(j.prep);await page.clock.runFor(600);
    await page.evaluate(host=>{const cv=document.getElementById(host).querySelector('canvas'),c=cv.getContext('2d');window.__rec={cv,frames:[],paint:0};
      if(!c.__wrapped){const o=c.clearRect;c.clearRect=function(){if(window.__rec&&window.__rec.cv===cv)window.__rec.paint++;return o.apply(this,arguments)};c.__wrapped=1}window.__t0=performance.now();Deck.sims[host].redraw()},host);
    await page.evaluate(j.press);await page.clock.runFor(j.ms);
    const r=await page.evaluate(()=>{const o={t0:window.__t0,frames:window.__rec.frames};window.__rec=null;return o});
    const F=r.frames.map(f=>({t:f.t-r.t0,P:f.P})),st=motionStats(F),A=F[0],Z=F[F.length-1];st.overlap=overlapRule(F);if(j.keep)st.F=F;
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
const PANEL64=`window.__panel64=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const U=s=>String(s).replace(/(\d+)/g,(d,x,i,str)=>/[A-Za-z)]/.test(str[i-1]||'')?d.replace(/\d/g,c=>SUB[c]):d);   // C8H18 -> C₈H₁₈ in a unit or name
const has=(m,t)=>(m.texts||[]).includes(t);
const joined=m=>(m.texts||[]).join(' ');
/* the words and marks no canvas may hold: an ellipsis, an ion or a charge, molar volume */
const NO_MARKS=/…|[⁺⁻]|22\.4|molar volume/i;

/* snacks: the hook (no chemistry, no mass in numbers) */
const RECIPE='1 apple + 2 grapes → 1 snack cup',SNCHIPS=['count the pieces','pieces differ in mass','the grapes add mass'],TILT=12;
const SNW={'kit/start':{who:{'apple table':1,'grape table':2},cups:1,texts:[RECIPE],play:'kit/make'},
  'kit/make':{who:{'apple cup':1,'grape cup':2},cups:1,texts:[RECIPE]},
  ten:{who:{'apple cup':10,'grape cup':20},cups:10,texts:['10 apples','20 grapes','10 snack cups']},
  'scale/start':{who:{'apple left':1,'grape right':2},cups:0,texts:[],pan:'level',tilt:0,held:true,play:'scale/tip'},
  'scale/tip':{who:{'apple left':1,'grape right':2},cups:0,texts:[],pan:'left',tilt:TILT,held:false},
  'add/start':{who:{'apple left':1,'grape left':2,'apple right':1},cups:0,texts:[],pan:'level',tilt:0,held:true,play:'add/tip'},
  'add/tip':{who:{'apple left':1,'grape left':2,'apple right':1},cups:0,texts:[],pan:'left',tilt:TILT,held:false},
  all:{who:{'apple cup':1,'grape cup':2,'apple left':2,'grape right':2,'grape left':2,'apple right':1},cups:1,texts:SNCHIPS}};
const COUNTS=new Set(['1','2','10','20']);
const snack=st=>['snacks',st,m=>{const W=SNW[st],d=m.drawn||{},bad=[],P=d.pieces||[],who={};P.forEach(p=>{const k=p.kind+' '+p.who;who[k]=(who[k]||0)+1});
  if(!eq(Object.entries(who).sort(),Object.entries(W.who).sort()))bad.push('pieces '+JSON.stringify(who));if(d.cups!==W.cups)bad.push(d.cups+' cups');
  if(!eq(m.texts,W.texts))bad.push('texts '+JSON.stringify(m.texts));
  const nums=[].concat(...(m.texts||[]).map(t=>t.match(/\d+(?:\.\d+)?/g)||[]));if(nums.some(n=>!COUNTS.has(n))||/\b(?:k?g|mol)\b/.test(joined(m)))bad.push('a number that is not a count: '+nums.join(', '));
  if(m.numbers!==false)bad.push('numbers '+m.numbers);
  P.forEach(p=>{if(p.kind==='apple'&&!(p.d>=120))bad.push('apple '+p.d+' px');if(p.kind==='grape'&&!(p.d>=60))bad.push('grape '+p.d+' px')});
  if(W.pan){if(d.pan!==W.pan||d.tilt!==W.tilt||d.held!==W.held||m.down!==W.pan||m.tilt!==W.tilt)bad.push('pan '+d.pan+' '+d.tilt+' held '+d.held+' (meta '+m.down+' '+m.tilt+')')}
  if(W.play){if(m.play!==W.play||!m.k0||!eq(m.k0.pieces,P))bad.push('the start picture is not '+W.play+' at k = 0: '+JSON.stringify(m.k0&&m.k0.pieces))}
  const ap=P.filter(p=>p.kind==='apple').map(p=>p.d),gr=P.filter(p=>p.kind==='grape').map(p=>p.d);
  return [`snacks ${st}: ${Object.entries(W.who).map(([k,n])=>n+' '+k).join(', ')}${W.cups?', '+W.cups+' cup(s)':''}${W.pan?', pan '+W.pan+' ('+W.tilt+'°'+(W.held?', held':'')+')':''}; texts ${JSON.stringify(W.texts)}; no number but a count; apples ${Math.min(...ap)} px, grapes ${Math.min(...gr)} px${W.play?'; the start picture is '+W.play+' at k = 0':''}`,!bad.length,bad]}];

/* gallon: the bars from 2661 g on one kg scale */
const BADGE_GAL='Calculations only: gasoline and octane are flammable.',GCAP='A drawn scale: masses calculated for pure octane.',EPA_LAB='EPA, gasoline: '+'8.887'+' kg CO₂';
const GSW={fuel:{R:['C8H18'],P:[]},epa:{R:['C8H18'],P:[],epa:1},x3:{R:['C8H18'],P:[],epa:1,x3:1},o2:{R:['C8H18','O2'],P:[],tot:['react']},
  prod:{R:['C8H18','O2'],P:['CO2','H2O'],tot:['react','prod'],same:1},'s17/ask':{R:['C8H18'],P:['CO2'],subject:1},vsepa:{R:[],P:['CO2'],epa:1,gap:1},'s18/ask':{R:[],P:['CO2'],epa:1,subject:1}};
const gallon=st=>['gallon',st,m=>{const W=GSW[st],bad=[],K=GALL.kg;
  ['C8H18','O2','CO2','H2O','EPA','react','prod'].forEach(k=>{if(m.kg[k]!==K[k])bad.push(k+' '+m.kg[k]+' kg, recomputed '+K[k])});
  if(m.galG!==GALL.g)bad.push('gallon '+m.galG+' g');
  if(!eq(m.rows.R,W.R)||!eq(m.rows.P,W.P))bad.push('rows '+JSON.stringify(m.rows));
  W.R.concat(W.P).forEach(f=>{if(!(has(m,U(f)+' '+K[f]+' kg')||has(m,U(f))&&has(m,K[f]+' kg')))bad.push('no label "'+U(f)+' '+K[f]+' kg"')});
  ['O2','H2O'].forEach(f=>{if(!W.R.concat(W.P).includes(f)&&(m.texts||[]).some(t=>t.startsWith(U(f))))bad.push(f+' drawn')});
  const tot=(m.texts||[]).filter(t=>t===K.react+' kg').length;if(tot!==(W.tot||[]).length)bad.push(tot+' totals drawn');if(has(m,'=')!==!!W.same)bad.push('"=" '+has(m,'='));
  const epaL=has(m,EPA_LAB)||(has(m,'EPA, gasoline:')&&has(m,'8.887 kg CO₂')); /* one line, or two where the bar is short (a narrow room) */
  if(epaL!==!!W.epa)bad.push('EPA label '+epaL+' '+JSON.stringify((m.texts||[]).filter(t=>/EPA|8\.887/.test(t))));if(has(m,GALL.timesShown)!==!!W.x3)bad.push('"'+GALL.timesShown+'" '+has(m,GALL.timesShown));
  if(has(m,GALL.gapShown)!==!!W.gap)bad.push('"'+GALL.gapShown+'" '+has(m,GALL.gapShown));if(W.gap&&!(m.gap&&Math.abs(m.gap.percent-GALL.gap)<1e-6&&m.gap.shown===GALL.gapShown))bad.push('gap '+JSON.stringify(m.gap));
  if(!joined(m).includes(GCAP)&&!joined(m).replace(/ +/g,' ').includes(GCAP))bad.push('no caption');
  if(has(m,BADGE_GAL)===!!m.nb)bad.push('badge '+has(m,BADGE_GAL)+' with nb '+m.nb);
  if(!['0','2','4','6','8','10','12 kg'].every(t=>has(m,t)))bad.push('axis');
  const f=m.facts||{};(f.bars||[]).forEach(b=>{if(Math.abs(b.px-b.value*f.kx)>1)bad.push(b.f+' bar '+b.px+' px, '+b.value+' kg × '+f.kx)});
  if(f.epa&&Math.abs(f.epa.px-GAL.epaG/1000*f.kx)>1)bad.push('EPA bar '+f.epa.px);
  /* EPA's bar only on epa, x3, vsepa and s18/ask (none on o2 and prod, review 01 F3); laid out, its dashed bottom edge 12 px or more above
     the axis ticks (review 01 F4) */
  if(!!m.epa!==!!W.epa)bad.push('EPA bar in meta '+m.epa);const B=f.box||{};if(!!B.epa!==!!(W.epa&&m.facts))bad.push('EPA bar laid out '+!!B.epa);
  if(B.epa&&!(B.ticks&&B.ticks.y0-B.epa.y1>=12))bad.push('EPA bar '+(B.ticks?B.ticks.y0-B.epa.y1:'?')+' px above the ticks');
  if(!!W.subject!==!!m.subject)bad.push('subject '+m.subject);if(!(m.minShape>=60))bad.push('bar height '+m.minShape);
  return [`gallon ${st}: ${W.R.concat(W.P).map(f=>U(f)+' '+K[f]+' kg').join(', ')||'no bar'} from ${GALL.g} g (3.785 L × 1000 mL/L × 0.703 g/mL = ${GALL.raw.toFixed(3)} g)${W.tot?'; totals '+W.tot.map(k=>K[k]).join(' = '):''}${W.epa?'; '+EPA_LAB+(m.facts&&m.facts.box&&m.facts.box.epa?' ('+(m.facts.box.ticks.y0-m.facts.box.epa.y1)+' px above the ticks)':''):'; no EPA bar'}${W.x3?'; '+GALL.timesShown+' ('+GALL.times.toFixed(2)+')':''}${W.gap?'; '+GALL.gapShown+' ('+GALL.gap.toFixed(2)+'%)':''}; bars to scale; the caption${m.nb?'; no badge (check frame)':'; the badge'}${W.subject?'; no answer shown':''}`,!bad.length,bad]}];

/* rxnScenes: 6.2's methane scene and the molecule row */
const MCOUNT=(()=>{const E=eqParse(RX.methane.eq),s=T=>T.reduce((a,t)=>a+t.c,0);return {l:s(E.L),r:s(E.R)}})();
const scn=st=>['rxnScenes',st,m=>{const key=st==='methane/count'?'form':st.split('/')[1],bad=sceneCheck(m.scene,'methane',key);
  if(!balanced(RX.methane.eq)||!tallyEq(m.tally,tally(RX.methane.eq)))bad.push('tally '+JSON.stringify(m.tally));
  /* 6.2's sceneRoom: the equation, the tally and the molecule row stand in the side column's place while the column is hidden; when the
     column is shown (room side or side+band) its cards take that place and the picture stays where it was, every atom kept */
  const col=/side/.test(m.room||'');
  if(col){if(m.eq||m.tallyDrawn||m.molRow||m.side)bad.push('the column shown, yet the canvas draws in its place '+JSON.stringify([m.eq,m.tallyDrawn,m.molRow]))}
  else{if(key==='form'){const t=eqText(RX.methane.eq,true);if(m.eq!==t)bad.push('equation '+m.eq);if(!eq(m.tallyDrawn,tally(RX.methane.eq).map(r=>r.s+' '+r.l+' | '+r.r)))bad.push('tally drawn '+JSON.stringify(m.tallyDrawn))}
  if(st==='methane/count'){if(!eq(m.molecules,MCOUNT)||m.molRow!==MCOUNT.l+' | '+MCOUNT.r||!has(m,'Molecules (left | right)')||!has(m,MCOUNT.l+' | '+MCOUNT.r)||m.molFits!==true)bad.push('molecule row '+JSON.stringify([m.molecules,m.molRow]))}
  else if(m.molRow)bad.push('molecule row before count')}
  if(st==='methane/count'&&!eq(m.molecules,MCOUNT))bad.push('molecules '+JSON.stringify(m.molecules));
  if(key!=='start'&&st!=='methane/count'){const s=scheduleCheck(m.motion,1);s.forEach(x=>bad.push('motion: '+x))}
  if(!(m.minShape>=60))bad.push('smallest sphere '+m.minShape);
  return [`rxnScenes ${st}: the methane scene at ${key} as 6.2 (the reading's entries, the map, radii, gaps 12 px${key==='start'||key==='form'?' and 60 px':''}, shares)${key==='form'?(col?'; the side column shown, so its cards hold the column\'s place (no equation, tally or molecule row drawn there; 6.2\'s sceneRoom)':', the equation and the tally C 1 | 1, H 4 | 4, O 4 | 4'):''}${st==='methane/count'&&!col?', the molecule row '+MCOUNT.l+' | '+MCOUNT.r:''}${key!=='start'&&st!=='methane/count'?', one segment of 1.0 s or more at 400 px/s or less':''}`,!bad.length,bad]}];

/* molView: the reading's MOLS at 0.968 px per pm */
const MV=['C8H18','O2','CO2','H2O'];
const dia=(k,i)=>px(radius(k,i));
const atomLine=f=>{const c=parse(f);return U(f)+': '+Object.entries(c).map(([e,n])=>n+' '+e).join(' + ')+' = '+atomsOf(f)+' atoms'};
const mol=st=>['molView',st,m=>{const bad=[],M=m.mols||[];
  if(!eq(M.map(q=>q.key),MV))bad.push('molecules '+M.map(q=>q.key));
  M.forEach(q=>{const R=MOLS[q.key];if(!eq(q.coords,R.a))bad.push(q.key+' coordinates differ from the reading');if(q.src!==R.src)bad.push(q.key+' src '+q.src);
    if(q.n!==R.a.length||q.n!==atomsOf(q.key))bad.push(q.key+' '+q.n+' atoms');if(q.mm!==mmText(q.key))bad.push(q.key+' molar mass '+q.mm+', recomputed '+mmText(q.key));
    const want=R.a.map((a,i)=>dia(q.key,i));if(!eq(q.diams,want))bad.push(q.key+' diameters '+JSON.stringify(q.diams)+' not '+JSON.stringify(want));if(Math.min(...q.diams)<60)bad.push(q.key+' a sphere under 60 px')});
  if(m.scale!==K3)bad.push('scale '+m.scale);
  const W={four:MV.map(U),oct:[atomLine('C8H18')],mm:[].concat(...MV.map(k=>[U(k)].concat(k==='C8H18'?['Molar mass']:[],[mmText(k)+' g/mol']))) }[st];
  if(!eq((m.texts||[]).slice().sort(),W.slice().sort()))bad.push('texts '+JSON.stringify(m.texts)+' not '+JSON.stringify(W));
  if(m.live!==(st==='oct'))bad.push('live '+m.live);if(st==='oct'&&!(m.turn&&m.turn.secondsPerTurn>=20))bad.push('turn '+JSON.stringify(m.turn));
  if(st==='mm'&&!eq((m.facts||{}).chips,MV.map(k=>mmText(k)+' g/mol')))bad.push('chips '+JSON.stringify((m.facts||{}).chips));
  if(!(m.minShape>=60))bad.push('smallest sphere '+m.minShape);
  return [`molView ${st}: ${st==='oct'?'octane alone, '+atomLine('C8H18')+', turning (live)':MV.map(k=>U(k)+(st==='mm'?' '+mmText(k)+' g/mol':'')).join(', ')}; coordinates as the reading's MOLS; spheres ${[...new Set([].concat(...MV.map(k=>MOLS[k].a.map((a,i)=>a[0]+' '+dia(k,i)))))].join(', ')} px (0.968 px per pm, 60 or more)`,!bad.length,bad]}];

/* stoichMap: the map, the setup line, the struck units and the ring */
const NH3='N2 + 3H2 -> 2NH3',CH4E=PATHS[1].eq;
const PW={g1:[OCT,'C8H18','CO2','1.00'],wp:[OCT,'C8H18','CO2','1.00'],p1:[PATHS[1].eq,PATHS[1].a,PATHS[1].b,PATHS[1].g],eth:[PATHS[2].eq,PATHS[2].a,PATHS[2].b,PATHS[2].g],
  w1:[PATHS[3].eq,PATHS[3].a,PATHS[3].b,PATHS[3].g],w2:[OCT,'C8H18','H2O','1.00'],gal:null};
const MW={m1:[OCT,'C8H18','CO2','4.00'],m2:[OCT,'C8H18','O2','0.500'],m3:[CH4E,'CH4','H2O','3.00']};
/* stage: [kind, path, factors shown, result shown, ring, extra] */
const SMW={eq:['read'],molec:['read'],moles:['read'],ratio:['read'],
  'm1/given':['m2m','m1',0],'m1/ratio':['m2m','m1',1],'m1/result':['m2m','m1',1,1,1],'m2/given':['m2m','m2',0],'m2/wrong':['m2m','m2',1,1,0,{wrong:'upside down'}],'m2/result':['m2m','m2',1,1,1],
  'm3/given':['m2m','m3',0],'m3/result':['m2m','m3',1,1,1],'nh3/eq':['bare','nh3',-1],'nh3/ratio':['bare','nh3',1,0,1],
  'g1/given':['map','g1',0],'g1/s1':['map','g1',1],'g1/s2':['map','g1',2],'g1/s3':['map','g1',3,1,0],'g1/check':['map','g1',3,1,1],cmp:['cmp'],
  'wp/right':['wp','wp',3,1,1],'wp/upside':['wp','wp',3,1,0,{wrong:'upside down'}],'wp/noratio':['wp','wp',3,1,0,{wrong:'no mole ratio'}],'wp/coef':['wp','wp',1,1,0,{wrong:'grams by coefficients'}],
  'wp/twice':['wp','wp',3,1,0,{wrong:'coefficient used twice'}],'wp/asmoles':['wp','wp',2,1,0,{wrong:'grams as moles'}],map:['chain'],
  'p1/given':['map','p1',0],'p1/s1':['map','p1',1],'p1/s2':['map','p1',2],'p1/s3':['map','p1',3,1,1],'eth/result':['map','eth',3,1,1],
  'gal/vol':['vol'],'gal/co2':['map','gal:CO2',3,1,1],'gal/o2':['map','gal:O2',3,1,1],'gal/h2o':['map','gal:H2O',3,1,1],
  'w1/given':['map','w1',0],'w1/result':['map','w1',3,1,1],'w2/given':['map','w2',0],'w2/result':['map','w2',3,1,1]};
const SUBJECT=['eq','nh3/eq','g1/given'];
const pathFor=k=>k.startsWith('gal:')?GALL.P[k.slice(4)]:pathOf(...PW[k]);
/* the factors of a wrong path, as its rule writes it */
const wrongFactors=(name,P)=>{const R=pathFactors(P);return {'upside down':[R[0],{num:P.den+' mol '+P.a,den:P.num+' mol '+P.b},R[2]],'no mole ratio':[R[0],{slot:1},R[2]],
  'grams by coefficients':[{num:P.num+' g '+P.b,den:P.den+' g '+P.a}],'coefficient used twice':[R[0],R[1],{num:P.num+' × '+P.Mb+' g '+P.b,den:'1 mol '+P.b}],'grams as moles':[R[1],R[2]]}[name]};
const ftext=f=>f.slot?{slot:1}:{num:f.num,den:f.den};
const stoich=st=>['stoichMap',st,m=>{const [kind,pk,n,res,ring,x]=SMW[st],bad=[],f=m.facts||{};let line='';
  if(m.kind!==(kind==='chain'?'map':kind==='vol'?'vol':kind))bad.push('kind '+m.kind);if(SUBJECT.includes(st)!==!!m.subject)bad.push('subject '+m.subject);
  if(m.eqAll&&!balanced(m.eqAll))bad.push(m.eqAll+' not balanced');
  if((m.texts||[]).some(t=>NO_MARKS.test(t)))bad.push('a mark no canvas may hold');
  if(kind==='read'){const E=eqParse(OCT),cs=E.L.concat(E.R).map(t=>t.c),eqT=eqText(OCT);if(m.eqDrawn!==OCT||f.eq!==eqT||f.eqPx!==64)bad.push('equation '+f.eq+' at '+f.eqPx);
    const molec=cs.map((c,i)=>i?String(c):c+' molecules'),moles=cs.map(c=>c+' mol');
    if(st==='eq'&&!eq(m.texts,[eqT]))bad.push('texts '+JSON.stringify(m.texts));
    if(st==='molec'||st==='moles'){if(!eq(f.molec,molec))bad.push('molecule chips '+JSON.stringify(f.molec))}
    if(st==='moles'&&(!eq(f.moles,moles)||f.bridge!=='× 6.022 × 10²³'||!has(m,'× 6.022 × 10²³')))bad.push('mole chips '+JSON.stringify([f.moles,f.bridge]));
    if(st==='ratio'&&!eq(f.ratio,{num:String(coefOf(OCT,'CO2')),den:String(coefOf(OCT,'C8H18')),text:coefOf(OCT,'CO2')+' mol CO2 / '+coefOf(OCT,'C8H18')+' mol C8H18'}))bad.push('ratio '+JSON.stringify(f.ratio));
    line=st==='eq'?'the octane equation alone at 64 px':st==='molec'?'chips '+molec.join(', '):st==='moles'?'"× 6.022 × 10²³" and '+moles.join(', '):'the factor '+coefOf(OCT,'CO2')+' mol CO₂ / '+coefOf(OCT,'C8H18')+' mol C₈H₁₈ from the coefficients'}
  else if(kind==='cmp'){const a=uText(2*toU(mmText('C8H18')),2),b=uText(16*toU(mmText('CO2')),2),w={a:'2 mol C8H18 = '+a+' g',b:'16 mol CO2 = '+b+' g',mol:(16/2)+' to 1',mass:'about '+Math.round(+b/+a)+' to 1'};
    if(!eq(f.cmp,w)||m.cmp.a!==a||m.cmp.b!==b)bad.push('cmp '+JSON.stringify(f.cmp));line=w.a+', '+w.b+': moles '+w.mol+', mass '+w.mass}
  else if(kind==='chain'){const w=['Grams of A','Moles of A','Moles of B','Grams of B'];if(!eq((f.stations||[]).map(s=>s.name),w)||!eq(f.bridges,['÷ molar mass of A','× mole ratio, B over A','× molar mass of B']))bad.push('map '+JSON.stringify([f.stations,f.bridges]));
    line='the bare map: '+w.join(' → ')}
  else if(kind==='vol'){const raw=GALL.raw,w=['3.785 L','1000 mL / 1 L','0.703 g / 1 mL',GALL.g+' g',GALL.kg.C8H18+' kg'],F=[{num:'1000 mL',den:'1 L'},{num:'0.703 g',den:'1 mL'}],c=cancel('3.785 L',F);
    if(!eq(f.setup,w)||!eq(m.factors.map(ftext),F))bad.push('setup '+JSON.stringify(f.setup));if(!eq(f.struck,c.struck)||!eq(f.left,c.left)||f.ring!==c.left[0])bad.push('units '+JSON.stringify([f.struck,f.left,f.ring]));
    if(sigRound(setupValue('3.785 L',F),4)!==GALL.g)bad.push('value');if(!m.badge||f.badge!==BADGE_GAL)bad.push('badge');line=w.slice(0,3).join(' × ')+' = '+w[3]+' ('+raw.toFixed(3)+'), '+w[4]+'; struck '+c.struck.join(', ')+', left '+c.left.join(', ')}
  else{const isM=kind==='m2m'||kind==='bare';let P,given,F,wrongN=x&&x.wrong;
    if(kind==='bare'){const num=coefOf(NH3,'NH3'),den=coefOf(NH3,'H2');given='mol H2';F=[{num:num+' mol NH3',den:den+' mol H2'}];P={a:'H2',b:'NH3'}}
    else if(kind==='m2m'){P=molPath(...MW[pk]);given=P.n+' mol '+P.a;F=[wrongN?{num:P.den+' mol '+P.a,den:P.num+' mol '+P.b}:{num:P.num+' mol '+P.b,den:P.den+' mol '+P.a}]}
    else{P=pathFor(pk);given=P.g+' g '+P.a;F=wrongN?wrongFactors(wrongN,P):pathFactors(P)}
    if(m.given!==given)bad.push('given '+m.given+' not '+given);
    if(!eq(m.factors.map(q=>q.slot?{slot:1}:{num:q.num,den:q.den}),F))bad.push('factors '+JSON.stringify(m.factors)+' not '+JSON.stringify(F));
    /* a mole ratio: its numbers are the two coefficients, the known substance on the bottom (the wrong path flips it on purpose) */
    m.factors.filter(q=>q.ratio).forEach(q=>{const top=unitOf(q.num).split(' ')[1],bot=unitOf(q.den).split(' ')[1],eqn=kind==='bare'?NH3:(P.eq||OCT);
      if(numOf(q.num)!==coefOf(eqn,top)||numOf(q.den)!==coefOf(eqn,bot))bad.push('ratio '+q.num+' / '+q.den+' not the coefficients');
      if(!q.bad&&bot!==P.a)bad.push('ratio '+q.num+' / '+q.den+': the known substance not on the bottom')});
    const shown=n<0?[]:F.slice(0,n),c=cancel(given,shown),cAll=cancel(given,F);
    if(m.shownFactors!==n)bad.push('factors shown '+m.shownFactors+' not '+n);
    if(n>=0&&f.setup){if(!eq(f.struck,c.struck))bad.push('struck '+JSON.stringify(f.struck)+' not '+JSON.stringify(c.struck));if(!eq(f.left,res||n===F.length?c.left:cAll.left))bad.push('left '+JSON.stringify(f.left)+' not '+JSON.stringify(c.left))}
    if(n<0&&(f.setup||m.ring||m.result))bad.push('the factor or a result shown on the check subject');
    /* the result: computed here; a right one rings the one unit left, a wrong one is struck with its word */
    let want=null;if(res){if(wrongN){const v=kind==='m2m'?+P.n*P.den/P.num:WRONG_RULE[wrongN](P),vs=setupValue(given,F),sf=kind==='m2m'?sigOf(P.n):sigOf(P.g);
        if(Math.abs(v-vs)>1e-9*Math.abs(v))bad.push('the faulty setup gives '+vs+', the rule '+v);want=sigRound(vs,sf)+(kind==='m2m'?'':' g '+P.b);
        if(!m.resultStruck||!(m.wrong&&m.wrong.name===wrongN&&m.wrong.shown===sigRound(v,sf)))bad.push('wrong '+JSON.stringify(m.wrong));if(m.ring)bad.push('a wrong result ringed');
        if(!(f.bad||[]).some(b=>b.includes(wrongN))&&!(f.word||'').includes(wrongN))bad.push('no word "'+wrongN+'"')}
      else{want=isM?P.shown+' mol '+P.b:P.gb+' g '+P.b;if(m.resultStruck||m.wrong)bad.push('a right result struck')}
      if(m.result!==want)bad.push('result '+m.result+' not '+want)}
    else if(m.result)bad.push('a result before its step: '+m.result);
    if(!!m.ring!==!!ring)bad.push('ring '+m.ring);
    if(ring){const L=c.left;if(L.length!==1||c.leftDen.length||f.ring!==L[0]||(want&&!want.endsWith(L[0])))bad.push('ring on '+f.ring+', left '+JSON.stringify(L)+' / '+JSON.stringify(c.leftDen))}
    /* the map: four stations (two for a mole-to-mole path), "?" until its step; each bridge with its step */
    if(f.stations&&kind==='map'){const v=[P.g+' g',P.na+' mol',P.nb+' mol',P.gb+' g'].map((s,i)=>i&&i>n&&!(i===3&&n===3)?'?':s);if(!res&&n<3)v[3]='?';
      const w=[['Grams of',P.a],['Moles of',P.a],['Moles of',P.b],['Grams of',P.b]].map(([a,b],i)=>({name:a+' '+b,value:i<=n?v[i]:'?'}));
      if(!eq(f.stations,w))bad.push('stations '+JSON.stringify(f.stations)+' not '+JSON.stringify(w));
      const br=['÷ '+P.Ma+' g/mol','× '+P.num+'/'+P.den,'× '+P.Mb+' g/mol'].map((b,i)=>i<n?b:null);if(!eq(f.bridges,br))bad.push('bridges '+JSON.stringify(f.bridges))}
    if(f.stations&&kind==='m2m'){const w=[{name:'Moles of '+P.a,value:P.n+' mol'},{name:'Moles of '+P.b,value:res&&!wrongN?P.shown+' mol':'?'}];if(!eq(f.stations,w))bad.push('stations '+JSON.stringify(f.stations))}
    if(kind==='map'&&!f.stations&&!(f.mapDropped&&st!=='g1/given'))bad.push('no map');
    if(f.setup){const w=[given].concat(shown.map(q=>q.slot?'(no mole ratio)':q.num+' / '+q.den),res?[want]:[]);if(!eq(f.setup,w))bad.push('setup '+JSON.stringify(f.setup)+' not '+JSON.stringify(w))}
    if(pk&&pk.startsWith('gal:')&&(!m.badge||f.badge!==BADGE_GAL&&!m.nb))bad.push('badge');if(!(pk&&pk.startsWith('gal'))&&m.badge)bad.push('a gallon badge off the gallon');
    if(SUBJECT.includes(st)&&(m.result||m.ring||c.struck.length||(f.stations||[]).slice(1).some(s=>s.value!=='?')))bad.push('the check subject shows an answer');
    line=(kind==='bare'?'mol H₂ × '+F[0].num+' / '+F[0].den:given+(shown.length?' × '+shown.map(q=>q.slot?'(no mole ratio)':q.num+' / '+q.den).join(' × '):''))+(res?' = '+want:'')+(wrongN?' ('+wrongN+', struck)':'')+
      (shown.length?'; struck '+(c.struck.join(', ')||'none')+(ring?', ringed '+c.left[0]:''):'')+(kind==='map'&&P.na&&n>0?'; '+P.na+' mol, '+P.nb+' mol':'')}
  return [`stoichMap ${st}: ${line}`,!bad.length,bad]}];

const SN=Object.keys(SNW),GSN=Object.keys(GSW),RXS=['methane/start','methane/break','methane/move','methane/form','methane/count'],MVS=['four','oct','mm'],SMS=Object.keys(SMW);
const STAGES=[...SN.map(snack),...GSN.map(gallon),...RXS.map(scn),...MVS.map(mol),...SMS.map(stoich)];
module.exports={parse,eqParse,eqText,tally,tallyEq,lowest,balanced,coefs,uni,U,eq,has,AMASS,MOLS,IONS,RX,PATHS,GAL,GALL,OCT,NH3,
  plain,roundDp,sigRound,sigOf,toU,mmU,uText,mmText,atomsOf,coefOf,pathOf,molPath,unitOf,numOf,cancel,setupValue,pathFactors,wrongFactors,WRONG_RULE,
  COV,radius,px,K3,SCN,KEYS,READING_VIEW,FLOOR_EXC,FLOOR,floorOf,floorFails,CH4_FLOOR,ch4Check,place,proj,mirror,sceneWant,gapOf,sceneCheck,MCOUNT,
  motionRun,motionStats,overlapRule,pressCheck,motionCheck,ENTRY_AT,ENTRY_TOL,entryCheck,scheduleCheck,lumH,contrast,PANEL64,NO_MARKS,
  RECIPE,SNCHIPS,SNW,GSW,BADGE_GAL,GCAP,EPA_LAB,SMW,MW,PW,SUBJECT,STAGES,SN,GSN,RXS,MVS,SMS,MV,atomLine};
