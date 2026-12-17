/* Unit 8 case file "Scale at the desalination plant". Briefing (custom, with the plant drawn as a flow diagram), six evidence
   files (cases) and a recommendation (custom claim, evidence and reasoning with no text box: students write the reasoning in
   their notebooks). Built like the Unit 7 case file; its pages have the missions controller with noCaseTab.
   Every number is computed here by U2.soln and U2.chem from the data in U2.U8.CASE, never typed. Real and cited: the plant
   (TWDB; El Paso Water), the brine (Tarquin 2011, Table 2.1, 2010 averages), the well water (MacHarg 2011, Table 6, July 2010),
   the pilot's runs and quotes (Tarquin 2011), gypsum's solubility (Hem 1985, p. 115) and its change with temperature (the
   WATEQ4F constants of Ball and Nordstrom 1991), potassium nitrate (the CRC rows of Lesson 8.3), the solubility rules
   (OpenStax Table 4.1, as Lesson 8.5). Fictional: the water-quality team, its memo and File 6's diluted reading.
   Science limits kept on the page:
   - Hem's two gypsum limits are for water with no other salts and with 2,500 mg/L of sodium plus chloride; the brine holds about
     9,500 mg/L, and Hem (p. 96) says more dissolved salt raises gypsum's solubility. So the page never says the brine at 35% is
     supersaturated: the pilot's runs locate the real limit between 35% and 48% (blueprint, section 14, teacher note).
   - The possible CaSO4 is set by the ion in short supply, a classroom model. The model uses the plant's brine as sampled.
   - Hem's 0.55 to 0.75 ratio is stated for ordinary waters up to a few thousand mg/L (p. 165); the page says so.
   - File 5's limits come from a fit to one data set (WATEQ4F). Data sets differ on the direction of so small a change, so the page
     asks for its size and says only that the limit barely moves.
   Answer checks: about ±0.5% (U2.soln.tol). File 5 takes ±0.05 percentage points, half a unit in the last place it prints. */
