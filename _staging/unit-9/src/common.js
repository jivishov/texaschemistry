/* ===== Unit 9 shared code: the unit's one copy of each data set, with its source, and the arithmetic built on it.
   Loaded after the kit's simkit.js (and, in Phase 2, after the other kit modules a lesson's recipe lists). Lessons add their
   models in their own sims.js.
   U2.U9   SRC; KW; ACIDS, BASES (strength, Ka or Kb, protons or hydroxides given); ANIONS (the naming table); HYDROXIDES;
           SAMPLES (sourced pH values); INDICATORS (CRC color-change ranges); TITRATION (OpenStax Table 14.2 set-up);
           SOIL (the AgriLife liming trial).
           sub, sup, chg, sci, pHof, weakX, solve, strongWithWater, titrationPH, acidName, acidFormula, neutralize.
           hold (a readout's height, kept with its formula markup); SCI_SLIP (the scientific-notation box's two messages
           about particle counts, reworded for concentrations).
   Every pH is at 25 °C and calculated from concentration (no activity correction) unless a SAMPLES entry says otherwise.
   Every number a page prints is computed here or quoted from research/r9-sources.md. ===== */
(function(){
const U2=window.U2=window.U2||{};

/* ---------- sources, cited by key ---------- */
const SRC={
  teks:'19 TAC §112.43(c)(12), Chemistry (adopted 2021)',
  os141:'OpenStax Chemistry 2e (2019), §14.1 Brønsted-Lowry Acids and Bases',
  os142:'OpenStax Chemistry 2e (2019), §14.2 pH and pOH',
  os143:'OpenStax Chemistry 2e (2019), §14.3 Relative Strengths of Acids and Bases',
  os147:'OpenStax Chemistry 2e (2019), §14.7 Acid-Base Titrations',
  os42:'OpenStax Chemistry 2e (2019), §4.2 Classifying Chemical Reactions',
  os27:'OpenStax Chemistry 2e (2019), §2.7 Chemical Nomenclature',
  crcInd:'CRC Handbook of Chemistry and Physics, "Acid-Base Indicators" (A. K. Covington), as reproduced by Colorado State University',
  crcKa:'CRC Handbook of Chemistry and Physics, "Dissociation Constants of Inorganic Acids and Bases" and "... of Organic Acids and Bases", 25 °C, as reproduced by Colorado State University',
  epaRain:'U.S. EPA, "What is Acid Rain?"',
  medline:'MedlinePlus, "Blood gases" (normal values)',
  noaa:'NOAA Education, "Ocean acidification"',
  agrilife:'Texas A&M AgriLife Extension, 2019-2020 Liming Material Study (result demonstration, East Texas)',
  crc74:'CRC Handbook, "Equivalent Conductivity of Electrolytes in Aqueous Solution" (Vanýsek), 25 °C (Unit 8, 8.2)',
  crc71:'CRC Handbook, "Electrical Conductivity of Aqueous Solutions", 20 °C, 70th ed. (Unit 8, 8.2)',
  calc:'calculated for this course'};

const KW=1.0e-14;   /* 25 °C, OpenStax §14.1 */

/* ---------- formula text ---------- */
const SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub=s=>String(s).replace(/\d/g,d=>SUBD[d]);
const sup=s=>String(s).replace(/\d/g,d=>SUPD[d]).replace(/\+/g,'⁺').replace(/-/g,'⁻');
/* a charge: 1 -> '⁺', -2 -> '²⁻' */
const chg=z=>(Math.abs(z)===1?'':sup(Math.abs(z)))+(z>0?'⁺':'⁻');
/* 0.00133 -> '1.3 × 10⁻³' (sf significant figures) */
function sci(x,sf=2){if(!isFinite(x)||x<=0)return String(x);let e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);
  let ms=m.toFixed(sf-1);if(+ms>=10){e+=1;ms=(m/10).toFixed(sf-1)}return ms+' × 10'+sup(e)}
const pHof=h=>-Math.log10(h);

/* ---------- acids and bases used by the models ----------
   n: H⁺ each formula unit can give a base; Ka for a weak acid's first step (pages use only the first step).
   Strong acids: OpenStax §14.3, Figure 14.6. Ka: CRC pKa (acetic acid as OpenStax, 1.8 × 10⁻⁵). */
const ACIDS={
  HCl:{f:'HCl',name:'hydrochloric acid',strong:true,n:1,an:'Cl',src:'os143'},
  HBr:{f:'HBr',name:'hydrobromic acid',strong:true,n:1,an:'Br',src:'os143'},
  HI:{f:'HI',name:'hydroiodic acid',strong:true,n:1,an:'I',src:'os143'},
  HNO3:{f:'HNO₃',name:'nitric acid',strong:true,n:1,an:'NO3',src:'os143'},
  HClO4:{f:'HClO₄',name:'perchloric acid',strong:true,n:1,an:'ClO4',src:'os143'},
  H2SO4:{f:'H₂SO₄',name:'sulfuric acid',strong:true,firstOnly:true,n:2,an:'SO4',src:'os143'},
  CH3COOH:{f:'CH₃COOH',name:'acetic acid',strong:false,Ka:1.8e-5,n:1,an:'CH3COO',src:'os143'},
  HF:{f:'HF',name:'hydrofluoric acid',strong:false,Ka:Math.pow(10,-3.20),n:1,an:'F',src:'crcKa'},
  HNO2:{f:'HNO₂',name:'nitrous acid',strong:false,Ka:Math.pow(10,-3.25),n:1,an:'NO2',src:'crcKa'},
  H2CO3:{f:'H₂CO₃',name:'carbonic acid',strong:false,Ka:Math.pow(10,-6.35),n:2,an:'CO3',src:'crcKa'},
  H3PO4:{f:'H₃PO₄',name:'phosphoric acid',strong:false,Ka:Math.pow(10,-2.16),n:3,an:'PO4',src:'crcKa'}};
/* m: OH⁻ per formula unit; Kb for a weak base. Strong bases: OpenStax Figure 14.6. sol: dissolves well by Unit 8's rules
   (hydroxides do not dissolve except with the group 1 cations and Ba²⁺). */
const BASES={
  NaOH:{f:'NaOH',name:'sodium hydroxide',strong:true,m:1,cat:'Na',sol:true,src:'os143'},
  KOH:{f:'KOH',name:'potassium hydroxide',strong:true,m:1,cat:'K',sol:true,src:'os143'},
  LiOH:{f:'LiOH',name:'lithium hydroxide',strong:true,m:1,cat:'Li',sol:true,src:'os143'},
  CaOH2:{f:'Ca(OH)₂',name:'calcium hydroxide',strong:true,m:2,cat:'Ca',sol:false,src:'os143'},
  SrOH2:{f:'Sr(OH)₂',name:'strontium hydroxide',strong:true,m:2,cat:'Sr',sol:false,src:'os143'},
  BaOH2:{f:'Ba(OH)₂',name:'barium hydroxide',strong:true,m:2,cat:'Ba',sol:true,src:'os143'},
  MgOH2:{f:'Mg(OH)₂',name:'magnesium hydroxide',strong:false,m:2,cat:'Mg',sol:false,src:'os42'},
  NH3:{f:'NH₃',name:'ammonia',strong:false,Kb:1.8e-5,m:0,src:'os143'}};

/* ---------- naming (OpenStax §2.7; Unit 4 taught ammonium, hydroxide, nitrate, carbonate, sulfate, phosphate) ----------
   kind: 'ide' binary acid (hydro- + root + -ic), 'ate' (-ic), 'ite' (-ous). root: the stem the acid name is built on.
   fresh: an ion first met in Unit 9. honors: shown only in the Honors table. */
const ANIONS={
  F:{ion:'F⁻',z:-1,name:'fluoride',kind:'ide',root:'fluor',acid:'hydrofluoric acid'},
  Cl:{ion:'Cl⁻',z:-1,name:'chloride',kind:'ide',root:'chlor',acid:'hydrochloric acid'},
  Br:{ion:'Br⁻',z:-1,name:'bromide',kind:'ide',root:'brom',acid:'hydrobromic acid'},
  I:{ion:'I⁻',z:-1,name:'iodide',kind:'ide',root:'iod',acid:'hydroiodic acid'},
  S:{ion:'S²⁻',z:-2,name:'sulfide',kind:'ide',root:'sulfur',acid:'hydrosulfuric acid',note:'The root keeps the whole element name: sulfur.'},
  NO3:{ion:'NO₃⁻',z:-1,name:'nitrate',kind:'ate',root:'nitr',acid:'nitric acid',poly:true},
  NO2:{ion:'NO₂⁻',z:-1,name:'nitrite',kind:'ite',root:'nitr',acid:'nitrous acid',poly:true,fresh:true},
  CO3:{ion:'CO₃²⁻',z:-2,name:'carbonate',kind:'ate',root:'carbon',acid:'carbonic acid',poly:true},
  SO4:{ion:'SO₄²⁻',z:-2,name:'sulfate',kind:'ate',root:'sulfur',acid:'sulfuric acid',poly:true,note:'The root is sulfur, not sulf: sulfuric, not "sulfic".'},
  SO3:{ion:'SO₃²⁻',z:-2,name:'sulfite',kind:'ite',root:'sulfur',acid:'sulfurous acid',poly:true,fresh:true,note:'The root is sulfur, not sulf: sulfurous, not "sulfous".'},
  PO4:{ion:'PO₄³⁻',z:-3,name:'phosphate',kind:'ate',root:'phosphor',acid:'phosphoric acid',poly:true,note:'The root is phosphor: phosphoric.'},
  CH3COO:{ion:'C₂H₃O₂⁻',z:-1,name:'acetate',kind:'ate',root:'acet',acid:'acetic acid',poly:true,
    note:'Its acid is usually written CH₃COOH, with the H it gives up at the end, as in Units 6 and 8; HC₂H₃O₂, built by the rule, is the same acid.'},
  ClO4:{ion:'ClO₄⁻',z:-1,name:'perchlorate',kind:'ate',root:'perchlor',acid:'perchloric acid',poly:true,fresh:true,honors:true},
  ClO3:{ion:'ClO₃⁻',z:-1,name:'chlorate',kind:'ate',root:'chlor',acid:'chloric acid',poly:true,fresh:true,honors:true},
  ClO2:{ion:'ClO₂⁻',z:-1,name:'chlorite',kind:'ite',root:'chlor',acid:'chlorous acid',poly:true,fresh:true,honors:true},
  ClO:{ion:'ClO⁻',z:-1,name:'hypochlorite',kind:'ite',root:'hypochlor',acid:'hypochlorous acid',poly:true,fresh:true,honors:true}};
/* the acid's formula from its anion: as many H⁺ as the anion's charge; acetic acid keeps its H at the end */
function acidFormula(k){const a=ANIONS[k],n=-a.z;if(k==='CH3COO')return'CH₃COOH';
  const body=a.ion.replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'');return'H'+(n>1?sub(n):'')+body}
