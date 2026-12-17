/* ===== Unit 8 shared code: the unit's one copy of each data set, with its source.
   Loaded after the kit's elements.js, chem.js, rxn.js and soln.js. U2.soln does the arithmetic (molarity, dilution, the
   solubility rules, reading curves, the membrane plant's concentration factor); this file holds only Unit 8's data and the
   few helpers built on it. Lessons add their models in their own files.
   U2.U8   WATER, HYDRATION, RADII, DISSOLVE (8.1); COND, kappa (8.2); CURVES, NA2SO4, CE2SO43, SUCROSE, O2, o2(T), TCEQ, POND, CO2,
           HEATPACK (8.3); CUBE, TEA (8.4); KSP, HARDCLASS, hardClass, EDWARDS, SAWS, hardMmol, SCALE (8.5); SALINE, CUSO4, NACL1M, FLUORIDE, ACIDRULE (8.6);
           SALT_MINE; CASE (the case file's plant, brine, feed water, pilot runs and gypsum limits), gypsum(T); SRC;
           NACL_A and MODEL (water molecules, the water around an ion, a block of rock salt, for the 3D scenes)
   Units: solubilities in g of anhydrous solute per 100 g of water; concentrations in mg/L or mol/L; conductivity in µS/cm;
   temperatures in °C; lengths in pm. Every number a page prints is computed from these by U2.soln or quoted from SRC.
   Values marked unconfirmed in the blueprint (section 14) are not here. ===== */
