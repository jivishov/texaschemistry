// Lesson 6.1: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-61: the course's atomic masses as integers (0.001 u), sums in integer hundredths, half away from zero; formulas, equations,
// tallies and lowest terms parsed here; the reading's molecules, ions and reaction scenes read from unit6/reading-6-1.html itself;
// the full Cordero radius (carbon by its bonds, ions at their atoms' radii); scene positions recomputed from the reading's entries
// plus the moves report 01 lists; particle gaps recomputed from the reported positions with the reading's projection.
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
/* the deck's scenes: the reading's view unless report 01 says otherwise, and the whole-particle moves report 01 lists */
const SCN={water:{view:[-10,14],moves:{}},vinegar:{view:[-9,15],moves:{r2:[150,50,0],p3:[150,50,0]},ring:'1.0'},
  sodium:{view:[-10,14],moves:{r0:[-135,0,0],r1:[135,0,0],p0:[-135,0,0],p1:[135,0,0]}},mgo:{view:[-10,14],moves:{p2:[0,30,0],p3:[0,30,0]},units:[[0,1],[2,3]]}};
const READING_VIEW=[-10,14];
/* the reading's placement: a particle's atoms about their centroid, turned by spin about y, at its place */
const place=(m,at,spin)=>{const n=m.a.length,c=[1,2,3].map(d=>m.a.reduce((s,a)=>s+a[d],0)/n),r=(spin||0)*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return m.a.map(a=>{const q=[a[1]-c[0],a[2]-c[1],a[3]-c[2]];return [q[0]*cs+q[2]*sn+at[0],q[1]+at[1],-q[0]*sn+q[2]*cs+at[2]]})};
const add3=(a,b)=>[a[0]+(b?b[0]:0),a[1]+(b?b[1]:0),a[2]+(b?b[2]:0)];
/* the reading's projection (yaw −view[0], pitch view[1], no perspective) in px */
const proj=(p,v)=>{const Y=-v[0]*Math.PI/180,P=v[1]*Math.PI/180,x1=p[0]*Math.cos(Y)+p[2]*Math.sin(Y),z1=-p[0]*Math.sin(Y)+p[2]*Math.cos(Y);return [x1*SCALE,-(p[1]*Math.cos(P)-z1*Math.sin(P))*SCALE]};
const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
/* everything the scene should be, from the reading: atoms by name, start and form positions, the map, kept bonds, particles per key */
function sceneWant(name){const X=RX[name],C=SCN[name],atoms={},start={},form={},B0=new Set(),B3=new Set(),reac=[],prod=[],errs=[];
  X.react.forEach(([k,at,,spin],ri)=>{const m=molOf(k),P=place(m,add3(at,C.moves['r'+ri]),spin),ids=m.a.map((a,ai)=>ri+'.'+ai);
    m.a.forEach((a,ai)=>{atoms[ids[ai]]={el:a[0],pm:radius(k,ai)};start[ids[ai]]=P[ai]});m.b.forEach(([i,j])=>B0.add(pk(ids[i],ids[j])));reac.push(ids)});
  const used={};X.prod.forEach(([k,at,map,spin],pi)=>{const m=molOf(k),P=place(m,add3(at,C.moves['p'+pi]),spin);
    if(map.length!==m.a.length)errs.push(k+': map length');map.forEach((id,ai)=>{if(!atoms[id])errs.push(id+' not a reactant atom');else{if(atoms[id].el!==m.a[ai][0])errs.push(id+' changes element');if(atoms[id].pm!==radius(k,ai))errs.push(id+' changes radius')}
      used[id]=(used[id]||0)+1;form[id]=P[ai]});m.b.forEach(([i,j])=>B3.add(pk(map[i],map[j])));prod.push(map.slice())});
  Object.keys(atoms).forEach(id=>{if(!used[id])errs.push(id+' lost');else if(used[id]>1)errs.push(id+' repeated')});
  const kept=[...B0].filter(b=>B3.has(b));
  /* fragments: atoms joined by the bonds that survive (the break and move keys' particles) */
  const par={};Object.keys(atoms).forEach(i=>par[i]=i);const f=i=>par[i]===i?i:(par[i]=f(par[i]));kept.forEach(b=>{const [i,j]=b.split('|');par[f(i)]=f(j)});
  const fr={};Object.keys(atoms).forEach(i=>{(fr[f(i)]=fr[f(i)]||[]).push(i)});
  const units=C.units?C.units.map(u=>[].concat(...u.map(pi=>prod[pi]))):[],formP=prod.filter(p=>!units.some(u=>u.includes(p[0]))).concat(units);
  return {atoms,start,form,map:X.prod.map(([k,,map])=>[k,map]),kept,errs,particles:{start:reac,break:Object.values(fr),move:Object.values(fr),form:formP},lab:X.lab||[{},{},{},{}],say:X.say,eq:X.eq}}