/* the acid's name built by the rule (it equals ANIONS[k].acid; the test checks that) */
function acidName(k){const a=ANIONS[k];return(a.kind==='ide'?'hydro'+a.root+'ic':a.root+(a.kind==='ate'?'ic':'ous'))+' acid'}
/* bases named by Unit 4's ionic rules: Stock numbers for iron and copper */
const HYDROXIDES=[
  {f:'NaOH',name:'sodium hydroxide'},{f:'KOH',name:'potassium hydroxide'},{f:'Ca(OH)₂',name:'calcium hydroxide'},
  {f:'Mg(OH)₂',name:'magnesium hydroxide'},{f:'Al(OH)₃',name:'aluminum hydroxide'},{f:'Fe(OH)₂',name:'iron(II) hydroxide'},
  {f:'Fe(OH)₃',name:'iron(III) hydroxide'},{f:'Cu(OH)₂',name:'copper(II) hydroxide'},{f:'NH₃',name:'ammonia',molecular:true}];

/* ---------- pH arithmetic (25 °C) ---------- */
/* a weak acid (or base) of concentration C: the ionized amount x from x²/(C − x) = K, exact root; water's own ions ignored */
const weakX=(K,C)=>(-K+Math.sqrt(K*K+4*K*C))/2;
/* a strong acid with water's own ions counted: [H₃O⁺] = C/2 + √(C²/4 + Kw) (Honors, dilution) */
const strongWithWater=C=>C/2+Math.sqrt(C*C/4+KW);
/* one solution: {h, oh, pH, frac (fraction ionized), base} for an acid or base key at molarity C.
   Strong acids give n = 1 H⁺ here (H₂SO₄ is never solved: firstOnly). Strong bases give m OH⁻ per unit. */