(function(){
const U2=window.U2;
const S=()=>U2.soln;

/* ---------- sources, cited by key ---------- */
const SRC={
  crc:'CRC Handbook of Chemistry and Physics, 91st ed. (2010), "Aqueous Solubility of Inorganic Compounds at Various Temperatures", converted from mass percent',
  usgs717:'R. C. Wells, Sodium Sulphate: Its Sources and Uses, USGS Bulletin 717 (1923), Table 1',
  seidell:'A. Seidell, Solubilities of Inorganic and Organic Compounds, 2nd ed. (1919), p. 243, from Koppel (1904)',
  nbs440:'F. J. Bates and Associates, Polarimetry, Saccharimetry and the Sugars, NBS Circular C440 (1942), Table 134 (Herzfeld)',
  usgsDO:'U.S. Geological Survey, Dissolved oxygen, Techniques and Methods 9-A6.2 (2020), Table 6.2-2; Benson and Krause (1980, 1984)',
  tceq:'Texas Surface Water Quality Standards, 30 TAC §307.7(b)(3)(A)(i), Table 3 (effective September 29, 2022)',
  agrilife:'Texas A&M AgriLife Extension: AquaPlant, "Dissolved Oxygen"; Higginbotham and Sink, "My Fish Are Dying!"',
  tpwd:'Texas Parks and Wildlife Department, "Kills and Spills: Determining Causes"',
  os113:'OpenStax Chemistry 2e, section 11.3, "Solubility"',
  ck12sat:'CK-12 Introductory Chemistry, sections 16.3, "Saturated and Unsaturated Solutions", 16.4, "How Temperature Influences Solubility", and 16.5, "Supersaturated Solutions"',
  fa27:'R. Francis-Floyd, Dissolved Oxygen for Fish Production, UF/IFAS Extension FA27, on the Texas A&M fisheries site',
  carroll:'Carroll, Slupsky and Mather, J. Phys. Chem. Ref. Data 20, 1201 (1991), Table 4',
  uwHeat:'University of Washington, Department of Chemistry, lecture demonstration "Supersaturation of Sodium Acetate"',
  alp:'Alp and Balköse, Sigma Journal of Engineering and Natural Sciences 42(2), 356-365 (2024)',
  ck12:'CK-12 Introductory Chemistry, section 16.2, "Rate of Dissolving"',
  nist:'NIST Computational Chemistry Comparison and Benchmark Database (CCCBDB), water',
  kss:'Kumar, Schmidt and Skinner, J. Chem. Phys. 126, 204107 (2007)',
  mahler:'Mähler and Persson, Inorg. Chem. 51, 425-438 (2012)',
  chloride:'Powell, Enderby, Neilson and others, Faraday Discussions (1988), neutron diffraction; Cl-O about 310 to 325 pm in neutron and X-ray studies',
  shannon:'R. D. Shannon, Acta Cryst. A32, 751-767 (1976), six-coordinate ionic radii',
  iapws:'IAPWS, Release on the Static Dielectric Constant of Ordinary Water Substance (1997)',
  nbsEtoh:'National Bureau of Standards, density table for ethanol and water',
  crc74:'CRC Handbook of Chemistry and Physics, "Equivalent Conductivity of Electrolytes in Aqueous Solution" (P. Vanýsek), 25 °C, as reproduced by Colorado State University (edition not printed on the pages)',
  crc71:'CRC Handbook of Chemistry and Physics, "Electrical Conductivity of Aqueous Solutions", 20 °C, from the 70th ed. (1989), p. D-221',
  epa59:'U.S. EPA, Volunteer Stream Monitoring: A Methods Manual, section 5.9, Conductivity (1997)',
  swrcb:'California State Water Resources Control Board, Clean Water Team, Electrical conductivity/salinity fact sheet (2004)',
  nbs15:'Janz and others, Molten Salts, vol. 1, NSRDS-NBS 15 (1968), Table 20',
  ofr72:'Blakey, Hawkinson and Steele, USGS Open-File Report 72-37 (1972)',
  wsp2311:'Miller, Bradford and Peters, Specific Conductance, USGS Water-Supply Paper 2311 (1988), Table 1',
  hem:'J. D. Hem, Study and Interpretation of the Chemical Characteristics of Natural Water, USGS Water-Supply Paper 2254 (1985)',
  goliad:'USGS gage 08188500, San Antonio River at Goliad, specific conductance, May 2018 to December 2026',
  teos:'TEOS-10, seawater of salinity 35 at 25 °C',
  epa1201:'U.S. EPA Method 120.1, conductance',
  openstax:'OpenStax Chemistry 2e (2019)',
  edwards:'USGS Scientific Investigations Report 2018-5060, Table 4 (quality-assurance replicate pairs, 2013-16): median groundwater concentrations',
  saws12:'San Antonio Water System, 2012 Water Quality Report (tests of 2011), main system: secondary constituents',
  usgsHard:'U.S. Geological Survey, Water Science School, "Hardness of Water"',
  os42:'OpenStax Chemistry 2e (2019), section 4.2, Classifying Chemical Reactions, Table 4.1 and Example 4.3',
  os27:'OpenStax Chemistry 2e (2019), section 2.7, Chemical Nomenclature (washing soda, Table 2.10)',
  osJ:'OpenStax Chemistry 2e (2019), Appendix J, Solubility Products (Ksp at 25 °C)',
  os115:'OpenStax Chemistry 2e (2019), section 11.5, Colloids: Soaps and Detergents',
  osOrg272:'OpenStax Organic Chemistry (2023), section 27.2, Soap',
  pubchemAgCl:'PubChem, Silver Chloride (CID 24561), Physical Description, from the Merck Index',
  pubchemAgNO3:'PubChem, Silver Nitrate (CID 24470), Hazards (USCG, 1999)',
  wrir:'USGS Water-Resources Investigations Report 02-4045, Table 3',
  ofr03:'L. Fahlquist, Ground-Water Quality of the Southern High Plains Aquifer, Texas and New Mexico, 2001, USGS Open-File Report 03-345 (2003)',
  niosh:'NIOSH Manual of Analytical Methods, Method 8308, Fluoride in urine, Issue 3 (2016), Reagents, item 8 (not used on the pages: a urine method)',
  epa9214:'U.S. EPA, SW-846 Method 9214, Potentiometric Determination of Fluoride in Aqueous Samples with Ion-Selective Electrode, Revision 0 (December 1996), sections 5.8 to 5.10',
  ecfr:'40 CFR 141.62, maximum contaminant levels for inorganic contaminants (eCFR, checked 2026-12-16)',
  epaF:'U.S. EPA, "Fluoride in Drinking Water" (page last updated August 3, 2026)',
  beg2020:'Reedy and Scanlon, Assessment of Fluoride in Groundwater and Public Water Supply Systems in Texas, Bureau of Economic Geology for TCEQ (2020)',
  twdb2011:'Reedy, Scanlon, Walden and Strassberg, Naturally Occurring Groundwater Contamination in Texas, TWDB contract report 1004831125 (2011)',
  usgs1421:'Potter and Brown, The Volumetric Properties of Aqueous Sodium Chloride Solutions, USGS Bulletin 1421-C (1977), Table 1',
  os33:'OpenStax Chemistry 2e (2019), section 3.3, Molarity',
  os34:'OpenStax Chemistry 2e (2019), section 3.4, Other Units for Solution Concentrations',
  illinois:'University of Illinois Division of Research Safety, "Acids - Mineral Acids" (last updated May 22, 2026)',
  mrds:'USGS Mineral Resources Data System, Grand Saline salt mine',
  tarquin:'A. Tarquin, pilot study at the Kay Bailey Hutchison Desalination Plant, Texas Water Development Board (2011), Table 2.1',
  macharg:'J. MacHarg, Texas Water Development Board (2011), feed water of July 2010',
  twdb:'Texas Water Development Board, desalination fact sheets (2024 and 2025)',
  usbr159:'U.S. Bureau of Reclamation, Desalination and Water Purification Research Report 159',
  wateq:'Ball and Nordstrom, User\'s Manual for WATEQ4F, USGS Open-File Report 91-183 (1991), Table 1'};

/* ---------- 8.1 water as a solvent ---------- */
const WATER={OH:95.8,angle:104.5,en:{O:3.44,H:2.20},hbonds:3.4,hbondRange:[3.2,3.6],hbondsIce:4,dielectric:78.4,src:['nist','kss','iapws']};
/* first layer of water around each ion: distance in pm, number of water molecules */
const HYDRATION={'Na+':{n:6,toO:243,src:'mahler'},'Cl-':{n:6,toH:[220,230],toO:320,src:'chloride'}};
const RADII={'Na+':102,'K+':138,'Ca2+':100,'Mg2+':72,'Ba2+':135,'Pb2+':119,'Cu2+':73,'Ag+':115,'F-':133,'Cl-':181,'Br-':196,'I-':220,'O2-':140,src:'shannon'};
/* sugar and salt at 20 °C (g per 100 g of water), and the volume of two mixed liquids */
const DISSOLVE={sugar20:203.9,salt20:35.9,ethanolMix:{ethanol:50.0,water:50.0,total:96.5,T:20,rhoEthanol:0.7893,rhoWater:0.9982},
  src:['nbs440','crc','nbsEtoh']};
/* rock salt: the NaCl crystal's cell edge (pm), so neighboring Na+ and Cl- are 282 pm apart */
const NACL_A=564.0;

/* ---------- 8.2 electrolytes ---------- */
const COND={
  /* µS/cm at 25 °C unless marked. pure: calculated from water's own ions (Hem: "would approach 0.05"). distilled: pure water
     in equilibrium with the CO2 in air, 1.10 (CRC table of NIST data). Ranges: distilled 0.5 to 3 and U.S. rivers 50 to 1,500
     (EPA), tap water 50 to 800 (California Water Board). */
  pure:0.055, distilled:1.10, distilledRange:[0.5,3], tap:[50,800], rivers:[50,1500],
  /* the median, 10th and 90th percentiles of the USGS 15-minute record, May 2018 to December 2026, computed for this course;
     the minimum came on 2023-04-08, in a flood; the 1962 to 1966 mean at 25 °C (USGS Open-File Report 72-37) */
  goliad:{median:1160,p10:701,p90:1420,min:122,max:1750,old:777,site:'08188500'},
  sea:53100,                     /* salinity 35, 25 °C, computed with TEOS-10 */
  kclStd:{M:0.0100,uS:1413},      /* EPA 120.1 check standard, 25 °C */
  at0100:{NaCl:10.7,HCl:39.1},    /* mS/cm, 0.100 M, 25 °C (CRC) */
  at0010:{CaCl2:2.31,Na2SO4:2.13,NaCl:1.18,KCl:1.41},  /* mS/cm, 0.010 M, 25 °C (CRC) */
  aceticIonized:{M:0.10,pct:1.3},
  vinegarSaline:{vinegar:{pct:5,M:0.83,mS:1.2},saline:{pct:0.5,M:0.086,mS:8.2},T:20},
  moltenNaCl:{Scm:3.60,T:807},
  kcl20:{M:0.01,uS:1275.09,src:'wsp2311'},   /* 0.01 N KCl at 20 °C, USGS WSP 2311 Table 1 */
  /* CRC, "Equivalent Conductivity of Electrolytes in Aqueous Solution" (Vanýsek), 25 °C: molar conductivity in S cm² mol⁻¹ at
     each concentration c (mol/L). For ½CaCl2 and ½Na2SO4, c counts half formula units, so a formula concentration C reads the
     row at 2C. kappa(f, C) gives the conductivity in mS/cm: Λ × c. */
  crc25:{c:[0.0005,0.001,0.005,0.01,0.02,0.05,0.1],
    HCl:[422.53,421.15,415.59,411.80,407.04,398.89,391.13],
    KCl:[147.74,146.88,143.48,141.20,138.27,133.30,128.90],
    NaCl:[124.44,123.68,120.59,118.45,115.70,111.01,106.69],
    CaCl2:[131.86,130.30,124.19,120.30,115.59,108.42,102.41],
    Na2SO4:[125.68,124.09,117.09,112.38,106.73,97.70,89.94],half:['CaCl2','Na2SO4'],src:'crc74'},
  /* CRC, "Electrical Conductivity of Aqueous Solutions", 20 °C, mS/cm against mass percent */
  crc20:{pct:[0.5,1,2,5,10,15,20,25,30,40,50],
    acetic:[0.3,0.6,0.8,1.2,1.5,1.7,1.7,1.6,1.4,1.1,0.8],
    NaCl:[8.2,16.0,30.2,70.1,126,171,204,222],
    HCl:[45.1,92.9,183],
    CaCl2:[8.1,15.7,29.4,67.0,117,157,177,183,172,106],src:'crc71'},
  src:['hem','goliad','ofr72','teos','epa1201','epa59','swrcb','crc74','crc71','nbs15','wsp2311','openstax']};
/* conductivity in mS/cm of a solution of formula concentration C (mol/L) at 25 °C, from the CRC rows (C must be a row's c, or half
   of one for CaCl2 and Na2SO4) */
function kappa(f,C){const t=COND.crc25,h=t.half.includes(f),c=h?2*C:C,i=t.c.findIndex(x=>Math.abs(x-c)<1e-9);
  if(i<0)throw new Error('U8.kappa: no CRC row for '+f+' at '+C+' M');return t[f][i]*c}

/* ---------- 8.3 solubility curves ---------- */
const T10=[0,10,20,30,40,50,60,70,80,90,100];
const curve=(f,name,s,src='crc')=>({f,name,T:T10,s,src});
const CURVES={
  KNO3:curve('KNO3','potassium nitrate',[13.6,21.4,31.9,45.6,62.9,84.2,109.2,138.1,170.3,205.8,242.5]),
  NaNO3:curve('NaNO3','sodium nitrate',[73.0,79.9,87.3,95.3,104.1,113.7,123.7,135.3,147.5,161.1,176.2]),
  KCl:curve('KCl','potassium chloride',[27.8,30.9,34.0,37.1,40.0,42.9,45.8,48.5,51.2,53.8,56.4]),
  NaCl:curve('NaCl','sodium chloride',[35.6,35.7,35.9,36.1,36.4,36.7,37.0,37.5,37.9,38.5,39.0]),
  NH4Cl:curve('NH4Cl','ammonium chloride',[29.7,33.5,37.5,41.6,45.9,50.4,55.0,59.9,65.0,70.4,76.2]),
  KClO3:curve('KClO3','potassium chlorate',[3.1,4.9,7.2,10.1,13.7,18.0,23.1,29.3,36.8,46.0,57.9]),
  K2Cr2O7:curve('K2Cr2O7','potassium dichromate',[4.5,7.7,12.2,18.3,26.3,35.7,46.4,58.5,70.9,83.5,95.7]),
  'Pb(NO3)2':curve('Pb(NO3)2','lead(II) nitrate',[39.8,47.3,55.4,64.1,73.1,82.4,91.9,101.7,111.5,121.3,131.2]),
  /* the jump between 50 and 60 °C is the trihydrate giving way to the anhydrous salt near 58 °C */
  NaC2H3O2:curve('NaC2H3O2','sodium acetate',[36.1,40.4,46.6,55.0,66.4,82.1,139.8,145.7,153.2,161.1,169.5])};
/* sodium sulfate: rises to a peak of about 50 g at 32.4 °C, where Glauber's salt (the decahydrate) gives way to the anhydrous
   salt, then falls. No value is printed at the transition itself. */
const NA2SO4={f:'Na2SO4',name:'sodium sulfate',T:[0,10,15,20,25,30,35,40,50,60,70,80,90,100],
  s:[5.0,9.0,13.2,19.4,28.0,40.0,49.4,48.2,46.8,45.3,44.5,43.7,42.9,42.7],peak:{T:32.4,s:50},transition:32.383,src:'usgs717'};
/* cerium(III) sulfate 9-hydrate: less soluble as it warms (g Ce2(SO4)3 per 100 g of water). An older source: blueprint, section 14. */
const CE2SO43={f:'Ce2(SO4)3',name:'cerium(III) sulfate',T:[0,15,21,31.6,45.6,50,60,65],s:[21.0,11.9,9.7,7.2,5.2,4.7,3.9,3.6],src:'seidell'};
const SUCROSE={f:'C12H22O11',name:'sucrose',T:T10,s:[179.2,190.5,203.9,219.5,238.1,260.4,287.3,320.5,362.1,415.7,487.2],src:'nbs440'};
/* oxygen in fresh water at 760 mm Hg, mg/L: the USGS table, and the Benson-Krause equation it comes from (0 to 40 °C) */
const O2={T:[0,5,10,15,20,25,30,35],mgL:[14.62,12.77,11.29,10.08,9.09,8.26,7.56,6.95],src:'usgsDO'};
function o2(t){const T=t+273.15;return Math.exp(-139.34411+1.575701e5/T-6.642308e7/T**2+1.243800e10/T**3-8.621949e11/T**4)}
/* TCEQ freshwater dissolved-oxygen criteria, mg/L: 24-hour mean and minimum */
const TCEQ={exceptional:[6.0,4.0],high:[5.0,3.0],intermediate:[4.0,3.0],limited:[3.0,2.0],minimal:[2.0,1.5],src:'tceq'};
const POND={stress:3,kills:2,lowest:'right at daylight',src:'agrilife'};
/* carbon dioxide at 1 atm, g per kg of water */
const CO2={T:[0,10,20,25,30,40,50,60],gkg:[3.31,2.35,1.74,1.52,1.34,1.07,0.88,0.74],src:'carroll'};
/* the hand warmer: above 58 °C sodium acetate trihydrate loses its water of hydration and begins to dissolve in it; fully dissolved at 79 °C (UW); one tested pouch,
   minutes after its disc was flexed against °C (Alp and Balköse, 2024: 51.8 at 1 min, a maximum of 54.8 at 8 min, 53.3 at 60 min) */
const HEATPACK={meltsFrom:58,dissolvedAt:79,oneMinute:51.8,max:54.8,trace:[[1,51.8],[8,54.8],[60,53.3]],src:['uwHeat','alp']};

/* ---------- 8.4 how fast a solid dissolves ---------- */
const CUBE={edge:1,piece:0.1,unit:'cm'};   /* 1 cm cube cut into 1 mm cubes */
const TEA={sugar:5,water:100,src:'ck12'};   /* the model drink: 5 g of sugar in 100 g of water, far below saturation */

/* ---------- 8.5 solubility rules and precipitates ---------- */
/* Ksp at 25 °C, OpenStax Appendix J, for the Honors box only. No CaSO4 (its simple Ksp calculation gives about half the measured
   solubility) and no BaSO4: the book's source gives 1.08e-10, but the web Appendix J prints 2.3e-8 and section 15.1 prints
   10.08e-10, so a student following the link would find another number. CaCO3's row does not name its form. */
const KSP={AgCl:1.6e-10,PbI2:1.4e-8,CaCO3:8.7e-9,src:'osJ'};
const HARDCLASS=[[60,'soft'],[120,'moderately hard'],[180,'hard'],[Infinity,'very hard']];
const hardClass=mg=>HARDCLASS.find(([lim])=>mg<=lim)[1];
/* Edwards aquifer: the median groundwater concentrations of USGS SIR 2018-5060, Table 4, its quality-assurance table of 8
   groundwater replicate sets; not a survey of the aquifer's wells, and medians do not add (Ca and Mg give 312, not 306), so
   pages never show these three together. Pages use SAWS: its 2012 Water Quality Report gives the main system's tap water, tested in
   2011, as 198 to 316 mg/L of total hardness as CaCO3 and 60.8 to 103 mg/L (ppm) of calcium. */
const EDWARDS={hardness:306,Ca:103.5,Mg:13.05,src:'edwards'};
const SAWS={low:198,high:316,Ca:[60.8,103],report:2012,tested:2011,src:'saws12'};
/* hardness counts each Ca2+ and Mg2+ as one CaCO3 (Hem: meq/L of Ca plus Mg, times 50): mg/L as CaCO3 -> mmol/L of the two ions */
const hardMmol=mg=>mg/U2.chem.molarMass('CaCO3').g;
const SCALE={quote:'When hard water is heated, such as in a home water heater, solid deposits of calcium carbonate can form.',src:'usgsHard',
  why:{quote:'Bicarbonates of calcium and magnesium decompose in steam boilers and hot-water facilities to form scale',src:'wrir'}};

/* ---------- 8.6 molarity and dilution ---------- */
/* physiological saline: "0.9% mass/volume (m/v) ... 0.9 g of solute per 100 mL of solution" (OpenStax 3.4), so 9.0 g per liter */
const SALINE={pct:0.9,gL:9.0,f:'NaCl',src:'os34'};
const CUSO4={M:0.100,mL:250.0,hydrate:'CuSO4·5H2O',anhydrous:'CuSO4'};
/* 1.000 mol of NaCl in 1.000 kg of water: the density of a 1.0 molal solution at 25 °C is 1.03621 g/cm³ (USGS Bulletin 1421-C,
   Table 1), so the solution's volume is (58.44 + 1000) g ÷ 1.03621 g/mL = 1021 mL, and its molarity 0.979 M */
const NACL1M={g:58.44,kgWater:1.000,rho:1.03621,T:25,src:'usgs1421'};
/* fluoride. Wells: 48 samples from primarily domestic wells of the southern High Plains aquifer, 2001; 16 were "4.0 mg/L (USEPA
   MCL) or larger"; range 0.4 to 8.3, median 2.4 mg/L (OFR 03-345). The standard: 4.0 mg/L (40 CFR 141.62), for public water
   systems only (BEG 2020). The stock follows EPA Method 9214: 5.8, 0.2210 g of NaF made up to 100 mL is 1,000 mg/L of F-;
   5.9, 10.0 mL of it made up to 100 mL is 100 mg/L. The course's standards, chosen to reach up to 4 mg/L: 1.00, 2.00 and 4.00 mL of
   the 100 mg/L solution, each made up to 100.0 mL. Each step names the solution it starts from. */
const FLUORIDE={wells:48,atOrAbove:16,limit:4.0,range:[0.4,8.3],median:2.4,
  stock:{gNaF:0.2210,mL:100.0,mgL:1000},
  steps:[{from:1000,take:10.00,to:100.0}],
  standards:{from:100,take:[1.00,2.00,4.00],to:100.0},src:['ofr03','ecfr','beg2020','twdb2011','epa9214']};
/* the acid rule, word for word; concentrated hydrochloric acid is "about 38% or 12 M" (same page) */
const ACIDRULE={quote:'Always dilute by adding acid to water and not water to acid. Adding water to concentrated acid may cause violent boiling of the solution and splashing.',
  hclM:12,src:'illinois'};
const SALT_MINE={topFt:213,bottomMiles:4,since:1931,src:'mrds'};

/* ---------- the case file: scale at the desalination plant ---------- */
const CASE={
  plant:{opened:2007,mgd:27.5,membrane:15.0,blend:12.5,wells:16,blendWells:16,recovery:0.80,brineMgd:3.5,src:['twdb','usbr159']},
  brine:{Na:3412,Cl:6099,Ca:722,SO4:1410,Mg:191,K:78,SiO2:145,TDS:12763,EC:20565,T:26.0,src:'tarquin'},
  feed:{Ca:147,Mg:38,Na:963.6,K:34,SO4:320,Cl:1600,SiO2:31.2,TDS:3231,src:'macharg'},
  /* Hem (1985, p. 165): dissolved solids "should generally be from 0.55 to 0.75 times the specific conductance ... for waters of
     ordinary composition, up to dissolved-solids concentrations as high as a few thousand milligrams per liter". The brine is
     saltier than that, so the pages say the range is stated for less salty water. */
  hemRatio:[0.55,0.75],setPoint:55000,setPointReport:35000,setPointLab:34200,
  /* the pilot's 48% run (Tarquin 2011, Table 5.1): the water fed to its membrane and its brine, conductivity (µS/cm) and
     dissolved solids (mg/L); the feed tank's set point was 30,000 µS/cm, "approximately 20,000mg/L" */
  run48:{feed:{EC:19875,TDS:12970},brine:{EC:36600,TDS:24100},setPoint:30000},
  /* the sodium plus chloride of Hem's second gypsum limit, mg/L */
  hemNaCl:2500,
  /* the pilot's second stage, as a fraction of the brine recovered */
  runs:[{r:0.35,result:'7 days with no rise in pressure'},{r:0.48,result:'fouled before the end of the second day'},
        {r:0.74,result:'pressure held 3 hours, then climbed until shutdown',fedTDS:9600,brineTDS:34200,permeateTDS:850}],
  antiscalant:[4,20],
  /* gypsum at 25 °C: sulfate in water saturated with it (Hem 1985), pure and with 2,500 mg/L of sodium plus chloride */
  hemSO4:{pure:1480,salty:1800},
  tank:{hot:39,cooled:26},
  /* the temperatures of File 5's table of gypsum's limit (WATEQ4F), °C */
  tankT:[25,26,39],
  sample:{V1:10.00,V2:250.0,M2:0.001068,fictional:true},
  src:['tarquin','macharg','hem','wateq']};
/* gypsum's limit in pure water, g/L of CaSO4, from Hem's 25 °C value and the WATEQ4F fit for log K (Ca and SO4 equal, so the
   limit goes as the square root of K) */
const logKgyp=t=>{const T=t+273.15;return 68.2401-3221.51/T-25.0627*Math.log10(T)};
const logKanh=t=>{const T=t+273.15;return 197.52-8669.8/T-69.835*Math.log10(T)};
function gypsum(t){return S().mgLtoM(CASE.hemSO4.pure,'SO4')*U2.chem.molarMass('CaSO4').g*Math.sqrt(Math.pow(10,logKgyp(t)-logKgyp(25)))}

/* ---------- particle models shared by the lessons and the case file ----------
   Positions in pm. Water has NIST's shape (O-H 95.8 pm, H-O-H 104.5°). An ion is drawn with Shannon's radius (U2.view3d draws
   a ball at 0.42 of the radius it is given, in ball-and-stick mode, so every ion keeps its true size relative to the others).
   water(o, d, w): a molecule with its O at o; d points from between the two H atoms toward the O (the way its arrow of
   charge points, toward the negative end); w lies in the molecule's plane. waterH(o, e, w): the same molecule with one O-H
   bond pointing along e. Each returns [{el,p}] in the order O, H, H. */
const v3=()=>U2.view3d;
const vadd=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vmul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vdot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vlen=a=>Math.sqrt(vdot(a,a)),vnorm=a=>vmul(a,1/(vlen(a)||1));
const vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const perp=(w,d)=>{let q=vsub(w,vmul(d,vdot(w,d)));if(vlen(q)<1e-6)q=vcross(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0]);return vnorm(q)};
const HALF=WATER.angle/2*Math.PI/180;
function water(o,d,w=[1,0,0]){d=vnorm(d);const u=perp(w,d),c=WATER.OH*Math.cos(HALF),sn=WATER.OH*Math.sin(HALF);
  return[{el:'O',p:o},{el:'H',p:vadd(o,vadd(vmul(d,-c),vmul(u,sn)))},{el:'H',p:vadd(o,vadd(vmul(d,-c),vmul(u,-sn)))}]}
function waterH(o,e,w=[0,1,0]){e=vnorm(e);const u=perp(w,e),a=WATER.angle*Math.PI/180,e2=vadd(vmul(e,Math.cos(a)),vmul(u,Math.sin(a)));
  return[{el:'O',p:o},{el:'H',p:vadd(o,vmul(e,WATER.OH))},{el:'H',p:vadd(o,vmul(e2,WATER.OH))}]}
const AXES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
/* the first layer of water around an ion at P: a cation's six waters point their O atoms at it (O 243 pm away for Na+), an
   anion's six waters point one H atom at it (H about 225 pm away, so the O is about 321 pm away). dirs: which of the six
   directions to fill (default all). Returns a list of waters, each [O, H, H]. */
function shell(P,sign,dirs=AXES,dist){return dirs.map((a,k)=>{const w=AXES[(AXES.indexOf(a)+2)%6]||[0,1,0];
  if(sign>0)return water(vadd(P,vmul(a,dist||HYDRATION['Na+'].toO)),vmul(a,-1),w);
  const r=(dist||225)+WATER.OH;return waterH(vadd(P,vmul(a,r)),vmul(a,-1),w)})}
const ION3D={Na:{el:'Na',r:RADII['Na+'],color:'#9a5ae6',label:'Na⁺'},Cl:{el:'Cl',r:RADII['Cl-'],color:'#2fb35a',label:'Cl⁻'},
  Ca:{el:'Ca',r:RADII['Ca2+'],color:'#c9a227',label:'Ca²⁺'}};
/* a block of rock salt, n ions along each edge, centered on the origin: [{el, p, ijk}] (Na where i+j+k is even) */
function rockSalt(n=2){const h=NACL_A/2,out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){const el=(i+j+k)%2?'Cl':'Na';
  out.push({el,p:[(i-(n-1)/2)*h,(j-(n-1)/2)*h,(k-(n-1)/2)*h],ijk:[i,j,k]})}return out}
