/* ===== Arithmetic for chemical equations, shared by every unit: U2.rxn =====
   Builds on U2.chem (shared/chemcalc.js) and the shared element data (shared/elements.js), both read when a function is
   called, never while this file loads. Load it after chemcalc.js.
   An equation is written as text: reactants and products separated by →, -> or =; species separated by a plus sign with a
   space before it ("Cu^2+ + 2Ag", so the plus in a charge is never read as a separator); an optional whole-number
   coefficient; a state symbol (s), (l), (g) or (aq) right after the formula; a charge as ^2+ / ^- or in Unicode (Cu²⁺, Cl⁻),
   or a lone + or - at the end (Na+, Cl-). U2.chem.parse ignores charges, so the charge is read here.
   Coefficients are found exactly: the element and charge counts form a matrix of whole numbers, which is reduced with
   fractions of BigInts, never floating point. Masses are added in U2.chem's integer ten-thousandths, so the two sides of a
   balanced equation have exactly the same total. Amounts (moles, grams, liters) are ordinary numbers; round them for show
   with U2.chem.round or roundSig (half away from zero on the decimal digits), never toFixed.
   Publishes: parse, counts, check, balance, compare, sideMass, massCheck, ratio, molesTo, massToMass, limiting, limitingMass,
   percentYield, gasVolume, ox, redox, fmt, fmtSpecies, POLY, NB. ===== */
