// Lesson 9.2 facts (brief 01 B2 and C4): an independent recomputation from the lesson page, never from sims.html. It reads the page
// (unit9/lesson-9-2.html): window.LIVE (items, objectives, glossary, vocabulary, agree statements, worked examples, missions, next), the
// model's data ANIONS (each anion's ion, charge, name, kind, root and acid name) and HYDROXIDES (each base's formula and name), and the
// reading's own lines. From them, by its own code: every acid name and formula the deck draws (the page's rule: hydro- + root + -ic for
// an -ide ion, root + -ic for -ate, root + -ous for -ite; one H⁺ per negative charge, the H first, the anion whole; acetic acid CH₃COOH),
// every base formula and name (one OH⁻ per positive charge, parentheses for more than one; a Roman numeral where the metal forms more
// than one ion), the charge sums, the O counts, each stage's expected facts (plan section 4: the 44 stages), the captions, the contrast
// function, the panel-margin probe and the forbidden words. Used by scratch-check.js (the bench) and chem.js (the deck).
const fs=require('fs'),path=require('path');
const PAGE=fs.readFileSync(path.join(__dirname,'../../../../../unit9/lesson-9-2.html'),'utf8');
const LIVE=JSON.parse((/window\.LIVE=(\{.*?\});\s*$/m.exec(PAGE)||[])[1]||'null');
if(!LIVE)throw new Error('facts 9.2: window.LIVE not found in the lesson page');
const NB='\u00a0';
const strip=s=>String(s).replace(/<sub>(.*?)<\/sub>/g,(m,d)=>d.replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c])).replace(/<sup>(.*?)<\/sup>/g,(m,d)=>d.replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('+','⁺').replace(/[−-]/,'⁻'))
  .replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
const norm=s=>String(s).replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();

/* ---------- the page's model data ---------- */
const ANIONS={};for(const m of PAGE.matchAll(/^\s+(\w+):\{ion:'([^']+)',z:(-?\d),name:'([^']+)',kind:'(\w+)',root:'([^']+)',acid:'([^']+)'([^}]*)\}/gm))
  ANIONS[m[1]]={ion:m[2],z:+m[3],name:m[4],kind:m[5],root:m[6],acid:m[7],honors:/honors:true/.test(m[8]),fresh:/fresh:true/.test(m[8])};
['F','Cl','Br','I','S','NO3','NO2','CO3','SO4','SO3','PO4','CH3COO'].forEach(k=>{if(!ANIONS[k])throw new Error('facts 9.2: ANIONS.'+k+' not found on the page')});
const HB=(/const HYDROXIDES=\[([\s\S]*?)\];/.exec(PAGE)||[])[1]||'';
const HYDROXIDES=[...HB.matchAll(/\{f:'([^']+)',name:'([^']+)'(,molecular:true)?\}/g)].map(m=>({f:m[1],name:m[2],molecular:!!m[3]}));
if(HYDROXIDES.length!==9)throw new Error('facts 9.2: HYDROXIDES has '+HYDROXIDES.length+' entries');

/* ---------- formulas (own parser) ---------- */
const SUBD='₀₁₂₃₄₅₆₇₈₉',SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';
const ascii=f=>String(f).replace(/[₀-₉]/g,c=>SUBD.indexOf(c)).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/,(m,d,s)=>'^'+[...d].map(c=>SUPD.indexOf(c)).join('')+(s==='⁺'?'+':'-')).replace(/\^([+-])$/,'$1');
function parseF(f0){let f=ascii(f0).trim(),q=0;const h=/\^(\d*)([+-])$/.exec(f);if(h){q=(h[1]?+h[1]:1)*(h[2]==='+'?1:-1);f=f.slice(0,-h[0].length)}else{const t=/([+-])$/.exec(f);if(t){q=t[1]==='+'?1:-1;f=f.slice(0,-1)}}
  f=f.replace(/\((?:s|l|g|aq)\)$/,'');const el={};const group=(s,m)=>{const re=/([A-Z][a-z]?|\(([^()]*)\))(\d*)/g;let x;while((x=re.exec(s))){const n=(x[3]?+x[3]:1)*m;if(x[2]!==undefined)group(x[2],n);else el[x[1]]=(el[x[1]]||0)+n}};
  group(f,1);return {el,q,H:el.H||0,O:el.O||0}}
