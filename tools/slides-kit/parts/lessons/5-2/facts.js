// Lesson 5.2: the meta() facts of plan section 4, per animation and stage, recomputed here from workshop/lessons/5-2.md "Data the deck may
// use" (the atomic masses as the reading prints them; every molar mass from its formula; the display rule). Used by scratch-check.js
// (the bench: every stage) and chem.js (the deck: every placed instance at the deck's own stages), so both assert the same facts.
// facts(sim, stage, m) returns [[description, pass, info], ...] for one stage's meta() m.
const near=(a,b,r)=>Math.abs(a/b-1)<=(r||.005);
const AM={H:1.008,C:12.011,N:14.007,O:15.999,Na:22.990,Al:26.982,S:32.06,Cl:35.45,Ca:40.078,Cu:63.546};
const AMS={H:'1.008',C:'12.011',N:'14.007',O:'15.999',Na:'22.990',Al:'26.982',S:'32.06',Cl:'35.45',Ca:'40.078',Cu:'63.546'};
const COMP={O2:{O:2},H2O:{H:2,O:1},C6H12O6:{C:6,H:12,O:6},CO2:{C:1,O:2},'(NH4)2SO4':{N:2,H:8,S:1,O:4},'Ca(OH)2':{Ca:1,O:2,H:2},NaCl:{Na:1,Cl:1},
  CaCO3:{Ca:1,C:1,O:3},C12H22O11:{C:12,H:22,O:11},N2:{N:2},'Ca(NO3)2':{Ca:1,N:2,O:6},NH4SO4one:{N:1,H:4,S:1,O:4},N2H4SO4:{N:2,H:4,S:1,O:4},
  CaNO3one:{Ca:1,N:1,O:3},CaN2O3:{Ca:1,N:2,O:3},H2Oone:{H:1,O:1},CO2one:{C:1,O:1}};
const M=f=>Object.entries(COMP[f]).reduce((a,[e,n])=>a+n*Math.round(AM[e]*1000),0)/1000;      // exact to 0.001
const show=f=>(Math.round(M(f)*100+1e-7)/100).toFixed(2);                                       // a compound or a diatomic element: two decimals
// the lesson sheet's molar masses and wrong values, which the formulas must reproduce
const SHEET={O2:'32.00',N2:'28.01',H2O:'18.02',CO2:'44.01',C6H12O6:'180.16',NaCl:'58.44','(NH4)2SO4':'132.13','Ca(OH)2':'74.09','Ca(NO3)2':'164.09',CaCO3:'100.09',C12H22O11:'342.30'};
const WRONG={NH4SO4one:'114.10',N2H4SO4:'128.10',H2Oone:'17.01',CO2one:'28.01',CaNO3one:'102.08',CaN2O3:'116.09'};
const FAMF={O2:'O2',H2O:'H2O',glu:'C6H12O6',CO2:'CO2',NH4SO4:'(NH4)2SO4',CaOH2:'Ca(OH)2'};
const BEN={Cu:['copper','atoms','63.546',8.96,'1.92'],Al:['aluminum','atoms','26.982',2.70,'2.15'],NaCl:['sodium chloride','formula units','58.44',2.165,'3.00'],
  suc:['sucrose','molecules','342.30',1.587,'6.00'],water:['water','molecules','18.02',0.99705,'18.07']};
const MP={H2O:['36.0 g','H2O','2.00 mol','H₂O',36.0/18.02],NaClm:['0.250 mol','NaCl','14.6 g','NaCl',0.250*58.44],CO2g:['88.0 g','CO2','2.00 mol','CO₂',88.0/44.01],
  glu:['0.500 mol','C6H12O6','90.1 g','glucose',0.500*180.16],CaCO3:['100.0 g','CaCO3','0.9991 mol','CaCO₃',100.0/100.09],H2Om:['2.00 mol','H2O','36.0 g','water',2.00*18.02],
  O2m:['3.00 mol','O2','96.0 g','O₂',3.00*32.00]};
const sf=r=>r.replace(/^0\.0*/,'').replace('.','').length;
// brief 01a: the element symbols a reader can see on the ions' spheres, per molarBuilder stage. CaOH2/add draws no ion (the formula and the
// builder table only), so no sphere and no symbol there; its counts Ca 1, O 2, H 2 are the table rows (checked with the stage's rows).
const SYMBOLS={'NH4SO4/group':{N:2,H:8,S:1,O:4},'CaOH2/formula':{Ca:1,O:2,H:2},'CaOH2/add':{}};
const symTxt=c=>Object.keys(c).length?Object.entries(c).map(([e,n])=>e+' '+n).join(', '):'none';
const sameCount=(a,b)=>{a=a||{};b=b||{};const k=new Set([...Object.keys(a),...Object.keys(b)]);return [...k].every(e=>(a[e]||0)===(b[e]||0))};
// recomputed from the projected spheres meta() reports (centre x, y, radius r, depth z: larger is nearer; symbol centre lx, ly, box lw × lh):
// centreIn, the symbols whose centre lies inside the disc of a nearer sphere (the brief's test); boxIn, the symbols whose box reaches into
// such a disc (stricter); count, the symbols clear of every nearer disc, per element; gap, the smallest gap between two discs (px)
function symbolCheck(S){const out={count:{},centreIn:[],boxIn:[],gap:Infinity};
  S.forEach((s,i)=>{const near=S.filter(q=>q!==s&&q.z>s.z);
    S.slice(i+1).forEach(q=>{out.gap=Math.min(out.gap,Math.hypot(s.x-q.x,s.y-q.y)-s.r-q.r)});
    if(near.some(q=>Math.hypot(s.lx-q.x,s.ly-q.y)<q.r))out.centreIn.push(s.el);
    const hit=near.some(q=>{const nx=Math.min(Math.max(q.x,s.lx-s.lw/2),s.lx+s.lw/2),ny=Math.min(Math.max(q.y,s.ly-s.lh/2),s.ly+s.lh/2);return Math.hypot(nx-q.x,ny-q.y)<q.r});
    if(hit)out.boxIn.push(s.el);else out.count[s.el]=(out.count[s.el]||0)+1});
  return out}
