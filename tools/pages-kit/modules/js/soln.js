/* ===== Solution arithmetic shared by every unit: U2.soln =====
   Builds on U2.chem (molar masses, rounding, number reading) and, for equations, on U2.rxn; both are read when a function is
   called, never while this file loads, so load order cannot break it. Unit 8 (C.11) uses all of it; Unit 9 (C.12) reuses the
   ion table, molarity and dilution.
   What it holds: a table of common ions; ionic formulas built from ions and split back into them; names; the solubility
   rules of OpenStax Chemistry 2e, Table 4.1, row for row; double-replacement products, precipitates, net ionic equations and
   spectator ions; molarity, moles, the mass needed (a hydrate included), the molarity of each ion; dilution, one step or a
   serial dilution; mg/L and mol/L; the concentration factor of a membrane plant and its overall recovery; the most salt two
   ions can form; reading a solubility table by straight lines between its points, the temperature at which a curve reaches a
   value, a point's place against a curve, the mass that crystallizes on cooling; the area of a cube cut into smaller cubes, or of any solid cut into cubes; the dissolving model of 8.4;
   and answer judging that names the common slips.
   Volumes are liters unless given as {v, u} with u 'L' or 'mL'. Molarity is moles of solute per liter of solution.
   Rounding is half away from zero, through U2.chem.round and roundSig, never toFixed.
   Publishes: ION, ion, ionText, compose, split, dissociate, dissociationText, nameOf, RULES, solubility, ruleText, swap,
   precipitation, liters, molarity, moles, massFor, fromMass, ionMolarities, particles, dilute, serial, waterAdded, mgLtoM,
   MtoMgL, cf, overall, maxSalt, at, tempAt, place, crystallize, cubeArea, pieceArea, dissolve, tol, judge, SLIP, slips, reading, missions,
   fmtM. ===== */