const uni=f0=>{const f=ascii(f0);const st=/\((?:s|l|g|aq)\)$/.exec(f),g=st?f.slice(0,-st[0].length):f;const h=/\^(\d*)([+-])$/.exec(g)||/()([+-])$/.exec(g);let core=h?g.slice(0,-h[0].length):g;
  return core.replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+[...d].map(c=>SUBD[c]).join(''))+(h?[...(h[1]||'')].map(c=>SUPD[c]).join('')+(h[2]==='+'?'⁺':'⁻'):'')+(st?st[0]:'')};
const core=ion=>uni(ion).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$/,'');

/* ---------- the page's rules, written again here ---------- */
const acidName=k=>{const a=ANIONS[k];return (a.kind==='ide'?'hydro'+a.root+'ic':a.root+(a.kind==='ate'?'ic':'ous'))+' acid'};
const acidFormula=k=>{if(k==='CH3COO')return 'CH₃COOH';const a=ANIONS[k],n=-a.z;return 'H'+(n>1?SUBD[n]:'')+core(a.ion)};
Object.keys(ANIONS).forEach(k=>{if(acidName(k)!==ANIONS[k].acid)throw new Error('facts 9.2: the rule gives '+acidName(k)+' for '+k+', the page '+ANIONS[k].acid)});
const BASE=Object.fromEntries(HYDROXIDES.map(h=>[uni(h.f),h.name]));
/* the metals of the bases the deck names: charge from the page's formula (the OH⁻ count), the name before "hydroxide", and Ba, Co from the items */
const ROMAN=['','I','II','III'];
const baseFormula=(sym,q)=>q===1?sym+'OH':sym+'(OH)'+SUBD[q];
const baseName=(name,q,multi)=>name+(multi?'('+ROMAN[q]+')':'')+' hydroxide';
const ITEMS=LIVE.items;
const itemRight=id=>strip(ITEMS[id].opts.find(o=>o[1]===1)[0]);
/* the bases the deck draws, each checked against the page: HYDROXIDES, or an item's right answer (u92-r8 barium, u92-r9 cobalt) */
const BASES={Ca:{f:baseFormula('Ca',2),name:baseName('calcium',2,false)},Fe2:{f:baseFormula('Fe',2),name:baseName('iron',2,true)},Fe3:{f:baseFormula('Fe',3),name:baseName('iron',3,true)},
  Cu2:{f:baseFormula('Cu',2),name:baseName('copper',2,true)},K:{f:baseFormula('K',1),name:baseName('potassium',1,false)},Mg:{f:baseFormula('Mg',2),name:baseName('magnesium',2,false)},
  Al:{f:baseFormula('Al',3),name:baseName('aluminum',3,false)},Ba:{f:baseFormula('Ba',2),name:baseName('barium',2,false)},Co3:{f:baseFormula('Co',3),name:baseName('cobalt',3,true)}};
['Ca','Fe2','Fe3','Cu2','K','Mg','Al'].forEach(k=>{if(BASE[BASES[k].f]!==BASES[k].name)throw new Error('facts 9.2: the base rule disagrees with HYDROXIDES for '+k)});
if(itemRight('u92-r8')!==BASES.Ba.f)throw new Error('facts 9.2: u92-r8');if(itemRight('u92-r9')!==BASES.Co3.name)throw new Error('facts 9.2: u92-r9');
/* the charge sums of the page (we4, we5, we7, we8, §9.2.3) */
const sumAcid=k=>{const n=-ANIONS[k].z;return n+'(+1) + (−'+n+') = 0'};
const sumZ=q=>'z + '+q+'(−1) = 0';
['3(+1) + (−3) = 0','2(+1) + (−2) = 0','z + 3(−1) = 0'].forEach(s=>{if(!strip(JSON.stringify(LIVE.we)).includes(s)&&!PAGE.includes(s))throw new Error('facts 9.2: the page prints no "'+s+'"')});

/* ---------- plan section 4: stages, captions ---------- */
const CAP={part:'A model of single particles. Atom colors show the element, not acid or base.',shelf:'A drawing of a stockroom shelf. Only the teacher handles acid bottles.',
  hcl:'A drawing. The teacher prepares every acid solution.',nh3:'A drawing of a bottle. Bases harm eyes and skin too.',tile:'A charge model: each + stud is one positive charge.'};
