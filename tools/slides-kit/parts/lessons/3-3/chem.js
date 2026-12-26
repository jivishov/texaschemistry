// Chemistry audit of Lesson 3.3 as placed in the deck (brief 02, P3 item 10; plan section 10 item 3), in 3.2's pattern. facts.js reads every
// fact from the readings themselves (unit3/reading-3-3.html: DATA, OBS, ION, HAL, SALT, MIX, LESSON.ag and weMsg, ITEMS, GLOSS, pos(); and
// levels() from unit3/reading-3-2.html, a second opinion) and recomputes the differences, sums, ratios, ranges, ramp weights, run maxima and
// minima, the halogen counts and order. On every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the
// 12 px panel margin, zoom sub-units, the layout inside its room, and every meta() and geometry fact of facts.js STAGES (the rows
// scratch-check.js asserts on the bench) at the deck's own stage. Plan section 10 item 3: the data (every electronegativity, ionization
// energy and radius printed on the deck, DOM and canvas, the reading's with its digits; the observation words OBS's; the shell counts
// levels()'), the arithmetic (every computed value, and the workings printed as computed), the model (facts.js STAGES), the ramps (every
// symbol 4.5 : 1 on its fill, this theme), "Forbidden" (no ellipsis; no reactivity number or score; no answer before its answer frame; no
// outcome on or before a prediction frame, back to slide 1; every electron with its "−"; no hatch; no "want", "wants" or "darker"; no value
// the data set lacks), the captions (facts.js STAGES); the answer letters; the checks against the bank (the right option's meaning kept, the
// cut options' content words the plan's); slide 5's cognates and meanings; 8.6's stack guard; the notes the plan names; no console errors.
// Run with the environment suite.py sets: DECK=<deck> OUT=<folder> node parts/lessons/3-3/chem.js <light|dark>
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout');
const F=require('./facts');const {eq,SYM,Z,RAD,IE,ENS,DATA,OBS,ION,GLOSS,LESSON,ITEM,ARITH,CAP,HORDER,HCOUNT,RANGE,shells,dEN,contrast}=F;
const fs=require('fs'),path=require('path');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const toHex=s=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s);return m?'#'+[m[1],m[2],m[3]].map(v=>(+v).toString(16).padStart(2,'0')).join(''):s};
const theme=process.argv[2]||'light';
/* the checks as built: [slide, bank item, question, options, right letter, answer line]; the ion signs read as text ("Mg+", "Mg2+") */
const CHECKS=[
 ['s06','u33-r1','What does electronegativity describe?',['The energy to remove an electron from a lone gas atom','How fast an element reacts with water','How strongly an atom in a bond pulls on shared electrons'],'C','C. A bonded atom\'s pull.'],
 ['s07','u33-s-en','Down group 17, from fluorine to iodine, what do the values do?',['They decrease.','They increase.','They stay the same.'],'A','A. They decrease: 3.98, 3.16, 2.96, 2.66.'],
 ['s08','u33-r3','Where are the highest values on the table?',['At the lower left, near cesium','At the upper right, near fluorine','In group 18, the noble gases'],'B','B. At the upper right: fluorine is 3.98.'],
 ['s09','u33-r5','Iodine (2.66) has 53 protons. Chlorine (3.16) has 17. A student says iodine should pull harder. Which reply is best?',['Wrong: iodine\'s level 5 is far out and well shielded.','Right: more protons always pull harder.','Cannot tell: different periods.'],'A','A. Iodine\'s outer level is far out and well shielded.'],
 ['s10','u33-r6','Which observation shows that potassium is more reactive than sodium?',['Potassium floats on water.','Potassium is a soft metal.','It reacts faster, and its hydrogen burns with a lilac flame.'],'C','C. It reacts faster, with a lilac flame.'],
 ['s11','u33-r7','Why does reactivity with water increase down group 1?',['Heavier atoms hit the water harder.','The outer electron is farther out, more shielded and lost more easily.','More protons attract the water more strongly.'],'B','B. The outer electron is lost more easily.'],
 ['s14','u33-r9','What does magnesium\'s second ionization energy, 1451 kJ/mol, measure?',['The energy to remove an electron from each Mg+ ion','The energy to remove both electrons from each atom','The energy released when magnesium reacts with water'],'A','A. An electron from each Mg+ ion.'],
 ['s15','u33-r11','Why does magnesium react with cold water more slowly than sodium?',['Magnesium has fewer valence electrons than sodium.','Forming Mg2+ takes 2189 kJ/mol. Forming Na+ takes 496 kJ/mol.','Magnesium is a nonmetal.'],'B','B. Two electrons cost 2189 kJ/mol. One costs 496 kJ/mol.'],
 ['s16','u33-r13','Bromine water goes into potassium chloride. No color change. What does this show?',['Bromine is more reactive than chlorine.','The test failed: nothing happened.','Bromine is less reactive. It cannot take an electron from chloride.'],'C','C. Bromine is less reactive than chlorine.'],
 ['s17','u33-r14','In this model, why is fluorine more reactive than chlorine?',['Its smaller atom pulls a new electron closer and harder.','It has more protons than chlorine.','It loses electrons more easily than chlorine.'],'A','A. Its atom is smaller, with less shielding.']];