(function(){
const U2=window.U2=window.U2||{};
const NB=' ';
const C=()=>{if(!U2.chem)throw new Error('U2.soln: the chemistry arithmetic (U2.chem) is not loaded');return U2.chem};
const X=()=>{if(!U2.rxn)throw new Error('U2.soln: the equation arithmetic (U2.rxn) is not loaded');return U2.rxn};
const mm=f=>C().molarMass(f).g;

/* ---------- ions ----------
   f: the formula as U2.chem reads it; z: the charge; name: as OpenStax names it, with a Roman numeral where a metal forms more
   than one common ion; g1, g2: the cation is in group 1 or group 2, which the rules name as groups. Hg₂²⁺ is one ion of two
   atoms, so Hg2Cl2 is one Hg₂²⁺ and two Cl⁻. Stearate is listed for soap scum; Table 4.1 has no row for it. */
const ION=[
  {f:'Li',z:1,name:'lithium',g1:1},{f:'Na',z:1,name:'sodium',g1:1},{f:'K',z:1,name:'potassium',g1:1},
  {f:'Rb',z:1,name:'rubidium',g1:1},{f:'Cs',z:1,name:'cesium',g1:1},{f:'NH4',z:1,name:'ammonium'},{f:'Ag',z:1,name:'silver'},
  {f:'Mg',z:2,name:'magnesium',g2:1},{f:'Ca',z:2,name:'calcium',g2:1},{f:'Sr',z:2,name:'strontium',g2:1},
  {f:'Ba',z:2,name:'barium',g2:1},{f:'Cu',z:2,name:'copper(II)'},{f:'Fe',z:2,name:'iron(II)'},{f:'Fe',z:3,name:'iron(III)'},
  {f:'Zn',z:2,name:'zinc'},{f:'Pb',z:2,name:'lead(II)'},{f:'Hg2',z:2,name:'mercury(I)'},{f:'Al',z:3,name:'aluminum'},
  {f:'F',z:-1,name:'fluoride'},{f:'Cl',z:-1,name:'chloride'},{f:'Br',z:-1,name:'bromide'},{f:'I',z:-1,name:'iodide'},
  {f:'OH',z:-1,name:'hydroxide'},{f:'NO3',z:-1,name:'nitrate'},{f:'C2H3O2',z:-1,name:'acetate'},
  {f:'HCO3',z:-1,name:'hydrogen carbonate'},{f:'ClO3',z:-1,name:'chlorate'},{f:'SO4',z:-2,name:'sulfate'},
  {f:'CO3',z:-2,name:'carbonate'},{f:'CrO4',z:-2,name:'chromate'},{f:'PO4',z:-3,name:'phosphate'},{f:'S',z:-2,name:'sulfide'},
  {f:'C17H35CO2',z:-1,name:'stearate'}];
ION.forEach(i=>{i.key=i.f+(Math.abs(i.z)>1?Math.abs(i.z):'')+(i.z>0?'+':'-')});
/* 'Ca2+', 'Ca^2+', 'Ca²⁺', 'SO4^2-', 'SO₄²⁻', 'Cl-' -> the ion */
const SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
const plain=s=>String(s).trim().replace(/[₀-₉]/g,c=>SUBD.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>SUPD.indexOf(c)).replace(/⁺/g,'+')
  .replace(/[⁻−–]/g,'-').replace(/\^/g,'').replace(/\s+/g,'');
function ion(s){if(s&&s.key)return s;const k=plain(s);const hit=ION.find(i=>i.key===k);if(!hit)throw new Error('U2.soln: unknown ion '+s);return hit}
/* 'SO4', -2 -> 'SO₄²⁻'; HTML with o.html: 'SO<sub>4</sub><sup>2−</sup>' */
function ionText(i,o={}){i=ion(i);const n=Math.abs(i.z),sg=i.z>0?'+':'−';
  if(o.html)return i.f.replace(/(\d+)/g,'<sub>$1</sub>')+'<sup>'+(n>1?n:'')+sg+'</sup>';
  return i.f.replace(/\d/g,d=>SUBD[d])+(n>1?SUPD[n]:'')+(i.z>0?'⁺':'⁻')}
const poly=f=>/[A-Z].*[A-Z]|\d/.test(f);
const gcd=(a,b)=>b?gcd(b,a%b):a;
/* the neutral formula of a cation and an anion: Ca2+ and NO3- -> 'Ca(NO3)2' */
function compose(c,a){c=ion(c);a=ion(a);if(c.z<=0||a.z>=0)throw new Error('U2.soln: compose needs a cation and an anion');
  const g=gcd(c.z,-a.z),nc=-a.z/g,na=c.z/g;const part=(f,n)=>n===1?f:(poly(f)?'('+f+')'+n:f+n);
  return{f:part(c.f,nc)+part(a.f,na),cat:c,an:a,nc,na}}
let INDEX=null;
function index(){if(INDEX)return INDEX;INDEX={};ION.filter(i=>i.z>0).forEach(c=>ION.filter(i=>i.z<0).forEach(a=>{const x=compose(c,a);
  (INDEX[x.f]=INDEX[x.f]||[]).push(x)}));return INDEX}
/* 'CuSO4·5H2O' -> {f:'CuSO4', water:5}; Unicode subscripts and a hydrate dot (·, •, *, .) are read */
function bare(s){const t=plain(s).replace(/CH3COO/g,'C2H3O2');const m=/^(.*?)[·•*.](\d*)H2O$/.exec(t);return m?{f:m[1],water:m[2]?+m[2]:1}:{f:t,water:0}}
/* an ionic formula split into its ions. Where one formula fits two ions of a metal (FeCl2, FeCl3 do not clash; CuCl does not
   occur here), the first listed is taken; o.cation picks one. Throws for a formula that is not one cation and one anion. */
function split(s,o={}){const b=bare(s);const hits=index()[b.f];if(!hits)throw new Error('U2.soln: not an ionic formula of the ion table: '+s);
  const x=o.cation?hits.find(h=>h.cat.key===ion(o.cation).key)||hits[0]:hits[0];return Object.assign({},x,{water:b.water})}
/* ions released when the solid dissolves (water of hydration joins the solvent) */
function dissociate(s){const x=split(s);return{f:x.f,water:x.water,ions:[{ion:x.cat,n:x.nc},{ion:x.an,n:x.na}],total:x.nc+x.na}}
function dissociationText(s,o={}){const d=dissociate(s),fm=o.html?h=>C().fmtFormula(h):h=>h.replace(/\d/g,c=>SUBD[c]);
  const hyd=d.water?'·'+(d.water>1?d.water:'')+'H₂O':'';const left=fm(d.f)+(o.html?hyd.replace('H₂O','H<sub>2</sub>O'):hyd)+'(s)';
  const right=d.ions.map(p=>(p.n>1?p.n:'')+ionText(p.ion,{html:o.html})+'(aq)').join(NB+'+'+NB);return left+NB+'→'+NB+right}
const GREEK=['','mono','di','tri','tetra','penta','hexa','hepta','octa','nona','deca'];
function nameOf(s){const x=split(s);return x.cat.name+' '+x.an.name+(x.water?' '+GREEK[x.water]+'hydrate':'')}

/* ---------- the solubility rules: OpenStax Chemistry 2e, section 4.2, Table 4.1, row for row ----------
   The table has two groups, "Soluble Ionic Compounds" and "Insoluble Ionic Compounds", each row listing the ions it covers and
   the exceptions. 'g1' and 'g2' stand for "group 1 cations" and "group 2 metal cations". The table has no row for stearate,
   so solubility() reports no rule for it. */
const RULES=[
  {sol:true, ions:['NH4+','g1'],                       except:[],                                    says:'Compounds of NH₄⁺ and of the group 1 cations (Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺) dissolve, with no exceptions.'},
  {sol:true, ions:['Cl-','Br-','I-'],                  except:['Ag+','Hg22+','Pb2+'],                says:'Chlorides, bromides and iodides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺.'},
  {sol:true, ions:['F-'],                              except:['g2','Pb2+','Fe3+'],                  says:'Fluorides dissolve, except with the group 2 metal cations, Pb²⁺ and Fe³⁺.'},
  {sol:true, ions:['C2H3O2-','HCO3-','NO3-','ClO3-'],  except:[],                                    says:'Acetates, hydrogen carbonates, nitrates and chlorates dissolve, with no exceptions.'},
  {sol:true, ions:['SO42-'],                           except:['Ag+','Ba2+','Ca2+','Hg22+','Pb2+','Sr2+'], says:'Sulfates dissolve, except with Ag⁺, Ba²⁺, Ca²⁺, Hg₂²⁺, Pb²⁺ and Sr²⁺.'},
  {sol:false,ions:['CO32-','CrO42-','PO43-','S2-'],    except:['g1','NH4+'],                         says:'Carbonates, chromates, phosphates and sulfides do not dissolve, except with the group 1 cations and NH₄⁺.'},
  {sol:false,ions:['OH-'],                             except:['g1','Ba2+'],                         says:'Hydroxides do not dissolve, except with the group 1 cations and Ba²⁺.'}];
const inList=(i,list)=>list.some(k=>k==='g1'?!!i.g1:k==='g2'?!!i.g2:k===i.key);
/* {f, soluble:true|false|null, row:0..6|null, exception:bool, cat, an}. Row 0 decides first: a compound of NH₄⁺ or a group 1
   cation dissolves whatever its anion (row 5's and row 6's exceptions agree). Otherwise the anion's row decides. */
function solubility(s){const x=split(s);let row=inList(x.cat,RULES[0].ions)?0:RULES.findIndex(r=>inList(x.an,r.ions));
  if(row<0)return{f:x.f,soluble:null,row:null,exception:false,cat:x.cat,an:x.an};
  const r=RULES[row],ex=row>0&&inList(x.cat,r.except);return{f:x.f,soluble:ex?!r.sol:r.sol,row,exception:ex,cat:x.cat,an:x.an}}
function ruleText(s){const v=solubility(s);const f=v.f.replace(/\d/g,c=>SUBD[c]);if(v.row==null)return 'The table has no row for '+v.an.name+'.';
  return RULES[v.row].says+' '+f+(v.exception?' is one of the exceptions':' follows the rule')+', so it is '+(v.soluble?'soluble':'insoluble')+'.'}

/* ---------- double replacement ----------
   swap('AgNO3','NaCl') -> the two products, cations trading partners. precipitation(a, b) -> {reacts, products:[{f, soluble,
   state}], equation (balanced, with states), net (net ionic equation or null), spectators (ion keys), coefs}. Both reactants
   must be soluble ionic compounds; a product the table cannot judge is reported with soluble null and the reaction is not
   decided. */
function swap(a,b){const A=split(a),B=split(b);return[compose(A.cat,B.an),compose(B.cat,A.an)]}
function precipitation(a,b){const A=split(a),B=split(b);[a,b].forEach(r=>{if(solubility(r).soluble!==true)throw new Error('U2.soln: '+r+' is not a soluble reactant')});
  const P=swap(a,b).map(p=>{const v=solubility(p.f);return Object.assign({},p,{soluble:v.soluble,row:v.row,exception:v.exception,state:v.soluble===false?'s':'aq'})});
  if(P.some(p=>p.soluble==null))return{reacts:null,products:P,equation:null,net:null,spectators:null,coefs:null};
  const eqText=A.f+'(aq) + '+B.f+'(aq) → '+P[0].f+'('+P[0].state+') + '+P[1].f+'('+P[1].state+')';
  const bal=X().balance(eqText);const solids=P.filter(p=>p.soluble===false);
  const ionsIn=[A.cat,A.an,B.cat,B.an].map(i=>i.key);
  if(!solids.length)return{reacts:false,products:P,equation:bal.ok?bal.text:eqText,net:null,spectators:ionsIn,coefs:bal.ok?bal.coefs:null};
  const used=new Set();solids.forEach(p=>{used.add(p.cat.key);used.add(p.an.key)});
  const net=solids.map(p=>(p.nc>1?p.nc:'')+ionText(p.cat)+'(aq)'+NB+'+'+NB+(p.na>1?p.na:'')+ionText(p.an)+'(aq)'+NB+'→'+NB+p.f.replace(/\d/g,c=>SUBD[c])+'(s)');
  return{reacts:true,products:P,equation:bal.ok?bal.text:eqText,net:net.length===1?net[0]:net,spectators:ionsIn.filter(k=>!used.has(k)),coefs:bal.ok?bal.coefs:null}}

/* ---------- molarity ----------
   liters(v): a number is liters; {v, u:'mL'} is milliliters. molarity = moles of solute ÷ liters of solution. */
function liters(v){if(typeof v==='number')return v;if(v&&v.u==='mL')return v.v/1000;if(v&&v.u==='L')return v.v;throw new Error('U2.soln: a volume needs u "L" or "mL"')}
const molarity=(mol,V)=>mol/liters(V);
const moles=(M,V)=>M*liters(V);
/* the mass of solute that makes V of a solution of molarity M. For a hydrate, pass the hydrate's formula: the crystals weighed
   carry their water (0.100 M CuSO4 in 250.0 mL needs 6.242 g of CuSO4·5H2O, 3.990 g of CuSO4). */
const massFor=(M,V,f)=>M*liters(V)*mm(f);
const fromMass=(g,f,V)=>g/mm(f)/liters(V);
/* the molarity of each ion: 0.10 M CaCl2 -> Ca2+ 0.10 M, Cl- 0.20 M; particles() is the total, 0.30 M */
const ionMolarities=(f,M)=>dissociate(f).ions.map(p=>({ion:p.ion,n:p.n,M:M*p.n}));
const particles=(f,M)=>M*dissociate(f).total;

/* ---------- dilution: the moles of solute stay the same, M1V1 = M2V2 ----------
   dilute({M1, V1, M2, V2}) returns the one that is missing (null or undefined); V1 and V2 in the same unit. V2 is the final
   volume of the diluted solution, not the water added. serial(M0, [[Vtaken, Vfinal], ...]) -> the molarity after each step. */
function dilute(o){const miss=['M1','V1','M2','V2'].filter(k=>o[k]==null);if(miss.length!==1)throw new Error('U2.soln: dilute needs exactly one unknown');
  const{M1,V1,M2,V2}=o;switch(miss[0]){case'M1':return M2*V2/V1;case'V1':return M2*V2/M1;case'M2':return M1*V1/V2;default:return M1*V1/M2}}
function serial(M0,steps){let M=M0;return steps.map(([a,b])=>(M=M*a/b))}
/* about how much water to add: final minus taken. Volumes of dilute water solutions nearly add; the flask is filled to the
   mark, so the page never depends on this. */
const waterAdded=(V1,V2)=>V2-V1;

/* ---------- water-quality units ----------
   mg/L of an ion or a compound -> mol/L, with the formula's molar mass (charges are not part of a formula here: 'SO4', 'Ca',
   'F'). For dilute water 1 mg/L is about 1 ppm by mass, since a liter of it is about 1 kg. */
const mgLtoM=(mgL,f)=>mgL/1000/mm(f);
const MtoMgL=(M,f)=>M*mm(f)*1000;

/* ---------- a membrane plant ----------
   cf(r): if the membranes pass no salt, recovering a fraction r of the water as fresh water concentrates everything dissolved
   by 1 ÷ (1 − r). overall(r1, r2): a second stage that recovers r2 of the first stage's concentrate. */
const cf=r=>1/(1-r);
const overall=(r1,r2)=>r1+r2*(1-r1);
/* the most of a salt the ions can form, from their molarities: maxSalt('CaSO4', {Ca2+:0.0180, SO42-:0.0147}) -> {mol, g,
   limiting} per liter; the ion in short supply sets it. */
function maxSalt(f,M){const x=split(f);const mc=M[x.cat.key],ma=M[x.an.key];if(mc==null||ma==null)throw new Error('U2.soln: maxSalt needs both ions of '+f);
  const a=mc/x.nc,b=ma/x.na,mol=Math.min(a,b);return{mol,g:mol*mm(x.f),limiting:a<=b?x.cat.key:x.an.key}}

/* ---------- solubility tables and curves ----------
   A table is {T:[°C ascending], s:[g per 100 g of water]}. at(table, T) reads it by straight lines between neighboring points,
   as a student reads a printed curve; outside the table it returns NaN. tempAt(table, s) is the lowest temperature at which
   the curve reaches s, or NaN. place(table, T, g, band) says where a point lies: 'below' the curve (unsaturated), 'on' it
   within ±band, or 'above' it (more than the water can hold: crystals form, or the solution is supersaturated).
   crystallize(table, T1, T2, water) is the mass that comes out of a solution saturated at T1 when it cools to T2. */
function at(t,T){const n=t.T.length;if(T<t.T[0]||T>t.T[n-1])return NaN;for(let i=1;i<n;i++)if(T<=t.T[i]){const a=t.T[i-1],b=t.T[i];
  return t.s[i-1]+(t.s[i]-t.s[i-1])*(T-a)/(b-a)}return t.s[n-1]}
function tempAt(t,s){for(let i=1;i<t.T.length;i++){const a=t.s[i-1],b=t.s[i];if((s-a)*(s-b)<=0&&a!==b)return t.T[i-1]+(t.T[i]-t.T[i-1])*(s-a)/(b-a);if(a===s)return t.T[i-1]}return NaN}
function place(t,T,g,band=2){const s=at(t,T);if(!isFinite(s))return null;return g<s-band?'below':g>s+band?'above':'on'}
const crystallize=(t,T1,T2,water=100)=>Math.max(0,(at(t,T1)-at(t,T2))*water/100);
/* a cube of edge E cut into cubes of edge e (same unit): how many pieces, and the total area, 6E³/e */
const cubeArea=(E,e)=>({n:Math.round(Math.pow(E/e,3)),area:6*E*E*E/e,before:6*E*E});
/* any solid of volume V cut into cubes of edge e (same length unit): how many cubes, and their total area, 6V/e. A crushed
   tablet is drawn as such cubes; real grains are irregular, so a real powder's area differs. */
const pieceArea=(V,e)=>({n:Math.round(V/(e*e*e)),area:6*V/e});

/* ---------- how fast a solid dissolves: a stated model, not data (Lesson 8.4) ----------
   dissolve(g, cs, {T, stir, n}): g grams of solute added to 100 g of water whose solubility is cs (g per 100 g of water) at T.
   The solid is n equal pieces. Each moment, the mass dissolving per unit time is
       K × (area of the pieces) × (4 if stirred, else 1) × 2^((T − 20)/30) × (1 − c/cs)
   with the area of n equal cubes of total mass m taken as n^(1/3) × m^(2/3) (a relative area, not in cm²), and c the mass
   dissolved. So the rate grows with the exposed area, with stirring and with temperature (CK-12, 16.2), and falls to zero as
   the solution nears saturation. The factors 4 and 2 per 30 °C and K are chosen to show the pattern; they are not measured.
   Time is in model units. The trace ends at min(g, cs): all the solid dissolved ('ran out'), or the solution saturated with
   solid left ('saturated'). tEnd is when the trace comes within 1% of that final amount. */
const DIS={K:0.1,stir:4,dbl:30,near:0.01};
function dissolve(g,cs,o={}){const T=o.T==null?20:o.T,n=o.n||1,fin=Math.min(g,cs),why=g<=cs?'ran out':'saturated';
  const a=DIS.K*Math.cbrt(n)*(o.stir?DIS.stir:1)*Math.pow(2,(T-20)/DIS.dbl);
  const rate=c=>{const m=g-c;return m<=0?0:a*Math.pow(m,2/3)*Math.max(0,1-c/cs)};
  const guess=3*Math.cbrt(g)/a,dt=guess/4000;let c=0,t=0,tEnd=null;const raw=[[0,0]];
  for(let i=0;i<400000;i++){const k1=rate(c),k2=rate(Math.min(g,c+dt*k1/2)),k3=rate(Math.min(g,c+dt*k2/2)),k4=rate(Math.min(g,c+dt*k3));
    c=Math.min(g,c+dt*(k1+2*k2+2*k3+k4)/6);t+=dt;raw.push([t,c]);if(tEnd==null&&c>=fin*(1-DIS.near)){tEnd=t}
    if(tEnd!=null&&t>=tEnd*1.6)break}
  const step=Math.max(1,Math.floor(raw.length/300)),pts=raw.filter((p,i)=>i%step===0);
  return{g,cs,final:fin,left:Math.max(0,g-fin),why,tEnd,pts,at:tt=>{for(let i=1;i<raw.length;i++)if(raw[i][0]>=tt)return raw[i][1];return raw[raw.length-1][1]}}}
dissolve.P=DIS;

/* ---------- answer judging ----------
   The same rule as U2.gas: about ±0.5% of the answer, never less than half a unit in the last decimal place shown. judge(v,
   ans, {tol, wrong:[[value, kind], ...]}) -> {ok, kind}: within tolerance, or the first listed wrong path within the same
   relative tolerance of v (at least 0.5%), or a wrong value rounded to 2 or 3 significant figures, as a student would type
   it, unless that is also the answer so rounded; or 'none'. The window scales with each wrong value: with the answer's
   absolute tolerance, a wrong value near zero would also catch every other small wrong answer (8.2's 0.0458 caught 0.0218). A page lists each item's wrong paths (computed with these same functions), and a test checks that none of
   them falls inside the answer's tolerance. The kinds and their feedback are in SLIP. */
function tol(ans,dp=null,rel=.005){const t=Math.abs(ans)*rel;return dp==null?t:Math.max(t,.5*Math.pow(10,-dp))}
function judge(v,ans,o={}){const t=o.tol!=null?o.tol:tol(ans);if(!isFinite(v))return{ok:false,kind:'none'};if(Math.abs(v-ans)<=t)return{ok:true,kind:'ok'};
  const rt=ans?Math.max(t/Math.abs(ans),.005):.005,sg=(x,k)=>{if(!x)return 0;const p=Math.pow(10,k-1-Math.floor(Math.log10(Math.abs(x))));return Math.round(x*p)/p},
    eq=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1e-6,Math.abs(b));
  for(const[w,kind]of(o.wrong||[])){if(Math.abs(v-w)<=Math.abs(w)*rt)return{ok:false,kind};for(const k of[2,3])if(eq(v,sg(w,k))&&!eq(v,sg(ans,k)))return{ok:false,kind}}return{ok:false,kind:'none'}}
const SLIP={
  mL:'Your answer is off by a factor of 1,000. Molarity needs liters of solution: change milliliters to liters first.',
  grams:'Your answer uses the mass as if it were moles. Divide the mass by the molar mass first.',
  mg:'Your answer is off by a factor of 1,000. Change milligrams to grams before dividing by the molar mass.',
  hydrate:'Your answer leaves out the water in the crystals. The solid you weigh is the hydrate, so use the hydrate’s molar mass.',
  anhydrous:'Your answer uses the hydrate’s molar mass, but this solid has no water in its crystals.',
  mmion:'Your answer uses the molar mass of a different particle. Use the molar mass of the ion or compound the question names.',
  sub:'Your answer leaves out the subscript. Each formula unit releases more than one of this ion: multiply by its number in the formula.',
  total:'Your answer counts only some of the ions. Add the moles of every ion each formula unit releases.',
  added:'Your answer uses the water added as the final volume. V₂ is the volume of the whole diluted solution.',
  inverse:'Your answer moves the wrong way. Diluting lowers the molarity: the larger volume goes with the smaller molarity.',
  oneStep:'Your answer stops after one step. A serial dilution divides the molarity again at every step.',
  water:'Your answer uses the volume of water, not the volume of the solution. Molarity counts liters of solution.',
  recovery:'Your answer multiplies by the recovery itself. The concentration factor is 1 ÷ (1 − r): the salt that stays behind is squeezed into the water that is left.',
  excess:'Your answer uses the ion in larger supply. The most salt that can form is set by the ion that runs out first.',
  read:'Your answer reads the curve at a different temperature. Find the temperature on the horizontal axis first, then go up to the curve.',
  oneTemp:'Your answer is the solubility at one temperature. The mass that crystallizes is the difference between the two solubilities.',
  per100:'Your answer is for 100 g of water. Scale it to the mass of water in the problem.',
  scale:'Your answer uses the grams in the water given. A curve is per 100 g of water: scale the mass to 100 g of water first.',
  room:'Your answer is the most that can dissolve. Subtract the mass already dissolved to find how much more can dissolve.',
  scaleInv:'Your answer scales the wrong way. To go from the water given to 100 g of water, multiply by 100 g ÷ the grams of water given.',
  mix:'Your answer mixes an amount per 100 g of water with an amount in 50 g of water. Put both on the same mass of water first.',
  allAdded:'Your answer is all the solute added. Subtract the mass that dissolves, the solubility, to find what stays solid.',
  stays:'Your answer is what stays dissolved. The solid is the rest: subtract it from the mass added.',
  axis:'Your answer reads the wrong axis. Find the mass on the vertical axis, go across to the curve, then down to the temperature.',
  diff:'Your answer is one of the two values. The change is the difference between them.',
  pct:'Your answer is the change itself. A percent change divides the change by the starting value, then multiplies by 100.',
  base:'Your answer divides by the final value. A percent change divides the change by the starting value.',
  area:'Your answer is the area of one small cube. Multiply by the number of cubes.',
  before:'Your answer is the area before cutting. Cutting adds new faces: find the area of all the small cubes together.',
  count:'Your answer multiplies the area of the whole piece by the number of small cubes. Each cube is much smaller: multiply the area of one small cube by the number of cubes.',
  mm2:'Your answer is in cm². The question asks for mm²: 1 cm² = 100 mm².',
  lenArea:'Your answer converts with 10, the factor for lengths. For areas, 1 cm² = 10 mm × 10 mm = 100 mm².',
  pieces:'Your answer makes 100 pieces in all. The area grows with the number of pieces along each edge: 100 times the area needs edges 100 times shorter.',
  nSquared:'Your answer makes the area grow with n², the squares on one face. The total area grows with n, the pieces along each edge: 100 times the area needs 100 pieces along each edge.',
  unitLen:'Your answer is in centimeters. The question asks for millimeters: 1 cm = 10 mm.',
  times:'Your answer is the difference between the two times. How many times faster divides the longer time by the shorter one.',
  capped:'Your answer is all the sugar added, but the water cannot hold that much at this temperature. The trace stops at the solubility, with solid left.',
  notAll:'Your answer is the solubility, but less sugar than that was added. The trace stops when the sugar runs out.',
  ratio:'Your answer has a ratio upside down. Check which quantity goes on top.',
  coef:'Your answer leaves out the mole ratio. Use the coefficients of the balanced equation to go from moles of the reactant to moles of the precipitate.',
  coefInv:'Your answer uses the mole ratio upside down. Put the precipitate’s coefficient on top and the reactant’s below.',
  mmPpt:'Your answer stops at moles, or uses the reactant’s molar mass at the end. Multiply the moles of the precipitate by the precipitate’s molar mass.',
  ionMass:'Your answer is the mass of the ion itself. Change it to moles, then to grams of the solid it forms.',
  perL:'Your answer is for one liter. Multiply by the liters of the whole volume.',
  solute:'Your answer is the mass of one part only. The mass of a solution is the mass of the solute plus the mass of the solvent.',
  subtract:'Your answer subtracts where it should add. Nothing is lost when a solute dissolves: the masses add.',
  addVol:'Your answer adds the volumes. Masses add when liquids mix, but volumes do not simply add.',
  mlAsG:'Your answer treats milliliters as grams. Multiply each volume by its density to find its mass.',
  poly:'Your answer splits a polyatomic ion into its atoms. A polyatomic ion such as sulfate stays whole in water: count it as one ion.',
  allIons:'Your answer counts every ion. The question asks about one kind of ion only.',
  units:'Your answer is off by a factor of 1,000: a reading was not converted. 1 mS/cm = 1,000 µS/cm.',
  formula:'Your answer is the moles of the compound. Each formula unit gives several ions: multiply by the number of ions it gives.',
  convDir:'Your answer converts the wrong way. 1 mS/cm = 1,000 µS/cm, so the same reading is a larger number in µS/cm than in mS/cm.',
  molOnly:'Your answer stops at moles. Multiply the moles by the molar mass to get grams.',
  per100mL:'Your answer is for 100 mL. A percent (m/v) gives grams in each 100 mL of solution; a liter holds ten times as much.',
  toML:'Your answer is in liters. The question asks for milliliters: 1 L = 1,000 mL.',
  subInv:'Your answer uses the subscript the wrong way. Each formula unit gives several of this ion, so the compound’s molarity is the ion’s molarity divided by that number.',
  noVol:'Your answer is the moles of solute. Divide by the liters of solution to get the molarity.',
  flask:'Your answer uses a different volume. Use the volume of solution the flask was filled to.'};
/* data-slips="12.3:mL|45.1:hydrate" -> [[12.3,'mL'],[45.1,'hydrate']] */
const slips=s=>String(s||'').split('|').map(x=>x.split(':')).filter(a=>a.length===2&&isFinite(+a[0])).map(([v,k])=>[+v,k]);
/* reading: after a worked example's Check, an input.wein[data-slips] that matches a wrong path gets the slip's feedback in the
   example's message, in place of the general one. The kit's own check (value within data-tol) is unchanged. */
function reading(scope=document){scope.querySelectorAll('.we').forEach(we=>{const ins=[...we.querySelectorAll('input.wein[data-slips]')],chk=we.querySelector('.wechk');
  if(!ins.length||!chk||chk._soln)return;chk._soln=1;
  chk.addEventListener('click',()=>setTimeout(()=>{const m=we.querySelector('.wemsg');if(!m)return;if(m._base==null)m._base=m.textContent;let txt=null;
    for(const i of ins){const v=C().parseNum(i.value),a=+i.dataset.ans,j=judge(v,a,{tol:+i.dataset.tol,wrong:slips(i.dataset.slips)});if(!j.ok&&SLIP[j.kind]){txt=SLIP[j.kind];break}}
    m.textContent=txt||m._base},0))})}
/* missions: a num task whose prompt holds <span class="sslip" hidden data-ans="…" data-tol="…" data-slips="…"></span> gets the
   slip's feedback after a wrong answer that matches a wrong path, in place of the case's general hint. */
function missions(){const body=document.getElementById('mbody');if(!body||body._soln)return;body._soln=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._soln)return;const sp=t.querySelector('.sslip'),b=t.querySelector('.numrow button'),inp=t.querySelector('.numrow input');if(!sp||!b||!inp)return;t._soln=1;
    const W=slips(sp.dataset.slips),ans=+sp.dataset.ans,tl=+sp.dataset.tol;
    b.addEventListener('click',()=>setTimeout(()=>{const fb=t.querySelector('.fbx');const j=judge(C().parseNum(inp.value),ans,{tol:tl,wrong:W});if(fb&&!j.ok&&SLIP[j.kind])fb.textContent='Not yet. '+SLIP[j.kind]},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}

/* ---------- display ---------- */
const fmtM=(M,sig=3)=>C().roundSig(M,sig)+NB+'M';

U2.soln={ION,ion,ionText,compose,split,dissociate,dissociationText,nameOf,RULES,solubility,ruleText,swap,precipitation,liters,
  molarity,moles,massFor,fromMass,ionMolarities,particles,dilute,serial,waterAdded,mgLtoM,MtoMgL,cf,overall,maxSalt,at,tempAt,
  place,crystallize,cubeArea,pieceArea,dissolve,tol,judge,SLIP,slips,reading,missions,fmtM,_reset(){INDEX=null}};
})();