// brief 01b: the NaCl crystal stages, recomputed from the spheres meta() reports (ion el, centre x, y, radius r, depth z, symbol box, pick:
// picked out, ring, light: the mix toward the panel color, alpha, pm: the scene radius in pm, at: the scene position in pm) and every ion's
// alpha. drawn, opaque (alpha 1), mid (an alpha between 0.01 and 0.99), hidden (alpha 0.01 or less); for each picked-out sphere, its symbol
// box clear of every nearer disc and cover, the smallest gap (px) between a nearer sphere that is not picked out and
// its disc and ring (null: no such sphere; negative: that sphere covers it); ringGap, the smallest gap (px) between a ring's outer
// edge and another sphere's disc (negative: the ring is covered or crosses it)
const boxClear=(s,q)=>{const nx=Math.min(Math.max(q.x,s.lx-s.lw/2),s.lx+s.lw/2),ny=Math.min(Math.max(q.y,s.ly-s.lh/2),s.ly+s.lh/2);return Math.hypot(nx-q.x,ny-q.y)>=q.r};
function crystalCheck(m){const S=m.spheres||[],A=m.alphas||[],ro=m.ringOut||12.5,cnt=f=>S.filter(f).length;
  const picked=S.filter(q=>q.pick).map(s=>{const near=S.filter(q=>q!==s&&q.z>s.z);const g=near.filter(q=>!q.pick).map(q=>Math.hypot(q.x-s.x,q.y-s.y)-q.r-s.r-(s.ring?ro:0));
    return {el:s.el,x:s.x,y:s.y,lx:s.lx,ly:s.ly,symbolClear:near.every(q=>boxClear(s,q)),cover:g.length?Math.round(Math.min(...g)*10)/10:null}});
  let ringGap=Infinity;S.filter(q=>q.ring).forEach(s=>S.forEach(q=>{if(q!==s)ringGap=Math.min(ringGap,Math.hypot(q.x-s.x,q.y-s.y)-q.r-s.r-ro)}));
  return {drawn:S.length,opaque:cnt(q=>q.alpha===1),mid:A.filter(a=>a>.01&&a<.99).length,hidden:A.filter(a=>a<=.01).length,ions:A.length,picked,
    rings:S.filter(q=>q.ring).map(q=>q.el).sort(),light:S.map(q=>q.light),ringGap:isFinite(ringGap)?Math.round(ringGap*10)/10:null}}
