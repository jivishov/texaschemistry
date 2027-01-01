// Chemistry audit of Lesson 3.2 as placed in the deck (brief 01, P3 item 10; plan section 10 item 3), in 3.1's pattern. facts.js reads every
// fact from the reading itself (unit3/reading-3-2.html: DATA, LESSON.ag, ITEMS, GLOSS; its own pos() and levels() as a second opinion) and
// recomputes the differences, ratios, ranges, ranks, ramp weights, run maxima and dips. On every frame that shows an animation: labels
// 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room, and every meta() and
// geometry fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) at the deck's own stage. Plan section 10 item 3: the
// data (every radius and ionization energy printed on the deck, DOM and canvas, the reading's; every element named with a value given its
// own), the arithmetic (every computed value), the model, the ramps (every symbol 4.5 : 1 on its fill, both themes), "Forbidden" (no
// ellipsis, no answer before its answer frame, no outcome on or before a prediction frame, no hatch, no "want" outside its refutation, no
// "darker", no value the data set lacks), the captions; no electronegativity value anywhere and the word only on slide 25's chip; the
// answer letters; the checks against the bank as plan section 5 cuts them; slide 5's cognates and meanings against GLOSS; 8.6's stack
// guard (each .stack shows one child at a time on every frame); the notes the brief names; no console errors.
// Run with the environment suite.py sets: DECK=<deck> OUT=<folder> node parts/lessons/3-2/chem.js <light|dark>
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout');
const F=require('./facts');const {eq,has,SYM,Z,RAD,IE,DATA,CAP,GLOSS,LESSON,ITEM,ARITH,RB,BR,contrast}=F;
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const toHex=s=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s);return m?'#'+[m[1],m[2],m[3]].map(v=>(+v).toString(16).padStart(2,'0')).join(''):s};
const theme=process.argv[2]||'light';
/* the checks as plan section 5 (revision 2) prints them, and as built where the 35-word budget cut the answer line (CUTS): [slide, bank
   item, question, options, right letter, answer line as built] */
const CHECKS=[
 ['s06','u32-s-def','Two bonded atoms of an element have nuclei 200 pm apart. What is its covalent radius?',['200 pm','100 pm','400 pm'],'B','B. 200 pm ÷ 2 = 100 pm. The radius is half the distance.'],
 ['s07','u32-s-rgraph','On the radius graph, where does the radius jump up?',['At each halogen','A little at every step, as atomic number rises','At each group 1 metal, the start of a new period'],'C','C. A new period starts a new energy level, so the radius jumps.'],
 ['s08','u32-r4','On the table colored by atomic radius, where are the largest atoms?',['At the lower left','At the upper right','At the lower right'],'A','A. Radius grows down a group and shrinks across a period. Cesium is 244 pm.'],
 ['s09','u32-r5','In the atom model, what is shielding?',['Outer electrons protect the nucleus from other atoms.','Neutrons block part of the protons\' pull.','Inner electrons cancel part of the nucleus\'s pull on the outer electrons.'],'C','C. 10 inner electrons shield sodium\'s outer electron.'],
 ['s10','u32-r6','Chlorine (102 pm) is smaller than sodium (166 pm). Why?',['Its extra electrons attract each other.','It has 6 more protons on the same level, with the same 10 inner electrons.','Its outer electrons are in a lower level.'],'B','B. A stronger pull draws level 3 closer.'],
 ['s11','u32-s-down','Cesium (55 protons) is larger than lithium (3 protons). Why?',['Its outer electron is in level 6, shielded by 54 inner electrons.','The extra protons push the electrons outward.','It has fewer inner electrons.'],'A','A. Level 6 is farther out, and inner electrons shield the extra charge.'],
 ['s14','u32-r8','Which equation shows the first ionization of magnesium?',['Mg(g) + e− → Mg−(g)','Mg(s) → Mg+(aq) + e−','Mg(g) + 738 kJ → Mg+(g) + e−','Mg(g) → Mg+(g) + e− + 738 kJ'],'C','C. Energy goes in to remove one electron from each gas atom.'],
 ['s15','u32-s-ie','Which group 2 element has the lowest first ionization energy?',['Barium','Beryllium','Magnesium'],'A','A. Ionization energy falls down a group. Barium needs only 503 kJ/mol.'],
 ['s16','u32-s-drop','Why is potassium\'s first ionization energy far lower than argon\'s?',['It has fewer protons than argon.','Its outer electron is the first in level 4, outside 18 inner electrons.','Argon\'s outer electrons are farther out.'],'B','B. A new level puts the electron farther out and well shielded.'],
 ['s17','u32-s-rank','Rank chlorine, phosphorus and sodium from highest to lowest first ionization energy.',['Na > P > Cl','P > Cl > Na','Cl > P > Na'],'C','C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right.']];
