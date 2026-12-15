// Lesson 6.2: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-62: formulas, equations, tallies, coefficients and lowest terms parsed here; the five questions of the reading's "Questions to
// ask, in order" applied here to the formulas (a classifier of its own); the activity series read from the reading's table; the
// reading's molecules, ions and reaction scenes read from unit6/reading-6-2.html itself; the full Cordero radius (carbon by its bonds,
// ions at their atoms' radii); scene positions recomputed from the reading's entries plus the moves and rigid turns report 01 lists, at
// each scene's one scale; particle gaps (12 px at every key, 60 px at start and form), the water mirror rule, the charge totals and the
// lab switches recomputed from the reported geometry; motionRun samples the regrouping tweens at 60 Hz (6.1's, copied).
// No mass, molar mass, mole or gram anywhere in the lesson (the teacher's word): NO_TERMS names the words no canvas text may hold.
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
/* the elements in order of first appearance, left to right */
const orderOf=E=>{const o=[];E.L.concat(E.R).forEach(t=>Object.keys(parse(t.f)).forEach(s=>{if(!o.includes(s))o.push(s)}));return o};
const tally=(eq,order)=>{const E=typeof eq==='string'?eqParse(eq):eq,a=countSide(E.L),b=countSide(E.R);
  return (order||orderOf(E)).map(s=>({s,l:a[s]||0,r:b[s]||0,mark:(a[s]||0)===(b[s]||0)?'=':'≠'}))};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lowest=eq=>{const E=typeof eq==='string'?eqParse(eq):eq;return E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1};
const balanced=(eq,order)=>tally(eq,order).every(r=>r.mark==='=');
const coefs=eq=>{const E=typeof eq==='string'?eqParse(eq):eq;return E.L.concat(E.R).map(t=>t.c)};
const tallyEq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&JSON.stringify(a.map(r=>[r.s,r.l,r.r,r.mark||(r.ok?'=':'≠')]))===JSON.stringify(b.map(r=>[r.s,r.l,r.r,r.mark]));

/* the reading's data (unit6/reading-6-2.html: const MOLS, IONS, the captions and const RX), read from the reading itself */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-2.html'),'utf8');
const AT=READ.indexOf('\nconst dia=(a,b,L)=>');
const cut=(a,b)=>{const i=READ.indexOf('\n'+a,AT)+1,j=READ.indexOf(b,i);if(AT<0||i<1||j<0)throw new Error('reading: '+a);return READ.slice(i,j+b.length)};
const RD=new Function(cut('const dia=','\n')+cut('const MOLS={','\n};')+'\n'+cut('const tri=','\n')+cut('const one=','\n')+cut('const IONS={','\n};')+'\n'+
  cut('const ION_CAP=','\n')+cut('const SOLID_CAP=','\n')+cut('const MOL_CAP=','\n')+cut('const RX={','\n};')+'\nreturn {MOLS,IONS,RX,ION_CAP,SOLID_CAP,MOL_CAP};')();
/* brief 02a item 2: slide 7's burning magnesium is the 6.1 reading's scene mgo (unit6/reading-6-1.html, RX.mgo), with its ions Mg and
   Mg2+ (IONS) and its O2 (MOLS), read from that reading the same way; its O2 must be the 6.2 reading's (whose RX carries the same mgo) */
const READ1=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-1.html'),'utf8'),AT1=READ1.indexOf('\nconst dia=(a,b,L)=>');
const cut1=(a,b)=>{const i=READ1.indexOf('\n'+a,AT1)+1,j=READ1.indexOf(b,i);if(AT1<0||i<1||j<0)throw new Error('reading 6.1: '+a);return READ1.slice(i,j+b.length)};
const RD1=new Function(cut1('const dia=','\n')+cut1('const MOLS={','\n};')+'\n'+cut1('const tri=','\n')+cut1('const one=','\n')+cut1('const IONS={','\n};')+'\n'+
  cut1('const ION_CAP=','\n')+cut1('const SOLID_CAP=','\n')+cut1('const MOL_CAP=','\n')+cut1('const RX={','\n};')+'\nreturn {MOLS,IONS,RX,SOLID_CAP};')();
if(JSON.stringify(RD1.MOLS.O2.a)!==JSON.stringify(RD.MOLS.O2.a)||RD1.SOLID_CAP!==RD.SOLID_CAP)throw new Error('reading 6.1: O2 or SOLID_CAP differs from 6.2');
/* brief 02b item 2: the mgo `form` caption cut to the register (RULES 7: no sentence over 14 words). Source: the 6.1 reading's RX.mgo
   say[3] (unit6/reading-6-1.html, the scene's line "say:[...]"), 17 words; the cut drops "as in the MgO crystal" (the band's SOLID_CAP
   "One formula unit stands for a whole crystal." carries the crystal) and is 13 words; the teacher note keeps the reading's full line.
   The other three mgo captions are the reading's, unchanged. */
const MGO_FORM_READING='Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO.',MGO_FORM_CUT='Mg²⁺ and O²⁻ ions, 211 pm apart, make two formula units of MgO.';
if(RD1.RX.mgo.say[3]!==MGO_FORM_READING||MGO_FORM_READING.replace(' as in the MgO crystal,',',')!==MGO_FORM_CUT||MGO_FORM_CUT.split(' ').length!==13)throw new Error('reading 6.1: RX.mgo say[3] or its cut');
const MOLS=RD.MOLS,IONS=Object.assign({},RD.IONS,{Mg:RD1.IONS.Mg,'Mg2+':RD1.IONS['Mg2+']}),RX=Object.assign({},RD.RX,{mgo:Object.assign({},RD1.RX.mgo,{say:RD1.RX.mgo.say.map((t,i)=>i===3?MGO_FORM_CUT:t)})}),molOf=k=>MOLS[k]||IONS[k];
/* the activity series, the reading's table (§6.2.3, "most reactive first"), read across its rows */
const SERIES=(()=>{const m=/<table class="sum u62as">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/.exec(READ);if(!m)throw new Error('reading: the activity series table');
  return [...m[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(x=>x[1].replace(/<sub>(\d+)<\/sub>/g,'$1').replace(/<[^>]+>/g,'').split(',').map(s=>s.trim()))})();
const SER=[].concat(...SERIES);
/* a lone metal replaces a metal (or hydrogen) that stands below it in the series */
const above=(a,b)=>SER.indexOf(a)>=0&&SER.indexOf(b)>=0&&SER.indexOf(a)<SER.indexOf(b);
/* an ion's name as printed: the charge from IONS (the "3" of NO₃⁻ a subscript, the "2" of O²⁻ the charge) */
const ionName=k=>{const q=(IONS[k]||{}).q;if(!q)return k;const n=Math.abs(q),base=k.slice(0,k.length-(n>1?String(n).length+1:1));return uni(base)+(n>1?SUP[n]:'')+(q>0?'⁺':'⁻')};
/* Cordero 2008 covalent radii (pm); carbon by its bonds (single 76, double 73, triple 69); ions at their atoms' radii */
const COV={H:31,N:71,O:66,Na:166,Cl:102,K:203,Br:120,Ag:145,Al:121,Fe:132,Mg:141};
const radius=(k,i)=>{const m=molOf(k),e=m.a[i][0];if(e!=='C')return COV[e];const o=Math.max(1,...m.b.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]));return {1:76,2:73,3:69}[o]};
const K3=.968,px=(r,k)=>Math.round(2*r*(k||K3)*10)/10;
/* the deck's scenes (report 01): the reading's view; k each scene's one scale (px per pm), the deck's 0.968 where the scene fits its
   drawing area, else the largest that fits at every key; the whole-particle moves (pm, the same at every key that uses the place: "r2"
   the third reactant instance, "p3" the fourth product instance; thermite's ions one by one); the rigid turns (Euler degrees about x, y,
   z, about the particle's centroid, before the reading's spin): methane's waters about their bisector, its CH₄ so that its spheres show
   the most of their discs; runits / units: the ions of one formula unit, one particle (reactant and product instances) */
