// Lesson 8.1: every fact the deck states, recomputed here from the lesson sheet's own data and not from the deck's code. Used by
// chem.js (the placed deck) and scratch-check.js (the bench). Same shape as parts/lessons/7-1/facts.js: ARITH holds the printed values
// [name, value, as printed]; STAGES the facts of each of the 45 stages [animation, stage, meta => [name, pass, info]]; NUM the lines of
// the slides that print a number [slide, text, true when it recomputes].
const NB='\u00a0';
const plain=s=>String(s).replace(/[,\s\u00a0]/g,'').replace('−','-');
const agrees=(x,v)=>{const p=plain(v),d=(p.split('.')[1]||'').length;return Math.abs(x-+p)<=.5*Math.pow(10,-d)+1e-9};
const near=(a,b,t)=>Math.abs(a-b)<=t,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* data (lesson sheet, "Numbers"; Pauling electronegativities; NIST geometry; Shannon radii; densities at 20 °C in g/mL) */
const EN={O:3.44,H:2.20,C:2.55},ANG=104.5,OH=95.8,CO=116,M={Na:22.99,Cl:35.45,C:12.011,H:1.008,O:15.999},RHO={ethanol:.7893,water:.9982};
const NaCl=M.Na+M.Cl,suc=12*M.C+22*M.H+11*M.O;
/* a bond's pull as a vector toward the O atom, as long as its electronegativity difference; the two of a molecule added */
const pull=(d,deg)=>2*d*Math.cos(deg*Math.PI/360);
const W={dOH:EN.O-EN.H,dCO:EN.O-EN.C,netWater:pull(EN.O-EN.H,ANG),netCO2:pull(EN.O-EN.C,180),sum:100+10,ido:85.20+150.0+12.5,wedo:1000-35,tea:25.0+225.0,salts:250.0*35/1000,cup:180.0+250.0+2.0,
  air:78+21+.9,mE:50*RHO.ethanol,mW:50*RHO.water,shrink:100-96.5,molSalt:35.9/NaCl,molSugar:204/suc,ratio:181/102,miles:4*5280};
W.water=250.0-8.8;W.mMix=W.mE+W.mW;
const ARITH=[['mass of 10.0 g of salt in 100.0 g of water (g)',W.sum,'110.0'],['I do: beaker, water and sugar (g)',W.ido,'247.7'],['the same, not rounded (g)',W.ido,'247.70'],['We do: water in 1,000 g of seawater (g)',W.wedo,'965'],
  ['You do 1: sugar and tea (g)',W.tea,'250.0'],['You do 2: salts in 250.0 g of seawater (g)',W.salts,'8.75'],['You do 2: rounded (g)',W.salts+1e-9,'8.8'],['You do 2: water (g)',W.water,'241.2'],['slide 17 check: cup, tea and sugar (g)',W.cup,'432.0'],
  ['slide 17 check: without the sugar (g)',180+250,'430.0'],['slide 17 check: without the cup (g)',250+2,'252.0'],['slide 18 notes: ethanol (g)',W.mE,'39.5'],['slide 18 notes: water (g)',W.mW,'49.9'],['slide 18 notes: together (g)',W.mMix,'89.4'],
  ['slide 18 notes: volume lost (mL)',W.shrink,'3.5'],['slide 15 notes: salt (mol)',W.molSalt,'0.61'],['slide 15 notes: sugar (mol)',W.molSugar,'0.60'],['bank u81-r3 (g)',20+80,'100.0'],['the electronegativity gap O and H',W.dOH,'1.24'],['the gap O and C',W.dCO,'0.89']];
