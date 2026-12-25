// Lesson 8.5: every fact the deck states, recomputed here from the lesson sheet's own data (workshop/lessons/8-5.md, "Data the deck may
// use": Table 4.1's rows, the ions, the molar masses printed in the reading, the solubilities, the USGS classes) and not from the deck's
// code. Used by chem.js (the placed deck) and scratch-check.js (the bench). Same shape as parts/lessons/8-3/facts.js: ARITH holds the
// printed values [name, value, as printed]; STAGES the facts of each of the 30 stages [animation, stage, meta => [name, pass, info]];
// NUM the lines of the slides that print a number [slide, text, true when it recomputes].
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* rounding half up to n significant figures (the page's way: each intermediate to 4, the answer to 3) */
const sf=(x,n)=>{const e=Math.floor(Math.log10(Math.abs(x))),f=Math.pow(10,n-1-e);return Math.floor(x*f+.5+1e-9)/f};
/* ---------- data, copied from the lesson sheet ---------- */
/* the ions: charge; group 1 (g1) and group 2 metal (g2) cations; formula part (a polyatomic ion stays whole) */
const IONS={'NH4+':[1,'NH4',1],'Li+':[1,'Li',0,'g1'],'Na+':[1,'Na',0,'g1'],'K+':[1,'K',0,'g1'],'Rb+':[1,'Rb',0,'g1'],'Cs+':[1,'Cs',0,'g1'],'Ag+':[1,'Ag'],
  'Mg2+':[2,'Mg',0,'g2'],'Ca2+':[2,'Ca',0,'g2'],'Sr2+':[2,'Sr',0,'g2'],'Ba2+':[2,'Ba',0,'g2'],'Zn2+':[2,'Zn'],'Pb2+':[2,'Pb'],'Hg22+':[2,'Hg2',1],'Fe3+':[3,'Fe'],
  'F-':[-1,'F'],'Cl-':[-1,'Cl'],'Br-':[-1,'Br'],'I-':[-1,'I'],'OH-':[-1,'OH',1],'NO3-':[-1,'NO3',1],'C2H3O2-':[-1,'C2H3O2',1],'HCO3-':[-1,'HCO3',1],'ClO3-':[-1,'ClO3',1],
  'SO42-':[-2,'SO4',1],'CO32-':[-2,'CO3',1],'CrO42-':[-2,'CrO4',1],'PO43-':[-3,'PO4',1],'S2-':[-2,'S']};
/* OpenStax Chemistry 2e Table 4.1, the lesson sheet's rows: soluble?, these ions, the exceptions, the row's sentence */
const TABLE=[
  [true,['NH4+','g1'],[],'Compounds of NH₄⁺ and of the group 1 cations (Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺) dissolve, with no exceptions.'],
  [true,['Cl-','Br-','I-'],['Ag+','Hg22+','Pb2+'],'Chlorides, bromides and iodides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺.'],
  [true,['F-'],['g2','Pb2+','Fe3+'],'Fluorides dissolve, except with the group 2 metal cations, Pb²⁺ and Fe³⁺.'],
  [true,['C2H3O2-','HCO3-','NO3-','ClO3-'],[],'Acetates, hydrogen carbonates, nitrates and chlorates dissolve, with no exceptions.'],
  [true,['SO42-'],['Ag+','Ba2+','Ca2+','Hg22+','Pb2+','Sr2+'],'Sulfates dissolve, except with Ag⁺, Ba²⁺, Ca²⁺, Hg₂²⁺, Pb²⁺ and Sr²⁺.'],
  [false,['CO32-','CrO42-','PO43-','S2-'],['g1','NH4+'],'Carbonates, chromates, phosphates and sulfides do not dissolve, except with the group 1 cations and NH₄⁺.'],
  [false,['OH-'],['g1','Ba2+'],'Hydroxides do not dissolve, except with the group 1 cations and Ba²⁺.']];
const member=(ion,list)=>list.includes(ion)||list.includes(IONS[ion][3]);
/* the verdict of a cation-anion pair: the cation's row 0 first, else the anion's row and its exceptions */
function verdict(cat,an){if(member(cat,TABLE[0][1]))return {soluble:true,row:0,exception:false};
  for(let r=1;r<TABLE.length;r++)if(TABLE[r][1].includes(an)){const ex=member(cat,TABLE[r][2]);return {soluble:ex!==TABLE[r][0],row:r,exception:ex}}
  return {soluble:null,row:null,exception:false}}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function formula(cat,an){const [zc,fc,pc]=IONS[cat],[za,fa,pa]=IONS[an],g=gcd(zc,-za),nc=-za/g,na=zc/g;
  const part=(f,n,p)=>n===1?f:p?'('+f+')'+n:f+n;return part(fc,nc,pc)+part(fa,na,pa)}
/* mixing two solutions: the cations trade partners; the insoluble pair precipitates; the spectators are the ions not in it */
function mixing(a,b){const pairs=[[a[0],b[1]],[b[0],a[1]]].map(([c,n])=>({f:formula(c,n),cat:c,an:n,...verdict(c,n)}));
  const solid=pairs.filter(p=>p.soluble===false),inSolid=solid.flatMap(p=>[p.cat,p.an]);
  return {pairs,solid:solid.map(p=>p.f),spectators:[...a,...b].filter(i=>!inSolid.includes(i)),reaction:solid.length>0}}
const uni=f=>f.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
/* the well plate (the lesson sheet's "Try it: a well plate"): nitrates down, sodium salts across */
const PLATE={rows:['Ag+','Ba2+','Zn2+','Pb2+'],cols:['I-','CO32-','PO43-','F-']};
const WELLS=PLATE.rows.flatMap(r=>PLATE.cols.map(c=>mixing([r,'NO3-'],['Na+',c]).solid[0]||null));
const CLEAR=['AgF','BaI2','ZnI2','ZnF2'];
/* solubilities (the reading, 25 °C): sodium chloride about 36 g per 100 g of water; calcium sulfate about 0.2 g per 100 g of water,
   about 2.1 g in a liter; silver chloride about 0.002 g in a liter */
const AMOUNTS={NaCl:36,CaSO4:.2,CaSO4L:2.1,AgClL:.002,T:25};
/* the mass of a precipitate (the lesson sheet's we10, we12, we11 and the you-do rows; the reading's molar masses) */
const M={KBr:119.00,AgBr:187.77,AgNO3:169.87,Ag2CO3:275.75,Na3PO4:163.94,Ca3PO42:310.17,AgCl:143.32,CaCO3:100.09};
function mass(g,Mr,ratio,Ms){const mol=sf(g/Mr,4),mols=sf(mol*ratio,4);return {mol,mols,g:sf(mols*Ms,3),exact:g/Mr*ratio*Ms}}
const W={we10:mass(2.00,M.KBr,1,M.AgBr),we12:mass(1.70,M.AgNO3,1/2,M.Ag2CO3),we11:mass(1.64,M.Na3PO4,1/2,M.Ca3PO42),
  yd1:mass(1.19,M.KBr,1,M.AgBr),yd2:mass(1.20,M.AgNO3,1/2,M.Ag2CO3),yd3:mass(2.20,M.Na3PO4,1/2,M.Ca3PO42),s7:.0100*M.AgCl,ratio:AMOUNTS.CaSO4L/AMOUNTS.AgClL};
/* hardness (USGS): soft 0 to 60, moderately hard 61 to 120, hard 121 to 180, very hard above 180 mg/L as CaCO3 */
const HARD=[[60,'soft'],[120,'moderately hard'],[180,'hard'],[Infinity,'very hard']],hclass=v=>HARD.find(([m])=>v<=m)[1];
const ARITH=[['tubes: 2.1 ÷ 0.002, to one significant figure ("about 1,000 times more")',sf(W.ratio,1),'1,000'],
  ['we10 mol KBr',W.we10.mol,'0.01681'],['we10 mol AgBr',W.we10.mols,'0.01681'],['we10 g AgBr',W.we10.g,'3.16'],
  ['we12 mol AgNO3',W.we12.mol,'0.01001'],['we12 mol Ag2CO3',W.we12.mols,'0.005005'],['we12 g Ag2CO3',W.we12.g,'1.38'],
  ['we11 mol Na3PO4',W.we11.mol,'0.01000'],['we11 mol Ca3(PO4)2',W.we11.mols,'0.005000'],['we11 g Ca3(PO4)2',W.we11.g,'1.55'],
  ['you do 1 mol',W.yd1.mol,'0.01000'],['you do 1 g',W.yd1.g,'1.88'],['you do 2 mol',W.yd2.mol,'0.007064'],['you do 2 ÷ 2',W.yd2.mols,'0.003532'],['you do 2 g',W.yd2.g,'0.974'],
  ['you do 3 mol',W.yd3.mol,'0.01342'],['you do 3 ÷ 2',W.yd3.mols,'0.006710'],['you do 3 g',W.yd3.g,'2.08'],['s7 g AgCl',W.s7,'1.43']];
/* each you-do row gives the same answer unrounded (plan slide 19) */
const UNROUNDED=[['yd1',W.yd1],['yd2',W.yd2],['yd3',W.yd3]].map(([k,w])=>[k,sf(w.exact,3)===w.g]);
/* San Antonio Water System's 2012 report (tests in 2011, main system): total hardness 198 to 316 mg/L as CaCO3 */
const SAWS={lo:198,hi:316};
/* sodium stearate C17H35CO2Na: its stearate ion has 18 carbon atoms in a chain */
const SOAP={formula:'C17H35CO2',carbons:17+1};
/* the page's missions (slide 26) */
const MISSIONS=[['Which rule decides',6],['Will it precipitate',4],['Hard water',4]];
const RIDE={H:[52,44,50],MARK:48};
/* every line of the slides that prints a number: [slide, the text as the slide shows it, true when it recomputes from the data above]
   (chem.js removes each from the slide's text, longest first, and then finds no number left but timers, steps, question numbers,
   objective codes, "Table 4.1", "group 1" and slide lists) */
const z=k=>IONS[k][0];
const NUM=[
  ['s02','They are 52 in, 44 in and 50 in tall.',eq(RIDE.H,[52,44,50])],
  ['s02','Two may ride. The 44 in rider must wait.',RIDE.H.filter(h=>h>=RIDE.MARK).length===2&&eq(RIDE.H.filter(h=>h<RIDE.MARK),[44])],
  ['s03','Total hardness: 198 to 316 mg/L as calcium carbonate.',SAWS.lo===198&&SAWS.hi===316&&hclass(SAWS.lo)==='very hard'],
  ['s03','The USGS calls anything above 180 mg/L very hard.',hclass(180)==='hard'&&hclass(181)==='very hard'],
  ['s06','Each amount dissolves at 25 °C.',AMOUNTS.T===25],
  ['s06','about 0.002 g',AMOUNTS.AgClL===.002],
  ['s12','12 wells form a solid. 4 stay clear.',WELLS.filter(Boolean).length===12&&WELLS.filter(w=>!w).length===4],
  ['s16','Charge: +2 and −2 make 0.',z('Sr2+')===2&&z('SO42-')===-2&&formula('Sr2+','SO42-')==='SrSO4'],
  ['s16','3Mg²⁺(aq) + 2PO₄³⁻(aq) → Mg₃(PO₄)₂(s)',formula('Mg2+','PO43-')==='Mg3(PO4)2'&&3*z('Mg2+')+2*z('PO43-')===0],
  ['s16','3 × (+2) + 2 × (−3) = 0',z('Mg2+')===2&&z('PO43-')===-3&&3*2+2*-3===0],
  ['s16','2Ag⁺(aq) + CrO₄²⁻(aq) → Ag₂CrO₄(s)',formula('Ag+','CrO42-')==='Ag2CrO4'],
  ['s16','Two +1 charges balance one −2 charge.',2*z('Ag+')+z('CrO42-')===0&&z('Ag+')===1],
  ['s16','The 2 comes from balancing charge.',-z('CrO42-')/z('Ag+')===2],
  ['s17','2.00 g of KBr reacts with excess AgNO₃.',agrees(W.we10.mol,'0.01681')],
  ['s17','More than 2.00 g of solid, or less?',W.we10.g>2.00],
  ['s17','2.00 g KBr ÷ 119.00 g/mol = 0.01681 mol.',M.KBr===119.00&&agrees(2.00/M.KBr,'0.01681')],
  ['s17','0.01681 mol × 187.77 g/mol = 3.16 g',M.AgBr===187.77&&agrees(W.we10.mols*M.AgBr,'3.16')],
  ['s17','A reaction forms 0.0100 mol of silver chloride (143.32 g/mol).',M.AgCl===143.32],
  ['s17','0.0100 mol × 143.32 g/mol = 1.43 g',agrees(.0100*M.AgCl,'1.43')],
  ['s17','1.43 g',agrees(W.s7,'1.43')],
  ['s17','143 g',agrees(M.AgCl,'143')],
  ['s17','0.0100 g',agrees(W.s7/M.AgCl,'0.0100')],
  ['s17','0.0100 mol',agrees(W.s7/M.AgCl,'0.0100')],
  ['s18','0 to 60 mg/L',hclass(0)==='soft'&&hclass(60)==='soft'&&hclass(61)!=='soft'],
  ['s18','61 to 120 mg/L',hclass(61)==='moderately hard'&&hclass(120)==='moderately hard'],
  ['s18','121 to 180 mg/L',hclass(121)==='hard'&&hclass(180)==='hard'],
  ['s18','more than 180 mg/L',hclass(180.5)==='very hard'],
  ['s18','Each soap ion has 18 carbon atoms in a chain.',SOAP.carbons===18],
  ['s18','a hardness of 170 mg/L as CaCO₃',hclass(170)==='hard'],
  ['s19','1.70 g of AgNO₃ reacts with excess Na₂CO₃.',agrees(W.we12.mol,'0.01001')],
  ['s19','2AgNO₃ + Na₂CO₃ → Ag₂CO₃(s) + 2NaNO₃',formula('Ag+','CO32-')==='Ag2CO3'],
  ['s19','AgNO₃ 169.87 g/mol, Ag₂CO₃ 275.75 g/mol',M.AgNO3===169.87&&M.Ag2CO3===275.75],
  ['s19','1.70 g ÷ 169.87 g/mol = 0.01001 mol',agrees(1.70/M.AgNO3,'0.01001')],
  ['s19','÷ 2 = 0.005005 mol',agrees(W.we12.mol/2,'0.005005')],
  ['s19','× 275.75 g/mol = 1.38 g',agrees(W.we12.mols*M.Ag2CO3,'1.38')],
  ['s19','1.64 g of Na₃PO₄ reacts with excess CaCl₂.',agrees(W.we11.mol,'0.01000')],
  ['s19','2Na₃PO₄ + 3CaCl₂ → Ca₃(PO₄)₂(s) + 6NaCl',formula('Ca2+','PO43-')==='Ca3(PO4)2'],
  ['s19','Na₃PO₄ 163.94 g/mol, Ca₃(PO₄)₂ 310.17 g/mol',M.Na3PO4===163.94&&M.Ca3PO42===310.17],
  ['s19','1.64 g ÷ 163.94 g/mol = 0.01000 mol',agrees(1.64/M.Na3PO4,'0.01000')],
  ['s19','÷ 2 = 0.005000 mol',agrees(W.we11.mol/2,'0.005000')],
  ['s19','× 310.17 g/mol = 1.55 g',agrees(W.we11.mols*M.Ca3PO42,'1.55')],
  ['s19','1.19 g KBr, excess AgNO₃.',agrees(W.yd1.mol,'0.01000')],
  ['s19','KBr 119.00, AgBr 187.77 g/mol',M.KBr===119.00&&M.AgBr===187.77],
  ['s19','1.19 g ÷ 119.00 g/mol = 0.01000 mol',agrees(1.19/M.KBr,'0.01000')],
  ['s19','× 187.77 g/mol = 1.88 g',agrees(W.yd1.mols*M.AgBr,'1.88')],
  ['s19','1.20 g AgNO₃, excess Na₂CO₃.',agrees(W.yd2.mol,'0.007064')],
  ['s19','AgNO₃ 169.87, Ag₂CO₃ 275.75 g/mol',M.AgNO3===169.87&&M.Ag2CO3===275.75],
  ['s19','1.20 g ÷ 169.87 g/mol = 0.007064 mol',agrees(1.20/M.AgNO3,'0.007064')],
  ['s19','÷ 2 = 0.003532 mol',agrees(W.yd2.mol/2,'0.003532')],
  ['s19','× 275.75 g/mol = 0.974 g',agrees(W.yd2.mols*M.Ag2CO3,'0.974')],
  ['s19','2.20 g Na₃PO₄, excess CaCl₂.',agrees(W.yd3.mol,'0.01342')],
  ['s19','Na₃PO₄ 163.94, Ca₃(PO₄)₂ 310.17 g/mol',M.Na3PO4===163.94&&M.Ca3PO42===310.17],
  ['s19','2.20 g ÷ 163.94 g/mol = 0.01342 mol',agrees(2.20/M.Na3PO4,'0.01342')],
  ['s19','÷ 2 = 0.006710 mol',agrees(W.yd3.mol/2,'0.006710')],
  ['s19','× 310.17 g/mol = 2.08 g',agrees(W.yd3.mols*M.Ca3PO42,'2.08')],
  ['s19','÷ 2 =',W.yd2.mols===sf(W.yd2.mol/2,4)&&W.yd3.mols===sf(W.yd3.mol/2,4)],
  ['s24','198 to 316 mg/L as CaCO₃: very hard.',hclass(SAWS.lo)==='very hard'&&hclass(SAWS.hi)==='very hard'],
  ['s24',' 198 316 ',SAWS.lo===198&&SAWS.hi===316],
  ['s26','6 compounds',MISSIONS[0][1]===6],
  ['s26','4 cases',MISSIONS[1][1]===4&&MISSIONS[2][1]===4]];
/* ---------- the captions (plan section 4) ---------- */
const COLORS='Atom colors show the element, not the charge.';
const CAP={home:'An illustration.',tubes:'A drawing, not a student lab.',mix:'A model. Water molecules are left out. Real solutions hold far more ions. '+COLORS,
  plate:'A simulation. It follows Table 4.1, not measurements.',lattice:'A model, not to scale. The ions are drawn apart so all eight show. '+COLORS,
  soap:'A sketch, not to scale. Each soap ion has 18 carbon atoms in a chain. The negative ions that came with Ca²⁺ are not drawn. Magnesium ions do the same. '+COLORS,heat:'An illustration of a water heater, not to scale.'};
const texts=m=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' '));
const has=(m,...t)=>t.every(x=>texts(m).includes(x)),none=(m,re)=>!texts(m).some(s=>re.test(s));
const count=(m,s)=>texts(m).filter(x=>x===s).length,geo=(m,k)=>((m.cur||{}).geo||{})[k];
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{let p;try{p=fn(m)}catch(e){p=false}return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:undefined,geo:(m.cur||{}).geo})]}]);
/* ride: the sign, the post's mark at 48 in, the riders on the ground at the post's scale; the calls only on call */
const SIGN=['Everyone may ride.','Except: riders under 48 in.'],H=[52,44,50],MARK=48,call=h=>h>=MARK?'may ride':'must wait';
/* the sign clear of the stairs' railing and of the post by 12 px or more */
const signOK=g=>g.sign.x0>=g.sign.rail+12&&g.sign.x1<=g.sign.postL-12&&g.stairs.foot<g.sign.x0;
const riders=m=>{const g=geo(m,'ride');return signOK(g)&&g.riders.length===3&&g.riders.every((r,i)=>r.h===H[i]&&near(r.foot,g.ground,.01)&&near(r.foot-r.top,r.h*g.s,.6)&&(r.h<MARK?r.top>g.mark:r.top<g.mark))&&near(g.ground-g.mark,MARK*g.s,.6)};
S('ride','sign','the sign in two lines, the post with "48 in"; no rider, no call',m=>has(m,...SIGN,'48 in')&&signOK(geo(m,'ride'))&&eq(m.heights,[])&&none(m,/may ride$|must wait|52 in|44 in|50 in/)&&m.caption===null);
S('ride','kids','three riders 52, 44 and 50 in on the ground, drawn to the post\'s scale, the 44 in head below the mark; no call',m=>eq(m.heights,H)&&has(m,'52 in','44 in','50 in','48 in')&&riders(m)&&none(m,/^may ride$|must wait/)&&eq(m.calls,[]));
S('ride','call','the calls "may ride", "must wait", "may ride", each the rule applied',m=>eq(m.calls,H.map(call))&&count(m,'may ride')===2&&count(m,'must wait')===1&&riders(m)&&eq(m.rule,H.map(h=>h>=MARK)));
/* home: the tub's ring inside its wall; the heater's element through the side wall, pipes through the top, the crust on the element */
const noSource=/hard|ion|calcium|magnesium|Ca²|Mg²|carbonate|stearate|limestone|rock|from/i;
const tubOK=t=>t.ring.x0>=t.iL-.01&&t.ring.x1<=t.iR+.01&&t.ring.y0>t.top&&t.ring.y1<=t.straightTo&&t.feet.every(f=>near(f.y1,t.floor,.01))&&t.bottom<t.floor;
const heaterOK=h=>{const T=h.tank,E=h.element,C=h.crust;return near(T.bottom,h.floor,.01)&&E.fitting[0]<T.x0&&E.fitting[1]>T.x0&&E.x0<T.x0&&E.tip<T.iR&&E.y>T.iT&&E.y<T.iB&&
  h.pipes.length===2&&h.pipes.every(p=>p.y0<T.top&&p.y1>T.iT&&p.y1<T.iB&&p.x>T.iL&&p.x<T.iR)&&C&&C.t>0&&C.x0>=T.iL-.01&&C.x1<=T.iR&&C.y0>=T.iT&&C.y1<=T.iB&&C.y0<E.legs[0]&&C.y1>E.legs[1]&&C.x1>E.tip};
