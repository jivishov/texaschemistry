/* ===== Nuclear arithmetic: nuclides, particles, nuclear equations, half-life, mass defect, and answer judging with named
   slips. Unit 11 only (a source-only kit module, like soln.js for Unit 8). Loaded after elements.js (U2.E3: symbols and
   names) and the unit's nuclides.js (U2.NUCDATA: IAEA modes, half-lives, binding energies).
   U2.nuc: el, nuclide, label, isoHTML, PART, partHTML, decay, sums, balanced, missing, eqHTML, chartMode, info, MODES,
   frac, left, nHalf, tFor, U_MEV, MEV_J, NA, C, mevOf, jPerMol, tol, judge, SLIP, slips, reading, missions, sup, num. ===== */
(function(){
const U2=window.U2=window.U2||{};
const NB=' ';
const ED=()=>(U2.E3&&U2.E3.DATA)||[];
const ND=()=>U2.NUCDATA||{CHART:[],BUILD:{},BEA:[]};

/* ---------- nuclides ---------- */
function el(z){if(z===0)return{s:'n',name:'neutron'};const d=ED()[z-1];return d?{s:d.s,name:d.name.toLowerCase()}:{s:'?',name:'element '+z}}
function nuclide(A,Z,m=''){const e=el(Z);return{A,Z,N:A-Z,s:e.s,name:e.name,m,label:`${e.name}-${A}${m}`}}
const label=(A,Z,m='')=>nuclide(A,Z,m).label;
/* stacked notation, the markup Unit 2 used: mass number over atomic number, left of the symbol */
const isoHTML=(A,Z,s)=>`<span class="isn" role="img" aria-label="${s}, mass number ${A}, atomic number ${Z}"><span class="isn-az"><span>${A}</span><span>${Z}</span></span><span class="isn-s">${s}</span></span>`;

/* ---------- particles (OpenStax Chemistry 2e, 21.2) ---------- */
const PART={
 alpha:{A:4,Z:2,s:'He',alt:'α',name:'alpha particle'},
 beta:{A:0,Z:-1,s:'e',alt:'β',name:'beta particle'},
 positron:{A:0,Z:1,s:'e',alt:'β⁺',name:'positron'},
 gamma:{A:0,Z:0,s:'γ',alt:'γ',name:'gamma ray'},
 neutron:{A:1,Z:0,s:'n',alt:'n',name:'neutron'},
 proton:{A:1,Z:1,s:'H',alt:'p',name:'proton'},
 electron:{A:0,Z:-1,s:'e',alt:'e⁻',name:'electron'}};
const zTxt=z=>z<0?'−'+(-z):String(z);
function partHTML(k){const p=PART[k];return isoHTML(p.A,zTxt(p.Z),p.s)}

/* ---------- decay: what the parent becomes ----------
   a alpha: A − 4, Z − 2; b beta minus: Z + 1; p positron: Z − 1; ec electron capture: Z − 1; g gamma: no change. */
const MODES={a:'alpha',b:'beta',p:'positron',ec:'electron capture',g:'gamma'};
function decay(A,Z,mode){
 if(mode==='a')return{A:A-4,Z:Z-2,out:['alpha']};
 if(mode==='b')return{A,Z:Z+1,out:['beta']};
 if(mode==='p')return{A,Z:Z-1,out:['positron']};
 if(mode==='ec')return{A,Z:Z-1,out:[],inn:['electron']};
 if(mode==='g')return{A,Z,out:['gamma']};
 throw new Error('U2.nuc.decay: unknown mode '+mode)}
/* sums over a side: items are {A,Z} or a particle key */
const toAZ=x=>typeof x==='string'?PART[x]:x;
function sums(side){return side.map(toAZ).reduce((s,x)=>({A:s.A+x.A*(x.n||1),Z:s.Z+x.Z*(x.n||1)}),{A:0,Z:0})}
function balanced(lhs,rhs){const a=sums(lhs),b=sums(rhs);return a.A===b.A&&a.Z===b.Z}
/* the one unknown nuclide that balances the equation, given everything else */
function missing(lhs,rhsKnown){const a=sums(lhs),b=sums(rhsKnown);return nuclide(a.A-b.A,a.Z-b.Z)}
function termHTML(x){x=toAZ(x);const n=x.n&&x.n>1?x.n:'';if(x.s==='γ')return n+'<span class="isn-s">γ</span>';return n+isoHTML(x.A,zTxt(x.Z),x.s||el(x.Z).s)}
function eqHTML(lhs,rhs){return lhs.map(termHTML).join(' + ')+NB+'→ '+rhs.map(termHTML).join(' + ')}

/* ---------- chart lookups (IAEA) ---------- */
function chartMode(Z,N){const r=ND().CHART[Z-1];if(!r)return null;const i=N-r[0];const c=r[1][i];return c&&c!=='.'?c:null}
function info(Z,N){return ND().BUILD[Z+'-'+N]||null}

/* ---------- half-life ---------- */
const frac=(t,T)=>Math.pow(.5,t/T);
const left=(m0,t,T)=>m0*frac(t,T);
const nHalf=(t,T)=>t/T;
const tFor=(f,T)=>T*Math.log2(1/f);

/* ---------- mass and energy (CODATA 2018) ---------- */
const U_MEV=931.49410242, MEV_J=1.602176634e-13, NA=6.02214076e23, C=299792458;
const mevOf=du=>du*U_MEV;
const jPerMol=mev=>mev*MEV_J*NA;

/* ---------- display ---------- */
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup=s=>String(s).replace(/\^(-?\d+)/g,(m,d)=>[...d].map(c=>SUP[c]).join(''));
const num=(v,dp=0)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:dp,maximumFractionDigits:dp});

