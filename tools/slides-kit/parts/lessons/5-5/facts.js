// Lesson 5.5: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), recomputed here independently of
// sims-55: the course's atomic masses as integers (0.001 u), BigInt fractions, half away from zero; the reading's molecules read from
// unit5/reading-5-5.html itself; the full Cordero radius with carbon by its bonds; the panel margin of every recorded label and shape.
const fs=require('fs'),path=require('path');
const AM={H:1008,C:12011,N:14007,O:15999,Na:22990,Mg:24305,Cl:35450,Fe:55845},AMS={H:'1.008',C:'12.011',N:'14.007',O:'15.999',Na:'22.990',Mg:'24.305',Cl:'35.45',Fe:'55.845'};
const parse=f=>[...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].filter(m=>m[1]).map(m=>[m[1],m[2]?+m[2]:1]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const SUB='₀₁₂₃₄₅₆₇₈₉',uni=f=>f.replace(/\d/g,d=>SUB[d]);
const emp=f=>{const E=parse(f),g=E.map(e=>e[1]).reduce(gcd);return E.map(([s,n])=>s+(n/g>1?n/g:'')).join('')};
const molar=f=>parse(f).reduce((a,[s,n])=>a+AM[s]*n,0);
const P10=n=>10n**BigInt(n);
const Q=s=>{const [a,b='']=String(s).split('.');return {n:BigInt(a+b),d:P10(b.length)}};
const rnd=(n,d)=>{const q=n/d,r=n-q*d;return 2n*r>=d?q+1n:q};
const kf=(v,k)=>{const s=v.toString().padStart(k+1,'0');return k>0?s.slice(0,-k)+'.'+s.slice(-k):s};
const fix=(x,p)=>kf(rnd(x.n*P10(p),x.d),p);
function sig(x,sf){for(let e=-8;e<8;e++){const k=sf-1-e,v=k>=0?rnd(x.n*P10(k),x.d):rnd(x.n,x.d*P10(-k));if(v>=P10(sf-1)&&v<P10(sf))return k>=0?kf(v,k):(v*P10(-k)).toString()}return null}
const qd=(a,b)=>({n:Q(a).n*Q(b).d,d:Q(a).d*Q(b).n});
const M2=f=>fix({n:BigInt(molar(f)),d:1000n},2),M3=f=>fix({n:BigInt(molar(f)),d:1000n},3);
const pct=(f,s)=>{const n=parse(f).find(e=>e[0]===s)[1];return fix({n:BigInt(AM[s]*n*100),d:BigInt(molar(f))},2)};
/* a printed division "a ÷ b = r" reproduces r from a and b, to r's own decimals (or significant figures when sf is given) */
const divOk=(a,b,r,sf)=>{const q=qd(a,b);if(sf)return sig(q,sf)===r;const d=(r.split('.')[1]||'').length;return fix(q,d)===r};
/* the reading's molecules (unit5/reading-5-5.html, const MOLS) and its NaCl lattice */
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit5/reading-5-5.html'),'utf8');
const MOLS=(()=>{const i=READ.indexOf('const MOLS={'),j=READ.indexOf('\n};',i);return new Function('return '+READ.slice(i+11,j+2))()})();
const NACL_A=+(READ.match(/NaCl:\{a:(\d+)/)||[])[1],NACL_R=(()=>{const m=READ.match(/NaCl:\{a:\d+,basis:[^}]*\],r:\{Na:(\d+),Cl:(\d+)\}/);return m?{Na:+m[1],Cl:+m[2]}:null})();
const COV={H:31,N:71,O:66};
const radius=(k,i)=>{const m=MOLS[k],e=m.a[i][0];if(e!=='C')return COV[e];const o=Math.max(...m.b.filter(b=>b[0]===i||b[1]===i).map(b=>b[2]));return {1:76,2:73,3:69}[o]};
const SCALE=.968;
/* a model's meta (sims-55 molFacts) against the reading and the rules of A2 */
function molCheck(m,o){o=o||{};const R=MOLS[m.key],bad=[];if(!R)return ['not in the reading: '+m.key];
  if(JSON.stringify(m.coords)!==JSON.stringify(R.a))bad.push('coordinates differ from the reading');if(JSON.stringify(m.bonds)!==JSON.stringify(R.b))bad.push('bonds differ from the reading');
  if(JSON.stringify(m.start)!==JSON.stringify(R.v))bad.push('start view differs from the reading');
  const want=R.a.map((a,i)=>a[0]+' '+radius(m.key,i));if(JSON.stringify(m.radii)!==JSON.stringify(want))bad.push('radii '+m.radii.join()+' not '+want.join());
  if(!(m.minDiam>=60))bad.push('a sphere under 60 px ('+m.minDiam+')');if(m.diam!=null&&!(m.diam>=60))bad.push('drawn sphere under 60 px ('+m.diam+')');
  if(!(m.minDisc>=.25))bad.push('a disc under a quarter visible ('+m.minDisc+')');if(!(m.minInk>=.25))bad.push('a symbol under a quarter of its ink visible ('+m.minInk+')');
  const moved=m.key==='C6H12O6'?JSON.stringify(m.still)==='[-25,46]':JSON.stringify(m.still)===JSON.stringify(R.v);if(!moved)bad.push('still view '+JSON.stringify(m.still));
  if(o.mode&&m.mode!==o.mode)bad.push('mode '+m.mode+' not '+o.mode);return bad}
/* the panel margin (5.3's rule): every recorded label and shape (half its stroke included) 12 px or more inside the inner edge of the
   panel's 2 px border; the panel is the first shape of the paint */
const PANEL55=`window.__panel55=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;

/* the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]]; scratch-check.js asserts them on the
   bench, chem.js on every placed instance at the deck's own stages */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),F={fix,qd,parse,sig,AMS,NACL_A,NACL_R};
const fam=(m,list)=>eq(m.blocks.map(b=>[b.f,b.n,b.emp]).concat(m.cards.map(c=>[c.f,c.n,c.emp])).sort(),list.map(([f,n])=>[f,n,uni(emp(f))]).sort());
const K=(a,b)=>fix(qd(a,b),2),moles=(g,s,sf)=>sig(qd(g,AMS[s]),sf);
const STAGES=[
  ['beadBags','bags',m=>['beadBags bags: three closed bags; counts 4, 8 and 24 beads (1, 2 and 6 sets of 1 black, 2 white, 1 red)',eq(m.counts.map(c=>[c.black,c.white,c.red,c.beads]),[[1,2,1,4],[2,4,2,8],[6,12,6,24]])&&eq(m.sets,[1,2,6]),m.counts]],
  ['beadBags','pour',m=>['beadBags pour: the grids drawn: per bag black, white, red counts 1:2:1, 2:4:2, 6:12:6; beads 60 px',eq(m.drawnBeads,[{black:1,white:2,red:1},{black:2,white:4,red:2},{black:6,white:12,red:6}])&&m.beadPx===60,m.drawnBeads]],
  ['beadBags','ratio',m=>['beadBags ratio: "1 set", "2 sets", "6 sets" and the shared "1 black : 2 white : 1 red"',eq(m.setsShown,['1 set','2 sets','6 sets'])&&m.texts.includes('1 black : 2 white : 1 red'),m]],
  ['beadBags','share',m=>['beadBags share: three equal bars, a quarter black, a half white, a quarter red; label line "Share of the beads"',m.sharesEqual&&m.texts.includes('Share of the beads'),m.shares]],
  ['beadBags','weigh',m=>['beadBags weigh: six small bags against the big one, the beam level; "Same mix. Different size."; no mass number',m.balance&&m.balance.level&&m.texts.includes('Same mix. Different size.')&&m.texts.includes('six of bag 1')&&!m.massDrawn,m.balance]],
  ['reduceFormula','C6H12O6/model',m=>['reduceFormula C6H12O6/model: the glucose model (24 atoms, PubChem 64689), counts C 6, H 12, O 6, "one glucose molecule", never "in water"; no tiles',m.modelShown&&m.model.atoms===24&&m.model.src==='pubchem:64689'&&eq(m.subscripts,{C:6,H:12,O:6})&&m.texts.includes('one glucose molecule')&&m.texts.includes('C 6')&&m.texts.includes('H 12')&&m.texts.includes('O 6')&&!m.texts.some(t=>/water|solid/.test(t))&&!m.tiles.length,m]],
  ['reduceFormula','C6H12O6/tiles',m=>['reduceFormula C6H12O6/tiles: tiles C 6, H 12, O 6 under "Subscripts (atoms in one molecule)"; the model stays beside them where the room is wide (slide 6), else gives way to the tiles (slide 7)',eq(m.tiles,['C 6','H 12','O 6'])&&m.texts.includes('Subscripts (atoms in one molecule)')&&m.modelShown===m.wideRoom,m]],
  ['reduceFormula','C6H12O6/factor',m=>['reduceFormula C6H12O6/factor: "6 divides 6, 12 and 6 exactly."; gcf 6',m.factorLine==='6 divides 6, 12 and 6 exactly.'&&m.gcf===6,m.factorLine]],
  ['reduceFormula','C6H12O6/divide',m=>['reduceFormula C6H12O6/divide: "÷ 6" under each tile, new tiles 1, 2, 1',eq(m.bridges,['÷ 6','÷ 6','÷ 6'])&&eq(m.newTiles,['C 1','H 2','O 1']),m]],
  ['reduceFormula','C6H12O6/result',m=>['reduceFormula C6H12O6/result: "empirical formula (simplest ratio)" CH₂O; "1 : 2 : 1 shares no factor"',m.result==='CH₂O'&&m.empirical===uni(emp('C6H12O6'))&&m.check==='1 : 2 : 1 shares no factor'&&m.texts.includes('empirical formula (simplest ratio)'),m]],
  ['reduceFormula','C6H12O6/half',m=>['reduceFormula C6H12O6/half: "÷ 2" gives 3, 6, 3 and C₃H₆O₃; "simplest" struck; the chip "smaller, not simplest: 3, 6 and 3 share 3"',eq(m.newTiles,['C 3','H 6','O 3'])&&m.result==='C₃H₆O₃'&&m.struck.includes('simplest')&&m.check==='smaller, not simplest: 3, 6 and 3 share 3'&&eq(m.bridges,['÷ 2','÷ 2','÷ 2']),m]],
  ['reduceFormula','H2O2/tiles',m=>['reduceFormula H2O2/tiles (check subject): tiles H 2, O 2, no division and no result',eq(m.tiles,['H 2','O 2'])&&!m.newTiles.length&&!m.result&&!m.texts.some(t=>/HO\b|÷/.test(t)),m]],
  ['reduceFormula','H2O2/result',m=>['reduceFormula H2O2/result: "÷ 2": HO',m.result==='HO'&&eq(m.newTiles,['H 1','O 1']),m]],
  ['reduceFormula','C6H14/tiles',m=>['reduceFormula C6H14/tiles: "hexane, a liquid in gasoline", tiles 6, 14',m.texts.includes('hexane, a liquid in gasoline')&&eq(m.tiles,['C 6','H 14']),m]],
  ['reduceFormula','C6H14/six',m=>['reduceFormula C6H14/six: "÷ 6": 1 and 2.33 (struck); "14 ÷ 6 = 2.33" struck; "not a whole number"',eq(m.newTiles,['C 1','H 2.33'])&&m.struck.includes('2.33')&&m.struck.includes('14 ÷ 6 = 2.33')&&divOk('14','6','2.33')&&m.check==='not a whole number',m]],
  ['reduceFormula','C6H14/result',m=>['reduceFormula C6H14/result: "÷ 2": C₃H₇; "3 and 7 share no factor"',m.result==='C₃H₇'&&m.empirical===uni(emp('C6H14'))&&m.check==='3 and 7 share no factor',m]],
  ['reduceFormula','C4H10/tiles',m=>['reduceFormula C4H10/tiles (check subject): "butane", tiles 4, 10, no result',eq(m.tiles,['C 4','H 10'])&&!m.result&&!m.newTiles.length,m]],
  ['reduceFormula','C4H10/result',m=>['reduceFormula C4H10/result: "÷ 2": C₂H₅',m.result==='C₂H₅'&&m.empirical===uni(emp('C4H10')),m]],
  ['molFamily','CH2O/one',m=>['molFamily CH2O/one: formaldehyde, CH₂O → CH₂O, "a gas"; the key line; held still view',fam(m,[['CH2O','formaldehyde']])&&m.blocks[0].sc==='a gas'&&m.key&&m.mols[0].mode==='hold',m.blocks]],
  ['molFamily','CH2O/two',m=>['molFamily CH2O/two: formaldehyde and acetic acid side by side at one scale (still views); C₂H₄O₂ → CH₂O, "a liquid"',fam(m,[['CH2O','formaldehyde'],['C2H4O2','acetic acid']])&&m.mols.length===2&&m.mols.every(x=>x.mode==='hold'),m.blocks]],
  ['molFamily','CH2O/six',m=>['molFamily CH2O/six (band): the fallback: glucose in 3D, formaldehyde and acetic acid as formula cards with their state chips; percents 40.00% C, 6.71% H, 53.28% O',m.mode==='fallback'&&m.mols.length===1&&m.mols[0].key==='C6H12O6'&&m.cards.length===2&&eq(m.cards.map(c=>c.state),['a gas','a liquid'])&&eq(m.pct,['40.00% C','6.71% H','53.28% O'])&&eq(['C','H','O'].map(s=>pct('CH2O',s)),['40.00','6.71','53.28'])&&eq(['C','H','O'].map(s=>pct('C6H12O6',s)),['40.00','6.71','53.28'])&&eq(['C','H','O'].map(s=>pct('C2H4O2',s)),['40.00','6.71','53.28']),m]],
  ['molFamily','NO2',m=>['molFamily NO2: nitrogen dioxide, NO₂ → NO₂, "a brown gas"; dinitrogen tetraoxide, N₂O₄ → NO₂, no state chip; "NO₂ is also a real molecule"',fam(m,[['NO2','nitrogen dioxide'],['N2O4','dinitrogen tetraoxide']])&&m.blocks.find(b=>b.f==='NO2').sc==='a brown gas'&&!m.blocks.find(b=>b.f==='N2O4').sc&&m.chips.includes('NO₂ is also a real molecule')&&m.texts.filter(t=>/brown/.test(t)).length===1,m.blocks]],
  ['molFamily','pairs',m=>['molFamily pairs (check subject): three pairs of formula cards, no reductions, no models',eq(m.pairs,['C₂H₂ and C₆H₆','H₂O and H₂O₂','CO and CO₂'])&&!m.mols.length&&!m.texts.some(t=>/→/.test(t)),m.pairs]],
  ['molFamily','CH',m=>['molFamily CH: acetylene, C₂H₂ → CH, and benzene, C₆H₆ → CH',fam(m,[['C6H6','benzene'],['C2H2','acetylene']])&&m.blocks.every(b=>b.emp==='CH'),m.blocks]],
  ['molFamily','simplest',m=>['molFamily simplest: water, carbon dioxide, methane; molecular = empirical; "no common factor"',eq(m.blocks.map(b=>b.f),['H2O','CO2','CH4'])&&m.blocks.every(b=>b.emp===uni(b.f))&&m.texts.includes('molecular = empirical')&&m.texts.includes('no common factor'),m.blocks]],
  ['molFamily','NaCl/cell',m=>[`molFamily NaCl/cell (check subject): the reading's lattice (a = ${F.NACL_A} pm; Na⁺ ${F.NACL_R&&F.NACL_R.Na}, Cl⁻ ${F.NACL_R&&F.NACL_R.Cl} pm), 27 ions, nothing else; no pair`,m.nacl.a===F.NACL_A&&eq(m.nacl.radii,F.NACL_R)&&m.nacl.drawn.ions===27&&!m.nacl.drawn.picked.length&&m.texts.every(t=>t==='+'||t==='−'),m.nacl]],
  ['molFamily','NaCl',m=>['molFamily NaCl: one Na⁺ and one Cl⁻ picked out, the two ions nearest the viewer; "formula unit", "1 Na⁺ : 1 Cl⁻"; the caption; no count of ions per cell',eq(m.nacl.drawn.picked,['Cl⁻','Na⁺'])&&eq(m.nacl.drawn.front,['Cl⁻','Na⁺'])&&m.texts.includes('formula unit')&&m.texts.includes('1 Na⁺ : 1 Cl⁻')&&m.texts.some(t=>/A formula unit is a ratio/.test(t))&&!m.texts.some(t=>/\b(4|8|27)\b|per cell/.test(t)),m.texts]],
  ['multipleK','acetic/given',m=>['multipleK acetic/given: molar mass 60.05 g/mol, one CH₂O block of 30.03 g/mol, the label line; no k',m.molar==='60.05'&&m.empMass==='30.03'&&m.blocksDrawn===1&&m.texts.includes('empirical formula mass (mass of CH₂O)')&&!m.k&&!m.texts.some(t=>/k =/.test(t)),m]],
  ['multipleK','acetic/fit',m=>['multipleK acetic/fit: two blocks fill the bar (drawn to scale: block/bar = 30.03/60.05)',m.blocksDrawn===2&&Math.abs(m.blockW/m.barW-30.03/60.05)<.002,m]],
  ['multipleK','acetic/divide',m=>['multipleK acetic/divide: "60.05 ÷ 30.03 = 2.00", "k = 2" under "k (units in one molecule)"',m.division==='60.05 ÷ 30.03 = 2.00'&&divOk('60.05','30.03','2.00')&&m.k===2&&m.chips.includes('k = 2')&&m.texts.includes('k (units in one molecule)'),m]],
  ['multipleK','acetic/multiply',m=>['multipleK acetic/multiply: every CH₂O subscript × 2 → C₂H₄O₂',eq(m.tiles,['C 1 × 2 = 2','H 2 × 2 = 4','O 1 × 2 = 2'])&&m.lines.includes('molecular formula: C₂H₄O₂')&&m.kSubscripts,m]],
  ['multipleK','acetic/check',m=>['multipleK acetic/check: "2 × 30.03 = 60.06," and "matches 60.05 within rounding"',m.check==='2 × 30.03 = 60.06'&&m.lines.some(l=>/2 × 30\.03 = 60\.06, matches 60\.05 within rounding/.test(l)),m.lines]],
  ['multipleK','glucose/given',m=>['multipleK glucose/given (check subject): bar 180.16, one block 30.03, no k, no count of blocks',m.molar==='180.16'&&m.blocksDrawn===1&&!m.k&&!m.lines.length,m]],
  ['multipleK','glucose/result',m=>['multipleK glucose/result: six blocks, "180.16 ÷ 30.03 = 6.00", C₆H₁₂O₆',m.blocksDrawn===6&&m.division==='180.16 ÷ 30.03 = 6.00'&&divOk('180.16','30.03','6.00')&&m.lines.includes('molecular formula: C₆H₁₂O₆')&&Math.abs(6*m.blockW-m.barW)<6*1.5,m]],
  ['multipleK','benzene/given',m=>['multipleK benzene/given: CH 13.02, bar 78.11, no k',m.empMass==='13.02'&&m.molar==='78.11'&&!m.k,m]],
  ['multipleK','benzene/result',m=>['multipleK benzene/result: six blocks, "78.11 ÷ 13.02 = 6.00", "(CH) × 6 = C₆H₆"',m.blocksDrawn===6&&m.division==='78.11 ÷ 13.02 = 6.00'&&m.lines.includes('(CH) × 6 = C₆H₆'),m]],
  ['multipleK','glycol/result',m=>['multipleK glycol/result: "ethylene glycol (car antifreeze)", CH₃O 31.03, bar 62.07, two blocks, "62.07 ÷ 31.03 = 2.00", C₂H₆O₂',m.name==='ethylene glycol (car antifreeze)'&&m.empMass==='31.03'&&m.molar==='62.07'&&m.blocksDrawn===2&&m.division==='62.07 ÷ 31.03 = 2.00'&&m.lines.includes('molecular formula: C₂H₆O₂'),m]],
  ['multipleK','styrene/given',m=>['multipleK styrene/given (check subject): CH 13.02, bar 104.15, no k, no name',m.molar==='104.15'&&!m.k&&!m.name&&!m.texts.includes('styrene'),m]],
  ['multipleK','styrene/result',m=>['multipleK styrene/result: eight blocks, "104.15 ÷ 13.02 = 8.00", C₈H₈, styrene',m.blocksDrawn===8&&m.division==='104.15 ÷ 13.02 = 8.00'&&m.lines.includes('molecular formula: C₈H₈')&&m.texts.includes('styrene'),m]],
  ['multipleK','CH/two',m=>['multipleK CH/two: acetylene 26.04 g/mol, k = 2; benzene 78.11 g/mol, k = 6; "Same empirical formula. The molar mass tells which."',eq(m.bars,[{name:'acetylene',molar:'26.04',k:2,quotient:'2.00'},{name:'benzene',molar:'78.11',k:6,quotient:'6.00'}])&&m.lines.includes('Same empirical formula. The molar mass tells which.'),m]],
  ['multipleK','half/given',m=>['multipleK half/given (check subject): two and a half CH₂O blocks, "k = 2.5?", "illustration"; no molar mass, no verdict',m.half&&!m.half.verdict&&m.chips.includes('k = 2.5?')&&m.texts.includes('illustration')&&!m.texts.some(t=>/g\/mol|impossible/.test(t)),m]],
  ['multipleK','half',m=>['multipleK half: the half block struck; "half a unit: impossible"; "check the masses and the empirical formula"',m.struck.length&&m.lines.includes('half a unit: impossible')&&m.lines.includes('check the masses and the empirical formula'),m]],
  ['pctToFormula','C2H4/pct',m=>['pctToFormula C2H4/pct: 85.63%, 14.37% (from C₂H₄); molar mass 28.05 g/mol',eq(m.percents,[pct('C2H4','C'),pct('C2H4','H')])&&eq(m.percents,['85.63','14.37'])&&m.chips.includes('28.05 g/mol')&&M2('C2H4')==='28.05'&&!m.shown.moles,m]],
  ['pctToFormula','C2H4/grams',m=>['pctToFormula C2H4/grams: 85.63 g, 14.37 g under "Grams in 100 g"',eq(m.cells.grams,['85.63 g','14.37 g'])&&m.rows.includes('Grams in 100 g'),m.cells]],
  ['pctToFormula','C2H4/moles',m=>['pctToFormula C2H4/moles: 85.63 ÷ 12.011 = 7.129 mol, 14.37 ÷ 1.008 = 14.26 mol, reproduced',eq(m.cells.moles,['7.129 mol','14.26 mol'])&&moles('85.63','C',4)==='7.129'&&moles('14.37','H',4)==='14.26'&&eq(m.drawnDivisions,['85.63 ÷ 12.011 = 7.129 mol','14.37 ÷ 1.008 = 14.26 mol']),m]],
  ['pctToFormula','C2H4/ratio',m=>['pctToFormula C2H4/ratio: ÷ 7.129: 1.000 : 2.000 (14.26 ÷ 7.129 = 2.000)',eq(m.cells.ratio,['1.000','2.000'])&&m.smallest==='7.129'&&divOk('14.26','7.129','2.000'),m.cells]],
  ['pctToFormula','C2H4/formula',m=>['pctToFormula C2H4/formula: CH₂ (14.03 g/mol)',m.result==='CH₂ (14.03 g/mol)'&&M2('CH2')==='14.03',m.result]],
  ['pctToFormula','C2H4/k',m=>['pctToFormula C2H4/k: "28.05 ÷ 14.03 = 2.00: C₂H₄, ethene"',m.lines.includes('28.05 ÷ 14.03 = 2.00: C₂H₄, ethene')&&divOk('28.05','14.03','2.00'),m.lines]],
  ['pctToFormula','NO2/pct',m=>['pctToFormula NO2/pct (check subject): 30.45% N, 69.55% O, nothing below',eq(m.cells.pct,['30.45%','69.55%'])&&eq([pct('NO2','N'),pct('NO2','O')],['30.45','69.55'])&&eq(m.rows,['Percent by mass'])&&!m.result,m]],
  ['pctToFormula','NO2/result',m=>['pctToFormula NO2/result: 2.174 mol, 4.347 mol, 1 : 2.00, NO₂',eq(m.cells.moles,['2.174 mol','4.347 mol'])&&moles('30.45','N',4)==='2.174'&&moles('69.55','O',4)==='4.347'&&eq(m.cells.ratio,['1','2.00'])&&divOk('4.347','2.174','2.00')&&m.result==='NO₂',m]],
  ['pctToFormula','CO2/pct',m=>['pctToFormula CO2/pct: 27.29%, 72.71%',eq(m.cells.pct,['27.29%','72.71%'])&&pct('CO2','C')==='27.29',m.cells]],
  ['pctToFormula','CO2/wrong',m=>['pctToFormula CO2/wrong: "72.71 ÷ 27.29 = 2.66" struck, "percents are not moles"',m.struck.includes('72.71 ÷ 27.29 = 2.66')&&divOk('72.71','27.29','2.66')&&m.chips.includes('percents are not moles'),m]],
  ['pctToFormula','CO2/moles',m=>['pctToFormula CO2/moles: 2.272 mol C, 4.545 mol O',eq(m.cells.moles,['2.272 mol','4.545 mol'])&&moles('27.29','C',4)==='2.272'&&moles('72.71','O',4)==='4.545',m.cells]],
  ['pctToFormula','CO2/ratio',m=>['pctToFormula CO2/ratio: 4.545 ÷ 2.272 = 2.00: CO₂',eq(m.cells.ratio,['1','2.00'])&&divOk('4.545','2.272','2.00')&&m.result==='CO₂',m]],
  ['pctToFormula','CH2/moles',m=>['pctToFormula CH2/moles (check subject): 0.0300 mol C, 0.0600 mol H, nothing below',eq(m.cells.moles,['0.0300 mol','0.0600 mol'])&&eq(m.rows,['Moles'])&&!m.result,m]],
  ['pctToFormula','CH2/result',m=>['pctToFormula CH2/result: ÷ 0.0300: 1 : 2, CH₂',eq(m.cells.ratio,['1','2'])&&m.smallest==='0.0300'&&m.result==='CH₂',m]],
  ['pctToFormula','Fe2O3/moles',m=>['pctToFormula Fe2O3/moles: in 100 g 69.94 g Fe, 1.252 mol; 30.06 g O, 1.879 mol',eq(m.cells.grams,['69.94 g','30.06 g'])&&eq(m.cells.moles,['1.252 mol','1.879 mol'])&&moles('69.94','Fe',4)==='1.252'&&moles('30.06','O',4)==='1.879'&&pct('Fe2O3','Fe')==='69.94',m.cells]],
  ['pctToFormula','Fe2O3/ratio',m=>['pctToFormula Fe2O3/ratio: ÷ 1.252: 1 : 1.50',eq(m.cells.ratio,['1','1.50'])&&divOk('1.879','1.252','1.50'),m.cells]],
  ['pctToFormula','Fe2O3/round',m=>['pctToFormula Fe2O3/round: "round to 1 : 2? FeO₂" struck, "a different compound"',m.struck.includes('round to 1 : 2? FeO₂')&&m.lines.includes('a different compound'),m]],
  ['pctToFormula','Fe2O3/times',m=>['pctToFormula Fe2O3/times: × 2: 1 × 2 = 2, 1.50 × 2 = 3; 2 : 3, Fe₂O₃',eq(m.cells.times,['2','3'])&&eq(m.products,['1 × 2 = 2','1.50 × 2 = 3'])&&m.n===2&&m.result==='Fe₂O₃',m]],
  ['pctToFormula','third/ratio',m=>['pctToFormula third/ratio (check subject): 1 : 1.33, nothing below',eq(m.cells.ratio,['1','1.33'])&&!m.cells.times,m.cells]],
  ['pctToFormula','third/times',m=>['pctToFormula third/times: × 3: 3 : 4',eq(m.cells.times,['3','4'])&&m.n===3,m.cells]],
  ['pctToFormula','C6H12O6/pct',m=>['pctToFormula C6H12O6/pct: 40.00%, 6.71%, 53.28%; molar mass 180.16 g/mol',eq(m.cells.pct,['40.00%','6.71%','53.28%'])&&m.chips.includes('180.16 g/mol'),m]],
  ['pctToFormula','C6H12O6/formula',m=>['pctToFormula C6H12O6/formula: 3.330, 6.657, 3.330 mol; 1 : 2.00 : 1; CH₂O (30.03 g/mol)',eq(m.cells.moles,['3.330 mol','6.657 mol','3.330 mol'])&&moles('40.00','C',4)==='3.330'&&moles('6.71','H',4)==='6.657'&&moles('53.28','O',4)==='3.330'&&eq(m.cells.ratio,['1','2.00','1'])&&divOk('6.657','3.330','2.00')&&m.result==='CH₂O (30.03 g/mol)',m]],
  ['pctToFormula','C6H12O6/k',m=>['pctToFormula C6H12O6/k: "180.16 ÷ 30.03 = 6.00: C₆H₁₂O₆"; "the percents alone give only CH₂O"',m.lines.includes('180.16 ÷ 30.03 = 6.00: C₆H₁₂O₆')&&m.chips.includes('the percents alone give only CH₂O'),m]],
  ['pctToFormula','Fe3O4/pct',m=>['pctToFormula Fe3O4/pct: 72.36%, 27.64%',eq(m.cells.pct,['72.36%','27.64%'])&&pct('Fe3O4','Fe')==='72.36',m.cells]],
  ['pctToFormula','Fe3O4/ratio',m=>['pctToFormula Fe3O4/ratio: 1.296 mol Fe, 1.728 mol O, 1 : 1.33',eq(m.cells.moles,['1.296 mol','1.728 mol'])&&moles('72.36','Fe',4)==='1.296'&&moles('27.64','O',4)==='1.728'&&eq(m.cells.ratio,['1','1.33'])&&divOk('1.728','1.296','1.33'),m.cells]],
  ['pctToFormula','Fe3O4/times',m=>['pctToFormula Fe3O4/times: × 3 from the printed ratio: 1 × 3 = 3, 1.33 × 3 = 3.99 ≈ 4 (brief 01a item 2); Fe₃O₄, "ionic: no molecular formula"',eq(m.cells.times,['3','3.99 ≈ 4'])&&eq(m.products,['1 × 3 = 3','1.33 × 3 = 3.99 ≈ 4'])&&F.fix({n:133n*3n,d:100n},2)==='3.99'&&m.result==='Fe₃O₄'&&m.chips.includes('ionic: no molecular formula'),m]],
  ['pctToFormula','MgO/oxygen',m=>['pctToFormula MgO/oxygen: "Oxygen: 0.403 − 0.243 = 0.160 g"',m.lines.includes('Oxygen: 0.403 − 0.243 = 0.160 g'),m.lines]],
  ['pctToFormula','MgO/result',m=>['pctToFormula MgO/result: 0.243 ÷ 24.305 = 0.0100 mol Mg, 0.160 ÷ 15.999 = 0.0100 mol O (three figures); 1 : 1; MgO',eq(m.drawnDivisions,['0.243 ÷ 24.305 = 0.0100 mol','0.160 ÷ 15.999 = 0.0100 mol'])&&moles('0.243','Mg',3)==='0.0100'&&moles('0.160','O',3)==='0.0100'&&eq(m.cells.ratio,['1','1'])&&m.result==='MgO',m]],
  ['pctToFormula','run/answer',m=>['pctToFormula run/answer: oxygen 0.196 g; 0.0123 mol of each; 1 : 1; MgO',m.lines.includes('Oxygen: 0.496 − 0.300 = 0.196 g')&&eq(m.cells.moles,['0.0123 mol','0.0123 mol'])&&moles('0.300','Mg',3)==='0.0123'&&moles('0.196','O',3)==='0.0123'&&m.result==='MgO',m]],
  ['pctToFormula','MgO/grams',m=>['pctToFormula MgO/grams: "simulated run, Lesson 5.4"; no "Grams in 100 g" row; 0.243 g of Mg, 0.403 g of product',m.badge==='simulated run, Lesson 5.4'&&!m.rows.includes('Grams in 100 g')&&m.lines[0].startsWith('0.243 g of '),m]],
  ['pctToFormula','MgO/oxygen',m=>['pctToFormula MgO/oxygen: "simulated run, Lesson 5.4"; no "Grams in 100 g" row; 0.243 g of Mg, 0.403 g of product',m.badge==='simulated run, Lesson 5.4'&&!m.rows.includes('Grams in 100 g')&&m.lines[0].startsWith('0.243 g of '),m]],
  ['pctToFormula','MgO/result',m=>['pctToFormula MgO/result: "simulated run, Lesson 5.4"; no "Grams in 100 g" row; 0.243 g of Mg, 0.403 g of product',m.badge==='simulated run, Lesson 5.4'&&!m.rows.includes('Grams in 100 g')&&m.lines[0].startsWith('0.243 g of '),m]],
  ['pctToFormula','run/answer',m=>['pctToFormula run/answer: "simulated run, Lesson 5.4"; no "Grams in 100 g" row; 0.300 g of Mg, 0.496 g of product',m.badge==='simulated run, Lesson 5.4'&&!m.rows.includes('Grams in 100 g')&&m.lines[0].startsWith('0.300 g of '),m]]
];
/* brief 02 item 1f: the bar model of multipleK as drawn, from its meta().barModel (geometry in host px) and the layout instrument's own
   records (host.__boxes). The bar's label is "molar mass · M g/mol" with the bar's own M (recomputed here from the formula), or
   "molar mass" on the student's illustration; its text box lies inside the bar with 12 px or more of padding (on CH/two acetylene's
   short bar: beside it, 0 to 12 px past its right end, centred on its height within 1 px, 4 px or more clear of every k chip); the
   blocks touch the bar (their top edge 0 to 4 px under its bottom edge), the first starts at the bar's left edge (1 px), each next one
   where the last ends (1 px), all in one row; k blocks end within 2 px of the bar's right end; a given stage draws one block. */