S('home','tub','an empty tub, the ring of scum on its inner wall, "soap scum"; no word names hard water, ions or a source',m=>has(m,'soap scum')&&none(m,noSource)&&tubOK(geo(m,'home').tub)&&!geo(m,'home').heater&&m.caption===CAP.home);
S('home','heater','the heater cut open: pipes through the top, the element through the side wall, scale on the element only; no source named',m=>has(m,'soap scum','scale')&&none(m,noSource)&&tubOK(geo(m,'home').tub)&&heaterOK(geo(m,'home').heater)&&m.caption===CAP.home);
/* tubes */
const TUBE=[['sodium chloride','Na+','Cl-'],['calcium sulfate','Ca2+','SO42-'],['silver chloride','Ag+','Cl-']];
/* the shelf holds each tube above its water line (the water line shows); the rack clear of the 25 °C chip by 12 px or more */
const tubeGeo=(m,solid,view)=>{const g=geo(m,'tubes'),R=g.rack;return g.view===view&&g.tubes.length===3&&R.x1+12<=g.chip.x0&&g.tubes.every((t,i)=>near(t.water.top-t.top,(t.bottom-t.top)/3,.6)&&near(t.bottom,R.base,.01)&&R.shelf[0]>t.top&&R.shelf[1]<t.water.top&&t.x0>R.x0&&t.x1<R.x1&&
  (solid[i]?t.solid&&t.solid.x0>=t.x0&&t.solid.x1<=t.x1&&t.solid.bottom<=t.bottom&&t.solid.top>t.water.top:!t.solid))};