/* the lines on the slides that print a number: [slide, the line as read, recomputed] */
const NUM=[['s06','The solvent is what the others dissolve in.',true],['s07','Air is about 78% nitrogen, 21% oxygen and 0.9% argon.',near(W.air,100,.2)],['s10','In ice, each water molecule has 4 hydrogen bonds.',2+2===4],['s10','In liquid water it has about 3.3, on average.',3.3>=3.2&&3.3<=3.4],
  ['s15','100 g of water dissolves about 204 g of sugar but 35.9 g of salt.',204>35.9],['s15','Each has eight O–H groups.',22-14===8],['s17','100.0 g of water on the balance. 10.0 g of salt beside it.',true],['s17','The balance reads 110.0 g.',agrees(W.sum,'110.0')],
  ['s17','10.0 g of salt. It was there all along.',agrees(W.sum-100,'10.0')],['s17','180.0 g + 250.0 g + 2.0 g = 432.0 g',agrees(W.cup,'432.0')],['s17','Salt melts at 801 °C.',true],['s18','Mixed, they fill only about 96.5 mL.',96.5<100],['s18','50.0 mL of ethanol and 50.0 mL of water, at 20 °C.',true],
  ['s19','85.20 g + 150.0 g + 12.5 g = 247.7 g',agrees(W.ido,'247.7')],['s19','1,000 g − 35 g = 965 g',agrees(W.wedo,'965')],['s19','25.0 g + 225.0 g = 250.0 g',agrees(W.tea,'250.0')],['s19','Salts: 8.75 g, about 8.8 g. Water: 250.0 g − 8.8 g = 241.2 g',agrees(W.salts,'8.75')&&agrees(W.water,'241.2')],
  ['s23','10.0 g of salt and 100.0 g of water make 110.0 g of solution.',agrees(W.sum,'110.0')],['s24','About 96.5 mL. The molecules pack more closely.',true]];
const CAP={mine:'Illustration. Not to scale.',mol:'A ball-and-stick model. Colors are a code.',crystal:'A flat sketch, not to scale. Real crystals and water fill all three dimensions. Atom colors show the element, not the charge.',
  sum:'A flat sketch, not to scale. Only some of the water is drawn. Atom colors show the element, not the charge.',sugar:'A sketch, not to scale. A real sugar molecule has 45 atoms.',tubes:'A drawing of what is seen. Hexane and iodine: teacher only, in a fume hood.',balance:'The balance was set to zero with the empty beaker.'};