const SCN={hcl:{view:[-10,14],k:K3,moves:{},turns:{}},
  h2o2:{view:[-10,14],k:K3,moves:{},turns:{p0:[-14.2,0,0],p1:[-14.2,0,0]}},
  methane:{view:[-10,14],k:K3,moves:{p1:[136,28,0],p2:[-136,28,0]},turns:{r0:[132,196,76],p1:[-14.2,0,0],p2:[-14.2,0,0]}},
  halogen:{view:[-10,14],k:.48,moves:{r1:[291.5,-127,48.4],r2:[465.9,-46.4,90.5],r3:[663.6,-127,188],r4:[838,-46.4,230.1],p0:[291.5,-127,48.4],p1:[448.9,-29,83.1],p2:[663.6,-127,188],p3:[821,-29,222.7],r0:[849.3,142.7,85.8],p4:[233.8,142.7,-22.7]},turns:{r0:[0,0,90],p4:[0,0,90]},runits:[[1,2],[3,4]],units:[[0,1],[2,3]]},
  silver:{view:[-10,14],k:.52,moves:{r0:[466.7,-250.7,59.7],r1:[608.4,-291.4,130.3],r2:[1031.8,-271.1,245.6],r3:[540.2,-209,178.5],p0:[275.7,-0.7,59.7],p3:[270,41,97],p1:[926.7,-291.4,186.4],p2:[1031.8,-271.1,245.6]},turns:{},runits:[[0,1],[2,3]],units:[[0,3],[1,2]]},
  thermite:{view:[-10,14],k:.47,moves:{r0:[260,90,0],r1:[260,-24,0],r2:[252.4,33,0],r3:[267.6,33,0],r4:[260,163,0],p0:[260,90,0],p1:[260,-24,0],p2:[267.5,33,0],p3:[252.5,33,0],p4:[260,152,0],r5:[-625,-287,0],r6:[145,-137,0],p5:[-625,-325,0],p6:[145,-175,0]},turns:{},runits:[[0,1,2,3,4]],units:[[0,1,2,3,4]]},
  mgo:{view:[-10,14],k:.79,moves:{r0:[-43,13.1,0],r1:[43,-13.1,0],p0:[-73,73.1,0],p1:[-84.5,141.8,0],p2:[73,-73.1,0],p3:[91.2,12.5,0]},turns:{},units:[[0,1],[2,3]]}};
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
/* the badge-gap rule (brief 01a item 4): a charge badge reads as its own particle's when its disc's gap to the particle's nearest sphere
   is at most one third of its gap to any other sphere. discs: the badge discs as painted (the layout instrument's records, in paint order,
   which is sc.badges' order); spheres: this file's projection of sc.atoms (pm, at the key's radii) about the drawn scene origin */
const BADGE_GAP=1/3;
function badgeGaps(sc,discs){const o=sc.placed||{ox:0,oy:0},r1=v=>Math.round(v*10)/10;
  const P=sc.atoms.map(a=>{const q=proj(a.pos,sc.view,sc.scale);return {name:a.name,x:o.ox+q[0],y:o.oy+q[1],r:a.px/2}});
  return (sc.badges||[]).map((b,i)=>{const d=(discs||[])[i],id=b.text+' ('+b.particle.join(' ')+')';
    if(!d)return {badge:b.text,particle:b.particle.join(' '),id,own:null,other:null,nearest:null,ratio:null,pass:false,missing:true};
    const g=p=>Math.hypot(d.cx-p.x,d.cy-p.y)-p.r-d.r,go=Math.min(...P.filter(p=>b.particle.includes(p.name)).map(g)),
      oth=P.filter(p=>!b.particle.includes(p.name)).map(p=>({n:p.name,g:g(p)})).sort((a,c)=>a.g-c.g),gt=oth.length?oth[0].g:Infinity;
    return {badge:b.text,particle:b.particle.join(' '),id,own:r1(go),other:isFinite(gt)?r1(gt):null,nearest:oth.length?oth[0].n:null,ratio:isFinite(gt)?+(go/gt).toFixed(2):0,pass:go>=0&&go<=gt*BADGE_GAP}})}
/* badge clearance (the orchestrator's slide 9 item, after brief 02a item 3): in the scenes with unit badges (halogen, silver, mgo), every
   charge badge's disc edge 24 px or more from the disc edge of every sphere outside its own ion, so that no badge sits just under a
   neutral molecule or another ion. Same spheres and discs as badgeGaps; per badge its clearance and the sphere that sets it */
const BADGE_CLEAR=24;
const badgeClear=(sc,discs)=>badgeGaps(sc,discs).map(b=>({badge:b.badge,particle:b.particle,clear:b.other,nearest:b.nearest,pass:!b.missing&&b.other!=null&&b.other>=BADGE_CLEAR}));
/* named exceptions to the badge-gap rule: none (brief 01b; report 01a named five thermite badges, which the thermite scene's moved
   Al and Fe atoms now let meet the rule). A named entry {scene, key, badge, ratio} would be a ceiling the badge may not exceed */
const BADGE_EXC=[];
/* "not between" (brief 01b item 2b): a badge reads as its own particle's only if it sits between no two other spheres: for every pair of
   spheres outside its particle, the segment joining their centres passes no closer to the badge's centre than its radius plus 12 px.
   Same spheres and discs as badgeGaps; per badge the smallest margin (distance minus the badge's radius) and the pair that sets it */