/* plan section 5 (revision 2) as printed, where the deck cut it (the 14-word sentence and the 35-word frame budgets); the report quotes each */
const PLAN={s06:{ans:'C. It is the pull of a bonded atom on shared electrons.'},
 s09:{opts:['The claim is wrong: iodine\'s level 5 is far out and well shielded.','The claim is right: more protons always pull harder.','They cannot be compared: they are in different periods.']},
 s14:{opts:[null,null,'The energy given out when magnesium reacts with water'],ans:'A. It removes an electron from each Mg+ ion.'},
 s16:{q:'Bromine water goes into potassium chloride. The color does not change. What does this show?',opts:[null,'The test failed, because nothing happened.','Bromine is less reactive. It cannot take an electron from a chloride ion.']},
 s17:{q:'In this lesson\'s model, why is fluorine more reactive than chlorine?',opts:['Its atom is smaller, so a new electron is pulled closer and harder.',null,'It loses its electrons more easily than chlorine.']}};
/* content words (a trailing plural "s" dropped): a deck option and the bank's (or the plan's) share their meaning */
const STOP=['the','and','its','with','from','that','than','each','for','this','they','are','was'];
const words=s=>nb(String(s).replace(/<[^>]+>/g,'')).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.includes(w)).map(w=>w.length>4?w.replace(/s$/,''):w);
const share=(a,b)=>{const A=words(a),B=new Set(words(b));if(!A.length)return nb(a)===nb(b)?1:0;return A.filter(w=>B.has(w)).length/A.length};
/* slide 5's eight word cards: term, the GLOSS key(s), the meaning as plan section 5 prints it */
const WORDS=[['chemical bond',['chemical bond'],'a strong pull that holds atoms together'],['electronegativity',['electronegativity'],'how strongly an atom in a bond pulls on shared electrons'],
 ['Pauling scale',['Pauling scale'],'the usual scale of these values; it has no unit'],['reactivity',['reactivity'],'how easily a substance reacts, judged from what we see'],
 ['cation, anion',['cation','anion'],'a cation is a positive ion; an anion is a negative ion'],['second ionization energy',['second ionization energy'],'the energy to take a second electron from each 1+ ion'],
 ['displacement reaction',['displacement reaction'],'a more reactive element takes the place of a weaker one'],['halide ion',['halide ion'],'the 1− ion of a halogen, such as chloride, Cl−']];
/* the prediction frames, the stage each stands on (before its outcome), the outcome in student-facing text (any frame before it, back to
   slide 1) and in the canvas (any frame up to it); plan section 10 item 3 "Forbidden" */
const PRED=[
 ['s02',1,'s02-sim','far',/cling|tooth tips|jump up/i,/\bclose\b/],
 ['s03',1,'s03-sim','li',/cesium[^|.]*explode/i,/\bCs\b|cesium|explodes/],
 ['s06',2,'s06-sim','pair',/3\.98|2\.20|closer to (the )?fluorine|toward fluorine/i,/\d\.\d\d|electronegativity/],
 ['s07',2,'s07-sim','e17',/peaks? (are|is) (the )?halogens|halogens[^|.]*\bpeaks?\b|(bromine|iodine)[^|.]*\bpeaks?\b/i,/\bBr\b|\bI\b|\d\.\d\d/],
 ['s08',1,'s08-sim','encolor',/same corners as|has the same corners/i,/ionization|radius|kJ\/mol|\bpm\b/],
 ['s09',2,'s09-sim','enLF',/9 protons|3 protons|fluorine has \d+ protons/i,/protons|\d\.\d\d/],
 ['s10',2,'s10-sim','g1a',/lilac|potassium is faster/i,/\bK\b|potassium|lilac/],
 ['s11',2,'s11-sim','lose0',/lost more easily|easier to (lose|remove)|376 kJ|520 kJ/i,/kJ\/mol|Li⁺|Cs⁺/],
 ['s14',3,'s14-sim','mg1',/1451|about twice/i,/second|1451/],
 ['s15',4,'s15-sim','sum',/4562/,/level 2|4562/],
 ['s16',2,'s16-sim','before',/bromine forms|iodine forms|yellow-orange|chlorine set free/i,/forms|yellow-orange|brown|no reaction/],
 ['s16',5,'s16-sim','cl',/bromine (water )?(changes|sets? free)|iodine changes neither/i,/no reaction/],
 ['s17',2,'s17-sim','gain0',/comes close to the nucleus|stays far out|with less shielding/i,/\bpm\b/]];