window.OBJ=Object.assign(window.OBJ||{},{
 "CF.1":{teks:"C.11(A), C.11(E)",t:"Describe how water holds the brine's ions apart, and calculate the molarity of each ion from its concentration in mg/L."},
 "CF.2":{teks:"C.11(B)",t:"Use the brine's conductivity to estimate its dissolved solids, and explain which dissolved substances a conductivity meter tracks."},
 "CF.3":{teks:"C.11(E), C.11(F)",t:"Use the concentration factor 1 ÷ (1 − r), a dilution run backward, to predict the brine's ions, and judge the model against measurements."},
 "CF.4":{teks:"C.11(B), C.11(D)",t:"Use the solubility rules to find the solid the brine can form, calculate the most calcium sulfate it can form at each recovery, and compare it with gypsum's solubility."},
 "CF.5":{teks:"C.11(C)",t:"Compare how temperature changes the solubility of gypsum and of potassium nitrate, and judge whether cooling can stop scale."},
 "CF.6":{teks:"C.11(F), C.11(E)",t:"Use M₁V₁ = M₂V₂ to find the brine's calcium from a diluted sample, and compare it with a prediction."},
 "CF.7":{teks:"C.11(A) to C.11(F)",t:"Write a claim, evidence and reasoning report from the evidence files, naming what they cannot show."}
});
(function(){
U2.soln.missions();
const S=U2.soln,C=U2.chem,U8=U2.U8,K=U8.CASE,NB='\u00a0';
const b=K.brine,f=K.feed,P=K.plant;
const R=(v,dp)=>C.round(v,dp),G3=(v,n=3)=>C.roundSig(v,n);
const mm=x=>C.molarMass(x).g;
/* thousands with commas, as the course writes 12,763 mg/L */
const th=s=>{const[a,c]=String(s).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(c!=null?'.'+c:'')};
const slip=(ans,tol,list)=>`<span class="sslip" hidden data-ans="${ans}" data-tol="${tol}" data-slips="${list.map(([v,k])=>v+':'+k).join('|')}"></span>`;
const num=o=>Object.assign({},o,{p:o.p+slip(o.ans,o.tol,o.slips),wrong:o.slips.map(x=>x[0])});
const tol=(v,dp)=>S.tol(v,dp);

/* ---------- the numbers ---------- */
const M=k=>S.mgLtoM(b[k],k);
const mCl=M('Cl'),mNa=M('Na'),mCa=M('Ca'),mSO4=M('SO4');
const ratio=b.TDS/b.EC,pred55=K.setPoint*ratio,siPct=b.SiO2/b.TDS*100;
const r48=K.run48,rat48=r48.brine.TDS/r48.brine.EC,ratF48=r48.feed.TDS/r48.feed.EC;
const CF=S.cf(P.recovery),caPred=f.Ca*CF,cf35=S.cf(.35),ca35=b.Ca*cf35;
const run74=K.runs[2],pred74=run74.fedTDS*S.cf(run74.r),off74=(pred74-run74.brineTDS)/pred74*100;
const cmp=['Ca','SO4','Cl','TDS'].map(k=>({k,pred:f[k]*CF,meas:b[k],pct:(f[k]*CF-b[k])/(f[k]*CF)*100}));
const most=r=>S.maxSalt('CaSO4',{'Ca2+':mCa*S.cf(r),'SO42-':mSO4*S.cf(r)}).g;
const g0=most(0),g35=most(.35),g48=most(.48),g74=most(.74),gCa=mCa*mm('CaSO4');
const lim=k=>S.mgLtoM(K.hemSO4[k],'SO4')*mm('CaSO4'),limP=lim('pure'),limS=lim('salty'),naCl=b.Na+b.Cl,naCl100=Math.round(naCl/100)*100;
/* File 5: the table prints gypsum's limit to 3 decimals and potassium nitrate to 1; the answers use the printed values */
const gy=t=>+R(U8.gypsum(t),3),gHot=gy(K.tank.hot),gCool=gy(K.tank.cooled),gRise=(gCool-gHot)/gHot*100;
const kn=t=>+R(S.at(U8.CURVES.KNO3,t),1),kHot=kn(K.tank.hot),kCool=kn(K.tank.cooled),kFall=(kHot-kCool)/kHot*100;
const s6=K.sample,M1=S.dilute({M2:s6.M2,V2:s6.V2,V1:s6.V1}),mg6=S.MtoMgL(M1,'Ca');
const overall=S.overall(P.recovery,.35),fresh=P.brineMgd*.35;

/* ---------- text ---------- */
const ideas=[['polar','Water’s polarity holds ions apart','<span class="ico">δ±</span>'],['elec','Electrolytes conduct','<span class="ico">µS</span>'],
  ['sat','Saturated and supersaturated','<span class="ico">sat</span>'],['temp','Solubility and temperature','<span class="ico">°C</span>'],
  ['rules','The solubility rules','<span class="ico">(s)</span>'],['molar','Molarity','<span class="ico">mol/L</span>'],['dil','Dilution','<span class="ico">M₁V₁</span>']];
const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const URL={tarquin:'https://www.twdb.texas.gov/innovativewater/desal/projects/elpaso/doc/elpaso_Final_Report_0711.pdf',
  usbr:'https://www.usbr.gov/research/dwpr/reportpdfs/Report%20159-Final%20with%20Appendices_508.pdf',
  macharg:'https://www.twdb.texas.gov/innovativewater/desal/projects/adc/doc/2011_09_adc_final_rpt.pdf',
  facts:'https://www.twdb.texas.gov/innovativewater/desal/facts.asp',brack:'https://www.twdb.texas.gov/publications/shells/doc/Desal_Brackish.pdf',
  future:'https://www.twdb.texas.gov/innovativewater/desal/doc/2024_TheFutureofDesalinationinTexas.pdf',
  worth:'https://www.twdb.texas.gov/innovativewater/desal/worthitssalt/doc/Worth_Its_Salt_Jan2014_KBH.pdf',
  epw:'https://www.epwater.org/our-water/water-resources/desalination',hem:'https://pubs.usgs.gov/wsp/wsp2254/pdf/wsp2254a.pdf',
  wateq:'https://pubs.usgs.gov/of/1991/0183/report.pdf',ox:'https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions'};
const MODEL='<p class="cfwarn"><b>A classroom model, not advice for running a plant.</b> The case is built on a published pilot study. The water-quality team, its memo and the diluted reading in File 6 are fictional; every other number is from the sources below.</p>';
const SOURCES=`<details class="src"><summary>Sources checked for this case file</summary><ul>
<li>The pilot study: ${A(URL.tarquin,'A. Tarquin, Continuous Flow Seawater RO System for Recovery of Silica-Saturated RO Concentrate, Texas Water Development Board contract 0704830769, University of Texas at El Paso (July 2011)')}. The brine's analysis is Table 2.1, "Characteristics of KBH concentrate", the averages for 2010 (EC in µS/cm, the rest in mg/L). The runs: section 5 and Tables 5.1 and 5.3; the changes that were tried: section 7; the conclusions: section 9. The same averages appear in ${A(URL.usbr,'U.S. Bureau of Reclamation, Desalination and Water Purification Research Report 159 (2012)')}, which gives the plant's brine as "about 3.5${NB}Mgal/d".</li>
<li>The plant's well water: ${A(URL.macharg,'J. MacHarg, Energy Optimization of Brackish Groundwater Reverse Osmosis Desalination, TWDB contract report 0804830845 (2011)')}, Table 6, "Updated feed water quality", from a sample of July 2010.</li>
<li>The plant: ${A(URL.facts,'TWDB, Desalination Facts')} ("went into production in August 2007", "approximately 27.5 million gallons per day"); ${A(URL.worth,'TWDB, Worth Its Salt: the Kay Bailey Hutchison Desalination Plant (2014)')} (15.0${NB}MGD of permeate and 12.5 of blend water; 16 production wells and 16 blend wells; injection "approximately 22 miles northeast of the plant site"); ${A(URL.epw,'El Paso Water, Desalination')} (the Hueco Bolson aquifer; "sand strainers, cartridge filters and anti-scalant"; five reverse osmosis trains).</li>
<li>Texas: ${A(URL.brack,'TWDB, Desalination: Brackish Groundwater (January 2025)')}: "more than 3.2 billion acre-feet of brackish groundwater in 12 of the state’s 31 major and minor aquifers", brackish meaning "between 1,000 and 10,000 milligrams per liter" of dissolved solids, and 43 plants that desalinate brackish groundwater; ${A(URL.future,'TWDB, The Future of Desalination in Texas (December 2024)')} gives the count as of August 2024.</li>
<li>Gypsum and conductivity: ${A(URL.hem,'J. D. Hem, Study and Interpretation of the Chemical Characteristics of Natural Water, USGS Water-Supply Paper 2254 (1985)')}: gypsum at 25${NB}°C, p.${NB}115; more dissolved salt raises its solubility, p.${NB}96; dissolved solids from conductance, p.${NB}165; silicon as "undissociated silicic acid", p.${NB}54. The change with temperature is computed from the constants for gypsum and anhydrite in ${A(URL.wateq,'J. W. Ball and D. K. Nordstrom, User’s Manual for WATEQ4F, USGS Open-File Report 91-183 (1991)')}, as a ratio to the value at 25${NB}°C.</li>
<li>The rules: ${A(URL.ox,'OpenStax Chemistry 2e, Table 4.1')}, as in Lesson 8.5. Potassium nitrate: the CRC Handbook rows used in Lesson 8.3.</li></ul>
<p>The water-quality team, its memo and File 6’s diluted reading are fictional. The case names no maker or supplier of membranes or chemicals.</p></details>`;

window.MISSIONS={order:['brief','files','rec'],noCaseTab:true,
brief:{title:'Briefing',sub:'Unit 8 case file · Scale at the desalination plant',intro:'Read the assignment, then open the six evidence files.',total:1,mount(el_,api){
  el_.innerHTML=`<article class="brief"><div class="memo"><p class="label">Assignment · Water-quality team</p>
  <h2>How far can the plant push its brine before scale forms?</h2>
  <p>You belong to a fictional water-quality team at the <b>Kay Bailey Hutchison Desalination Plant</b> in El Paso, which the Texas Water Development Board (TWDB) calls the largest inland desalination plant in the nation. It pumps salty, brackish groundwater from the Hueco Bolson aquifer and pushes it through reverse-osmosis membranes. About <b>${R(P.recovery*100,0)}%</b> of the water comes out fresh; the rest leaves as <b>brine</b>, which is piped about 22 miles northeast and injected deep underground.</p>
  <p>A University of Texas at El Paso pilot study for the TWDB (Tarquin, 2011) tried to turn part of that brine into fresh water too, with a second membrane stage. The more water a stage takes out, the more concentrated the brine it leaves. Your report must answer one question. <b>How much of the brine can a second stage recover before calcium sulfate crystallizes as scale on the membrane?</b> Six evidence files lead to the answer, and each uses one idea from Unit 8.</p>
  <ol class="files">${[['1','What is in the brine','C.11(A) C.11(E)'],['2','Reading the conductivity log','C.11(B)'],['3','How concentrated the brine gets','C.11(E) C.11(F)'],['4','Will gypsum form?','C.11(B) C.11(D)'],['5','Cooling the feed tank','C.11(C)'],['6','Checking a brine sample','C.11(F) C.11(E)']].map(([k,t,s])=>`<li><b>${k}</b><span>${t}</span><span class="tk">${s}</span></li>`).join('')}</ol>
  ${MODEL}
  <p class="end">End with a claim, evidence and reasoning under Recommendation, then write it in your notebook.</p></div>
  <aside class="facts"><p class="label">The plant, in brief</p><ul>
  <li><b>Since 2007.</b> It went into production in August 2007 (TWDB).</li>
  <li><b>How much.</b> A design capacity of ${P.mgd} million gallons a day: ${R(P.membrane,1)} from the membranes and ${R(P.blend,1)} of well water blended in, from ${P.wells} production wells and ${P.blendWells} blend wells (TWDB).</li>
  <li><b>The brine.</b> About ${P.brineMgd} million gallons a day (U.S. Bureau of Reclamation, 2012), injected into rock formations about 22 miles northeast of the plant (El Paso Water).</li>
  <li><b>Texas.</b> Brackish water holds 1,000 to 10,000${NB}mg/L of dissolved solids. Texas has more than 3.2 billion acre-feet of brackish groundwater in 12 of its 31 major and minor aquifers, and 43 municipal water plants desalinated brackish groundwater in August 2024 (TWDB, 2024 and 2025).</li></ul>
  <p class="simp">In short: membranes push fresh water out and leave the salts behind in less water. Push too far, and a salt crystallizes on the membrane. You will find how far is too far.</p></aside>
  <div class="cfplant" data-cf="plant"></div></article>
  <div class="cnav"><span></span><button class="btn primary" id="go" type="button">Open evidence file 1 →</button></div>${SOURCES}`;
  el_.querySelector('#go').onclick=()=>{api.done(1);api.next()}}},

files:{title:'Evidence files',sub:'Six files · one Unit 8 idea each',intro:'Complete each calculation, identify the Unit 8 idea the file asks about, then decide what the evidence shows.',
 pickLabel:'Unit 8 idea',pickTeks:'Unit 8',pickQ:'Which Unit 8 idea does this evidence file use?',picks:ideas,
 pickNo:'Not quite. Ask what the file’s calculations or its question turn on: water’s partial charges, ions that carry a current, a solution past its limit, temperature, the rules for which compounds dissolve, moles per liter, or the same moles in a new volume.',
 next:'All six files are closed, so write your report in the next tab.',cases:[
 {id:'cf1',obj:'CF.1',ctx:'The plant’s laboratory · the brine’s analysis',title:'File 1: What is in the brine',
  ev:`<p>The pilot study reports the plant’s brine as averages for 2010, in milligrams per liter of brine.</p>
  <table class="dt num"><tr><th>Dissolved substance</th><th>mg/L</th></tr><tr><td>Sodium, Na⁺</td><td>${th(b.Na)}</td></tr><tr><td>Chloride, Cl⁻</td><td>${th(b.Cl)}</td></tr><tr><td>Calcium, Ca²⁺</td><td>${b.Ca}</td></tr><tr><td>Sulfate, SO₄²⁻</td><td>${th(b.SO4)}</td></tr><tr><td>Magnesium, Mg²⁺</td><td>${b.Mg}</td></tr><tr><td>Silica, reported as SiO₂</td><td>${b.SiO2}</td></tr><tr><td>All dissolved solids</td><td>${th(b.TDS)}</td></tr></table>
  <div class="cf3d" data-cf="ions"></div>
  <p class="xs">Molar masses: Na 22.99, Cl 35.45, Ca 40.08 g/mol; sulfate, SO₄²⁻, 96.06 g/mol. An ion’s molar mass is its atom’s: the missing or extra electrons have almost no mass.</p>`,
  num:[num({p:'The molarity of chloride ions in the brine',unit:'M',ans:mCl,tol:tol(mCl),slips:[[b.Cl/mm('Cl'),'mg'],[b.Cl/1000/mm('Na'),'mmion']],
    why:`${th(b.Cl)}${NB}mg = ${R(b.Cl/1000,3)}${NB}g, and ${R(b.Cl/1000,3)}${NB}g ÷ 35.45${NB}g/mol = ${R(mCl,3)}${NB}mol in each liter: ${R(mCl,3)}${NB}M.`,
    hint:'Not yet. Change milligrams to grams, then divide by the molar mass of chlorine. The answer is moles in each liter.'}),
   num({p:'The molarity of sodium ions',unit:'M',ans:mNa,tol:tol(mNa),slips:[[b.Na/mm('Na'),'mg'],[b.Na/1000/mm('Cl'),'mmion']],
    why:`${R(b.Na/1000,3)}${NB}g ÷ 22.99${NB}g/mol = ${R(mNa,3)}${NB}M.`,hint:'Not yet. Change 3,412 mg to grams, then divide by the molar mass of sodium.'}),
   num({p:'The molarity of calcium ions',unit:'M',ans:mCa,tol:tol(mCa),slips:[[b.Ca/mm('Ca'),'mg'],[b.Ca/1000/mm('CaSO4'),'mmion']],
    why:`${R(b.Ca/1000,3)}${NB}g ÷ 40.08${NB}g/mol = ${G3(mCa)}${NB}M.`,hint:'Not yet. Change 722 mg to grams, then divide by the molar mass of calcium.'})],
  pick:{q:'Which Unit 8 idea explains how the water in the model holds these ions apart?',ans:'polar',why:'Correct. Water’s O end is partly negative and its H ends partly positive, so its molecules turn their O ends toward a cation and an H end toward an anion.'},
  q:'A teammate says the brine is mostly calcium sulfate. What do the numbers say?',opts:[
   [`Sodium and chloride far outnumber the rest: about ${R(mNa/mCa,0)} Na⁺ ions for each Ca²⁺ ion, and about ${R(mCl/mSO4,0)} Cl⁻ ions for each SO₄²⁻ ion.`,1,'Correct. Molarity counts particles, so it compares ions fairly. Water’s partial charges hold every one of these ions apart: the O ends face the cations and the H ends face the anions, as in the model.'],
   ['Calcium sulfate is most of it by count, because Ca²⁺ and SO₄²⁻ each carry a charge of 2 while Na⁺ and Cl⁻ carry only 1.',0,`Charge does not count particles. In moles per liter, sodium is ${R(mNa/mCa,0)} times calcium and chloride ${R(mCl/mSO4,0)} times sulfate.`],
   ['Calcium sulfate is most of it, because calcium and sulfate ions are heavier than sodium and chloride ions, so they make up more of the mass.',0,`Heavier ions mean fewer of them in each gram, and by mass the table shows ${th(b.Cl)}${NB}mg/L of chloride against ${th(b.SO4)} of sulfate. Molarity counts the particles.`]]},

 {id:'cf2',obj:'CF.2',ctx:'The control room · the conductivity log',title:'File 2: Reading the conductivity log',
  ev:`<p>A conductivity meter logs the brine all day, but a full analysis takes a laboratory. The 2010 averages give both: the brine conducted <b>${th(b.EC)}${NB}µS/cm</b> and held <b>${th(b.TDS)}${NB}mg/L</b> of dissolved solids. The pilot held its feed tank at a set conductivity: <b>${th(K.setPoint)}${NB}µS/cm</b> in its 74% run. The tank also takes back the brine leaving the membrane, and the report says the tank was kept at the same concentration as that final brine.</p>
  <p>The U.S. Geological Survey (Hem, 1985) gives a rule of thumb: dissolved solids in mg/L are generally 0.55 to 0.75 times the conductivity in µS/cm, "for waters of ordinary composition, up to dissolved-solids concentrations as high as a few thousand milligrams per liter". The brine is saltier than that.</p>
  <div class="cfchart" data-cf="cond"></div>
  <p class="xs">Silica is reported as SiO₂, but Hem notes that silicon "is generally present in water as undissociated silicic acid". The brine held ${b.SiO2}${NB}mg/L of it.</p>`,
  num:[num({p:'Dissolved solids per unit of conductivity in the 2010 brine (mg/L for each µS/cm)',unit:'',ans:ratio,tol:tol(ratio,3),slips:[[b.EC/b.TDS,'ratio']],
    why:`${th(b.TDS)} ÷ ${th(b.EC)} = ${R(ratio,3)}. The pilot’s own brine in its 48% run gave ${R(rat48,3)}, so the ratio shifts a little from one water to another.`,hint:'Not yet. Divide the dissolved solids by the conductivity.'}),
   num({p:`The dissolved solids that ratio predicts at the 74% run’s set point, ${th(K.setPoint)}${NB}µS/cm`,unit:'mg/L',ans:pred55,tol:tol(pred55),slips:[[K.setPoint/ratio,'ratio']],
    why:`${th(K.setPoint)} × ${R(ratio,3)} = ${th(G3(pred55))}${NB}mg/L. The report estimates about ${th(K.setPointReport)}, and the laboratory measured ${th(K.setPointLab)}${NB}mg/L in that run’s final brine, a rough cross-check: the ratio held for this water, though the brine is outside the range Hem states it for.`,hint:'Not yet. Multiply the set point by the ratio you found.'}),
   num({p:'Silica as a percent of the dissolved solids',unit:'%',ans:siPct,tol:tol(siPct),slips:[[b.TDS/b.SiO2,'ratio']],
    why:`${b.SiO2} ÷ ${th(b.TDS)} × 100 = ${R(siPct,2)}%.`,hint:'Not yet. Divide the silica by all the dissolved solids, then multiply by 100.'})],
  pick:{q:'Which Unit 8 idea explains why a meter can stand in for a laboratory here?',ans:'elec',why:'Correct. The dissolved ions carry the current, so the reading rises with the ions in the water.'},
  q:'The plant’s engineer asks whether the conductivity log also tracks the silica. What should you answer?',opts:[
   ['Hardly at all: silica is silicic acid, molecules with no charge, like sugar in Lesson 8.2, so the log follows the ions.',1,'Correct. A meter senses ions. Silica can rise or fall with almost no change in the reading, so it needs its own test.'],
   ['Yes: every substance dissolved in the brine adds to its conductivity, in proportion to its mass in milligrams per liter of brine.',0,'Only ions carry a current. Sugar in Lesson 8.2 dissolved without raising the reading; silicic acid is the same kind of solute.'],
   ['Yes, because silica is reported as SiO₂, an ionic compound that splits into Si⁴⁺ and O²⁻ ions in water.',0,'SiO₂ is only the way the amount is reported. In water silicon is "undissociated silicic acid", molecules without a charge.']]},

 {id:'cf3',obj:'CF.3',ctx:'The membranes · a model of the brine',title:'File 3: How concentrated the brine gets',
  ev:`<p>A model: if the membranes let no salt through, they take water away and leave every dissolved substance in what is left. Recovering a fraction r of the water as fresh water multiplies each concentration by the <b>concentration factor</b> 1 ÷ (1 − r).</p>
  <p>The plant recovers ${R(P.recovery*100,0)}% of its water. A TWDB study sampled the plant’s well water in July 2010 (MacHarg, 2011); the brine’s values are the averages for all of 2010 (Tarquin, 2011).</p>
  <table class="dt num"><tr><th>mg/L</th><th>Well water, July 2010</th><th>Brine, 2010 average</th></tr>${cmp.map(x=>`<tr><td>${{Ca:'Calcium',SO4:'Sulfate',Cl:'Chloride',TDS:'All dissolved solids'}[x.k]}</td><td>${th(f[x.k])}</td><td>${th(b[x.k])}</td></tr>`).join('')}</table>
  <p>For the pilot’s 74% run, the report gives both sides: ${th(run74.fedTDS)}${NB}mg/L of dissolved solids in the plant’s brine fed into the pilot, ${th(run74.brineTDS)}${NB}mg/L in the brine that left, and ${run74.permeateTDS}${NB}mg/L in its fresh water.</p>`,
  num:[num({p:`The concentration factor at the plant’s ${R(P.recovery*100,0)}% recovery`,unit:'×',ans:CF,tol:tol(CF,2),slips:[[P.recovery,'recovery']],
    why:`1 ÷ (1 − 0.80) = 1 ÷ 0.20 = ${R(CF,2)}. Five liters of well water leave one liter of brine with all their salt.`,hint:'Not yet. Subtract the recovery, as a decimal, from 1, then divide 1 by the result.'}),
   num({p:'The calcium the model predicts in the brine, from the well water',unit:'mg/L',ans:caPred,tol:tol(caPred),slips:[[f.Ca*P.recovery,'recovery']],
    why:`${f.Ca} × ${R(CF,2)} = ${caPred}${NB}mg/L. The 2010 average is ${b.Ca}, ${R(cmp[0].pct,1)}% lower.`,hint:'Not yet. Multiply the calcium in the well water by the concentration factor.'}),
   num({p:`A second stage recovers 35% of the brine. Starting from the brine’s measured ${b.Ca}${NB}mg/L, what calcium does the model predict in the second stage’s brine?`,unit:'mg/L',ans:ca35,tol:tol(ca35),slips:[[b.Ca*.35,'recovery']],
    why:`1 ÷ (1 − 0.35) = ${R(cf35,3)}, and ${b.Ca} × ${R(cf35,3)} = ${th(R(ca35,0))}${NB}mg/L, or ${G3(S.mgLtoM(ca35,'Ca'))}${NB}M.`,hint:'Not yet. Find the concentration factor for r = 0.35, then multiply the brine’s 722 mg/L by it.'})],
  pick:{q:'The factor 1 ÷ (1 − r) comes from which Unit 8 idea, run backward?',ans:'dil',why:'Correct. Taking water away keeps the moles of each solute, as a dilution does: M₂ = M₁V₁ ÷ V₂, with V₂ = (1 − r)V₁.'},
  q:`From the July sample, the brine’s sulfate comes out ${R(cmp[1].pct,0)}% below the model and its chloride ${R(cmp[2].pct,0)}% below. How should the team judge the model?`,opts:[
   [`The July sample is one day and the brine a year’s average, so test it within one run: in the 74% run the brine is ${R(off74,0)}% below the model.`,1,`Correct. A fair test compares the water in and out of the same run: the model gives ${th(G3(pred74))}${NB}mg/L against the ${th(run74.brineTDS)} measured. The run’s fresh water held ${run74.permeateTDS}${NB}mg/L, so some salt does pass the membrane, and the model overstates the brine a little. For scale, that errs on the safe side.`],
   ['Calcium shows the model is exact. The sulfate and chloride numbers must be mistakes made in the laboratory, so the team can set them aside.',0,'One good match cannot outvote three poor ones. The samples were taken at different times, so none of the four is a fair test.'],
   ['The model fails because a membrane makes new salt as it pushes the water through, so the brine holds more than the well water brought.',0,'A membrane makes no salt. The brine was lower than the model in every row, not higher.']]},

 {id:'cf4',obj:'CF.4',ctx:'The pilot · the second stage',title:'File 4: Will gypsum form?',
  ev:`<p>Most compounds in the brine dissolve well. Here is calcium sulfate in the table of Lesson 8.5:</p>
  <div data-sim="rulesTable" data-cat="Ca2+" data-an="SO42-"></div>
  <p>Calcium sulfate crystallizes from water as gypsum, CaSO₄·2H₂O. The most CaSO₄ the brine can form is set by the ion that runs out first. Molar masses: SO₄²⁻ 96.06, CaSO₄ 136.13 g/mol. The U.S. Geological Survey calculates gypsum’s limit at 25${NB}°C (Hem, 1985) as about 1,480${NB}mg/L of sulfate in water with no sodium or chloride, which is ${R(limP,2)}${NB}g/L of CaSO₄, and 1,800${NB}mg/L, or ${R(limS,2)}${NB}g/L, in water that also holds ${th(K.hemNaCl)}${NB}mg/L of sodium plus chloride. Hem adds (p.${NB}96) that "as the amount of other solutes increases, the solubility of gypsum will tend to increase". Those limits are for equal amounts of calcium and sulfate; this brine has extra calcium, which works the other way, so comparing with them is rough. This brine holds about ${th(naCl100)}${NB}mg/L of sodium plus chloride.</p>
  <div class="cfchart" data-cf="gyp"></div>
  <p>The pilot’s runs (Tarquin, 2011): at <b>35%</b> it ran almost continuously for 7 days, "the highest recovery for which no pressure increase was observed". At <b>48%</b> the pressure reached 800${NB}psi before the end of the second day, and the system shut down; wet chemical analysis and x-ray diffraction showed the solid in the tank was calcium sulfate. At <b>74%</b> the pressure held for only 3 hours, then climbed until the system shut down. The report sums up: "calcium sulfate precipitated in the feed tank at all recoveries above 35%", and "Silica precipitation was never a problem during this pilot study." Raising the antiscalant from 4 to 20${NB}mg/L did not help: "precipitation occurred again within two days." The report proposes a single-pass design, which sends the brine out of the membrane before crystals have time to start.</p>`,
  num:[num({p:'The most CaSO₄ the brine can form, in g/L, before any second stage',unit:'g/L',ans:g0,tol:tol(g0,2),slips:[[gCa,'excess']],
    why:`Sulfate is ${G3(mSO4)}${NB}M and calcium ${G3(mCa)}${NB}M, so sulfate runs out first: ${G3(mSO4)}${NB}mol/L × 136.13${NB}g/mol = ${R(g0,2)}${NB}g/L.`,hint:'Not yet. Find the molarity of sulfate (96.06 g/mol) and of calcium, take the smaller, and multiply by the molar mass of CaSO₄, 136.13 g/mol.'}),
   num({p:'The most CaSO₄ in the brine of a second stage at 35%',unit:'g/L',ans:g35,tol:tol(g35,2),slips:[[g0*.35,'recovery'],[gCa*cf35,'excess']],
    why:`${R(g0,2)} × ${R(cf35,3)} = ${R(g35,2)}${NB}g/L.`,hint:'Not yet. Multiply the CaSO₄ the brine can form by the concentration factor for r = 0.35.'}),
   num({p:'The same at 48%',unit:'g/L',ans:g48,tol:tol(g48,2),slips:[[g0*.48,'recovery'],[gCa*S.cf(.48),'excess']],
    why:`1 ÷ (1 − 0.48) = ${R(S.cf(.48),3)}, and ${R(g0,2)} × ${R(S.cf(.48),3)} = ${R(g48,2)}${NB}g/L. At 74% it would be ${R(g74,2)}${NB}g/L.`,hint:'Not yet. Use the concentration factor for r = 0.48.'})],
  pick:{q:'Which Unit 8 idea picks calcium sulfate as the solid to watch?',ans:'rules',why:'Correct. Sulfates dissolve, but calcium is one of the exceptions, so calcium sulfate is the compound that can crystallize.'},
  q:'The 48% brine ran more than a day before the membrane fouled. Why not at once?',opts:[
   ['A solution past its limit can stay clear for a while before crystals start; then each crystal seeds more, like the hand warmer in Lesson 8.3.',1,'Correct. The report calls that wait the induction period, and proposes a design that sends the brine out before it ends. Its batch system worked that way, with each batch dumped before crystals formed.'],
   ['The brine was below gypsum’s limit, and the solid that fouled the membrane was silica, which builds up much more slowly than calcium sulfate.',0,'The pilot found calcium sulfate by x-ray diffraction, and the report says silica "was never a problem".'],
   ['The antiscalant held the crystals back for a day, so adding more of it would have held them back for as long as the plant needed.',0,'Raising the antiscalant from 4 to 20 mg/L did not help: precipitation occurred again within two days.']]},

 {id:'cf5',obj:'CF.5',ctx:'The pilot · the feed tank',title:'File 5: Cooling the feed tank',
  ev:`<p>In runs above 50%, the pilot’s feed tank reached <b>${K.tank.hot}${NB}°C</b>. The report reasoned that "the solubility of calcium sulfate decreases with increasing temperature", so a heat exchanger was added to keep the tank below <b>${K.tank.cooled}${NB}°C</b>. "However, precipitation occurred again in day two."</p>
  <table class="dt num"><tr><th>Temperature</th><th>Gypsum’s limit, g/L of CaSO₄</th><th>Potassium nitrate, g per 100 g of water</th></tr>${[...K.tankT].map(t=>`<tr><td>${t}${NB}°C</td><td>${R(U8.gypsum(t),3)}</td><td>${R(S.at(U8.CURVES.KNO3,t),1)}</td></tr>`).join('')}</table>
  <div class="cfpair"><div class="cfchart" data-cf="tgyp"></div><div class="cfchart" data-cf="tkno"></div></div>
  <p class="xs">Gypsum’s limit is for water with no sodium or chloride, from Hem’s 25${NB}°C value and a fit to the U.S. Geological Survey’s WATEQ4F constants (Ball and Nordstrom, 1991). The fit is an approximation: data sets differ on which way so small a change goes, and what matters here is its size. Hem notes (p.${NB}96) that temperature "is less important for gypsum" than for calcium carbonate. Potassium nitrate is read from the curve of Lesson 8.3. By the same WATEQ4F constants, anhydrite, calcium sulfate with no water in its crystals, does become less soluble as it warms.</p>`,
  num:[num({p:`By the table, by what percent does gypsum’s limit change when the tank is cooled from ${K.tank.hot}${NB}°C to ${K.tank.cooled}${NB}°C? (Give the size of the change.)`,unit:'%',ans:gRise,tol:.05,slips:[[gCool-gHot,'pct']],
    why:`(${R(gCool,3)} − ${R(gHot,3)}) ÷ ${R(gHot,3)} × 100 = ${R(gRise,1)}%.`,hint:'Not yet. Subtract the limit at 39 °C from the limit at 26 °C, divide by the limit at 39 °C, and multiply by 100.'}),
   num({p:'By what percent does potassium nitrate’s solubility fall over the same cooling?',unit:'%',ans:kFall,tol:tol(kFall,1),slips:[[kHot-kCool,'pct'],[(kHot-kCool)/kCool*100,'base']],
    why:`(${R(kHot,1)} − ${R(kCool,1)}) ÷ ${R(kHot,1)} × 100 = ${R(kFall,1)}%.`,hint:'Not yet. Subtract the value at 26 °C from the value at 39 °C, divide by the value at 39 °C, and multiply by 100.'})],
  pick:{q:'Which Unit 8 idea does this file test?',ans:'temp',why:'Correct. The file compares how much the solubility of two solids changes with temperature.'},
  q:'Could a colder feed tank have stopped the scale?',opts:[
   [`No: gypsum’s limit barely moves between ${K.tank.cooled} and ${K.tank.hot}${NB}°C, and with its tank cooled the pilot still fouled on the second day.`,1,'Correct. Temperature matters a great deal for a solid with a steep curve, such as potassium nitrate, and very little for gypsum, whose curve is nearly flat.'],
   ['Yes: the report says calcium sulfate is less soluble when hot, so cooling the tank to 26 °C would keep all of it dissolved.',0,'Whichever way the change goes, it is under 2% by this table. The pilot tried cooling, and precipitation occurred again on the second day.'],
   ['No, because cooling makes every dissolved solid crystallize, as it makes potassium nitrate crystallize from a cooled solution.',0,'Not every solid crystallizes on cooling, and gypsum’s limit barely moves with temperature at all. The problem is that the change is tiny.']]},

 {id:'cf6',obj:'CF.6',ctx:'The pilot · a fictional sample',title:'File 6: Checking a brine sample',
  ev:`<p>A team member took brine from the pilot’s 35% run. The calcium test works only on dilute water, so the sample was diluted from <b>${R(s6.V1,2)}${NB}mL</b> of brine to <b>${R(s6.V2,1)}${NB}mL</b> in a volumetric flask. The diluted sample read <b>${s6.M2}${NB}M</b> calcium. (The team and this reading are fictional.)</p>
  <p>File 3’s model predicts ${th(R(ca35,0))}${NB}mg/L of calcium in that brine if no salt passes the membrane and none crystallizes. Molar mass of Ca: 40.08${NB}g/mol.</p>`,
  num:[num({p:'The calcium molarity of the brine itself',unit:'M',ans:M1,tol:tol(M1),slips:[[s6.M2*s6.V1/s6.V2,'inverse'],[s6.M2*(s6.V2-s6.V1)/s6.V1,'added']],
    why:`M₁ = M₂V₂ ÷ V₁ = ${s6.M2} × ${R(s6.V2,1)} ÷ ${R(s6.V1,2)} = ${G3(M1,4)}${NB}M.`,hint:'Not yet. Use M₁V₁ = M₂V₂ and solve for M₁, the brine before it was diluted. It must be larger than the diluted reading.'}),
   num({p:'The same calcium in mg/L',unit:'mg/L',ans:mg6,tol:tol(mg6),slips:[[M1*mm('CaSO4')*1000,'mmion']],
    why:`${G3(M1,4)}${NB}mol/L × 40.08${NB}g/mol = ${R(M1*mm('Ca'),3)}${NB}g/L = ${th(R(mg6,0))}${NB}mg/L.`,hint:'Not yet. Multiply the molarity by the molar mass of calcium, then change grams to milligrams.'})],
  pick:{q:'What did the dilution keep the same?',ans:'mol',opts:[['M','The molarity of calcium',''],['mol','The moles of calcium',''],['V','The volume of the sample','']],
    why:'Correct. Water was added, so the volume and the molarity changed, but the calcium ions in the sample did not.',no:'Not quite. Adding water spreads the same ions through a larger volume. Which quantity cannot change?'},
  q:'Does the sample show that gypsum had already crystallized in the 35% brine?',opts:[
   [`No: it sits a few percent below the model, about what salt slipping through the membrane explains (File 3), and the pilot saw no rise in pressure at 35%.`,1,`Correct. The brine held ${th(R(mg6,0))}${NB}mg/L, ${R((ca35-mg6)/ca35*100,0)}% below the model’s ${th(R(ca35,0))}. One sample cannot rule out a little crystallizing, so the team would keep testing.`],
   [`Yes: the diluted sample read only ${s6.M2}${NB}M, far below the 0.0180${NB}M of calcium that File 1 found in the plant’s brine.`,0,'The diluted reading must be scaled back up by 250.0 ÷ 10.00 before it is compared with any brine.'],
   ['Yes: at 35% the brine can form more calcium sulfate than either of Hem’s limits (File 4), so crystals must have formed and taken calcium out.',0,'Hem’s limits were calculated for water much less salty than this brine, so being past them does not mean crystals formed. The calcium reading is only a few percent below the model.']]}
]},

rec:{title:'Recommendation',sub:'Claim · evidence · reasoning',intro:'Write the team’s report by choosing a claim and the evidence that supports it. Then decide what the files cannot show, and write your reasoning in your notebook.',total:1,mount(el_,api){
  const St=api.store,d=Object.assign({claim:'',ev:[],lim:[]},St.get('rec8',{}));const save=()=>St.set('rec8',d);
  const claims=[['anti48','Run the second stage at 48% and keep raising the antiscalant until the calcium sulfate in the brine stays dissolved.'],
   ['run35',`Run a second stage at about 35% of the brine, where the pilot ran 7 days with no rise in pressure; the plant’s recovery rises from ${R(P.recovery*100,0)}% to ${R(overall*100,0)}%.`],
   ['cool74','Cool the feed tank below 26 °C and run the second stage at 74%, the recovery that turns the most brine into fresh water.'],
   ['single','Before pushing past 35%, test the single-pass design the report proposes, which sends the brine out before crystals have time to start.']];
  const EV=[['cf1','File 1',`Sodium and chloride far outnumber calcium and sulfate; calcium is ${G3(mCa)}${NB}M.`],
   ['cf2','File 2',`Dissolved solids are about ${R(ratio,2)}${NB}mg/L for each µS/cm of conductivity; silica, uncharged, is about 1% of them.`],
   ['cf3','File 3',`Each stage concentrates the brine by 1 ÷ (1 − r): ${R(cf35,2)} times at 35%. The model runs a few percent high.`],
   ['cf4','File 4',`The brine can form ${R(g35,2)}${NB}g/L of CaSO₄ at 35% and ${R(g48,2)} at 48%. The pilot ran 7 days at 35% and fouled within two days at 48%.`],
   ['cf5','File 5','Cooling from 39 to 26 °C changes gypsum’s limit by under 2%; the cooled pilot still fouled.'],
   ['cf6','File 6',`A fictional sample from the 35% run held ${th(R(mg6,0))}${NB}mg/L of calcium, a few percent below the model.`]];
  const LIM=[['life','How long the membranes last at 35% beyond the 7-day run',1],['cost','What a second stage costs in energy and equipment',1],
   ['scale','Whether a pilot’s result holds in a full-size plant',1],['exact','Gypsum’s exact solubility in water as salty as this brine',1],
   ['above','Whether calcium sulfate formed in the pilot’s 48% and 74% runs',0,'File 4 settles it: in this pilot, calcium sulfate precipitated in the feed tank at all recoveries above 35%.'],
   ['cool','Whether cooling the feed tank stops the scale',0,'File 5 settles it: gypsum’s limit hardly changes, and the cooled pilot fouled again.']];
  const SAMPLE=`I recommend running a second stage at about 35% of the brine, and testing a single-pass design before going further. The membranes take water away and leave the salts, so each stage concentrates the brine by 1 ÷ (1 − r) (File 3). The solubility rules flag calcium sulfate (File 4), and sulfate runs out first, so the brine can form ${R(g0,2)}${NB}g/L of CaSO₄, ${R(g35,2)} at 35% and ${R(g48,2)} at 48%. Gypsum’s limits calculated for less salty water are lower than the 35% and 48% values, but this brine is saltier, so its own limit is probably higher; the pilot’s runs show where it lies. At 35% the pilot ran 7 days with no rise in pressure, and a sample (fictional, File 6) held calcium within a few percent of the model. At 48% calcium sulfate fouled the membrane within two days, more antiscalant did not stop it, and cooling the tank cannot help, because gypsum’s limit barely moves with temperature (File 5). At 35% the plant would recover ${R(overall*100,0)}% of its water instead of ${R(P.recovery*100,0)}%, turning about ${R(fresh,1)} of the ${P.brineMgd} million gallons of brine a day into fresh water. These files cannot show how long the membranes last beyond 7 days, what the stage costs, whether a pilot’s result holds at full size, or gypsum’s exact limit in this brine.`;
  el_.innerHTML=`<article class="cer"><section><p class="label">1 · Claim</p><div class="claims">${claims.map(([k,t])=>`<button class="btn" type="button" data-c="${k}" aria-pressed="${d.claim===k}">${t}</button>`).join('')}</div>
  <div class="cnote"><p class="label">The plant’s engineer asks</p><p>"How far should a second stage push the brine?"</p><p>A strong claim uses the files. Say what the brine can form at each recovery, what the pilot’s runs showed, and what the files cannot show.</p></div>${MODEL}</section>
  <section><p class="label">2 · Evidence (choose at least three)</p><div class="evs" id="evs">${EV.map(([k,f_,t])=>`<label><input type="checkbox" value="${k}" ${d.ev.includes(k)?'checked':''}><span><b>${f_}.</b> ${t}</span></label>`).join('')}</div></section>
  <section class="wide"><p class="label">3 · What can these files not show? (choose all that apply)</p><div class="evs lims" id="lims">${LIM.map(([k,t])=>`<label><input type="checkbox" value="${k}" ${d.lim.includes(k)?'checked':''}><span>${t}</span></label>`).join('')}</div></section>
  <section class="wide"><p class="label">4 · Reasoning (write it in your notebook)</p>
  <div class="cfchart" data-cf="gyp"></div>
  <div class="starters"><span>I recommend that a second stage…</span><span>The ion that runs out first is…, so the brine can form…</span><span>The pilot’s runs show that…</span><span>These files cannot show…, so…</span></div>
  <div class="wb"><span class="label">Word bank</span> <span>concentration factor</span><span>molarity</span><span>solubility</span><span>saturated</span><span>supersaturated</span><span>crystallize</span><span>evidence</span></div>
  <div class="row"><button class="btn primary" id="ck" type="button">Check my plan</button></div><div id="cfb" class="fbx" role="status" hidden></div></section></article>${SOURCES}`;
  const q=s=>el_.querySelector(s),fb=q('#cfb'),stale=()=>{save();fb.hidden=true};
  el_.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{d.claim=x.dataset.c;el_.querySelectorAll('[data-c]').forEach(y=>y.setAttribute('aria-pressed',String(y===x)));stale()});
  q('#evs').onchange=()=>{d.ev=[...el_.querySelectorAll('#evs input:checked')].map(x=>x.value);stale()};
  q('#lims').onchange=()=>{d.lim=[...el_.querySelectorAll('#lims input:checked')].map(x=>x.value);stale()};
  q('#ck').onclick=()=>{const miss=[];
    if(!d.claim)miss.push('Choose a claim.');
    else if(d.claim==='anti48')miss.push(`Look again at your claim. The pilot raised the antiscalant from ${K.antiscalant[0]} to ${K.antiscalant[1]}${NB}mg/L, and calcium sulfate formed again within two days (File 4).`);
    else if(d.claim==='cool74')miss.push(`Look again at your claim. Cooling from ${K.tank.hot} to ${K.tank.cooled}${NB}°C changes gypsum’s limit by under 2% by File 5’s table, and at 74% the model gives ${R(g74,2)}${NB}g/L of CaSO₄; there the pilot’s pressure held for only 3 hours before it climbed to a shutdown (File 4).`);
    if(d.ev.length<3)miss.push('Choose at least three evidence files.');
    if(!d.ev.includes('cf4'))miss.push('Strong answers use File 4: what the brine can form at each recovery, and what the pilot’s runs showed.');
    if(!d.ev.includes('cf3'))miss.push('Strong answers use File 3: the concentration factor is how a recovery becomes a concentration.');
    LIM.forEach(([k,,ok,no])=>{if(!ok&&d.lim.includes(k))miss.push(no)});
    const left=LIM.filter(([k,,ok])=>ok&&!d.lim.includes(k)).length;
    if(left)miss.push(['','One more item','Two more items','Three more items','Four items'][left]+' in step 3 cannot be shown by these files.');
    fb.hidden=false;
    if(miss.length){fb.className='fbx no';fb.innerHTML='Not yet:<ul>'+miss.map(m=>`<li>${m}</li>`).join('')+'</ul>';return}
    fb.className='fbx ok';fb.innerHTML=`✓ Your plan has a claim, ${d.ev.length} evidence files and the limits of the files. Now write your report in your notebook, then compare it with this sample: <i>${SAMPLE}</i> Either of the first two claims can be strong if its reasoning uses the evidence.`;api.done(1)};
  }}
};

/* ---------- the pictures ----------
   The controller rebuilds a file's HTML on every visit, so each visit mounts fresh widgets. [data-cf] names the widget:
   plant (the flow diagram), ions (Na+ and Cl- with their first layer of water, U2.view3d), cond, gyp, tgyp and tkno (charts).
   [data-sim] mounts a Unit 8 model by name (8.5's rules table). The drawings are SVG colored by the theme's tokens, so they
   follow a change of theme without a redraw. */
function mountAll(){document.querySelectorAll('[data-cf]:not([data-on])').forEach(x=>{x.dataset.on='1';const k=x.dataset.cf;
    if(k==='plant')plantView(x);else if(k==='ions')ionsView(x);else if(k==='cond')condChart(x);else if(k==='gyp')gypChart(x);
    else if(k==='tgyp')tempChart(x,'gyp');else if(k==='tkno')tempChart(x,'kno')});
  document.querySelectorAll('#mbody [data-sim]:not([data-on])').forEach(x=>{x.dataset.on='1';const fn=U2[x.dataset.sim];if(fn)fn(x)})}
const watch=()=>{const m=document.getElementById('mbody');if(!m)return;new MutationObserver(mountAll).observe(m,{childList:true,subtree:true});mountAll()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();

const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'start'}" style="font:${o.w||600} ${o.s||14}px var(--body);fill:${o.c||'var(--ink)'}"${o.bl?` dominant-baseline="${o.bl}"`:''}>${t}</text>`;
const svg=(w,h,aria,inner)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${inner}</svg>`;
/* axes with ticks: box {l,t,w,h}, x and y {min,max,ticks,fmt,title} */
function axes(bx,X,Y,fs=13){const sx=v=>bx.l+(v-X.min)/(X.max-X.min)*bx.w,sy=v=>bx.t+bx.h-(v-Y.min)/(Y.max-Y.min)*bx.h;let s='';
  X.ticks.forEach(v=>{s+=`<line x1="${sx(v)}" y1="${bx.t}" x2="${sx(v)}" y2="${bx.t+bx.h}" style="stroke:var(--line);stroke-width:1"/>`+T(sx(v),bx.t+bx.h+19,(X.fmt||String)(v),{a:'middle',s:fs,w:500,c:'var(--muted)'})});
  Y.ticks.forEach(v=>{s+=`<line x1="${bx.l}" y1="${sy(v)}" x2="${bx.l+bx.w}" y2="${sy(v)}" style="stroke:var(--line);stroke-width:1"/>`+T(bx.l-8,sy(v),(Y.fmt||String)(v),{a:'end',s:fs,w:500,c:'var(--muted)',bl:'middle'})});
  s+=`<rect x="${bx.l}" y="${bx.t}" width="${bx.w}" height="${bx.h}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>`;
  s+=T(bx.l+bx.w/2,bx.t+bx.h+40,X.title,{a:'middle',s:fs+1});
  s+=`<text transform="translate(${bx.l-(fs>13?50:54)} ${bx.t+bx.h/2}) rotate(-90)" text-anchor="middle" style="font:600 ${fs+1}px var(--body);fill:var(--ink)">${Y.title}</text>`;
  return{s,sx,sy}}