const BETWEEN_PAD=12;
function segDist(x,y,a,b){const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-(a.x+t*dx),y-(a.y+t*dy))}
function badgeBetween(sc,discs){const o=sc.placed||{ox:0,oy:0},r1=v=>Math.round(v*10)/10;
  const P=sc.atoms.map(a=>{const q=proj(a.pos,sc.view,sc.scale);return {name:a.name,x:o.ox+q[0],y:o.oy+q[1],r:a.px/2}});
  return (sc.badges||[]).map((b,i)=>{const d=(discs||[])[i],id=b.text+' ('+b.particle.join(' ')+')';
    if(!d)return {badge:b.text,id,margin:null,pair:null,pass:false,missing:true};
    const O=P.filter(p=>!b.particle.includes(p.name));let m=Infinity,pr=null;
    for(let u=0;u<O.length;u++)for(let v=u+1;v<O.length;v++){const q=segDist(d.cx,d.cy,O[u],O[v]);if(q<m){m=q;pr=O[u].name+'–'+O[v].name}}
    const margin=isFinite(m)?m-d.r:null;return {badge:b.text,id,margin:margin==null?null:r1(margin),pair:pr,pass:margin==null||margin>=BETWEEN_PAD}})}
/* brief 02a items 2 and 3 (it replaces call 10 on slides 7, 9 and 10): each ionic compound reads as one unit. UNIT_WANT, the brief's
   list: the ions of each formula unit at start and break (the reactants') and at move and form (the products'). unitCheck, at one key of
   halogen, silver or mgo, from this file's projection of the reported atoms and the badge discs as painted: the units are the brief's
   pairs (and the sim's); each ion's badge stands on top of it, over its centre (2 px), touching it (its disc's gap to the ion's nearest
   sphere -0.5 to 2.5 px); the two badges of a unit at one height (2 px); the gap between a unit's two ions smaller than every gap from
   the unit to any other sphere, and 12 px or more where the unit is dissolved (AgCl and MgO, solids, keep the reading's 277 pm and
   211 pm, to 0.5 pm); at start and form every unit 60 px or more from every other particle. [] when every fact holds */
const UNIT_WANT={halogen:[[['K+','Br-'],['K+','Br-']],[['K+','Cl-'],['K+','Cl-']]],silver:[[['Ag+','NO3-'],['Na+','Cl-']],[['Ag+','Cl-'],['Na+','NO3-']]],
  mgo:[[],[['Mg2+','O2-'],['Mg2+','O2-']]]};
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
    if(solid){const a=P[u[0].ids[0]].pos,b=P[u[1].ids[0]].pos,dd=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(ki>=2&&key==='form'&&Math.abs(dd-solid)>.5)bad.push(nm+': '+r1(dd)+' pm apart, the reading\'s '+solid)}
    else if(!(inU>=12))bad.push(nm+': its ions '+r1(inU)+' px apart (12 or more)');
    if((key==='start'||key==='form')&&!(oth>=60))bad.push(nm+': '+r1(oth)+' px from another particle at '+key+' (60 or more)');
    out.push({unit:nm,inU:r1(inU),other:r1(oth),level:D[0]&&D[1]?r1(Math.abs(D[0].cy-D[1].cy)):null})});
  bad.units=out;return bad}
/* rows: badgeGaps results with scene and key; [] when every badge meets the rule or is a named exception at or under its ratio */
function badgeRuleFails(rows){const bad=[];rows.forEach(r=>{if(r.pass)return;const e=BADGE_EXC.find(x=>x.scene===r.scene&&x.key===r.key&&x.badge===r.id);
  if(!e||r.ratio==null||r.ratio>e.ratio+.005)bad.push(r.scene+' '+r.key+' '+r.id+': own gap '+r.own+' px, '+r.other+' px to '+r.nearest+' (ratio '+r.ratio+(e?', named ceiling '+e.ratio:'')+')')});return bad}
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

/* the reading's "Questions to ask, in order", applied to the formulas (this file's own classifier): 1 a fuel (C and H) and O₂ on the left
   and exactly CO₂ and H₂O on the right; 2 one reactant; 3 one product; 4 an element and a compound on each side; 5 two compounds on each
   side, partners swapped (the first element of each compound and the rest, AB + CD → AD + CB). The first "yes" names the type. */
const QUESTIONS=['1. A fuel and O₂, giving CO₂ and H₂O?','2. One reactant?','3. One product?','4. An element and a compound on each side?','5. Two compounds on each side, partners swapped?'];   // the item numbers with a dot (brief 02a item 6)
const TYPES=['combustion','decomposition','synthesis','single replacement','double replacement'];
const isElement=f=>Object.keys(parse(f)).length===1;
const partner=f=>{const m=/^([A-Z][a-z]?)\d*(.*)$/.exec(f),rest=m[2].replace(/^\((.*)\)\d*$/,'$1').replace(/^([A-Z][a-z]?)\d*$/,'$1');return [m[1],rest]};
function answers(eq){const E=typeof eq==='string'?eqParse(eq):eq,L=E.L.map(t=>t.f),R=E.R.map(t=>t.f);
  const fuel=L.some(f=>f!=='O2'&&parse(f).C&&parse(f).H);
  const q1=L.length===2&&L.includes('O2')&&fuel&&R.length===2&&R.slice().sort().join()==='CO2,H2O';
  const q4=L.length===2&&R.length===2&&L.filter(isElement).length===1&&R.filter(isElement).length===1;
  let q5=false;if(L.length===2&&R.length===2&&!L.some(isElement)&&!R.some(isElement)){const [a,b]=L.map(partner),r=R.map(partner).map(p=>p.join('|')).sort();
    q5=JSON.stringify(r)===JSON.stringify([[a[0],b[1]].join('|'),[b[0],a[1]].join('|')].sort())&&a[1]!==b[1]}
  return [q1,L.length===1,R.length===1,q4,q5].map(b=>b?'yes':'no')}