const verdicts=TUBE.map(([,c,a])=>verdict(c,a).soluble?'soluble':'insoluble');
const noAmount=/\d+(\.\d+)? g|liter|times/;
S('tubes','shake/still','three tubes upright in the rack, water two-thirds up, the same solid in each; no amounts, no verdict',m=>has(m,...TUBE.map(t=>t[0]),'25 °C')&&tubeGeo(m,[1,1,1],'tall')&&none(m,noAmount)&&none(m,/soluble|dissolve/)&&m.caption===CAP.tubes);
S('tubes','shake','sodium chloride clear; the other two keep their solid; verdicts soluble, insoluble, insoluble by Table 4.1',m=>tubeGeo(m,[0,1,1],'tall')&&eq(m.verdicts,verdicts)&&eq(verdicts,['soluble','insoluble','insoluble'])&&eq(m.exceptions,[false,true,true])&&none(m,noAmount));
S('tubes','amounts','the reading\'s amounts in its own units; the bracket joins the two per-liter values, 2.1 ÷ 0.002 about 1,000',m=>tubeGeo(m,[0,1,1],'short')&&has(m,'about 36 g in 100 g of water','about 0.2 g in 100 g of water about 2.1 g in a liter','about 0.002 g in a liter','about 1,000 times more')&&
  near(m.ratio,W.ratio,1e-9)&&Math.round(W.ratio/1000)===1&&m.amounts.NaCl.g===AMOUNTS.NaCl&&m.amounts.CaSO4.g===AMOUNTS.CaSO4&&m.amounts.CaSO4.gL===AMOUNTS.CaSO4L&&m.amounts.AgCl.gL===AMOUNTS.AgClL);
