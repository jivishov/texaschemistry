// Lesson 6.1: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-61: the course's atomic masses as integers (0.001 u), sums in integer hundredths, half away from zero; formulas, equations,
// tallies and lowest terms parsed here; the reading's molecules, ions and reaction scenes read from unit6/reading-6-1.html itself;
// the full Cordero radius (carbon by its bonds, ions at their atoms' radii); scene positions recomputed from the reading's entries
// plus the moves report 01 lists and the rigid turns of brief 01b; particle gaps, the water mirror rule, the bag's arrows and the
// regrouping schedules recomputed from the reported geometry; motionRun samples the regrouping tweens at 60 Hz (brief 01b item 6).
// Brief 01c: the overlap rule on the sampled frames and the press checks (items 2 and 3); the one named floor exception (item 5); the
// numbers and terms the deck must not show (item 1: no mole, no molar mass), the molar masses computed here only to name those numbers.
// Brief 02a: acetic acid's move in the vinegar scene and the two reactants 60 px apart at start and break (APART, apartOf).
// Brief 02b: entering a scene shows its own key from the first paint and holds it (entryCheck, sampled after Next).
const fs=require('fs'),path=require('path');
const AM={H:1008,C:12011,N:14007,O:15999,Na:22990,Mg:24305,Al:26982,Cl:35450,K:39098,Cu:63546,Br:79904,Ag:107870};
const SUB='₀₁₂₃₄₅₆₇₈₉',uni=f=>f.replace(/\d/g,d=>SUB[d]);
/* a formula with brackets: {element: count} in order of first appearance */
function parse(f){let i=0;const rd=()=>{const m={},add=(s,n)=>{m[s]=(m[s]||0)+n};
    while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;const inner=rd();i++;let d='';while(/\d/.test(f[i]||''))d+=f[i++];const k=d?+d:1;for(const s in inner)add(s,inner[s]*k)}
      else{let s=f[i++];while(/[a-z]/.test(f[i]||''))s+=f[i++];let d='';while(/\d/.test(f[i]||''))d+=f[i++];add(s,d?+d:1)}}return m};return rd()}
const molar=f=>Object.entries(parse(f)).reduce((a,[s,n])=>a+AM[s]*n,0);            // 0.001 u
const half=(n,d)=>{const q=Math.floor(n/d),r=n-q*d;return 2*r>=d?q+1:q};               // n, d positive integers
const hund=f=>half(molar(f),10);                                                      // 0.01 g/mol
const p2=h=>(h<0?'−':'')+Math.floor(Math.abs(h)/100)+'.'+String(Math.abs(h)%100).padStart(2,'0');
const M2=f=>p2(hund(f));
const toH=s=>{const neg=/^[−-]/.test(s),[a,b='']=s.replace(/^[−-]/,'').split('.');const v=+a*100+ +(b+'00').slice(0,2);return neg?-v:v};
/* an equation "2H2 + O2 -> 2H2O" (state symbols allowed): terms {c, f, st} on each side */
const term=t=>{const m=/^(\d*)(.*?)(\((?:s|l|g|aq)\))?$/.exec(t.trim());return {c:m[1]?+m[1]:1,f:m[2],st:m[3]||''}};
const eqParse=s=>{const [l,r]=s.split('->');return {L:l.split(' + ').map(term),R:r.split(' + ').map(term)}};
const eqUni=E=>E.L.map(t=>(t.c>1?t.c:'')+uni(t.f)).join(' + ')+' → '+E.R.map(t=>(t.c>1?t.c:'')+uni(t.f)).join(' + ');
/* counts on one side, with a polyatomic unit counted whole where it stays whole ("NO3": in AgNO3 one, in Cu(NO3)2 two) */
function side(T,unit){const m={};T.forEach(t=>{let f=t.f,u=0;if(unit){const b=new RegExp('\\('+unit+'\\)(\\d*)');const x=b.exec(f);
    if(x){u=x[1]?+x[1]:1;f=f.replace(x[0],'')}else if(f.includes(unit)){u=1;f=f.replace(unit,'')}}
  if(u)m[unit]=(m[unit]||0)+t.c*u;Object.entries(parse(f)).forEach(([s,n])=>{m[s]=(m[s]||0)+t.c*n})});return m}
const tally=(eq,order,unit)=>{const E=typeof eq==='string'?eqParse(eq):eq,a=side(E.L,unit),b=side(E.R,unit);
  return order.map(s=>({s,l:a[s]||0,r:b[s]||0,mark:(a[s]||0)===(b[s]||0)?'=':'≠'}))};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lowest=E=>E.L.concat(E.R).map(t=>t.c).reduce(gcd)===1;
const balanced=(eq,order,unit)=>tally(eq,order,unit).every(r=>r.mark==='=');
/* "a + b = s g", "2 × a + b = s g", "2 × a = s g": the printed result from the printed addends */
function sumOk(s){const m=/^(.*) = ([\d.]+) g$/.exec(s);if(!m)return false;const tot=m[1].split(' + ').reduce((a,x)=>{const k=/^(\d+) × ([\d.]+)$/.exec(x);return a+(k?+k[1]*toH(k[2]):toH(x))},0);return tot===toH(m[2])}
const sum=a=>p2(a.reduce((s,x)=>s+x,0));

/* the reading's data (unit6/reading-6-1.html: const MOLS, the ions and const RX), read from the reading itself */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit6/reading-6-1.html'),'utf8');
const AT=READ.indexOf('\nconst dia=(a,b,L)=>');
const cut=(a,b)=>{const i=READ.indexOf('\n'+a,AT)+1,j=READ.indexOf(b,i);if(AT<0||i<1||j<0)throw new Error('reading: '+a);return READ.slice(i,j+b.length)};
const RD=new Function(cut('const dia=','\n')+cut('const MOLS={','\n};')+'\n'+cut('const tri=','\n')+cut('const one=','\n')+cut('const IONS={','\n};')+'\n'+
  cut('const ION_CAP=','\n')+cut('const SOLID_CAP=','\n')+cut('const MOL_CAP=','\n')+cut('const RX={','\n};')+'\nreturn {MOLS,IONS,RX};')();
const {MOLS,IONS,RX}=RD,molOf=k=>MOLS[k]||IONS[k];
/* Cordero 2008 covalent radii (pm); carbon by its bonds (single 76, double 73, triple 69); ions at their atoms' radii */
const COV={H:31,N:71,O:66,Na:166,Mg:141,Cl:102};
const radius=(k,i)=>{const m=molOf(k),e=m.a[i][0];if(e!=='C')return COV[e];const o=Math.max(1,...m.b.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]));return {1:76,2:73,3:69}[o]};
const SCALE=.968,px=r=>Math.round(2*r*SCALE*10)/10;
/* the deck's scenes: the reading's view, the whole-particle moves report 01 lists, and the rigid turns of brief 01b (Euler degrees about
   x, y, z, about the particle's centroid, before the reading's spin): whole waters turned about their own bisector so the two H mirror,
   the acetic acid and the acetate turned so their spheres show (items 2 and 5). Brief 02a (the teacher's remark, plan item 45): vinegar's
   acetic acid (r0) 35 pm farther left and 30 pm higher at start and break, so the two reactants stand 60 px or more apart (APART below);
   Na⁺ (r2, p3) as in report 01 */
const SCN={water:{view:[-10,14],moves:{},turns:{p0:[-14.2,0,0],p1:[-14.2,0,0]}},
  vinegar:{view:[-10,14],moves:{r0:[-35,30,0],r2:[150,50,0],p3:[150,50,0]},turns:{r0:[173.7,-42.7,8.1],p0:[173.7,-42.7,8.1],p1:[-14.2,0,0]},ring:'1.0'},
  sodium:{view:[-10,14],moves:{r0:[-135,0,0],r1:[135,0,0],p0:[-135,0,0],p1:[135,0,0]},turns:{r2:[-14.2,0,0],r3:[14.2,0,0]}},
  mgo:{view:[-10,14],moves:{p2:[0,30,0],p3:[0,30,0]},turns:{},units:[[0,1],[2,3]]}};
const READING_VIEW=[-10,14];
/* a rigid turn: rotation matrices about x, then y, then z (degrees), written out here apart from sims-61's rotE */
const R3={x:a=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]],y:a=>[[Math.cos(a),0,Math.sin(a)],[0,1,0],[-Math.sin(a),0,Math.cos(a)]],
  z:a=>[[Math.cos(a),-Math.sin(a),0],[Math.sin(a),Math.cos(a),0],[0,0,1]]};
