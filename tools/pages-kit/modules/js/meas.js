/* ===== Kit measurement arithmetic: U2.meas =====
   Added for Unit 1 (October 2026): significant figures of measured values, arithmetic that carries the rounding rules,
   unit conversion with exact factors, the statistics of repeated readings, and an answer judge that names the slip.
   It builds on U2.chem (round, roundSig, sig, parseNum, numStr, sciText) and U2.sci.judge, and reads them only when called,
   so it may load in any order after them. Values are worked as exact decimals (BigInt), so a sum or product of measured
   values reaches U2.chem's rounding with its true digits and a lone 5 rounds half away from zero, as everywhere in the course.

   sigs(s, {exact})       significant figures of a value as written: "0.00450" 3, "20.04" 4, "1500" ambiguous (2 to 4),
                          "1500." 4, "1.50 × 10³" 3. Exact numbers (counts, defined factors) have n = Infinity.
   calc([a, [op, b], …])  left to right, op in + − × ÷ (or - * /). Terms are strings, or {s, exact:true}. Keeps every digit,
                          tracks precision (decimal places after + and −, significant figures after × and ÷) and rounds once
                          at the end. Returns {value, str, reported, sci, n, lsd, rule, limit, steps, early, alt}.
   add, sub, mul, div     one-operation shortcuts for calc.
   convert(s, from, to)   {value, reported, n, chain:[{num:{v,u}, den:{v,u}, pow, src}], factor, wrong:{inv, linear}}.
   mean, range, sd, pctError, kelvin   statistics and the one temperature relation the course states.
   judge(input, spec), judgeCount(input, s), SLIP   answer checks with feedback named for the slip.
   PREFIX, unitText, dec  the prefix table, unit display, and the exact-decimal helpers (for tests). ===== */