const ORDER={swap:['make/word','make/swap','ride/word','ride/swap','back/word','back/swap','chloride/word','chloride/cut','chloride/swap','nitrate/word','nitrate/cut','nitrate/swap','roots/words','roots/swap'],
  shelf:['bottles','names','diff'],jar:['hcl/gas','hcl/water','hcl/names','nh3/bottle','nh3/inside','nh3/label'],oxy:['ions/no3','ions/no2','ions/so','acetic/start','acetic/ring','acetic/pass'],
  tiles:['so4/ions','so4/snap','so4/formula','po4/ions','po4/snap','po4/formula','ca/ions','ca/snap','ca/formula','ca/paren','fe/fe2','fe/ask','fe/fe3','cu/ask','cu/name']};
/* the moves (ms): word and charge tiles 700 to 900 (swap 800; snap and ask 900); the drawings' fades 700 to 900; acetic/pass 2.0 s */
const MS={swap:800,shelf:{names:700,diff:700},jar:{water:900,names:700,inside:900,label:900},oxy:{no2:900,so:900,ring:700,pass:2000},tiles:{snap:900,formula:700,paren:700,ask:900,fe3:700,name:700}};
const msOf=(sim,st)=>{const k=st.split('/').pop();if(sim==='swap')return /\/(word|words)$/.test(st)?0:800;return (MS[sim]||{})[k]||0};
const MOVERS=[];Object.entries(ORDER).forEach(([sim,L])=>L.forEach((st,i)=>{if(!i)return;const prev=L[i-1];const same=sim==='shelf'||st.split('/')[0]===prev.split('/')[0];if(same&&msOf(sim,st))MOVERS.push([sim,prev,st,msOf(sim,st)])}));

/* ---------- small helpers ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const lumH=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lumH(a),y=lumH(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const PANEL92=`window.__panel92=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* never on screen (plan section 7): pH, strong, weak, per-, hypo-, perchlor, %, dihydroxidodioxidosulfur, an ellipsis */
const FORBID=[/…/,/\.\.\./,/\bpH\b/,/\bstrong\b/i,/\bweak\b/i,/\bper-/i,/\bhypo/i,/perchlor/i,/%/,/dihydroxidodioxidosulfur/i];
const forbidden=t=>FORBID.filter(re=>re.test(t)).map(String);

/* ---------- the stage facts (44): [animation, stage, meta => [name, pass, info]] ---------- */
const STAGES=[];const add=(sim,st,fn)=>STAGES.push([sim,st,fn]);
/* swap: the rows of tiles at each key, the joined word, the line above or the labels; the roots and endings are the page's */
const HOOK={'make/word':[['mak','keep'],['e','keep']],'make/swap':[['mak','keep'],['ing','add']],'ride/word':[['rid','keep'],['e','keep']],'ride/swap':[['rid','keep'],['ing','add']],
  'back/word':[['smil','keep'],['ing','keep']],'back/swap':[['smil','keep'],['e','add']]};
const HOOKW={'make/word':'make','make/swap':'making','ride/word':'ride','ride/swap':'riding','back/word':'smiling','back/swap':'smile'};
const ionLine=k=>ANIONS[k].name+', '+uni(ANIONS[k].ion);
const SWAPX={
  'chloride/word':{rows:[[['chlor','keep'],['ide','keep']]],top:ionLine('Cl')},'chloride/cut':{rows:[[['chlor','keep'],['ide','gone']]],top:ionLine('Cl')},
  'chloride/swap':{rows:[[['hydro','add'],['chlor','keep'],['ic','add'],['acid','acid']]],top:acidName('Cl')+', '+acidFormula('Cl')+'(aq)',word:[ANIONS.Cl.acid]},
  'nitrate/word':{rows:[[['nitr','keep'],['ate','keep']]],top:ionLine('NO3')},'nitrate/cut':{rows:[[['nitr','keep'],['ate','gone']]],top:ionLine('NO3')},
  'nitrate/swap':{rows:[[['nitr','keep'],['ic','add'],['acid','acid']]],top:acidName('NO3')+', '+acidFormula('NO3'),word:[ANIONS.NO3.acid]},
  'roots/words':{rows:[[['sulf','keep'],['ate','keep']],[['sulf','keep'],['ite','keep']],[['phosph','keep'],['ate','keep']]],labels:['SO4','SO3','PO4'].map(ionLine)},
  'roots/swap':{rows:[[['sulf','keep'],['ur','add'],['ic','add'],['acid','acid']],[['sulf','keep'],['ur','add'],['ous','add'],['acid','acid']],[['phosph','keep'],['or','add'],['ic','add'],['acid','acid']]],
    labels:['SO4','SO3','PO4'].map(k=>acidName(k)+', '+acidFormula(k)),word:['SO4','SO3','PO4'].map(k=>ANIONS[k].acid),note:'not “sulfic” or “sulfous”'}};