function solve(key,C){const A=ACIDS[key],B=BASES[key];
  if(A){if(A.firstOnly)return null;const x=A.strong?C:weakX(A.Ka,C);return{h:x,oh:KW/x,pH:pHof(x),frac:x/C,base:false}}
  if(B){const x=B.strong?B.m*C:weakX(B.Kb,C);return{h:KW/x,oh:x,pH:pHof(KW/x),frac:B.strong?1:x/C,base:true}}
  return null}

/* ---------- titration: a monoprotic acid (volume Va mL, molarity Ca) with NaOH (molarity Cb), Vb mL added ----------
   Exact charge balance [Na⁺] + [H₃O⁺] = [OH⁻] + [A⁻], with [A⁻] = c·Ka/(Ka + h) (c for a strong acid), solved for h by
   bisection on log h. Reproduces OpenStax Table 14.2 (25.00 mL of 0.100 M HCl or acetic acid, 0.100 M NaOH). */
function titrationPH(acidKey,Ca,Va,Cb,Vb){const A=ACIDS[acidKey],V=Va+Vb,c=Ca*Va/V,na=Cb*Vb/V;
  const f=h=>na+h-KW/h-(A.strong?c:c*A.Ka/(A.Ka+h));
  let lo=-15,hi=1;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(f(Math.pow(10,mid))>0)hi=mid;else lo=mid}
  return-(lo+hi)/2}
const TITRATION={Va:25.00,Cb:0.100,known:0.100,unknownHCl:0.0856,src:'os147',
  /* OpenStax Table 14.2, mL of 0.100 M NaOH: [pH for 0.100 M HCl, pH for 0.100 M acetic acid] */
  table:[[0,1.00,2.87],[5,1.18,4.14],[10,1.37,4.57],[15,1.60,4.92],[20,1.95,5.35],[22,2.20,5.61],[24,2.69,6.13],[24.5,3.00,6.44],
    [24.9,3.70,7.14],[25,7.00,8.72],[25.1,10.30,10.30],[25.5,11.00,11.00],[26,11.29,11.29],[28,11.75,11.75],[30,11.96,11.96],
    [35,12.22,12.22],[40,12.36,12.36],[45,12.46,12.46],[50,12.52,12.52]]};