// brief 01c: the drawings inside the borders of their boxes, on one paint. L is meta().inside (sims.html: the panel's border, the path
// panel() strokes at 3 px; the declared boxes, each the path the painter strokes with its line width: stations, cards, chips, table boxes,
// formula boxes, trays; each station's header row; marks, the lines and paths the painter's record misses), B the painter's record
// (audits/layout.js instrument(): host.__boxes, every label box and shape box, strokes included). Rules (INSIDE):
//   M    every recorded label and shape (the panel's own frame aside) and every mark lies at least M px inside the panel's border;
//   P    every recorded label and shape whose centre lies in a declared box lies at least P px inside the innermost such box (the box's
//        own frame, and a shape that encloses the box, aside): a station's icon, word, chip and substance line; a chip's text; a card's
//        formula and rings; a table box's text;
//   ROW  each station's icon and word: centre lines within ROW px of each other, the icon beside the word (not over it), both inside
//        the station by P;
//   a mark that names boxes (apart) stays clear of them: the bridge arcs and the arrowhead below the stations, never across a border.
// Distances are from the border's path to the drawing's box; TOL is rounding (the records hold 0.1 px). Returns {fails, items, marks, boxes, rows, minM, minP, rowMax}.
const INSIDE={M:16,P:10,ROW:4,TOL:.1};
function insideCheck(L,B){const R=v=>Math.round(v*10)/10,txt=s=>{s=String(s);return s.length>30?s.slice(0,29)+'...':s};
  if(!L||!B||!L.panel)return {fails:['no record (meta().inside '+(L?'present':'missing')+', painter\'s record '+(B?'present':'missing')+')'],items:0,marks:0,boxes:0,rows:0,minM:null,minP:null,rowMax:null};
  const P0=L.panel,boxes=L.boxes||[],marks=L.marks||[],rows=L.rows||[],fails=[];
  const inner=(a,b)=>Math.min(a.x0-b.x0,a.y0-b.y0,b.x1-a.x1,b.y1-a.y1);
  const side=(a,b)=>Object.entries({left:a.x0-b.x0,top:a.y0-b.y0,right:b.x1-a.x1,bottom:b.y1-a.y1}).sort((x,y)=>x[1]-y[1])[0][0];
  const frame=(s,b)=>s.kind==='rrect'&&[s.x0-(b.x0-b.lw/2),s.y0-(b.y0-b.lw/2),s.x1-(b.x1+b.lw/2),s.y1-(b.y1+b.lw/2)].every(v=>Math.abs(v)<=1);
  const encl=(a,b)=>a.x0<=b.x0&&a.y0<=b.y0&&a.x1>=b.x1&&a.y1>=b.y1,area=b=>(b.x1-b.x0)*(b.y1-b.y0);
  const items=[...(B.labels||[]).map(l=>Object.assign({},l,{what:'label "'+txt(l.text)+'"'})),...(B.shapes||[]).map(s=>Object.assign({},s,{what:s.kind}))]
    .filter(x=>!(x.kind==='rrect'&&encl(x,P0)));
  let minM=Infinity,minP=Infinity,rowMax=0;
  items.concat(marks.map(m=>Object.assign({},m,{what:'mark "'+m.name+'"'}))).forEach(x=>{const m=inner(x,P0);minM=Math.min(minM,m);
    if(m<INSIDE.M-INSIDE.TOL)fails.push(`M: ${x.what} ${R(m)} px inside the panel (${side(x,P0)})`)});
  items.forEach(x=>{const cx=(x.x0+x.x1)/2,cy=(x.y0+x.y1)/2;
    const own=boxes.filter(b=>!frame(x,b)&&!encl(x,b)&&cx>=b.x0&&cx<=b.x1&&cy>=b.y0&&cy<=b.y1).sort((a,b)=>area(a)-area(b))[0];
    if(!own)return;const m=inner(x,own);minP=Math.min(minP,m);
    if(m<INSIDE.P-INSIDE.TOL)fails.push(`P: ${x.what} ${R(m)} px inside the ${own.kind} "${txt(own.name)}" (${side(x,own)})`)});
  rows.forEach(r=>{const b=boxes.find(q=>q.kind==='station'&&q.name===r.box),d=Math.abs((r.icon.y0+r.icon.y1)/2-(r.word.y0+r.word.y1)/2);rowMax=Math.max(rowMax,d);
    if(d>INSIDE.ROW)fails.push(`ROW: "${r.box}" icon and word centre lines ${R(d)} px apart`);
    if(r.icon.x1>r.word.x0)fails.push(`ROW: "${r.box}" icon reaches ${R(r.icon.x1-r.word.x0)} px over its word`);
    if(!b){fails.push(`ROW: no station "${r.box}"`);return}
    [['icon',r.icon],['word',r.word]].forEach(([k,q])=>{const m=inner(q,b);minP=Math.min(minP,m);if(m<INSIDE.P-INSIDE.TOL)fails.push(`ROW: "${r.box}" ${k} ${R(m)} px inside its station (${side(q,b)})`)})});
  marks.forEach(m=>(m.apart||[]).forEach(n=>{const b=boxes.find(q=>q.name===n);if(!b)return;const o={x0:b.x0-b.lw/2,y0:b.y0-b.lw/2,x1:b.x1+b.lw/2,y1:b.y1+b.lw/2};
    if(m.x0<o.x1&&m.x1>o.x0&&m.y0<o.y1&&m.y1>o.y0)fails.push(`apart: mark "${m.name}" crosses the ${b.kind} "${n}" (${R(Math.min(o.y1-m.y0,m.y1-o.y0,o.x1-m.x0,m.x1-o.x0))} px)`)}));
  return {fails,items:items.length,marks:marks.length,boxes:boxes.length,rows:rows.length,minM:isFinite(minM)?R(minM):null,minP:isFinite(minP)?R(minP):null,rowMax:R(rowMax)}}
function famOk(m,f){const c=COMP[f],els=Object.keys(c),dec=e=>(AMS[e].split('.')[1]||'').length;
  return els.every(e=>m.counts[e]===c[e]&&m.masses[e]===AMS[e]&&m.products[e]===(c[e]*Math.round(AM[e]*1000)/1000).toFixed(dec(e)))&&Object.keys(m.counts).length===els.length&&
    m.sum===M(f).toFixed(3)&&m.result===show(f)+' g/mol'}
// the painter's own record (audits/layout.js instrument(): host.__boxes after a paint): the symbols drawn inside D.spheres scenes, each
// counted when no disc painted after it covers its centre; under, the symbols a later disc covers
function paintedSymbols(B){const out={count:{},under:[]};if(!B)return null;
  (B.labels||[]).filter(l=>l.scene).forEach(l=>{const cx=(l.x0+l.x1)/2,cy=(l.y0+l.y1)/2,el=String(l.text).replace(/[_^].*$/,'');
    if((B.shapes||[]).some(s=>s.disc&&s.i>l.i&&Math.hypot(cx-s.disc.cx,cy-s.disc.cy)<s.disc.r))out.under.push(el);else out.count[el]=(out.count[el]||0)+1});
  return out}
