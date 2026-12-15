/* ===== Unit 10 shared code: the unit's one copy of each data set, with its source.
   Loaded after the kit's elements.js and chem.js and the unit's thermo.js. U2.thermo does the arithmetic; this file holds
   only Unit 10's data, a few helpers built on it and the unit's CSS. Lessons add their models in their own files.
   U2.U10  SPEC (specific heats); CAR, AC, LADDER, RECORDS (10.1); NORMALS, PIER (10.2); SOLH, CUP, NEUT (10.3);
           WATER (heating curve), RXN, PROCESSES (10.4); COMB, FUELS, HESS (10.5); SRC; spec(key), tcol(T) (a temperature
           as a drawing color), fx(v, dp) (fixed decimals with separators), F(formula html)
   Units: specific heat J/(g·°C); ΔH kJ per mole of reaction as written; temperatures °C unless a field says F or K.
   Every number a page prints is computed from these by U2.thermo or quoted from SRC. Values the research note marks
   unconfirmed (CaCl2's heat of solution, a precise ΔH for glucose) are not here. ===== */
(function(){
const U2=window.U2;

/* ---------- sources, cited by key ---------- */
const SRC={
  os51:'OpenStax Chemistry 2e (2019), 5.1 Energy Basics, Table 5.1',
  os52:'OpenStax Chemistry 2e (2019), 5.2 Calorimetry',
  os53:'OpenStax Chemistry 2e (2019), 5.3 Enthalpy, Table 5.2',
  os103:'OpenStax Chemistry 2e (2019), 10.3 Phase Transitions',
  os163:'OpenStax Chemistry 2e (2019), 16.3 The Second and Third Laws of Thermodynamics',
  osG:'OpenStax Chemistry 2e (2019), Appendix G, standard enthalpies of formation',
  up21:'OpenStax University Physics, vol. 2 (2016), 1.1 Temperature and Thermal Equilibrium',
  crcSol:'CRC Handbook of Chemistry and Physics, "Enthalpy of Solution of Electrolytes" (Parker, NSRDS-NBS 2, 1965), 25 °C, infinite dilution, as reproduced by Colorado State University',
  nistC3H8:'NIST Chemistry WebBook, propane, ΔcH°gas −2219.2 ± 0.46 kJ/mol (Pittam and Pilcher, 1972)',
  nistN2:'NIST Chemistry WebBook, nitrogen, normal boiling point 77.34 K (TRC)',
  doe1044:'U.S. Department of Energy, Vehicle Technologies Office, Fact of the Week #1044 (August 27, 2018)',
  deppner:'Deppner and others, Physical Review Letters 127, 100401 (2021)',
  iau:'Prša and others, IAU 2015 Resolution B3, Astronomical Journal 152, 41 (2016)',
  otsc:'Office of the Texas State Climatologist, Texas A&M University, Texas Extreme Records',
  ncei:'NOAA National Centers for Environmental Information, U.S. Climate Normals 1991–2020',
  coops:'NOAA Tides and Currents, station 8771450, Galveston Pier 21, hourly water and air temperature',
  u4:'Unit 4 glossary, "sublimation"',
  model:'a model stated on the page, not measured data'};

/* ---------- specific heats, J/(g·°C), 25 °C and 1 bar unless noted (OpenStax Table 5.1) ---------- */
const SPEC={
  water:{c:4.184,name:'water',f:'H2O',st:'l'},ethanol:{c:2.376,name:'ethanol',f:'C2H6O',st:'l'},
  ice:{c:2.093,name:'ice',f:'H2O',st:'s',note:'at −10 °C'},vapor:{c:1.864,name:'water vapor',f:'H2O',st:'g'},
  air:{c:1.007,name:'air'},nitrogen:{c:1.040,name:'nitrogen',f:'N2',st:'g'},oxygen:{c:0.918,name:'oxygen',f:'O2',st:'g'},
  aluminum:{c:0.897,name:'aluminum',f:'Al',st:'s'},silicon:{c:0.712,name:'silicon',f:'Si',st:'s'},
  iron:{c:0.449,name:'iron',f:'Fe',st:'s'},copper:{c:0.385,name:'copper',f:'Cu',st:'s'},
  lead:{c:0.130,name:'lead',f:'Pb',st:'s'},gold:{c:0.129,name:'gold',f:'Au',st:'s'},src:'os51'};
const spec=k=>SPEC[k].c;

/* ---------- 10.1 energy, heat and the four laws ---------- */
/* conventional cars, combined city and highway driving (DOE Fact of the Week #1044), percent of the fuel's energy */
const CAR={move:[12,30],wheels:[16,25],engineLoss:[68,72],src:'doe1044'};
/* the air conditioner ledger: a stated model, not a measured unit. Per second: heat removed from the house, electrical
   energy used, heat released outdoors (= removed + electrical, the first law) */
const AC={removed:3,elec:1,src:'model'};AC.out=AC.removed+AC.elec;
/* Texas extremes (Office of the Texas State Climatologist) */
const RECORDS={high:{F:120,where:[['Seymour','August 12, 1936'],['Monahans','June 28, 1994']]},
  low:{F:-23,where:[['Tulia','February 12, 1899'],['Seminole','February 8, 1933']]},src:'otsc'};
/* the temperature ladder, kelvins: label, K, decimals to print in K, °C and °F (as many as the source justifies; null:
   scientific notation), source key, how it was found */
const LADDER=[
  {k:'sun',name:'Surface of the Sun',K:5772,dp:[0,0,0],src:'iau',how:'nominal effective temperature'},
  {k:'boil',name:'Water boils (1 atm)',K:373.15,dp:[2,0,0],src:'os103',how:'100 °C'},
  {k:'txhi',name:'Texas record high',K:U2.thermo.FtoK(120),dp:[0,1,0],src:'otsc',how:'120 °F, Seymour 1936 and Monahans 1994'},
  {k:'room',name:'A room',K:298.15,dp:[2,0,0],src:'model',how:'25 °C, for comparison'},
  {k:'ice',name:'Ice melts (1 atm)',K:273.15,dp:[2,0,0],src:'os103',how:'0 °C'},
  {k:'txlo',name:'Texas record low',K:U2.thermo.FtoK(-23),dp:[0,1,0],src:'otsc',how:'−23 °F, Tulia 1899 and Seminole 1933'},
  {k:'dry',name:'Dry ice sublimes',K:273.15-78.5,dp:[2,1,1],src:'u4',how:'−78.5 °C'},
  {k:'n2',name:'Liquid nitrogen boils',K:77.34,dp:[2,2,1],src:'nistN2',how:'about 77 K'},
  {k:'rec',name:'Atoms cooled in 2021',K:38e-12,dp:[null,2,2],src:'deppner',how:'an effective 38 pK, from how slowly the atoms move'}];

/* ---------- 10.2 specific heat in Texas weather ---------- */
/* NOAA 1991–2020 annual normals, °F: mean daily max, mean daily min, mean daily range (DUTR); July max and min; elevation, m */
const NORMALS=[
  {k:'galv',name:'Galveston',st:'USW00012923',max:78.8,min:65.8,range:13.0,jul:[91.3,79.7],elev:1.5,note:'on the Gulf'},
  {k:'hou',name:'Houston',st:'USW00012960',max:80.4,min:60.5,range:19.9,jul:[94.5,75.7],elev:29,note:'inland'},
  {k:'elp',name:'El Paso',st:'USW00023044',max:78.6,min:53.8,range:24.8,jul:[95.8,73.0],elev:1194,note:'dry, high desert'},
  {k:'ama',name:'Amarillo',st:'USW00023047',max:72.5,min:44.9,range:27.6,jul:[92.9,66.4],elev:1093,note:'high plains'}];
/* Galveston Pier 21, August 5–11, 2024, daily lowest and highest hourly readings, °C (NOAA CO-OPS 8771450) */
const PIER={days:['Aug 5','Aug 6','Aug 7','Aug 8','Aug 9','Aug 10','Aug 11'],
  water:[[31.3,32.3],[31.5,32.8],[32.0,32.8],[32.3,33.3],[32.2,33.4],[31.4,33.2],[31.6,33.5]],
  air:[[27.9,33.9],[28.2,33.4],[28.3,33.3],[29.0,33.7],[28.8,32.5],[28.7,31.8],[29.4,32.5]],src:'coops'};

/* ---------- 10.3 calorimetry ---------- */
/* enthalpies of solution at infinite dilution, 25 °C, kJ/mol (CRC from NSRDS-NBS 2). Safety: who may handle each */
const SOLH={
  NH4NO3:{dH:25.69,name:'ammonium nitrate',use:'instant cold packs',who:'students, small amounts, goggles; an oxidizer, never heated'},
  KCl:{dH:17.22,name:'potassium chloride',use:'salt substitute',who:'students, goggles'},
  NaCl:{dH:3.88,name:'sodium chloride',use:'table salt',who:'students, goggles'},
  NaOH:{dH:-44.51,name:'sodium hydroxide',use:'drain cleaner',who:'teacher demonstration only: corrosive to skin and eyes'},
  src:'crcSol'};
/* OpenStax's instant ice pack (Example 5.6) and neutralization (Example 5.5), as data */
const CUP={coldPack:{g:3.21,f:'NH4NO3',water:50.0,Ti:24.9,Tf:20.3},src:'os52'};
const NEUT={mL:50.0,M:1.00,Ti:22.0,Tf:28.9,perMol:-58,src:'os52'};

/* ---------- 10.4 exothermic and endothermic ---------- */
/* water's heating curve (OpenStax 10.3): J/(g·°C), kJ/mol, g/mol (course molar mass) */
const WATER={ice:2.09,water:4.184,steam:1.86,fus:6.01,vap:40.67,vap37:43.46,M:18.015,sweatL:1.5,src:'os103'};
WATER.fusG=WATER.fus*1000/WATER.M;WATER.vapG=WATER.vap*1000/WATER.M;
/* reactions with sourced ΔH (kJ per equation as written); eq in plain text with Unicode subscripts */
const RXN={
  methane:{eq:'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)',dH:-890.8,src:'os53'},
  hydrogen:{eq:'2H₂(g) + O₂(g) → 2H₂O(l)',dH:-571.6,src:'os53'},
  split:{eq:'2H₂O(l) → 2H₂(g) + O₂(g)',dH:571.6,src:'os53'},
  warmer:{eq:'4Fe(s) + 3O₂(g) → 2Fe₂O₃(s)',dH:-1648.4,src:'osG'},
  coldpack:{eq:'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)',dH:25.69,src:'crcSol'},
  melt:{eq:'H₂O(s) → H₂O(l)',dH:6.01,src:'os103'},
  photo:{eq:'6CO₂(g) + 6H₂O(l) → C₆H₁₂O₆(s) + 6O₂(g)',dH:2800,about:1,src:'os52'}};
/* everyday processes for the sorter: system, what the thermometer in the surroundings does, exo or endo */
const PROCESSES=[
  {k:'sweat',name:'Sweat evaporates from skin',sys:'the water of the sweat',t:'skin cools',endo:1},
  {k:'warmer',name:'An iron hand warmer is opened',sys:'the iron and oxygen reacting',t:'hands warm',endo:0},
  {k:'cold',name:'An instant cold pack is squeezed',sys:'ammonium nitrate dissolving',t:'pack cools',endo:1},
  {k:'gas',name:'Natural gas burns on a stove',sys:'methane and oxygen reacting',t:'pan warms',endo:0},
  {k:'dew',name:'Dew forms on a cold can',sys:'water vapor condensing',t:'can warms slightly',endo:0},
  {k:'ice',name:'Ice melts in a glass of tea',sys:'the ice',t:'tea cools',endo:1},
  {k:'freeze',name:'Water freezes in a tray',sys:'the water',t:'the freezer must remove heat',endo:0},
  {k:'photo',name:'A leaf makes sugar in sunlight',sys:'carbon dioxide and water reacting',t:'the energy comes from absorbed light, not from warm surroundings',endo:1,light:1}];

/* ---------- 10.5 thermochemical equations ---------- */
/* combustion, kJ per mole of fuel (OpenStax Table 5.2; propane NIST); products CO2(g) and H2O(l) */
const COMB={
  CH4:{name:'methane',dH:-890.8,eq:'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)',use:'natural gas',src:'os53'},
  C3H8:{name:'propane',dH:-2219.2,eq:'C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l)',use:'tank gas for grills and rural homes',src:'nistC3H8'},
  C8H18:{name:'isooctane',dH:-5465.5,eq:'C₈H₁₈(l) + 25/2 O₂(g) → 8CO₂(g) + 9H₂O(l)',use:'a model for gasoline',src:'os53'},
  C2H5OH:{name:'ethanol',dH:-1366.8,eq:'C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)',use:'blended into gasoline',src:'os53'},
  H2:{name:'hydrogen',dH:-285.8,eq:'H₂(g) + ½O₂(g) → H₂O(l)',use:'fuel cells and rockets',src:'os53'},
  C:{name:'carbon',dH:-393.5,eq:'C(s) + O₂(g) → CO₂(g)',use:'charcoal and coal, modeled as carbon',src:'os53'}};
const FUELS=['CH4','C3H8','C8H18','C2H5OH','H2','C'];
/* H2 to water vapor: ΔfH of H2O(g), −241.8 kJ/mol (NIST, CODATA −241.826) */
const H2GAS={dH:-241.8,eq:'H₂(g) + ½O₂(g) → H₂O(g)'};
/* Hess's law (Honors): C → CO → CO2, from Table 5.2 */
const HESS={CtoCO2:-393.5,COtoCO2:-283.0};HESS.CtoCO=HESS.CtoCO2-HESS.COtoCO2;

/* a temperature as a color for drawing: blue when cold, through purple, to red when hot, across lo..hi °C (clamped).
   Dark enough for white text, on the light and the dark page alike */
const tcol=(T,lo=0,hi=100)=>{const k=Math.max(0,Math.min(1,(T-lo)/(hi-lo))),A=[61,116,196],B=[214,69,65];return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`};
/* a number with a fixed count of decimals, thousands separators and a true minus sign: fx(-1234.5,1) -> '−1,234.5' */
const fx=(v,dp=0)=>{let s=(Math.round(v*Math.pow(10,dp))/Math.pow(10,dp)).toFixed(dp);if(/^-0(\.0+)?$/.test(s))s=s.slice(1);const neg=s[0]==='-';if(neg)s=s.slice(1);
  const[i,d]=s.split('.');return(neg?'−':'')+i.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(d!=null?'.'+d:'')};
/* a formula as HTML with subscripts: 'C3H8' -> 'C<sub>3</sub>H<sub>8</sub>' */
const F=f=>String(f).replace(/(\d+)/g,'<sub>$1</sub>');

U2.U10={SRC,SPEC,spec,tcol,fx,CAR,AC,RECORDS,LADDER,NORMALS,PIER,SOLH,CUP,NEUT,WATER,RXN,PROCESSES,COMB,FUELS,H2GAS,HESS,F};

/* ---------- the unit's CSS: injected once, before the page's own styles so a lesson can override it ---------- */
const STY=`
.chem{text-transform:none}
.u10sim .ctl{display:flex;flex-wrap:wrap;gap:.4em .8em;align-items:center;margin:.2em 0 .35em}
.u10sim .ros{display:flex;flex-wrap:wrap;gap:.35em .5em;margin:.35em 0;align-items:flex-start}
.u10sim .ros .ro.wide{flex-basis:100%}
.u10sim .ros .ro{flex:1 1 8.5em;min-width:8.5em}
.u10sim .ros .ro span{font-variant-numeric:tabular-nums}
.u10sim .simnote{font-size:.8em;color:var(--muted);margin:.3em 0 0}
.u10sim .u10wrap{flex-wrap:wrap}
.u10sim input[type=range]{width:9em;accent-color:var(--accent,#d1495b)}
.u10sim .rng{display:inline-flex;align-items:center;gap:.4em;font-size:.88em}
.u10sim .rng b{font-variant-numeric:tabular-nums;min-width:4.2em;display:inline-block}
.u10sim .sortgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(13em,1fr));gap:.45em;margin:.4em 0}
.u10sim .sortcard{border:1px solid var(--line);border-radius:8px;padding:.45em .55em;background:var(--paper);font-size:.9em}
.u10sim .sortcard p{margin:0 0 .35em}
.u10sim .sortcard .seg{font-size:.85em}
.u10sim .sortcard.ok{border-color:var(--ok)}
.u10sim .sortcard.no{border-color:var(--bad)}
.u10sim .sortcard small{display:block;color:var(--muted);margin-top:.3em}
/* a model whose detail needs room (.u10tall) starts taller, so the check after it moves to the next page */
main.book .pbody>[data-sim].u10tall .cv{min-height:300px}
/* a unit struck through where it cancels */
.cx{text-decoration:line-through;text-decoration-color:var(--bad);text-decoration-thickness:1.5px}`;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u10common')){const s=document.createElement('style');s.id='u10common';s.textContent=STY;document.head.prepend(s)}
})();