/* ---------- sourced pH values (25 °C). approx: a position read from a figure, shown as "about". ---------- */
const SAMPLES=[
  {k:'hcl1',name:'1.0 M hydrochloric acid',pH:0.00,calc:true,src:'calc'},
  {k:'gastric',name:'Gastric juice',pH:1.5,approx:true,src:'os142'},
  {k:'hcl01',name:'0.10 M hydrochloric acid',pH:1.00,calc:true,src:'calc'},
  {k:'lime',name:'Lime juice',pH:2,approx:true,src:'os142'},
  {k:'vinegar',name:'Vinegar',pH:2.4,src:'os142',note:'[H₃O⁺] about 4 × 10⁻³ M'},
  {k:'acetic01',name:'0.10 M acetic acid',pH:2.88,calc:true,src:'calc'},
  {k:'acidrain',name:'Acid rain',pH:4.3,t:'4.2 to 4.4',range:[4.2,4.4],src:'epaRain',note:'usually 4.2 to 4.4'},
  {k:'coffee',name:'Black coffee',pH:5,approx:true,src:'os142'},
  {k:'soil',name:'East Texas pasture soil',pH:5.2,src:'agrilife',note:'one trial, one month after liming'},
  {k:'rain',name:'Normal rain',pH:5.6,src:'epaRain',note:'about 5.6, from dissolved CO₂'},
  {k:'water',name:'Pure water',pH:7.00,calc:true,src:'os142'},
  {k:'blood',name:'Arterial blood',pH:7.40,t:'7.38 to 7.42',range:[7.38,7.42],src:'medline',note:'normal range 7.38 to 7.42'},
  {k:'ocean',name:'Surface ocean',pH:8.1,src:'noaa',note:'average, around 8.1'},
  {k:'mom',name:'Magnesium hydroxide antacid',pH:10.5,approx:true,src:'os142'},
  {k:'ammonia',name:'Household ammonia',pH:12,approx:true,src:'os142'},
  {k:'naoh01',name:'0.10 M sodium hydroxide',pH:13.00,calc:true,src:'calc'},
  {k:'naoh1',name:'1.0 M sodium hydroxide',pH:14.00,calc:true,src:'calc'}];

/* a sample's pH as a page prints it: calculated values to 2 decimals, ranges as a range, approximate ones with "about" */
const pht=s=>s.t||(s.calc?s.pH.toFixed(2):String(s.pH));

/* ---------- indicators: CRC color-change ranges; colors at each end ---------- */
const INDICATORS=[
  {k:'mo',name:'Methyl orange',lo:3.2,hi:4.4,from:'red',to:'yellow',c:['#d8342a','#f0c22e']},
  {k:'mr',name:'Methyl red',lo:4.8,hi:6.0,from:'red',to:'yellow',c:['#d33b3b','#efc53a']},
  {k:'btb',name:'Bromothymol blue',lo:6.0,hi:7.6,from:'yellow',to:'blue',c:['#e7c43a','#3a9a5b','#2f5fc4']},
  {k:'php',name:'Phenolphthalein',lo:8.2,hi:10.0,from:'colorless',to:'pink',c:[null,'#d9408c']}];
/* an indicator's color at a pH: {rgba, word}. Colors blend across the range (green in the middle of bromothymol blue). */
function indColor(ind,pH){const t=Math.max(0,Math.min(1,(pH-ind.lo)/(ind.hi-ind.lo)));
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const mix=(a,b,u)=>a.map((v,i)=>Math.round(v+(b[i]-v)*u));
  let rgb,alpha=.78;
  if(ind.c[0]===null){rgb=hex(ind.c[1]);alpha=.78*t}
  else if(ind.c.length===3){rgb=t<.5?mix(hex(ind.c[0]),hex(ind.c[1]),t*2):mix(hex(ind.c[1]),hex(ind.c[2]),(t-.5)*2)}
  else rgb=mix(hex(ind.c[0]),hex(ind.c[1]),t);
  const word=t<=0?ind.from:t>=1?ind.to:(ind.k==='btb'?(t<.35?'yellow-green':t<.65?'green':'blue-green'):ind.k==='php'?'faint pink':'orange');
  return{rgba:`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(2)})`,word,t}}

/* ---------- the liming trial (AgriLife): soil pH 1, 2 and 6 months and 1 year after treatment ---------- */
const SOIL={rows:[{what:'ground agricultural limestone, 1 ton/acre',pH:[5.2,5.7,6.0,6.2]},
  {what:'pelleted lime, 400 lb/acre',pH:[5.2,5.4,5.7,5.5]},{what:'ground agricultural limestone, 2 tons/acre',pH:[5.2,5.9,6.4,6.4]},
  {what:'liquid lime, 2.5 gallons/acre',pH:[5.2,5.2,5.2,5.2]}],when:['1 month','2 months','6 months','1 year'],
  note:'one unreplicated strip trial in East Texas',src:'agrilife'};

/* ---------- neutralization: an acid with a base -> balanced equation, salt, products, net ionic ----------
   Bases here: hydroxides, ammonia and two carbonates. States follow Unit 8's solubility rules (OpenStax Table 4.1). */