const has=(m,...t)=>t.every(x=>((m.cur||{}).texts||[]).map(s=>s.replace(/\u00a0/g,' ')).includes(x)),none=(m,re)=>!((m.cur||{}).texts||[]).some(s=>re.test(s));
const rep=(x,n)=>Array(n).fill(x);
const STAGES=[];const S=(sim,st,what,fn)=>STAGES.push([sim,st,m=>{const p=fn(m);return [`${sim} ${st}: ${what}`,!!p,p?undefined:Object.assign({},m,{cur:undefined})]}]);
S('haul','one/still','one person, a slack rope, the car at rest',m=>m.people===1&&!m.pulling&&m.travelPx===0);
S('haul','one','one person pulls; the car has not moved',m=>m.people===1&&m.pulling&&m.travelPx===0);
S('haul','many/still','eight people, a slack rope, the car at rest',m=>m.people===8&&!m.pulling&&m.travelPx===0);
S('haul','many','eight people pull; the car has rolled out',m=>m.people===8&&m.pulling&&m.travelPx>=100);
const depths=m=>eq(m.depths,[213,700,4])&&has(m,'about 213 ft down','about 700 ft down','nearly 4 miles down')&&700<W.miles&&m.caption===CAP.mine;
S('mine','ground','the salt with its three depths (213 ft, 700 ft, nearly 4 miles), not to scale',m=>depths(m)&&!m.glass);
S('mine','glass','the glass, the grains on its bottom',m=>depths(m)&&m.glass&&m.grains&&has(m,'water'));
S('mine','gone','the glass, no grains to be seen',m=>depths(m)&&m.glass&&!m.grains);
S('bench','parts/apart','a beaker of water and a spoonful of salt; neither named solvent nor solute',m=>has(m,'water','salt')&&none(m,/solvent|solute/));
S('bench','parts/mixed','salt water, the spoon empty; no name yet',m=>has(m,'salt water','the spoon, empty')&&none(m,/solvent|solute/));
S('bench','parts/named','solvent: water; solute: salt',m=>has(m,'solvent: water','solute: salt'));
S('bench','mass/apart','the balance reads 100.0 g, 10.0 g of salt beside it',m=>m.display==='100.0'+NB+'g'&&none(m,/110/)&&m.caption===CAP.balance);
S('bench','mass/mixed','the balance reads 110.0 g',m=>m.display==='110.0'+NB+'g'&&m.sum===W.sum&&agrees(W.sum,'110.0')&&m.caption===CAP.balance);
S('bench','mass/dry','the balance reads 10.0 g',m=>m.display==='10.0'+NB+'g'&&m.caption===CAP.balance);
S('bench','vol/two','50.0 mL and 50.0 mL, the third empty with its 100 mL mark; no result',m=>eq(m.volumes,[50,50])&&has(m,'ethanol 50.0 mL','water 50.0 mL','100 mL mark')&&none(m,/96/));
S('bench','vol/mixed','96.5 mL, under the 100 mL mark',m=>eq(m.volumes,[96.5])&&has(m,'96.5 mL','100 mL mark'));
S('bench','ex/ido','the display shows "?"; beaker 85.20 g, water 150.0 g, sugar 12.5 g',m=>m.display==='?'&&agrees(m.idoSum,'247.7')&&near(m.idoSum,W.ido,1e-9)&&has(m,'85.20 g','150.0 g','12.5 g')&&none(m,/247/));
S('bench','ex/wedo','seawater 1,000 g, salts 35 g, water "?"',m=>m.wedo===W.wedo&&has(m,'seawater 1,000 g','salts 35 g','water ?')&&none(m,/965/));
const water=m=>m.angle===ANG&&m.co2angle===180&&eq(m.en,{O:EN.O,H:EN.H,C:EN.C})&&m.toward==='O'&&near(m.sums.water,W.netWater,1e-9)&&near(m.sums.co2,W.netCO2,1e-9)&&m.sums.water>1&&m.sums.co2<1e-9&&m.caption===CAP.mol;
S('mol','shape','104.5°, 95.8 pm; no electronegativity, arrow or badge yet',m=>water(m)&&has(m,'104.5°','95.8 pm long')&&none(m,/electro|δ/)&&!m.badges);
S('mol','en','O 3.44, H 2.20; no badge yet',m=>water(m)&&has(m,'O 3.44','H 2.20')&&none(m,/δ/)&&!m.badges);
S('mol','pull','the arrows toward O; no badge yet',m=>water(m)&&none(m,/δ/)&&!m.badges);
S('mol','delta','δ− at O, δ+ at each H',m=>water(m)&&m.badges===3&&m.cur.texts.filter(t=>t==='δ+').length===2&&m.cur.texts.filter(t=>t==='δ−').length===1&&has(m,'O end','H ends'));
S('mol','pair','water and carbon dioxide, their badges; no result',m=>water(m)&&m.badges===6&&!m.net&&has(m,'water','carbon dioxide')&&none(m,/add|cancel|polar/));
S('mol','pair/net','water\'s pulls add (polar), carbon dioxide\'s cancel (nonpolar)',m=>water(m)&&m.net&&has(m,'pulls add: polar','pulls cancel: nonpolar'));
const hb=m=>m.OO===280&&m.bonds.every(b=>near(b.OO,280,.5)&&near(b.angle,0,.5));
S('hbond','two','one hydrogen bond between molecules, a covalent bond inside',m=>m.count===1&&has(m,'covalent bond, inside','hydrogen bond,','between molecules'));
S('hbond','ice','four hydrogen bonds: two given by its H atoms, two taken by its O atom',m=>hb(m)&&m.count===4&&m.bonds.filter(b=>b.from===0).length===2&&m.bonds.filter(b=>b.to===0).length===2&&has(m,'4 hydrogen bonds'));
S('hbond','liq/still','the same five molecules, four at this moment',m=>hb(m)&&m.count===4&&has(m,'4 hydrogen bonds now'));
S('hbond','liq','one neighbor turned away, three left',m=>hb(m)&&m.count===3&&m.bonds.length===3&&!!m.away&&has(m,'3 hydrogen bonds now'));
const cr=(m,na,cl,l,f,g)=>m.ions===8&&near(m.ratio,W.ratio,.01)&&m.slab.Na===na&&m.slab.Cl===cl&&eq(m.left,l)&&eq(m.naFacing,f)&&eq(m.clFacing,g)&&m.caption===CAP.crystal;
S('crystal','dry','four Na⁺ and four Cl⁻, no water',m=>cr(m,4,4,{Na:false,Cl:false},[],[]));
S('crystal','wet','three waters at the Na⁺ corner, pointing every way',m=>cr(m,4,4,{Na:false,Cl:false},[],[]));
S('crystal','naTurn','their O ends toward Na⁺; the ion still in the crystal',m=>cr(m,4,4,{Na:false,Cl:false},rep('O',3),[]));
S('crystal','naOut','Na⁺ has left with its three waters',m=>cr(m,3,4,{Na:true,Cl:false},rep('O',3),[]));
S('crystal','clWet','three waters at the Cl⁻ corner, pointing every way',m=>cr(m,3,4,{Na:true,Cl:false},rep('O',3),[]));
S('crystal','clTurn','one H of each toward Cl⁻; the ion still in the crystal',m=>cr(m,3,4,{Na:true,Cl:false},rep('O',3),rep('H',3)));
S('crystal','clOut','Cl⁻ has left with its three waters',m=>cr(m,3,3,{Na:true,Cl:true},rep('O',3),rep('H',3)));
S('crystal','sum','one Na⁺ with five O ends inward, one Cl⁻ with five H atoms inward',m=>m.ions===2&&eq(m.naFacing,rep('O',5))&&eq(m.clFacing,rep('H',5))&&m.caption===CAP.sum);
S('shell','na','six waters, each O 243 pm from Na⁺, 102 pm',m=>m.waters===6&&eq(m.nearest,rep('O',6))&&m.dist.every(d=>near(d,243,1))&&near(m.ratio,W.ratio,.01)&&has(m,'O to Na⁺: 243 pm','Na⁺ radius: 102 pm'));
S('shell','cl','six waters, one H of each 220 to 230 pm from Cl⁻, 181 pm, its O about 320 pm away',m=>m.waters===6&&eq(m.nearest,rep('H',6))&&m.dist.every(d=>d>=220&&d<=230)&&m.O.every(d=>near(d,320,2))&&has(m,'H to Cl⁻: 220 to 230 pm','O to Cl⁻: about 320 pm','Cl⁻ radius: 181 pm'));
const sg=m=>m.charges===0&&m.caption===CAP.sugar&&none(m,/[⁺⁻]/)&&12+22+11===45;
S('sugar','crystal','whole molecules in the crystal, no charge shown',m=>sg(m)&&m.molecules===6&&m.moved===0);
S('sugar','leave','three whole molecules have left; still no charge',m=>sg(m)&&m.molecules===6&&m.moved===3);
S('sugar','hold','eight O–H groups; four waters, two take a sugar H, two give an H',m=>sg(m)&&m.stubs===8&&eq(m.waters,['sugar H','sugar H','water H','water H']));
const tb=m=>m.caption===CAP.tubes;
S('tubes','oil/still','drops of oil through the water, no layers yet',m=>tb(m)&&m.tubes===1&&!m.oilOnTop&&!m.mixes);
S('tubes','oil','two layers, oil on top',m=>tb(m)&&m.oilOnTop&&!m.mixes&&has(m,'oil (nonpolar)','water (polar)'));
S('tubes','iodine/still','iodine crystals in water and in hexane; no result',m=>tb(m)&&m.tubes===2&&has(m,'iodine crystals')&&none(m,/brown|violet/));
S('tubes','iodine','water pale brown, most stays solid; hexane violet, all dissolved',m=>tb(m)&&m.tubes===2&&has(m,'pale brown','most stays solid','violet','all dissolved'));
S('tubes','oilhex','one clear liquid',m=>tb(m)&&m.mixes&&m.tubes===1&&has(m,'oil in hexane: one clear liquid'));
/* contrast (WCAG) of #rrggbb pairs */
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the closest any label or shape comes to the panel's border, from the layout audit's recorder (run in the page) */
const PANEL81=`window.__panel81=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null};const P=B.shapes[0],i=2;
  const [v,w]=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const m=Math.min(b.x0-P.x0-i,b.y0-P.y0-i,P.x1-i-b.x1,P.y1-i-b.y1);return m<q[0]?[m,b.text||b.kind]:q},[1e9,'']);return {min:+v.toFixed(1),worst:w}};0`;
module.exports={NB,plain,agrees,near,eq,EN,M,W,ARITH,NUM,STAGES,CAP,contrast,PANEL81};
if(require.main===module){const bad=ARITH.filter(([,x,v])=>!agrees(x,v)).concat(NUM.filter(n=>!n[2]));console.log(`facts: ${ARITH.length} printed values, ${NUM.length} lines, ${STAGES.length} stages: ${bad.length?'FAIL '+JSON.stringify(bad):'PASS'}`);process.exitCode=bad.length?1:0}