/* the page's own roots and endings behind the tiles: chlor + ide (chloride), nitr + ate, sulf + ate / ite with sulfur's -ur- kept, phosph + ate with phosphor- */
const rootsOK=ANIONS.Cl.root==='chlor'&&ANIONS.Cl.name==='chlor'+'ide'&&ANIONS.NO3.root==='nitr'&&ANIONS.NO3.name==='nitr'+'ate'&&ANIONS.SO4.root==='sulf'+'ur'&&ANIONS.SO4.name==='sulf'+'ate'&&
  ANIONS.SO3.name==='sulf'+'ite'&&ANIONS.PO4.root==='phosph'+'or'&&ANIONS.PO4.name==='phosph'+'ate';
if(!rootsOK)throw new Error('facts 9.2: the tiles\' pieces disagree with the page\'s roots and names');
for(const st of ORDER.swap)add('swap',st,m=>{const bad=[],got=(m.rows||[]).map(r=>r.tiles.map(t=>[t.t,t.style]));
  if(HOOK[st]){if(!eq(got,[HOOK[st]]))bad.push('tiles '+JSON.stringify(got));if(m.top!==HOOKW[st])bad.push('word '+m.top);if(/swap$/.test(st)&&m.rows[0].word!==HOOKW[st])bad.push('joined '+m.rows[0].word)}
  else{const E=SWAPX[st];if(!eq(got,E.rows))bad.push('tiles '+JSON.stringify(got));if(E.top&&m.top!==E.top)bad.push('top "'+m.top+'"');if(E.labels&&!eq(m.labels,E.labels))bad.push('labels '+JSON.stringify(m.labels));
    if(E.word&&!eq(m.rows.map(r=>r.word),E.word))bad.push('joined '+JSON.stringify(m.rows.map(r=>r.word)));if((m.note||null)!==(E.note||null))bad.push('note '+m.note)}
  if(m.caption!==null)bad.push('a caption');if(m.ms!==msOf('swap',st))bad.push('ms '+m.ms);if(m.px<56)bad.push('tile words '+m.px+' px');
  return [`swap ${st}: ${got.map(r=>r.map(t=>t[0]+(t[1]!=='keep'?'('+t[1]+')':'')).join(' + ')).join(' / ')}${m.rows&&/swap$/.test(st)?' = '+m.rows.map(r=>r.word).join(', '):''}; ${m.top||(m.labels||[]).join(', ')}`,!bad.length,{bad}]});
/* shelf: the page's opening scene */
const SH=[['NO3',3],['NO2',2]];
for(const st of ORDER.shelf)add('shelf',st,m=>{const k=ORDER.shelf.indexOf(st),bad=[];
  if(!eq(m.formulas,SH.map(([a])=>acidFormula(a))))bad.push('formulas');if(!eq(m.oCount,SH.map(x=>x[1]))||m.oCount[0]-m.oCount[1]!==1)bad.push('O counts');
  if(!eq(m.names,k>=1?SH.map(([a])=>ANIONS[a].acid):null))bad.push('names '+JSON.stringify(m.names));if(m.bracket!==(k===2)||(m.bracketText||null)!==(k===2?'one O fewer':null))bad.push('bracket');
  if(!eq(m.outlined,k===2?['ic','ous']:[]))bad.push('outlined');if(m.caption!==CAP.shelf)bad.push('caption');if(m.ms!==msOf('shelf',st))bad.push('ms');
  const ph=m.cur&&m.cur.phys;if(ph&&!(ph.onBoard&&ph.capsOnTop&&ph.labelsOnBody))bad.push('physical sense '+JSON.stringify(ph));
  return [`shelf ${st}: ${m.formulas.join(', ')} (O ${m.oCount.join(', ')})${m.names?'; '+m.names.join(', '):''}${m.bracket?'; bracket "one O fewer"; -ic and -ous outlined':''}; bottles on the board, caps on top, labels on the body`,!bad.length,{bad}]});