/* mix: every ion inside its beaker's water, no two overlap, every beaker neutral; the solid's ions the insoluble pair */
const Z={Ag:1,K:1,Na:1,Ca:2,Cl:-1,NO3:-1};
const beakersOf=g=>g.beakers.map(b=>({b,ions:g.ions.filter(o=>o.x>b.iL&&o.x<b.iR&&o.y>b.wt&&o.y<b.floor)}));
const mixGeo=(m,n,counts)=>{const g=geo(m,'mix'),B=beakersOf(g);if(B.length!==n||B.reduce((a,q)=>a+q.ions.length,0)!==g.ions.length)return false;
  const inWater=B.every(({b,ions})=>ions.every(o=>o.x-o.r>=b.iL-.5&&o.x+o.r<=b.iR+.5&&o.y-o.r>=b.wt-.5&&o.y+o.r<=b.floor+.5));
  const neutral=B.every(({ions})=>ions.reduce((a,o)=>a+Z[o.el],0)===0);
  const kinds=B.map(({ions})=>{const c={};ions.forEach(o=>c[o.el]=(c[o.el]||0)+1);return c});
  return inWater&&neutral&&eq(kinds,counts)};
const apartAll=g=>g.ions.every((a,i)=>g.ions.every((b,j)=>j<=i||Math.hypot(a.x-b.x,a.y-b.y)>=a.r+b.r-6.01));
const AG=[['Ag+','NO3-'],['K+','Cl-']],CA=[['Ca2+','Cl-'],['Na+','NO3-']],PAG=mixing(...AG),PCA=mixing(...CA);
const noProduct=/AgCl|KNO₃|solid|precipitat|white/;
S('mix','two','silver nitrate (3 Ag⁺, 3 NO₃⁻) and potassium chloride (3 K⁺, 3 Cl⁻) solutions, each neutral; no product named',m=>mixGeo(m,2,[{NO3:3,Ag:3},{K:3,Cl:3}])&&has(m,'silver nitrate solution','potassium chloride solution')&&none(m,noProduct)&&!geo(m,'mix').patch&&m.caption===CAP.mix);
S('mix','poured','one beaker, the level higher, the twelve ions spread, "four kinds of ions"; no solid, no product named',m=>{const g=geo(m,'mix');return mixGeo(m,1,[{NO3:3,K:3,Ag:3,Cl:3}])&&g.levels.poured<g.levels.two&&apartAll(g)&&has(m,'four kinds of ions')&&none(m,noProduct)&&!g.patch});
const blockOK=g=>{const b=g.beakers[0],mv=g.ions.filter(o=>o.mover),ag=mv.filter(o=>o.el==='Ag'),cl=mv.filter(o=>o.el==='Cl'),d=ag[0]&&(ag[0].r-3)+(cl[0].r-3);
  if(ag.length!==3||cl.length!==3)return false;const ys=[...new Set(mv.map(o=>Math.round(o.y)))].sort((a,c)=>a-c);if(ys.length!==2)return false;
  const row=y=>mv.filter(o=>Math.round(o.y)===y).sort((a,c)=>a.x-c.x).map(o=>o.el);
  const alt=eq(row(ys[0]),['Ag','Cl','Ag'])&&eq(row(ys[1]),['Cl','Ag','Cl']);
  const touch=mv.every(a=>mv.some(o=>o!==a&&near(Math.hypot(a.x-o.x,a.y-o.y),d,.6)));
  /* the block rests on the floor: its lowest edge (the large Cl⁻ of the bottom row) within 8 px of it, nothing through it */
  const bot=mv.filter(o=>Math.round(o.y)===ys[1]),floor=bot.every(o=>o.y+o.r<=b.floor+.01)&&Math.max(...bot.map(o=>o.y+o.r))>=b.floor-8;
  const onPatch=g.patch&&mv.every(o=>o.x-o.r>=g.patch.x0&&o.x+o.r<=g.patch.x1&&o.y-o.r>=g.patch.y0&&o.y+o.r<=g.patch.y1+3)&&g.patch.y1<=b.floor+.01;
  return alt&&touch&&floor&&onPatch};