const CATIONS={Na:{s:'Na',z:1,name:'sodium'},K:{s:'K',z:1,name:'potassium'},Mg:{s:'Mg',z:2,name:'magnesium'},
  Al:{s:'Al',z:3,name:'aluminum'},Ca:{s:'Ca',z:2,name:'calcium'},NH4:{s:'NH₄',z:1,name:'ammonium',poly:true}};
const MIX_ACIDS=['HCl','HNO3','H2SO4','H3PO4','CH3COOH'];
const MIX_BASES={
  NaOH:{f:'NaOH',st:'aq',cat:'Na',k:'oh',name:'sodium hydroxide'},
  KOH:{f:'KOH',st:'aq',cat:'K',k:'oh',name:'potassium hydroxide'},
  MgOH2:{f:'Mg(OH)₂',st:'s',cat:'Mg',k:'oh',name:'magnesium hydroxide',note:'used in some antacids; a solid suspended in water'},
  AlOH3:{f:'Al(OH)₃',st:'s',cat:'Al',k:'oh',name:'aluminum hydroxide',note:'used in some antacids; a solid'},
  NH3:{f:'NH₃',st:'aq',cat:'NH4',k:'nh3',name:'ammonia'},
  NaHCO3:{f:'NaHCO₃',st:'aq',cat:'Na',k:'hco3',name:'sodium hydrogen carbonate',note:'baking soda'},
  CaCO3:{f:'CaCO₃',st:'s',cat:'Ca',k:'co3',name:'calcium carbonate',note:'the main compound in limestone'}};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const co=n=>n===1?'':String(n);
function saltFormula(cat,an,x,y){const C=CATIONS[cat],A=ANIONS[an],ab=A.ion.replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'');
  const part=(s,poly,n)=>n===1?s:(poly?'('+s+')':s)+sub(n);return part(C.s,C.poly,x)+part(ab,A.poly,y)}
/* insoluble by Unit 8's rules: sulfate with Ca²⁺; phosphate except with group 1 and NH₄⁺ */
function saltState(cat,an){if(an==='SO4'&&cat==='Ca')return's';if(an==='PO4'&&!['Na','K','NH4'].includes(cat))return's';return'aq'}
function neutralize(acidKey,baseKey){const A=ACIDS[acidKey],B=MIX_BASES[baseKey],C=CATIONS[B.cat],an=A.an,n=A.n,z=C.z;
  const g=gcd(n,z),x=n/g,y=z/g;                 /* salt C_x A_y */
  const salt=saltFormula(B.cat,an,x,y),st=saltState(B.cat,an),sname=C.name+' '+ANIONS[an].name;
  const aSt=acidKey==='CH3COOH'||A.strong?'aq':'aq';
  let lhs,rhs,kind,water=0,co2=0;
  /* base units needed: each salt formula unit uses x cations */
  if(B.k==='oh'){const m=z;/* OH⁻ per base unit equals the cation's charge */
    /* y acid units + x base units -> 1 salt + (x·m) water */
    water=x*m;lhs=[[y,A.f,aSt],[x,B.f,B.st]];rhs=[[1,salt,st],[water,'H₂O','l']];kind='a salt and water'}
  else if(B.k==='nh3'){lhs=[[y,A.f,aSt],[x,'NH₃','aq']];rhs=[[1,salt,st]];kind='a salt only: no water forms'}
  else if(B.k==='hco3'){water=x;co2=x;lhs=[[y,A.f,aSt],[x,B.f,B.st]];rhs=[[1,salt,st],[water,'H₂O','l'],[co2,'CO₂','g']];kind='a salt, water and carbon dioxide'}
  else{/* carbonate CO₃²⁻ with a 2+ cation: one carbonate per cation */water=x;co2=x;lhs=[[y,A.f,aSt],[x,B.f,B.st]];rhs=[[1,salt,st],[water,'H₂O','l'],[co2,'CO₂','g']];kind='a salt, water and carbon dioxide'}
  /* reduce all coefficients by their common factor */
  const all=[...lhs,...rhs].map(t=>t[0]);const k=all.reduce((a,b)=>gcd(a,b));
  const side=s=>s.map(([c,f,ss])=>co(c/k)+f+'('+ss+')').join(' + ');
  const eq=side(lhs)+' → '+side(rhs);
  /* net ionic: shown for the acids that give one H⁺ (HCl, HNO₃ strong; CH₃COOH weak) */
  let net=null,spect=[];
  if(n===1){const strong=A.strong;const H=strong?'H₃O⁺(aq)':A.f+'(aq)';const conj=strong?null:ANIONS[an].ion+'(aq)';
    if(B.k==='oh'&&B.st==='aq'){net=strong?'H₃O⁺(aq) + OH⁻(aq) → 2H₂O(l)':A.f+'(aq) + OH⁻(aq) → '+conj+' + H₂O(l)';spect=strong?[C.s+chg(z),ANIONS[an].ion]:[C.s+chg(z)]}
    else if(B.k==='oh'){const m=z;net=strong?B.f+'(s) + '+co(m)+'H₃O⁺(aq) → '+C.s+chg(z)+'(aq) + '+(2*m)+'H₂O(l)':B.f+'(s) + '+co(m)+A.f+'(aq) → '+C.s+chg(z)+'(aq) + '+co(m)+conj+' + '+co(m)+'H₂O(l)';spect=strong?[ANIONS[an].ion]:[]}
    else if(B.k==='nh3'){net=(strong?'NH₃(aq) + H₃O⁺(aq) → NH₄⁺(aq) + H₂O(l)':'NH₃(aq) + '+A.f+'(aq) → NH₄⁺(aq) + '+conj);spect=strong?[ANIONS[an].ion]:[]}
    else if(B.k==='hco3'){net=(strong?'HCO₃⁻(aq) + H₃O⁺(aq) → 2H₂O(l) + CO₂(g)':'HCO₃⁻(aq) + '+A.f+'(aq) → '+conj+' + H₂O(l) + CO₂(g)');spect=strong?['Na⁺',ANIONS[an].ion]:['Na⁺']}
    else{net=(strong?'CaCO₃(s) + 2H₃O⁺(aq) → Ca²⁺(aq) + 3H₂O(l) + CO₂(g)':'CaCO₃(s) + 2'+A.f+'(aq) → Ca²⁺(aq) + 2'+conj+' + H₂O(l) + CO₂(g)');spect=strong?[ANIONS[an].ion]:[]}}
  return{eq,salt,saltState:st,saltName:sname,kind,water:water/k,co2:co2/k,net,spect,acid:A,base:B}}

