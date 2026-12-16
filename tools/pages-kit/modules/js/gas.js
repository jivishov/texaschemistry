/* ===== Gas arithmetic shared by every unit: U2.gas =====
   Builds on U2.chem (shared/chemcalc.js) for rounding and number reading and on U2.rxn (shared/rxncalc.js) for equations
   and mole ratios. Both are read when a function is called, never while this file loads, so load order cannot break it.
   This file holds only what is gas specific: pressure units, the temperature scales a gas law needs, gauge and absolute
   pressure, the gas laws, molar volume, gas density and molar mass, gas stoichiometry, Dalton's law, a few kinetic-theory
   quantities, and answer judging that names the common slips. It is not a general unit converter: volumes are taken in
   L, mL, cm³ or m³ only. (Unit 1's shared/measure.js has its own K = °C + 273.15; the two can be merged later.)

   Quantities are plain objects {v, u}: a pressure {v:35, u:'psi', kind:'gauge'}, a temperature {v:70, u:'F'}, a volume
   {v:250, u:'mL'}, an amount {v:0.5, u:'mol'}. A bare number is a pressure in atm, a temperature in K, a volume in L or an
   amount in mol. A pressure is absolute unless it says kind:'gauge'.
   Labels follow tools/lang/STYLE.md section 13: "mm Hg" and "torr" as OpenStax 2e writes them (NIST SP 811 writes mmHg and
   Torr); K with no degree sign; °C and °F with it.
   Rounding is half away from zero on decimal strings, through U2.chem.round and roundSig, never toFixed.
   Publishes: P (pressure units), V (volume units), R, Rtext, NA, KB, convert, toPa, toK, fromK, kelvin, absolute, gauge,
   PATM, solve, ideal, LAWS, molarVolume, density, molarMassFrom, stoich, gasToMass, partials, total, fraction, overWater,
   vaporAt, vrms, vmean, numberDensity, spacing, meanFreePath, collisionRate, packing, diffusionDistance, diffusionTime,
   tol, judge, SLIP, reading, missions, fmtP, fmtR. ===== */