/* jar: the gas, the solution, the old label */
const R11=itemRight('u92-r11');
for(const st of ORDER.jar)add('jar',st,m=>{const k=ORDER.jar.indexOf(st)%3,bad=[],ph=(m.cur&&m.cur.phys)||null;
  if(st.startsWith('hcl')){if(!eq(m.tags,['HCl(g)'].concat(k?['HCl(aq)']:[])))bad.push('tags');if(!eq(m.names,['hydrogen chloride'].concat(k>=2?[ANIONS.Cl.acid]:[])))bad.push('names');
    if(!PAGE.includes('HCl(g) is hydrogen chloride'))bad.push('the page');if(!(m.closeUps.gas.length>=2&&m.closeUps.gas.every(x=>x==='HCl')))bad.push('gas close-up '+m.closeUps.gas);
    if(k){if(!(m.h3o>=1&&m.h3o===m.cl))bad.push('H₃O⁺ and Cl⁻ in equal numbers ('+m.h3o+', '+m.cl+')');if(!eq(m.badges,['+','−']))bad.push('badges '+m.badges)}
    if(m.caption!==CAP.hcl)bad.push('caption');if(ph&&!(ph.cylinderOnBench&&ph.valveOnTop&&ph.beakerOnBench&&ph.liquidBelowRim&&ph.pointerInGas&&ph.pointerInLiquid&&ph.noJoin&&ph.ringClearOfLabel&&ph.closeUpsApart))bad.push('physical sense '+JSON.stringify(ph))}
  else{if(m.oldLabel!=='“ammonium hydroxide”'||!PAGE.includes('ammonium hydroxide'))bad.push('old label');if(m.crossed!==(k===2))bad.push('crossed');
    if((m.newLabel||null)!==(k===2?strip(R11):null))bad.push('new label '+m.newLabel+' vs '+R11);if((m.tag||null)!==(k===2?'base':null))bad.push('tag');
    if(k){if(!(m.nh3>=2&&m.closeUps.ammonia.every(x=>x==='NH₃')))bad.push('NH₃ only');if(m.ions!==0||m.oxygen!==0)bad.push('an ion or an O atom in the ammonia close-up')}
    if(m.caption!==CAP.nh3)bad.push('caption');if(ph&&!(ph.bottleOnBench&&ph.capOnTop&&ph.labelsOnBody&&ph.pointerInLiquid&&ph.ringClearOfLabel&&ph.noOxygen&&ph.noIon))bad.push('physical sense '+JSON.stringify(ph))}
  if(m.ms!==msOf('jar',st))bad.push('ms');if(!m.fits)bad.push('layout');
  return [`jar ${st}: ${st.startsWith('hcl')?'tags '+m.tags.join(', ')+'; close-ups '+m.closeUps.gas.join(' ')+(m.closeUps.water?' | '+m.closeUps.water.join(' ')+' (badges '+m.badges.join(' ')+')':'')+'; '+m.names.join(', ')
    :'old label '+m.oldLabel+(m.crossed?' crossed':'')+(m.newLabel?', new label "'+m.newLabel+'", tag base':'')+(m.closeUps.ammonia?'; close-up '+m.closeUps.ammonia.join(' ')+', no ion, no O':'')}`,!bad.length,{bad}]});