const mv=(M,q)=>M.map(r=>r[0]*q[0]+r[1]*q[1]+r[2]*q[2]);
const turn3=(q,t)=>t?['x','y','z'].reduce((v,ax,i)=>mv(R3[ax](t[i]*Math.PI/180),v),q):q;
/* the reading's placement: a particle's atoms about their centroid, turned by spin about y, at its place; the deck's rigid turn first */
const place=(m,at,spin,turn)=>{const n=m.a.length,c=[1,2,3].map(d=>m.a.reduce((s,a)=>s+a[d],0)/n),r=(spin||0)*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return m.a.map(a=>{const q=turn3([a[1]-c[0],a[2]-c[1],a[3]-c[2]],turn);return [q[0]*cs+q[2]*sn+at[0],q[1]+at[1],-q[0]*sn+q[2]*cs+at[2]]})};
/* the mirror rule for a whole water on screen (brief 01b item 2): |O–H1| − |O–H2| within 2 px and the two angles between O–H and the
   bisector (O to the H–H midpoint) within 2°; tilt the bisector's angle from straight down (0: O on top) */
function mirror(O,H1,H2){const l=H=>Math.hypot(H[0]-O[0],H[1]-O[1]),mx=(H1[0]+H2[0])/2-O[0],my=(H1[1]+H2[1])/2-O[1],
  an=H=>{const a=Math.atan2(H[1]-O[1],H[0]-O[0])-Math.atan2(my,mx);return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*180/Math.PI};
  const dl=Math.abs(l(H1)-l(H2)),da=Math.abs(an(H1)-an(H2));return {dl:Math.round(dl*100)/100,da:Math.round(da*100)/100,tilt:Math.round(Math.atan2(mx,my)*1800/Math.PI)/10,ok:dl<=2&&da<=2}}
const add3=(a,b)=>[a[0]+(b?b[0]:0),a[1]+(b?b[1]:0),a[2]+(b?b[2]:0)];
/* the reading's projection (yaw −view[0], pitch view[1], no perspective) in px */
const proj=(p,v)=>{const Y=-v[0]*Math.PI/180,P=v[1]*Math.PI/180,x1=p[0]*Math.cos(Y)+p[2]*Math.sin(Y),z1=-p[0]*Math.sin(Y)+p[2]*Math.cos(Y);return [x1*SCALE,-(p[1]*Math.cos(P)-z1*Math.sin(P))*SCALE]};
const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
/* everything the scene should be, from the reading: atoms by name, start and form positions, the map, kept bonds, particles per key */
function sceneWant(name){const X=RX[name],C=SCN[name],atoms={},start={},form={},B0=new Set(),B3=new Set(),reac=[],prod=[],errs=[];
  X.react.forEach(([k,at,,spin],ri)=>{const m=molOf(k),P=place(m,add3(at,C.moves['r'+ri]),spin,(C.turns||{})['r'+ri]),ids=m.a.map((a,ai)=>ri+'.'+ai);
    m.a.forEach((a,ai)=>{atoms[ids[ai]]={el:a[0],pm:radius(k,ai)};start[ids[ai]]=P[ai]});m.b.forEach(([i,j])=>B0.add(pk(ids[i],ids[j])));reac.push(ids)});
  const used={};X.prod.forEach(([k,at,map,spin],pi)=>{const m=molOf(k),P=place(m,add3(at,C.moves['p'+pi]),spin,(C.turns||{})['p'+pi]);
    if(map.length!==m.a.length)errs.push(k+': map length');map.forEach((id,ai)=>{if(!atoms[id])errs.push(id+' not a reactant atom');else{if(atoms[id].el!==m.a[ai][0])errs.push(id+' changes element');if(atoms[id].pm!==radius(k,ai))errs.push(id+' changes radius')}
      used[id]=(used[id]||0)+1;form[id]=P[ai]});m.b.forEach(([i,j])=>B3.add(pk(map[i],map[j])));prod.push(map.slice())});
  const waters={start:X.react.map(([k],ri)=>k==='H2O'?reac[ri]:null).filter(Boolean),form:X.prod.map(([k],pi)=>k==='H2O'?prod[pi]:null).filter(Boolean)};
  Object.keys(atoms).forEach(id=>{if(!used[id])errs.push(id+' lost');else if(used[id]>1)errs.push(id+' repeated')});
  const kept=[...B0].filter(b=>B3.has(b));
  /* fragments: atoms joined by the bonds that survive (the break and move keys' particles) */
  const par={};Object.keys(atoms).forEach(i=>par[i]=i);const f=i=>par[i]===i?i:(par[i]=f(par[i]));kept.forEach(b=>{const [i,j]=b.split('|');par[f(i)]=f(j)});
  const fr={};Object.keys(atoms).forEach(i=>{(fr[f(i)]=fr[f(i)]||[]).push(i)});
  const units=C.units?C.units.map(u=>[].concat(...u.map(pi=>prod[pi]))):[],formP=prod.filter(p=>!units.some(u=>u.includes(p[0]))).concat(units);
  return {atoms,start,form,waters,map:X.prod.map(([k,,map])=>[k,map]),kept,errs,particles:{start:reac,break:Object.values(fr),move:Object.values(fr),form:formP},lab:X.lab||[{},{},{},{}],say:X.say,eq:X.eq}}
/* the smallest screen gap between particles at a key, from positions (pm) */
function gapOf(pos,atoms,parts,view){let min=Infinity,who='';for(let a=0;a<parts.length;a++)for(let b=a+1;b<parts.length;b++)for(const i of parts[a])for(const j of parts[b]){
    const A=proj(pos[i],view),B=proj(pos[j],view),g=Math.hypot(A[0]-B[0],A[1]-B[1])-(atoms[i].pm+atoms[j].pm)*SCALE;if(g<min){min=g;who=i+' / '+j}}return {min:Math.round(min*10)/10,who}}
const KEYS=['start','break','move','form'];
/* brief 02a item 1 (the teacher's remark, plan item 45: "two molecules, not one block"), apart from the 12 px particle rule: at vinegar's
   start key every sphere of acetic acid (reactant r0, atoms "0.x"), and at its break key every sphere of the acetate part (r0 without its
   acidic H "0.7", which is in transit and keeps the 12 px rule), stands 60 px or more, edge to edge on screen, from every sphere of HCO₃⁻
   (reactant r1, atoms "1.x"). apartOf recomputes the gap from a scene's reported positions (pm), the Cordero radii and the view */
const APART={scene:'vinegar',min:60,keys:{start:{a:'0.',b:'1.',not:[]},break:{a:'0.',b:'1.',not:['0.7']}},cite:'brief 02a item 1 (plan item 45)'};
function apartOf(key,pos){const K=APART.keys[key],W=sceneWant(APART.scene),ids=Object.keys(W.atoms);
  const A=ids.filter(i=>i.startsWith(K.a)&&!K.not.includes(i)),B=ids.filter(i=>i.startsWith(K.b));
  return gapOf(pos,W.atoms,[A,B],SCN[APART.scene].view)}
/* brief 01c item 5 (review 01b F1): the one named exception to the floor of 85% of every sphere's disc and 100% of its symbol's ink.
   Acetic acid's acidic H at vinegar's start key (0.788 of its disc measured in step 01b; no rigid turn or view reaches 0.85, the best is
   0.836) needs 0.78 of its disc and all of its symbol's ink. A list of one entry for that sphere at that key, not a lower floor for the
   scene or the molecule; every other sphere at every key keeps 0.85 and 1. scratch-check.js and chem.js read it from here. */