S('mix','solid','the 3 Ag⁺ and 3 Cl⁻ in a 2 × 3 block, alternating, on the floor; the solid the insoluble pair; "AgCl(s), a white solid"; no spectators named',m=>{const g=geo(m,'mix');
  return mixGeo(m,1,[{NO3:3,K:3,Ag:3,Cl:3}])&&blockOK(g)&&eq(PAG.solid,['AgCl'])&&eq(m.insoluble,PAG.solid)&&has(m,'AgCl(s), a white solid')&&none(m,/still dissolved|unchanged|spectator|joined/)});
S('mix','spect','the chips "K⁺ and NO₃⁻: still dissolved, unchanged" and "Ag⁺ and Cl⁻: joined the solid"; the spectators those of the reaction',m=>{const g=geo(m,'mix');
  return mixGeo(m,1,[{NO3:3,K:3,Ag:3,Cl:3}])&&blockOK(g)&&has(m,'K⁺ and NO₃⁻: still dissolved, unchanged','Ag⁺ and Cl⁻: joined the solid','AgCl(s), a white solid')&&eq(m.spectators,PAG.spectators)&&eq(PAG.spectators,['NO3-','K+'])});
S('mix','none/two','calcium chloride (1 Ca²⁺, 2 Cl⁻) and sodium nitrate (2 Na⁺, 2 NO₃⁻) solutions, each neutral; no outcome named',m=>mixGeo(m,2,[{Ca:1,Cl:2},{Na:2,NO3:2}])&&has(m,'calcium chloride solution','sodium nitrate solution')&&none(m,/solid|precipitat|reaction|dissolved/)&&!geo(m,'mix').patch);
S('mix','none','one beaker, the seven ions spread, no solid; no reaction by Table 4.1; "all four kinds still dissolved"',m=>{const g=geo(m,'mix');return mixGeo(m,1,[{Ca:1,Cl:2,Na:2,NO3:2}])&&apartAll(g)&&!g.patch&&m.reaction===false&&PCA.reaction===false&&has(m,'all four kinds still dissolved')});
/* plate */
const plateGeo=m=>{const g=geo(m,'plate'),P=g.plate;return g.wells.length===16&&g.key.length===2&&g.key.every(k=>k.x0>P.x1+12)&&g.wells.every(w=>w.r>=35&&w.x-w.r>P.x0&&w.x+w.r<P.x1&&w.y-w.r>P.y0&&w.y+w.r<P.y1)&&
  g.wells.every((w,i)=>w.solid===WELLS[i]&&(w.solid==='PbI2'?w.color==='pbi2':w.solid?w.color==='ppt':w.color===null))};
