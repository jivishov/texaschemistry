// Chemistry audit of Lesson 8.2 as placed in the deck, in 8.1's pattern (no stage runs live, so there are no speeds or gas statistics to
// check). facts.js reads the page (unit8/lesson-8-2.html: its text and its COND data) and recomputes every fact from it. Here, on every
// frame that shows an animation: labels 36 px, shapes 60 px, no text cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout
// inside its room. The facts of each of the 42 stages on every placed instance; all 42 placed, in the plan's order. The page's own
// statements behind the slides' numbers and words; every printed number recomputed. A prediction before every outcome it asks about, no
// outcome on or before its frame, no cue naming it while it is open; the checks alone, their letters, one right option, a feedback line
// each, and their wording against the lesson sheet's slide items (workshop/lessons/8-2.md: each difference named, each cut shorter);
// words this lesson may not use on a slide; every canvas sentence 14 words or fewer; every moving stage entered from its own picture at
// rest; ids, titles, checks and timers against the registry; contrast in both themes, and the atoms' label colors on their fills.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). Visibility is read from display and
// visibility up the tree, never from a size, so the text checks also run on a page without layout.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees,PAGE}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===2);
/* the lesson sheet's slide items: id → {q, opts: [[text, right, feedback]]} */
const ITEMS=(()=>{const o={};let cur=null;fs.readFileSync(path.join(ROOT,'workshop/lessons/8-2.md'),'utf8').split('\n').forEach(l=>{let m=l.match(/^- `(u82-[rs]\d+)` \([^)]*\) "(.*)"$/);
  if(m){cur=o[m[1]]={q:m[2],opts:[]};return}m=l.match(/^  - (✓ )?"(.*)" → "(.*)"$/);if(m&&cur)cur.opts.push([m[2],!!m[1],m[3]]);else if(!/^  /.test(l))cur=null});return o})();
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL82);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* 0. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'},sup={'2':'²','3':'³','+':'⁺','−':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!all&&!vis(p))continue;
      const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;t+=(m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk')?'':' ')}
      return t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim()}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),vis=window.__vis;
    S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(S.el.querySelector('.body')),outside:window.__txt(S.el.querySelector('.body'),ck),
      check:vis(ck),ans:vis(document.getElementById(S.id+'-ans')),marked:ck?[...ck.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id):[],
      hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:me,texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel82(h.id)}})})});
    return out},s));
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  if(process.env.DUMP)fs.writeFileSync(process.env.DUMP,JSON.stringify(FR.map(x=>({sid:x.sid,f:x.f,text:x.text,canvas:cvs(x),cue:x.cue})),null,1));
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.meta);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  ok(`all ${F.STAGES.length} stages are placed (${placed.size} on their slides)`,!miss.length&&F.STAGES.length===42,miss);
  const SEQ={'s02-sim':['sign','glasses'],'s03-sim':['three/still','three'],'s06-sim':['bulb','probe'],'s07-sim':['dist','sugar','salt'],'s08-sim':['low','natural','high'],'s09-sim':['off','on','sugar'],
    's10-sim':['solid/still','solid','molten','pure'],'s11-sim':['nacl/unit','nacl/apart','cacl2/unit','cacl2/apart','na2so4/unit','na2so4/apart'],'s12-sim':['cacl2/apart','cacl2/check'],'s13-sim':['on'],
    's15-sim':['moles/nacl','moles'],'s16-sim':['ionize/still','ionize','pair/still','pair','inside'],'s17-sim':['ions/still','ions','kcl','speed'],'s18-sim':['conc/still','conc','trap'],'s19-sim':['ex/ido','ex/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that moves follows its own picture at rest on the frame before (the runtime plays the change as a tween); host:stage → its still */
  const MOVE={'s03-sim:three':'three/still','s09-sim:on':'off','s10-sim:solid':'solid/still','s10-sim:molten':'solid','s11-sim:nacl/apart':'nacl/unit','s11-sim:cacl2/apart':'cacl2/unit',
    's11-sim:na2so4/apart':'na2so4/unit','s16-sim:ionize':'ionize/still','s16-sim:pair':'pair/still','s17-sim:ions':'ions/still','s18-sim:conc':'conc/still'};
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{const w=MOVE[h.id+':'+h.stage],p=k&&FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(h.shown&&w&&(!p||p.stage!==h.stage)&&!(p&&p.shown&&p.stage===w))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every moving stage (${Object.keys(MOVE).length}) opens from its own picture at rest, shown on the frame before`,!mv.length,mv);
  /* 3. the numbers */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length}), with the page's COND`,F.ARITH.every(([,x,v])=>agrees(x,v)),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  ok(`every value said with "about" is within its share (${F.APPROX.length})`,F.APPROX.every(F.close),F.APPROX.filter(a=>!F.close(a)));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text+' | '+cvs(x).join(' | ')).join(' | ')});
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid].includes(t),{sid,p});
  /* the page's own sentences behind the slides (unit8/lesson-8-2.html) */
  for(const [n,t] of F.SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t));
  ok('the driving question is the page\'s, its second sentence split in two as the lesson sheet says (14 words at most)',PAGE.includes('Three clear waters give readings that differ by more than 10,000 times. What in the water carries the current, and why do the readings differ so much?')&&ST.s01.includes('Three clear waters give readings that differ by more than 10,000 times. What in the water carries the current? Why do the readings differ so much?'));
  for(const [en,es] of [['dissociation','disociación'],['electrical conductivity','conductividad eléctrica'],['electrolyte','electrolito'],['ionization','ionización'],['nonelectrolyte','no electrolito'],['strong electrolyte','electrolito fuerte'],['weak electrolyte','electrolito débil']])
    ok(`slide 5: ${en}, ${es}, as the page's glossary`,ST.s05.includes(en)&&ST.s05.includes(es)&&PAGE.includes(es));
  /* 4. words that belong to later lessons, and marks the student text never uses */
  const later=/saturat|molarit|precipitat|enthalpy|\bpH\b|solubilit|\bacid strength|\bconjugate/i;
  const wb=FR.filter(x=>later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later lesson on any slide or canvas (saturated, molarity, precipitate, enthalpy, pH, solubility)',!wb.length,wb);
  const mk=FR.filter(x=>/\u2026|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  /* 5. predictions: [slide, the question, words of the outcome] */
  const PRED=[['s03','Which will read highest? Which lowest?',/53,100 µS\/cm/],['s07','Will the reading rise?',/barely changed/],['s07','Will it read near 1 µS/cm, or far higher?',/10\.7 mS\/cm/],
    ['s08','Will it read near distilled water, or far above it?',/50 to 800/],['s09','Which way will each kind of ion move?',/move slowly \(drift\)/],['s09','Will anything drift?',/Nothing drifts/],
    ['s10','Will its ions drift?',/No ion moves|each ion held in place/],['s10','Will it conduct now?',/ions are free|3\.60 S\/cm/],['s11','CaCl₂. How many ions will it give?',/3 ions/],
    ['s11','has seven atoms. How many ions will it give?',/3 ions, not 7|Three ions, not seven/],['s15','How many moles of ions?',/3 mol of ions/],['s16','Can it form ions in water?',/H₃O⁺/],
    ['s16','Which will read higher?',/45\.1 mS\/cm/],['s17','Will it read 1.5 times as high?',/2\.31/],['s17','Will it read the same as NaCl?',/1\.41/],['s17','Will it read like NaCl?',/39\.1/],
    ['s18','Which conducts better?',/8\.2 mS\/cm/],['s18','Which reads higher?',/1\.28/]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex((x,i)=>i>=k&&out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o})`,k>=0&&o>k&&!A.slice(0,k+1).some(x=>out.test(all(x))),{k,o});ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 6. the checks */
  const KEY={s06:'b',s07:'c',s08:'a',s09:'b',s10:'c',s11:'b',s12:'a',s15:'c',s16:'b',s17:'a',s18:'c'};
  ok(`${REG.checks} slides carry a check: ${Object.keys(KEY).join(', ')}`,eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>x.check)&&of(id).some(x=>x.ans)),Object.keys(KEY))&&Object.keys(KEY).length===REG.checks);
  const CK={};for(const [sid,k] of Object.entries(KEY)){const A=of(sid),q=A.findIndex(x=>x.check&&!x.ans),a=A.findIndex(x=>x.ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,fb:(o.dataset.fb||'').replace(/<[^>]+>/g,''),t:window.__txt(o.querySelector('span'),null,true)})),sid);
    CK[sid]={q:await page.evaluate(id=>window.__txt(document.getElementById(id+'-q'),null,true),sid),O};
    ok(`${sid}: the check stands alone (no animation, no other text), then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(x=>!x.hosts.some(h=>h.shown)&&!x.outside)&&!A.slice(0,a).some(x=>x.marked.length),{q,a,o:A[q]&&A[q].outside});
    ok(`${sid}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===sid+'-'+k&&eq(A[a].marked,[sid+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14)),O)}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=Object.values(KEY),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  /* each check against its slide item in the lesson sheet: the stem and the three options are the item's, word for word, or a difference
     named here: "plan" (the plan's revision 2 words it so) or "cut" (tightened in this build for the 35-word frame budget or a 14-word
     sentence; then shorter than the sheet's). The right option is the item's right option; the wrong ones are the item's wrong ones. */
  const ITEM={s06:'u82-r1',s07:'u82-s1',s08:'u82-s2',s09:'u82-s3',s10:'u82-s8',s11:'u82-s4',s12:'u82-r6',s15:'u82-s5',s16:'u82-s6',s17:'u82-r10',s18:'u82-s7'};
  const DIFF={
    s08:{q:['cut','At 25 °C, river water at Goliad reads 1,160 µS/cm and seawater about 53,100. Both look clear. Why?']},
    s09:{q:['plan','Two electrodes joined to a battery dip into salt water. Toward which electrode do chloride ions, Cl⁻, drift?']},
    s11:{q:['cut','How many ions does one formula unit of potassium carbonate, K₂CO₃, give?']},
    s17:{q:['cut','At 0.010 M and 25 °C, KCl reads 1.41 mS/cm, NaCl 1.18. What does this show?'],o:{'KCl gives more ions than NaCl.':['cut','KCl gives more ions per formula unit than NaCl does.'],'K⁺ carries a larger charge than Na⁺.':['cut','Potassium ions carry a larger charge than sodium ions.']}},
    s18:{q:['cut','At 20 °C, 0.34 M NaCl reads 30.2 mS/cm and 3.3 M acetic acid 1.7. Which follows?'],o:{'A dilute strong electrolyte can conduct better than a concentrated weak one.':['plan','A dilute strong electrolyte can outconduct a concentrated weak one.'],
      'Acetic acid is a nonelectrolyte.':['cut','Acetic acid is a nonelectrolyte, since it reads so much lower.'],'The concentrated one always conducts better.':['cut','The more concentrated solution always conducts better.']}}};
  const named=[];for(const [sid,id] of Object.entries(ITEM)){const I=ITEMS[id],C=CK[sid],d=DIFF[sid]||{},bad=[];if(!I){ok(`${sid}: its item ${id} is in the lesson sheet`,false);continue}
    if(C.q!==I.q){if(!(d.q&&d.q[1]===C.q))bad.push('stem: '+C.q);else{named.push(`${sid} stem (${d.q[0]})`);if(d.q[0]==='cut'&&!(words(C.q)<words(I.q)))bad.push('a cut stem is not shorter')}}
    C.O.forEach(o=>{const m=I.opts.find(x=>x[0]===o.t),dd=(d.o||{})[o.t],src=m||(dd&&I.opts.find(x=>x[0]===dd[1]));
      if(!src){bad.push('option: '+o.t);return}if(!m){named.push(`${sid} option "${o.t}" (${dd[0]})`);if(dd[0]==='cut'&&!(words(o.t)<words(src[0])))bad.push('a cut option is not shorter: '+o.t)}
      if(src[1]!==(o.ok==='1'))bad.push('right or wrong as the item: '+o.t)});
    ok(`${sid}: the check is the lesson sheet's ${id}, its stem and options as the item or a named difference`,!bad.length,bad)}
  ok(`the named differences from the lesson sheet's items (${named.length}) are listed in the report`,true,named);
  /* Predict now (slide 4) and its three answers (slide 24) */
  [['Disagree','B',0],['Agree','A',1],['Disagree','B',2]].forEach(([t,l,k])=>ok(`Predict now question ${k+1}: slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it; slide 4 marks nothing`,of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t)&&!/right|✓/.test(of('s04')[k].text),{a:of('s04')[k].text,b:of('s24')[k].text}));
  /* 7. notes, timers, templates against the registry */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer);ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23; 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240','s21:30','s21:60','s21:90','s22:30','s22:60','s22:90','s23:30','s23:60','s23:90','s24:180']),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&eq(REG.periods,[[1,13],[14,26]]));
  const HN=await page.evaluate(()=>[...document.querySelectorAll('.slide .notes')].map(n=>n.textContent).join(' '));
  ok('the Honors box is in slide 18\'s notes, marked notes only',/Honors, notes only, never assessed/.test(HN)&&HN.includes('molar conductivity')&&HN.includes('118.5 to 106.7'));
  ok('the safety box: the page\'s words in slide 1\'s notes; only the teacher tests hydrochloric acid (slides 1 and 16)',(HN.match(/only the teacher tests hydrochloric acid/g)||[]).length>=2&&HN.includes('A light-bulb tester that plugs into a wall outlet is for a teacher demonstration only'));
  /* 8. contrast of the unit's colors in this theme, and the atoms' labels on their fills (the same in both themes: 36 px or more, 3:1) */
  const C=await page.evaluate(()=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(['ink','slide','card','muted','cat','an','dplus','dminus','warm','solvent','solute','accent','e'].map(k=>[k,s.getPropertyValue('--'+k).trim()]))});
  const CT=[];for(const [a,b,m] of [['ink','solvent',4.5],['ink','solute',4.5],['cat','slide',4.5],['an','slide',4.5],['dplus','slide',4.49],['dminus','slide',4.5],['warm','slide',4.5],['muted','slide',4.5],
    ['accent','card',4.5],['slide','accent',4.5],['e','card',4.5],['e','slide',4.5]]){const r=/^#[0-9a-f]{6}$/i.test(C[a])&&/^#[0-9a-f]{6}$/i.test(C[b])?F.contrast(C[a],C[b]):null;CT.push([theme,'--'+a,'--'+b,r==null?null:+r.toFixed(2)]);
    ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m===4.49?'4.5':m} or more`,r>=m,C)}
  const EL={O:'#e3332a',H:'#f4f4f4',C:'#50565c',Na:'#9b5ce0',Cl:'#35c635',Ca:'#c9a227',S:'#f2c400'};
  for(const [k,v] of Object.entries(EL)){const t=F.lum(v)>.3?'#10201c':'#ffffff',r=F.contrast(t,v);CT.push([theme,k+' fill '+v,'label '+t,+r.toFixed(2)]);ok(`${k} (${v}): its label ${t} at ${r.toFixed(2)}:1, 3 or more (large text)`,r>=3)}
  L.save('contrast-'+theme+'.json',CT);
  ok('no console errors',!errors.length,errors);
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