(function(){
const U2=window.U2=window.U2||{};
const NB=' ',SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
const C=()=>{if(!U2.chem)throw new Error('U2.rxn: shared/chemcalc.js is not loaded');return U2.chem};
const E=()=>{const e=U2.E3;if(!e||!e.DATA)throw new Error('U2.rxn: shared/elements.js is not loaded');return e};
const elOf=s=>E().DATA.find(d=>d.s===s);
const nameOf=s=>{const d=elOf(s);return d?d.name.toLowerCase():s};

/* ---------- parsing ---------- */
/* "2H₂O(l)" -> {coef:2, written:true, f:"H2O", charge:0, state:"l", counts, order, key} */
function species(raw){let s=String(raw).trim().replace(/ /g,' ');if(!s)throw new Error('U2.rxn: an empty species');
  let state=null;const sm=/\((s|l|g|aq)\)$/.exec(s);if(sm){state=sm[1];s=s.slice(0,-sm[0].length).trim()}
  let charge=0;let m;
  if((m=/\^(\d*)([+\-−])$/.exec(s))){charge=(m[1]?+m[1]:1)*(m[2]==='+'?1:-1);s=s.slice(0,-m[0].length)}
  else if((m=/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/.exec(s))){const n=m[1]?+[...m[1]].map(c=>SUPD.indexOf(c)).join(''):1;charge=n*(m[2]==='⁺'?1:-1);s=s.slice(0,-m[0].length)}
  else if((m=/[A-Za-z)\]\d]([+\-−])$/.exec(s))&&!/^\d+[+\-−]$/.test(s)){charge=m[1]==='+'?1:-1;s=s.slice(0,-1)}
  let coef=1,written=false;const cm=/^(\d+)\s*(?=[A-Z(\[])/.exec(s);if(cm){coef=+cm[1];written=true;s=s.slice(cm[0].length)}
  const f=s.replace(/[₀-₉]/g,c=>SUBD.indexOf(c)).replace(/\s+/g,'');
  const{counts,order}=C().parse(f);
  return{coef,written,f,charge,state,counts,order,key:f+(charge?'^'+charge:'')}}
/* "2H2 + O2 -> 2H2O" -> {left:[species], right:[species]} */
function parse(text){if(text&&text.left)return text;const t=String(text).replace(/ /g,' ').replace(/->|⟶|=/g,'→');const sides=t.split('→');
  if(sides.length!==2)throw new Error('U2.rxn: an equation needs one arrow: '+text);
  const side=s=>s.split(/\s+\+\s*/).map(x=>x.trim()).filter(Boolean).map(species);
  const eq={left:side(sides[0]),right:side(sides[1])};if(!eq.left.length||!eq.right.length)throw new Error('U2.rxn: each side needs a species: '+text);return eq}
/* the same equation with other coefficients (an array, reactants first; 0, null or '' means "not written", read as 1) */
function withCoefs(eq,cs){eq=parse(eq);let i=0;const one=sp=>{const v=cs[i++];const n=v===''||v==null?1:+v;return Object.assign({},sp,{coef:n,written:!(v===''||v==null)})};
  return{left:eq.left.map(one),right:eq.right.map(one)}}
const coefs=eq=>[...eq.left,...eq.right].map(s=>s.coef);

/* ---------- counting and checking ---------- */
function countSide(list){const n={},order=[];let q=0;list.forEach(sp=>{sp.order.forEach(el=>{if(!(el in n)){n[el]=0;order.push(el)}n[el]+=sp.coef*sp.counts[el]});q+=sp.coef*sp.charge});return{n,order,charge:q}}
function counts(eq){eq=parse(eq);const L=countSide(eq.left),R=countSide(eq.right);const els=[...L.order];R.order.forEach(e=>{if(!els.includes(e))els.push(e)});
  return{els,left:L.n,right:R.n,charge:{left:L.charge,right:R.charge}}}
/* {ok, rows:[{el,name,left,right}], off:[...], charge:{left,right,ok}, msg} */
function check(eq){const c=counts(eq);const rows=c.els.map(el=>({el,name:nameOf(el),left:c.left[el]||0,right:c.right[el]||0}));
  const off=rows.filter(r=>r.left!==r.right),qok=c.charge.left===c.charge.right;const ok=!off.length&&qok;
  const atoms=n=>n+(n===1?' atom':' atoms');
  let msg='Balanced. Every element has the same number of atoms on each side'+(c.charge.left||c.charge.right?', and the charges match.':'.');
  if(off.length){const r=off[0];msg=`Not balanced: ${r.name} has ${atoms(r.left)} on the left and ${atoms(r.right)} on the right.`}
  else if(!qok)msg=`Not balanced: the charges differ, ${sgn(c.charge.left)} on the left and ${sgn(c.charge.right)} on the right.`;
  return{ok,rows,off,charge:{left:c.charge.left,right:c.charge.right,ok:qok},msg}}
const sgn=n=>n>0?'+'+n:n<0?'−'+(-n):'0';

/* ---------- balancing, exactly ---------- */
const bgcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const fr=(n,d=1n)=>{if(d<0n){n=-n;d=-d}const g=bgcd(n,d)||1n;return[n/g,d/g]};
const fsub=(a,b)=>fr(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),fdiv=(a,b)=>fr(a[0]*b[1],a[1]*b[0]);
/* the null space of an integer matrix (rows x cols), as rational vectors */
function nullspace(A){const rows=A.length,cols=A[0].length,M=A.map(r=>r.map(v=>fr(BigInt(v))));const piv=[];let r=0;
  for(let c=0;c<cols&&r<rows;c++){let p=-1;for(let i=r;i<rows;i++)if(M[i][c][0]!==0n){p=i;break}if(p<0)continue;
    [M[r],M[p]]=[M[p],M[r]];const pv=M[r][c];M[r]=M[r].map(v=>fdiv(v,pv));
    for(let i=0;i<rows;i++)if(i!==r&&M[i][c][0]!==0n){const f=M[i][c];M[i]=M[i].map((v,j)=>fsub(v,fmul(f,M[r][j])))}
    piv.push(c);r++}
  const free=[];for(let c=0;c<cols;c++)if(!piv.includes(c))free.push(c);
  return free.map(fc=>{const v=Array.from({length:cols},()=>fr(0n));v[fc]=fr(1n);piv.forEach((pc,i)=>{v[pc]=fr(-M[i][fc][0],M[i][fc][1])});return v})}
/* smallest whole-number coefficients: {ok:true, coefs:[...], eq, text} or {ok:false, why:'none'|'many'|'sign', msg} */
function balance(eq){eq=parse(eq);const sp=[...eq.left,...eq.right],nl=eq.left.length;const els=[];sp.forEach(s=>s.order.forEach(e=>{if(!els.includes(e))els.push(e)}));
  const A=els.map(el=>sp.map((s,j)=>(s.counts[el]||0)*(j<nl?1:-1)));if(sp.some(s=>s.charge))A.push(sp.map((s,j)=>s.charge*(j<nl?1:-1)));
  const N=nullspace(A);
  if(!N.length)return{ok:false,why:'none',msg:'These formulas cannot be balanced: no set of coefficients gives the same atoms on both sides.'};
  if(N.length>1)return{ok:false,why:'many',msg:'These formulas can be balanced in more than one independent way, so the coefficients are not fixed by atom counts alone.'};
  let v=N[0];const lcm=v.reduce((a,x)=>a*x[1]/bgcd(a,x[1]),1n);let ints=v.map(x=>x[0]*(lcm/x[1]));const g=ints.reduce((a,x)=>bgcd(a,x),0n)||1n;ints=ints.map(x=>x/g);
  if(ints.every(x=>x<0n))ints=ints.map(x=>-x);
  if(ints.some(x=>x<=0n))return{ok:false,why:'sign',msg:'These formulas cannot be balanced with every species in the equation: at least one would need a coefficient of zero or less.'};
  const cs=ints.map(Number),out=withCoefs(eq,cs);return{ok:true,coefs:cs,eq:out,text:fmt(out)}}
/* a student's coefficients (or a whole equation) against a skeleton:
   {kind:'ok'|'multiple'|'unbalanced'|'changed'|'zero'|'refused', k, msg, check}. A blank coefficient counts as 1. */
function compare(skeleton,answer){const sk=parse(skeleton);let st;
  if(Array.isArray(answer)){if(answer.some(v=>v!==''&&v!=null&&(!(+v>=1)||!Number.isInteger(+v))))return{kind:'zero',msg:'Every coefficient must be a whole number of at least 1. A coefficient of 1 may be left blank.'};st=withCoefs(sk,answer)}
  else st=parse(answer);
  const keys=e=>[...e.left.map(s=>'L'+s.key),...e.right.map(s=>'R'+s.key)];const a=keys(sk).slice().sort().join(),b=keys(st).slice().sort().join();
  if(a!==b){const was=new Set(keys(sk)),now=keys(st).filter(k=>!was.has(k)).map(k=>k.slice(1));
    return{kind:'changed',changed:now,msg:'A formula was changed'+(now.length?' ('+now.map(k=>fmtSpecies({f:k.replace(/\^.*$/,''),charge:0,coef:1})).join(', ')+')':'')+'. Balance an equation only with coefficients. Changing a subscript makes a different substance.'}}
  const ck=check(st);if(!ck.ok)return{kind:'unbalanced',msg:ck.msg,check:ck};
  const best=balance(sk);if(!best.ok)return{kind:'refused',msg:best.msg,check:ck};
  /* match species by key, so the order the student wrote them in does not matter */
  const mine={};[...st.left.map(s=>['L'+s.key,s.coef]),...st.right.map(s=>['R'+s.key,s.coef])].forEach(([k,c])=>mine[k]=c);
  const ref=[...best.eq.left.map(s=>['L'+s.key,s.coef]),...best.eq.right.map(s=>['R'+s.key,s.coef])];const k=mine[ref[0][0]]/ref[0][1];
  if(k===1)return{kind:'ok',k:1,msg:'Balanced, with the smallest whole-number coefficients.',check:ck};
  return{kind:'multiple',k,msg:`Balanced, but not in lowest terms. Every coefficient can be divided by ${k}.`,check:ck}}

/* ---------- masses ---------- */
/* total molar mass of each side in ten-thousandths of a gram: {left, right, equal, leftStr, rightStr} */
function sideMass(eq){eq=parse(eq);const ch=C();const sum=l=>l.reduce((a,s)=>a+s.coef*ch.molarMass(s.f).u,0);const L=sum(eq.left),R=sum(eq.right);
  const s=u=>{const t=String(u).padStart(5,'0');return(t.slice(0,-4)+'.'+t.slice(-4)).replace(/0+$/,'').replace(/\.$/,'')};
  return{left:L,right:R,equal:L===R,leftStr:s(L),rightStr:s(R)}}
/* the same with each species' printed molar mass (two decimals, or the table value for a single atom), as a worked example adds it */
function massCheck(eq){eq=parse(eq);const ch=C();const row=s=>{const mm=ch.mmText(s.f);return{f:s.f,coef:s.coef,mm,total:mul(mm,s.coef)}};
  const L=eq.left.map(row),R=eq.right.map(row);const add=rs=>rs.reduce((a,r)=>addDec(a,r.total),'0');return{left:L,right:R,leftSum:add(L),rightSum:add(R)}}
/* exact decimal arithmetic on strings for the printed sums */
const scaleOf=s=>(s.split('.')[1]||'').length;
const toBig=(s,k)=>BigInt(s.replace('.','')+'0'.repeat(k-scaleOf(s)));
const fromBig=(b,k)=>{const neg=b<0n;let t=(neg?-b:b).toString().padStart(k+1,'0');return(neg?'-':'')+(k?t.slice(0,-k)+'.'+t.slice(-k):t)};
function addDec(a,b){const k=Math.max(scaleOf(a),scaleOf(b));return fromBig(toBig(a,k)+toBig(b,k),k)}
function mul(a,n){const k=scaleOf(a);return fromBig(toBig(a,k)*BigInt(n),k)}

/* ---------- stoichiometry ---------- */
function find(eq,f){eq=parse(eq);const k=String(f).replace(/[₀-₉]/g,c=>SUBD.indexOf(c));const all=[...eq.left.map(s=>[s,'L']),...eq.right.map(s=>[s,'R'])];
  const hit=all.find(([s])=>s.f===k||s.key===k);if(!hit)throw new Error('U2.rxn: '+f+' is not in the equation');return{sp:hit[0],side:hit[1]}}
/* mole ratio wanted : given, from the coefficients: {num, den, text} */
function ratio(eq,given,wanted){const a=find(eq,given).sp,b=find(eq,wanted).sp;return{num:b.coef,den:a.coef,text:`${b.coef}${NB}mol ${b.f} / ${a.coef}${NB}mol ${a.f}`}}
function molesTo(eq,given,mol,wanted){const r=ratio(eq,given,wanted);return mol*r.num/r.den}
/* molar mass as this course prints it (U2.chem.mmText), as a number */
const mm=f=>+C().mmText(f);
/* grams of one species to grams of another, through moles, with printed molar masses: {molGiven, molWanted, g, mmGiven, mmWanted, ratio} */
function massToMass(eq,given,g,wanted){const mg=mm(find(eq,given).sp.f),mw=mm(find(eq,wanted).sp.f),r=ratio(eq,given,wanted);const n1=g/mg,n2=n1*r.num/r.den;
  return{molGiven:n1,molWanted:n2,g:n2*mw,mmGiven:mg,mmWanted:mw,ratio:r}}
/* the limiting reactant from amounts in moles {formula: mol}. amount ÷ coefficient for each reactant; the smallest runs out first.
   Equal values (to one part in 10⁹) are a tie. Returns {limiting:[formulas], tie, per:{f:mol/coef}, batches,
   used:{f:mol}, left:{f:mol}, made:{f:mol}} */
function limiting(eq,amounts){eq=parse(eq);const per={};const R=eq.left.filter(s=>amounts[s.f]!=null);
  if(R.length<2)throw new Error('U2.rxn: give the amounts of at least two reactants');
  R.forEach(s=>per[s.f]=amounts[s.f]/s.coef);const vals=R.map(s=>per[s.f]),mn=Math.min(...vals);
  const lim=R.filter(s=>Math.abs(per[s.f]-mn)<=Math.abs(mn)*1e-9).map(s=>s.f);
  const used={},left={},made={};R.forEach(s=>{used[s.f]=mn*s.coef;left[s.f]=Math.max(0,amounts[s.f]-used[s.f]);if(lim.includes(s.f))left[s.f]=0});
  eq.right.forEach(s=>made[s.f]=mn*s.coef);return{limiting:lim,tie:lim.length>1,per,batches:mn,used,left,made}}
/* the same from masses in grams, with printed molar masses; adds grams: {…, mol:{f}, gUsed, gLeft, gMade} */
function limitingMass(eq,grams){eq=parse(eq);const mol={};Object.keys(grams).forEach(f=>mol[f]=grams[f]/mm(f));const r=limiting(eq,mol);
  const g=o=>{const out={};Object.keys(o).forEach(f=>out[f]=o[f]*mm(f));return out};return Object.assign(r,{mol,gUsed:g(r.used),gLeft:g(r.left),gMade:g(r.made)})}
function percentYield(actual,theoretical){if(!(theoretical>0))throw new Error('U2.rxn: the theoretical yield must be more than zero');return actual/theoretical*100}
/* liters of gas from moles, with a molar volume the caller states with its conditions (for example 24.5 L/mol at 25 °C and 1 atm) */
function gasVolume(mol,molarVolume){if(!(molarVolume>0))throw new Error('U2.rxn: give a molar volume, with its conditions');return mol*molarVolume}

/* ---------- oxidation numbers ----------
   The ordered rules of OpenStax Chemistry 2e, section 4.2, with the two group rules: an atom in an element is 0; a monatomic
   ion has its charge; F is always −1; group 1 is +1 and group 2 is +2 in compounds; H is +1 with nonmetals and −1 with
   metals; O is −2, or −1 in a peroxide, and positive with F; Cl, Br and I are −1 unless bonded to oxygen or to a halogen above
   them; the numbers add up to the charge. A compound that holds one of Unit 4's polyatomic ions (POLY) is treated as its ions.
   When one element is left, the sum rule gives it, as an average when it is not a whole number (C in C₈H₁₈ is −9/4). When
   more than one is left, the answer is "not determined by these rules". Each value is {n, d, text, value}. */
const POLY=[['NH4',1],['NO3',-1],['NO2',-1],['OH',-1],['HCO3',-1],['CH3COO',-1],['CO3',-2],['SO4',-2],['SO3',-2],['PO4',-3],['ClO3',-1],['ClO',-1],['MnO4',-1],['CrO4',-2],['Cr2O7',-2]];
const HAL=['F','Cl','Br','I'];
const ratOf=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=C().gcd(n,d)||1;n/=g;d/=g;return{n,d,value:n/d,text:(n<0?'−':n>0?'+':'')+Math.abs(n)+(d===1?'':'/'+d)}};
function oxCounts(counts,order,charge){const els=order.slice(),n=counts;const out={},why={};const total=els.reduce((a,e)=>a+n[e],0);
  if(els.length===1){const e=els[0];if(!charge){out[e]=ratOf(0);why[e]='an element';return{ok:true,by:out,why}}
    if(n[e]===1){out[e]=ratOf(charge);why[e]='a monatomic ion';return{ok:true,by:out,why}}
    out[e]=ratOf(charge,n[e]);why[e]='the sum equals the charge';return{ok:true,by:out,why}}
  const D=E(),reg=s=>D.region(elOf(s).z),grp=s=>D.group(elOf(s).z);
  const set=(e,v,w)=>{out[e]=ratOf(v);why[e]=w};
  if(els.includes('F'))set('F',-1,'F is always −1');
  els.forEach(e=>{if(e==='H')return;const g=grp(e);if(g===1)set(e,1,'group 1 in a compound');else if(g===2)set(e,2,'group 2 in a compound')});
  if(els.includes('H')){const others=els.filter(e=>e!=='H');set('H',others.every(e=>reg(e)==='metal')?-1:1,others.every(e=>reg(e)==='metal')?'H with metals':'H with nonmetals')}
  ['Cl','Br','I'].forEach(h=>{if(!els.includes(h)||out[h])return;const above=HAL.slice(0,HAL.indexOf(h));if(els.includes('O')||els.some(e=>above.includes(e)))return;set(h,-1,'a halogen, not bonded to O or a halogen above it')});
  const sumKnown=()=>els.filter(e=>out[e]).reduce((a,e)=>a+out[e].value*n[e],0);
  let left=els.filter(e=>!out[e]);
  if(left.includes('O')){if(left.length===1){const v=(charge-sumKnown())/n.O;const r=ratOf(Math.round((charge-sumKnown())*1e6),Math.round(n.O*1e6));
      if(els.includes('F')){out.O=r;why.O='O with F, from the sum';return{ok:true,by:out,why}}
      if(v===-2){set('O',-2,'O in most compounds');return{ok:true,by:out,why}}if(v===-1){set('O',-1,'O in a peroxide');return{ok:true,by:out,why}}
      return{ok:false,msg:'not determined by these rules'}}
    set('O',-2,'O in most compounds');left=els.filter(e=>!out[e])}
  if(!left.length){const s=sumKnown();return Math.abs(s-charge)<1e-9?{ok:true,by:out,why}:{ok:false,msg:'not determined by these rules'}}
  if(left.length===1){const e=left[0];const num=charge*1-sumKnown();const k=1e6;out[e]=ratOf(Math.round(num*k),Math.round(n[e]*k));why[e]='the sum equals the charge';return{ok:true,by:out,why}}
  return{ok:false,msg:'not determined by these rules'}}
function ox(formula,charge){let f=String(formula),q=charge;if(q==null){const sp=species(f);f=sp.f;q=sp.charge}else f=f.replace(/[₀-₉]/g,c=>SUBD.indexOf(c));
  const{counts,order}=C().parse(f);const first=oxCounts(counts,order,q);if(first.ok)return Object.assign(first,{f,charge:q});
  /* split off a polyatomic ion: written in parentheses, or as the end of the formula */
  for(const[ion,ic]of POLY){const pm=new RegExp('^(.*?)\\('+ion+'\\)(\\d*)$').exec(f)||new RegExp('^(.*?[A-Za-z\\d])'+ion+'$').exec(f);if(!pm||!pm[1])continue;
    const k=pm[2]?+pm[2]:1;let rest;try{rest=C().parse(pm[1])}catch(e){continue}
    const io=C().parse(ion),a=oxCounts(io.counts,io.order,ic),b=oxCounts(rest.counts,rest.order,q-ic*k);
    if(a.ok&&b.ok){const by=Object.assign({},b.by),why=Object.assign({},b.why);let clash=false;
      Object.keys(a.by).forEach(e=>{if(by[e]&&by[e].value!==a.by[e].value)clash=true;by[e]=a.by[e];why[e]=(why[e]?why[e]+'; ':'')+a.why[e]+' in '+ion});
      if(!clash){Object.keys(b.by).forEach(e=>{if(rest.order.length===1&&!(e in a.by))why[e]='a monatomic ion, from the charge of '+ion+' (Unit 4)'});return{ok:true,by,why,f,charge:q,ion}}}}
  return Object.assign(first,{f,charge:q})}
/* which atoms are oxidized and which reduced: {redox, changes:[{el, from, to, dir}], unknown:[formulas]}. For each element the
   atoms at each oxidation number are counted on both sides (coefficient × subscript); only a number held by more atoms on
   one side than on the other has changed. So carbon at +4 in NaHCO₃ and at 0 in CH₃COOH, found again at 0 and +4 in the
   products, is not a change, and in 2H₂O₂ → 2H₂O + O₂ oxygen goes from −1 to both −2 and 0. */
function redox(eq){eq=parse(eq);const unknown=[];const side=list=>{const o={};list.forEach(sp=>{const r=ox(sp.f,sp.charge);if(!r.ok){unknown.push(sp.f);return}
    Object.keys(r.by).forEach(e=>{const m=o[e]=o[e]||{},t=r.by[e].text;if(!m[t])m[t]={v:r.by[e],f:sp.f,n:0};m[t].n+=sp.coef*sp.counts[e]})});return o};
  const L=side(eq.left),R=side(eq.right),changes=[];
  Object.keys(L).forEach(e=>{if(!R[e])return;const ts=new Set([...Object.keys(L[e]),...Object.keys(R[e])]),n=(S,t)=>S[e][t]?S[e][t].n:0;
    const from=[...ts].filter(t=>n(L,t)>n(R,t)).map(t=>L[e][t]),to=[...ts].filter(t=>n(R,t)>n(L,t)).map(t=>R[e][t]);
    from.forEach(a=>to.forEach(b=>changes.push({el:e,name:nameOf(e),from:a.v,to:b.v,fromF:a.f,toF:b.f,dir:b.v.value>a.v.value?'oxidized':'reduced'})))});
  return{redox:changes.length>0,changes,unknown}}

/* ---------- formatting ---------- */
const subs=f=>String(f).replace(/\d/g,d=>SUBD[+d]);
const supCharge=q=>!q?'':(Math.abs(q)===1?'':String(Math.abs(q)).replace(/\d/g,d=>SUPD[+d]))+(q>0?'⁺':'⁻');
const htmlCharge=q=>!q?'':'<sup>'+(Math.abs(q)===1?'':Math.abs(q))+(q>0?'+':'−')+'</sup>';
/* one species: text with Unicode sub- and superscripts, or HTML; the coefficient is left out when it is 1 */
function fmtSpecies(sp,o={}){const c=o.coef===false||sp.coef===1?'':String(sp.coef),st=o.states===false||!sp.state?'':'('+sp.state+')';
  if(o.html)return c+C().fmtFormula(sp.f)+htmlCharge(sp.charge)+st;return c+subs(sp.f)+supCharge(sp.charge)+st}
/* a whole equation. Text: a no-break space on each side of the arrow and of every plus sign, so it never breaks inside a
   species. HTML: the same, inside <span class="eq" style="white-space:nowrap">; with o.brk the only break point is after the
   arrow (for a narrow phone). */
function fmt(eq,o={}){eq=parse(eq);const one=sp=>fmtSpecies(sp,o);const L=eq.left.map(one).join(NB+'+'+NB),R=eq.right.map(one).join(NB+'+'+NB);
  if(!o.html)return L+NB+'→'+NB+R;
  const S=t=>t.replace(/ /g,'&nbsp;');if(o.brk)return`<span class="eq" style="white-space:nowrap">${S(L)}&nbsp;→</span><wbr><span class="eq" style="white-space:nowrap">&nbsp;${S(R)}</span>`;
  return`<span class="eq" style="white-space:nowrap">${S(L)}&nbsp;→&nbsp;${S(R)}</span>`}

U2.rxn={parse,species,withCoefs,coefs,counts,check,balance,compare,sideMass,massCheck,addDec,mul,ratio,molesTo,massToMass,mm,limiting,limitingMass,
  percentYield,gasVolume,ox,redox,fmt,fmtSpecies,subs,nameOf,POLY,NB,_nullspace:nullspace};
})();