const LBL=['AgNO₃','Ba(NO₃)₂','Zn(NO₃)₂','Pb(NO₃)₂','NaI','Na₂CO₃','Na₃PO₄','NaF','rows: nitrate solutions','columns: sodium salts'];
S('plate','empty','16 wells of water, the row and column names; every well clear, no count',m=>plateGeo(m)&&has(m,...LBL)&&m.shown===false&&none(m,/solid|clear|dissolve|\d+ /)&&m.caption===CAP.plate);
S('plate','mixed','12 wells form a solid (lead(II) iodide yellow), 4 clear: AgF, BaI₂, ZnI₂, ZnF₂; "12 solids, 4 clear"',m=>plateGeo(m)&&m.shown&&!m.ringed&&eq(m.wells,WELLS)&&WELLS.filter(Boolean).length===12&&
  eq(PLATE.rows.flatMap(r=>PLATE.cols.map(c=>formula(r,c))).filter((f,i)=>!WELLS[i]),CLEAR)&&has(m,'12 solids, 4 clear'));
S('plate','clear','a ring around each clear well; "both new pairs dissolve"',m=>plateGeo(m)&&m.ringed&&eq(m.clear,WELLS.map((w,i)=>w?null:i).filter(i=>i!=null))&&has(m,'12 solids, 4 clear','both new pairs dissolve'));
/* lattice */
S('lattice','agcl','four Ag⁺ and four Cl⁻ at alternate corners, each Ag⁺ with three Cl⁻; every sphere 84% visible or more; the radii 115 and 181 pm',m=>{const g=geo(m,'lattice');
  return m.ag===4&&m.cl===4&&m.alternate&&g.share.length===8&&g.share.every(v=>v>=.84)&&m.radii.Ag===115&&m.radii.Cl===181&&has(m,'Ag⁺ 115 pm','Cl⁻ 181 pm')&&m.caption===CAP.lattice&&m.a>m.touching});
/* mass */
/* the funnel rests in the neck: its cone's outer surface meets the neck's inner edge at the rim (within 3 px); its stem inside the neck */
const labGeo=(m,paper)=>{const g=geo(m,'mass'),F=g.flask,U=g.funnel;const stem=U.stem[0]>=F.neck[0]&&U.stem[1]<=F.neck[1]&&U.foot>F.rim&&U.foot<F.neckBottom&&F.liquid>F.neckBottom&&F.liquid<F.floor&&
  near(U.atRim,(F.neck[1]-F.neck[0])/2,3)&&U.apex>F.rim&&U.rim<F.rim;
  if(!paper)return stem&&!g.paper;const P=g.paper,half=y=>U.w/2*(U.apex-y)/(U.apex-U.rim),inP=P.rim>U.rim&&P.apex<U.apex&&P.w/2<half(P.rim);
  const sol=g.solidOnPaper.top>P.rim&&g.solidOnPaper.bottom<=P.apex;return stem&&inP&&sol};
S('mass','filter','the funnel\'s stem inside the flask\'s neck, the paper cone inside the funnel, the solid inside the paper; no color named',m=>labGeo(m,true)&&has(m,'the solid stays on the paper')&&none(m,/white|yellow|gr[ae]y|cream|\d/));
S('mass','dry','the paper flat on the balance pan with its dry solid; the display "? g" only',m=>{const g=geo(m,'mass');return labGeo(m,false)&&near(g.flat.y1,g.pan.y,.01)&&g.flat.x0>=g.pan.x0&&g.flat.x1<=g.pan.x1&&has(m,'? g',"the dry solid's mass")&&none(m,/\d/)&&m.display==='? g'});
const ROADT=['grams','moles','moles of solid','grams of solid','÷ molar mass','× mole ratio','× molar mass'];
const roadChips={'road/we10':['2.00 g KBr','0.01681 mol','0.01681 mol AgBr','3.16 g AgBr'],'road/ido':['1.70 g AgNO₃','0.01001 mol','0.005005 mol Ag₂CO₃','1.38 g'],'road/wedo':['1.64 g Na₃PO₄','0.01000 mol','0.005000 mol Ca₃(PO₄)₂','1.55 g']};
const roadW={'road/we10':W.we10,'road/ido':W.we12,'road/wedo':W.we11},roadG={'road/we10':2.00,'road/ido':1.70,'road/wedo':1.64};
Object.keys(roadChips).forEach(st=>S('mass',st,'the four-box road, its arrows, the chips '+roadChips[st].join(', ')+', each recomputed the page\'s way',m=>{const g=geo(m,'mass'),w=roadW[st];
  return has(m,...ROADT,...roadChips[st])&&texts(m).filter(s=>/\d/.test(s)).length===4&&g.road.mol===w.mol&&g.road.mols===w.mols&&g.road.gs===w.g&&g.road.g===roadG[st]&&
    agrees(w.mol,roadChips[st][1].split(' ')[0])&&agrees(w.mols,roadChips[st][2].split(' ')[0])&&agrees(w.g,roadChips[st][3].split(' ')[0])&&g.boxes.length===4&&
    /* across (slide 17): the reaction's equation above the road */
    (!g.across||has(m,'KBr(aq) + AgNO₃(aq) → AgBr(s) + KNO₃(aq)')&&g.eq&&g.eq.y<Math.min(...g.boxes.map(b=>b.y0)))}));