/* ---------- named slips for the readings' worked examples ----------
   An input.wein[data-slips="v:kind|…"] that matches a wrong path (within its data-tol, or ±0.5%) gets that slip's message in
   place of the example's general one, after Check. U2.U9.reading() is called from each lesson's setup.js init(). The same
   mechanism as Unit 8's U2.soln.reading, with Unit 9's own kinds. */
const SLIP={
  sign:'Your answer has the wrong sign. The log of a number less than 1 is negative; pH = −log[H₃O⁺], so the minus sign makes the pH positive.',
  ln:'Your answer uses the natural log (ln). pH uses the base-10 log (log).',
  exp:'Your answer uses only the power of ten. Take the log of the whole concentration, coefficient and power of ten together.',
  inverse:'Your answer is upside down. The solution with the lower pH has the higher [H₃O⁺], so it gets the larger number.',
  diff:'Your answer is the difference in pH, not a ratio. Each pH unit is a factor of 10: raise 10 to the difference.',
  ohAsH:'Your answer treats [OH⁻] as if it were [H₃O⁺]. For a base, find [H₃O⁺] = (1.0 × 10⁻¹⁴) ÷ [OH⁻] first.',
  noSub:'Your answer leaves out the subscript. Each formula unit gives more than one H⁺ or OH⁻: multiply by that number.',
  ratio:'Your answer leaves out the mole ratio from the balanced equation. Check how many H⁺ each acid gives and how many OH⁻ each base gives.',
  mL:'Your answer is off by a factor of 1,000. Molarity uses liters: change milliliters to liters first.',
  vol:'Your answer divides by the wrong volume. The concentration of the acid uses the volume of the acid sample.',
  weakFull:'Your answer treats the weak acid as if every molecule gave its H⁺. Only a small fraction of a weak acid ionizes.',
  pct:'Your answer is a fraction, not a percent. Multiply by 100.',
  tenfold:'Your answer moves the pH by the dilution factor itself. Each tenfold dilution of a strong acid raises the pH by 1.',
  sf:'Your answer has the right value but not the right precision. A pH has as many decimal places as [H₃O⁺] has significant figures.',
  allIons:'Your answer counts every ion. The question asks only for the OH⁻ ions: leave out the metal ions.',
  powSign:'Your answer uses 10 to the plus pH. [H₃O⁺] = 10^(−pH): the power is negative, so [H₃O⁺] is less than 1 M.',
  ateIte:'Your answer uses the -ate ion. An -ous acid comes from the -ite ion, which has one O fewer.',
  chargeBal:'Your answer does not balance the charges. Count the charge of the ion and add one H⁺ (or OH⁻) for each unit of it.',
  conjDir:'Your answer adds an H⁺ instead of removing one. Adding H⁺ gives the conjugate acid; the conjugate base has one H fewer and a charge one lower.',
  /* kinds added for the missions */
  molVol:'Your answer is the molarity, not the moles. Moles = molarity × volume in liters.',
  divide:'Your answer divides by the volume. Moles = molarity × volume in liters: multiply the two.',
  twoH:'Your answer moves more than one H⁺. The two members of a conjugate pair differ by exactly one H⁺.',
  chargeStep:'Your answer moves the charge the wrong way, or not at all. Adding one H⁺ raises the charge by one; removing one lowers it by one.',
  moles:'Your answer is the moles of acid, not its concentration. Divide the moles by the acid sample’s volume in liters.',
  coefPH:'Your answer uses the pH itself as the number. Find 10^(−pH) with the 10^x key, then write the result in scientific notation.',
  times10:'Your answer multiplies the pH difference by 10. Each pH unit is a factor of 10, so raise 10 to the difference: 10^n.',
  subRatio:'Your answer subtracts the two values. “How many times” asks for a ratio: divide one by the other.',
  added:'Your answer adds the two amounts. Each OH⁻ (or HCO₃⁻) uses up one H⁺: subtract the smaller amount from the larger.',
  leftover:'Your answer is not the amount left over. Each OH⁻ (or HCO₃⁻) uses up one H⁺, so what is left is the larger amount minus the smaller.',
  onlyIons:'Your answer counts only the acid that was already ionized. A strong base keeps taking H⁺ from a weak acid until all of it has reacted: use all the acid’s moles.',
  flipV:'Your answer swaps the two volumes. Moles of base = its molarity × its own volume in liters; then divide by the acid sample’s volume.',
  massMol:'Your answer does not divide the grams by the molar mass. Moles = grams ÷ molar mass (g/mol).',
  gramsMol:'Your answer is in moles. The question asks for grams: multiply the moles by the molar mass.',
  recorded:'Your answer uses the equivalence point volume. The question asks what the recorded volume gives.',
  iteAte:'Your answer uses the -ite ion. An -ic acid with no hydro- comes from the -ate ion, which has one O more.',
  hypo:'Your answer drops the hypo- prefix. A hypo-…-ous acid comes from the hypo-…-ite ion, which has one O fewer than the -ite ion.',
  anionSign:'Your answer has the wrong sign. An acid’s anion is negative: its charge balances the positive H⁺ ions.',
  cationSign:'Your answer has the wrong sign. The metal ion is positive: it balances the negative OH⁻ ions.',
  hAsOH:'Your answer is [H₃O⁺], not [OH⁻]. Find [OH⁻] = (1.0 × 10⁻¹⁴) ÷ [H₃O⁺].',
  flip:'Your answer is upside down: it divides the smaller value by the larger. Put the solution the question asks about on top.'};