/* the smallest screen gap between particles at a key, from positions (pm) */
function gapOf(pos,atoms,parts,view){let min=Infinity,who='';for(let a=0;a<parts.length;a++)for(let b=a+1;b<parts.length;b++)for(const i of parts[a])for(const j of parts[b]){
    const A=proj(pos[i],view),B=proj(pos[j],view),g=Math.hypot(A[0]-B[0],A[1]-B[1])-(atoms[i].pm+atoms[j].pm)*SCALE;if(g<min){min=g;who=i+' / '+j}}return {min:Math.round(min*10)/10,who}}
const KEYS=['start','break','move','form'];
/* a scene's meta (sims-61 sceneFacts) against the reading and the rules of A3: [] when every fact holds */
function sceneCheck(sc,name,key){const W=sceneWant(name),C=SCN[name],bad=[].concat(W.errs);if(!sc)return ['no scene'];
  if(sc.scene!==name)bad.push('scene '+sc.scene);if(sc.key!==key)bad.push('key '+sc.key+' not '+key);
  if(JSON.stringify(sc.view)!==JSON.stringify(C.view))bad.push('view '+JSON.stringify(sc.view));if(JSON.stringify(sc.moves)!==JSON.stringify(C.moves))bad.push('moves '+JSON.stringify(sc.moves));
  if(sc.errs&&sc.errs.length)bad.push('sim errors: '+sc.errs.join('; '));if(JSON.stringify(sc.map)!==JSON.stringify(W.map))bad.push('atom map differs from the reading');
  if(sc.eq!==W.eq)bad.push('equation '+sc.eq);if(sc.say!==W.say[KEYS.indexOf(key)])bad.push('caption is not the reading\'s say['+KEYS.indexOf(key)+']');
  const pos={};sc.atoms.forEach(a=>{pos[a.name]=a.pos;const w=W.atoms[a.name];if(!w){bad.push('atom '+a.name+' not in the reading');return}
    if(a.el!==w.el)bad.push(a.name+' element '+a.el);if(a.pm!==w.pm)bad.push(a.name+' radius '+a.pm+' pm, Cordero '+w.pm);if(a.px!==px(w.pm)||a.px<60)bad.push(a.name+' diameter '+a.px+' px')});
  if(sc.atoms.length!==Object.keys(W.atoms).length)bad.push(sc.atoms.length+' atoms, the reading has '+Object.keys(W.atoms).length);
  const near=(a,b)=>Math.max(...[0,1,2].map(d=>Math.abs(a[d]-b[d])))<=.06;
  /* start and form: the reading's positions plus the reported moves; break and move: each fragment a translation of its start (break)
     or form (move) positions, so atoms whose bonds survive stay touching and whole particles move */
  if(key==='start'||key==='form'){const R=key==='start'?W.start:W.form;Object.keys(R).forEach(id=>{if(!pos[id]||!near(pos[id],R[id].map(v=>Math.round(v*10)/10)))bad.push(id+' at '+JSON.stringify(pos[id])+' not '+JSON.stringify(R[id].map(v=>+v.toFixed(1))))})}
  else{const R=key==='break'?W.start:W.form;W.particles.break.forEach(fr=>{const d=[0,1,2].map(q=>pos[fr[0]][q]-R[fr[0]][q]);fr.forEach(id=>{if(!near(pos[id],add3(R[id],d)))bad.push('fragment of '+fr[0]+' not rigid at '+id)})})}
  const g=gapOf(pos,W.atoms,W.particles[key],C.view);if(!(g.min>=12))bad.push('particles '+g.min+' px apart ('+g.who+')');
  if(Math.abs(g.min-sc.gap.min)>.3)bad.push('reported gap '+sc.gap.min+', recomputed '+g.min);
  if(!(sc.minDisc>=.25))bad.push('a disc under a quarter visible ('+sc.minDisc+')');if(!(sc.minInk>=.25))bad.push('a symbol under a quarter of its ink visible ('+sc.minInk+')');
  if(!(sc.placed&&sc.placed.minDiam>=60))bad.push('a drawn sphere under 60 px');
  const want=Object.entries(W.lab[KEYS.indexOf(key)]||{}).map(([id,t])=>t).sort(),got=(sc.badges||[]).map(b=>b.text).sort();if(JSON.stringify(want)!==JSON.stringify(got))bad.push('badges '+got.join()+' not '+want.join());
  if((C.ring||null)!==(sc.ring||null))bad.push('ring '+sc.ring);if(C.ring&&!W.map.find(([k])=>k==='CO2')[1].includes(C.ring))bad.push('the ringed carbon does not end in CO₂');
  return bad}