/* hard */
/* the soap stages (brief 01a): (1) in water: every head, Ca²⁺ and Na⁺ disc, every tail point, patch, charge, chip and leader inside the
   painted body of water (inside its 3 px edge); (2) the Na⁺ are spectators: none above a head (its disc over the head's column), each
   one Na⁺ radius (42.5 px) or more clear of every head ring, tail, Ca²⁺ (and the Ca²⁺'s path on hard) and patch (and 20 px or more from
   a patch), none overlapping a soap group's zoom unit; (3) each head's "−" on its own head: its box centred over the head (the same side
   for every head), 0 to 8 px from the ring, its centre nearer its own head than any other ion (edge to edge) */
const NAR=102*75.5/181,dpt=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
const dseg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
const dtail=(n,t)=>Math.min(...t.pts.slice(1).map((q,i)=>dseg(n.x,n.y,t.pts[i],q)));
const soapIn=g=>{const W0=g.water,e=W0.edge/2,inside=b=>b.x0>=W0.x0+e&&b.x1<=W0.x1-e&&b.y0>=W0.y0+e&&b.y1<=W0.y1-e,disc=o=>({x0:o.x-o.r,y0:o.y-o.r,x1:o.x+o.r,y1:o.y+o.r});
  return [...g.heads,...g.ca,...g.na].map(disc).concat(g.clumps.map(k=>({x0:k.x0-1.5,y0:k.y0-1.5,x1:k.x1+1.5,y1:k.y1+1.5})),g.charges,g.chips,
    g.tails.flatMap(t=>t.pts.map(([x,y])=>({x0:x-t.w/2,y0:y-t.w/2,x1:x+t.w/2,y1:y+t.w/2}))),g.leads.map(l=>({x0:l.x-1.5,x1:l.x+1.5,y0:l.y0,y1:l.y1}))).every(inside)};
const spectator=(g,n)=>g.heads.every(h=>Math.hypot(n.x-h.x,n.y-h.y)-h.r-n.r>=NAR&&!(n.y<h.y&&Math.abs(n.x-h.x)<h.r+n.r))&&g.tails.every(t=>dtail(n,t)-t.w/2-n.r>=NAR)&&
  g.ca.every(c=>dseg(n.x,n.y,[c.x,c.from],[c.x,c.y])-c.r-n.r>=NAR)&&g.clumps.every(k=>dpt(k,n.x,n.y)-1.5-n.r>=Math.max(NAR,20))&&g.units.every(u=>dpt(u,n.x,n.y)>=n.r);
const onHead=g=>g.charges.length===8&&g.charges.every(q=>{const h=g.heads[q.head],cx=(q.x0+q.x1)/2,cy=(q.y0+q.y1)/2,gap=dpt(q,h.x,h.y)-h.r,own=Math.hypot(cx-h.x,cy-h.y)-h.r;
  return h.pair===q.pair&&gap>=0&&gap<=8&&near(cx,h.x,.01)&&cy<h.y&&[...g.heads.filter((_,i)=>i!==q.head),...g.ca,...g.na].every(o=>Math.hypot(cx-o.x,cy-o.y)-o.r>own)});
const soapGeo=(m,nCa)=>{const g=geo(m,'hard');if(g.heads.length!==8||g.na.length!==8||g.ca.length!==nCa||g.tails.length!==8)return false;
  return soapIn(g)&&g.na.every(n=>spectator(g,n))&&onHead(g)};
const between=(g,c)=>{const h=g.heads.filter(q=>q.pair===c.pair);return h.length===2&&near(c.x,(h[0].x+h[1].x)/2,.01)&&near(c.y,h[0].y,.01)&&near(h[0].y,h[1].y,.01)};
S('hard','soft','in water: eight soap ions, each "−" on its own head, eight Na⁺ spectators clear of the soap, one Ca²⁺ between two soap heads; no solid; "most soap stays dissolved"',m=>{const g=geo(m,'hard');
  return soapGeo(m,1)&&between(g,g.ca[0])&&!g.clumps.length&&count(m,'Na⁺')===8&&count(m,'−')===8&&count(m,'Ca²⁺')===1&&has(m,'most soap stays dissolved')&&none(m,/scum|stearate|solid/)&&m.caption===CAP.soap});
S('hard','hard/still','in water: the same soap and Na⁺, four Ca²⁺ (three between the tails); no clump, no solid named',m=>{const g=geo(m,'hard');
  return soapGeo(m,4)&&!g.clumps.length&&g.ca.filter(c=>!between(g,c)).length===3&&count(m,'Ca²⁺')===4&&none(m,/scum|stearate|solid|dissolved/)&&m.caption===CAP.soap});
S('hard','hard','in water: each Ca²⁺ between two soap heads; four clumps on --ppt patches, no Na⁺ on or within 20 px of one; 8 of 8 soap ions in the solid; "a solid: calcium stearate (soap scum)"',m=>{const g=geo(m,'hard');
  return soapGeo(m,4)&&g.ca.every(c=>between(g,c))&&g.clumps.length===4&&g.clumps.every(k=>g.heads.filter(h=>h.pair===k.pair).every(h=>h.x>k.x0&&h.x<k.x1&&near(h.y,k.cy,.01)))&&m.inSolid===8&&
    has(m,'a solid: calcium stearate (soap scum)')&&m.caption===CAP.soap});