/* ---------- judging (the same contract as U2.soln) ----------
   ±0.5% of the answer by default. A page lists each item's wrong paths, and a test checks that none of them falls inside
   the answer's tolerance. The kinds and their feedback are in SLIP. */
function tol(ans,dp=null,rel=.005){const t=Math.abs(ans)*rel;return dp==null?t:Math.max(t,.5*Math.pow(10,-dp))}
function judge(v,ans,o={}){const t=o.tol!=null?o.tol:tol(ans);if(!isFinite(v))return{ok:false,kind:'none'};if(Math.abs(v-ans)<=t)return{ok:true,kind:'ok'};
  const rt=ans?Math.max(t/Math.abs(ans),.005):.005;for(const[w,kind]of(o.wrong||[]))if(Math.abs(v-w)<=Math.max(Math.abs(w)*rt,w===0?t:0))return{ok:false,kind};return{ok:false,kind:'none'}}
const SLIP={
  AZ:'Your answer swaps the two numbers. The mass number (protons plus neutrons) goes on top; the atomic number (protons) goes below.',
  NfromA:'Your answer gives the mass number. Neutrons = mass number − atomic number.',
  protons:'Your answer counts the protons. The question asks for the neutrons: subtract the atomic number from the mass number.',
  sumNZ:'Your answer adds the mass number and the atomic number. Neutrons = mass number − atomic number.',
  alphaZ:'Your answer takes 4 from the atomic number. An alpha particle carries 2 protons: the atomic number drops by 2 and the mass number by 4.',
  alphaA:'Your answer takes only 2 from the mass number. An alpha particle has 4 nucleons, 2 protons and 2 neutrons.',
  alphaAdd:'Your answer adds the alpha particle’s numbers. The alpha particle leaves the nucleus, so subtract: 2 from the atomic number, 4 from the mass number.',
  otherIso:'Your answer is the count for the other isotope. Use the mass number of the isotope asked about.',
  unchanged:'Your answer is the parent’s own number. Something leaves the nucleus or changes inside it: find how this number moves.',
  alphaCount:'Your answer is the change in mass number. Each alpha decay removes 4 from the mass number, so divide by 4.',
  zOnly:'Your answer uses only the change in atomic number. First take 2 from Z for each alpha decay, then count the beta decays needed to reach the final Z.',
  countSwap:'Your answer counts the other kind of decay. Alpha decays change the mass number; beta decays change only the atomic number.',
  oneStep:'Your answer stops after one step. Apply every decay in the chain, one after another.',
  divN:'Your answer divides by the number of half-lives. Halve once for each half-life instead: three half-lives means ½ × ½ × ½.',
  denomN:'Your answer uses the bottom of the fraction as the number of half-lives. Write the fraction as a power of ½: 1/8 = (1/2)³ is three half-lives, 1/4 = (1/2)² is two.',
  perHalf:'Your answer divides the half-life by the number of half-lives. Multiply instead: time = number of half-lives × half-life.',
  halfOnly:'Your answer is the time to fall to half. A quarter left takes two half-lives.',
  readAxis:'Your answer is read from the amount axis. A half-life is a time: find where the curve reaches half the start, then read the time below it.',
  chainAdd:'Your answer adds the same number each generation. Each fission leads to several more, so multiply by that number each generation.',
  powSwap:'Your answer swaps the base and the power. Multiply by the number of new fissions once for each generation.',
  notAlpha:'Your answer treats this step as an alpha decay. In beta decay the mass number stays the same and Z goes up by 1.',
  betaA:'Your answer changes the mass number. In beta decay a neutron becomes a proton: the mass number stays the same.',
  betaZ:'Your answer moves the atomic number the wrong way. Beta-minus decay turns a neutron into a proton, so Z goes up by 1.',
  gammaChange:'A gamma ray has no mass number and no charge. Gamma emission leaves both numbers unchanged.',
  sumSide:'Your answer adds the wrong side. The numbers on the left must equal the numbers on the right: subtract what is known on the right from the total on the left.',
  once:'Your answer halves only once. Count the half-lives first, then halve that many times.',
  linear:'Your answer takes away the same amount every half-life. Each half-life removes half of what is left, not half of what you started with.',
  decayed:'Your answer is the amount that decayed. The question asks for the amount that is left.',
  nHalf:'Your answer is the number of half-lives. Multiply it by the length of one half-life to get the time.',
  units:'Your answer mixes units. Put the time and the half-life in the same unit before dividing.',
  inverse:'Your answer divides the wrong way. The number of half-lives is the time elapsed ÷ the half-life.',
  percent:'Your answer is a fraction, not a percent. Multiply by 100.',
  fraction:'Your answer is the fraction left. Multiply it by the starting amount.',
  doubled:'Your answer doubles instead of halving. Going forward in time, the amount left gets smaller.',
  massLoss:'Your answer adds the masses of the products and stops there. The energy comes from the mass lost: subtract the products from the reactants.',
  mevConv:'Your answer uses the mass in u as if it were energy. Multiply the mass lost by 931.5 MeV per u.',
  perMol:'Your answer is for one nucleus. Multiply by Avogadro’s number for a mole.',
  NZflip:'Your answer is protons ÷ neutrons. The ratio asked is neutrons ÷ protons, N/Z.',
  AoverZ:'Your answer divides the mass number by Z. Find the neutrons first, N = A − Z, then divide by Z.',
  ratio:'Your answer is upside down. Put the larger quantity on top to say how many times larger it is.',
  neutrons:'Count the neutrons on both sides, the one that strikes the nucleus included.',
  capFactor:'Your answer divides the capacity share by the energy share. Divide the share of energy by the share of capacity.',
  leftOnly:'Your answer is the total on the left side. Subtract what the right side already holds; the rest belongs to the missing nuclide.',
  addRight:'Your answer adds the known product to the left side. The products share the left side’s total: subtract the known product.',
  perEach:'Your answer is the total for both particles. They are identical, so each one carries half of it.',
  sign:'Your answer has the right size but the wrong sign. Check which side is larger, then type the sign.',
  offByOne:'Your answer is one generation off. The 1st generation is one multiplication, the 2nd is two, and so on.',
  keepOne:'Your answer leaves no neutron to carry the chain on. Steady means exactly 1 neutron per fission causes the next fission: set that one aside too.',
  escape:'Your answer leaves out the neutrons that escape. A neutron that leaves the fuel causes no fission: take those away too.',
  addEscape:'Your answer adds the escaping neutrons. A neutron that escapes causes no fission, so subtract it.',
  escapeOnly:'Your answer is the number that escape. The question asks how many are left to cause new fissions.',
  diff:'Your answer subtracts. “How many times” asks you to divide one number by the other.',
  multiplied:'Your answer multiplies the two energies. Divide the larger energy by the smaller one.',
  coef:'Your answer counts one particle where the equation shows more. Multiply each particle by the number in front of it.',
  nucleons:'Your answer counts all the nucleons. Of an alpha particle’s 4 nucleons, 2 are protons and 2 are neutrons.',
  alphaHalf:'Your answer divides by 2. Each alpha decay removes 4 from the mass number: divide the change in mass number by 4.',
  twoHalves:'Your answer is the time for two half-lives, when 25% is left. The half-life is the time to fall to 50%.'
};
/* data-slips="12.3:once|45.1:linear" -> [[12.3,'once'],[45.1,'linear']] */
const slips=s=>String(s||'').split('|').map(x=>x.split(':')).filter(a=>a.length===2&&isFinite(+a[0])).map(([v,k])=>[+v,k]);
const parse=s=>U2.chem?U2.chem.parseNum(s):parseFloat(String(s).replace(/[−–]/g,'-').replace(/,/g,''));
/* reading: after a worked example's Check, an input.wein[data-slips] that matches a wrong path gets the slip's feedback in the
   example's message, in place of the general one. The kit's own check (value within data-tol) is unchanged. */