(function(){
const U2=window.U2=window.U2||{};
const C=()=>U2.chem;

/* ---------- exact decimals: {m: BigInt digits, k: places after the point} ---------- */
const TEN=k=>10n**BigInt(k);
const dec={
  from(s){let t=String(s).trim();const neg=t[0]==='-';if(neg||t[0]==='+')t=t.slice(1);const[a,b='']=t.split('.');const m=BigInt((a||'0')+b);return{m:neg?-m:m,k:b.length}},
  of(v){return dec.from(C().numStr(typeof v==='number'?v:C().parseNum(v)))},
  add(a,b){const k=Math.max(a.k,b.k);return{m:a.m*TEN(k-a.k)+b.m*TEN(k-b.k),k}},
  neg(a){return{m:-a.m,k:a.k}},
  mul(a,b){return{m:a.m*b.m,k:a.k+b.k}},
  /* truncated to 32 places beyond the operands: far below any digit a page rounds to */
  div(a,b,P=32){if(b.m===0n)throw new Error('U2.meas: division by zero');let m=a.m*TEN(P)/b.m,k=a.k-b.k+P;if(k<0){m*=TEN(-k);k=0}return{m,k}},
  str(d){const neg=d.m<0n;let s=(neg?-d.m:d.m).toString().padStart(d.k+1,'0');let a=s.slice(0,s.length-d.k),b=d.k?s.slice(s.length-d.k):'';
    b=b.replace(/0+$/,'');return(neg&&/[1-9]/.test(a+b)?'-':'')+a+(b?'.'+b:'')},
  num(d){return parseFloat(dec.str(d))}};

/* ---------- significant figures of a value as written ---------- */
const expOf=v=>v===0?0:Math.floor(Math.log10(Math.abs(v)));
function sigs(s,o={}){const raw=String(s).trim(),value=C().parseNum(raw);if(!isFinite(value))throw new Error('U2.meas: cannot read '+raw);
  const mm=/^[-+−]?([0-9][0-9,]*\.?[0-9]*|\.[0-9]+)/.exec(raw.replace(/(\d),(?=\d{3}(\D|$))/g,'$1'));const mant=mm?mm[1]:'0';
  const sci=/[eE×xX*·^⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(raw.slice(mm?mm[0].length:0));
  const E=sci&&value!==0?Math.round(Math.log10(Math.abs(value)/parseFloat(mant))):0,places=(mant.split('.')[1]||'').length;
  const out={s:raw,value,mant,sci,exact:!!o.exact,lsd:E-places,dp:places-E,ambiguous:false};
  if(o.exact){out.n=out.min=out.max=Infinity;out.lsd=-Infinity;out.dp=Infinity;return out}
  if(!/[1-9]/.test(mant)){out.n=out.min=out.max=Math.max(1,places);out.zero=true;return out}
  const n=C().sig(mant);out.n=out.min=n;
  /* a whole number that ends in zeros: U2.chem.sig counts only up to the last nonzero digit; the zeros may also be measured */
  if(!mant.includes('.')){const all=mant.replace(/^0+/,'').length;out.max=all;out.ambiguous=all>n}else out.max=n;
  return out}

/* ---------- rounding to a precision ---------- */
/* to n significant figures (U2.chem.roundSig), or to the place 10^lsd; a zero result keeps its decimal places */
function rep(v,n,lsd){if(!isFinite(n))return null;if(v===0)return lsd<0?C().round(0,-lsd):'0';if(n<1)return'0';return C().roundSig(v,n)}
/* rounded to a decimal place (the rule for sums): 999.98 to one place is "1000.0", where rounding to a count of figures would
   lose the place the carry moved into */
function repDp(v,lsd){if(!isFinite(lsd))return null;if(lsd<0)return C().round(v,-lsd);const n=sfAt(v,lsd);return n<1?'0':C().roundSig(v,n)}
const sfAt=(v,lsd)=>expOf(v)-lsd+1,lsdOf=(v,n)=>expOf(v)-n+1;
/* a whole-number result whose final zeros are not all significant is also given in scientific notation */
function sciIf(str,v,n){return isFinite(n)&&v!==0&&str&&!str.includes('.')&&/0$/.test(str)?C().sciText(v,n):null}
const sig4=v=>C().roundSig(v,4);

/* ---------- arithmetic that carries the rules ---------- */
const OPS={'+':'+','-':'-','−':'-','×':'*','*':'*','÷':'/','/':'/'};
const term=t=>t&&typeof t==='object'?Object.assign(sigs(t.s,{exact:!!t.exact}),{label:t.label}):sigs(t);
function calc(steps){const t0=term(steps[0]);let d=dec.of(t0.s),n=t0.n,lsd=t0.lsd,rule=t0.exact?'exact':'given',limit=0;
  let e=d;const log=[{op:'',term:t0,value:dec.num(d),shown:sig4(dec.num(d))}];
  const ops=new Set();
  steps.slice(1).forEach(([op0,raw],i)=>{const op=OPS[op0];if(!op)throw new Error('U2.meas: unknown operation '+op0);const t=term(raw),td=dec.of(t.s);ops.add(op);
    const before=dec.num(d);
    if(op==='+'||op==='-'){const cur=isFinite(n)?lsdOf(before,n):lsd;
      if(t.lsd>cur)limit=i+1;lsd=Math.max(cur,t.lsd);
      d=op==='+'?dec.add(d,td):dec.add(d,dec.neg(td));e=op==='+'?dec.add(e,td):dec.add(e,dec.neg(td));
      const v=dec.num(d);n=isFinite(lsd)?sfAt(v,lsd):Infinity;rule=isFinite(lsd)?'dp':'exact'}
    else{if(t.n<n)limit=i+1;n=Math.min(n,t.n);
      d=op==='*'?dec.mul(d,td):dec.div(d,td);e=op==='*'?dec.mul(e,td):dec.div(e,td);
      const v=dec.num(d);lsd=isFinite(n)?lsdOf(v,n):-Infinity;rule=isFinite(n)?'sf':'exact'}
    /* the shadow that rounds after every step: the "rounded too early" path */
    const ev=dec.num(e),dp=op==='+'||op==='-',en=dp?(isFinite(lsd)?sfAt(ev,lsd):Infinity):n,er=dp?repDp(ev,lsd):rep(ev,en,isFinite(en)?lsdOf(ev,en):lsd);if(er!==null)e=dec.from(er);
    log.push({op:op0,term:t,value:dec.num(d),shown:sig4(dec.num(d))})});
  const value=dec.num(d),str=dec.str(d),reported=(rule==='dp'?repDp(value,lsd):rep(value,n,lsd))??str;
  if(rule==='dp'&&lsd<0&&value!==0)n=sfAt(C().parseNum(reported),lsd);
  /* the other rule's answer, for a run of one kind of operation: a product rounded by decimal places, or a sum by figures */
  let alt=null,altKind=null;
  if(ops.size===1&&steps.length>1){const ts=[t0,...steps.slice(1).map(x=>term(x[1]))];
    if(ops.has('+')||ops.has('-')){const mn=Math.min(...ts.map(t=>t.n));if(isFinite(mn)){alt=rep(value,mn,lsdOf(value,mn));altKind='ruleSf'}}
    else{const ml=Math.max(...ts.map(t=>t.lsd));if(isFinite(ml)){alt=repDp(value,ml);altKind='ruleDp'}}
    if(alt===reported)alt=altKind=null}
  /* rounding every intermediate gives a different final answer only sometimes; early is null when it gives the same one */
  const early=steps.length>2?(rule==='dp'?repDp(dec.num(e),lsd):rep(dec.num(e),n,lsd))??dec.str(e):null;
  return{value,str,reported,sci:sciIf(reported,value,n),n,lsd,rule,limit,steps:log,early:early===reported?null:early,alt,altKind}}
const add=(...t)=>calc([t[0],...t.slice(1).map(x=>['+',x])]),sub=(a,...t)=>calc([a,...t.map(x=>['-',x])]);
const mul=(...t)=>calc([t[0],...t.slice(1).map(x=>['×',x])]),div=(a,b)=>calc([a,['÷',b]]);

/* ---------- units ----------
   Each link is an exact definition "1 big = k small". Sources: the prefixes, the liter (1 L = 1 dm³, so 1 mL = 1 cm³) and the
   minute, hour and day from the BIPM SI Brochure, 9th edition (2019), tables 7 and 8; the customary factors from NIST SP 811
   (2008), appendix B.8: 1 in = 2.54 cm, 1 lb = 0.453 592 37 kg, 1 US gal = 3.785 411 784 L (231 in³), 1 troy ounce =
   31.103 476 8 g, 1 lbf = 4.448 221 615 260 5 N; the foot, yard, mile, ounce, quart and fluid ounce from their definitions
   in NIST Handbook 44, appendix C. */
const PREFIX=[['tera','T',12],['giga','G',9],['mega','M',6],['kilo','k',3],['hecto','h',2],['deka','da',1],['deci','d',-1],
  ['centi','c',-2],['milli','m',-3],['micro','µ',-6],['nano','n',-9],['pico','p',-12]].map(([name,s,e])=>({name,s,e}));
const SI='BIPM SI Brochure, 9th ed. (2019)',NIST='NIST SP 811 (2008), appendix B.8',H44='NIST Handbook 44, appendix C';
const LINKS=[];const link=(big,k,small,src)=>LINKS.push({big,k:String(k),small,src});
const DIMS={m:'L',g:'M',L:'V',s:'T',N:'F'};
const UNIT={};/* symbol -> dimension */
for(const b of Object.keys(DIMS)){UNIT[b]=DIMS[b];for(const p of PREFIX){if(b==='g'&&p.s==='M')continue;UNIT[p.s+b]=DIMS[b];
  if(p.e>0)link(p.s+b,'1'+'0'.repeat(p.e),b,SI);else link(b,'1'+'0'.repeat(-p.e),p.s+b,SI)}}
Object.assign(UNIT,{min:'T',h:'T',d:'T',in:'L',ft:'L',yd:'L',mi:'L',lb:'M',oz:'M',ozt:'M',gal:'V',qt:'V',floz:'V',lbf:'F'});
link('min',60,'s',SI);link('h',60,'min',SI);link('d',24,'h',SI);
link('in','2.54','cm',NIST);link('ft',12,'in',H44);link('yd',3,'ft',H44);link('mi',5280,'ft',H44);
link('lb','0.45359237','kg',NIST);link('lb',16,'oz',H44);link('ozt','31.1034768','g',NIST);
link('gal','3.785411784','L',NIST);link('gal',4,'qt',H44);link('gal',128,'floz',H44);link('lbf','4.4482216152605','N',NIST);
/* volume to cubed length, exact: 1 L = 1 dm³, so 1 mL = 1 cm³ and 1 m³ = 1000 L (SI Brochure, table 8) */
const VLINK=[{big:['L',1],small:['dm',3],k:'1'},{big:['mL',1],small:['cm',3],k:'1'},{big:['m',3],small:['L',1],k:'1000'}];
const vt=([s,p])=>symText(s)+(p===3?'³':'');
const SUPN={'²':2,'³':3};
/* "g/cm³", "cm^3", "N·s", "lbf*s", "km/h" -> [[symbol, power], …]; µ may be typed as u or the Greek mu */
function parseUnit(u){const t=String(u).replace(/μ/g,'µ').replace(/\bu(?=[mgLsN]\b)/g,'µ').replace(/fl\s*oz/g,'floz').replace(/oz\s*t\b/g,'ozt').replace(/\s+/g,'');
  const [nu,de]=t.split('/');const side=(x,sg)=>x?x.split(/[·*.]/).filter(Boolean).map(p=>{const m=/^([A-Za-zµ]+)(?:\^?(-?\d)|([²³]))?$/.exec(p);
    if(!m||!UNIT[m[1]])throw new Error('U2.meas: unknown unit '+p);return[m[1],sg*(m[2]?+m[2]:m[3]?SUPN[m[3]]:1)]}):[];
  return side(nu,1).concat(side(de,-1))}
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
const symText=s=>s==='ozt'?'oz t':s==='floz'?'fl oz':s;
function unitText(u){const parts=typeof u==='string'?parseUnit(u):u;const one=([s,p])=>symText(s)+(Math.abs(p)>1?String(Math.abs(p)).split('').map(c=>SUPS[c]).join(''):'');
  const nu=parts.filter(x=>x[1]>0).map(one).join('·'),de=parts.filter(x=>x[1]<0).map(one).join('·');return(nu||'1')+(de?'/'+de:'')}
/* the length or volume graph a term [symbol, power] moves through: lengths may be squared or cubed, volumes link to cm³ and dm³ */
const dimOf=([s,p])=>DIMS[s]?(DIMS[s]==='L'&&p!==1?'L'+Math.abs(p):DIMS[s]==='V'?'L3':DIMS[s]):(UNIT[s]==='V'?'L3':UNIT[s]==='L'&&Math.abs(p)!==1?'L'+Math.abs(p):UNIT[s]);
function edges(node){/* node: "sym^pow" with pow > 0 */const[s,ps]=node.split('^'),p=+ps,out=[];
  for(const l of LINKS){if(l.big===s)out.push({to:l.small+'^'+p,k:l.k,big:true,l,pow:p});if(l.small===s)out.push({to:l.big+'^'+p,k:l.k,big:false,l,pow:p})}
  for(const v of VLINK){const l={big:vt(v.big),small:vt(v.small),k:v.k,src:SI,vol:true};
    if(v.big[0]===s&&v.big[1]===p)out.push({to:v.small.join('^'),big:true,l,pow:1});if(v.small[0]===s&&v.small[1]===p)out.push({to:v.big.join('^'),big:false,l,pow:1})}
  return out}
/* shortest chain of definitions from a term to a term (breadth first) */
function path(a,b){const A=a[0]+'^'+Math.abs(a[1]),B=b[0]+'^'+Math.abs(b[1]);if(A===B)return[];const prev=new Map([[A,null]]),q=[A];
  while(q.length){const x=q.shift();for(const e of edges(x)){if(prev.has(e.to))continue;prev.set(e.to,{from:x,e});if(e.to===B){const out=[];let y=B;while(prev.get(y)){out.unshift(prev.get(y));y=prev.get(y).from}return out}q.push(e.to)}}
  throw new Error('U2.meas: no conversion from '+symText(a[0])+' to '+symText(b[0]))}
/* one step as a written factor: the unit being cancelled on the bottom */
function factorOf({e}){const l=e.l,big={v:'1',u:l.vol?l.big:symText(l.big)},small={v:l.k,u:l.vol?l.small:symText(l.small)};
  return e.big?{num:small,den:big,pow:e.pow,src:l.src,k:l.k,up:true}:{num:big,den:small,pow:e.pow,src:l.src,k:l.k,up:false}}
function convert(s,from,to,o={}){const g=sigs(s,{exact:!!o.exact}),F=parseUnit(from),T=parseUnit(to);
  const key=x=>x.map(t=>dimOf(t)+(t[1]<0?'-':'+')).sort().join();if(key(F)!==key(T))throw new Error('U2.meas: '+from+' and '+to+' measure different things');
  const used=new Set(),chain=[];let num=dec.of(g.s),den=dec.from('1'),lnum=dec.of(g.s),lden=dec.from('1');
  for(const f of F){const j=T.findIndex((t,i)=>!used.has(i)&&dimOf(t)===dimOf(f)&&Math.sign(t[1])===Math.sign(f[1]));used.add(j);const t=T[j];
    /* a numerator term converts from -> to; a denominator term is walked from "to" to "from" and its steps reversed, so the
       unit in the denominator cancels against a factor's numerator */
    const steps=f[1]>0?path(f,t):path(t,f).reverse();
    for(const st of steps){const fc=factorOf(st);chain.push(fc);const kk=dec.from(fc.k);let kp=dec.from('1');for(let i=0;i<fc.pow;i++)kp=dec.mul(kp,kk);
      if(fc.up)num=dec.mul(num,kp);else den=dec.mul(den,kp);
      /* the linear-factor slip: a squared or cubed step converted with the plain factor */
      if(fc.up)lnum=dec.mul(lnum,kk);else lden=dec.mul(lden,kk)}}
  const vd=dec.div(num,den),value=dec.num(vd),n=g.n,reported=isFinite(n)?C().roundSig(value,n):dec.str(vd);
  const factor=value/g.value;
  const inv=g.value/factor,lin=dec.num(dec.div(lnum,lden));
  return{value,str:dec.str(vd),reported,sci:sciIf(reported,value,n),n,given:g,from:unitText(F),to:unitText(T),chain:chain.map(({num,den,pow,src})=>({num,den,pow,src})),factor,
    wrong:{inv,linear:Math.abs(lin-value)>Math.abs(value)*1e-9?lin:null}}}

/* ---------- repeated readings ---------- */
const exact=v=>({s:String(v),exact:true});
/* the mean is the sum divided by the count, which is exact. It is reported to the decimal place of the least precise reading,
   as lab reports do: an average of readings to 0.01 g is given to 0.01 g, never to an extra place the balance cannot show */
function mean(list){const s=add(...list),value=dec.num(dec.div(dec.from(s.str),dec.from(String(list.length)))),lsd=s.lsd,reported=isFinite(lsd)?repDp(value,lsd):rep(value,s.n,lsdOf(value,s.n));
  const n=isFinite(lsd)&&value!==0?Math.max(1,sfAt(C().parseNum(reported),lsd)):s.n;
  return{value,reported,n,lsd,sum:s}}
function range(list){const v=list.map(x=>C().parseNum(x));const hi=list[v.indexOf(Math.max(...v))],lo=list[v.indexOf(Math.min(...v))];return Object.assign(sub(hi,lo),{hi,lo})}
/* sample standard deviation (n − 1), reported to the decimal place of the readings, with at least one significant figure */
function sd(list){const v=list.map(x=>C().parseNum(x)),m=v.reduce((a,b)=>a+b,0)/v.length;const value=Math.sqrt(v.reduce((a,b)=>a+(b-m)*(b-m),0)/(v.length-1));
  const lsd=Math.max(...list.map(x=>sigs(x).lsd));let n=value?sfAt(value,lsd):1;if(n<1)n=1;return{value,reported:value?C().roundSig(value,n):'0',n}}
/* percent error = |measured − accepted| ÷ accepted × 100%, as CK-12 Introductory Chemistry 3.13 gives it; dir says which side */
function pctError(measured,accepted,o={}){const acc=o.exact?exact(accepted):accepted;
  const r=calc([measured,['-',acc],['÷',acc],['×',exact(100)]]);const value=Math.abs(r.value),reported=r.reported.replace(/^-/,'');
  const mv=C().parseNum(measured),av=C().parseNum(accepted);
  return Object.assign(r,{value,reported,signed:r.value,dir:mv>av?'high':mv<av?'low':'equal',wrong:{pctMeas:Math.abs(mv-av)/mv*100}})}
/* K = °C + 273.15, the exact relation; the reading's decimal places set the result's */
const kelvin=c=>add(c,exact('273.15'));

/* ---------- answer checks ---------- */
const SLIP={
  nan:'Enter a number first.',
  lead:'Zeros in front of the first nonzero digit only place the decimal point, so they are never significant.',
  trail:'A zero at the end of a decimal number was measured, so it is significant. Keep it when you write the value.',
  ambig:'Right, as far as anyone can tell: a whole number that ends in zeros is ambiguous. Scientific notation shows which zeros were measured.',
  more:'Your value is right, but it has more digits than the measurements support. Round to the correct number of significant figures.',
  fewer:'Your value is right, but it is rounded too far. Keep the number of significant figures the measurements support.',
  early:'Close, but you rounded before the last step. Keep the extra digits in every intermediate result, and round only the final answer.',
  ruleDp:'You kept the fewest decimal places, which is the rule for adding and subtracting. When you multiply or divide, keep the fewest significant figures.',
  ruleSf:'You kept the fewest significant figures, which is the rule for multiplying and dividing. When you add or subtract, keep the fewest decimal places.',
  inv:'The conversion factor is upside down. Write it so the unit you start with is on the bottom of the fraction and cancels.',
  pow10:'Your digits are right, but the answer is off by a power of ten. Check each prefix: kilo is 10³, centi 10⁻², milli 10⁻³ and micro 10⁻⁶.',
  linear:'A squared or cubed unit needs a squared or cubed factor. A cubic meter is (100 cm)³ = 1 000 000 cm³, not 100 cm³.',
  densInv:'You divided the volume by the mass. Density is mass divided by volume.',
  disp:'You used the final reading as the volume. The object’s volume is the final reading minus the starting reading.',
  pctMeas:'Divide the difference by the accepted value, not by the measured value.',
  none:'Not yet. Check the setup: which quantities, which operation, and which units cancel.'};
const tolOf=(ans,sp)=>Math.max(Math.abs(ans)*(sp.rel??.005),isFinite(sp.place)?.5*Math.pow(10,sp.place):0);
const clean=s=>String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'');
/* spec: {ans, rel (0.005), place (the 10^place of the answer's last shown digit), sig (a count the answer must have, only when
   the item asks), text (the correctly rounded answer), early, alt, altKind, paths:{kind:value}}; or {calc: a calc/convert result} */
function judge(input,spec){const sp=Object.assign({},spec);
  if(sp.calc){const r=sp.calc;sp.ans=sp.ans??r.value;sp.text=sp.text??r.reported;sp.early=sp.early??r.early;sp.alt=sp.alt??r.alt;sp.altKind=sp.altKind??r.altKind;
    if(sp.place==null&&isFinite(r.lsd))sp.place=r.lsd;if(sp.sig===true)sp.sig=r.n;sp.paths=Object.assign({},r.wrong||{},sp.paths||{})}
  const v=C().parseNum(input);if(!isFinite(v)||String(input).trim()==='')return{ok:false,kind:'nan'};
  const ans=+sp.ans,tol=tolOf(ans,sp),inp=clean(input);
  if(Math.abs(v-ans)<=tol){if(!sp.sig)return{ok:true,kind:'ok'};
    const g=sigs(input);if(g.n===sp.sig||(g.ambiguous&&g.min<=sp.sig&&sp.sig<=g.max))return{ok:true,kind:g.ambiguous&&g.n!==sp.sig?'ambig':'ok'};
    if(sp.alt&&inp===clean(sp.alt))return{ok:false,kind:sp.altKind||'rule',valueOk:true};
    if(sp.early&&inp===clean(sp.early))return{ok:false,kind:'early',valueOk:true};
    const tx=sp.text?clean(sp.text):'';if(g.n<sp.sig&&tx.includes('.')&&tx.startsWith(inp)&&/^\.?0+$/.test(tx.slice(inp.length)))return{ok:false,kind:'trail',valueOk:true};
    return{ok:false,kind:g.n>sp.sig?'more':'fewer',valueOk:true}}
  const named=Object.entries(sp.paths||{}).concat(sp.alt?[[sp.altKind||'rule',C().parseNum(sp.alt)]]:[],sp.early?[['early',C().parseNum(sp.early)]]:[]);
  for(const[k,pv]of named)if(pv!=null&&isFinite(pv)&&Math.abs(v-pv)<=tolOf(pv,{rel:sp.rel}))return{ok:false,kind:k};
  /* a power of ten: U2.sci.judge finds the right digits with the wrong exponent */
  const j=U2.sci?U2.sci.judge(v,ans,sp.rel??.005):{kind:'none'};if(j.kind==='x10'||j.kind==='exp')return{ok:false,kind:'pow10',off:j.off};
  return{ok:false,kind:'none'}}
/* "How many significant figures in s?" */
function judgeCount(input,s){const n=parseInt(String(input).trim(),10);if(!isFinite(n))return{ok:false,kind:'nan'};const g=sigs(s);
  if(n===g.n)return{ok:true,kind:g.ambiguous?'ambig':'ok'};if(g.ambiguous&&n>=g.min&&n<=g.max)return{ok:true,kind:'ambig'};
  const lead=(g.mant.replace('.','').match(/^0*/)||[''])[0].length,trail=g.mant.includes('.')?(g.mant.match(/0*$/)||[''])[0].length:0;
  if(lead&&n===g.n+lead)return{ok:false,kind:'lead'};if(trail&&n===g.n-trail)return{ok:false,kind:'trail'};
  return{ok:false,kind:n>g.n?'more':'fewer'}}

U2.meas={sigs,calc,add,sub,mul,div,convert,parseUnit,unitText,PREFIX,LINKS,mean,range,sd,pctError,kelvin,judge,judgeCount,SLIP,dec};
})();