const TORD={water:['H','O'],vinegar:['Na','H','C','O'],sodium:['Na','H','O'],mgo:['Mg','O']};
const tallyEq=(a,b)=>JSON.stringify(a.map(r=>[r.s,r.l,r.r,r.mark||(r.ok?'=':'≠')]))===JSON.stringify(b.map(r=>[r.s,r.l,r.r,r.mark]));
/* a molecule model (sims-61 molFacts) against the reading's MOLS entry and the rules of A2 */
function molCheck(m){const R=MOLS[m.key],bad=[];if(!R)return ['not in the reading: '+m.key];
  if(JSON.stringify(m.coords)!==JSON.stringify(R.a))bad.push('coordinates differ from the reading');if(JSON.stringify(m.view)!==JSON.stringify(R.v))bad.push('view differs from the reading');
  if(m.src!==R.src)bad.push('source '+m.src);const want=R.a.map((a,i)=>a[0]+' '+radius(m.key,i));if(JSON.stringify(m.radii)!==JSON.stringify(want))bad.push('radii '+m.radii.join()+' not '+want.join());
  if(!(Math.min(...m.radiiPx)>=60))bad.push('a sphere under 60 px');if(!(m.minDisc>=.25))bad.push('a disc under a quarter visible ('+m.minDisc+')');if(!(m.minInk>=.25))bad.push('a symbol under a quarter of its ink ('+m.minInk+')');return bad}
/* the balance readings: change = end − start, in hundredths */
const BAL={open:['27.20','26.68'],jar:['171.20','171.20'],bag:['26.20','25.86']};
const change=c=>{const v=toH(BAL[c][1])-toH(BAL[c][0]);return v===0?'0.00':p2(v)};
/* the panel margin (5.3's rule): every recorded label and shape (half its stroke included) 12 px or more inside the inner edge of the
   panel's 2 px border; the panel is the first shape of the paint */