(function(){
const U2=window.U2=window.U2||{};
const NB='\u00a0';
const C=()=>{if(!U2.chem)throw new Error('U2.gas: shared/chemcalc.js is not loaded');return U2.chem};
const X=()=>{if(!U2.rxn)throw new Error('U2.gas: shared/rxncalc.js is not loaded');return U2.rxn};

/* ---------- constants ----------
   Since the 2019 revision of the SI the Avogadro constant and the Boltzmann constant are exact (BIPM, SI Brochure, 9th
   edition, 2019; CODATA 2022). Their product, the molar gas constant, is therefore exact too. CODATA prints it as
   8.314 462 618... J mol⁻¹ K⁻¹ with the remaining digits cut off, so it is computed here from the two constants, in whole
   numbers: 602 214 076 × 1 380 649 = 831 446 261 815 324, so R = 8.314 462 618 153 24 J/(mol·K) exactly. */
const NA=6.02214076e23,KB=1.380649e-23;
const R_SI=Number((602214076n*1380649n).toString().replace(/^(\d)/,'$1.'));   /* J/(mol·K) = Pa·m³/(mol·K) */

/* ---------- pressure units, in pascals ----------
   Pa    the SI unit, 1 N/m² (SI Brochure, 9th edition).
   kPa   1000 Pa.
   atm   the standard atmosphere, 101 325 Pa exactly (defined by the 10th CGPM, 1954; NIST SP 811, 2008, B.8).
   bar   100 000 Pa = 100 kPa exactly (NIST SP 811, B.8).
   torr  1/760 of a standard atmosphere, 101 325/760 Pa exactly = 133.322 368... Pa (NIST SP 811, B.8, footnote).
   mmHg  the conventional millimeter of mercury: the pressure of 1 mm of mercury of density 13.5951 g/cm³ under standard
         gravity 9.806 65 m/s², 133.322 387 415 Pa (NIST SP 811, B.8, gives 1.333 224 E+02 Pa). It differs from the torr by
         about 1.4 parts in ten million, so the two are equal to better than one part in a million.
   psi   pound-force per square inch: the exact pound (0.453 592 37 kg) times standard gravity (9.806 65 m/s², exact) over the
         square of the exact inch (0.0254 m), 6 894.757 293... Pa, 6 894.757 Pa to seven figures (NIST SP 811 gives
         6.894 757 E+03 Pa). */
const PSI=0.45359237*9.80665/(0.0254*0.0254);
const P={
  Pa:{pa:1,label:'Pa',name:'pascal'},
  kPa:{pa:1000,label:'kPa',name:'kilopascal'},
  atm:{pa:101325,label:'atm',name:'standard atmosphere'},
  bar:{pa:100000,label:'bar',name:'bar'},
  torr:{pa:101325/760,label:'torr',name:'torr'},
  mmHg:{pa:13595.1*0.001*9.80665,label:'mm\u00a0Hg',name:'millimeter of mercury'},
  psi:{pa:PSI,label:'psi',name:'pound per square inch'}};
/* the relations a page draws as conversion factors (a = b). Exact except mm Hg = torr, true to better than 1 part in 10⁶. */
const REL=[
  {a:[1,'atm'],b:[101.325,'kPa']},{a:[1,'kPa'],b:[1000,'Pa']},{a:[1,'bar'],b:[100,'kPa']},{a:[1,'atm'],b:[760,'torr']},
  {a:[1,'atm'],b:[760,'mmHg'],approx:true},{a:[1,'psi'],b:[6.894757,'kPa'],shown:7}];
const V={L:{l:1,label:'L'},mL:{l:1e-3,label:'mL'},cm3:{l:1e-3,label:'cm³'},m3:{l:1000,label:'m³'}};
const unitOf=u=>{const k=String(u).replace(/^mm[ \u00a0]?Hg$/,'mmHg').replace(/^Torr$/,'torr').replace(/^m³$/,'m3').replace(/^cm³$/,'cm3');
  if(!P[k])throw new Error('U2.gas: unknown pressure unit '+u);return k};
const q=(x,u)=>x!=null&&typeof x==='object'?x:{v:+x,u};
function toPa(p){p=q(p,'atm');return p.v*P[unitOf(p.u)].pa}
/* pressure conversion with its factor chain: the shortest path through REL, each step {from:[v,u], to:[v,u], approx}.
   The value is computed from the exact definitions, not from the rounded factors a page shows. */
function convert(v,from,to){from=unitOf(from);to=unitOf(to);const value=v*P[from].pa/P[to].pa;
  const edges=[];REL.forEach(r=>{edges.push({x:r.a[1],y:r.b[1],f:{from:r.a,to:r.b,approx:!!r.approx}},{x:r.b[1],y:r.a[1],f:{from:r.b,to:r.a,approx:!!r.approx}})});
  const prev={[from]:null},queue=[from];while(queue.length){const u=queue.shift();if(u===to)break;edges.filter(e=>e.x===u&&!(e.y in prev)).forEach(e=>{prev[e.y]=e;queue.push(e.y)})}
  const chain=[];let u=to;if(from!==to){if(!(to in prev))throw new Error('U2.gas: no conversion from '+from+' to '+to);while(u!==from){const e=prev[u];chain.unshift(e.f);u=e.x}}
  return{value,from,to,chain}}
const PATM={v:1,u:'atm'};
/* absolute = gauge + atmospheric. The atmospheric pressure is passed in; it is a stated 1 atm when none is given. */
function absolute(p,patm=PATM){p=q(p,'atm');if(p.kind!=='gauge')return Object.assign({},p,{kind:'abs'});const u=unitOf(p.u);
  return{v:p.v+toPa(patm)/P[u].pa,u:p.u,kind:'abs'}}
function gauge(p,patm=PATM){p=q(p,'atm');if(p.kind==='gauge')return p;return{v:p.v-toPa(patm)/P[unitOf(p.u)].pa,u:p.u,kind:'gauge'}}

/* ---------- temperature ----------
   K = °C + 273.15 (SI Brochure, 9th edition, 2.3.1); °C = (°F − 32) × 5/9 (NIST SP 811, B.8). */
const TU={K:'K',C:'°C',F:'°F'};
const tUnit=u=>{const k=String(u||'K').replace(/^°/,'');if(!TU[k])throw new Error('U2.gas: unknown temperature unit '+u);return k};
function toK(t){t=q(t,'K');const u=tUnit(t.u);return u==='K'?t.v:u==='C'?t.v+273.15:(t.v-32)*5/9+273.15}
function fromK(k,u){u=tUnit(u);return u==='K'?k:u==='C'?k-273.15:(k-273.15)*9/5+32}
/* a temperature for a gas law, in kelvins. At or below 0 K it is refused, and the message names the input and the scale it
   was given in, so a page can say "T₁ = −280 °C is below absolute zero". */
const neg=x=>String(x).replace(/^-/,'−');
function kelvin(t,name='T'){t=q(t,'K');const k=toK(t);if(!(k>0)){const u=tUnit(t.u),e=new Error(`U2.gas: ${name} = ${neg(t.v)}${NB}${TU[u]} is ${u==='K'?'':`${neg(C().round(k,2))}${NB}K, `}at or below absolute zero, so no gas law applies`);
    e.code='belowZero';e.input=name;e.unit=TU[u];throw e}return k}

/* ---------- the ideal gas constant in the caller's units ----------
   Every form is derived from R_SI: L·kPa/(mol·K) is the same number (1 kPa·L = 1 Pa·m³); L·atm, L·torr, L·mm Hg and
   L·bar divide by the size of the pressure unit in kPa. Printed as OpenStax 2e 9.2 prints them: 0.08206 L·atm/(mol·K),
   8.314 L·kPa/(mol·K) (and J/(mol·K)), 62.36 L·torr/(mol·K). */
const RU={'J':{p:'Pa',v:'m3',label:'J/(mol·K)'},'L·kPa':{p:'kPa',v:'L',label:'L·kPa/(mol·K)'},'L·atm':{p:'atm',v:'L',label:'L·atm/(mol·K)'},
  'L·torr':{p:'torr',v:'L',label:'L·torr/(mol·K)'},'L·mmHg':{p:'mmHg',v:'L',label:'L·mm\u00a0Hg/(mol·K)'},'L·bar':{p:'bar',v:'L',label:'L·bar/(mol·K)'}};
const rKey=u=>{const k=String(u).replace(/·?\/\(mol·K\)$/,'').replace(/L·mm[ \u00a0]Hg/,'L·mmHg').replace(/^Pa·m³$/,'J').replace(/^L·Torr$/,'L·torr');if(!RU[k])throw new Error('U2.gas: unknown units for R: '+u);return k};
/* R in units of pressure p and volume v: R_SI is Pa·m³/(mol·K) = 1000 Pa·L/(mol·K) */
function Rof(k){const r=RU[k];return R_SI*1000/(P[r.p].pa*V[r.v].l)}
const RV=k=>Rof(rKey(k));
const SHOWN={'L·atm':['0.08206',4],'L·kPa':['8.314',4],'J':['8.314',4],'L·torr':['62.36',4],'L·mmHg':['62.36',4],'L·bar':['0.08314',4]};
function Rtext(u='L·atm',sig){const k=rKey(u);return(sig?C().roundSig(RV(k),sig):SHOWN[k][0])+NB+RU[k].label}

/* ---------- reading quantities ---------- */
function volL(x,name='V'){x=q(x,'L');const k=String(x.u||'L').replace(/^m³$/,'m3').replace(/^cm³$/,'cm3');if(!V[k])throw new Error('U2.gas: unknown volume unit '+x.u+' for '+name);return x.v*V[k].l}
function molOf(x){x=q(x,'mol');if(x.u&&x.u!=='mol')throw new Error('U2.gas: amounts are in mol');return x.v}
function pAbs(x,name,patm){x=q(x,'atm');if(x.kind==='gauge')x=absolute(x,patm);if(!(x.v>0))throw new Error(`U2.gas: ${name} must be an absolute pressure above zero`);return x}

/* ---------- the gas laws as one solver ----------
   P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂), with the quantities a law holds constant left out (they cancel):
     boyle      n and T held: P₁V₁ = P₂V₂
     charles    n and P held: V₁/T₁ = V₂/T₂
     gaylussac  n and V held: P₁/T₁ = P₂/T₂  (OpenStax 2e 9.2 also calls it Amontons's law)
     avogadro   P and T held: V₁/n₁ = V₂/n₂
     combined   n held:       P₁V₁/T₁ = P₂V₂/T₂
   given: {P1,V1,T1,n1,P2,V2,T2,n2} as quantities; find: the one unknown ('V2', 'P1', ...). Pressures may be gauge (then
   converted with opts.patm, a stated 1 atm by default; the steps say so) and must be absolute in the law. Temperatures may be
   in °C or °F and are converted to kelvins; a temperature at or below 0 K is refused. The answer comes in opts.unit, or in the
   unit of the same quantity in the other state. Returns {value, unit, law, held, K:{T1,T2}, steps, direction}, where
   direction is 'up', 'down' or 'same' for the unknown against its partner, for a page's "Check" step. */
const LAWS={boyle:{held:['n','T'],name:'Boyle’s law'},charles:{held:['n','P'],name:'Charles’s law'},gaylussac:{held:['n','V'],name:'Gay-Lussac’s law'},
  avogadro:{held:['P','T'],name:'Avogadro’s law'},combined:{held:['n'],name:'the combined gas law'}};
const VARS=['P','V','n','T'];
const vKey=u=>String(u||'L').replace(/^m³$/,'m3').replace(/^cm³$/,'cm3');
function solve(law,given,find,opts={}){const L=LAWS[law];if(!L)throw new Error('U2.gas: unknown law '+law);
  const m=/^([PVnT])([12])$/.exec(find);if(!m)throw new Error('U2.gas: find names one quantity, such as V2');const fv=m[1],fs=m[2],os=fs==='1'?'2':'1';
  if(L.held.includes(fv))throw new Error(`U2.gas: ${L.name} holds ${fv} constant`);
  const use=VARS.filter(x=>!L.held.includes(x)),steps=[],val={};
  /* every quantity in base units: pressures in Pa (absolute), volumes in L, temperatures in K, amounts in mol */
  for(const x of use)for(const s of['1','2']){const k=x+s;if(k===find)continue;const g=given[k];if(g==null)throw new Error('U2.gas: '+L.name+' needs '+k);
    if(x==='P'){const a=pAbs(g,k,opts.patm);if(q(g,'atm').kind==='gauge')steps.push({k,note:'gauge to absolute',from:q(g,'atm'),to:a});val[k]=toPa(a)}
    else if(x==='T'){val[k]=kelvin(g,k);if(tUnit(q(g,'K').u)!=='K')steps.push({k,note:'to kelvins',from:q(g,'K'),to:{v:val[k],u:'K'}})}
    else if(x==='V')val[k]=volL(g,k);else val[k]=molOf(g)}
  /* P₁V₁/(n₁T₁) = P₂V₂/(n₂T₂): each state's product with the unknown left out */
  const top=x=>x==='P'||x==='V';
  const side=s=>use.reduce((a,x)=>{const k=x+s;return k===find?a:top(x)?a*val[k]:a/val[k]},1);
  const base=top(fv)?side(os)/side(fs):side(fs)/side(os),partner=val[fv+os];
  if(!(base>0))throw new Error('U2.gas: the result is at or below zero');
  const direction=Math.abs(base-partner)<=Math.abs(partner)*1e-12?'same':(base>partner)===(fs==='2')?'up':'down';
  /* the answer in opts.unit, or in the unit the same quantity has in the other state */
  const pg=given[fv+os]!=null?q(given[fv+os],fv==='P'?'atm':fv==='V'?'L':fv==='T'?'K':'mol'):{};let value=base,unit;
  if(fv==='P'){unit=unitOf(opts.unit||pg.u||'atm');value=base/P[unit].pa;if(opts.kind==='gauge')value=gauge({v:value,u:unit},opts.patm).v;unit=P[unit].label}
  else if(fv==='V'){const k=vKey(opts.unit||pg.u);value=base/V[k].l;unit=V[k].label}
  else if(fv==='T'){const k=tUnit(opts.unit||'K');value=fromK(base,k);unit=TU[k]}else unit='mol';
  return{value,unit,base,law,name:L.name,held:L.held,K:{T1:val.T1,T2:val.T2},steps,direction}}

/* the ideal gas law PV = nRT, solving for the one of P, V, n, T that is missing. opts.R names the units of R ('L·atm',
   'L·kPa', 'L·torr', 'J'); then every given quantity must already be in R's units, and the first one that is not is named
   (code 'units', with .input, .has and .needs), as a page's check that R matches the problem. Without opts.R the solver
   picks the R that matches the pressure and volume given. Temperatures may be in °C or °F (converted; refused at or below
   0 K); a gauge pressure is refused, since the law needs absolute pressure. Returns {value, unit, R, Rkey, K}. */
function ideal(given,find,opts={}){const has=k=>given[k]!=null;if(!['P','V','n','T'].includes(find)||has(find))throw new Error('U2.gas: find one of P, V, n, T that is not given');
  for(const k of['P','V','n','T'])if(k!==find&&!has(k))throw new Error('U2.gas: the ideal gas law needs '+k);
  const pg=has('P')?q(given.P,'atm'):null,vg=has('V')?q(given.V,'L'):null;
  if(pg&&pg.kind==='gauge'){const e=new Error('U2.gas: the ideal gas law needs absolute pressure, not gauge pressure');e.code='gauge';e.input='P';throw e}
  let rk;if(opts.R){rk=rKey(opts.R);const r=RU[rk],bad=(input,hasU,needs)=>{const e=new Error(`U2.gas: R = ${Rtext(rk)} needs ${input==='P'?'pressure':'volume'} in ${needs}, but ${input} is in ${hasU}`);e.code='units';e.input=input;e.has=hasU;e.needs=needs;throw e};
    if(pg&&unitOf(pg.u||'atm')!==r.p)bad('P',P[unitOf(pg.u||'atm')].label,P[r.p].label);
    if(vg){const vu=String(vg.u||'L').replace(/^m³$/,'m3');if(vu!==r.v)bad('V',(V[vu]||{label:vg.u}).label,V[r.v].label)}
    if(find==='P'&&opts.unit&&unitOf(opts.unit)!==r.p)bad('P',P[unitOf(opts.unit)].label,P[r.p].label)}
  else{const pk=pg?unitOf(pg.u||'atm'):unitOf(opts.unit||'atm');const vm=vg&&String(vg.u||'L').replace(/^m³$/,'m3')==='m3';
    rk=vm?(pk==='Pa'?'J':null):pk==='Pa'?'J':Object.keys(RU).find(k=>RU[k].p===pk&&RU[k].v==='L');
    if(!rk)rk='L·kPa'}
  const r=RU[rk],Rv=RV(rk);
  const Pv=pg?(opts.R?pg.v:toPa(pg)/P[r.p].pa):null,Vv=vg?(opts.R?vg.v:volL(vg)/V[r.v].l):null,nv=has('n')?molOf(given.n):null,Tv=has('T')?kelvin(given.T,'T'):null;
  let value,unit;
  if(find==='P'){value=nv*Rv*Tv/Vv;unit=r.p}else if(find==='V'){value=nv*Rv*Tv/Pv;unit=r.v}else if(find==='n'){value=Pv*Vv/(Rv*Tv);unit='mol'}else{value=Pv*Vv/(nv*Rv);unit='K'}
  return{value,unit:unit==='m3'?'m³':unit==='mmHg'?P.mmHg.label:unit,R:Rv,Rkey:rk,Rtext:Rtext(rk),K:Tv}}

/* ---------- molar volume, density, molar mass ----------
   molar volume V/n = RT/P in L/mol at a stated temperature and absolute pressure. It reproduces Unit 6's three values:
   22.41 L/mol at 0 °C and 101.325 kPa, 22.71 L/mol at 0 °C and 100 kPa, 24.47 (24.5) L/mol at 25 °C and 1 atm. */
function molarVolume(T,Pr){const k=kelvin(T),pa=toPa(pAbs(Pr,'P'));return R_SI*k/pa*1000}
/* density in g/L from PM = dRT; M in g/mol */
function density(M,T,Pr){return toPa(pAbs(Pr,'P'))*M/(R_SI*kelvin(T))/1000}
/* molar mass in g/mol from a measured density (g/L), or from a mass (g) and a volume: M = dRT/P = mRT/(PV) */
function molarMassFrom({d,m,V:Vol,T,P:Pr}){const k=kelvin(T),pa=toPa(pAbs(Pr,'P'));const dd=d!=null?d:m/volL(Vol);return dd*1000*R_SI*k/pa}

/* ---------- gas stoichiometry, handing moles to and from U2.rxn ----------
   stoich(eq, given, grams, gas, {T, P}): grams of `given` -> moles (U2.rxn's printed molar mass) -> moles of `gas`
   (U2.rxn.molesTo) -> liters at the stated conditions (U2.rxn.gasVolume with the molar volume RT/P).
   Returns {molGiven, molGas, Vm, L, mm, ratio}. gasToMass goes back: liters of a gas at stated conditions -> moles
   (n = PV/RT) -> moles of `wanted` -> grams. */
function stoich(eq,given,g,gas,cond){const x=X(),mm=x.mm(given),molGiven=g/mm,molGas=x.molesTo(eq,given,molGiven,gas),Vm=molarVolume(cond.T,cond.P);
  return{molGiven,molGas,Vm,L:x.gasVolume(molGas,Vm),mm,ratio:x.ratio(eq,given,gas)}}
function gasToMass(eq,gas,Vol,cond,wanted){const x=X(),molGas=volL(Vol)/molarVolume(cond.T,cond.P),molWanted=x.molesTo(eq,gas,molGas,wanted),mm=x.mm(wanted);
  return{molGas,molWanted,g:molWanted*mm,mm,ratio:x.ratio(eq,gas,wanted)}}

/* ---------- Dalton's law of partial pressures ----------
   For ideal gases, percent by volume equals mole percent, so a composition by volume is used as mole fractions (OpenStax 2e
   9.3). partials(Ptotal, {gas: fraction}) -> {gas: P_gas} in the unit of Ptotal; fractions given as percent are divided by
   100 when they sum to about 100. total(parts) adds partial pressures; fraction(P_A, P_total) is the mole fraction. */
function fracs(f){const s=Object.values(f).reduce((a,b)=>a+b,0);const k=s>1.5?100:1;const o={};for(const g in f)o[g]=f[g]/k;return o}
function partials(Pt,f){Pt=q(Pt,'atm');const o={},F=fracs(f);for(const g in F)o[g]={v:Pt.v*F[g],u:Pt.u};return o}
function total(parts){const L=Object.values(parts).map(p=>q(p,'atm'));const u=L[0].u;return{v:L.reduce((a,p)=>a+toPa(p)/P[unitOf(u)].pa,0),u}}
function fraction(PA,Pt){return toPa(q(PA,'atm'))/toPa(q(Pt,'atm'))}
/* the vapor pressure of water at t (°C) from a table the unit supplies, rows [t °C, P] in one pressure unit, sorted.
   A temperature between two rows is interpolated linearly, and the result says so (interp: true). */
function vaporAt(table,t){const tc=toK(q(t,'C'))-273.15;const rows=table.rows||table,u=table.unit||'kPa';
  for(const[r,p]of rows)if(Math.abs(r-tc)<1e-9)return{v:p,u,interp:false};
  for(let i=1;i<rows.length;i++)if(rows[i-1][0]<tc&&tc<rows[i][0]){const[a,pa]=rows[i-1],[b,pb]=rows[i];return{v:pa+(pb-pa)*(tc-a)/(b-a),u,interp:true}}
  throw new Error('U2.gas: '+tc+NB+'°C is outside the vapor-pressure table')}
/* a gas collected over water, with the water levels inside and outside the tube matched: P_gas = P_total − P_water(t).
   Ptotal is the barometric pressure; the result is in its unit. */
function overWater(Pt,t,table){Pt=q(Pt,'atm');const w=vaporAt(table,t),pw=toPa(w)/P[unitOf(Pt.u)].pa;return{gas:{v:Pt.v-pw,u:Pt.u},water:{v:pw,u:Pt.u},interp:w.interp}}

/* ---------- kinetic-theory quantities, SI unless stated ----------
   M in g/mol, T in K (or a quantity), P absolute, d a molecular diameter in m. */
const kgmol=M=>M/1000;
function vrms(T,M){return Math.sqrt(3*R_SI*kelvin(T)/kgmol(M))}
function vmean(T,M){return Math.sqrt(8*R_SI*kelvin(T)/(Math.PI*kgmol(M)))}
function numberDensity(T,Pr){return toPa(pAbs(Pr,'P'))/(KB*kelvin(T))}             /* particles per m³ */
function spacing(T,Pr){return Math.cbrt(1/numberDensity(T,Pr))}                     /* average distance between neighbours, m */
function meanFreePath(d,T,Pr){return 1/(Math.SQRT2*Math.PI*d*d*numberDensity(T,Pr))} /* hard spheres of diameter d */
function collisionRate(d,T,Pr,M){return vmean(T,M)/meanFreePath(d,T,Pr)}             /* collisions per second for one molecule */
function packing(d,T,Pr){return numberDensity(T,Pr)*Math.PI*d*d*d/6}                 /* fraction of the space the molecules fill */
/* diffusion in three dimensions: root-mean-square distance √(6Dt), and the time to cover a distance x, x²/(6D). SI units. */
function diffusionDistance(D,t){return Math.sqrt(6*D*t)}
function diffusionTime(D,x){return x*x/(6*D)}

/* ---------- display ---------- */
function fmtP(p,sig=3){p=q(p,'atm');return C().roundSig(p.v,sig)+NB+P[unitOf(p.u)].label+(p.kind==='gauge'?' (gauge)':'')}
const fmtR=Rtext;

/* ---------- answer judging ----------
   tol(ans, dp): about ±0.5% of the answer, and never less than half a unit in the last decimal place shown (dp).
   judge(v, ans, {tol, wrong:[[value, kind], ...]}) -> {ok, kind}: ok within tolerance; otherwise the kind of the first wrong
   path whose value lies within tolerance of v, or 'none'. The kinds and their feedback are in SLIP. A page lists each item's
   wrong-path values (computed with these same functions), and a test checks that each lies outside the tolerance. */
function tol(ans,dp=null,rel=.005){const t=Math.abs(ans)*rel;return dp==null?t:Math.max(t,.5*Math.pow(10,-dp))}
function judge(v,ans,o={}){const t=o.tol!=null?o.tol:tol(ans);if(!isFinite(v))return{ok:false,kind:'none'};if(Math.abs(v-ans)<=t)return{ok:true,kind:'ok'};
  for(const[w,kind]of(o.wrong||[]))if(Math.abs(v-w)<=Math.max(t,Math.abs(w)*.005))return{ok:false,kind};return{ok:false,kind:'none'}}
const SLIP={
  C:'Your answer is what a temperature in degrees Celsius gives. Gas laws need kelvins: add 273.15 to every Celsius temperature first.',
  F:'Your answer uses a Fahrenheit temperature directly. Convert to kelvins first.',
  gauge:'Your answer uses the gauge reading as if it were the whole pressure. A gauge reads the pressure above the atmosphere’s, so add atmospheric pressure to get absolute pressure.',
  abs:'Your answer is an absolute pressure, but the question asks what the gauge reads. Subtract atmospheric pressure.',
  inverse:'Your answer moves the wrong way. Check whether the two quantities rise together or one rises as the other falls, and set up the ratio to match.',
  R:'Your answer uses a value of R whose units do not match the problem. Choose the R with the same pressure and volume units as the data.',
  mL:'Your answer is off by a factor of 1,000. Check that every volume is in liters before using R in L·atm or L·kPa.',
  vm:'Your answer uses a molar volume for conditions that are not the ones in the problem. Work out RT/P for the stated temperature and pressure.',
  share:'Your answer splits the total pressure equally among the gases. Each gas’s share is its mole fraction, not an equal part.',
  mass:'Your answer uses percent by mass as if it were mole fraction. Convert masses to moles first.',
  water:'Your answer still includes the water vapor. Subtract the vapor pressure of water at the water’s temperature from the total.',
  wateradd:'Your answer adds the vapor pressure of water. The gas’s own pressure is the total minus the water’s share.',
  tratio:'Your answer has a temperature ratio upside down. A warmer gas at the same pressure fills more space, and a warmer gas in the same space pushes harder.',
  noatm:'Your answer leaves out the atmosphere above the water. The absolute pressure at depth is the water’s pressure plus atmospheric pressure.'};
/* data-slips="12.3:C|45.1:gauge" -> [[12.3,'C'],[45.1,'gauge']] */
const slips=s=>String(s||'').split('|').map(x=>x.split(':')).filter(a=>a.length===2&&isFinite(+a[0])).map(([v,k])=>[+v,k]);
/* reading: after a worked example's Check, an input.wein[data-slips] that matches a wrong path gets the slip's feedback in
   the example's message, in place of the general one. The kit's own check (value within data-tol) is unchanged. */
function reading(scope=document){scope.querySelectorAll('.we').forEach(we=>{const ins=[...we.querySelectorAll('input.wein[data-slips]')],chk=we.querySelector('.wechk');
  if(!ins.length||!chk||chk._gas)return;chk._gas=1;
  chk.addEventListener('click',()=>setTimeout(()=>{const m=we.querySelector('.wemsg');if(!m)return;if(m._base==null)m._base=m.textContent;let txt=null;
    for(const i of ins){const v=C().parseNum(i.value),a=+i.dataset.ans,j=judge(v,a,{tol:+i.dataset.tol,wrong:slips(i.dataset.slips)});if(!j.ok&&SLIP[j.kind]){txt=SLIP[j.kind];break}}
    m.textContent=txt||m._base},0))})}
/* missions: a num task whose prompt holds <span class="gslip" hidden data-slips="…"></span> gets the slip's feedback after a
   wrong answer that matches a wrong path, in place of the case's general hint. */
function missions(){const body=document.getElementById('mbody');if(!body||body._gas)return;body._gas=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._gas)return;const sp=t.querySelector('.gslip'),b=t.querySelector('.numrow button'),inp=t.querySelector('.numrow input');if(!sp||!b||!inp)return;t._gas=1;
    const W=slips(sp.dataset.slips),ans=+sp.dataset.ans,tl=+sp.dataset.tol;
    b.addEventListener('click',()=>setTimeout(()=>{const fb=t.querySelector('.fbx');const j=judge(C().parseNum(inp.value),ans,{tol:tl,wrong:W});if(fb&&!j.ok&&SLIP[j.kind])fb.textContent='Not yet. '+SLIP[j.kind]},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}

U2.gas={P,V,REL,R:RV,R_SI,Rtext,RU,NA,KB,PSI,convert,toPa,toK,fromK,kelvin,absolute,gauge,PATM,solve,ideal,LAWS,molarVolume,density,molarMassFrom,
  stoich,gasToMass,partials,total,fraction,overWater,vaporAt,vrms,vmean,numberDensity,spacing,meanFreePath,collisionRate,packing,
  diffusionDistance,diffusionTime,tol,judge,SLIP,slips,reading,missions,fmtP,fmtR,TU};
})();