const typeOf=eq=>{const a=answers(eq),i=a.indexOf('yes');return i<0?null:TYPES[i]};
/* the reason chips of the "no" rows (sortFlow zn/no) */
const reasons=eq=>{const E=eqParse(eq);return [E.L.some(t=>t.f==='O2')?null:'no O₂',E.L.length+(E.L.length===1?' reactant':' reactants'),E.R.length+(E.R.length===1?' product':' products')]};
/* the type every equation of the lesson must have (plan sections 4 and 5) */
const EXPECT={'H2(g) + Cl2(g) -> 2HCl(g)':'synthesis','N2(g) + 3H2(g) -> 2NH3(g)':'synthesis','2H2O2(aq) -> 2H2O(l) + O2(g)':'decomposition','CaCO3(s) -> CaO(s) + CO2(g)':'decomposition',
  'Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)':'single replacement','2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)':'single replacement','AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)':'double replacement',
  'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)':'combustion','Fe2O3(s) + 2Al(s) -> Al2O3(l) + 2Fe(l)':'single replacement','CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)':'double replacement',
  'Zn + 2HCl -> ZnCl2 + H2':'single replacement','CO2 + 4H2 -> CH4 + 2H2O':null,'C3H8 + 5O2 -> 3CO2 + 4H2O':'combustion','C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(g)':'combustion',
  'C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(g)':'combustion','2Al + 3CuO -> Al2O3 + 3Cu':'single replacement','2KClO3 -> 2KCl + 3O2':'decomposition'};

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
const PANEL62=`window.__panel62=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the words no canvas text of the lesson may hold (the teacher's word: no mass, molar mass, mole or gram) */
const NO_TERMS=/(?<!\p{L})(?:mol|moles?|grams?|mass(?:es)?)(?!\p{L})|molar|g\/mol|avogadro/iu;

/* the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]]; scratch-check.js asserts them on the
   bench and chem.js on the deck */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* a drawn text as the meta reports it, the painter's space before a state symbol taken out; the texts that are words (not a charge mark) */
const tidy=t=>t.replace(/[\s\u2009]+\(/g,'(');
const words=m=>(m.texts||[]).filter(t=>!/^\d?[+−]$/.test(t));
const has=(m,t)=>(m.texts||[]).includes(t);
/* partners: the counts in the chips from the pairs and the lone dancers on the floor */
const countText=(pairs,alone)=>[pairs?pairs+(pairs>1?' pairs':' pair'):null,alone?alone+' alone':null].filter(Boolean).join(', ');
const pset=a=>(a||[]).map(p=>p.split('–').sort().join('–')).sort();
const HOOK={'hook/two':{dancers:'AB',pairs:[],before:null,chip:1},'hook/join':{dancers:'AB',pairs:['A–B'],before:[],chip:2},'hook/split':{dancers:'AB',pairs:[],before:['A–B'],chip:2},
  'hook/cut0':{dancers:'ABC',pairs:['B–C'],before:null,chip:1},'hook/cutin':{dancers:'ABC',pairs:['A–C'],before:['B–C'],chip:1},'hook/couples':{dancers:'ABCD',pairs:['A–B','C–D'],before:null,chip:1},
  'hook/swap':{dancers:'ABCD',pairs:['A–D','B–C'],before:['A–B','C–D'],chip:1}};
const hook=st=>['partners',st,m=>{const H=HOOK[st],n=H.dancers.length,alone=p=>[...H.dancers].filter(L=>!p.some(q=>q.includes(L))).length,
    want=H.chip===2?countText(H.before.length,alone(H.before))+' → '+countText(H.pairs.length,alone(H.pairs)):countText(H.pairs.length,alone(H.pairs));
  return [`partners ${st}: dancers ${H.dancers.split('').join(', ')}, pairs ${H.pairs.join(', ')||'none'}${H.before?' (before: '+(H.before.join(', ')||'none')+')':''}; the chip "${want}" counts them; no chemistry, no other number`,
    eq((m.dancers||[]).slice().sort().join(''),H.dancers)&&eq(pset(m.pairsAfter),pset(H.pairs))&&eq(pset(m.drawn&&m.drawn.pairs),pset(H.pairs))&&(!H.before||eq(pset(m.pairsBefore),pset(H.before)))&&
      m.chip===want&&eq(m.texts,[want])&&!m.eq&&!m.pattern,{m:{dancers:m.dancers,pairs:m.pairsAfter,before:m.pairsBefore,chip:m.chip,texts:m.texts},want}]}];
/* pattern stages: the line (the letters on the left are the letters on the right) and the tiles moved to the right side */
const PAT={'pattern/synth':['A + B → AB',['AB']],'pattern/decomp':['AB → A + B',['A','B']],'pattern/single':['A + BC → AC + B',['AC','B']],'pattern/double':['AB + CD → AD + CB',['AD','CB']],
  'pattern/comb':['fuel + O₂ → CO₂ + H₂O',['CO2','H2O']]};
const pat=st=>['partners',st,m=>{const [line,tiles]=PAT[st],[l,r]=line.split(' → '),letters=s=>s.replace(/[^A-D]/g,'').split('').sort().join('');
  return [`partners ${st}: the pattern line "${line}" drawn by the equation painter (${st==='pattern/comb'?'word tiles':'letters left = letters right: '+letters(l)}), the tiles ${tiles.join(', ')} on the right of the arrow, each at its product place at rest; the move starts from the reactant places`,
    m.pattern===line&&eq(m.tiles,tiles)&&(st==='pattern/comb'||letters(l)===letters(r))&&eq(m.texts,[line].concat(st==='pattern/comb'?tiles.map(uni):[]))&&!m.subject
      /* brief 02c: at rest every tile at its product place; the move starts from the reactant places (the start stage's picture) */
      &&m.start===false&&!!m.drawn&&!!m.drawn.places&&atPlaces(m.drawn.at,m.drawn.places.R)&&!!m.k0&&atPlaces(m.k0.at,m.k0.places&&m.k0.places.L),{pattern:m.pattern,tiles:m.tiles,texts:m.texts,at:m.drawn&&m.drawn.at,k0:m.k0&&m.k0.at}]}];
/* brief 02c: each pattern's start stage, at rest before the press: the same line, the reactants of the line as its tiles (no product
   word), every drawn tile at its reactant place, and the picture equal to its play stage's at k = 0 (the dry render meta reports) */
const near=(a,b)=>!!a&&!!b&&Math.abs(a.x-b.x)<=.5&&Math.abs(a.y-b.y)<=.5;
const atPlaces=(at,places)=>!!places&&(at||[]).length===Object.keys(places).length&&(at||[]).every(q=>near(q,places[q.t]));
const sameAt=(a,b)=>!!a&&!!b&&a.length===b.length&&a.every((q,i)=>q.t===b[i].t&&near(q,b[i]));
const pat0=st=>['partners',st+'0',m=>{const [line]=PAT[st],l=line.split(' → ')[0].split(' + '),comb=st==='pattern/comb',tiles=l.map(t=>comb?t.replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)):t);
  const d=m.drawn||{},k0=m.k0||{},want=[line].concat(comb?l:[]);
  return [`partners ${st}0: the start of ${st} at rest: the pattern line "${line}", the reactants ${l.join(', ')} as its tiles${comb?' (no product word)':''}, every drawn tile at its reactant place, the picture equal to ${st} at k = 0`,
    m.start===true&&m.play===st&&m.pattern===line&&eq(m.tiles,tiles)&&eq(m.texts,want)&&!m.subject&&d.places&&atPlaces(d.at,d.places.L)&&sameAt(d.at,k0.at)&&d.pattern===line,
    {pattern:m.pattern,tiles:m.tiles,texts:m.texts,at:d.at,places:d.places,k0:k0.at}]}];
const QUIZ='CaCl2(aq) + Na2CO3(aq) -> CaCO3(s) + 2NaCl(aq)';
/* the quiz's tiles from its own formulas: each reactant's first element and its rest are letters A, B / C, D; a product's tile is its two
   parts' letters */
const quizTiles=()=>{const E=eqParse(QUIZ),[a,b]=E.L.map(t=>partner(t.f)),L={[a[0]]:'A',[a[1]]:'B',[b[0]]:'C',[b[1]]:'D'};
  const one=f=>{const p=partner(f);return L[p[0]]+L[p[1]]};return {L:E.L.map(t=>one(t.f)),R:E.R.map(t=>one(t.f)),line:E.L.map(t=>one(t.f)).join(' + ')+' → '+E.R.map(t=>one(t.f)).join(' + ')}};
/* rxnTypes equation stages */
const RTEQ={s1:'N2(g) + 3H2(g) -> 2NH3(g)',lime:'CaCO3(s) -> CaO(s) + CO2(g)',sodium:'2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)'};
const eqStage=(st,eqs,o)=>['rxnTypes',st,m=>{o=o||{};const E=eqParse(eqs),T=tally(E),bad=[];
  if(m.eqAll!==eqs)bad.push('equation '+m.eqAll);if(m.eq!==eqText(E,true))bad.push('drawn '+m.eq);if(!tallyEq(m.tally,T)||m.balanced!==balanced(E))bad.push('tally '+JSON.stringify(m.tally));
  if(m.classified!==typeOf(E))bad.push('classified '+m.classified+', the five questions give '+typeOf(E));if(!lowest(E))bad.push('not in lowest terms');
  if(!!m.subject!==!!o.subject)bad.push('subject '+m.subject);if(!eq(m.brackets||null,o.brackets||null))bad.push('brackets '+JSON.stringify(m.brackets));
  if(!eq(m.marks||null,o.marks||null))bad.push('marks '+JSON.stringify(m.marks));const tl=o.tally?T.map(r=>r.s+' '+r.l+' | '+r.r):null;if(!eq(m.tallyDrawn||null,tl)&&!(o.tally&&has(m,'Atoms (left | right)')&&T.every(r=>has(m,r.l+' | '+r.r))))bad.push('tally drawn '+JSON.stringify(m.tallyDrawn));
  if(!o.tally&&has(m,'Atoms (left | right)'))bad.push('a tally on the canvas');
  if(o.texts&&!eq((m.texts||[]).map(tidy),o.texts))bad.push('texts '+JSON.stringify(m.texts));
  return [`rxnTypes ${st}: "${eqText(E,true)}" (${typeOf(E)}: the five questions; tally ${T.map(r=>r.s+' '+r.l+' | '+r.r).join(', ')}, balanced, lowest terms)${o.subject?'; the check subject: the equation alone, no answer':''}${o.brackets?'; brackets "'+o.brackets.join('", "')+'"':''}${o.marks?'; "'+o.marks.join('", "')+'"':''}${o.tally?'; the tally drawn':''}`,
    !bad.length,bad]}];
/* brief 01a item 1: the check subjects of slides 10 and 18, a scene's equation alone (states as the reading writes them): no picture, no
   ion (so no CAP), the type by the five questions; silver/solid adds "(s)" outlined on AgCl and the label "solid" */
const rxEq=(st,name,o)=>{const e=RX[name].eq,t=eqText(eqParse(e),true),base=eqStage(st,e,Object.assign({texts:o.marks?[t,'solid']:[t]},o));
  return ['rxnTypes',st,m=>{const [n,p,i]=base[2](m),bad=[];if(m.scene||m.charge||m.motion)bad.push('a scene, an ion or a motion drawn');if(m.type!==typeOf(e))bad.push('type '+m.type);
    if(o.solid){const E=eqParse(e),q=E.R.find(r=>r.st==='(s)');if(!q||q.f!=='AgCl')bad.push('(s) is not on AgCl')}
    return [n+'; the equation alone: no picture, no ion, no CAP',p&&!bad.length,bad.length?bad.concat(i&&i.length?i:[]):i]}]};
/* rxnTypes scene stages: the scene against the reading, the equation and its tally at form, the charge kept. Thermite's press from
   start to move passes the reading's break key: in the reading that key is the start key itself (no bond joins the ions of Fe₂O₃ or
   the Al atoms, so nothing parts), so the press moves in one segment, break → move (report 01) */
const scnStage=(st,name,key,o)=>['rxnTypes',st,m=>{o=o||{};const bad=sceneCheck(m.scene,name,key),E=eqParse(RX[name].eq),T=tally(E),W=sceneWant(name);
  if(m.eqAll!==RX[name].eq)bad.push('equation '+m.eqAll);if(m.classified!==typeOf(E)||m.type!==typeOf(E))bad.push('type '+m.type+' / '+m.classified+', the five questions give '+typeOf(E));
  if(!tallyEq(m.tally,T)||m.balanced!==true||!balanced(E)||!lowest(E))bad.push('tally '+JSON.stringify(m.tally));
  if(W.charge.react!==W.charge.prod||!eq(m.charge,[0,1,2,3].map(()=>W.charge.react)))bad.push('charge '+JSON.stringify(m.charge)+', the reading\'s ions sum to '+W.charge.react+' | '+W.charge.prod);
  const atForm=key==='form'&&!o.pic&&!o.cap;if(!o.pic&&atForm!==!!m.eq)bad.push((m.eq?'an':'no')+' equation drawn at '+key);if(atForm&&m.eq!==eqText(E,true))bad.push('equation drawn '+m.eq);
  if(atForm&&!T.every(r=>has(m,r.l+' | '+r.r)))bad.push('tally drawn '+JSON.stringify(m.texts));if(!atForm&&!o.pic&&!o.cap&&words(m).length)bad.push('texts at '+key+' '+JSON.stringify(m.texts));
  /* brief 02a item 2: slide 7's mgo frames draw the reading's step caption under the scene (the side column holds the card), no equation */
  if(o.cap){const say=W.say[KEYS.indexOf(key)];if(m.caption!==say||words(m).join(' ')!==say)bad.push('the step caption '+JSON.stringify(m.caption)+', its lines '+JSON.stringify(words(m))+', not the reading\'s "'+say+'" (wrapped at word breaks only)')}
  if(o.motion){const M=m.motion;if(!M)bad.push('no motion');else{const n=scheduleCheck(M,o.motion.length);n.forEach(x=>bad.push(x));if(!eq(M.segs.map(g=>g.from+' → '+g.to),o.motion))bad.push('segments '+M.segs.map(g=>g.from+' → '+g.to).join(', '))}}
  if(o.check)o.check(m,bad);
  if((m.texts||[]).some(t=>/series|above|below/.test(t)))bad.push('the series on the canvas');
  return [`rxnTypes ${st}: the ${name} scene at ${key} (the reading's entry plus the reported moves and turns, scale ${SCN[name].k} px per pm, every sphere 60 px or more, gaps 12 px and 60 px at start and form, 85% of every disc but the named floor, the reading's caption and charge labels, the total charge ${W.charge.react} at every key)${atForm?', its equation and tally drawn':''}${o.motion?', the press: '+o.motion.join(', then '):''}`,
    !bad.length,bad.length?bad:{size:m.scene&&m.scene.size,gap:m.scene&&m.scene.gap}]}];
/* sortFlow: the ladder, the classifier's answer for each row of the equation shown, the reasons and the result line */
const SF={zn:['Zn + 2HCl -> ZnCl2 + H2',0],'zn/no':['Zn + 2HCl -> ZnCl2 + H2',3],'zn/yes':['Zn + 2HCl -> ZnCl2 + H2',4],none:['CO2 + 4H2 -> CH4 + 2H2O',5],s3:[null,0],'s3/ans':['C3H8 + 5O2 -> 3CO2 + 4H2O',1]};
const RESULT={zn:null,'zn/no':null,'zn/yes':'single replacement',none:'fits none: describe what happens',s3:null,'s3/ans':'combustion'};
const sort=st=>['sortFlow',st,m=>{const [e,shown]=SF[st],bad=[];if(!eq(m.questions,QUESTIONS))bad.push('questions '+JSON.stringify(m.questions));
  if(e){const A=answers(e),t=typeOf(e);if(m.eq!==eqText(e))bad.push('equation '+m.eq);if(!eq(m.answers,A))bad.push('answers '+JSON.stringify(m.answers)+', the five questions give '+JSON.stringify(A));
    if(m.type!==t)bad.push('type '+m.type);if(m.shown!==shown)bad.push('rows shown '+m.shown);
    (m.rows||[]).forEach((r,i)=>{if(i<shown&&r.answer!==A[i])bad.push('row '+(i+1)+' '+r.answer);if(i>=shown&&r.answer!=null)bad.push('row '+(i+1)+' answered early')});
    const shownYes=A.slice(0,shown).indexOf('yes');if(shown&&shownYes>=0&&shownYes!==shown-1)bad.push('rows past the first yes');
    const rs=st==='zn/no'||st==='zn/yes'?reasons(e):null;if(!eq(m.reasons||null,rs))bad.push('reasons '+JSON.stringify(m.reasons));
    if(m.result!==RESULT[st]||(RESULT[st]&&m.resultDrawn!==RESULT[st]))bad.push('result '+m.result);
    if(RESULT[st]&&RESULT[st]!=='fits none: describe what happens'&&RESULT[st]!==t)bad.push('result line '+RESULT[st]+' is not the classifier\'s '+t);
    if(st==='none'&&(t!==null||A.includes('yes')))bad.push('none: '+JSON.stringify(A))}
  else{if(m.eq||m.shown||m.result||!m.subject)bad.push('the check subject shows '+JSON.stringify({eq:m.eq,shown:m.shown,result:m.result}))}
  return [`sortFlow ${st}: the five rows as the reading words them; ${e?'"'+eqText(e)+'": '+answers(e).map((a,i)=>(i+1)+' '+a).join(', ')+' (the classifier), '+shown+' answered'+(RESULT[st]?', "'+RESULT[st]+'"':''):'the empty ladder alone (the check subject)'}${st==='zn/no'?'; reasons '+reasons(e).join(', '):''}`,
    !bad.length,bad]}];
/* balBench: the stage's equation, coefficients, tally and marks, lowest terms, the step line */
const PRO='C3H8(g) + O2(g) -> CO2(g) + H2O(g)',ETH='C2H5OH(l) + O2(g) -> CO2(g) + H2O(g)',THE='Fe2O3(s) + Al(s) -> Al2O3(l) + Fe(l)',CUO='Al + CuO -> Al2O3 + Cu',KCL='KClO3 -> KCl + O2';
const withC=(e,cs)=>{const E=eqParse(e);E.L.concat(E.R).forEach((t,i)=>{t.c=cs[i]});return E};
const BX={'propane/skeleton':[PRO,[1,1,1,1],['C','H','O']],'propane/C':[PRO,[1,1,3,1],['C','H','O']],'propane/H':[PRO,[1,1,3,4],['C','H','O']],'propane/O':[PRO,[1,5,3,4],['C','H','O']],'propane/check':[PRO,[1,5,3,4],['C','H','O']],
  'ethanol/skeleton':[ETH,[1,1,1,1],['C','H','O'],{subject:1}],'ethanol/last':[ETH,[1,1,1,1],['C','H','O'],{hi:['O'],hiT:'O2'}],'ethanol/C':[ETH,[1,1,2,1],['C','H','O']],'ethanol/H':[ETH,[1,1,2,3],['C','H','O']],
  'ethanol/O':[ETH,[1,3,2,3],['C','H','O'],{step:'O: 4 + 3 = 7. Ethanol has 1, so O₂ gives 6.'}],'ethanol/check':[ETH,[1,3,2,3],['C','H','O']],
  'thermite/skeleton':[THE,[1,1,1,1],['Al','Fe','O']],'thermite/Al':[THE,[1,2,1,1],['Al','Fe','O']],'thermite/Fe':[THE,[1,2,1,2],['Al','Fe','O']],'thermite/O':[THE,[1,2,1,2],['Al','Fe','O'],{hi:['O']}],
  'cuo/skeleton':[CUO,[1,1,1,1],['Al','Cu','O'],{subject:1}],'cuo/balanced':[CUO,[2,3,1,3],['Al','Cu','O']],'kclo3/skeleton':[KCL,[1,1,1],['K','Cl','O'],{step:'One reactant: decomposition.'}],'kclo3/balanced':[KCL,[2,2,3],['K','Cl','O']]};
/* the plan's printed tallies, against which the computed ones are checked too */
const BTALLY={'propane/skeleton':'C 3|1 ≠, H 8|2 ≠, O 2|3 ≠','propane/check':'C 3|3 =, H 8|8 =, O 10|10 =','ethanol/check':'C 2|2 =, H 6|6 =, O 7|7 =','thermite/skeleton':'Al 1|2 ≠, Fe 2|1 ≠, O 3|3 =',
  'thermite/O':'Al 2|2 =, Fe 2|2 =, O 3|3 =','cuo/skeleton':'Al 1|2 ≠, Cu 1|1 =, O 1|3 ≠','cuo/balanced':'Al 2|2 =, Cu 3|3 =, O 3|3 =','kclo3/skeleton':'K 1|1 =, Cl 1|1 =, O 3|2 ≠','kclo3/balanced':'K 2|2 =, Cl 2|2 =, O 6|6 ='};
const tstr=T=>T.map(r=>r.s+' '+r.l+'|'+r.r+' '+r.mark).join(', ');
const bench=st=>['balBench',st,m=>{const [e,cs,ord,o={}]=BX[st],E=withC(e,cs),T=tally(E,ord),bad=[];
  if(m.eq!==eqText(E))bad.push('equation '+m.eq);if(m.eqStates!==eqText(E,true))bad.push('with states '+m.eqStates);if(!eq(m.coefficients,cs))bad.push('coefficients '+JSON.stringify(m.coefficients));
  if(!tallyEq(m.tally,T))bad.push('tally '+JSON.stringify(m.tally)+' not '+tstr(T));if(BTALLY[st]&&tstr(T)!==BTALLY[st])bad.push('computed tally '+tstr(T)+' is not the plan\'s '+BTALLY[st]);
  if(m.balanced!==balanced(E,ord))bad.push('balanced '+m.balanced);if(m.lowest!==lowest(E))bad.push('lowest '+m.lowest);if(balanced(E,ord)&&!lowest(E))bad.push('balanced but not in lowest terms');
  if(m.type!==typeOf(E))bad.push('type '+m.type);
  if(!!m.subject!==!!o.subject)bad.push('subject '+m.subject);if(o.subject&&(m.highlight||m.highlightTerm||(m.pulse||[]).length||cs.some(c=>c>1)||m.step))bad.push('the check subject shows an answer');
  if(!eq(m.highlight||null,o.hi||null)||(m.highlightTerm||null)!==(o.hiT||null))bad.push('highlight '+JSON.stringify([m.highlight,m.highlightTerm]));
  if((m.step||'')!==(o.step||''))bad.push('step "'+m.step+'"');
  if(o.step&&/^O: /.test(o.step)){const O=E.R.map(t=>t.c*(parse(t.f).O||0)),f=E.L.find(t=>t.f!=='O2'),fo=f.c*(parse(f.f).O||0),want='O: '+O.join(' + ')+' = '+O.reduce((a,b)=>a+b,0)+'. Ethanol has '+fo+', so O₂ gives '+(O.reduce((a,b)=>a+b,0)-fo)+'.';
    if(want!==o.step)bad.push('the step line\'s sums: '+want);const o2=E.L.find(t=>t.f==='O2');if(o2.c*2!==O.reduce((a,b)=>a+b,0)-fo)bad.push('O₂ gives '+o2.c*2)}
  if(o.step&&/decomposition/.test(o.step)&&typeOf(E)!=='decomposition')bad.push('type line');
  return [`balBench ${st}: ${eqText(E,true)}; tally ${tstr(T)}${balanced(E,ord)?' (balanced, lowest terms '+lowest(E)+')':''}${o.subject?'; the check subject: no coefficient, nothing highlighted':''}${o.hi?'; the '+o.hi.join()+' row'+(o.hiT?' and the '+uni(o.hiT)+' box':'')+' highlighted':''}${o.step?'; "'+o.step+'"':''}`,
    !bad.length,bad]}];
/* metalSwap: the change each beaker shows, which the series predicts */
const MS={'zn/start':[[0,0],['zinc strip','copper(II) sulfate solution']],'zn/after':[[1,0],['copper coating','the blue fades']],'cu/start':[[1,0,1],['copper coating','the blue fades','copper wire','zinc sulfate solution']],
  'cu/after':[[1,1,1],['copper coating','the blue fades','copper wire','no change']]};
const swap=st=>['metalSwap',st,m=>{const [s,labels]=MS[st],bad=[],B=m.beakers||[],zn=B.find(b=>b.metal==='Zn'),cu=B.find(b=>b.metal==='Cu');
  if(!zn||zn.inSolutionOf!=='Cu'||!cu||cu.inSolutionOf!=='Zn')bad.push('beakers '+JSON.stringify(B));
  if(zn&&(zn.abovePerSeries!==above('Zn','Cu')||!zn.shown||zn.after!==!!s[0]||zn.change!==(s[0]?(above('Zn','Cu')?'change':'none'):null)))bad.push('zinc beaker '+JSON.stringify(zn));
  if(cu&&(cu.abovePerSeries!==above('Cu','Zn')||cu.shown!==!!s[2]||cu.after!==!!s[1]||cu.change!==(s[1]?(above('Cu','Zn')?'change':'none'):null)))bad.push('copper beaker '+JSON.stringify(cu));
  if(!m.agrees)bad.push('the drawn change disagrees with the series');if(!eq(m.series,SERIES.map(r=>r.join(', '))))bad.push('series '+JSON.stringify(m.series));
  if(!eq(m.labels,labels))bad.push('labels '+JSON.stringify(m.labels));if(m.badge!=='Simulation only.'||!has(m,'Simulation only.'))bad.push('badge');if((m.numbers||[]).length||(m.texts||[]).some(t=>/\d/.test(t)))bad.push('a number');
  return [`metalSwap ${st}: ${labels.join(', ')}; Zn ${above('Zn','Cu')?'above':'below'} Cu in the reading's series (a change), Cu ${above('Cu','Zn')?'above':'below'} Zn (none); "Simulation only."; no numbers`,!bad.length,bad]}];