const PANEL61=`window.__panel61=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* WCAG contrast of two #rrggbb colors */
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};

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
  return [`${sim} ${st}: the reading's ${name} scene at ${key} (positions plus the reported moves, atom map, Cordero radii, 60 px spheres, particles 12 px apart (recomputed ${m.scene?gapOf(Object.fromEntries(m.scene.atoms.map(a=>[a.name,a.pos])),sceneWant(name).atoms,sceneWant(name).particles[key],SCN[name].view).min:'?'} px), a quarter of every disc and symbol (${m.scene&&m.scene.minDisc}, ${m.scene&&m.scene.minInk}), the reading's badges and caption)${ex.length?'':''}; tally ${T.map(r=>r.s+' '+r.l+'|'+r.r).join(', ')}`,!b.length&&!ex.length,b.concat(ex)]}];
const rxScene=(st,name,key,tallyShown)=>scn('rxnAtoms',st,name,key,m=>{const e=[];if(m.tallyShown!==tallyShown)e.push('tally shown '+m.tallyShown);
  if(!has(m,'A model: real reactions involve vastly more particles. The motion is schematic.'))e.push('model caption');
  if(name!=='water'&&!has(m,'Ions are drawn the size of their atoms. The water around them is not shown.'))e.push('ion caption');return e});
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
  ['rxnAtoms','count/2H2O',m=>{const b=[].concat(...(m.mols||[]).map(molCheck));return ['rxnAtoms count/2H2O: two water molecules (the reading\'s H₂O, CCCBDB), 2H₂O with "coefficient 2: two molecules" and "subscript 2: two H in each"; no atom count yet',(m.mols||[]).length===2&&m.mols.every(x=>x.key==='H2O')&&!b.length&&eq(m.big,['coefficient 2: two molecules','subscript 2: two H in each'])&&!m.atoms,b]}],
  ['rxnAtoms','count/atoms',m=>{const p=parse('H2O');return [`rxnAtoms count/atoms: "Atoms in 2H₂O": "H 2 × ${p.H} = ${2*p.H}", "O 2 × ${p.O} = ${2*p.O}"`,eq(m.atoms,[`H 2 × ${p.H} = ${2*p.H}`,`O 2 × ${p.O} = ${2*p.O}`])&&has(m,'Atoms in 2H₂O'),m.atoms]}],
  ['rxnAtoms','count/moles',m=>['rxnAtoms count/moles: "2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules" and "2 mol H₂ + 1 mol O₂ → 2 mol H₂O" (the coefficients of 2H₂ + O₂ → 2H₂O)',eq(m.read,['2 H2 molecules + 1 O2 molecule → 2 H2O molecules','2 mol H2 + 1 mol O2 → 2 mol H2O'])&&eq(eqParse('2H2 + O2 -> 2H2O').L.concat(eqParse('2H2 + O2 -> 2H2O').R).map(t=>t.c),[2,1,2]),m.read]],
  rxScene('vinegar/start','vinegar','start',false),rxScene('vinegar/break','vinegar','break',false),rxScene('vinegar/move','vinegar','move',false),rxScene('vinegar/form','vinegar','form',true),
  ['rxnAtoms','vinegar/mass',m=>{const R=['NaHCO3','CH3COOH'].map(f=>hund(f.replace('CH3COOH','C2H4O2'))),P=['NaCH3COO','H2O','CO2'].map(f=>hund(f.replace('NaCH3COO','NaC2H3O2'))),rs=R.map(p2).join(' + ')+' = '+sum(R)+' g',ps=P.map(p2).join(' + ')+' = '+sum(P)+' g';
    return [`rxnAtoms vinegar/mass: "Mass of 1 mol of each (g)": "${rs}", "${ps}" (each addend the molar mass to two decimals; each sum from its printed addends; equal)`,eq(m.sums,[rs,ps])&&m.sums.every(sumOk)&&sum(R)===sum(P)&&has(m,'Mass of 1 mol of each (g)'),m.sums]}],
  ['rxnAtoms','water/massgiven',m=>{const h=M2('H2'),o=M2('O2'),rs=`2 × ${h} + ${o} = ${p2(2*toH(h)+toH(o))} g`;return [`rxnAtoms water/massgiven (check subject): "${rs}", "Product ? g"; no 3D, the product's mass not shown`,eq(m.sums,[rs,'? g'])&&sumOk(rs)&&!m.scene&&!(m.texts||[]).some(t=>/= 36\.04 g$/.test(t)&&t.startsWith('2 × '+M2('H2O'))),m.sums]}],
  ['rxnAtoms','water/mass',m=>{const w=M2('H2O'),ps=`2 × ${w} = ${p2(2*toH(w))} g`;return [`rxnAtoms water/mass: "${ps}", equal to the reactants' 36.04 g`,m.sums[1]===ps&&sumOk(ps)&&sumOk(m.sums[0])&&p2(2*toH(w))===p2(2*toH(M2('H2'))+toH(M2('O2'))),m.sums]}],
  ['rxnAtoms','pair/models',m=>{const b=[].concat(...(m.mols||[]).map(molCheck));return [`rxnAtoms pair/models: two H₂O and one H₂O₂ (the reading's, CCCBDB), labels "2H₂O" and "H₂O₂"; mode ${m.mode}`,(m.mols||[]).map(x=>x.key).join()==='H2O,H2O,H2O2'&&!b.length&&/turn|rock|hold/.test(m.mode)&&has(m,'2H₂O')&&has(m,'H₂O₂'),b.length?b:m.mode]}],
  ['rxnAtoms','pair/oxygen',m=>{const c=f=>Object.entries(parse(f)).map(([s,n])=>n+' '+s).join(', ');const W=Object.fromEntries(Object.entries(parse('H2O')).map(([s,n])=>[s,2*n]));
    return [`rxnAtoms pair/oxygen: "2H₂O · water" ${W.H} H, ${W.O} O, ${M2('H2O')} g/mol; "H₂O₂ · hydrogen peroxide" ${c('H2O2')}, ${M2('H2O2')} g/mol; no sentence on the canvas (the band caption "Both have 2 O atoms. Only one is water." is its only copy; review 01 F1)`,
      has(m,'2H₂O · water')&&has(m,`${W.H} H, ${W.O} O`)&&has(m,M2('H2O')+' g/mol')&&has(m,'H₂O₂ · hydrogen peroxide')&&has(m,'2 H, 2 O')&&parse('H2O2').H===2&&parse('H2O2').O===2&&has(m,M2('H2O2')+' g/mol')
      &&!(m.texts||[]).some(t=>/Both have|Only one is water/.test(t))&&(m.mols||[]).map(x=>x.key).join()==='H2O,H2O,H2O2',m.texts]}],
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
    if(!/one 900 ms tween/.test(m.glide||''))e.push('glide');return e})),
];
module.exports={AM,parse,molar,M2,hund,p2,toH,sumOk,eqParse,eqUni,tally,balanced,lowest,uni,MOLS,IONS,RX,radius,px,SCN,READING_VIEW,place,proj,sceneWant,sceneCheck,gapOf,molCheck,
  BAL,change,PANEL61,contrast,STAGES,eq,KEYS};