S('hard','heat/still','the heater alone, "heating hard water", a thin crust on the element; "calcium carbonate" not named',m=>heaterOK(geo(m,'hard').heater)&&has(m,'heating hard water')&&none(m,/calcium carbonate|CaCO/)&&m.crust===4&&m.caption===CAP.heat);
S('hard','heat','the crust thicker, on the element only; "calcium carbonate comes out"',m=>heaterOK(geo(m,'hard').heater)&&geo(m,'hard').heater.crust.t>4&&has(m,'heating hard water','calcium carbonate comes out')&&m.crust>4&&m.caption===CAP.heat);
/* contrast (WCAG) of #rrggbb pairs; ΔE (CIE76 and CIEDE2000) */
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function lab(h){const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4));
  const X=(.4124*v[0]+.3576*v[1]+.1805*v[2])/.95047,Y=.2126*v[0]+.7152*v[1]+.0722*v[2],Zz=(.0193*v[0]+.1192*v[1]+.9505*v[2])/1.08883;
  const f=t=>t>Math.pow(6/29,3)?Math.cbrt(t):t/(3*Math.pow(6/29,2))+4/29;return [116*f(Y)-16,500*(f(X)-f(Y)),200*(f(Y)-f(Zz))]}
const de76=(a,b)=>{const p=lab(a),q=lab(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])};
function de00(c1,c2){const [L1,a1,b1]=lab(c1),[L2,a2,b2]=lab(c2),r=Math.PI/180,C1=Math.hypot(a1,b1),C2=Math.hypot(a2,b2),Cb=(C1+C2)/2,G=.5*(1-Math.sqrt(Math.pow(Cb,7)/(Math.pow(Cb,7)+Math.pow(25,7))));
  const a1p=(1+G)*a1,a2p=(1+G)*a2,C1p=Math.hypot(a1p,b1),C2p=Math.hypot(a2p,b2),h1=(Math.atan2(b1,a1p)/r+360)%360,h2=(Math.atan2(b2,a2p)/r+360)%360;
  const dL=L2-L1,dC=C2p-C1p,dh=C1p*C2p===0?0:Math.abs(h2-h1)<=180?h2-h1:h2>h1?h2-h1-360:h2-h1+360,dH=2*Math.sqrt(C1p*C2p)*Math.sin(dh/2*r);
  const Lb=(L1+L2)/2,Cp=(C1p+C2p)/2,hb=C1p*C2p===0?h1+h2:Math.abs(h1-h2)<=180?(h1+h2)/2:h1+h2<360?(h1+h2+360)/2:(h1+h2-360)/2;
  const T=1-.17*Math.cos((hb-30)*r)+.24*Math.cos(2*hb*r)+.32*Math.cos((3*hb+6)*r)-.2*Math.cos((4*hb-63)*r),dth=30*Math.exp(-Math.pow((hb-275)/25,2)),RC=2*Math.sqrt(Math.pow(Cp,7)/(Math.pow(Cp,7)+Math.pow(25,7)));
  const SL=1+.015*Math.pow(Lb-50,2)/Math.sqrt(20+Math.pow(Lb-50,2)),SC=1+.045*Cp,SH=1+.015*Cp*T,RT=-Math.sin(2*dth*r)*RC;
  return Math.sqrt(Math.pow(dL/SL,2)+Math.pow(dC/SC,2)+Math.pow(dH/SH,2)+RT*(dC/SC)*(dH/SH))}
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page; 8.3's PANEL83) */
const PANEL85=`window.__panel85=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
/* labels against lines (leaders, brackets, arrows, tails) of the last paint, from meta().cur (run in the page; 8.3's LINES83): a hit is a
   line whose stroke reaches a label's box; a leader is not tested against the label it ends at */
const LINES85=`window.__lines85=function(id){const m=Deck.sims[id].meta(),c=m.cur;if(!c)return {hits:['no paint'],n:0};const hits=[];
  const inb=(b,x,y)=>x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1,cr=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));
  const ss=(a,b,c,d)=>cr(a,b,c)*cr(a,b,d)<0&&cr(c,d,a)*cr(c,d,b)<0,pb=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
  const ps=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
  const sb=(a,b,B)=>{if(inb(B,...a)||inb(B,...b))return 0;const K=[[B.x0,B.y0],[B.x1,B.y0],[B.x1,B.y1],[B.x0,B.y1]];for(let i=0;i<4;i++)if(ss(a,b,K[i],K[(i+1)%4]))return 0;return Math.min(pb(B,...a),pb(B,...b),...K.map(k=>ps(k[0],k[1],a,b)))};
  for(const L of c.lines){const end=L.pts[L.pts.length-1],start=L.pts[0];for(const b of c.labels){if(L.kind==='leader'&&(pb(b,...end)<=3||pb(b,...start)<=3))continue;
    for(let i=1;i<L.pts.length;i++){const d=sb(L.pts[i-1],L.pts[i],b);if(d<L.w/2){hits.push(L.kind+' '+(L.id||'')+' × '+b.s+' ('+d.toFixed(1)+' px)');break}}}}
  return {hits,n:c.lines.length*c.labels.length}};0`;
module.exports={NB,plain,agrees,near,eq,sf,IONS,TABLE,verdict,formula,mixing,uni,PLATE,WELLS,CLEAR,AMOUNTS,M,mass,W,HARD,hclass,SAWS,SOAP,MISSIONS,RIDE,ARITH,UNROUNDED,NUM,STAGES,CAP,COLORS,
  texts,has,none,lum,contrast,lab,de76,de00,PANEL85,LINES85};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(NUM.filter(n=>!n[2])).concat(UNROUNDED.filter(u=>!u[1]));
  console.log(`facts: ${ARITH.length} printed values, ${NUM.length} lines, ${STAGES.length} stages, wells ${WELLS.filter(Boolean).length} solid: ${bad.length?'FAIL '+JSON.stringify(bad):'PASS'}`);process.exitCode=bad.length?1:0}