/* the plan's answer lines that the 35-word budget cut (the report lists each) */
const CUTS={s09:'C. In sodium, 10 inner electrons shield the outer electron from most of the pull.',s10:'B. The pull on level 3 is stronger, so its electrons are drawn closer.',s11:'A. The higher level is farther out. Inner electrons cancel most of the extra charge.'};
/* a deck option and the bank's right option share their content words (the plan's cut keeps the bank's meaning) */
const words=s=>nb(String(s).replace(/<[^>]+>/g,'')).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!['the','and','its','with','from','that','than','each','for'].includes(w));
const share=(a,b)=>{const A=words(a),B=new Set(words(b));if(!A.length)return nb(a)===nb(b)?1:0;return A.filter(w=>B.has(w)).length/A.length};
/* slide 5's eight word cards: term, the GLOSS key(s), the meaning as plan section 5 prints it */
const WORDS=[['atomic radius',['atomic radius'],'the size of an atom; in this lesson, its covalent radius'],['covalent radius',['covalent radius'],'an atom\'s size, measured from two bonded atoms of the element'],
 ['picometer',['picometer'],'a unit for atoms: 1 pm = 10−12 m, a trillionth of a meter'],['periodic trend',['periodic trend'],'a change in a property that repeats in every period'],
 ['nuclear charge',['nuclear charge'],'the positive charge of the nucleus, equal to its number of protons'],['shielding',['shielding'],'the effect of inner electrons on the pull an outer electron feels'],
 ['inner electron, valence electron',['inner electron','valence electron'],'inner electrons are in lower levels; valence electrons are in the highest level'],['first ionization energy',['first ionization energy'],'the energy to remove one electron from each atom of a gas']];
/* the prediction frames and the stage each stands on (before its outcome), and the frames before them; plan section 10 item 3 "Forbidden" */
const PRED=[['s02',1,'s02-sim','one'],['s03',1,'s03-sim','li'],['s03',3,'s03-sim','f'],['s06',1,'s06-sim','cloud'],['s07',1,'s07-sim','r23'],['s08',1,'s08-sim','plain'],['s09',4,'s09-sim','lvl'],
 ['s10',1,null,null],['s11',2,'s11-sim','g1'],['s14',2,'s14-sim','ie0'],['s15',1,null,null],['s16',1,null,null],['s17',3,'s17-sim','ihal']];
/* the stages every placed instance must cover: all 42 */
const ALL=[['pom',['one','two','half']],['trio',['li','f','k']],['bond',['cloud','pair','half']],['graph',['r23','rall','rteeth','racross','rjump','iall','ipeaks','iacross','idown','idips','iark']],
 ['ptable',['plain','rcolor','rcorner','rsum','rank','icolor','ihal','ibr','mgli']],['atom',['na','nuc','lvl','shield','p3','p3cmp','g1','g1rb','g1cmp','ie0','ie1','cmpA','cmpD']]];