function facts(sim,stage,m){const out=[],ok=(n,p,i)=>out.push([`${sim} ${stage}: ${n}`,!!p,i===undefined?m:i]);
  if(sim==='dozenScale'){ok('no numeric mass drawn',!m.numericMass);
    if(stage==='pans')ok('two empty pans, the beam level, no numbers',m.grapes===0&&m.oranges===0&&m.level&&!m.chips.length);
    if(stage==='grapes')ok('a dozen grapes on the left pan, chip "12"',m.grapes===12&&m.oranges===0&&m.chips.join()==='12');
    if(stage==='oranges')ok('12 and 12, the oranges\' side goes down, "Same number. Different mass."',m.grapes===12&&m.oranges===12&&m.chips.join()==='12,12'&&m.heavier==='oranges'&&m.caption==='Same number. Different mass.');
    if(stage==='one')ok('one grape and one orange lifted, "A dozen has 12 times the mass of one."',m.lifted.join()==='grape,orange'&&m.caption==='A dozen has 12 times the mass of one.'&&m.heavier==='oranges');
    /* brief 01d: each lifted fruit's guide line runs from the top of its own pile (it starts at the centre of the empty top-row place the
       fruit was lifted from) to the fruit (it ends 8 px or more short of it), and crosses no fruit, the caption or a "12" chip (4 px or more
       clear, from the line's edge) */
    if(stage==='one'){const G=m.guides||[];ok(`two guide lines, the grape's and the orange's, each from the top of its own pile to its lifted fruit; clear of every fruit (closest ${G.map(q=>q.clearFruit).join(' and ')} px; of the piles ${G.map(q=>q.clearPile).join(' and ')} px) and of the caption and the "12" chips (closest ${G.map(q=>q.clearText).join(' and ')} px)`,
      G.map(q=>q.fruit).join()==='grape,orange'&&G.every(q=>q.fromTopRow===true&&q.fromSlot<=1&&q.toFruit>=8&&q.clearFruit>=4&&q.clearText>=4),G)}}
  if(sim==='tableCell'){
    if(stage==='cell')ok('carbon\'s box as the table prints it (6, C, carbon, 12.011), no labels',m.box&&m.box.number===6&&m.box.symbol==='C'&&m.box.name==='carbon'&&m.box.mass===AMS.C&&!m.labelsShown&&!m.labels.length&&!m.atom&&!m.mole);
    if(stage==='labels')ok('"atomic number (protons)", "average atomic mass, in u"; a carbon atom, 12.011 u',m.labels.join('|')==='atomic number (protons)|average atomic mass, in u'&&m.atom==='12.011 u');
    if(stage==='mole')ok('1 mol of C atoms, 12.011 g, molar mass 12.011 g/mol',m.mole&&m.mole.flask==='1 mol of C atoms'&&m.mole.grams==='12.011 g'&&m.mole.molarMass==='12.011 g/mol');
    if(stage==='wrong')ok('6 g/mol (the atomic number counts protons) and 12 g/mol (only carbon-12), both flagged',m.wrong.length===2&&m.wrong[0].value==='6 g/mol'&&m.wrong[1].value==='12 g/mol'&&m.wrong.every(w=>w.flagged)&&/protons/.test(m.wrong[0].why)&&/carbon-12/.test(m.wrong[1].why));
    if(stage==='isotopes')ok('90 carbon atoms of one size (60 px or more), 1 darker (1 of 90 = 1.1%), the average 12.011',m.isotopes&&m.isotopes.atoms===90&&m.isotopes.heavy===1&&m.isotopes.percent===1.1&&m.isotopes.shown==='1.1%'&&m.isotopes.sizes===1&&m.isotopes.shades===2&&2*m.isotopes.radius>=60&&m.isotopes.average==='12.011'&&near(1/90*100,1.1,.02));
    if(stage==='isotopes'){const I=m.isotopes||{},R=I.ring||{};
      ok('one atom ringed, and it is the darker one (carbon-13)',I.ringed===1&&I.ringedIsDark===true,{ringed:I.ringed,dark:I.ringedIsDark});
      ok('the ring lies outside the sphere and its outline (its "C" uncovered), inside the canvas, below the "carbon-13" label, the arrow ending on it',
        R.inner>=R.outline&&R.outline>R.sphere&&R.x0>=0&&R.x1<=R.w&&R.y0>=R.labelBottom&&R.arrowTip>=R.y0&&R.arrowTip<=R.y0+R.lw,R)}
    if(stage==='metals')ok('Cu 63.546 g/mol, Al 26.982 g/mol',m.metals&&m.metals.Cu==='63.546 g/mol'&&m.metals.Al==='26.982 g/mol')}
  if(sim==='molarBuilder'){const k=stage.split('/')[0],f=FAMF[k];
    ok(`${m.formula}: counts, atomic masses, products, sum ${m.sum}, result ${m.result}, all recomputed from the formula`,m.family===k&&famOk(m,f));
    if(stage==='O2/atom')ok('one O atom 15.999 u; 1 mol of O atoms 15.999 g',m.atomShown&&m.atomShown.u==='15.999 u'&&m.atomShown.mole==='15.999 g');
    if(stage==='O2/molecule')ok('row O · 2 · × 15.999 · = 31.998, result 32.00 g/mol',m.rows.join()==='O · 2 · × 15.999 · = 31.998'&&m.shown.result&&m.result==='32.00 g/mol');
    if(stage==='O2/seven')ok('the seven diatomic elements H₂ N₂ O₂ F₂ Cl₂ Br₂ I₂; no mass shown',m.diatomic&&m.diatomic.join()==='H₂,N₂,O₂,F₂,Cl₂,Br₂,I₂'&&!m.shown.table);
    if(stage==='O2/name')ok('O atoms 15.999 g/mol, O₂ molecules 32.00 g/mol',m.named&&m.named.atoms==='15.999 g/mol'&&m.named.molecules==='32.00 g/mol');
    if(stage==='H2O/formula')ok('molecule and formula, the table empty',m.shown.molecule&&m.shown.table&&!m.shown.counts&&!m.shown.masses);
    if(stage==='H2O/count')ok('rows H · 2, O · 1',m.rows.join()==='H · 2,O · 1');
    if(stage==='H2O/mult')ok('× 1.008, × 15.999, no products',m.rows.join()==='H · 2 · × 1.008,O · 1 · × 15.999'&&!m.shown.products);
    if(stage==='H2O/add')ok('2.016 + 15.999 = 18.015, 18.02 g/mol',m.sumLine==='2.016 + 15.999 = 18.015'&&m.shown.result);
    if(stage==='H2O/wrong')ok('1 + 1 + 8 = 10 flagged wrong',m.wrong.length===1&&m.wrong[0].text==='1 + 1 + 8 = 10'&&m.wrong[0].flagged&&1+1+8===10);
    if(stage==='glu/mult')ok('72.066, 12.096, 95.994',m.rows.join()==='C · 6 · × 12.011 · = 72.066,H · 12 · × 1.008 · = 12.096,O · 6 · × 15.999 · = 95.994');
    if(stage==='glu/add')ok('180.156, 180.16 g/mol; C and O marked "most of the mass"',m.sumLine==='72.066 + 12.096 + 95.994 = 180.156'&&m.shown.most);
    if(stage==='CO2/formula')ok('the table empty, no numbers',m.shown.molecule&&!m.shown.counts&&!m.shown.result&&!m.rows.length);
    if(stage==='CO2/add')ok('12.011 + 31.998 = 44.009, 44.01 g/mol',m.sumLine==='12.011 + 31.998 = 44.009'&&m.result==='44.01 g/mol');
    if(SYMBOLS[stage]){const want=SYMBOLS[stage],S=m.spheres||[],c=symbolCheck(S),n=Object.values(want).reduce((a,b)=>a+b,0);
      ok(`${n?n+' spheres drawn':'no sphere drawn'}; no symbol's centre inside the disc of a nearer sphere (from the projected centres and radii)`,S.length===n&&!c.centreIn.length,{spheres:S.length,centreIn:c.centreIn});
      ok(`drawn symbols ${symTxt(want)}: each symbol's box clear of every nearer sphere (recomputed), and meta() reports the same counts`,
        sameCount(c.count,want)&&!c.boxIn.length&&sameCount(m.symbols,want)&&!(m.hiddenSymbols||[]).length,{recomputed:c.count,boxIn:c.boxIn,meta:m.symbols,hidden:m.hiddenSymbols});
      if(n)ok(`no two spheres overlap (smallest gap ${Math.round(c.gap*10)/10} px)`,c.gap>=0&&Math.abs(c.gap-m.sphereGap)<=.1,{gap:c.gap,meta:m.sphereGap})}
    /* brief 01d: the dashed group outlines padded by P (10 px or more from their spheres, strokes included); every badge outside every outline */
    if(stage==='NH4SO4/group'||stage==='CaOH2/formula'){const O=m.outlines||[];ok(`${O.length} dashed ion outlines, each ${INSIDE.P} px or more from its spheres (closest ${Math.min(...O.map(o=>o.pad))} px); every charge badge outside every outline (closest ${Math.min(...O.map(o=>o.badgeClear))} px)`,
      O.length===(stage==='NH4SO4/group'?3:2)&&O.every(o=>o.pad>=INSIDE.P-INSIDE.TOL&&o.badgeClear>=4),O)}
    if(stage==='NH4SO4/formula')ok('the group boxed, the 2 ringed, no arrows, no numbers',m.group&&m.group.boxed&&m.group.ringed&&!m.group.arrowsTo.length&&!m.shown.table);
    if(stage==='NH4SO4/group')ok('two NH₄⁺ and one SO₄²⁻, one badge per group (+, +, 2−)',m.ions.map(x=>x.ion+x.badge).join()==='NH₄⁺+,NH₄⁺+,SO₄²⁻2−');
    if(stage==='NH4SO4/count')ok('arrows from the ringed 2 to N and H; N 1 × 2 = 2, H 4 × 2 = 8, S 1, O 4',m.group.arrowsTo.join()==='N,H'&&m.rows.join()==='N · 1 × 2 = 2,H · 4 × 2 = 8,S · 1,O · 4');
    if(stage==='NH4SO4/add')ok('28.014 + 8.064 + 32.06 + 63.996 = 132.134, 132.13 g/mol',m.sumLine==='28.014 + 8.064 + 32.06 + 63.996 = 132.134'&&m.result==='132.13 g/mol');
    if(stage==='NH4SO4/wrong')ok('one group only 114.10, only N doubled 128.10, both flagged and recomputed',m.wrong.length===2&&m.wrong[0].value==='114.10'&&m.wrong[1].value==='128.10'&&
      m.wrong.every(w=>w.flagged&&w.computed===w.value)&&show('NH4SO4one')==='114.10'&&show('N2H4SO4')==='128.10');
    if(stage==='CaOH2/formula')ok('one Ca²⁺ (2+) and two OH⁻ (−), the group boxed and the 2 ringed, no arrows, the table empty',
      m.ions.map(x=>x.ion+x.badge).join()==='OH⁻−,Ca²⁺2+,OH⁻−'&&m.group.boxed&&m.group.ringed&&!m.group.arrowsTo.length&&m.shown.table&&!m.rows.length);
    if(stage==='CaOH2/add')ok('Ca 1, O 2, H 2; 40.078 + 31.998 + 2.016 = 74.092; 74.09 g/mol; arrows to O and H',m.rows.join()==='Ca · 1 · × 40.078 · = 40.078,O · 2 · × 15.999 · = 31.998,H · 2 · × 1.008 · = 2.016'&&m.sumLine==='40.078 + 31.998 + 2.016 = 74.092'&&m.group.arrowsTo.join()==='O,H')}
  if(sim==='naclUnit'){
    ok('Shannon radii Na⁺ 102 pm, Cl⁻ 181 pm; atoms Na 186 pm, Cl 99 pm; the 564 pm cell; 27 ions',m.radii.NaIon===102&&m.radii.ClIon===181&&m.radii.Na===186&&m.radii.Cl===99&&m.cell===564&&m.ions===27);
    if(stage==='crystal')ok('the crystal, no ion lit',m.crystal&&!m.lit.length);
    if(stage==='pair')ok('one cation and one anion lit',m.lit.join()==='Cl⁻,Na⁺',m.lit);
    if(stage==='six')ok('one Na⁺ and its six Cl⁻ neighbors lit',m.neighbors===6&&m.neighborsAreAnions&&m.centerIsCation&&m.lit.filter(x=>x==='Cl⁻').length===6&&m.lit.filter(x=>x==='Na⁺').length===1,m.lit);
    /* brief 01b: every ion on the crystal stages drawn solid and shaded; on pair the others lightened toward the panel and the pair clear
       in front; on six the Na⁺ and its six Cl⁻ spread apart, nothing covering anything, six lines, the Na⁺ ringed */
    if(stage==='crystal'||stage==='pair'||stage==='six'){const c=crystalCheck(m),S=m.spheres||[];
      ok('every drawn ion opaque (alpha 1); at rest no ion at an alpha between 0.01 and 0.99',c.ions===27&&c.drawn===c.opaque&&c.mid===0&&c.drawn+c.hidden===27,{drawn:c.drawn,opaque:c.opaque,mid:c.mid,hidden:c.hidden});
      if(stage==='crystal')ok('the plain crystal: 27 ions in full color, no ring, no line',c.drawn===27&&c.light.every(x=>x===0)&&!c.rings.length&&!(m.lines||[]).length,{light:[...new Set(c.light)],rings:c.rings});
      if(stage==='pair'){
        ok(`27 ions drawn; the 25 not picked out lightened ${Math.round(m.lighten*100)}% toward the panel color (45 to 55%); the picked-out Na⁺ and Cl⁻ in full color, ringed; no other ring`,
          c.drawn===27&&m.lighten>=.45&&m.lighten<=.55&&S.filter(q=>!q.pick).length===25&&S.filter(q=>!q.pick).every(q=>q.light===m.lighten)&&S.filter(q=>q.pick).every(q=>q.light===0&&q.ring)&&c.rings.join()==='Cl⁻,Na⁺',
          {light:[...new Set(c.light)],rings:c.rings});
        ok(`the picked-out Na⁺ and Cl⁻ a front pair: no other sphere covers either of them or its ring (closest ${c.picked.map(q=>q.el+' '+(q.cover==null?'none in front':q.cover+' px')).join(', ')}), and each symbol is clear of every nearer sphere`,
          c.picked.map(q=>q.el).sort().join()==='Cl⁻,Na⁺'&&c.picked.every(q=>q.symbolClear&&(q.cover==null||q.cover>=0)),c.picked);
        ok(`view yaw ${m.view.yaw}, pitch ${m.view.pitch}; no spread on pair`,m.spreadNow===1&&m.view.pitch===.4,m.view)}
      if(stage==='six'){const sc=symbolCheck(S),want={'Na⁺':1,'Cl⁻':6},na=S.find(q=>q.el==='Na⁺');
        ok('7 spheres drawn (Na⁺ 1, Cl⁻ 6); the other 20 ions faded out (alpha 0)',c.drawn===7&&c.hidden===20&&sameCount(S.reduce((a,q)=>(a[q.el]=(a[q.el]||0)+1,a),{}),want),{drawn:c.drawn,hidden:c.hidden});
        ok(`symbols ${symTxt(want)}: each symbol's box clear of every nearer sphere (recomputed), and meta() reports the same`,sameCount(sc.count,want)&&!sc.centreIn.length&&!sc.boxIn.length&&sameCount(m.symbols,want)&&!(m.hiddenSymbols||[]).length,{recomputed:sc.count,boxIn:sc.boxIn,meta:m.symbols});
        ok(`no two spheres overlap (smallest gap ${Math.round(sc.gap*10)/10} px)`,sc.gap>=0&&Math.abs(sc.gap-m.sphereGap)<=.1,{gap:sc.gap,meta:m.sphereGap});
        ok(`six Na⁺–Cl⁻ lines, each visible for 20 px or more (shortest ${Math.min(...(m.lines||[]))} px); the Na⁺ ringed, no Cl⁻ ringed, the ring clear of every Cl⁻ (gap ${c.ringGap} px)`,
          (m.lines||[]).length===6&&Math.min(...m.lines)>=20&&c.rings.join()==='Na⁺'&&c.ringGap>=0,{lines:m.lines,rings:c.rings,ringGap:c.ringGap});
        ok(`true radii Na⁺ 102 pm, Cl⁻ 181 pm; each Cl⁻ spread to ${m.spread} × 282 pm from the Na⁺ (factor 1.6 to 1.9); view yaw ${m.view.yaw}, pitch ${m.view.pitch}; the label "${m.label}" (5 words or fewer)`,
          !!na&&na.pm===102&&S.filter(q=>q.el==='Cl⁻').every(q=>q.pm===181&&Math.abs(Math.hypot(...q.at.map((v,i)=>v-na.at[i]))-m.spread*282)<=1)&&m.spread>=1.6&&m.spread<=1.9&&m.spreadNow===m.spread&&
          typeof m.view.yaw==='number'&&typeof m.view.pitch==='number'&&!!m.label&&m.label.split(' ').length<=5,{pm:S.map(q=>q.el+' '+q.pm),spread:m.spread,view:m.view,label:m.label})}}
    if(stage==='atoms')ok('the inset: one Na atom and one Cl atom drawn to 186 and 99 pm; no hop yet',m.inset&&m.atoms.join()==='Na atom,Cl atom'&&near(m.drawn.Cl/m.drawn.Na,99/186,.001)&&!m.electron.hopped);
    if(stage==='hop')ok('the electron goes from the Na atom to the Cl atom (never from an ion); now Na⁺ (102 pm) and Cl⁻ (181 pm); the caption',m.electron.from==='Na atom'&&m.electron.to==='Cl atom'&&!m.electron.fromIon&&m.electron.hopped&&
      m.donor==='Na atom'&&m.acceptor==='Cl atom'&&m.atoms.join()==='Na⁺,Cl⁻'&&near(m.drawn.NaIon/m.drawn.Na,102/186,.001)&&near(m.drawn.ClIon/m.drawn.Na,181/186,.001)&&m.caption==='The electron moves. The total mass stays.');
    if(stage==='mass')ok('22.990 + 35.45 = 58.44 g/mol per formula unit',m.sum&&m.sum.Na==='22.990'&&m.sum.Cl==='35.45'&&m.sum.total==='58.44'&&m.sum.computed==='58.44'&&show('NaCl')==='58.44'&&m.sum.per==='formula unit')}
  if(sim==='moleBench'){
    ok('five samples: molar masses from the formulas, densities, volumes (molar mass ÷ density), edges 1.92, 2.15, 3.00, 6.00 cm, 18.07 mL of water',m.samples.length===5&&m.samples.every(s=>{const b=BEN[s.k];const vol=parseFloat(b[2])/b[3];
      return b&&s.name===b[0]&&s.particle===b[1]&&s.molarMass===b[2]&&s.density===b[3]&&(s.edge!=null?Math.cbrt(vol).toFixed(2)===b[4]&&s.shown===b[4]:vol.toFixed(2)===b[4])}),m.samples);
    ok('the published volumes 7.09, 9.99, 27.0, 215.7 cm³ and 18.07 mL',[['Cu',7.09],['Al',9.99],['NaCl',27.0],['suc',215.7],['water',18.07]].every(([k,v])=>Math.abs(parseFloat(BEN[k][2])/BEN[k][3]-v)<.051));
    ok('drawn to one scale: sizes proportional to the edges within 2% (the water to 18.07 mL); the copper cube 64 px or more',m.drawn.every(d=>d.edgeCm!=null?near(d.edgeCm,Math.cbrt(parseFloat(BEN[d.k][2])/BEN[d.k][3]),.02):near(d.volume,18.07,.02))&&m.drawn.find(d=>d.k==='Cu').edgePx>=64,m.drawn);
    /* brief 01d: one bench line for all five samples, the names in one row under it; the 10 cm scale bar replaces the 20 cm ruler. Its
       length is checked against the drawing's own scale: the px per cm of the copper cube as drawn (its edge in px over the edge computed
       from molar mass ÷ density) */
    {const B=m.bench||{},D5=m.drawn||[],cu=D5.find(d=>d.k==='Cu'),pxcm=cu?cu.edgePx/Math.cbrt(parseFloat(BEN.Cu[2])/BEN.Cu[3]):NaN,S=m.scaleBar||{};
      ok(`one bench line: all five samples stand on it (y ${B.base}), the five names in one row under it (y ${B.nameY})`,D5.length===5&&D5.every(d=>d.base===B.base&&d.nameY===B.nameY)&&B.nameY>B.base,D5.map(d=>[d.k,d.base,d.nameY]));
      ok(`a 10 cm scale bar with 1 cm marks, "0", "5", "10 cm": ${Math.round(S.lengthPx*10)/10} px, ${Math.round(S.lengthPx/pxcm*1000)/1000} cm at the drawing's scale (within 1%); "drawn at true relative size"`,
        S.cm===10&&S.marks===11&&(S.labels||[]).join('|')==='0|5|10 cm'&&near(S.lengthPx/pxcm,10,.01)&&Math.abs(S.x1-S.x0-S.lengthPx)<1e-9&&m.caption==='drawn at true relative size',S)}
    if(stage==='bench')ok('no counts or masses yet',m.samples.every(s=>!s.count&&!s.mass));
    if(stage==='count')ok('6.022 × 10²³ on each with its particle; no masses (the check stage)',m.samples.every(s=>s.count==='6.022 × 10²³'&&!s.mass)&&m.samples.map(s=>s.particle).join()==='atoms,atoms,formula units,molecules,molecules',m.samples.map(s=>s.count));
    if(stage==='mass')ok('63.546 g, 26.982 g, 58.44 g, 342.30 g, 18.02 g',m.samples.map(s=>s.mass).join()==='63.546 g,26.982 g,58.44 g,342.30 g,18.02 g',m.samples.map(s=>s.mass));
    if(stage==='size')ok('Volume = molar mass ÷ density; Cu 8.96 g/cm³: 1.92 cm; Al 2.70 g/cm³: 2.15 cm',m.size&&m.size.line==='Volume = molar mass ÷ density'&&m.size.chips.join('|')==='Cu 8.96 g/cm³: 1.92 cm|Al 2.70 g/cm³: 2.15 cm',m.size);
    if(stage==='sugar')ok('C₁₂H₂₂O₁₁, 45 atoms per molecule (12 + 22 + 11), 342.30 g, more than five times copper\'s 63.546 g',m.sugar&&m.sugar.atoms===12+22+11&&m.sugar.mass==='342.30 g'&&m.sugar.ratio>5&&near(m.sugar.ratio,342.30/63.546,.002),m.sugar)}
  if(sim==='atomToMole'){
    if(stage==='one')ok('one carbon-12 atom, 12 u',m.atom==='carbon-12'&&m.massU==='12 u');
    if(stage==='u')ok('a disc in 12 equal slices, one lit, labeled "illustration"; 1 u = 1.6605 × 10⁻²⁴ g, one twelfth of a carbon-12 atom',m.u&&m.u.slices===12&&m.u.lit===1&&m.u.label==='illustration'&&m.u.grams==='1.6605 × 10⁻²⁴ g'&&m.u.definition==='one twelfth of a carbon-12 atom',m.u);
    if(stage==='gram')ok('1 g ÷ 1.6605 × 10⁻²⁴ g per u = 6.022 × 10²³ u (within 0.01%)',m.gram&&m.gram.result==='6.022 × 10²³ u'&&near(1/1.6605e-24,6.022e23,1e-4)&&m.gram.check,m.gram);
    if(stage==='avogadro')ok('6.022 × 10²³',m.avogadro==='6.022 × 10²³');
    if(stage==='dozen')ok('12 atoms, 12 × 12 u = 144 u',m.dozen&&m.dozen.atoms===12&&m.dozen.massU===144&&12*12===144,m.dozen);
    if(stage==='mole')ok('6.022 × 10²³ atoms, 12 × 6.022 × 10²³ = 7.226 × 10²⁴ u',m.mole&&m.mole.massU==='7.226 × 10²⁴ u'&&(12*6.022).toFixed(3)==='72.264'&&m.mole.check,m.mole);
    if(stage==='grams')ok('7.226 × 10²⁴ u ÷ 6.022 × 10²³ u per g = 12.00 g',m.grams&&m.grams.result==='12.00 g'&&(7.226e24/6.022e23).toFixed(2)==='12.00'&&m.grams.check,m.grams);
    if(stage==='match')ok('one atom 12 u, one mole 12 g; carbon 12.011 u → 12.011 g/mol; water 18.02 u → 18.02 g/mol',m.match&&m.match.atom==='12 u'&&m.match.mole==='12 g'&&m.match.carbon.join()==='12.011 u,12.011 g/mol'&&m.match.water.join()==='18.02 u,18.02 g/mol'&&show('H2O')==='18.02',m.match)}
  if(sim==='massMap'){const k=stage.split('/')[0];
    if(stage==='map')ok('grams, moles, particles (faded, "Lesson 5.1"); the bridge "molar mass (g/mol)"',m.stations.join()==='grams,moles,particles'&&m.faded==='particles'&&m.particlesLabel==='Lesson 5.1'&&m.bridge==='molar mass (g/mol)');
    else if(stage==='H2O/factors')ok('both forms of water\'s factor, each "= 1"',m.forms&&m.forms.join('|')==='1 mol / 18.02 g = 1|18.02 g / 1 mol = 1',m.forms);
    else if(stage==='one')ok('1.00 mol of copper: weigh 63.546 g; 1.00 mol of sucrose: weigh 342.30 g',m.chips&&m.chips.join('|')==='1.00 mol of copper: weigh 63.546 g|1.00 mol of sucrose: weigh 342.30 g'&&show('C12H22O11')==='342.30',m.chips);
    else if(MP[k]){const [gv,f,r,sub,calc]=MP[k],gu=gv.split(' ')[1];
      ok(`given ${gv} of ${sub}, molar mass ${show(f)} g/mol from the formula, the factor with ${gu} on the bottom`,m.given===gv&&m.substance===sub&&m.molarMass===show(f)+' g/mol'&&m.bottom===gu);
      if(/\/given$/.test(stage))ok('no setup and no result yet',m.result===null&&!m.setup);
      if(/\/(cancel|result)$/.test(stage))ok(`${gu} struck, the other unit circled`,m.canceled===gu&&m.remains===r.split(' ')[1]);
      if(/\/result$/.test(stage))ok(`${r} of ${sub}: the printed division reproduces it from the printed molar mass, and the result names its substance`,m.result===r+' of '+sub&&(+calc.toPrecision(sf(r.split(' ')[0]))).toString()===String(+r.split(' ')[0])&&m.reproduces&&!!m.check);
      if(stage==='O2m/result')ok('3.00 mol × 32.00 g/mol = 96.0 g; × 15.999 = 48.0 g flagged (O atoms, half as much)',m.check==='3.00 mol × 32.00 g/mol = 96.0 g'&&m.wrong&&m.wrong.flagged&&m.wrong.value==='48.0 g'&&m.wrong.computed==='48.0'&&(3.00*15.999).toFixed(1)==='48.0',m.wrong)}}
  return out}
module.exports={AM,AMS,COMP,M,show,SHEET,WRONG,SYMBOLS,symbolCheck,paintedSymbols,crystalCheck,sameCount,symTxt,facts,near,INSIDE,insideCheck};