const FLOOR_EXC=[{scene:'vinegar',key:'start',atom:'0.7 H',disc:.78,ink:1,cite:'brief 01c item 5 (review 01b F1)'}];
const FLOOR={disc:.85,ink:1};
const floorOf=(scene,key,atom)=>FLOOR_EXC.find(x=>x.scene===scene&&x.key===key&&x.atom===atom)||FLOOR;
/* the spheres of a reported scene (meta shares) under their floors: [] when every sphere holds its own */
const floorFails=(scene,key,shares)=>(shares||[]).filter(a=>{const f=floorOf(scene,key,a.atom);return !(a.disc>=f.disc&&a.ink>=f.ink)}).map(a=>({atom:a.atom,disc:a.disc,ink:a.ink,floor:floorOf(scene,key,a.atom).disc}));
/* a scene's meta (sims-61 sceneFacts) against the reading and the rules of A3: [] when every fact holds */
function sceneCheck(sc,name,key){const W=sceneWant(name),C=SCN[name],bad=[].concat(W.errs);if(!sc)return ['no scene'];
  if(sc.scene!==name)bad.push('scene '+sc.scene);if(sc.key!==key)bad.push('key '+sc.key+' not '+key);
  if(JSON.stringify(sc.view)!==JSON.stringify(C.view))bad.push('view '+JSON.stringify(sc.view));if(JSON.stringify(sc.moves)!==JSON.stringify(C.moves))bad.push('moves '+JSON.stringify(sc.moves));
  if(JSON.stringify(sc.turns||{})!==JSON.stringify(C.turns||{}))bad.push('turns '+JSON.stringify(sc.turns));
  if(sc.errs&&sc.errs.length)bad.push('sim errors: '+sc.errs.join('; '));if(JSON.stringify(sc.map)!==JSON.stringify(W.map))bad.push('atom map differs from the reading');
  if(sc.eq!==W.eq)bad.push('equation '+sc.eq);if(sc.say!==W.say[KEYS.indexOf(key)])bad.push('caption is not the reading\'s say['+KEYS.indexOf(key)+']');
  const pos={};sc.atoms.forEach(a=>{pos[a.name]=a.pos;const w=W.atoms[a.name];if(!w){bad.push('atom '+a.name+' not in the reading');return}
    if(a.el!==w.el)bad.push(a.name+' element '+a.el);if(a.pm!==w.pm)bad.push(a.name+' radius '+a.pm+' pm, Cordero '+w.pm);if(a.px!==px(w.pm)||a.px<60)bad.push(a.name+' diameter '+a.px+' px')});
  if(sc.atoms.length!==Object.keys(W.atoms).length)bad.push(sc.atoms.length+' atoms, the reading has '+Object.keys(W.atoms).length);
  const near=(a,b,t)=>Math.max(...[0,1,2].map(d=>Math.abs(a[d]-b[d])))<=(t||.06);
  /* start and form: the reading's positions plus the reported moves; break and move: each fragment a translation of its start (break)
     or form (move) positions, so atoms whose bonds survive stay touching and whole particles move */
  if(key==='start'||key==='form'){const R=key==='start'?W.start:W.form;Object.keys(R).forEach(id=>{if(!pos[id]||!near(pos[id],R[id].map(v=>Math.round(v*10)/10)))bad.push(id+' at '+JSON.stringify(pos[id])+' not '+JSON.stringify(R[id].map(v=>+v.toFixed(1))))})}
  else{const R=key==='break'?W.start:W.form;W.particles.break.forEach(fr=>{const d=[0,1,2].map(q=>pos[fr[0]][q]-R[fr[0]][q]);fr.forEach(id=>{if(!near(pos[id],add3(R[id],d),.11))bad.push('fragment of '+fr[0]+' not rigid at '+id)})})}
  const g=gapOf(pos,W.atoms,W.particles[key],C.view);if(!(g.min>=12))bad.push('particles '+g.min+' px apart ('+g.who+')');
  if(Math.abs(g.min-sc.gap.min)>.3)bad.push('reported gap '+sc.gap.min+', recomputed '+g.min);
  /* brief 01b item 5: 85% of every disc and all of every symbol's ink, each sphere at its own floor (brief 01c item 5: FLOOR_EXC) */
  if((sc.shares||[]).length!==sc.atoms.length)bad.push((sc.shares||[]).length+' visible shares reported for '+sc.atoms.length+' spheres');
  const ff=floorFails(name,key,sc.shares);if(ff.length)bad.push('spheres under their floor: '+ff.map(a=>a.atom+' disc '+a.disc+' (floor '+a.floor+'), ink '+a.ink).join('; '));
  /* brief 01b item 2: every whole water at this key mirrors about its bisector, recomputed from the reported positions */
  const ws=(W.waters[key]||[]).map(ids=>mirror(...ids.map(i=>proj(pos[i],C.view))));ws.forEach((w,i)=>{if(!w.ok)bad.push('water '+W.waters[key][i].join(' ')+' off its mirror: '+w.dl+' px, '+w.da+'°')});
  if((sc.waters||[]).length!==ws.length)bad.push((sc.waters||[]).length+' waters reported, '+ws.length+' whole at '+key);
  if(!(sc.placed&&sc.placed.minDiam>=60))bad.push('a drawn sphere under 60 px');
  const want=Object.entries(W.lab[KEYS.indexOf(key)]||{}).map(([id,t])=>t).sort(),got=(sc.badges||[]).map(b=>b.text).sort();if(JSON.stringify(want)!==JSON.stringify(got))bad.push('badges '+got.join()+' not '+want.join());
  if((C.ring||null)!==(sc.ring||null))bad.push('ring '+sc.ring);if(C.ring&&!W.map.find(([k])=>k==='CO2')[1].includes(C.ring))bad.push('the ringed carbon does not end in CO₂');
  return bad}
const TORD={water:['H','O'],vinegar:['Na','H','C','O'],sodium:['Na','H','O'],mgo:['Mg','O']};
const tallyEq=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&JSON.stringify(a.map(r=>[r.s,r.l,r.r,r.mark||(r.ok?'=':'≠')]))===JSON.stringify(b.map(r=>[r.s,r.l,r.r,r.mark]));
/* a molecule model (sims-61 molFacts) against the reading's MOLS entry and the rules of A2 */
/* brief 01b: water and hydrogen peroxide are the reading's coordinates under one rigid turn, seen at pitch 0 from a three-quarter still
   yaw, rocking ±30° or less about the front view; for water, O on top with the bisector vertical and the two H mirrored at the still view
   and at every degree of the rock (recomputed here from the coordinates, the turn and the views) */
const MODEL_TURN={H2O:[0,0,-90],H2O2:[0,0,-90]};
function modelViews(m){const v=[m.view];if(m.rock)for(let y=m.rock.c-m.rock.a;y<=m.rock.c+m.rock.a+1e-9;y+=1)v.push([y,m.view[1]]);return v}
function molSym(m){const R=MOLS[m.key],P=R.a.map(a=>turn3([a[1],a[2],a[3]],m.turn));let w={dl:0,da:0,tilt:0,ok:true,views:0};
  modelViews(m).forEach(v=>{const S=P.map(p=>proj(p,v)),x=mirror(S[0],S[1],S[2]);w={dl:Math.max(w.dl,x.dl),da:Math.max(w.da,x.da),tilt:Math.abs(x.tilt)>Math.abs(w.tilt)?x.tilt:w.tilt,ok:w.ok&&x.ok&&Math.abs(x.tilt)<=2,views:w.views+1}});return w}
function molCheck(m){const R=MOLS[m.key],bad=[];if(!R)return ['not in the reading: '+m.key];
  if(JSON.stringify(m.coords)!==JSON.stringify(R.a))bad.push('coordinates differ from the reading');
  if(MODEL_TURN[m.key]){if(JSON.stringify(m.turn)!==JSON.stringify(MODEL_TURN[m.key]))bad.push('turn '+JSON.stringify(m.turn));
    if(m.view[1]!==0)bad.push('pitch '+m.view[1]);const c=m.rock?m.rock.c:0,off=Math.abs(m.view[0]-c);if(!(off>=20&&off<=30))bad.push('still yaw '+m.view[0]+' not a three-quarter view (20° to 30° off the front)');
    if(m.rock&&!(m.rock.a<=30&&m.rock.c===0&&m.view[0]===m.rock.c+m.rock.a))bad.push('rock '+JSON.stringify(m.rock));if(m.mode&&!/rock|hold/.test(m.mode))bad.push('mode '+m.mode);
    if(m.key==='H2O'){const w=molSym(m);if(!w.ok)bad.push('mirror '+w.dl+' px, '+w.da+'°, tilt '+w.tilt+'°');if(!m.sym||m.sym.dl>2||m.sym.da>2)bad.push('reported mirror '+JSON.stringify(m.sym))}}
  else if(JSON.stringify(m.view)!==JSON.stringify(R.v))bad.push('view differs from the reading');
  if(m.src!==R.src)bad.push('source '+m.src);const want=R.a.map((a,i)=>a[0]+' '+radius(m.key,i));if(JSON.stringify(m.radii)!==JSON.stringify(want))bad.push('radii '+m.radii.join()+' not '+want.join());
  if(!(Math.min(...m.radiiPx)>=60))bad.push('a sphere under 60 px');if(!(m.minDisc>=.85))bad.push('a disc under 85% visible ('+m.minDisc+' '+JSON.stringify(m.worst)+')');if(!(m.minInk>=1))bad.push('a symbol not wholly visible ('+m.minInk+' '+JSON.stringify(m.worst)+')');return bad}