/* oxy: the 3D ions and acetic acid */
const OXI={'ions/no3':[['NO3',3,'trigonal planar']],'ions/no2':[['NO3',3,'trigonal planar'],['NO2',2,'bent']],'ions/so':[['SO4',4,'tetrahedral'],['SO3',3,'trigonal pyramid']]};
const AC={start:[['CH₃COOH',4,0],['H₂O',2,0]],ring:[['CH₃COOH',4,0],['H₂O',2,0]],pass:[['C₂H₃O₂⁻',3,-1],['H₃O⁺',3,1]]};
for(const st of ORDER.oxy)add('oxy',st,m=>{const bad=[];
  if(st.startsWith('ions')){const E=OXI[st],acid=st!=='ions/so';
    const got=m.ions.map(x=>[x.name,x.formula,x.charge,x.O,x.shape]),want=E.map(([k,o,sh])=>[ANIONS[k].name,uni(ANIONS[k].ion),ANIONS[k].z,o,sh]);if(!eq(got,want))bad.push('ions '+JSON.stringify(got));
    const lines=[].concat(...E.map(([k])=>[ionLine(k)].concat(acid?['→ '+acidName(k)+', '+acidFormula(k)]:[])));if(!eq(m.lines,lines))bad.push('lines '+JSON.stringify(m.lines));
    if(!eq(m.acids,acid?E.map(([k])=>ANIONS[k].acid):[]))bad.push('acid names');if(st==='ions/so'&&m.lines.some(l=>/acid/.test(l)))bad.push('an acid name before slide 10\'s check');
    if(E.length===2&&E[0][1]-E[1][1]!==1)bad.push('one O fewer');if(m.oneFewer!==(E.length===2))bad.push('"one O fewer"');if(m.slot!==(st==='ions/no3'))bad.push('slot');
    if(!eq(m.badges,E.map(([k])=>{const z=ANIONS[k].z;return z===-1?'−':(-z)+'−'})))bad.push('badges');if(E.some(([k])=>ANIONS[k].fresh)!==(st!=='ions/no3'))bad.push('new ions');
    const sy=m.cur&&m.cur.sym;if(sy&&!(sy.min>=0))bad.push('a symbol under a nearer sphere '+JSON.stringify(sy))}
  else{const k=st.split('/')[1],E=AC[k];if(!eq(m.species.map(x=>[x.formula,x.H,x.charge]),E))bad.push('species '+JSON.stringify(m.species));
    if(!(m.acidicH.on==='O'&&m.hOnO==='O'))bad.push('the acidic H is not on the O');if(m.acidicH.ring!==(k!=='start'))bad.push('ring');if((m.acidicH.chip||null)!==(k==='ring'?'acidic H':null)||(m.acidicH.carbonChip||null)!==(k==='ring'?'stay on carbon':null))bad.push('chips');
    if(!eq(m.tags,k==='pass'?['acetate ion, C₂H₃O₂⁻','hydronium ion']:['acetic acid','water']))bad.push('tags');if(!eq(m.badges,k==='pass'?['+','−']:[]))bad.push('badges');if(!m.balance)bad.push('balance');
    if(uni(ANIONS.CH3COO.ion)!=='C₂H₃O₂⁻'||acidFormula('CH3COO')!=='CH₃COOH')bad.push('the page\'s acetate');
    if(k==='pass'){const v=m.move||{};if(v.ms!==2000||!(v.vPeak<=400)||!(v.hGap>=8)||!(v.least>=0))bad.push('move '+JSON.stringify(v))}
    if(!(m.boxFit&&m.boxFit.min>=8))bad.push('box margin '+JSON.stringify(m.boxFit));const sy=m.cur&&m.cur.sym;if(sy&&!(sy.min>=0))bad.push('a symbol under a nearer sphere '+JSON.stringify(sy))}
  if(m.caption!==CAP.part)bad.push('caption');if(m.ms!==msOf('oxy',st))bad.push('ms '+m.ms);
  return [`oxy ${st}: ${st.startsWith('ions')?m.ions.map(x=>x.name+' '+x.formula+' ('+x.O+' O, '+x.shape+')').join(' | ')+(m.acids.length?'; '+m.acids.join(', '):'; no acid name'):m.species.map(x=>x.formula+' ('+x.H+' H, '+x.charge+')').join(' + ')+'; acidic H on the O'+(m.acidicH.ring?', ringed':'')+(m.move?'; 2.0 s, peak '+m.move.vPeak+' px/s, H clear by '+m.move.hGap+' px, lift '+m.move.lift:'')}`,!bad.length,{bad}]});
/* tiles: the charge tiles */
const TX={so4:{an:['SO4',1],cat:['H⁺',1,2],f:acidFormula('SO4'),sum:sumAcid('SO4'),tag:'acid',name:null},po4:{an:['PO4',1],cat:['H⁺',1,3],f:acidFormula('PO4'),sum:sumAcid('PO4'),tag:'acid',name:null},
  ca:{an:['OH',2],cat:['Ca²⁺',2,1],f:BASES.Ca.f,sum:null,tag:'base',name:BASES.Ca.name}};