function reading(scope=document){scope.querySelectorAll('.we').forEach(we=>{const ins=[...we.querySelectorAll('input.wein[data-slips]')],chk=we.querySelector('.wechk');
  if(!ins.length||!chk||chk._nuc)return;chk._nuc=1;
  chk.addEventListener('click',()=>setTimeout(()=>{const m=we.querySelector('.wemsg');if(!m)return;if(m._base==null)m._base=m.textContent;let txt=null;
    for(const i of ins){const v=parse(i.value),a=+i.dataset.ans,j=judge(v,a,{tol:+i.dataset.tol,wrong:slips(i.dataset.slips)});if(!j.ok&&SLIP[j.kind]){txt=SLIP[j.kind];break}}
    m.textContent=txt||m._base},0))})}
/* missions: a num task whose prompt holds <span class="sslip" hidden data-ans="…" data-tol="…" data-slips="…"></span> gets the
   slip's feedback after a wrong answer that matches a wrong path, in place of the case's general hint. */
function missions(){if(typeof document==='undefined')return;const body=document.getElementById('mbody');if(!body||body._nuc)return;body._nuc=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._nuc)return;const sp=t.querySelector('.sslip'),b=t.querySelector('.numrow button'),inp=t.querySelector('.numrow input');if(!sp||!b||!inp)return;t._nuc=1;
    const W=slips(sp.dataset.slips),ans=+sp.dataset.ans,tl=+sp.dataset.tol;
    b.addEventListener('click',()=>setTimeout(()=>{const fb=t.querySelector('.fbx');const j=judge(parse(inp.value),ans,{tol:tl,wrong:W});if(fb&&!j.ok&&SLIP[j.kind])fb.textContent='Not yet. '+SLIP[j.kind]},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}

U2.nuc={el,nuclide,label,isoHTML,PART,partHTML,MODES,decay,sums,balanced,missing,termHTML,eqHTML,chartMode,info,frac,left,nHalf,tFor,
  U_MEV,MEV_J,NA,C,mevOf,jPerMol,sup,num,tol,judge,SLIP,slips,reading,missions};
})();