/* the balance readings: change = end − start, in hundredths */
const BAL={open:['27.20','26.68'],jar:['171.20','171.20'],bag:['26.20','25.86']};
const change=c=>{const v=toH(BAL[c][1])-toH(BAL[c][0]);return v===0?'0.00':p2(v)};
/* the panel margin (5.3's rule): every recorded label and shape (half its stroke included) 12 px or more inside the inner edge of the
   panel's 2 px border; the panel is the first shape of the paint */
const PANEL61=`window.__panel61=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* brief 01b item 4: the bag's buoyancy arrows (balanceCups bag/buoy meta: arrows {x, tail, tip, lw, head, spread, col}, the bag's
   ellipse {cx, cy, a, b, lw} and its bubbles {x, y, r, lw}), recomputed from that geometry: each arrow vertical and pointing up, drawn in
   --ink; its whole outline (the shaft with its half width and round cap, and the head's triangle) inside the bag and 10 px or more clear of
   the outline's stroke (the inner edge of the stroke, lw/2 inside the ellipse's centre line); no arrow crossing a bubble */
function bagCheck(m){const A=m.arrows,B=m.bag;if(!A||!A.length||!B||!B.ellipse)return {bad:['no arrow or bag geometry recorded'],clear:null};
  const E=B.ellipse,bad=[],N=7200,ring=[...Array(N).keys()].map(i=>[E.cx+E.a*Math.cos(2*Math.PI*i/N),E.cy+E.b*Math.sin(2*Math.PI*i/N)]);
  const clear=[],cross=[];
  A.forEach((a,n)=>{if(a.col!=='ink')bad.push('arrow '+n+' color '+a.col);if(!(a.tip<a.tail))bad.push('arrow '+n+' not pointing up');
    if(a.x0!==undefined&&a.x0!==a.x)bad.push('arrow '+n+' not vertical');
    const hw=a.lw/2,hy=a.tip+a.head*Math.cos(a.spread),hx=a.head*Math.sin(a.spread),pts=[];
    for(let y=a.tip+6;y<=a.tail+1e-9;y+=.5)pts.push([a.x-hw,y],[a.x+hw,y]);for(let t=0;t<=Math.PI;t+=.05)pts.push([a.x+hw*Math.cos(t),a.tail+hw*Math.sin(t)]);
    for(let u=0;u<=1+1e-9;u+=.01)pts.push([a.x-hx*u,a.tip+(hy-a.tip)*u],[a.x+hx*u,a.tip+(hy-a.tip)*u],[a.x-hx+2*hx*u,hy]);
    let mn=Infinity;pts.forEach(([x,y])=>{if(((x-E.cx)/E.a)**2+((y-E.cy)/E.b)**2>=1)mn=-Infinity;else ring.forEach(([u,v])=>{const d=Math.hypot(x-u,y-v);if(d<mn)mn=d})});
    const c=Math.round((mn-E.lw/2)*10)/10;clear.push(c);if(!(c>=10))bad.push('arrow '+n+' '+c+' px from the outline\'s stroke');
    /* a bubble crosses the arrow when its disc and stroke reach the shaft or the head */
    (B.bubbles||[]).forEach((b,i)=>{const R=b.r+(b.lw||0)/2,dy=b.y<a.tip+6?a.tip+6-b.y:b.y>a.tail?b.y-a.tail:0,dShaft=Math.hypot(Math.max(0,Math.abs(b.x-a.x)-hw),dy);
      const dHead=Math.min(...pts.slice(-303).map(([x,y])=>Math.hypot(x-b.x,y-b.y)));if(dShaft<R||dHead<R)cross.push({arrow:n,bubble:i})})});
  if(cross.length)bad.push('bubbles cross the arrows: '+JSON.stringify(cross));
  return {bad,clear,cross:cross.length,arrows:A.map(a=>({x:Math.round(a.x*10)/10,tail:a.tail,tip:a.tip}))}}
/* brief 01b item 6: the regrouping tweens sampled at 60 Hz. motionRun opens its own page with reduced motion off and the page's clock under
   the test's control (paused; it moves only by runFor); every Deck.spheres call on the canvas of the job records the drawn sphere centres (px on the 1600 × 900 slide) at
   the page's clock. Each job: prep, a page function (string) that brings the animation to rest at the key before and returns the host id;
   press, a page function that makes the press; ms, how long to run after the press. The page's animation frames come every 16 ms. */
async function motionRun(browser,deck,jobs,o){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:o&&o.reduced?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await page.clock.install({time:0});await page.goto('file://'+deck);
  await page.clock.pauseAt(await page.evaluate(()=>Date.now())+500);await page.clock.runFor(1500);   // the clock moves only when the test runs it
  await page.evaluate(()=>{const o=Deck.spheres;Deck.spheres=function(g){const P=o.apply(this,arguments),r=window.__rec;if(r&&g.ctx.canvas===r.cv){const t=performance.now(),L=r.frames[r.frames.length-1];
    const xy=P.map(q=>[q.x,q.y,q.r]);if(L&&L.paint===r.paint)L.P=L.P.concat(xy);else r.frames.push({t,paint:r.paint,P:xy})}return P}});
  const out=[];
  for(const j of jobs){const host=await page.evaluate(j.prep);await page.clock.runFor(600);
    await page.evaluate(host=>{const cv=document.getElementById(host).querySelector('canvas'),c=cv.getContext('2d');window.__rec={cv,frames:[],paint:0};
      /* each paint starts by clearing the canvas: one record per paint */
      if(!c.__wrapped){const o=c.clearRect;c.clearRect=function(){if(window.__rec&&window.__rec.cv===cv)window.__rec.paint++;return o.apply(this,arguments)};c.__wrapped=1}window.__t0=performance.now();Deck.sims[host].redraw()},host);
    await page.evaluate(j.press);await page.clock.runFor(j.ms);
    const r=await page.evaluate(()=>{const o={t0:window.__t0,frames:window.__rec.frames};window.__rec=null;return o});
    const F=r.frames.map(f=>({t:f.t-r.t0,P:f.P})),st=motionStats(F),A=F[0],Z=F[F.length-1];st.overlap=overlapRule(F);if(j.keep)st.F=F;
    st.endsAt=A&&Z&&A.P.length===Z.P.length?Math.round(Math.max(...Z.P.map((p,i)=>Math.hypot(p[0]-A.P[i][0],p[1]-A.P[i][1])))*100)/100:null;   // the last frame against the first
    out.push(Object.assign({name:j.name,meta:j.meta?await page.evaluate(j.meta):null},st))}
  await ctx.close();return {out,errors}}
/* speeds between consecutive frames (the fastest sphere, px/s); runs of motion between rests; the speed in the first and last frame of
   each run (zero at a key: 20 px/s or less in the 16 ms frame that leaves or reaches it, exactly 0 at rest); jumps: a change with no
   time between two paints (the frame at rest just before the press is the first) */
function motionStats(F){const v=[],jumps=[];for(let k=1;k<F.length;k++){const dt=F[k].t-F[k-1].t;if(F[k].P.length!==F[k-1].P.length)continue;
    let d=0;F[k].P.forEach((p,i)=>{d=Math.max(d,Math.hypot(p[0]-F[k-1].P[i][0],p[1]-F[k-1].P[i][1]))});if(dt<=0){if(d>1e-4)jumps.push({t:F[k].t,d:Math.round(d*10)/10});continue}v.push({a:F[k-1].t,b:F[k].t,dt,d,v:d/dt*1000})}
  /* a snap: a step more than twice the step before it plus 3 px (a smooth tween grows its steps gradually; a jump to another key does not),
     both steps scaled to a 16 ms frame (brief 01c: a press paints at once, between two frames, and a short step is not a slow one) */
  const snaps=v.filter((x,i)=>i&&x.d/x.dt*16>2*v[i-1].d/v[i-1].dt*16+3).map(x=>({t:Math.round(x.a),d:Math.round(x.d*10)/10}));
  const runs=[];let cur=null;v.forEach(x=>{if(x.d>1e-4){if(!cur)runs.push(cur={from:x.a,to:x.b,peak:0,first:x.v,last:x.v,path:0});cur.to=x.b;cur.peak=Math.max(cur.peak,x.v);cur.last=x.v;cur.path+=x.d}else cur=null});
  const dts=v.map(x=>x.dt).sort((a,b)=>a-b);
  return {jumps,snaps,frames:F.length,dt:dts.length?dts[dts.length>>1]:null,peak:Math.round(Math.max(0,...v.map(x=>x.v))*10)/10,maxStep:Math.round(Math.max(0,...v.map(x=>x.d))*10)/10,
    runs:runs.map(r=>({start:Math.round(r.from),ms:Math.round(r.to-r.from),peak:Math.round(r.peak*10)/10,first:Math.round(r.first*10)/10,last:Math.round(r.last*10)/10,path:Math.round(r.path*10)/10})),
    rests:runs.slice(1).map((r,i)=>Math.round(r.from-runs[i].to))}}
/* brief 01c item 2, the overlap rule, on sampled frames (each sphere [x, y, r] in px): within each run of motion (a segment, from the rest
   frame at its start key to the frame that reaches its end key), at every frame, for every pair of spheres, overlap = r₁ + r₂ − d is
   no more than the larger of 0 and the pair's overlap at the two keys, plus 1 px. Returns the worst excess, the pairs that break it
   (with their worst overlap) and, per run, its worst excess */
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
/* brief 01c item 3: a run with a press in it (no schedule to compare: the plan is checked by its own rules): no jump (a change with no
   time between paints) and no snap; every run of motion 1.0 s or more, eased (20 px/s or less in the frames that leave and reach its keys),
   at 400 px/s or less; rests of 0.3 s or more between runs; the overlap rule */
function pressCheck(s){const bad=[];if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.snaps.length)bad.push('snaps '+JSON.stringify(s.snaps));
  s.runs.forEach((r,i)=>{if(!(r.ms>=1000-34))bad.push('run '+i+' moves '+r.ms+' ms');if(!(r.first<=20&&r.last<=20))bad.push('run '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
/* a sampled regroup against its meta motion (segs, rest): one run per segment, each 1.0 s or more and within two frames of its schedule,
   peak 400 px/s or less, the speed at each key 20 px/s or less, the rests 0.3 s or more (two frames' tolerance) */
function motionCheck(s,M){const bad=[];if(!M||!M.segs)return ['no motion reported'];
  if(s.jumps.length)bad.push('jumps '+JSON.stringify(s.jumps));if(s.runs.length!==M.segs.length)bad.push(s.runs.length+' runs of motion, '+M.segs.length+' segments');
  s.runs.forEach((r,i)=>{const g=M.segs[i];if(!(r.ms>=1000-34))bad.push('segment '+i+' moves '+r.ms+' ms');if(g&&Math.abs(r.ms-g.ms)>34)bad.push('segment '+i+' '+r.ms+' ms, scheduled '+g.ms);
    if(!(r.first<=20&&r.last<=20))bad.push('segment '+i+' leaves or reaches its key at '+r.first+' / '+r.last+' px/s')});
  M.segs.forEach((g,i)=>{if(!(g.ms>=1000))bad.push('scheduled segment '+i+' '+g.ms+' ms')});
  if(!(s.peak<=400))bad.push('peak '+s.peak+' px/s');s.rests.forEach((t,i)=>{if(!(t>=300-34))bad.push('rest '+i+' '+t+' ms')});
  if(M.segs.length>1&&M.rest!==300)bad.push('rest '+M.rest);
  if(!s.overlap||s.overlap.worst==null||!(s.overlap.worst<=1))bad.push('overlap rule: worst excess '+(s.overlap&&s.overlap.worst)+' px '+JSON.stringify(s.overlap&&s.overlap.breaks.slice(0,6)));return bad}
/* brief 02b item 1 (the teacher's remark, plan item 46: "the proper order of visuals"): a frame that enters a scene (its stage is a scene
   key; the frame before draws no scene of that name, or it is another slide) shows that key from its first paint and holds it. A
   motionRun job with keep (every paint's sphere centres after the press): at each of ENTRY_AT ms after the press, the paint on screen
   (the last one at or before that moment) has every sphere within ENTRY_TOL px of where it rests 1.5 s later; no run of motion; the key
   the animation reports is the stage's own */
const ENTRY_AT=[0,50,100,200,400],ENTRY_TOL=.5;
const SCENE_STAGE=/^(water|vinegar)\/(start|break|move|form)$|^(sodium|mgo)\/(start|form)$/;
function entryCheck(o,key){const F=(o.F||[]).filter(f=>f.P.length),Z=F[F.length-1],bad=[];if(!Z)return {bad:['no scene drawn in '+(o.F||[]).length+' paints'],samples:[]};
  const samples=ENTRY_AT.map(T=>{const fr=F.filter(f=>f.t<=T+.5).pop();if(!fr)return {t:T,drawn:false,dev:null};
    const dev=fr.P.length!==Z.P.length?Infinity:Math.max(...fr.P.map((q,i)=>Math.hypot(q[0]-Z.P[i][0],q[1]-Z.P[i][1])));return {t:T,paint:Math.round(fr.t),drawn:true,dev:Math.round(dev*100)/100}});
  samples.forEach(x=>{if(!x.drawn)bad.push(x.t+' ms: the scene is not drawn yet');else if(!(x.dev<=ENTRY_TOL))bad.push(x.t+' ms: a sphere '+x.dev+' px from its place at the key')});
  if(o.runs.length)bad.push(o.runs.length+' run(s) of motion '+JSON.stringify(o.runs.map(r=>({start:r.start,ms:r.ms,path:r.path}))));
  if(key!==undefined&&o.meta!==key)bad.push('the animation reports key '+o.meta+', not '+key);
  return {bad,samples}}
/* a reported schedule (meta motion): n segments, key to key, each 1.0 s or more with its fastest atom at 400 px/s or less (brief 01c: on a
   curved path the reported peak, which is at least the longest path ÷ the duration; the sampled peak is checked by motionCheck), 0.3 s
   rests between, the total their sum */
function scheduleCheck(M,n){const bad=[];if(!M||!M.segs)return ['no schedule reported'];if(M.segs.length!==n)bad.push(M.segs.length+' segments, not '+n);let t=0;
  M.segs.forEach((g,i)=>{if(i)t+=M.rest;if(g.t0!==t)bad.push('segment '+i+' starts at '+g.t0);if(Math.abs(g.k1-g.k0)!==1)bad.push('segment '+i+' spans '+g.k0+' to '+g.k1);
    if(!(g.ms>=1000))bad.push('segment '+i+' '+g.ms+' ms');if(!(g.peak<=400&&g.peak>=g.path/g.ms*1000-.1))bad.push('segment '+i+' peak '+g.peak+' px/s, path '+g.path+' px in '+g.ms+' ms');t+=g.ms});
  if(n>1&&M.rest!==300)bad.push('rest '+M.rest);if(M.total!==t)bad.push('total '+M.total);return bad}
/* WCAG contrast of two #rrggbb colors */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};

/* brief 01c item 1: the item bank's s8 total mass (the reactants' 36.04 g, given in the question), checked here against the course's
   atomic masses: 2 × H₂ + O₂ and 2 × H₂O, each to two decimals, both 36.04 */
const S8_TOTAL=()=>{const r=p2(2*hund('H2')+hund('O2')),p=p2(2*hund('H2O'));if(r!=='36.04'||p!=='36.04')throw new Error('s8 total '+r+' / '+p);return r};
/* the numbers the deck must not print (brief 01c item 1), each a molar mass or a molar-mass sum of the lesson's formulas, recomputed */
const NO_NUMBERS=()=>{const m=f=>p2(hund(f)),L=['NaHCO3','C2H4O2','NaC2H3O2','CO2','H2O','H2O2','H2','O2'].map(m);
  /* the sums: both sides of the baking soda equation; the item bank's r7 wrong sums (CO₂ or water left out); s8's wrong B (2 × 1 H₂ + O₂) */
  const m2=a=>p2(a.reduce((x,f)=>x+hund(f),0));L.push(m2(['NaHCO3','C2H4O2']),m2(['NaC2H3O2','H2O']),m2(['NaC2H3O2','CO2']),m2(['H2','O2']));
  /* and the brief's own list (the item bank's printed r7 sums among them) */
  ['84.01','60.05','82.03','44.01','18.02','34.01','34.02','2.02','32.00','144.06','100.04','126.04'].forEach(x=>{if(!L.includes(x))L.push(x)});return L};
const NO_TERMS=/(?<!\p{L})(?:mol|moles?)(?!\p{L})|molar|g\/mol|avogadro|6\.022/iu;   // letters on both sides by Unicode ("molécula" is a word of its own)
/* the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]]; scratch-check.js asserts them on the
   bench, chem.js on every placed instance at the deck's own stages */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(m,t)=>(m.texts||[]).includes(t);
const BCOUNT={toys:[4,2,6,0,0],apart:[4,2,6,0,0],rebuild:[4,2,6,0,0],drop:[4,2,5,1,8],back:[4,2,6,0,0]};
const brick=st=>[ 'brickToys',st,m=>{const [w,r,pan,fl,tilt]=BCOUNT[st],dr=m.drawn||[];
  return [`brickToys ${st}: ${w} white and ${r} red bricks (${pan} on the pan, ${fl} on the floor, drawn), the beam at ${tilt}°${tilt?' with the left pan up':' (level)'}; the chips ${JSON.stringify(m.chips)}; no number but counts, no mass`,
    eq(m.counts,{white:w,red:r,pan,floor:fl})&&dr.filter(b=>b.kind==='white').length===w&&dr.filter(b=>b.kind==='red').length===r&&dr.filter(b=>b.floor).length===fl&&m.tilt===tilt&&(tilt?m.leftPanUp===true&&!m.level:m.level&&m.panTop[0]===m.panTop[1])&&m.onlyCounts&&!m.massDrawn&&eq(m.brickPx,[84,60])&&
    eq(m.chips,{toys:['4 white','2 red'],apart:['4 white','2 red'],rebuild:['Still 4 white','Still 2 red'],drop:['1 brick left the pan'],back:['Still 4 white','Still 2 red']}[st])&&(st!=='back'||has(m,'Same bricks, new toys.')),m]}];
const scn=(sim,st,name,key,extra)=>[sim,st,m=>{const b=sceneCheck(m.scene,name,key);const tk=sim==='rxnAtoms'?m.tallyKeys:null,T=tally(RX[name].eq,TORD[name]);
  if(tk&&!tk.every(k=>tallyEq(k,T)))b.push('tally changes between keys');const ex=extra?extra(m):[];
  return [`${sim} ${st}: the reading's ${name} scene at ${key} (positions plus the reported moves, atom map, Cordero radii, 60 px spheres, particles 12 px apart (recomputed ${m.scene?gapOf(Object.fromEntries(m.scene.atoms.map(a=>[a.name,a.pos])),sceneWant(name).atoms,sceneWant(name).particles[key],SCN[name].view).min:'?'} px), 85% of every disc and all of every symbol (${m.scene&&m.scene.minDisc}, ${m.scene&&m.scene.minInk})${m.scene&&(m.scene.waters||[]).length?', every whole water mirrored about its bisector ('+m.scene.waters.map(w=>w.dl+' px, '+w.da+'°').join('; ')+')':''}, the reading's badges and caption)${ex.length?'':''}; tally ${T.map(r=>r.s+' '+r.l+'|'+r.r).join(', ')}`,!b.length&&!ex.length,b.concat(ex)]}];
const rxScene=(st,name,key,tallyShown)=>scn('rxnAtoms',st,name,key,m=>{const e=[];if(m.tallyShown!==tallyShown)e.push('tally shown '+m.tallyShown);
  if(!has(m,'A model: real reactions involve vastly more particles. The motion is schematic.'))e.push('model caption');
  if(name!=='water'&&!has(m,'Ions are drawn the size of their atoms. The water around them is not shown.'))e.push('ion caption');
  if(key!=='start'){e.push(...scheduleCheck(m.motion,1));if(m.motion&&m.motion.segs[0]&&(m.motion.segs[0].k1!==KEYS.indexOf(key)))e.push('segment ends at '+m.motion.segs[0].k1)}return e});
const bench=(st,eqs,order,unit,o)=>[ 'balBench',st,m=>{o=o||{};const E=eqParse(eqs),T=tally(E,order,unit);
  const ok=m.eq===eqUni(E)&&eq(m.coefficients,E.L.concat(E.R).map(t=>t.c))&&tallyEq(m.tally,T)&&m.balanced===balanced(E,order,unit)&&m.lowest===lowest(E)&&(o.step===undefined||m.step===o.step)&&
    (o.hi===undefined||eq(m.highlight||null,o.hi))&&(o.subject===undefined||m.subject===o.subject)&&(o.pulse===undefined||eq(m.pulse,o.pulse))&&(o.ask===undefined||m.ask===o.ask)&&(!o.lowestClaim||lowest(E));
  return [`balBench ${st}: ${eqUni(E)}; ${T.map(r=>(r.s==='NO3'?'NO₃ (one unit)':r.s)+' '+r.l+'|'+r.r+' '+r.mark).join(', ')}; ${balanced(E,order,unit)?'balanced':'not balanced'}${lowest(E)?', lowest terms':', not lowest terms'}${o.step?'; "'+o.step+'"':''}`,ok,m]}];
const STAGES=[
  brick('toys'),brick('apart'),brick('rebuild'),brick('drop'),brick('back'),
  rxScene('water/start','water','start',false),rxScene('water/break','water','break',false),rxScene('water/move','water','move',false),rxScene('water/form','water','form',true),
  scn('rxnAtoms','water/parts','water','form',m=>{const e=[];if(!eq(m.parts,['yields','reactants (used up)','products (made)']))e.push('parts '+JSON.stringify(m.parts));return e}),
  ['rxnAtoms','vinegar/eq',m=>['rxnAtoms vinegar/eq (check subject): "NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂" alone; no brackets, no counts, no 3D',m.eq===eqUni(eqParse('NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2'))&&!m.brackets&&!m.ocount&&!m.scene&&eq(m.texts,['NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂']),m]],
  ['rxnAtoms','vinegar/eqparts',m=>['rxnAtoms vinegar/eqparts: the equation with "reactants" and "products" brackets; no counts',eq(m.brackets,['reactants','products'])&&!m.ocount,m]],
  ['rxnAtoms','vinegar/eqO',m=>{const O=['NaCH3COO','H2O','CO2'].map(f=>parse(f).O);return [`rxnAtoms vinegar/eqO: each product's O count ${O.join(', ')} and "${O.reduce((a,b)=>a+b)} O atoms"`,eq(m.ocount,O)&&m.ototal===O.reduce((a,b)=>a+b)&&has(m,O.reduce((a,b)=>a+b)+' O atoms'),m]}],
  ['rxnAtoms','count/2H2O',m=>{const b=[].concat(...(m.mols||[]).map(molCheck));const w=(m.mols||[])[0]||{};return [`rxnAtoms count/2H2O: two water molecules (the reading's H₂O, CCCBDB, under one rigid turn ${JSON.stringify(w.turn)}: O on top, the bisector vertical, the two H mirrored (${w.sym?w.sym.dl+' px, '+w.sym.da+'°':'?'}), still view ${JSON.stringify(w.view)}; ${w.minDisc} of every disc and ${w.minInk} of every symbol visible),`+' 2H₂O with "coefficient 2: two molecules" and "subscript 2: two H in each"; no atom count yet',(m.mols||[]).length===2&&m.mols.every(x=>x.key==='H2O')&&!b.length&&eq(m.big,['coefficient 2: two molecules','subscript 2: two H in each'])&&!m.atoms,b]}],
  ['rxnAtoms','count/atoms',m=>{const p=parse('H2O');return [`rxnAtoms count/atoms: "Atoms in 2H₂O": "H 2 × ${p.H} = ${2*p.H}", "O 2 × ${p.O} = ${2*p.O}"`,eq(m.atoms,[`H 2 × ${p.H} = ${2*p.H}`,`O 2 × ${p.O} = ${2*p.O}`])&&has(m,'Atoms in 2H₂O'),m.atoms]}],
  ['rxnAtoms','count/molecules',m=>{const c=eqParse('2H2 + O2 -> 2H2O').L.concat(eqParse('2H2 + O2 -> 2H2O').R).map(t=>t.c),r=`${c[0]} H₂ molecules + ${c[1]} O₂ molecule → ${c[2]} H₂O molecules`;
    /* brief 01d item 3: in the wide room, the molecules the line reads, one model per particle (count per formula from the coefficients),
       each the reading's molecule held at its still view at the deck's one scale (SCALE px per pm, H 60 px across), the waters O on top
       and mirrored, 85% of every disc and every symbol whole (molCheck); each group under its own term (or one row in the line's order);
       in the side column, the two text lines only */
    const want=[].concat(...eqParse('2H2 + O2 -> 2H2O').L.concat(eqParse('2H2 + O2 -> 2H2O').R).map(t=>Array(t.c).fill(t.f))),mols=m.mols||[],keys=mols.map(x=>x.key),side=m.room==='side';
    const bad=[].concat(...mols.map(x=>molCheck(x).map(b=>x.key+': '+b))),scale=mols.every(x=>x.mode==='hold'&&eq(x.radiiPx,x.coords.map((a,i)=>px(radius(x.key,i))))),row=m.molRow;
    const under=row&&(row.layout==='under the terms'?row.groups.length===3&&row.groups.every((g,i)=>Math.abs(g-row.terms[i])<=1):row.layout==='one row with + and →');
    const models=side?!mols.length&&!row:eq(keys,want)&&!bad.length&&scale&&under;
    return [`rxnAtoms count/molecules (briefs 01c item 1 and 01d item 3): "2H₂ + O₂ → 2H₂O" and "${r}" (its coefficients ${c.join(', ')}), no other text; `+
      (side?'in the side column no model':`in the wide room ${want.length} held 3D models, ${want.map(uni).join(', ')} (${row?row.layout:'?'}), the reading's molecules at ${SCALE} px per pm, the waters O on top and mirrored, 85% of every disc and every symbol whole`),
      eq(m.texts,[eqUni(eqParse('2H2 + O2 -> 2H2O')),r])&&eq(c,[2,1,2])&&models,{texts:m.texts,room:m.room,keys,bad,scale,row}]}],
  rxScene('vinegar/start','vinegar','start',false),rxScene('vinegar/break','vinegar','break',false),rxScene('vinegar/move','vinegar','move',false),rxScene('vinegar/form','vinegar','form',true),
  /* brief 01c item 1: the masses without molar masses. vinegar/mass: the equation, its tally and the sealed jar's readings (slide 9's
     constants, change 0.00) with the status badge; water/massgiven and water/mass: the item bank's s8 total masses (36.04 g given; the
     product's the same, every atom in water), recomputed here from the course's atomic masses as 2 × H₂ + O₂ and as 2 × H₂O */
  ['rxnAtoms','vinegar/mass',m=>{const E=eqParse('NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2'),T=tally(E,TORD.vinegar),rd=['before '+BAL.jar[0]+' g','after '+BAL.jar[1]+' g'];
    return [`rxnAtoms vinegar/mass: "${eqUni(E)}", the tally ${T.map(r=>r.s+' '+r.l+' | '+r.r+' '+r.mark).join(', ')}, "Balance reading, sealed jar" with "${rd.join('", "')}" (change ${change('jar')}) and the badge "simulated readings"; no 3D`,
      has(m,eqUni(E))&&tallyEq(m.tally,T)&&eq(m.tallyDrawn,T.map(r=>r.l+' | '+r.r))&&T.every(r=>r.mark==='=')&&eq(m.readings,rd)&&has(m,rd[0])&&has(m,rd[1])&&change('jar')==='0.00'&&m.massLabel==='Balance reading, sealed jar'&&has(m,'Balance reading, sealed jar')&&has(m,'simulated readings')&&m.tag===true&&!m.scene,m]}],
  ['rxnAtoms','water/massgiven',m=>{const g=S8_TOTAL();return [`rxnAtoms water/massgiven (check subject): "2H₂ + O₂ → 2H₂O", "Total mass": "Reactants ${g} g", "Product ? g"; no 3D, no tally, the product's mass not shown`,
      eq(m.texts,['2H₂ + O₂ → 2H₂O','Total mass','Reactants',g+' g','Product','? g'])&&eq(m.masses,[g+' g','? g'])&&!m.scene&&!(m.tallyDrawn||[]).length,m]}],
  ['rxnAtoms','water/mass',m=>{const g=S8_TOTAL(),T=tally('2H2 + O2 -> 2H2O',['H','O']);return [`rxnAtoms water/mass: "Reactants ${g} g", "Product ${g} g" (${g} = ${g}: the course's masses give 2 × H₂ + O₂ = ${p2(2*hund('H2')+hund('O2'))} and 2 × H₂O = ${p2(2*hund('H2O'))}), then the tally ${T.map(r=>r.s+' '+r.l+' | '+r.r+' '+r.mark).join(', ')}`,
      eq(m.texts,['2H₂ + O₂ → 2H₂O','Total mass','Reactants',g+' g','Product',g+' g','Atoms (left | right)','H','4 | 4','=','O','2 | 2','='])&&eq(m.masses,[g+' g',g+' g'])&&tallyEq(m.tally,T)&&eq(m.tallyDrawn,['4 | 4','2 | 2'])&&!m.scene,m]}],
  ['rxnAtoms','pair/models',m=>{const b=[].concat(...(m.mols||[]).map(molCheck));const ms=m.mols||[],w=ms[0]||{},h=ms[2]||{};return [`rxnAtoms pair/models: two H₂O and one H₂O₂ (the reading's, CCCBDB, each under one rigid turn: water's O on top with the two H mirrored (${w.sym?w.sym.dl+' px, '+w.sym.da+'°':'?'} over ${w.angles} views), both at pitch 0 from the three-quarter still view ${JSON.stringify(w.view)}, rocking ${w.rock?'±'+w.rock.a+'°':'(held)'} about the front view; smallest visible disc ${ms.map(x=>x.minDisc).join(', ')}, symbol ink ${ms.map(x=>x.minInk).join(', ')}), labels "2H₂O" and "H₂O₂"; mode ${m.mode}`,(m.mols||[]).map(x=>x.key).join()==='H2O,H2O,H2O2'&&!b.length&&/turn|rock|hold/.test(m.mode)&&has(m,'2H₂O')&&has(m,'H₂O₂'),b.length?b:m.mode]}],
  ['rxnAtoms','pair/oxygen',m=>{const c=f=>Object.entries(parse(f)).map(([s,n])=>n+' '+s).join(', ');const W=Object.fromEntries(Object.entries(parse('H2O')).map(([s,n])=>[s,2*n]));
    return [`rxnAtoms pair/oxygen: "2H₂O · water" with "${W.H} H, ${W.O} O" and "H₂O₂ · hydrogen peroxide" with "${c('H2O2')}", each label line with its count chip only (brief 01c item 1: no mass chip); no sentence on the canvas (the band caption "Both have 2 O atoms. Only one is water." is its only copy; review 01 F1)`,
      (m.texts||[]).filter(t=>!/^2H₂O$|^H₂O₂$/.test(t)).join('|')===['2H₂O · water',`${W.H} H, ${W.O} O`,'H₂O₂ · hydrogen peroxide',c('H2O2')].join('|')&&parse('H2O2').H===2&&parse('H2O2').O===2
      &&!(m.texts||[]).some(t=>/Both have|Only one is water|g\/mol/.test(t))&&(m.mols||[]).map(x=>x.key).join()==='H2O,H2O,H2O2',m.texts]}],
  ['rxnAtoms','pair/student',m=>{const T=tally('H2 + O2 -> H2O2',['H','O']);return [`rxnAtoms pair/student (check subject): "H₂ + O₂ → H₂O₂" with ${T.map(r=>r.s+' '+r.l+'|'+r.r+' '+r.mark).join(', ')}; no verdict, nothing struck, no models`,
      m.texts.includes(eqUni(eqParse('H2 + O2 -> H2O2')))&&!m.struck&&!m.mols&&!m.texts.some(t=>/peroxide|changed|2H₂O/.test(t))&&T.every(r=>r.mark==='='),m.texts]}],
  ['rxnAtoms','pair/fixed',m=>['rxnAtoms pair/fixed: "H₂O₂" struck with "subscript changed: hydrogen peroxide", then "2H₂ + O₂ → 2H₂O" (H 4|4, O 2|2, balanced)',m.struck==='H₂O₂'&&has(m,'subscript changed: hydrogen peroxide')&&has(m,eqUni(eqParse('2H2 + O2 -> 2H2O')))&&balanced('2H2 + O2 -> 2H2O',['H','O']),m.texts]],
  ...['open/start','open/fizz','jar/start','jar/fizz','both','both/gas','bag/start','bag/swell','bag/buoy'].map(st=>['balanceCups',st,m=>{
    const W={'open/start':[['open','27.20']],'open/fizz':[['open','26.68','open']],'jar/start':[['open','26.68','open'],['jar','171.20']],'jar/fizz':[['open','26.68','open'],['jar','171.20','jar']],
      both:[['open','26.68','open'],['jar','171.20','jar']],'both/gas':[['open','26.68','open'],['jar','171.20','jar']],'bag/start':[['bag','26.20']],'bag/swell':[['bag','25.86','bag']],'bag/buoy':[['bag','25.86','bag']]}[st];
    const L={'both/gas':['carbon dioxide leaves: '+change('open').replace('−',''),'carbon dioxide stays'].map(t=>t.replace(/(\d)$/,'$1 g')),'bag/buoy':['air pushes up (buoyancy)']}[st]||[];
    const rd=W.map(([c,v])=>({container:c,shown:v+' g'})),ch=W.filter(w=>w[2]).map(([c])=>({container:c,chip:'change '+change(c)+' g',start:BAL[c][0],end:BAL[c][1]}));
    return [`balanceCups ${st}: ${rd.map(r=>r.container+' '+r.shown).join(', ')}${ch.length?'; '+ch.map(c=>c.chip).join(', '):''}${L.length?'; "'+L.join('", "')+'"':''}; the badge "simulated readings"; changes = end − start (open ${change('open')}, jar ${change('jar')}, bag ${change('bag')})`,
      eq(m.readings,rd)&&eq(m.changes,ch)&&eq(m.labels,L)&&m.tag===true&&['open','jar','bag'].every(c=>m.computed[c].change===change(c)&&m.computed[c].start===BAL[c][0]&&m.computed[c].end===BAL[c][1]),m]}]),
  ['balanceCups','bag/buoy',m=>{const b=bagCheck(m);return [`balanceCups bag/buoy (brief 01b item 4): the ${(m.arrows||[]).length} buoyancy arrows vertical, pointing up, in --ink, wholly inside the bag and 10 px or more clear of its outline's stroke (${b.clear?b.clear.join(', '):'?'} px), no bubble crossing them (${b.cross==null?'?':b.cross})`,
    (m.arrows||[]).length===3&&!b.bad.length,b.bad.length?b.bad:b]}],
  bench('methane/skeleton','CH4 + O2 -> CO2 + H2O',['C','H','O'],null,{step:'',subject:false}),
  bench('methane/C','CH4 + O2 -> CO2 + H2O',['C','H','O'],null,{step:'C: 1 on each side.',hi:['C']}),
  bench('methane/H','CH4 + O2 -> CO2 + 2H2O',['C','H','O'],null,{pulse:['R1']}),
  bench('methane/O','CH4 + 2O2 -> CO2 + 2H2O',['C','H','O'],null,{pulse:['L1']}),
  bench('methane/check','CH4 + 2O2 -> CO2 + 2H2O',['C','H','O'],null,{step:'1, 2, 1, 2 share no factor.',lowestClaim:true}),
  bench('propane/skeleton','C3H8 + O2 -> CO2 + H2O',['C','H','O'],null,{step:'',subject:true,pulse:[],hi:null}),
  bench('propane/last','C3H8 + O2 -> CO2 + H2O',['C','H','O'],null,{step:'O₂ holds only oxygen.',hi:['O']}),
  bench('propane/C','C3H8 + O2 -> 3CO2 + H2O',['C','H','O'],null,{pulse:['R0']}),
  bench('propane/H','C3H8 + O2 -> 3CO2 + 4H2O',['C','H','O'],null,{pulse:['R1']}),
  bench('propane/O','C3H8 + 5O2 -> 3CO2 + 4H2O',['C','H','O'],null,{step:`${3*parse('CO2').O} + ${4*parse('H2O').O} = ${3*parse('CO2').O+4*parse('H2O').O} O. ${3*parse('CO2').O+4*parse('H2O').O} ÷ 2 = ${(3*parse('CO2').O+4*parse('H2O').O)/2}`,pulse:['L1']}),
  bench('propane/check','C3H8 + 5O2 -> 3CO2 + 4H2O',['C','H','O'],null,{lowestClaim:true}),
  bench('copper/skeleton','Cu + AgNO3 -> Cu(NO3)2 + Ag',['Cu','Ag','NO3'],'NO3',{}),
  bench('copper/nitrate','Cu + 2AgNO3 -> Cu(NO3)2 + Ag',['Cu','Ag','NO3'],'NO3',{step:'Cu(NO₃)₂ holds two nitrates.',pulse:['L1']}),
  bench('copper/silver','Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag',['Cu','Ag','NO3'],'NO3',{pulse:['R1']}),
  bench('ammonia/double','2N2 + 6H2 -> 4NH3',['N','H'],null,{ask:'every coefficient ÷ 2?'}),
  bench('ammonia/lowest','N2 + 3H2 -> 2NH3',['N','H'],null,{step:'1, 3 and 2 share no factor.',lowestClaim:true}),
  ['balBench','peroxide/words',m=>['balBench peroxide/words (check subject): only "hydrogen peroxide → water + oxygen"; no equation, no tally',m.words==='hydrogen peroxide → water + oxygen'&&eq(m.texts,[m.words])&&!m.eq&&!m.tally&&m.subject,m]],
  bench('peroxide/balanced','2H2O2 -> 2H2O + O2',['H','O'],null,{}),
  bench('nitride/skeleton','Mg + N2 -> Mg3N2',['N','Mg'],null,{}),
  bench('nitride/balanced','3Mg + N2 -> Mg3N2',['N','Mg'],null,{pulse:['L0']}),
  ['wordsToEq','sodium/words',m=>['wordsToEq sodium/words: "sodium + water → sodium hydroxide + hydrogen" with "Na: a metal, single atoms" and "hydrogen: a gas"; no equation; no "H₂" drawn (slide 17 asks for it next; review 01 F2)',
    m.words==='sodium + water → sodium hydroxide + hydrogen'&&eq(m.chips,['Na: a metal, single atoms','hydrogen: a gas'])&&!m.eq&&Array.isArray(m.texts)&&m.texts.length>0&&!m.texts.some(t=>/H₂|H2(?!O)/.test(t)),m]],
  ...[['sodium/skeleton','Na + H2O -> NaOH + H2',['Na','H','O']],['sodium/balanced','2Na + 2H2O -> 2NaOH + H2',['Na','H','O']],['HCl/balanced','H2 + Cl2 -> 2HCl',['H','Cl']],
      ['mgo/skeleton','Mg + O2 -> MgO',['Mg','O']],['al/balanced','4Al + 3O2 -> 2Al2O3',['Al','O']]].map(([st,e,o])=>['wordsToEq',st,m=>{const E=eqParse(e),T=tally(E,o);
    return [`wordsToEq ${st}: ${eqUni(E)}; ${T.map(r=>r.s+' '+r.l+'|'+r.r+' '+r.mark).join(', ')}; ${balanced(E,o)?'balanced, '+(lowest(E)?'lowest terms':'not lowest'):'not balanced'}`,m.eq===eqUni(E)&&eq(m.coefficients,E.L.concat(E.R).map(t=>t.c))&&tallyEq(m.tally,T)&&m.balanced===balanced(E,o)&&m.lowest===lowest(E)&&!m.subject,m]}]),
  ...['HCl/words','mgo/words','al/words'].map(st=>['wordsToEq',st,m=>{const W={'HCl/words':'hydrogen + chlorine → hydrogen chloride (HCl)','mgo/words':'magnesium + oxygen → magnesium oxide (MgO)','al/words':'aluminum + oxygen → aluminum oxide (Al₂O₃)'}[st];
    return [`wordsToEq ${st}${st==='mgo/words'?'':' (check subject)'}: only "${W}"; no equation, no tally`,uni(m.words)===W&&eq(m.texts,[W])&&!m.eq&&!m.tally&&m.subject===(st!=='mgo/words'),m]}]),
  ...[['sodium/start','sodium','start'],['sodium/form','sodium','form'],['mgo/start','mgo','start'],['mgo/form','mgo','form']].map(([st,name,key])=>scn('wordsToEq',st,name,key,m=>{const e=[],E=eqParse(RX[name].eq.replace(/\((s|l|g|aq)\)/g,'')),T=tally(E,TORD[name]);
    if(m.eq!==eqUni(E))e.push('equation '+m.eq);if(!tallyEq(m.tally,T))e.push('tally');if(!m.balanced||!m.lowest)e.push('not balanced in lowest terms');
    if(!/three eased segments/.test(m.glide||''))e.push('glide');if(key==='form')e.push(...scheduleCheck(m.motion,3));return e})),
];
module.exports={ENTRY_AT,ENTRY_TOL,SCENE_STAGE,entryCheck,APART,apartOf,FLOOR_EXC,FLOOR,floorOf,floorFails,overlapRule,pressCheck,S8_TOTAL,NO_NUMBERS,NO_TERMS,scheduleCheck,bagCheck,motionRun,motionStats,motionCheck,mirror,molSym,MODEL_TURN,AM,parse,molar,M2,hund,p2,toH,sumOk,eqParse,eqUni,tally,balanced,lowest,uni,MOLS,IONS,RX,radius,px,SCN,READING_VIEW,place,proj,sceneWant,sceneCheck,gapOf,molCheck,
  BAL,change,PANEL61,contrast,STAGES,eq,KEYS};