const dot=(x,y,col,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${col};stroke:var(--ink);stroke-width:1.2"/>`;
const OKC='#1f8a4c',BADC='#d64541',ACC='var(--accent)',WARM='var(--warm)';

/* the plant as a flow diagram: wells, pretreatment, membranes, fresh water blended with well water for the city, and the brine's
   path to the injection wells, with the pilot's second stage drawn on the brine line */
function plantView(root){
  const box=(x,y,w,h,lines,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:${o.fill||'var(--paper)'};stroke:${o.st||'var(--muted)'};stroke-width:1.6${o.dash?';stroke-dasharray:6 5':''}"/>`+
    lines.map((t,i)=>T(x+w/2,y+h/2+(i-(lines.length-1)/2)*21,t,{a:'middle',s:i?15:17,w:i?500:700,bl:'middle',c:i?'var(--muted)':'var(--ink)'})).join('');
  const arr=(pts,col='var(--accent)',dash)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" style="fill:none;stroke:${col};stroke-width:3${dash?';stroke-dasharray:7 5':''}" marker-end="url(#cfa${col===WARM?'w':'a'})"/>`;
  const defs=`<defs><marker id="cfaa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"/></marker>
    <marker id="cfaw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--warm)"/></marker></defs>`;
  const s=defs+
    box(4,36,184,76,[`${P.wells} production wells`,'Hueco Bolson aquifer'])+arr([[188,74],[208,74]])+
    box(210,36,160,76,['Pretreatment','filters, antiscalant'])+arr([[370,74],[390,74]])+
    box(392,36,172,76,['Reverse osmosis','5 membrane trains'])+arr([[564,74],[652,74]])+T(607,62,`${R(P.membrane,1)} MGD`,{a:'middle',s:15})+
    box(654,36,154,76,['Blending','fresh + well water'])+arr([[808,74],[830,74]])+
    box(832,36,164,76,['To the city',`up to ${P.mgd} MGD`],{fill:'var(--paper2)'})+
    box(654,152,154,66,[`${P.blendWells} blend wells`,`${R(P.blend,1)} MGD`])+arr([[731,152],[731,114]])+
    arr([[478,112],[478,262],[650,262]],WARM)+T(468,190,'brine, about',{a:'end',s:15})+T(468,210,`${P.brineMgd} MGD`,{a:'end',s:15})+
    box(652,230,230,66,['Injection wells','about 22 miles northeast'],{st:'var(--warm)'})+
    box(190,230,230,66,['Pilot: a second stage','turns some brine fresh'],{dash:1,st:'var(--warm)'})+
    `<polyline points="478,263 424,263" style="fill:none;stroke:var(--warm);stroke-width:2;stroke-dasharray:5 4" marker-end="url(#cfaw)"/>`;
  root.innerHTML=svg(1000,304,`A flow diagram of the plant. ${P.wells} production wells draw brackish groundwater from the Hueco Bolson aquifer. It passes pretreatment (strainers, filters and antiscalant) and five reverse-osmosis membrane trains, which make ${R(P.membrane,1)} million gallons a day of fresh water. That is blended with ${R(P.blend,1)} million gallons a day from ${P.blendWells} blend wells and sent to the city, up to ${P.mgd} million gallons a day. The brine, about ${P.brineMgd} million gallons a day, goes to injection wells about 22 miles northeast. A dashed box on the brine line marks the pilot study's second membrane stage.`,s)+
    `<p class="cap">Design figures from TWDB and El Paso Water; MGD is million gallons a day. Pretreatment also includes sand strainers. Not to scale. The dashed box is the pilot, a test unit, not part of the plant.</p>`}

/* Na+ and Cl- each with its first layer of six water molecules, to scale (8.1's model: Na-O 243 pm, Cl···H about 225 pm) */
function ionsModel(){const Mo=U8.MODEL,ION=Mo.ION3D,na=[-400,0,0],cl=[430,0,0];
  const atoms=[{el:'Na',p:na,r:ION.Na.r,color:ION.Na.color,label:'Na⁺'},{el:'Cl',p:cl,r:ION.Cl.r,color:ION.Cl.color,label:'Cl⁻'}],bonds=[];
  [...Mo.shell(na,1),...Mo.shell(cl,-1)].forEach(w=>{const o=atoms.length;w.forEach(a=>atoms.push({el:a.el,p:a.p}));bonds.push([o,o+1,1],[o,o+2,1])});
  return{mol:{atoms,bonds},modes:false,view:{yaw:35,pitch:40},scale:{len:200,unit:'pm'},
    aria:'A sodium ion and a chloride ion, each in the middle of six water molecules. Around the sodium ion every water molecule points its oxygen atom inward; around the chloride ion each water molecule points one hydrogen atom inward.'}}
function ionsView(root){U2.view3d.mount(root,ionsModel(),{aspect:.5});
  root.append(U2.el('p','simnote','Distances to scale: Na–O 243 pm, Cl···H about 225 pm (as in Lesson 8.1). Only the first layer of water is shown; in the brine every ion is surrounded by many more molecules, all moving.'))}

/* File 2: dissolved solids against conductivity, with Hem's band between 0.55 and 0.75 times the conductivity */
function condChart(root){const bx={l:76,t:14,w:436,h:240};
  const{s,sx,sy}=axes(bx,{min:0,max:40000,ticks:[0,10000,20000,30000,40000],fmt:v=>th(v),title:'Conductivity (µS/cm)'},{min:0,max:30000,ticks:[0,10000,20000,30000],fmt:v=>th(v),title:'Dissolved solids (mg/L)'});
  const band=`<polygon points="${sx(0)},${sy(0)} ${sx(40000)},${sy(Math.min(30000,40000*.75))} ${sx(40000)},${sy(40000*.55)}" style="fill:var(--accent);opacity:.13"/>`;
  const ln=k=>`<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(40000)}" y2="${sy(40000*k)}" style="stroke:var(--accent);stroke-width:1.5;stroke-dasharray:6 5"/>`;
  const pts=[[b.EC,b.TDS,WARM,'plant’s brine, 2010',-14,'end'],[r48.feed.EC,r48.feed.TDS,ACC,'pilot’s feed, 48% run',24,'start'],[r48.brine.EC,r48.brine.TDS,BADC,'pilot’s brine, 48% run',34,'end']];
  const key=T(sx(1200),sy(27600),'Hem’s range, 0.55 to 0.75',{s:14,c:'var(--muted)'})+T(sx(1200),sy(25300),'(stated up to a few thousand mg/L)',{s:13,w:500,c:'var(--muted)'});
  root.innerHTML=svg(540,310,'A chart of dissolved solids against conductivity. A shaded band runs between 0.55 and 0.75 times the conductivity. Three waters sit inside it: the plant’s 2010 brine, the pilot’s feed and the pilot’s brine in its 48% run.',
    band+s+ln(.55)+ln(.75)+key+pts.map(([x,y,c,t,dy,a])=>dot(sx(x),sy(y),c)+T(sx(x)+(a==='end'?-10:10),sy(y)+dy,t,{a,s:14})).join(''))+
    `<p class="cap">Measured pairs: Tarquin (2011), Table 2.1 and Table 5.1. The band is Hem’s rule of thumb, drawn here beyond the range Hem states it for.</p>`}

/* File 4 and the recommendation: the most CaSO4 the brine can form against the second stage's recovery, Hem's two limits for
   less salty water, and the pilot's three runs */
function gypChart(root){const bx={l:76,t:14,w:436,h:240};
  const{s,sx,sy}=axes(bx,{min:0,max:80,ticks:[0,20,40,60,80],fmt:v=>v+'%',title:'Second stage’s recovery'},{min:0,max:9,ticks:[0,3,6,9],title:'CaSO₄ the brine can form (g/L)'});
  let path='';for(let r=0;r<=.7701;r+=.01)path+=(path?' ':'')+sx(r*100)+','+sy(most(r));
  const hl=(v,t,dy)=>`<line x1="${sx(0)}" y1="${sy(v)}" x2="${sx(80)}" y2="${sy(v)}" style="stroke:var(--ink);stroke-width:1.6;stroke-dasharray:8 5"/>`+T(sx(79),sy(v)+dy,t,{a:'end',s:13})
  const runs=[[.35,OKC,'35%: 7 days, no rise',-14,'end',-8],[.48,BADC,'48%: fouled by day 2',-16,'end',-8],[.74,BADC,'74%: shut down',-14,'end',-10]];
  root.innerHTML=svg(540,310,'A chart of the most calcium sulfate the brine can form against the second stage’s recovery. The curve rises more and more steeply with recovery. Two dashed lines mark gypsum’s limits calculated for less salty water, 2.10 and 2.55 grams per liter. The pilot ran 7 days at 35 percent with no rise in pressure, fouled by the second day at 48 percent, and shut down after 3 hours at 74 percent.',
    s+hl(limP,`no Na or Cl: ${R(limP,2)}`,17)+hl(limS,`${th(K.hemNaCl)} mg/L Na + Cl: ${R(limS,2)}`,-7)+
    `<polyline points="${path}" style="fill:none;stroke:var(--warm);stroke-width:3"/>`+
    runs.map(([r,c,t,dy,a,dx])=>dot(sx(r*100),sy(most(r)),c,7)+T(sx(r*100)+dx,sy(most(r))+dy,t,{a,s:14})).join(''))+
    `<p class="cap">Dashed lines: gypsum’s limits calculated by Hem. The curve is the model of Files 3 and 4: the ion in short supply, sulfate, times the concentration factor. The brine holds about ${th(naCl100)} mg/L of sodium plus chloride, more than either dashed line’s water, so its own limit is probably higher (Hem: solubility "will tend to increase"). Each run is placed at its recovery on this curve for the 2010 average brine; the water fed in each run varied.</p>`}

/* File 5: two small charts over 0 to 60 °C with the tank's range shaded, gypsum's limit (g/L) and potassium nitrate (g/100 g) */
function tempChart(root,k){const bx={l:62,t:12,w:196,h:160},gyp=k==='gyp';
  const Y=gyp?{min:0,max:3,ticks:[0,1,2,3],title:'Gypsum (g/L)'}:{min:0,max:120,ticks:[0,40,80,120],title:'KNO₃ (g/100 g water)'};
  const{s,sx,sy}=axes(bx,{min:0,max:60,ticks:[0,20,40,60],title:'Temperature (°C)'},Y,15);
  const fn=t=>gyp?U8.gypsum(t):S.at(U8.CURVES.KNO3,t);let path='';for(let t=gyp?20:0;t<=(gyp?45:60);t+=1)path+=(path?' ':'')+sx(t)+','+sy(fn(t));
  const shade=`<rect x="${sx(K.tank.cooled)}" y="${bx.t}" width="${sx(K.tank.hot)-sx(K.tank.cooled)}" height="${bx.h}" style="fill:var(--warm);opacity:.16"/>`+T((sx(K.tank.cooled)+sx(K.tank.hot))/2,bx.t+18,'tank',{a:'middle',s:15,c:'var(--muted)'});
  root.innerHTML=svg(270,226,gyp?'Gypsum’s limit in grams per liter from 20 to 45 degrees Celsius: a nearly flat line just above 2, with the tank’s range from 26 to 39 degrees shaded.':'Potassium nitrate’s solubility from 0 to 60 degrees Celsius: a curve that rises steeply, from about 14 to about 110 grams per 100 grams of water, with the tank’s range from 26 to 39 degrees shaded.',
    shade+s+`<polyline points="${path}" style="fill:none;stroke:${gyp?'var(--warm)':'var(--accent)'};stroke-width:3"/>`)+
    `<p class="cap">${gyp?'Gypsum, from Hem and the WATEQ4F fit, drawn from 20 to 45 °C.':'Potassium nitrate, from Lesson 8.3.'}</p>`}

/* the values the tests and the blueprint read */
U2.case8={mCl,mNa,mCa,mSO4,ratio,pred55,siPct,rat48,ratF48,CF,caPred,cf35,ca35,pred74,off74,cmp,g0,g35,g48,g74,gCa,limP,limS,naCl,
  gHot,gCool,gRise,kHot,kCool,kFall,M1,mg6,overall,fresh,most,ionsModel};
})();