const MODEL={water,waterH,shell,rockSalt,AXES,ION3D,vadd,vsub,vmul,vnorm,vlen,vdot,vcross};

/* ---------- style shared by the unit's models ---------- */
const STY=`
.chem{text-transform:none}
.u8sim .ctl{display:flex;flex-wrap:wrap;gap:.4em .8em;align-items:center;margin:.2em 0 .35em}
.u8sim .ros{display:flex;flex-wrap:wrap;gap:.35em .5em;margin:.35em 0}
.u8sim .ros .ro{flex:1 1 9em;min-width:9em}
.u8sim .ros .ro span{font-variant-numeric:tabular-nums}
.u8sim .simnote{font-size:.8em;color:var(--muted);margin:.3em 0 0}
/* a dissolving scene has no reactants and products, so the animation's atom tally is not shown */
.u8sim.u8dis .a3side{display:none}
/* a book page gives a step-through model a real drawing area: the kit lets only a model whose canvas is its direct child
   grow into the rest of the page, and holds every other one at 150 px. Here the root, its row and its view box grow as
   columns, so the canvas takes the space left; the reader still shrinks it toward 150 px when the page is short */
main.book .pbody>[data-sim].u8dis{flex:1 1 auto}
main.book .pbody>[data-sim].u8dis .a3row{flex:1 1 auto;min-height:0}
main.book .pbody>[data-sim].u8dis .a3view{display:flex;flex-direction:column}
main.book .pbody>[data-sim].u8dis .cv{min-height:260px}
/* a model whose detail needs room (.u8tall) starts taller, so the check after it moves to the next page */
main.book .pbody>[data-sim].u8tall .cv{min-height:330px}
/* a unit struck through where it cancels */
.cx{text-decoration:line-through;text-decoration-color:var(--bad);text-decoration-thickness:1.5px}`;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u8common')){const s=document.createElement('style');s.id='u8common';s.textContent=STY;document.head.prepend(s)}

U2.U8={SRC,WATER,HYDRATION,RADII,DISSOLVE,COND,CURVES,NA2SO4,CE2SO43,SUCROSE,O2,o2,TCEQ,POND,CO2,HEATPACK,CUBE,TEA,KSP,HARDCLASS,
  hardClass,kappa,EDWARDS,SAWS,hardMmol,SCALE,SALINE,CUSO4,NACL1M,FLUORIDE,ACIDRULE,SALT_MINE,CASE,logKgyp,logKanh,gypsum,NACL_A,MODEL};
})();