/* railWeld: the labels, the one temperature and the badge per stage */
const RW={gap:['rail end','gap: a few centimeters'],clamp:['mold','crucible: aluminum powder and iron oxide'],pour:['Molten iron'],trim:['joined rails']};
const BADGE_RW='Thermite is never done by students: a simulation or a video.';
const weld=st=>['railWeld',st,m=>{const bad=[];if(!eq(m.labels,RW[st]))bad.push('labels '+JSON.stringify(m.labels));const chips=st==='pour'?['about 2500 °C']:[];
  if(!eq(m.chips,chips))bad.push('chips '+JSON.stringify(m.chips));if(m.badge!==BADGE_RW||!m.badgeDrawn)bad.push('badge');
  const nums=(m.texts||[]).filter(t=>/\d/.test(t));if(!eq(nums,chips)||!m.onlyTemp)bad.push('numbers '+JSON.stringify(nums));
  return [`railWeld ${st}: ${RW[st].map(t=>'"'+t+'"').join(', ')}${chips.length?', the chip "about 2500 °C" under the label line':''}; the badge "${BADGE_RW}"; no other number`,!bad.length,bad]}];
const STAGES=[
  ...Object.keys(HOOK).map(hook),...[].concat(...Object.keys(PAT).map(st=>[pat0(st),pat(st)])),
  ['partners','pattern/quiz',m=>{const E=eqParse(QUIZ);return [`partners pattern/quiz: the check subject "${eqText(E,true)}" alone (${typeOf(E)} by the five questions): no tiles, no labels`,
    m.subject===true&&m.eq===eqText(E,true)&&eq(m.tiles,[])&&!m.pattern&&(m.texts||[]).length===1&&tidy(m.texts[0])===eqText(E,true)&&typeOf(E)==='double replacement'&&balanced(E)&&lowest(E),{texts:m.texts,tiles:m.tiles}]}],
  ['partners','pattern/quizans',m=>{const E=eqParse(QUIZ),Q=quizTiles(),want=E.L.concat(E.R).map((t,i)=>uni(t.f)+' = '+Q.L.concat(Q.R)[i]);
    return [`partners pattern/quizans: tiles ${want.join(', ')} (from the formulas' parts) and the line "${Q.line}"`,m.pattern===Q.line&&eq(m.tiles,want)&&!m.subject&&has(m,Q.line),{tiles:m.tiles,pattern:m.pattern}]}],
  ...Object.keys(RW).map(weld),
  scnStage('mgo/start','mgo','start',{cap:1}),scnStage('mgo/form','mgo','form',{cap:1,motion:['start → break','break → move','move → form']}),
  scnStage('hcl/start','hcl','start'),scnStage('hcl/break','hcl','break',{motion:['start → break']}),scnStage('hcl/move','hcl','move',{motion:['break → move']}),scnStage('hcl/form','hcl','form',{motion:['move → form']}),
  eqStage('s1/eq',RTEQ.s1,{subject:1,texts:['N₂(g) + 3H₂(g) → 2NH₃(g)']}),eqStage('s1/ans',RTEQ.s1,{brackets:['2 reactants','1 product'],texts:['N₂(g) + 3H₂(g) → 2NH₃(g)','2 reactants','1 product']}),
  scnStage('h2o2/start','h2o2','start'),scnStage('h2o2/break','h2o2','break',{motion:['start → break']}),scnStage('h2o2/move','h2o2','move',{motion:['break → move']}),scnStage('h2o2/form','h2o2','form',{motion:['move → form']}),
  eqStage('lime/eq',RTEQ.lime,{subject:1,texts:['CaCO₃(s) → CaO(s) + CO₂(g)']}),eqStage('lime/tally',RTEQ.lime,{brackets:['1 reactant','2 products'],tally:1}),
  scnStage('halogen/start','halogen','start'),scnStage('halogen/break','halogen','break',{motion:['start → break']}),scnStage('halogen/move','halogen','move',{motion:['break → move']}),scnStage('halogen/form','halogen','form',{motion:['move → form']}),
  eqStage('sodium/eq',RTEQ.sodium,{subject:1,texts:['2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)']}),eqStage('sodium/ans',RTEQ.sodium,{marks:["takes H's place",'set free'],texts:['2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)',"takes H's place",'set free']}),
  scnStage('silver/start','silver','start'),scnStage('silver/break','silver','break',{motion:[]}),scnStage('silver/move','silver','move',{motion:['break → move']}),scnStage('silver/form','silver','form',{motion:[]}),
  rxEq('silver/eqs','silver',{subject:1}),rxEq('silver/solid','silver',{marks:['(s) outlined','solid'],solid:1}),
  scnStage('methane/start','methane','start'),scnStage('methane/break','methane','break',{motion:['start → break']}),scnStage('methane/move','methane','move',{motion:['break → move']}),scnStage('methane/form','methane','form',{motion:['move → form']}),
  scnStage('co/subject','methane','form',{pic:1,check:(m,bad)=>{if(!m.subject||words(m).length||m.co)bad.push('the check subject shows '+JSON.stringify({texts:m.texts,co:m.co}))}}),
  scnStage('co/answer','methane','form',{pic:1,check:(m,bad)=>{const c=m.co||{},M=c.model||{},R=MOLS.CO;
    if(m.subject||!eq(c.labels,['plenty of oxygen','too little oxygen','CO, carbon monoxide'])||c.chip!=='no color, no smell'||!has(m,'plenty of oxygen')||!has(m,'too little oxygen')||!has(m,'no color, no smell'))bad.push('labels '+JSON.stringify(c));
    if(c.badge!=='No class activity makes CO.'||!has(m,'No class activity makes CO.'))bad.push('the canvas badge '+JSON.stringify(c.badge));
    if(M.key!=='CO'||M.src!==R.src||!eq(M.coords,R.a)||M.scale!==K3||!eq(M.radii,R.a.map((a,i)=>a[0]+' '+radius('CO',i)))||!eq(M.radiiPx,R.a.map((a,i)=>px(radius('CO',i))))||!(Math.min(...M.radiiPx)>=60))bad.push('the CO model '+JSON.stringify(M));
    if(!(M.minDisc>=.85&&M.minInk>=1))bad.push('the CO model shows '+M.minDisc+' of a disc, ink '+M.minInk)}}),
  scnStage('thermite/start','thermite','start'),scnStage('thermite/move','thermite','move',{motion:['break → move']}),scnStage('thermite/form','thermite','form',{motion:['move → form']}),
  rxEq('thermite/eqs','thermite',{subject:1}),
  ...['zn','zn/no','zn/yes','none','s3','s3/ans'].map(sort),
  ...Object.keys(BX).map(bench),
  ...Object.keys(MS).map(swap)];
module.exports={MGO_FORM_READING,MGO_FORM_CUT,BADGE_GAP,badgeGaps,BADGE_EXC,badgeRuleFails,BETWEEN_PAD,badgeBetween,parse,eqParse,eqText,tally,tallyEq,lowest,balanced,coefs,uni,MOLS,IONS,RX,SERIES,SER,above,ionName,COV,radius,px,K3,SCN,KEYS,READING_VIEW,FLOOR_EXC,FLOOR,floorOf,floorFails,CH4_FLOOR,ch4Check,BADGE_CLEAR,badgeClear,
  place,proj,mirror,sceneWant,gapOf,badgesWant,labCheck,sceneCheck,UNIT_WANT,unitCheck,QUESTIONS,TYPES,answers,typeOf,reasons,EXPECT,motionRun,motionStats,overlapRule,pressCheck,motionCheck,
  ENTRY_AT,ENTRY_TOL,entryCheck,scheduleCheck,lumH,contrast,PANEL62,NO_TERMS,STAGES,eq,has,RTEQ,QUIZ,quizTiles,BX,HOOK,PAT,RW,MS,SF};