for(const st of ORDER.tiles)add('tiles',st,m=>{const [sc,key]=st.split('/'),bad=[];
  if(TX[sc]){const E=TX[sc],k=ORDER.tiles.filter(x=>x.startsWith(sc+'/')).indexOf(st),anF=E.an[0]==='OH'?'OH⁻':uni(ANIONS[E.an[0]].ion),anQ=E.an[0]==='OH'?-1:ANIONS[E.an[0]].z;
    if(m.anion.formula!==anF||m.anion.charge!==anQ||m.anion.tiles!==E.an[1]||m.anion.socketsEach!==-anQ)bad.push('anion '+JSON.stringify(m.anion));
    if(m.cation.formula!==E.cat[0]||m.cation.charge!==E.cat[1]||m.cation.tiles!==E.cat[2]||m.cation.studsEach!==E.cat[1])bad.push('cation '+JSON.stringify(m.cation));
    if(m.snapped!==(k>=1)||(k>=1&&!m.rowsMatch)||m.studs!==E.cat[1]*E.cat[2]||m.sockets!==-anQ*E.an[1])bad.push('the rows');
    if((m.formula||null)!==(k>=2?E.f:null)||(m.sum||null)!==(k>=2?E.sum:null)||(m.tag||null)!==(k>=2?E.tag:null)||(m.name||null)!==(k>=2?E.name:null))bad.push('formula column '+JSON.stringify([m.formula,m.sum,m.tag,m.name]));
    if(m.paren!==(key==='paren'))bad.push('paren');if(key==='paren'&&!(m.cur&&m.cur.paren&&m.cur.paren.encloses&&m.cur.paren.n===2))bad.push('the parentheses do not enclose the OH row');
    if(m.anion.color!==(E.an[0]==='OH'?'an':'metal')||m.cation.color!==(E.cat[0]==='H⁺'?'e':'metal'))bad.push('colors')}
  else{const fe=sc==='fe',q=key==='fe2'?2:fe?3:2,M=fe?(q===2?BASES.Fe2:BASES.Fe3):BASES.Cu2,sym=fe?'Fe':'Cu',ask=key==='ask';
    if(m.anion.formula!=='OH⁻'||m.anion.tiles!==q||m.anion.socketsEach!==1)bad.push('OH⁻ tiles');
    if(m.cation.formula!==(ask?sym+'?':sym+SUPD[q]+'⁺')||m.cation.charge!==(ask?null:q)||m.cation.studsEach!==(ask?0:q))bad.push('metal tile '+JSON.stringify(m.cation));
    if(m.formula!==uni(M.f))bad.push('formula '+m.formula);if((m.name||null)!==(ask?null:M.name))bad.push('name '+m.name);
    if(!eq(m.nameTiles,[fe?'iron':'copper',ask?'?':'('+ROMAN[q]+')','hydroxide']))bad.push('name tiles');if((m.sum||null)!==(key==='fe3'?sumZ(3):null))bad.push('sum');
    if((m.tag||null)!==(ask?null:'base'))bad.push('tag');if(ask&&m.name)bad.push('a name before the answer')}
  if(m.caption!==CAP.tile)bad.push('caption');if(m.ms!==msOf('tiles',st))bad.push('ms '+m.ms);
  return [`tiles ${st}: ${m.anion.tiles} × ${m.anion.formula} (${m.anion.socketsEach} socket${m.anion.socketsEach>1?'s':''} each), ${m.cation.tiles} × ${m.cation.formula} (${m.cation.studsEach} stud${m.cation.studsEach===1?'':'s'})${m.snapped?', snapped: '+m.studs+' studs, '+m.sockets+' sockets':''}${m.formula?'; '+m.formula:''}${m.sum?', '+m.sum:''}${m.name?', '+m.name:''}${m.tag?', '+m.tag:''}`,!bad.length,{bad}]});
if(STAGES.length!==44)throw new Error('facts 9.2: '+STAGES.length+' stages');

module.exports={PAGE,LIVE,NB,strip,norm,ascii,parseF,uni,ANIONS,HYDROXIDES,acidName,acidFormula,BASES,baseFormula,baseName,sumAcid,sumZ,itemRight,CAP,ORDER,MS,msOf,MOVERS,eq,contrast,PANEL92,FORBID,forbidden,STAGES};