const NAMES=Object.fromEntries(DATA.map(e=>[e.name.toLowerCase(),e.z]));
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,1500)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL32);
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length,notes:S.notes?S.notes.textContent:'',fnotes:S.frames.map(f=>f.note||'')})));
  const FR=[];
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s].nf;f++)FR.push(await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s],el=S.el;
      const vis=e=>{for(let x=e;x&&x!==el;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)===0)return false}return true};
      const txt=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes')||p.matches('.opt>b'))continue;if(!vis(p))continue;
        t+=(p.tagName==='SUP'?'':' ')+n.textContent}return t.replace(/[\s\u00a0]+/g,' ').trim()};
      const hosts=[...el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id],shown=vis(h)&&h.offsetWidth>0;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:me,minFont:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel32(h.id)}});
      const cks=[...el.querySelectorAll('.card.check[id$="-check"]')].map(c=>{const p=c.id.replace(/-check$/,'');const a=document.getElementById(p+'-ans');return {p,shown:vis(c),ans:!!a&&vis(a)}});
      const stacks=[...el.querySelectorAll('.stack')].map(st=>({id:st.id||(st.closest('[id]')||{}).id||'?',shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1);
      return {sid:S.id,s:s+1,f,text:txt(el.querySelector('.body')),hosts,cks,stacks,cue:document.getElementById('cue').textContent}},[s,f]));
  const ofs=sid=>FR.filter(x=>x.sid===sid);
  /* 1. every placed instance: the floors and the stage facts of facts.js */
  const placed={};
  for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){const m=h.meta,key=`${x.sid} frame ${x.f} ${h.id} ${h.stage}`;placed[h.sim+':'+h.stage]=1;
    ok(`${key}: labels 36 px (${h.minFont}), shapes 60 px (${m.minShape}), no text cut, 12 px margin (${h.panel.min}), ${h.units} zoom sub-units, inside its room (${m.room} ${m.R})`,
      h.minFont>=36&&m.minShape>=60&&h.cut===0&&h.panel.min>=12&&h.units>0&&m.fits===true,{panel:h.panel});
    const q=F.STAGES.find(r=>r[0]===h.sim&&r[1]===h.stage);if(q){const [n,p,i]=q[2](m);ok(`${key}: ${n}`,p,i)}else ok(`${key}: a stage of plan section 4`,false)}
  const miss=[].concat(...ALL.map(([a,ss])=>ss.filter(s=>!placed[a+':'+s]).map(s=>a+':'+s)));
  ok(`all 42 stages are placed on the deck (${Object.keys(placed).length} placed)`,!miss.length,miss);
  /* the canvas texts of every frame */
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>(h.meta.texts||[]).map(t=>nb(t))));
  const allTxt=x=>x.text+' | '+cvs(x).join(' | ');
  /* 2. data: every "<element> <value> pm" and "<element> <value> kJ/mol" (symbol or name, with up to a few words between) the element's own */
  const SYMS=DATA.map(e=>e.s).sort((a,b)=>b.length-a.length).join('|'),NM=Object.keys(NAMES).join('|');
  const bad=[],seenV=[];
  for(const x of FR){const T=allTxt(x).replace(/\(/g,' ').replace(/\)/g,' ');
    for(const m of T.matchAll(new RegExp('\\b('+SYMS+'|'+NM+')\\b(?:\\s+is|\\s*[:,])?\\s+(\\d{2,4})\\s*(pm|kJ/mol|kJ)\\b(?!\\s*(?:smaller|less|more|closer|larger|lower|higher))','gi'))){const w=m[1],z=/^[A-Z][a-z]?$/.test(w)&&DATA.some(e=>e.s===w)?Z(w):NAMES[w.toLowerCase()];if(!z)continue;
      const v=+m[2],want=m[3]==='pm'?RAD(z):IE(z);seenV.push(SYM(z)+' '+v+' '+m[3]);if(want!==v)bad.push(`${x.sid} f${x.f}: "${m[0]}" (${SYM(z)}: ${want})`)}}
  ok(`every element named with a radius or an ionization energy on the deck (DOM and canvas, every frame) carries the reading's value (${new Set(seenV).size} distinct pairs)`,!bad.length&&seenV.length>20,[...new Set(bad)]);
  /* every number with a unit on the deck is a value of the data or a computed value */
  const RV=new Set(DATA.filter(e=>e.r!=null).map(e=>e.r)),IV=new Set(DATA.filter(e=>e.ie!=null).map(e=>e.ie));
  const CPM=new Set([64,71,36,100,200,400,ARITH[0][1],ARITH[1][1],ARITH[2][1]]),CKJ=new Set([1585,1102,144]);
  const odd=[];for(const x of FR){for(const m of allTxt(x).matchAll(/\b(\d{2,4})\s*(pm|kJ\/mol|kJ)\b/g)){const v=+m[1];if(m[2]==='pm'?!(RV.has(v)||CPM.has(v)):!(IV.has(v)||CKJ.has(v)))odd.push(x.sid+' f'+x.f+': '+m[0])}}
  ok('every "N pm" on the deck is a covalent radius of the data or a computed value (64, 71, 36, 100, 200 and 400 pm), every "N kJ/mol" a first ionization energy of the data or a computed value (1585, 1102, 144)',!odd.length,[...new Set(odd)]);
  /* no value the data set lacks: no radius beside a noble gas or a transition metal; no ionization energy past Z 88 */
  const lack=[];for(const x of FR){const T=allTxt(x);for(const m of T.matchAll(new RegExp('\\b('+SYMS+')\\b\\s+(\\d{2,4})\\s*pm','g'))){if(RAD(Z(m[1]))==null)lack.push(x.sid+': '+m[0])}
    for(const m of T.matchAll(new RegExp('\\b('+SYMS+')\\b\\s+(\\d{2,4})\\s*kJ','g'))){if(Z(m[1])>88)lack.push(x.sid+': '+m[0])}}
  ok('no radius for an element without one in the data (noble gases, transition metals, Z 57 on) and no ionization energy past Z 88',!lack.length,lack);
  /* arithmetic: every computed value of plan section 10 item 3, from facts.js, and printed where the deck uses it */
  ok(`every computed value equals facts.js (${ARITH.map(a=>a[0]+' = '+a[1]).join('; ')})`,ARITH.every(a=>String(a[1])===String(a[2])),ARITH.filter(a=>String(a[1])!==String(a[2])));
  const T=FR.map(allTxt).join(' || ');
  const PRINT=[['166 pm − 102 pm = 64 pm',ARITH[0]],['128 pm − 57 pm = 71 pm',ARITH[1]],['141 pm − 105 pm = 36 pm',ARITH[2]],['2081 kJ/mol − 496 kJ/mol = 1585 kJ/mol',ARITH[4]],
    ['1521 kJ/mol − 419 kJ/mol = 1102 kJ/mol',ARITH[5]],['520 kJ/mol − 376 kJ/mol = 144 kJ/mol',ARITH[6]],['128 pm = 1.28 × 10−10 m',ARITH[7]],['200 pm ÷ 2 = 100 pm',ARITH[8]],
    ['estimate: '+RB[0]+' to '+RB[1]+' pm',ARITH[9]],['between '+BR[0]+' and '+BR[1]+' kJ/mol',ARITH[10]],['Na > Mg > Cl',ARITH[11]]];
  const missP=PRINT.filter(([t])=>!T.includes(t)).map(([t])=>t);
  ok(`the workings and the computed values are printed as computed (${PRINT.length}: ${PRINT.map(p=>p[0]).join('; ')})`,!missP.length,missP);
  const RK=ARITH[12][1].split(' > ').map(s=>s+' '+IE(Z(s))).join(', ')+' kJ/mol';
  ok(`the ionization energy rank of the slide 17 check is computed (Cl > P > Na), each label printed with its own value from facts.js (${RK})`,ARITH[12][1]==='Cl > P > Na'&&RK==='Cl 1251, P 1012, Na 496 kJ/mol'&&T.includes(RK));
  /* ramps, both themes: every symbol on the colored stages 4.5 : 1 on its fill (this theme; the bench checks both) */
  for(const x of FR)for(const h of x.hosts.filter(h=>h.shown&&h.sim==='ptable'&&h.stage!=='plain')){const C=(h.meta.facts||{}).cells||[];const lo=C.filter(c=>c.w!=null).map(c=>({s:c.sym,cr:contrast(toHex(c.ink),toHex(c.fill))})).reduce((a,b)=>b.cr<a.cr?b:a,{cr:99});
    if(x.f===0||!FR.some(y=>y.sid===x.sid&&y.f<x.f&&y.hosts.some(q=>q.shown&&q.stage===h.stage)))ok(`${theme} theme, ${x.sid} frame ${x.f} ${h.stage}: every ramped symbol 4.5 : 1 on its fill (lowest ${lo.s} ${lo.cr.toFixed(2)})`,lo.cr>=4.5)}
  /* Forbidden: no ellipsis anywhere (text, canvas, notes); no hatch; no "darker"; no "want" outside its quoted refutation */
  const NOTES=ns.map(n=>n.notes+' '+n.fnotes.join(' ')).join(' ');
  ok('no ellipsis character or "..." on any frame, canvas or note',!/…|\.\.\./.test(T+' '+NOTES));
  ok('no "darker" and no "want" or "wants" in student-facing text (the card of slide 9 quotes "want" to refute it)',!/\bdarker\b/i.test(T)&&!/\bwants?\b/i.test(T.replace(/"want"|“want”/g,'')));
  /* no electronegativity: the word only on slide 25's chip; no en value beside its element */
  const EN=FR.filter(x=>/electronegativ/i.test(x.text)).map(x=>x.sid);
  ok(`"electronegativity" in student-facing text only on slide 25 (its chip) (${[...new Set(EN)].join(', ')||'none'})`,EN.every(s=>s==='s25')&&EN.length>0);
  const ENV=[];for(const e of DATA.filter(e=>e.en!=null))if(new RegExp('\\b'+e.s+'\\b[^0-9]{0,6}'+String(e.en).replace('.','\\.')+'\\b').test(T))ENV.push(e.s+' '+e.en);
  ok('no electronegativity value of the data on any frame or canvas',!ENV.length,ENV);
  /* the checks: each alone on its frame, no answer before its answer frame, the letters, the text against the plan and the bank */
  for(const [sid,item,q,opts,L_,ans] of CHECKS){const fr=ofs(sid),cf=fr.filter(x=>x.cks.some(c=>c.p===sid&&c.shown)),af=fr.find(x=>x.cks.some(c=>c.p===sid&&c.ans));
    const d=await page.evaluate(sid=>{const c=document.getElementById(sid+'-check');const t=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' ').trim():'';
      return {q:t(document.getElementById(sid+'-q')),opts:[...c.querySelectorAll('.opt')].map(o=>t(o.querySelector('span'))),right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.id.slice(-1).toUpperCase()),ans:t(document.getElementById(sid+'-ans'))}},sid);
    const B=ITEM(item),bright=B.opts.find(o=>o[1]===1)[0],dright=d.opts['ABCD'.indexOf(L_)];
    ok(`${sid} check (${item}): the question and options as plan section 5 prints them, the right letter ${L_}, its answer line${CUTS[sid]?' (cut for the 35-word budget)':''}; the right option the bank's (shared words ${share(dright,bright).toFixed(2)})`,
      d.q===q&&eq(d.opts,opts)&&eq(d.right,[L_])&&d.ans===ans&&share(dright,bright)>=.4,{d,bright});
    ok(`${sid} check: alone on its frame (no animation shown), no answer before the answer frame (${cf.length} frames)`,cf.length===2&&cf.every(x=>!x.hosts.some(h=>h.shown))&&af&&cf[0].f<af.f&&!cf.filter(x=>x.f<af.f).some(x=>x.cks.some(c=>c.ans)))}
  ok('ten checks on slides 6 to 11 and 14 to 17, letters B, C, A, C, B, A and C, A, B, C',CHECKS.map(c=>c[4]).join('')==='BCACBACABC'&&CHECKS.length===10);
  /* Predict now: three questions, the answers on slide 23 (A, C, B) with the anticipation guide's statements ag3, ag4 and ag5 */
  const pn=await page.evaluate(()=>[1,2,3].map(n=>{const e=document.getElementById('s23-p'+n);return e?{l:e.querySelector('.opt b').textContent,t:e.querySelector('.opt span').textContent,r:e.querySelector('.reason').textContent}:null}));
  ok(`Predict now answers on slide 23: ${pn.map(p=>p&&p.l).join(', ')} with "Hands up if you predicted this." (the guide: ag3 disagree, ag5 disagree)`,pn.map(p=>p&&p.l).join('')==='ACB'&&LESSON.ag[2][1]===0&&LESSON.ag[4][1]===0&&FR.some(x=>x.sid==='s23'&&x.text.includes('Hands up if you predicted this.')));
  /* predictions: the stage each stands on, at rest, with none of its outcome; no frame before it shows it */
  for(const [sid,f,host,stage] of PRED){const x=ofs(sid).find(y=>y.f===f),h=host&&x.hosts.find(q=>q.id===host);
    const out={s02:/8 cm/,s03:f===1?/fluorine|57 pm/:/potassium|203 pm/,s06:/nucleus to nucleus|d:/,s07:/1 to 56/,s08:/244|31 pm|colored/i,s09:/shield|block part/,s10:/joins level 3|stay at 10/,s11:/220/,s14:/Na⁺|Na\+|ion/,s15:/upside down/,s16:/6 more protons/,s17:/1140/}[sid];
    const before=ofs(sid).filter(y=>y.f<=f).map(allTxt).join(' ');
    ok(`${sid} frame ${f}: the prediction stands on ${host?host+' at '+stage:'a card, no picture'}, and no frame up to it shows its outcome`,x&&(host?h&&h.shown&&h.stage===stage:!x.hosts.some(q=>q.shown))&&!out.test(before.replace(/Predict[^|]*/g,'')),{stage:h&&h.stage})}
  /* captions: every model stage with an outer circle carries the model caption, ie1 the ion caption, the rows the scale caption (facts.js STAGES assert each) */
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
  /* the notes the brief names */
  const N=sid=>{const n=ns.find(q=>q.id===sid);return n.notes+' '+n.fnotes.join(' ')};
  ok('the Honors boxes only in slide 11\'s and slide 15\'s notes, in the reading\'s words',/A rough number for the pull/.test(N('s11'))&&/sodium 11 − 10 = 1/.test(N('s11'))&&/Two dips in period 2/.test(N('s15'))&&/2p sublevel/.test(N('s15'))&&ns.filter(n=>/A rough number for the pull|Two dips in period 2/.test(n.notes+n.fnotes.join(' '))).map(n=>n.id).join()==='s11,s15');
  ok('the bank items said aloud: r1 and r2 on slide 6, r3 on 7, r7 on 11, r9 on 15, r10 and r11 on 16, r12 to r14 on 17',[['s06',['r1','r2']],['s07',['r3']],['s11',['r7']],['s15',['r9']],['s16',['r10','r11']],['s17',['r12','r13','r14']]].every(([s,rs])=>rs.every(r=>new RegExp('\\b'+r+'\\b').test(N(s)))));
  ok('the reading\'s weMsg on slide 18',N('s18').includes(LESSON.weMsg));
  ok('slide 15\'s note on objective 3.2.1 (plan call 31); slide 17\'s retrieval question before icolor (plan call 32)',/3\.2\.1/.test(N('s15'))&&/where will the strongest color be\?/i.test(ns.find(q=>q.id==='s17').fnotes[1]));
  ok('the misconceptions in the notes: the lesson sheet\'s five and "atoms want"',['More protons and electrons make a bigger atom.','An atom has a hard surface that can be measured.','Outer electrons or neutrons do the shielding.','Down a group, extra protons push electrons outward.','A heavy metal such as iron is hardest to ionize.','An atom wants a full outer level.'].every(m=>NOTES.includes(m)));
  ok('no console errors',!errors.length,errors);
  L.save('chem-32-'+theme+'.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem 3.2 (${theme}): ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