const MKF={acetic:'C2H4O2',glucose:'C6H12O6',benzene:'C6H6',glycol:'C2H6O2',styrene:'C8H8'};
function barModel(m,boxes,units){const bad=[],bm=m&&m.barModel,stage=m&&m.stage||'';if(!bm)return ['no barModel in meta()'];const c=stage.split('/')[0];
  const want=c==='CH'?[['C2H2',2],['C6H6',6]]:c==='half'?[[null,null]]:[[MKF[c],Math.round(+M2(MKF[c])/+M2(emp(MKF[c])))]];
  if(bm.bars.length!==want.length)bad.push(bm.bars.length+' bars drawn, '+want.length+' expected');
  /* the old "Molar mass" word and the chip beside the bar are gone */
  if((m.texts||[]).includes('Molar mass'))bad.push('the word "Molar mass" is still drawn');
  const L=(boxes&&boxes.labels)||[],S=(boxes&&boxes.shapes)||[];
  bm.bars.forEach((b,i)=>{const [f,k]=want[i]||[],text=f?'molar mass · '+M2(f)+' g/mol':'molar mass',r=b.rect,l=b.label;
    if(b.text!==text)bad.push(`bar ${i+1}: label "${b.text}", expected "${text}"`);
    if((m.chips||[]).includes(f&&M2(f)+' g/mol'))bad.push(`bar ${i+1}: a chip "${M2(f)} g/mol" is still drawn`);
    if(!L.some(x=>x.text===text&&Math.abs(x.x0-l.x0)<1&&Math.abs(x.x1-l.x1)<1&&Math.abs(x.y0-l.y0)<1&&Math.abs(x.y1-l.y1)<1))bad.push(`bar ${i+1}: the instrument recorded no label "${text}" at ${[l.x0,l.y0,l.x1,l.y1].map(Math.round)}`);
    if(!S.some(x=>x.kind==='rrect'&&Math.abs(x.x0-(r.x-1.5))<1&&Math.abs(x.x1-(r.x+r.w+1.5))<1&&Math.abs(x.y0-(r.y-1.5))<1&&Math.abs(x.y1-(r.y+r.h+1.5))<1))bad.push(`bar ${i+1}: the instrument recorded no bar at ${[r.x,r.y,r.w,r.h].map(Math.round)}`);
    if(l.y1-l.y0<36)bad.push(`bar ${i+1}: label ${l.y1-l.y0} px high`);
    const dy=Math.abs((l.y0+l.y1)/2-(r.y+r.h/2));if(dy>1)bad.push(`bar ${i+1}: label ${dy.toFixed(1)} px off the bar's centre line`);
    if(b.inside){const pad=Math.min(l.x0-r.x,r.x+r.w-l.x1,l.y0-r.y,r.y+r.h-l.y1),dx=Math.abs((l.x0+l.x1)/2-(r.x+r.w/2));
      if(!(pad>=12-1e-6))bad.push(`bar ${i+1}: label padding ${pad.toFixed(1)} px inside the bar`);if(dx>1)bad.push(`bar ${i+1}: label ${dx.toFixed(1)} px off the bar's centre`)}
    else{const gap=l.x0-(r.x+r.w);if(!(c==='CH'&&i===0))bad.push(`bar ${i+1}: label outside the bar`);
      if(!(gap>=0&&gap<=12))bad.push(`bar ${i+1}: label ${gap.toFixed(1)} px past the bar's end`);
      (bm.kchips||[]).forEach(q=>{const sx=Math.max(q.x0-l.x1,l.x0-q.x1),sy=Math.max(q.y0-l.y1,l.y0-q.y1);if(Math.max(sx,sy)<4)bad.push(`bar ${i+1}: label ${Math.max(sx,sy).toFixed(1)} px from a k chip`)})}
    /* the blocks under this bar: those whose top lies within 8 px of the bar's bottom */
    const blk=bm.blocks.filter(q=>Math.abs(q.y0-(r.y+r.h))<8).sort((a,b)=>a.x0-b.x0);if(!blk.length){bad.push(`bar ${i+1}: no block under it`);return}
    blk.forEach((q,j)=>{const g=q.y0-(r.y+r.h),x=j?blk[j-1].x1:r.x;if(!(g>=0&&g<=4))bad.push(`bar ${i+1} block ${j+1}: ${g.toFixed(1)} px under the bar`);
      if(Math.abs(q.x0-x)>1)bad.push(`bar ${i+1} block ${j+1}: left edge ${q.x0.toFixed(1)}, expected ${x.toFixed(1)}`);
      if(!S.some(z=>z.kind==='rrect'&&Math.abs(z.x0-(q.x0-1.5))<1&&Math.abs(z.x1-(q.x1+1.5))<1&&Math.abs(z.y0-(q.y0-1.5))<1&&Math.abs(z.y1-(q.y1+1.5))<1))bad.push(`bar ${i+1} block ${j+1}: not recorded by the instrument`)});
    const full=blk.filter(q=>!q.half);if(k&&full.length===k&&Math.abs(full[k-1].x1-(r.x+r.w))>2)bad.push(`bar ${i+1}: ${k} blocks end ${(full[k-1].x1-(r.x+r.w)).toFixed(1)} px from the bar's right end`);
    if(c==='half'&&Math.abs(blk[blk.length-1].x1-(r.x+r.w))>2)bad.push('half: two and a half blocks end off the bar\'s right end');
    if(bm.given&&c!=='half'&&blk.length!==1)bad.push(`given stage: ${blk.length} blocks drawn`)});
  /* the label line "empirical formula mass (mass of …)" sits under the blocks */
  const low=Math.max(...bm.blocks.map(q=>q.y1)),ll=L.filter(x=>/^empirical formula mass/.test(x.text));
  if(c!=='half'&&!ll.length)bad.push('no label line "empirical formula mass (mass of …)"');ll.forEach(x=>{if(x.y0<low)bad.push(`the label line "${x.text}" ${(low-x.y0).toFixed(1)} px above the blocks' bottom`)});
  /* brief 02a item 3 (review 02 F11): the label line's top 12 px (±1) under the lowest block, and 12 px or more under every k chip whose
     horizontal span it shares (CH/two: benzene's "k = 6"); the label line's box as the layout instrument recorded it */
  const st={lines:ll.length,gaps:[],kgaps:[],chips:0,blockTexts:bm.blocks.filter(q=>q.text).length};bad.stats=st;
  ll.forEach(x=>{const gap=x.y0-low;st.gaps.push(+gap.toFixed(1));if(Math.abs(gap-12)>1)bad.push(`F11: the label line "${x.text}" ${gap.toFixed(1)} px under the lowest block, expected 12 (±1)`);
    (bm.kchips||[]).filter(q=>Math.min(q.x1,x.x1)-Math.max(q.x0,x.x0)>0).forEach(q=>{const kg=x.y0-q.y1;st.kgaps.push(+kg.toFixed(1));
      if(!(kg>=12-1e-6))bad.push(`F11: the label line "${x.text}" ${kg.toFixed(1)} px under a k chip it shares a span with, expected 12 or more`)})});
  /* brief 02a item 4 (review 02 F12): no block holds the mass; under every label line the chip "E g/mol" (E the stage's empirical
     formula mass), recorded by the instrument (its text) directly under the line, within the line's span, and by meta() */
  bm.blocks.filter(q=>/g\/mol/.test(q.text||'')).forEach(q=>bad.push(`F12: a block holds the mass, "${q.text}"`));
  const ef=c==='CH'?'CH':MKF[c]?emp(MKF[c]):null,et=ef&&M2(ef)+' g/mol';
  if(et)ll.forEach(x=>{const ch=L.filter(z=>z.text===et&&z.y0>=x.y1-1e-6&&z.y0<=x.y1+40&&z.x0<x.x1&&z.x1>x.x0);
    if(!ch.length)bad.push(`F12: no chip "${et}" under the label line "${x.text}"`);else st.chips++;
    if(bm.echips&&!bm.echips.some(q=>q.text===et&&q.y0>=x.y1-1e-6&&q.x0<x.x1&&q.x1>x.x0))bad.push(`F12: meta() records no chip "${et}" under the label line`)});
  /* one zoom unit "the bar and the blocks" (item 1d) holds the bar, its label, every block and the label line (CH/two keeps its units) */
  if(units&&c!=='CH'){const u=units.filter(x=>x.label==='the bar and the blocks'),inU=q=>u.length===1&&q.x0>=u[0].x-2&&q.y0>=u[0].y-2&&q.x1<=u[0].x+u[0].w+2&&q.y1<=u[0].y+u[0].h+2;
    if(u.length!==1)bad.push(u.length+' units "the bar and the blocks"');if(units.some(x=>x.label==='the bar'||x.label==='the blocks'))bad.push('a unit "the bar" or "the blocks" is left');
    const all=bm.bars.map(b=>({x0:b.rect.x,y0:b.rect.y,x1:b.rect.x+b.rect.w,y1:b.rect.y+b.rect.h})).concat(bm.bars.map(b=>b.label),bm.blocks,ll);
    if(!all.every(inU))bad.push('"the bar and the blocks" does not hold '+all.filter(q=>!inU(q)).length+' of the bar, its label, the blocks and the label line')}
  return bad}
/* WCAG 2 contrast of two CSS colours (hex or rgb()) */
const lumC=c=>{c=String(c).trim();let v;if(c[0]==='#'){const n=parseInt(c.slice(1,7),16);v=[n>>16&255,n>>8&255,n&255]}else v=c.match(/[\d.]+/g).slice(0,3).map(Number);
  v=v.map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lumC(a),y=lumC(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
module.exports={barModel,contrast,STAGES,eq,moles,K,Q,AM,AMS,parse,emp,molar,M2,M3,pct,sig,fix,qd,divOk,uni,MOLS,NACL_A,NACL_R,radius,SCALE,molCheck,PANEL55};
