/* ===== Chemistry arithmetic shared by every unit: U2.chem =====
   Atomic masses come only from the shared element data (U2.E3.DATA in shared/elements.js: CIAAW abridged standard atomic
   weights, stored as strings). They are read when a function is called, never while this file loads, so load order cannot
   break it. Every mass is held as an integer number of ten-thousandths of a unit (1.008 -> 10080, 4.0026 -> 40026), so a sum
   such as 2 x 1.008 + 15.999 is exactly 18.015. Rounding is half away from zero on these exact values, never toFixed:
   (18.015).toFixed(2) gives "18.01", but the molar mass of water to two decimal places is 18.02.
   Publishes: parse, molarMass, mmText, round, roundSig, sig, percent, empirical, multiple, ratioFromPercent, gcd,
   fmtFormula, sciText, sciHTML, parseNum, NA, NA_CALC. ===== */
(function(){
const U2=window.U2=window.U2||{};
const NA=6.02214076e23,NA_CALC=6.022e23;           /* exact Avogadro constant (SI, 2019); the value used in calculations */
const SCALE=10000;
let MASS=null;
function masses(){if(MASS)return MASS;const D=(U2.E3&&U2.E3.DATA)||[];if(!D.length)throw new Error('U2.chem: the shared element data (shared/elements.js) is not loaded');
  MASS={};D.forEach(e=>{MASS[e.s]={str:e.mass,u:e.mass==null?null:toUnits(e.mass),name:e.name,z:e.z}});return MASS}
/* "12.011" -> 120110; at most four decimals */
function toUnits(s){const m=/^(\d+)(?:\.(\d{1,4}))?$/.exec(String(s).trim());if(!m)throw new Error('U2.chem: bad mass '+s);return(+m[1])*SCALE+(+((m[2]||'')+'0000').slice(0,4))}
const SUB='₀₁₂₃₄₅₆₇₈₉';
/* a formula string -> {counts:{El:n}, order:[El,...]} in order of first appearance. Handles (), [], nested groups, a hydrate
   dot (·, •, * or .) with an optional leading count (CuSO4·5H2O), Unicode subscripts, and ignores charges (NH4+, SO4^2-, Fe³⁺). */
function parse(f){let s=String(f).replace(/[₀-₉]/g,c=>SUB.indexOf(c)).replace(/<\/?su[bp]>/g,'').replace(/\^\d*[+\-−]$|[+\-−]$|[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$/,'').replace(/\s+/g,'');
  if(!s)throw new Error('U2.chem: empty formula');
  const counts={},order=[];const addTo=(dst,src,k)=>{for(const el in src){if(!(el in dst)){dst[el]=0}dst[el]+=src[el]*k}};
  const parts=s.split(/[·•*]|\.(?=\d*[A-Z(\[])/);
  for(const part of parts){const m=/^(\d+)(.*)$/.exec(part);const k=m?+m[1]:1,body=m?m[2]:part;
    let i=0;const stack=[{}];
    while(i<body.length){const c=body[i];
      if(c==='('||c==='['){stack.push({});i++;continue}
      if(c===')'||c===']'){i++;let n='';while(i<body.length&&/\d/.test(body[i]))n+=body[i++];const g=stack.pop();if(!stack.length)throw new Error('U2.chem: unbalanced parenthesis in '+f);addTo(stack[stack.length-1],g,n?+n:1);continue}
      const em=/^([A-Z][a-z]?)(\d*)/.exec(body.slice(i));if(!em)throw new Error('U2.chem: cannot read "'+body.slice(i)+'" in '+f);
      const top=stack[stack.length-1];top[em[1]]=(top[em[1]]||0)+(em[2]?+em[2]:1);if(!order.includes(em[1]))order.push(em[1]);i+=em[0].length}
    if(stack.length!==1)throw new Error('U2.chem: unbalanced parenthesis in '+f);addTo(counts,stack[0],k)}
  const M=masses();order.forEach(el=>{if(!M[el])throw new Error('U2.chem: no element '+el+' in '+f)});
  return{counts,order}}
/* units (ten-thousandths) -> decimal string with exactly dp places (dp <= 4), rounded half away from zero */
function unitsStr(u,dp=4){const neg=u<0;let a=Math.abs(u);const q=Math.pow(10,4-dp);a=Math.floor((2*a+q)/(2*q));let s=String(a).padStart(dp+1,'0');
  if(dp>0)s=s.slice(0,-dp)+'.'+s.slice(-dp);return(neg&&a?'-':'')+s}
const trim=s=>s.indexOf('.')<0?s:s.replace(/0+$/,'').replace(/\.$/,'');
/* exact molar mass: {u, str (exact, trailing zeros removed), g (number), dp2 (two decimals), parts:[{el,n,mass,sub}]} */
function molarMass(f){const{counts,order}=parse(f),M=masses();let u=0;const parts=order.map(el=>{const m=M[el];
    if(m.u==null)throw new Error('U2.chem: '+m.name+' ('+el+') has no standard atomic weight, so a molar mass cannot be calculated');
    const sub=m.u*counts[el];u+=sub;return{el,n:counts[el],mass:m.str,u:sub,sub:trim(unitsStr(sub))}});
  return{u,str:trim(unitsStr(u)),g:u/SCALE,dp2:unitsStr(u,2),parts}}
/* the display rule: an element alone (one atom) as the table prints it; a compound or a diatomic element to two decimals */
function mmText(f){const{counts,order}=parse(f);if(order.length===1&&counts[order[0]]===1)return masses()[order[0]].str;return molarMass(f).dp2}
/* round a number or decimal string to dp places, half away from zero, working on the decimal digits (not binary floats) */
function round(v,dp=2){let s=typeof v==='string'?v.trim():numStr(v);const neg=s[0]==='-';if(neg)s=s.slice(1);
  let [a,b='']=s.split('.');b=b.padEnd(dp+1,'0');const keep=a+b.slice(0,dp),next=+b[dp];
  let digits=keep.split('').map(Number);if(next>=5){let i=digits.length-1;while(i>=0){if(digits[i]<9){digits[i]++;break}digits[i]=0;i--}if(i<0)digits.unshift(1)}
  let out=digits.join('');const il=out.length-dp;out=(dp?out.slice(0,il)+'.'+out.slice(il):out).replace(/^0+(?=\d)/,'');
  return(neg&&/[1-9]/.test(out)?'-':'')+out}
/* a float -> plain decimal string with no exponent, from its shortest round-trip form */
function numStr(v){if(!isFinite(v))throw new Error('U2.chem: not a finite number');let s=String(v);if(!/e/i.test(s))return s;
  const m=/^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/i.exec(s);const sign=m[1],d=m[2]+(m[3]||''),e=+m[4];
  if(e>=0)return sign+(d.length>e+1?d.slice(0,e+1)+'.'+d.slice(e+1):d+'0'.repeat(e+1-d.length));return sign+'0.'+'0'.repeat(-e-1)+d}
/* significant figures: roundSig(0.0166539, 4) -> "0.01665"; sig("0.0200") -> 3 */
function roundSig(v,n){if(v===0)return n>1?'0.'+'0'.repeat(n-1):'0';const e=Math.floor(Math.log10(Math.abs(v)));const dp=n-1-e;
  if(dp>=0){let r=round(numStr(v),dp);if(Math.floor(Math.log10(Math.abs(+r)))>e&&dp>0)r=round(numStr(v),dp-1);return r}
  const k=Math.pow(10,-dp);return round(numStr(v/k),0)+'0'.repeat(-dp)}
function sig(s){s=String(s).trim().replace(/^[-+]/,'').replace(/[eE].*$/,'');if(s.includes('.')){const d=s.replace('.','').replace(/^0+/,'');return d.length}return s.replace(/^0+/,'').replace(/0+$/,'').length||1}
/* percent by mass of each element: {El:{n, mass, part (exact u of that element), pct (number), str (two decimals)}}, plus sum */
function percent(f,dp=2){const mm=molarMass(f),out={},q=Math.pow(10,dp);let sum=0;
  mm.parts.forEach(p=>{const num=p.u*100*q,den=mm.u;const r=Math.floor((2*num+den)/(2*den));out[p.el]={n:p.n,mass:p.mass,part:p.sub,pct:p.u*100/mm.u,str:unitsStr(r*Math.pow(10,4-dp),dp)};sum+=r});
  return{M:mm,by:out,order:mm.parts.map(p=>p.el),sum:unitsStr(sum*Math.pow(10,4-dp),dp)}}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
/* empirical formula of a formula: subscripts divided by their greatest common factor, in the formula's own order. A hydrate's
   water is counted into the totals. Returns {f, k (the factor), counts} */
function empirical(f){const{counts,order}=parse(f);const g=order.reduce((a,el)=>gcd(a,counts[el]),0)||1;const c={};order.forEach(el=>c[el]=counts[el]/g);
  return{f:order.map(el=>el+(c[el]===1?'':c[el])).join(''),k:g,counts:c,order}}
/* whole-number multiple k = molar mass / empirical formula mass; exact is the unrounded ratio, ok when it is within 2% of k */
function multiple(M,emp){const em=molarMass(emp).g;const exact=M/em,k=Math.max(1,Math.round(exact));return{k,exact,emp:em,ok:Math.abs(exact-k)/k<.02}}
/* percent composition -> mole ratio: grams in a 100 g sample, moles (with each element's table mass), division by the
   smallest. A ratio within tol of a half, a third, two thirds, a quarter or three quarters is flagged with the multiplier
   that makes it whole; such a ratio is never rounded. Returns {rows:[{el,g,mol,ratio}], flags:[{el,ratio,frac,mult}], mult, whole:{El:n}, f} */
function ratioFromPercent(pc,tol=.06){const M=masses();const els=Object.keys(pc);
  const rows=els.map(el=>{if(!M[el]||M[el].u==null)throw new Error('U2.chem: no standard atomic weight for '+el);const g=+pc[el];return{el,g,mol:g/(M[el].u/SCALE)}});
  const mn=Math.min(...rows.map(r=>r.mol));rows.forEach(r=>r.ratio=r.mol/mn);
  const FR=[[.5,2],[1/3,3],[2/3,3],[.25,4],[.75,4]];const flags=[];
  rows.forEach(r=>{const fp=r.ratio-Math.floor(r.ratio);if(Math.min(fp,1-fp)<=tol)return;for(const[fr,m]of FR){if(Math.abs(fp-fr)<=tol){flags.push({el:r.el,ratio:r.ratio,frac:fr,mult:m});break}}});
  /* least common multiple of the flagged multipliers */
  const mult=flags.reduce((a,x)=>a*x.mult/gcd(a,x.mult),1);
  const whole={};rows.forEach(r=>whole[r.el]=Math.round(r.ratio*mult));
  return{rows,flags,mult,whole,f:els.map(el=>el+(whole[el]===1?'':whole[el])).join('')}}
/* formula -> HTML with subscripts; a hydrate dot becomes a middle dot; charges after ^ become superscripts (NH4^+) */
function fmtFormula(f){return String(f).replace(/\^([0-9]*[+\-−])/g,(m,c)=>'<sup>'+c.replace('-','−')+'</sup>').replace(/[*•]|\.(?=\d*[A-Z(])/g,'·')
  .replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>')}
/* scientific notation. sig significant figures; the coefficient is rounded half away from zero. NBSP around the times sign,
   U+2212 for a negative exponent. sciParts gives {c (coefficient string), e (exponent)} */
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹',NB=' ';
function sciParts(v,sg=4){if(v===0)return{c:'0',e:0};let e=Math.floor(Math.log10(Math.abs(v)));let c=roundSig(v/Math.pow(10,e),sg);
  if(Math.abs(+c)>=10){e++;c=roundSig(v/Math.pow(10,e),sg)}return{c,e}}
const supNum=e=>(e<0?'⁻':'')+String(Math.abs(e)).split('').map(d=>SUPS[+d]).join('');
function sciText(v,sg=4){const{c,e}=sciParts(v,sg);return c+NB+'×'+NB+'10'+supNum(e)}
function sciHTML(v,sg=4){const{c,e}=sciParts(v,sg);return c+'&nbsp;×&nbsp;10<sup>'+(e<0?'−':'')+Math.abs(e)+'</sup>'}
/* read a number a student typed: 6.02e23, 6.02E23, 6.02 x 10^23, 6.02*10^23, 6.02 × 10²³, 6.02 × 10^-24, −3.5; commas in
   thousands are allowed (2,300). Returns NaN when it cannot be read. */
function parseNum(s){if(s==null)return NaN;let t=String(s).trim().replace(/[−–]/g,'-').replace(/ /g,' ');if(!t)return NaN;
  t=t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,m=>'^'+m.split('').map(c=>c==='⁻'?'-':c==='⁺'?'':SUPS.indexOf(c)).join(''));
  t=t.replace(/(\d),(?=\d{3}(\D|$))/g,'$1');
  let m=/^([-+]?\d*\.?\d+)\s*(?:[x×X*·]\s*10\s*\^?\s*\(?\s*([-+]?\d+)\s*\)?)$/.exec(t);if(m)return+(m[1]+'e'+m[2]);
  m=/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.exec(t);if(m)return+t;return NaN}
U2.chem={NA,NA_CALC,parse,molarMass,mmText,round,roundSig,sig,percent,empirical,multiple,ratioFromPercent,gcd,fmtFormula,sciParts,sciText,sciHTML,parseNum,numStr,_reset(){MASS=null}};
})();