/* the stages every placed instance must cover: all 41 */
const ALL=[['comb',['far','near']],['water',['li','cs','g1a','g1k','g1rc','g2a','g2b','bemg']],['share',['pair','pull','values','diff','hcl']],['graph',['e17','eall','ehal','eg1']],
 ['ptable',['encolor','icolor','rcolor','ensum','two']],['atom',['enLF','enLF2','enCI','lose0','lose1','gain0','gain1']],['ions',['na1','mg1','mg2','sum','na2']],['halo',['before','cl','br','i','rank']]];
const NAMES=Object.fromEntries(DATA.map(e=>[e.name.toLowerCase(),e.z]));
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,1500)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL33);
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length,notes:S.notes?S.notes.textContent:'',fnotes:S.frames.map(f=>f.note||'')})));
  const FR=[];
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s].nf;f++)FR.push(await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s],el=S.el;
      const vis=e=>{for(let x=e;x&&x!==el;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)===0)return false}return true};
      const txt=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes')||p.matches('.opt>b'))continue;if(!vis(p))continue;
        t+=(p.tagName==='SUP'?'':' ')+n.textContent}return t.replace(/[\s\u00a0]+/g,' ').trim()};
      const hosts=[...el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id],shown=vis(h)&&h.offsetWidth>0;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:me,minFont:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel33(h.id)}});
      const cks=[...el.querySelectorAll('.card.check[id$="-check"]')].map(c=>{const p=c.id.replace(/-check$/,'');const a=document.getElementById(p+'-ans');return {p,shown:vis(c),ans:!!a&&vis(a)}});
      const stacks=[...el.querySelectorAll('.stack')].map(st=>({id:st.id||(st.closest('[id]')||{}).id||'?',shown:[...st.children].filter(c=>vis(c)&&c.textContent.trim()).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1);
      return {sid:S.id,s:s+1,f,text:txt(el.querySelector('.body')),hosts,cks,stacks,cue:document.getElementById('cue').textContent}},[s,f]));
  const ofs=sid=>FR.filter(x=>x.sid===sid);
  /* 1. every placed instance: the floors and the stage facts of facts.js */
  const placed={};
  for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){const m=h.meta,key=`${x.sid} frame ${x.f} ${h.id} ${h.stage}`;placed[h.sim+':'+h.stage]=1;
    ok(`${key}: labels 36 px (${h.minFont}), shapes 60 px (${m.minShape}), no text cut, 12 px margin (${h.panel.min}), ${h.units} zoom sub-units, inside its room (${m.room} ${m.R})`,
      h.minFont>=36&&m.minShape>=60&&h.cut===0&&h.panel.min>=12&&h.units>0&&m.fits===true,{panel:h.panel});
    const q=F.STAGES.find(r=>r[0]===h.sim&&r[1]===h.stage);if(q){const [n,p,i]=q[2](m);ok(`${key}: ${n}`,p,i)}else ok(`${key}: a stage of plan section 4`,false)}
  const miss=[].concat(...ALL.map(([a,ss])=>ss.filter(s=>!placed[a+':'+s]).map(s=>a+':'+s)));
  ok(`all 41 stages are placed on the deck (${Object.keys(placed).length} placed)`,!miss.length&&Object.keys(placed).length===41,miss);
  /* the canvas texts of every frame */
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>(h.meta.texts||[]).map(t=>nb(t))));
  const allTxt=x=>x.text+' | '+cvs(x).join(' | ');
  const T=FR.map(allTxt).join(' || ');
  /* 2. data: every "<element> <value>" with a unit or an electronegativity, the element's own (symbol or name; "is", ":", "," or "(" between) */
  const SYMS=DATA.map(e=>e.s).sort((a,b)=>b.length-a.length).join('|'),NM=Object.keys(NAMES).join('|');
  const zOf=w=>/^[A-Z][a-z]?$/.test(w)&&DATA.some(e=>e.s===w)?Z(w):NAMES[w.toLowerCase()];
  const bad=[],seenV=[];
  for(const x of FR){const S2=allTxt(x).replace(/[()]/g,' ');
    for(const m of S2.matchAll(new RegExp('\\b('+SYMS+'|'+NM+')\\b(?:\\s+is|\\s+needs|\\s*[:,])?\\s+(\\d{2,4})\\s*(pm|kJ/mol|kJ)\\b(?!/)(?!\\s*(?:smaller|less|more|closer|larger|lower|higher|[−+÷=]))','gi'))){const z=zOf(m[1]);if(!z)continue;
      const v=+m[2],want=m[3]==='pm'?RAD(z):IE(z);seenV.push(SYM(z)+' '+v+' '+m[3]);if(want!==v)bad.push(`${x.sid} f${x.f}: "${m[0]}" (${SYM(z)}: ${want})`)}
    for(const m of S2.matchAll(new RegExp('\\b('+SYMS+'|'+NM+')\\b(?:\\s+is|\\s*[:,])?\\s+(\\d\\.\\d\\d)(?!\\d)','gi'))){const z=zOf(m[1]);if(!z)continue;
      seenV.push(SYM(z)+' '+m[2]);if(ENS(z)!==m[2])bad.push(`${x.sid} f${x.f}: "${m[0]}" (${SYM(z)}: ${ENS(z)})`)}}
  ok(`every element named with an electronegativity, a radius or an ionization energy on the deck (DOM and canvas, every frame) carries the reading's value and digits (${new Set(seenV).size} distinct pairs)`,!bad.length&&new Set(seenV).size>=12,[...new Set(bad)].concat(['seen: '+[...new Set(seenV)].join(', ')]));
  /* every number on the deck is a value of the data or a computed value */
  const ENSET=new Set(DATA.filter(e=>e.en!=null).map(e=>String(e.en))),RV=new Set(DATA.filter(e=>e.r!=null).map(e=>e.r)),IV=new Set(DATA.filter(e=>e.ie!=null).map(e=>e.ie).concat(ION[11].ies,ION[12].ies));
  const CEN=new Set([dEN(9,1),dEN(17,1),dEN(8,1),dEN(9,3)]),CKJ=new Set([F.ION[12].ies[0]+F.ION[12].ies[1],IE(11)-IE(19),IE(4)-IE(12),IE(3)-IE(37)]);
  const odd=[];for(const x of FR){const S2=allTxt(x);
    for(const m of S2.matchAll(/\b(\d{2,4})\s*(pm|kJ\/mol|kJ)\b/g)){const v=+m[1];if(m[2]==='pm'?!RV.has(v):!(IV.has(v)||CKJ.has(v)))odd.push(x.sid+' f'+x.f+': '+m[0])}
    for(const m of S2.matchAll(/(?<![\d.§])(\d\.\d{1,2})(?!\d|\.\d)/g)){const pre=S2.slice(Math.max(0,m.index-12),m.index);if(/(Lesson|Unit|Objectives?|Reading|§)\s*$/.test(pre))continue;
      const v=m[1];if(!(ENSET.has(v)||CEN.has(v)||v===ARITH[11][1]||v===ARITH[13][1]))odd.push(x.sid+' f'+x.f+': '+v)}}
  ok(`every "N pm" on the deck is a covalent radius of the data; every "N kJ/mol" a first ionization energy, a second of ION (${ION[11].ies[1]}, ${ION[12].ies[1]}) or a computed value (${[...CKJ].join(', ')}); every decimal an electronegativity of the data, a computed difference (${[...CEN].join(', ')}) or a computed ratio (${ARITH[11][1]}, ${ARITH[13][1]})`,!odd.length,[...new Set(odd)]);
  /* no value the data set lacks: no electronegativity for a noble gas; no second ionization energy but sodium's and magnesium's */
  const lack=[];for(const x of FR){const S2=allTxt(x).replace(/[()]/g,' ');
    for(const m of S2.matchAll(new RegExp('\\b('+SYMS+'|'+NM+')\\b(?:\\s+is|\\s*[:,])?\\s+(\\d\\.\\d\\d)','gi'))){const z=zOf(m[1]);if(z&&ENS(z)==null)lack.push(x.sid+': '+m[0])}
    for(const m of S2.matchAll(/second(?: ionization energy)?(?: is)?:?\s+(\d{3,4})/gi))if(![ION[11].ies[1],ION[12].ies[1]].includes(+m[1]))lack.push(x.sid+': '+m[0])}
  ok('no electronegativity for an element without one in the data (the noble gases among them) and no second ionization energy but sodium\'s and magnesium\'s',!lack.length,lack);
  /* the readings agree with the lesson sheet and with themselves (facts.js: the sheet's values, pos(), levels()) */
  ok(`the reading's pos() and levels() agree with the layout and shells worked from the rules (${F.RDIFF.length} and ${F.LDIFF.length} differences)`,!F.RDIFF.length&&!F.LDIFF.length,{RDIFF:F.RDIFF,LDIFF:F.LDIFF});
  /* observation words: the beakers (facts.js STAGES) and slide 11's table, OBS's; the shell counts and the named values in the cards, levels()' and the data's */
  const G1=[3,11,19,37,55],t11=ofs('s11').map(x=>x.text).join(' ');
  const rows11=G1.map(z=>`${SYM(z)} ${shells(z).level} ${IE(z)} ${OBS[SYM(z)].word}`);
  ok(`slide 11's table: each group 1 metal with its outer level (levels()), its first ionization energy (DATA) and its observation word (OBS): ${rows11.join('; ')}`,rows11.every(r=>t11.includes(r)),rows11.filter(r=>!t11.includes(r)));
  const SENT=[[/[Cc]esium's value the lowest, (\d\.\d\d)/,[ENS(55)],'cesium the lowest'],[/[Ff]luorine is highest on the Pauling scale, (\d\.\d\d)/,[ENS(9)],'fluorine the highest'],
    [/They decrease: (\d\.\d\d), (\d\.\d\d), (\d\.\d\d), (\d\.\d\d)/,[9,17,35,53].map(ENS),'group 17 down'],[/same order: (\d\.\d\d), (\d\.\d\d), (\d\.\d\d), (\d\.\d\d)/,[9,17,35,53].map(ENS),'group 17 again'],
    [/fluorine is (\d\.\d\d)/,[ENS(9)],'fluorine'],[/Iodine (\d\.\d\d) has (\d+) protons\. Chlorine (\d\.\d\d) has (\d+)\./,[ENS(53),'53',ENS(17),'17'],'iodine and chlorine'],
    [/fluorine has (\d+) protons, lithium (\d+), on the same level (\d)/,['9','3',String(shells(9).level)],'fluorine and lithium'],[/[Oo]uter level (\d) is far out, behind (\d+) inner electrons/,[String(shells(55).level),String(shells(55).inner)],'cesium\'s level'],
    [/[Ii]n iodine, it stays far out, behind (\d+) inner electrons/,[String(shells(53).inner)],'iodine\'s inner electrons'],[/Only (\d+) inner electrons shield it/,[String(shells(9).inner)],'fluorine\'s inner electrons'],
    [/cesium's (\d+) kJ\/mol/,[String(IE(55))],'cesium\'s energy'],[/Calcium is (\d+) kJ\/mol and barium (\d+) kJ\/mol/,[String(IE(20)),String(IE(56))],'calcium and barium']];
  const TS=T.replace(/[()]/g,'');const sbad=[];
  for(const [re,want,n] of SENT){const m=re.exec(TS);if(!m||!eq(m.slice(1),want))sbad.push(n+': '+(m?m.slice(1).join(', '):'not found')+' (want '+want.join(', ')+')')}
  ok(`the cards' named values and counts are the data's and levels()' (${SENT.length}: ${SENT.map(s=>s[2]).join('; ')})`,!sbad.length,sbad);
  /* arithmetic: every computed value of plan section 10 item 3, from facts.js, and printed where the deck uses it */
  ok(`every computed value equals facts.js (${ARITH.map(a=>a[0]+' = '+a[1]).join('; ')})`,ARITH.every(a=>String(a[1])===String(a[2])),ARITH.filter(a=>String(a[1])!==String(a[2])));
  const MG2=ION[12].ies[0]+ION[12].ies[1];
  const PRINT=[`${ENS(9)} − ${ENS(1)} = ${dEN(9,1)}`,`${ENS(9)} − ${ENS(3)} = ${dEN(9,3)}`,`${ENS(17)} − ${ENS(1)} = ${dEN(17,1)}`,`${ENS(8)} − ${ENS(1)} = ${dEN(8,1)}`,
    `${IE(11)} kJ/mol − ${IE(19)} kJ/mol = ${IE(11)-IE(19)} kJ/mol`,`${IE(4)} kJ/mol − ${IE(12)} kJ/mol = ${IE(4)-IE(12)} kJ/mol`,`${IE(3)} kJ/mol − ${IE(37)} kJ/mol = ${IE(3)-IE(37)} kJ/mol`,
    `${ION[12].ies[0]} kJ/mol + ${ION[12].ies[1]} kJ/mol = ${MG2} kJ/mol`,`${MG2} ÷ ${ION[11].ies[0]} = ${ARITH[11][1]}`,`${ION[11].ies[1]} ÷ ${ION[11].ies[0]} = ${ARITH[13][1]}`,
    `${ION[12].ies[0]} + ${ION[12].ies[1]} =`,HORDER];
  const missP=PRINT.filter(t=>!T.includes(t));
  ok(`the workings and the computed values are printed as computed (${PRINT.length}: ${PRINT.join('; ')})`,!missP.length,missP);
  const NOTES=ns.map(n=>n.notes+' '+n.fnotes.join(' ')).join(' ');
  const PN=[`${ENS(9)} − ${ENS(53)} = ${dEN(9,53)}`,`${ENS(17)} − ${ENS(11)} = ${dEN(17,11)}`,`${ION[12].ies[1]} ÷ ${ION[12].ies[0]} = ${ARITH[14][1]}`];
  ok(`the notes' workings as computed (${PN.join('; ')})`,PN.every(t=>NOTES.includes(t)),PN.filter(t=>!NOTES.includes(t)));
  ok(`the halogen order from the grid's counts (${HCOUNT.join(', ')}): ${HORDER}, on slide 16's rank stage`,HORDER==='Cl > Br > I'&&ofs('s16').some(x=>x.hosts.some(h=>h.shown&&h.stage==='rank'&&cvs(x).includes(HORDER))));
  ok(`the corners: ${SYM(RANGE.n.zmax)} highest ${ENS(RANGE.n.zmax)}, ${SYM(RANGE.n.zmin)} lowest ${ENS(RANGE.n.zmin)}, both printed`,RANGE.n.zmax===9&&RANGE.n.zmin===55&&T.includes(ENS(9))&&T.includes(ENS(55)));
  /* ramps: every ramped symbol 4.5 : 1 on its fill (this theme; the bench checks both); the no-value cells the nulls (facts.js STAGES) */
  for(const x of FR)for(const h of x.hosts.filter(h=>h.shown&&h.sim==='ptable')){const C=(h.meta.facts||{}).cells||[];const R=C.filter(c=>c.w!=null);if(!R.length)continue;
    const lo=R.map(c=>({s:c.sym,cr:contrast(toHex(c.ink),toHex(c.fill))})).reduce((a,b)=>b.cr<a.cr?b:a,{cr:99});
    if(!FR.some(y=>y.sid===x.sid&&y.f<x.f&&y.hosts.some(q=>q.shown&&q.stage===h.stage)))ok(`${theme} theme, ${x.sid} frame ${x.f} ${h.stage}: every ramped symbol 4.5 : 1 on its fill (lowest ${lo.s} ${lo.cr.toFixed(2)})`,lo.cr>=4.5)}
  /* Forbidden: no ellipsis anywhere (text, canvas, notes); no "darker", "want" or "wants"; no reactivity number or score; no hatch; every electron with its "−" */
  ok('no ellipsis character or "..." on any frame, canvas or note',!/…|\.\.\./.test(T+' '+NOTES));
  ok('no "darker" and no "want" or "wants" in student-facing text (DOM and canvas, every frame)',!/\bdarker\b/i.test(T)&&!/\bwants?\b/i.test(T));
  ok('no reactivity number or score on any frame (reactivity is judged from observations)',!/reactivity\s*(score|number|value|index|rating)|reactivity\s*(of|is|:|=)?\s*\d|score/i.test(T));
  const SIMS=fs.readFileSync(path.join(__dirname,'sims.html'),'utf8'),CSS=fs.readFileSync(path.join(__dirname,'css.css'),'utf8'),SL=fs.readFileSync(path.join(__dirname,'slides.html'),'utf8');
  ok('no hatch: no canvas pattern in the animations and no repeating stripe in the lesson\'s css or slides (the shared CER card\'s ruled lines are writing lines, not a fill)',!/createPattern|repeating-(linear|radial)-gradient/.test(SIMS+CSS+SL));
  const EL=(SIMS.match(/g\.circle\([^)]*g\.c\('an'\)\)/g)||[]);
  ok('every electron drawn with its "−": the one disc in the electron color is elec()\'s, which draws the bar',EL.length===1&&/function elec\(g,x,y\)\{g\.circle\(x,y,18,g\.c\('an'\)\);g\.line\(x-9,y,x\+9,y,g\.c\('card'\),4\)\}/.test(SIMS),EL);
  /* the checks: each alone on its frame, no answer before its answer frame, the letters, the text as built, against the plan and the bank */
  for(const [sid,item,q,opts,L_,ans] of CHECKS){const fr=ofs(sid),cf=fr.filter(x=>x.cks.some(c=>c.p===sid&&c.shown)),af=fr.find(x=>x.cks.some(c=>c.p===sid&&c.ans));
    const d=await page.evaluate(sid=>{const c=document.getElementById(sid+'-check');const t=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' ').trim():'';
      return {q:t(document.getElementById(sid+'-q')),opts:[...c.querySelectorAll('.opt')].map(o=>t(o.querySelector('span'))),right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.id.slice(-1).toUpperCase()),ans:t(document.getElementById(sid+'-ans'))}},sid);
    const B=ITEM(item),bright=B.opts.find(o=>o[1]===1)[0],dright=d.opts['ABCD'.indexOf(L_)],P=PLAN[sid]||{};
    const cuts=(P.opts||[]).map((o,i)=>o==null?null:share(d.opts[i],o)).filter(v=>v!=null);
    ok(`${sid} check (${item}): the question and options as built, the right letter ${L_}, its answer line; the right option the bank's (shared words ${share(dright,bright).toFixed(2)})${cuts.length?', each cut option the plan\'s ('+cuts.map(v=>v.toFixed(2)).join(', ')+')':''}${P.q?', the cut question the plan\'s ('+share(d.q,P.q).toFixed(2)+')':''}`,
      d.q===q&&eq(d.opts,opts)&&eq(d.right,[L_])&&d.ans===ans&&share(dright,bright)>=.4&&cuts.every(v=>v>=.5)&&(!P.q||share(d.q,P.q)>=.7),{d,bright});
    ok(`${sid} check: alone on its frame (no animation shown), no answer before the answer frame (${cf.length} frames)`,cf.length===2&&cf.every(x=>!x.hosts.some(h=>h.shown))&&af&&cf[0].f<af.f&&!cf.filter(x=>x.f<af.f).some(x=>x.cks.some(c=>c.ans)))}
  ok('ten checks on slides 6 to 11 and 14 to 17, letters C, A, B, A, C, B and A, B, C, A',CHECKS.map(c=>c[4]).join('')==='CABACBABCA'&&CHECKS.length===10);
  /* Predict now: three questions on slide 4, the answers on slide 23 (C, B, A) with the guide's statements ag1 agree, ag2 disagree, ag4 agree */
  const pn=await page.evaluate(()=>[1,2,3].map(n=>{const e=document.getElementById('s23-p'+n);return e?{l:e.querySelector('.opt b').textContent,t:e.querySelector('.opt span').textContent,r:e.querySelector('.reason').textContent}:null}));
  ok(`Predict now answers on slide 23: ${pn.map(p=>p&&p.l).join(', ')} with "Hands up if you predicted this." (the guide: ag1 agree, ag2 disagree, ag4 agree)`,pn.map(p=>p&&p.l).join('')==='CBA'&&LESSON.ag[0][1]===1&&LESSON.ag[1][1]===0&&LESSON.ag[3][1]===1&&FR.some(x=>x.sid==='s23'&&x.text.includes('Hands up if you predicted this.')),pn);
  /* predictions: the stage each stands on, at rest, with none of its outcome; no frame before it (back to slide 1) shows it */
  for(const [sid,f,host,stage,outT,outC] of PRED){const i=FR.findIndex(y=>y.sid===sid&&y.f===f),x=FR[i],h=x&&x.hosts.find(q=>q.id===host);
    const before=FR.slice(0,i).map(y=>y.text).join(' || '),canv=FR.slice(FR.findIndex(y=>y.sid===sid),i+1).map(y=>cvs(y).join(' | ')).join(' || ');
    const hitT=outT.exec(before),hitC=outC.exec(canv);
    ok(`${sid} frame ${f}: the prediction stands on ${host} at ${stage}; no frame before it, back to slide 1, says its outcome (${outT}) and its canvas up to it shows none (${outC})`,x&&h&&h.shown&&h.stage===stage&&!hitT&&!hitC,{stage:h&&h.stage,text:hitT&&hitT[0],canvas:hitC&&hitC[0]})}
  ok('slide 15 never shows 4562 ÷ 496 (the you-do row 3 asks it)',!ofs('s15').some(x=>/4562\s*÷\s*496/.test(allTxt(x))));
  /* slide 5: the cognates and the meanings */
  const w5=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(w=>({t:w.querySelector('.t').childNodes[0].textContent.trim(),es:w.querySelector('.es').textContent.replace(/[()]/g,'').trim(),m:w.querySelector('.m').textContent.replace(/[\s\u00a0]+/g,' ').trim()})));
  ok(`slide 5: eight word cards, each Spanish term the glossary's (GLOSS es) and each meaning plan section 5's`,w5.length===8&&WORDS.every(([t,keys,m],i)=>w5[i]&&w5[i].t===t&&w5[i].es===keys.map(k=>GLOSS[k].es).join(', ')&&w5[i].m===m),w5);
  /* the crop rule on every placed instance: each zoom unit's crop holds its own drawing, and every chip whole or not at all */
  const CR=[];for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s].nf;f++){const x=FR.find(y=>y.s===s+1&&y.f===f);for(const h of x.hosts.filter(h=>h.shown)){
    const c=await page.evaluate(([s,f,id])=>{Deck.go(s,f);return Deck.sims[id].cropInfo()},[s,f,h.id]),T1=1,bad=[];
    c.U.forEach((u,j)=>{const d=c.decl[j];if(!d||d.label!==u.label){bad.push('unit '+j);return}const zz=Math.max(1,Math.min(4,1552/(u.x1-u.x0),780/(u.y1-u.y0))),P=u.pad/zz,r={x0:u.x0-P,y0:u.y0-P,x1:u.x1+P,y1:u.y1+P};
      const own=c.B.filter(b=>{const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;return b.t==='path'?b.x0>=d.x0-T1&&b.x1<=d.x1+T1&&b.y0>=d.y0-T1&&b.y1<=d.y1+T1:cx>d.x0&&cx<d.x1&&cy>d.y0&&cy<d.y1});
      if(own.some(b=>!(b.x0>=r.x0-T1&&b.x1<=r.x1+T1&&b.y0>=r.y0-T1&&b.y1<=r.y1+T1)))bad.push(u.label+': cuts its own drawing');
      c.chips.forEach(b=>{const inside=b.x0>=r.x0-.5&&b.x1<=r.x1+.5&&b.y0>=r.y0-.5&&b.y1<=r.y1+.5,out=b.x1<=r.x0+.5||b.x0>=r.x1-.5||b.y1<=r.y0+.5||b.y0>=r.y1-.5;if(!inside&&!out)bad.push(u.label+': cuts a chip')})});
    CR.push({at:x.sid+' f'+f+' '+h.id,n:c.U.length,bad})}}
  ok(`zoom crops whole on every placed instance (${CR.length} host-frames, ${CR.reduce((a,r)=>a+r.n,0)} units): each crop holds its unit's own drawing, every chip whole or not at all`,CR.every(r=>!r.bad.length),CR.filter(r=>r.bad.length));
  /* 8.6's stack guard: every frame, each .stack shows one child at most */
  const STK=FR.filter(x=>x.stacks.length).map(x=>`s${x.s}f${x.f}: `+x.stacks.map(k=>k.id+' shows '+k.shown.join(' + ')).join('; '));
  ok('every frame: each .stack shows one child at a time',!STK.length,STK);
  /* the notes the plan names */
  const N=sid=>{const n=ns.find(q=>q.id===sid);return n.notes+' '+n.fnotes.join(' ')};
  ok('the Honors box "Where the simple model falls short" only in slide 17\'s notes, with the reading\'s 349 and 328 kJ/mol',/Where the simple model falls short/.test(N('s17'))&&/349 against 328 kJ\/mol/.test(N('s17'))&&ns.filter(n=>/Where the simple model falls short/.test(n.notes+n.fnotes.join(' '))).length===1);
  ok('astatine (u33-r15) as a prediction that still needs testing in slide 17\'s notes',/astatine/i.test(N('s17')));
  const WU=[['u33-s-def','An atom in a bond pulls on shared electrons. What is that pull called?'],['u33-s-enexp','Why is cesium\'s value the lowest, 0.79?'],['u33-r8','Calcium is 590 kJ/mol and barium 503 kJ/mol. Which reacts faster with cold water?']];
  const t13=ofs('s13').map(x=>x.text).join(' ');
  ok(`slide 13's warm-up asks u33-s-def, u33-s-enexp and u33-r8 as open questions (shared words with each bank stem: ${WU.map(([i,q])=>share(q,ITEM(i).q).toFixed(2)).join(', ')})`,WU.every(([i,q])=>t13.includes(q)&&share(q,ITEM(i).q)>=.3),WU.map(([i])=>ITEM(i).q));
  ok('the reading\'s weMsg on slide 18',N('s18').includes(LESSON.weMsg));
  const MCS=['"Electronegativity and ionization energy are the same thing."','"The noble gases have the highest electronegativity."','"More protons always pull harder on bonding electrons."',
    '"Heavier metals react faster because they are heavy."','"Magnesium reacts faster than sodium because it has more protons."','"Halogens grow more reactive down the group, like the metals."',
    '"Faster means more heat."','"No reaction means the test failed."','"Floating shows reactivity."'];
  ok('the misconceptions in the notes: the blueprint\'s six and the reading\'s three',MCS.every(m=>NOTES.includes(m)),MCS.filter(m=>!NOTES.includes(m)));
  ok('the safety line (no alkali metal or halogen reaction in class; a video) in the notes of slides 3, 10 and 16',['s03','s10','s16'].every(s=>/Do not perform the alkali metal or halogen reactions in class/.test(N(s))));
  ok('no console errors',!errors.length,errors);
  L.save('chem-33-'+theme+'.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem 3.3 (${theme}): ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