const slips=s=>String(s||'').split('|').map(x=>x.split(':')).filter(a=>a.length===2&&isFinite(+a[0])).map(([v,k])=>[+v,k]);
/* the slip a wrong value v matches (as U2.soln.judge in Unit 8): the first listed wrong path within the answer's relative
   tolerance of it (at least 0.5%), or the wrong value rounded to 2 or 3 significant figures, unless the answer rounds the
   same way. The window scales with each wrong value, so wrong values near zero do not catch each other. */
const sig=(x,k)=>{if(!x)return 0;const p=Math.pow(10,k-1-Math.floor(Math.log10(Math.abs(x))));return Math.round(x*p)/p};
const same=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1e-6,Math.abs(b));
const slipOf=(v,W,tol,ans)=>{const rt=ans?Math.max(tol/Math.abs(ans),.005):.005;
  for(const[w,k]of W){if(!SLIP[k])continue;if(Math.abs(v-w)<=Math.abs(w)*rt)return k;for(const n of[2,3])if(same(v,sig(w,n))&&!same(v,sig(ans,n)))return k}return null};
const num=x=>parseFloat(String(x).replace(/,/g,'').replace(/−/g,'-'));
function reading(scope=document){scope.querySelectorAll('.we').forEach(we=>{const ins=[...we.querySelectorAll('input.wein[data-slips]')],chk=we.querySelector('.wechk');
  if(!ins.length||!chk||chk._u9)return;chk._u9=1;
  chk.addEventListener('click',()=>setTimeout(()=>{const m=we.querySelector('.wemsg');if(!m)return;let txt=null;
    for(const i of ins){const v=num(i.value),a=+i.dataset.ans,tol=+i.dataset.tol;if(!isFinite(v)||Math.abs(v-a)<=tol)continue;
      const k=slipOf(v,slips(i.dataset.slips),tol,a);if(k){txt=SLIP[k];break}}
    if(txt)m.textContent=txt},0))})}
/* missions: a num task whose prompt holds <span class="sslip" hidden data-ans="…" data-tol="…" data-slips="…"></span> gets
   the slip's message after a wrong answer that matches a wrong path, in place of the case's general hint. The same rule as
   reading(); Unit 8's U2.soln.missions does this for Unit 8. */
