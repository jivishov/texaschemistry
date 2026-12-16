/* ===== Thermochemistry arithmetic: U2.thermo. Unit 10 only (staged as a unit file; Phase 2 may promote it to a kit module).
   Sign convention: q > 0 when the named object or system gains energy; for a process in a calorimeter q(process) =
   −q(solution); ΔH < 0 exothermic, ΔH > 0 endothermic. Specific heats in J/(g·°C), heats in J unless a name says kJ, ΔH in kJ
   per mole of reaction as written, temperatures in °C (a change of 1 °C is a change of 1 K). Molar masses come from U2.chem.
   Publishes: q, dT, cFrom, mFrom, dTFrom, mix, metalC, qSolution, qProcess, solnDT, perMol, perGram, scaleDH, heatFromMass,
   massForHeat, fuelPerGram, curve, FtoC, CtoK, FtoK, tol, judge, SLIP, slips, reading, missions, fmt. ===== */
(function(){
const U2=window.U2=window.U2||{};
const C=()=>{if(!U2.chem)throw new Error('U2.thermo: the chemistry arithmetic (U2.chem) is not loaded');return U2.chem};
/* course molar masses, to two decimals as Units 5 and 6 print them: H2O 18.02, CH4 16.04, NaOH 40.00 */
const mm=f=>Math.round(C().molarMass(f).g*100)/100;

/* ---------- q = mcΔT ---------- */
const dT=(Tf,Ti)=>Tf-Ti;
const q=(m,c,d)=>m*c*d;
const cFrom=(qJ,m,d)=>qJ/(m*d);
const mFrom=(qJ,c,d)=>qJ/(c*d);
const dTFrom=(qJ,m,c)=>qJ/(m*c);

/* ---------- mixing with no heat lost: objects [{m, c, T}] -> the final temperature ---------- */
function mix(objs){let a=0,b=0;for(const o of objs){a+=o.m*o.c*o.T;b+=o.m*o.c}return a/b}
/* a hot metal dropped into water: its specific heat from the measured temperatures (no heat lost, the cup absorbs none) */
function metalC({mMetal,Tmetal,mWater,Twater,Tf,cWater=4.184}){return mWater*cWater*(Tf-Twater)/(mMetal*(Tmetal-Tf))}

/* ---------- a process in a coffee-cup calorimeter ----------
   the solution's heat, q = m c ΔT (mass of the whole solution: water plus solute); the process's heat is the negative */
const qSolution=(mSoln,Ti,Tf,c=4.184)=>mSoln*c*(Tf-Ti);
const qProcess=(mSoln,Ti,Tf,c=4.184)=>-qSolution(mSoln,Ti,Tf,c);
/* the temperature change when n mol of a solute with ΔsolH (kJ/mol) dissolves in water of mass mWater with solute mass
   mSolute: the solution absorbs −n·ΔH */
function solnDT(n,dHkJ,mWater,mSolute,c=4.184){return -n*dHkJ*1000/((mWater+mSolute)*c)}
/* kJ per mole and per gram from a heat in J */
const perMol=(qJ,n)=>qJ/1000/n;
const perGram=(qJ,g)=>qJ/g;

/* ---------- thermochemical equations ----------
   scaleDH(ΔH, factor, reverse): multiply an equation by factor, then reverse it if asked */
const scaleDH=(dH,f=1,rev=false)=>(rev?-1:1)*dH*f;
/* heat (kJ) when grams of a substance react, the substance having coefficient coef in an equation with ΔH (kJ) */
const heatFromMass=(g,f,coef,dH)=>g/mm(f)/coef*dH;
/* grams of a substance needed for a heat of qkJ (same sign as ΔH) */
const massForHeat=(qkJ,f,coef,dH)=>qkJ/dH*coef*mm(f);
/* a fuel's heat released per gram, kJ/g, from its ΔH of combustion per mole of fuel */
const fuelPerGram=(dH,f)=>-dH/mm(f);

/* ---------- heating curve of water ----------
   curve(m, T1, T2, W): the segments warming m grams of H2O from T1 to T2 (°C, at 1 atm), each {kind, q (J), T0, T1};
   W: {ice, water, steam (J/(g·°C)), fus, vap (kJ/mol), M (g/mol)} */
function curve(m,T1,T2,W){const seg=[],nm=m/W.M;let T=T1;
  const warm=(c,to,kind)=>{if(T<to){seg.push({kind,q:m*c*(to-T),T0:T,T1:to});T=to}};
  if(T<0){warm(W.ice,Math.min(0,T2),'ice');if(T2>0)seg.push({kind:'melt',q:nm*W.fus*1000,T0:0,T1:0})}
  if(T2>0){warm(W.water,Math.min(100,T2),'water');if(T2>100)seg.push({kind:'boil',q:nm*W.vap*1000,T0:100,T1:100})}
  if(T2>100)warm(W.steam,T2,'steam');
  return{seg,total:seg.reduce((s,x)=>s+x.q,0)}}

/* ---------- temperature scales (Unit 7) ---------- */
const FtoC=F=>(F-32)*5/9;
const CtoK=c=>c+273.15;
const FtoK=F=>CtoK(FtoC(F));

/* ---------- answer judging ----------
   The rule of U2.soln and U2.gas: about ±0.5% of the answer, never less than half a unit in the last decimal place shown.
   judge(v, ans, {tol, wrong:[[value, kind], ...]}) -> {ok, kind}. A wrong path is matched within the same relative
   tolerance of its own value (at least 0.5%), so a wrong value near zero does not catch every small answer. */
function tol(ans,dp=null,rel=.005){const t=Math.abs(ans)*rel;return dp==null?t:Math.max(t,.5*Math.pow(10,-dp))}
function judge(v,ans,o={}){const t=o.tol!=null?o.tol:tol(ans);if(!isFinite(v))return{ok:false,kind:'none'};if(Math.abs(v-ans)<=t)return{ok:true,kind:'ok'};
  const rt=ans?Math.max(t/Math.abs(ans),.005):.005;for(const[w,kind]of(o.wrong||[]))if(Math.abs(v-w)<=Math.abs(w)*rt)return{ok:false,kind};return{ok:false,kind:'none'}}
const SLIP={
  dTfinal:'Your answer uses a temperature where the change in temperature belongs. ΔT = T(final) − T(initial).',
  dTorder:'Your answer has ΔT backwards. ΔT = T(final) − T(initial): it is negative when the temperature falls.',
  sign:'Your answer has the wrong sign. Heat is positive for what gains energy and negative for what loses it.',
  kJ:'Your answer is off by a factor of 1,000: joules and kilojoules are mixed. 1 kJ = 1,000 J.',
  cal:'Your answer multiplies by 4.184 where it should divide, or divides where it should multiply. 1 cal = 4.184 J, so the same energy is a larger number in joules than in calories.',
  Cal:'Your answer is off by a factor of 1,000. A food Calorie (capital C) is a kilocalorie: 1 Cal = 1,000 cal.',
  soluteMass:'Your answer leaves out the solute. The mass of the solution is the water plus the solute that dissolved in it.',
  wrongC:'Your answer uses the wrong specific heat. Use the specific heat of the substance whose temperature changed.',
  waterC:'Your answer uses water’s specific heat for the metal (or the metal’s for the water). Each part has its own c.',
  ratio:'Your answer has a ratio upside down. Check which quantity goes on top.',
  multiply:'Your answer multiplies where it should divide. Solve for the quantity asked before you put in numbers, and check that the units cancel.',
  halfway:'Your answer is the average of the two temperatures. The final temperature lies nearer the starting temperature of the part with the larger m × c.',
  kelvin:'Your answer adds 273 to a temperature change. A change of 1 °C is a change of 1 K, so ΔT has the same number in both.',
  partDT:'Your answer uses one part’s temperature change for the other. The metal and the water each have their own ΔT.',
  perWhole:'Your answer is the heat for the whole sample. Divide by the moles (or grams) to get the heat per mole (or per gram).',
  grams:'Your answer uses grams as if they were moles. Divide the mass by the molar mass first.',
  coef:'Your answer leaves out the coefficient. ΔH is for the moles in the equation as written: divide the moles of the substance by its coefficient.',
  notScaled:'Your answer keeps ΔH as written. ΔH scales with the equation: multiply it by the same factor as the coefficients.',
  reverseSign:'Your answer keeps the forward reaction’s sign. Reversing an equation changes the sign of ΔH.',
  perMolGram:'Your answer is per mole where per gram was asked, or the reverse. Divide or multiply by the molar mass.',
  state:'Your answer uses the ΔH for a different state of water. Liquid and gaseous water have different ΔH values.',
  oneStep:'Your answer counts only one part of the heating. Add the heat for every segment: warming and each change of phase.',
  phaseOnly:'Your answer leaves out the phase change. While ice melts or water boils, heat goes in with no change in temperature.',
  elec:'Your answer leaves out or subtracts the electrical energy. Energy is conserved: heat released outdoors = heat removed indoors + electrical energy.',
  share:'Your answer is the wrong part of the total. The parts must add up to all of the energy: subtract the known part from the total.',
  percent:'Your answer is a fraction, not a percent, or the reverse. Multiply a fraction by 100 to get a percent.',
  KtoC:'Your answer adds 273 where it should subtract, or the reverse. K = °C + 273.15, so °C = K − 273.15.',
  diff32:'Your answer subtracts 32. A temperature difference converts with the 5/9 alone: the 32 cancels between the two readings.',
  bothMoles:'Your answer divides by the moles of acid and base together. Per mole of water formed, use the moles that react: 0.0500 mol of acid gives 0.0500 mol of water.',
  fusVap:'Your answer uses the heat of fusion (melting) where the heat of vaporization (boiling) belongs, or the reverse. Melting and freezing use 6.01 kJ/mol; boiling and condensing use 40.67 kJ/mol.',
  onePart:'Your answer is only one of the parts. Heat released outdoors = heat removed indoors + electrical energy: add the two.',
  accepted:'Your answer divides by the measured value. Percent error divides the difference by the accepted (table) value.',
  molesOnly:'Your answer is in moles. Multiply by the molar mass to get grams.',
  moved:'Your answer counts heat that only moved within the room. Heat taken from the air and released back into the same air adds nothing: only the electrical energy is new.'};
/* data-slips="12.3:kJ|45.1:sign" -> [[12.3,'kJ'],[45.1,'sign']] */
const slips=s=>String(s||'').split('|').map(x=>x.split(':')).filter(a=>a.length===2&&isFinite(+a[0])).map(([v,k])=>[+v,k]);
/* reading: after a worked example's Check, an input.wein[data-slips] that matches a wrong path gets that slip's feedback
   in the example's message, in place of the general one. The kit's own check (value within data-tol) is unchanged. */
function reading(scope=document){scope.querySelectorAll('.we').forEach(we=>{const ins=[...we.querySelectorAll('input.wein[data-slips]')],chk=we.querySelector('.wechk');
  if(!ins.length||!chk||chk._thermo)return;chk._thermo=1;
  chk.addEventListener('click',()=>setTimeout(()=>{const m=we.querySelector('.wemsg');if(!m)return;if(m._base==null)m._base=m.textContent;let txt=null;
    for(const i of ins){const v=C().parseNum(i.value),a=+i.dataset.ans,j=judge(v,a,{tol:+i.dataset.tol,wrong:slips(i.dataset.slips)});if(!j.ok&&SLIP[j.kind]){txt=SLIP[j.kind];break}}
    m.textContent=txt||m._base},0))})}
/* missions: a num task whose prompt holds <span class="sslip" hidden data-ans data-tol data-slips></span> gets the slip's
   feedback after a wrong answer that matches a wrong path, in place of the case's general hint. */
function missions(){const body=document.getElementById('mbody');if(!body||body._thermo)return;body._thermo=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._thermo)return;const sp=t.querySelector('.sslip'),b=t.querySelector('.numrow button'),inp=t.querySelector('.numrow input');if(!sp||!b||!inp)return;t._thermo=1;
    const W=slips(sp.dataset.slips),ans=+sp.dataset.ans,tl=+sp.dataset.tol;
    b.addEventListener('click',()=>setTimeout(()=>{const fb=t.querySelector('.fbx');const j=judge(C().parseNum(inp.value),ans,{tol:tl,wrong:W});if(fb&&!j.ok&&SLIP[j.kind])fb.textContent='Not yet. '+SLIP[j.kind]},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}

/* ---------- display: a number to n significant figures, with a true minus sign and thousands separators ---------- */
function fmt(v,n=3){let s=C().roundSig(v,n);const neg=s[0]==='-';if(neg)s=s.slice(1);const[i,d]=s.split('.');
  const g=i.length>3?i.replace(/\B(?=(\d{3})+(?!\d))/g,','):i;return(neg?'−':'')+g+(d!=null?'.'+d:'')}

U2.thermo={q,dT,cFrom,mFrom,dTFrom,mix,metalC,qSolution,qProcess,solnDT,perMol,perGram,scaleDH,heatFromMass,massForHeat,
  fuelPerGram,curve,FtoC,CtoK,FtoK,tol,judge,SLIP,slips,reading,missions,fmt,mm};
})();
