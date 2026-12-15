/* ===== Unit 11 shared code: the unit's one copy of each data set, with its source, and the drawing helpers every lesson uses.
   Loaded after the kit's simkit, keepcase, elements, chem, the unit's nuclides.js (U2.NUCDATA, generated from the IAEA) and the
   nuc module (U2.nuc, the arithmetic). Lessons add their models in their own files.
   U2.U11  SRC; HL (half-lives of the teaching nuclides); SERIES (uranium-238 to lead-206); RAYS (alpha, beta, gamma); MED
           (isotopes in medicine); ENERGY (per mole and per kilogram); SUN; ERCOT; TXNUC; MODECOL, modeName; nucleus(), chart(),
           renderIso(). Every number a page prints is quoted from these or computed from them by U2.nuc. Values the research
           ledger (research/r11-facts.md) rejects are not here. ===== */
(function(){
const U2=window.U2;
const N=()=>U2.nuc;

/* ---------- sources, cited by key ---------- */
const SRC={
  iaea:'IAEA Nuclear Data Section, LiveChart of Nuclides (ENSDF half-lives and decay modes; AME2020 masses), data file of 2023-10-18',
  ox211:'OpenStax Chemistry 2e (2019), 21.1 Nuclear Structure and Stability',
  ox212:'OpenStax Chemistry 2e (2019), 21.2 Nuclear Equations',
  ox213:'OpenStax Chemistry 2e (2019), 21.3 Radioactive Decay',
  ox214:'OpenStax Chemistry 2e (2019), 21.4 Transmutation and Nuclear Energy',
  ox215:'OpenStax Chemistry 2e (2019), 21.5 Uses of Radioisotopes',
  ox53:'OpenStax Chemistry 2e (2019), 5.3 Enthalpy, Table 5.2',
  epa:'U.S. EPA, Radiation Basics',
  nrc:'U.S. NRC, Radiation Basics',
  wnaMed:'World Nuclear Association, Radioisotopes in Medicine',
  wnaPhys:'World Nuclear Association, Physics of Nuclear Energy',
  nci:'National Cancer Institute, Radiation Therapy to Treat Cancer',
  nasa:'NASA Science, Sun: Facts',
  iau:'IAU 2015 Resolution B3, nominal solar luminosity',
  ercot:'ERCOT Fact Sheet, December 2026',
  eia:'U.S. EIA, State Nuclear Profiles: Texas',
  bi209:'de Marcillac and others, Nature 422, 876-878 (2003)',
  be7:'Huh, Earth and Planetary Science Letters 171, 325 (1999); Liu and Huh, Earth and Planetary Science Letters 180, 163 (2000)',
  codata:'CODATA 2018 values of the constants',
  epaAm:'U.S. EPA, Radionuclide Basics: Americium-241',
  epaRadon:'U.S. EPA, Health Risk of Radon',
  nciRadon:'National Cancer Institute, Radon and Cancer'
};

/* ---------- half-lives (IAEA, ENSDF; N-13, Th-234 and Th-230 updated to the live IAEA values of December 2026), in the unit printed ----------
   C-14 uses OpenStax's 5,730 years, the textbook value; the 2020 evaluation is 5,700 ± 30. Tc-99m is the 142.7 keV level. */
const HL={
 'H-3':{A:3,Z:1,T:12.32,u:'years',mode:'b'},
 'C-14':{A:14,Z:6,T:5730,u:'years',mode:'b',note:'OpenStax value; IAEA 5,700 ± 30'},
 'N-13':{A:13,Z:7,T:9.958,u:'minutes',mode:'p'},
 'F-18':{A:18,Z:9,T:109.77,u:'minutes',mode:'p'},
 'Na-24':{A:24,Z:11,T:14.956,u:'hours',mode:'b'},
 'P-32':{A:32,Z:15,T:14.268,u:'days',mode:'b'},
 'K-40':{A:40,Z:19,T:1.248e9,u:'years',mode:'b'},
 'Co-60':{A:60,Z:27,T:5.271,u:'years',mode:'b'},
 'Sr-90':{A:90,Z:38,T:28.91,u:'years',mode:'b'},
 'Mo-99':{A:99,Z:42,T:65.924,u:'hours',mode:'b'},
 'Tc-99m':{A:99,Z:43,m:'m',T:6.0072,u:'hours',mode:'g'},
 'I-125':{A:125,Z:53,T:59.407,u:'days',mode:'ec'},
 'I-131':{A:131,Z:53,T:8.0252,u:'days',mode:'b'},
 'Cs-137':{A:137,Z:55,T:30.08,u:'years',mode:'b'},
 'Lu-177':{A:177,Z:71,T:6.6443,u:'days',mode:'b'},
 'Ir-192':{A:192,Z:77,T:73.829,u:'days',mode:'b'},
 'Ra-223':{A:223,Z:88,T:11.43,u:'days',mode:'a'},
 'Ra-226':{A:226,Z:88,T:1600,u:'years',mode:'a'},
 'Rn-222':{A:222,Z:86,T:3.8235,u:'days',mode:'a'},
 'Po-210':{A:210,Z:84,T:138.376,u:'days',mode:'a'},
 'U-235':{A:235,Z:92,T:7.04e8,u:'years',mode:'a'},
 'U-238':{A:238,Z:92,T:4.468e9,u:'years',mode:'a'},
 'Pu-239':{A:239,Z:94,T:24110,u:'years',mode:'a'},
 'Am-241':{A:241,Z:95,T:432.6,u:'years',mode:'a'},
 'Bi-209':{A:209,Z:83,T:2.01e19,u:'years',mode:'a'}
};

/* ---------- uranium-238 to lead-206: the main branch, 8 alpha and 6 beta-minus steps (IAEA; OpenStax 21.3) ----------
   [A, Z, metastable, mode of the step that leaves this nuclide, half-life text]. The minor branches (Po-218 beta, 0.02%;
   Bi-214 alpha, 0.021%) are left out, and the model says so. */
const SERIES=[[238,92,'','a','4.47 billion years'],[234,90,'','b','24.2 days'],[234,91,'m','b','1.16 minutes'],[234,92,'','a','245,500 years'],
 [230,90,'','a','75,600 years'],[226,88,'','a','1,600 years'],[222,86,'','a','3.82 days'],[218,84,'','a','3.10 minutes'],[214,82,'','b','27.1 minutes'],
 [214,83,'','b','19.7 minutes'],[214,84,'','a','163 microseconds'],[210,82,'','b','22.2 years'],[210,83,'','b','5.01 days'],[210,84,'','a','138 days'],
 [206,82,'','','stable']];

/* ---------- the three radiations (EPA and NRC, Radiation Basics; OpenStax 21.2) ---------- */
const RAYS={
 alpha:{name:'Alpha',sym:'α',what:'2 protons and 2 neutrons: a helium-4 nucleus',charge:'+2',mass:'about 4 u',
   stop:'a sheet of paper, the outer layer of skin, or a few inches of air',reach:'a few centimeters of air',
   inside:'dangerous if inhaled or swallowed; outside the body generally not'},
 beta:{name:'Beta',sym:'β',what:'a fast electron made in the nucleus',charge:'−1',mass:'about 1/1,836 of a proton’s mass',
   stop:'a thin sheet of metal or plastic, a layer of clothing, or a block of wood',reach:'a few feet of air; it can penetrate skin',
   inside:'harmful inside the body, and to skin and eyes'},
 gamma:{name:'Gamma',sym:'γ',what:'a photon of very high-energy light',charge:'0',mass:'0',
   stop:'only reduced: several inches of lead or a few feet of concrete',reach:'passes through the human body',
   inside:'reaches the whole body from outside it'}};

/* ---------- isotopes in medicine (WNA, Radioisotopes in Medicine; NCI; IAEA half-lives) ---------- */
const MED=[
 {k:'Tc-99m',use:'imaging',how:'gamma rays leave the body and reach a camera',what:'bone, heart and other organ scans; about 80% of nuclear-medicine procedures'},
 {k:'F-18',use:'imaging',how:'positrons, each making two gamma rays',what:'PET scans, mainly for cancer, as the sugar-like tracer FDG'},
 {k:'I-131',use:'therapy',how:'beta particles destroy the cells that take it up',what:'thyroid cancer and an overactive thyroid, swallowed as a capsule'},
 {k:'Lu-177',use:'therapy',how:'beta particles, carried to the tumor by a molecule that seeks it',what:'neuroendocrine tumors, given through a vein'},
 {k:'Ra-223',use:'therapy',how:'alpha particles, stopped within a tiny distance of bone',what:'prostate cancer that has spread to bone'},
 {k:'I-125',use:'therapy',how:'low-energy radiation from seeds placed in the tumor',what:'early prostate cancer: 40 to 100 permanent seeds'},
 {k:'Ir-192',use:'therapy',how:'gamma rays from a source placed near the tumor for a short time',what:'implants, especially in the head and breast'},
 {k:'Co-60',use:'therapy',how:'a beam of gamma rays from outside the body',what:'gamma knife and older beam machines; many beams now come from X-ray machines'}];

/* ---------- energy (OpenStax 5.3 and 21.4; WNA; computed from AME2020 masses via IAEA, CODATA 2018) ---------- */
const MASS={n:1.00866491595,H1:1.00782503190,H2:2.01410177784,H3:3.01604928132,He4:4.00260325413,U235:235.043928117,
 Ba141:140.914403653,Kr92:91.926173092,C12:12,e:0.000548579909};
const ENERGY={
 methaneKJmol:890.8, methaneMolarMass:16.04,
 fissionMeV:200, fissionTJkg:82, neutronsPerFission:2.5, u235Natural:0.7, enrichment:5,
 /* computed: */
 get splitLoss(){return MASS.U235+MASS.n-(MASS.Ba141+MASS.Kr92+3*MASS.n)},
 get dtLoss(){return MASS.H2+MASS.H3-(MASS.He4+MASS.n)},
 get methaneJkg(){return this.methaneKJmol*1000/(this.methaneMolarMass/1000)},
 get fissionJkg(){return this.fissionTJkg*1e12},
 get dtJkg(){const m=(MASS.H2+MASS.H3)*1e-3/N().NA;return N().mevOf(this.dtLoss)*N().MEV_J/m*(1)}
};

/* ---------- the Sun (NASA; IAU) ---------- */
const SUN={coreC:15e6,coreF:27e6,ageGy:4.6,L:3.828e26,get kgPerS(){return this.L/(N().C*N().C)}};

/* ---------- Texas: ERCOT region (ERCOT Fact Sheet, December 2026) and its two nuclear plants (EIA) ---------- */
const ERCOT={load:90,
 energy2025:[['Natural gas',41.1],['Wind',23.6],['Solar',13.9],['Coal',12.9],['Nuclear',8.6]],
 capacity2026:[['Natural gas',37.5],['Wind',22.4],['Solar',19.7],['Storage',8.6],['Coal',7.6],['Nuclear',2.9],['Hydro',0.3]],
 solarMW:43283};
const TXNUC=[{name:'Comanche Peak',near:'Glen Rose',county:'Somervell County',reactors:2},
 {name:'South Texas Project',near:'Bay City',county:'Matagorda County',reactors:2}];

/* ---------- decay-mode colors and names, one set for the whole unit ---------- */
const MODECOL={S:'--ink',b:'--neg',p:'--pos',a:'--gold',f:'--u11fis',n:'--neu',q:'--neu','?':'--line'};
const modeName={S:'stable',b:'beta-minus decay',p:'positron emission or electron capture',a:'alpha decay',f:'spontaneous fission',n:'neutron emission',q:'proton emission','?':'not known'};

/* ---------- drawing helpers (canvas) ---------- */
/* a nucleus as a packed cluster of Z protons and N neutrons, mixed evenly, in a disc of radius R */
function nucleus(x,cx,cy,Z,N,R,o={}){const n=Z+N;if(!n)return;const css=U2.css;const r=Math.max(2.2,Math.min(o.rb||14,R/Math.sqrt(n)*.92));
  const pts=[];for(let i=0;i<n;i++){const t=n===1?0:Math.sqrt((i+.5)/n)*(R-r),a=i*2.39996;pts.push([cx+t*Math.cos(a),cy+t*Math.sin(a)])}
  /* spread protons evenly through the list */
  const isP=[];let acc=0;for(let i=0;i<n;i++){acc+=Z/n;if(acc>=.5&&isP.filter(Boolean).length<Z){isP.push(true);acc-=1}else isP.push(false)}
  while(isP.filter(Boolean).length<Z){const k=isP.indexOf(false);isP[k]=true}
  pts.forEach(([px,py],i)=>{x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=css(isP[i]?'--pos':'--neu');x.fill();x.lineWidth=Math.max(.6,r*.12);x.strokeStyle=css('--paper');x.stroke()})}

/* the chart of nuclides as chemistry books draw the band of stability: protons Z across, neutrons N up (OpenStax 21.1).
   box {x0,y0,w,h}; o {zMax,nMax,stableOnly,line,step,nstep}. Returns {pz(Z), pn(N), cell}. */
function chart(x,box,o={}){const css=U2.css,F=U2.F,D=U2.NUCDATA;const zMax=o.zMax||92,nMax=o.nMax||150;
  const cell=Math.min(box.w/(zMax+1),box.h/(nMax+1));const pz=z=>box.x0+(z+.5)*cell,pn=n=>box.y0+box.h-(n+.5)*cell;
  x.fillStyle=css('--paper');x.fillRect(box.x0,box.y0+box.h-(nMax+1)*cell,(zMax+1)*cell,(nMax+1)*cell);
  for(let z=1;z<=zMax;z++){const row=D.CHART[z-1];if(!row)continue;for(let i=0;i<row[1].length;i++){const n=row[0]+i,c=row[1][i];if(n>nMax||c==='.')continue;
    if(o.stableOnly&&c!=='S')continue;x.fillStyle=css(MODECOL[c]||'--line');const s=Math.max(1,cell*(c==='S'?1:.86));x.fillRect(pz(z)-s/2,pn(n)-s/2,s,s)}}
  if(o.line!==false){x.strokeStyle=css('--muted');x.setLineDash([4,4]);x.lineWidth=1;x.beginPath();const m=Math.min(zMax,nMax);x.moveTo(pz(0),pn(0));x.lineTo(pz(m),pn(m));x.stroke();x.setLineDash([])}
  /* axes */
  x.strokeStyle=css('--ink');x.lineWidth=1.2;x.beginPath();x.moveTo(box.x0,box.y0+box.h-(nMax+1)*cell);x.lineTo(box.x0,box.y0+box.h);x.lineTo(box.x0+(zMax+1)*cell,box.y0+box.h);x.stroke();
  x.fillStyle=css('--muted');x.font=F(11,600);x.textAlign='center';x.textBaseline='top';
  const st=o.step||(zMax>60?20:zMax>24?10:5);for(let z=0;z<=zMax;z+=st)x.fillText(z,pz(z),box.y0+box.h+3);
  x.textAlign='right';x.textBaseline='middle';const sn=o.nstep||(nMax>60?20:nMax>24?10:5);for(let n=0;n<=nMax;n+=sn)x.fillText(n,box.x0-4,pn(n));
  return{pz,pn,cell,zMax,nMax}}

/* stacked nuclide notation in readings, missions and items: <span data-iso="238,92,U"></span> */
function renderIso(scope=document){scope.querySelectorAll('[data-iso]').forEach(s=>{if(s._iso)return;s._iso=1;const[A,Z,sym]=s.dataset.iso.split(',');s.innerHTML=N().isoHTML(A,Z.replace('-','−'),sym)})}

/* ---------- the unit's CSS (kept here so no kit module changes) ---------- */
const STY=`
:root{--u11fis:#7a4ea3}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--u11fis:#c6a4ee}}
:root[data-theme="dark"]{--u11fis:#c6a4ee}
.isn{display:inline-flex;align-items:center;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;vertical-align:middle;font-size:1.12em;margin:0 .08em}
.isn-az{display:inline-flex;flex-direction:column;align-items:flex-end;font-size:.56em;line-height:1.08;margin-right:.07em;font-weight:600}
.isn-s{font-weight:700}
.u11eq{font-size:1.1em;text-align:center;margin:.5em 0;line-height:2}
.u11sim .seg.u11wrap{flex-wrap:wrap;max-width:100%}
.u11sim .seg.u11wrap button{flex:1 0 auto}
.u11key{display:flex;flex-wrap:wrap;gap:.3em .9em;font-size:.82em;color:var(--muted);margin:.3em 0}
.u11key i{display:inline-block;width:.85em;height:.85em;border-radius:2px;vertical-align:-.1em;margin-right:.3em}
.u11tbl{width:100%;border-collapse:collapse;font-size:.88em}
.u11tbl th,.u11tbl td{border-bottom:1px solid var(--line);padding:.3em .4em;text-align:left;vertical-align:top}
.u11tbl tr.on td{background:var(--accent-soft)}
.u11picks{display:flex;flex-wrap:wrap;gap:.35em;margin:.3em 0}
.u11picks .btn{min-width:2.6em}
main.book .pbody>[data-sim].u11tall .cv{min-height:330px}
`;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u11common')){const s=document.createElement('style');s.id='u11common';s.textContent=STY;document.head.prepend(s)}
/* render nuclide notation once the page is built, and again when the missions controller redraws a case */
if(typeof document!=='undefined'&&document.addEventListener){const go=()=>{renderIso();const mb=document.getElementById('mbody');if(mb&&!mb._iso){mb._iso=1;new MutationObserver(()=>renderIso(mb)).observe(mb,{childList:true,subtree:true})}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0)}

/* nuclides.js holds the IAEA file of October 2023. The unit prints carbon-14 as OpenStax's 5,730 years (ledger, section 2)
   and nitrogen-13 at the IAEA value of December 2026. */
const BUILDFIX={'6-8':'5,730 years','7-6':'9.958 minutes'};
if(U2.NUCDATA&&U2.NUCDATA.BUILD)for(const[k,v]of Object.entries(BUILDFIX))if(U2.NUCDATA.BUILD[k])U2.NUCDATA.BUILD[k][1]=v;
U2.U11={SRC,HL,SERIES,RAYS,MED,MASS,ENERGY,SUN,ERCOT,TXNUC,MODECOL,modeName,nucleus,chart,renderIso,STY};
})();