function missions(){const body=document.getElementById('mbody');if(!body||body._u9)return;body._u9=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._u9)return;const sp=t.querySelector('.sslip'),b=t.querySelector('.numrow button'),inp=t.querySelector('.numrow input');if(!sp||!b||!inp)return;t._u9=1;
    const W=slips(sp.dataset.slips),ans=+sp.dataset.ans,tol=+sp.dataset.tol;
    b.addEventListener('click',()=>setTimeout(()=>{const fb=t.querySelector('.fbx'),v=num(inp.value);if(!fb||!isFinite(v)||Math.abs(v-ans)<=tol)return;
      const k=slipOf(v,W,tol,ans);if(k)fb.textContent='Not yet. '+SLIP[k]},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}
/* mount any simulation placed in a case's evidence, each time a case is drawn (the missions controller does not) */
function mountSims(){const body=document.getElementById('mbody');if(!body||body._u9m)return;body._u9m=1;
  const mount=()=>body.querySelectorAll('[data-sim]').forEach(d=>{if(d._m)return;d._m=1;const f=U2[d.dataset.sim];if(f)f(d)});
  mount();new MutationObserver(mount).observe(body,{childList:true,subtree:true})}

/* ---------- a readout's height, held for values that can carry a formula ----------
   The kit's r.hold(texts) measures with plain text and writes plain text back. On a page with the kit's markup module, the
   H₂O in a readout has by then become H<sub>2</sub>O, so every re-measure (the readout's row changes width: the window is
   resized, or the reader switches to Scroll) left "H2O" and "H3O+" on screen until the next press of a control.
   U2.holdHtml is the kit's hold for such values: it measures with the markup and puts the markup back. Where the markup
   module is not loaded (the standalone preview) nothing rewrites the text, and the kit's own hold is the right one.
   Every Unit 9 readout is held through U2.U9.hold, whether or not its values carry a formula today. */
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const hold=(r,texts)=>{if(U2.holdHtml)U2.holdHtml(r,texts.map(esc));else if(r.hold)r.hold(texts);return r};

/* ---------- the kit's scientific-notation box: two of its four messages are about counting particles ----------
   U2.sci.judge names an answer of 1 or more "mul" when the right value is below 1 × 10⁻¹⁰, and the reverse "div". The kit's
   messages for those two kinds speak of Avogadro's number and of a single particle, which is right for Units 6 and 7 and
   wrong for a concentration: in 9.3, typing 4.0 with no power of ten for 4.0 × 10⁻¹² M brought up the Avogadro message.
   The kit's module stays as Units 1 to 7 publish it. It reads its messages, at every Check, from the table it exports, so
   Unit 9 puts wording that fits any quantity into that table. The kinds x10 and exp are left alone: they fit any topic. */
const SCI_SLIP={
  mul:'Your answer is 1 or more, but the right answer is far less than 1. Check the power of ten: type it in the small box after × 10, with its minus sign.',
  div:'Your answer is far less than 1, but the right answer is 1 or more. Check the sign of the power of ten.'};
if(U2.sci&&U2.sci.SLIP)Object.assign(U2.sci.SLIP,SCI_SLIP);

/* ---------- style shared by the unit's models ---------- */
const STY=`
.chem{text-transform:none}
.u9sim .ctl{display:flex;flex-wrap:wrap;gap:.4em .8em;align-items:center;margin:.2em 0 .35em}
.u9sim .ros{display:flex;flex-wrap:wrap;gap:.35em .5em;margin:.35em 0}
.u9sim .ros .ro{flex:1 1 9em;min-width:9em}
.u9sim .ros .ro span{font-variant-numeric:tabular-nums}
.u9sim .simnote{font-size:.8em;color:var(--muted);margin:.3em 0 0}
.u9sim .seg.u9wrap{flex-wrap:wrap;max-width:100%}
.u9sim .seg.u9wrap button{flex:1 0 auto}
.u9sim input[type=range]{width:100%;accent-color:var(--accent)}
.u9sim .u9eq{font-family:var(--mono);font-size:.9em;background:var(--sunk);border-radius:10px;padding:.45em .6em;overflow-x:auto;white-space:nowrap}
.u9sim ol.u9steps{list-style:none;margin:.2em 0;padding:0;display:flex;flex-direction:column;gap:.3em}
.u9sim ol.u9steps li{border:1.5px solid var(--line);border-radius:10px;padding:.35em .6em;background:var(--paper);color:var(--muted)}
.u9sim ol.u9steps li.on{border-color:var(--accent);background:var(--accent-soft);color:var(--ink)}
.u9sim ol.u9steps li b{font-family:var(--display);font-size:.72em;letter-spacing:.03em;text-transform:uppercase;margin-right:.4em}
main.book .pbody>[data-sim].u9tall .cv{min-height:330px}
.wesel.bad{border-color:var(--bad);outline:1px solid var(--bad)}
.cx{text-decoration:line-through;text-decoration-color:var(--bad);text-decoration-thickness:1.5px}`;
if(typeof document!=='undefined'&&document.head&&document.getElementById&&!document.getElementById('u9common')){
  const s=document.createElement('style');s.id='u9common';s.textContent=STY;document.head.prepend(s)}

U2.U9={SRC,KW,ACIDS,BASES,ANIONS,HYDROXIDES,SAMPLES,INDICATORS,TITRATION,SOIL,CATIONS,MIX_ACIDS,MIX_BASES,
  SLIP,SCI_SLIP,slips,slipOf,reading,missions,mountSims,hold,sub,sup,chg,sci,pHof,pht,weakX,strongWithWater,solve,titrationPH,acidName,acidFormula,indColor,neutralize,saltFormula,saltState};
})();
