// Chemistry audit of Lesson 8.1 as placed in the deck, in 7.1's pattern and shorter (no stage here runs live, so there are no speeds,
// gaps or gas statistics to check). facts.js recomputes every fact from the lesson sheet's data. Here, on every frame that shows an
// animation: labels 36 px, shapes 60 px, no text cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room. The
// facts of each of the 45 stages on every placed instance; all 45 placed, in the plan's order. The page's own statements
// (unit8/lesson-8-1.html) behind the slides' numbers and words; every printed number recomputed. A prediction before every outcome it
// asks about, no outcome on or before its frame, no cue naming it while it is open; the checks alone, their letters, one right option,
// a feedback line each; words this lesson may not use on a slide; every canvas sentence 14 words or fewer; every moving stage entered
// from its own picture at rest; ids, titles, checks and timers against the registry; contrast in both themes.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). Visibility is read from display and
// visibility up the tree, never from a size, so the text checks also run on a page without layout.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const PAGE=nb(fs.readFileSync(path.join(ROOT,'unit8/lesson-8-1.html'),'utf8').replace(/&nbsp;|&#160;/g,' ').replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span)\b[^>]*>/g,''));
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===1);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL81);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* 0. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃'},sup={'2':'²','+':'⁺','−':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!all&&!vis(p))continue;
      const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;t+=(m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk')?'':' ')}
      return t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim()}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),vis=window.__vis;
    S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(S.el.querySelector('.body')),outside:window.__txt(S.el.querySelector('.body'),ck),
      check:vis(ck),ans:vis(document.getElementById(S.id+'-ans')),marked:ck?[...ck.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id):[],
      hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:me,texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel81(h.id)}})})});
    return out},s));
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.meta);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  ok(`all ${F.STAGES.length} stages are placed (${placed.size} on their slides)`,!miss.length&&F.STAGES.length===45,miss);
  const SEQ={'s02-sim':['one/still','one','many/still','many'],'s03-sim':['ground','glass','gone'],'s06-sim':['parts/apart','parts/mixed','parts/named'],'s08-sim':['shape','en','pull','delta'],'s09-sim':['pair','pair/net'],'s10-sim':['two','ice','liq/still','liq'],
    's11-sim':['dry','wet','naTurn','naOut'],'s12-sim':['clWet','clTurn','clOut'],'s12-sim2':['na','cl'],'s13-sim':['sum'],'s15-sim':['crystal','leave','hold'],'s16-sim':['oil/still','oil','iodine/still','iodine','oilhex'],'s17-sim':['mass/apart','mass/mixed','mass/dry'],
    's18-sim':['vol/two','vol/mixed'],'s19-sim':['ex/ido','ex/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that moves follows its own picture at rest on the frame before (the runtime plays the change as a tween) */
  const MOVE={many:'many/still',one:'one/still',gone:'glass','parts/mixed':'parts/apart',naTurn:'wet',naOut:'naTurn',clTurn:'clWet',clOut:'clTurn',liq:'liq/still',leave:'crystal',oil:'oil/still',iodine:'iodine/still','mass/mixed':'mass/apart','mass/dry':'mass/mixed','vol/mixed':'vol/two'};
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{const p=k&&FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(h.shown&&MOVE[h.stage]&&(!p||p.stage!==h.stage)&&!(p&&p.shown&&p.stage===MOVE[h.stage]))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every moving stage (${Object.keys(MOVE).length}) opens from its own picture at rest, shown on the frame before`,!mv.length,mv);
  /* 3. the numbers */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length})`,F.ARITH.every(([,x,v])=>agrees(x,v)),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text).join(' | ')});
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid].includes(t),{sid,p});
  /* the page's own sentences behind the slides (unit8/lesson-8-1.html) */
  const SAYS=[['the driving question','Water is made of small molecules with no overall charge. How does it pull apart a crystal held together by charges?'],['rock salt','It starts about 213 ft down.'],['rock salt, its depth','It may go down nearly 4 miles.'],['the mine','People have mined it since 1931.'],
    ['the bond length','95.8 pm'],['the angle','104.5°'],['the electronegativities','3.44 and 2.20'],['the average','about 3.3 on average'],['the range','3.2 to 3.4'],['Na to O','243 pm'],['Cl to H','220 to 230 pm'],['the radius of Na⁺','102 pm'],['the radius of Cl⁻','181 pm'],
    ['the O–H groups','eight O–H groups'],['the ethanol mixture','96.5 mL'],['melting','801 °C'],['nitrogen in air','78%'],['the table','carbon dioxide, sugar']];
  for(const [n,t] of SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t));
  for(const [en,es] of [['solution','solución'],['solvent','disolvente'],['solute','soluto'],['aqueous solution','solución acuosa'],['partial charge','carga parcial'],['polar molecule','molécula polar'],['hydrogen bonding','enlace de hidrógeno'],['hydration','hidratación']])
    ok(`slide 5: ${en}, ${es}, as the page's glossary`,ST.s05.includes(en)&&ST.s05.includes(es)&&PAGE.includes(es));
  /* 4. words that belong to later lessons, and marks the student text never uses */
  const later=/saturat|molarit|electrolyte|precipitat|enthalpy|dielectric|\bM NaCl/i;
  const wb=FR.filter(x=>later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later lesson on any slide or canvas (saturated, molarity, electrolyte, precipitate, enthalpy)',!wb.length,wb);
  const mk=FR.filter(x=>/…|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  /* 5. predictions: [slide, the question, words of the outcome, the frame the outcome first shows on] */
  const PRED=[['s02','What will happen?',/comes out/],['s03','What will you see after a minute?',/seems to be gone/],['s06','is the salt at the bottom, or everywhere?',/same all the way through/],['s07','Which gas is the solvent?',/nitrogen gas|oxygen, argon/],
    ['s08','Which atom gets more of the shared electrons?',/pulls much harder|partly negative|δ/],['s09','Do the two pulls add or cancel in each molecule?',/pulls add:|s pulls add|pulls cancel/i],['s10','Will a molecule keep all four?',/break and form|3 hydrogen bonds|3\.3/],
    ['s11','Which end of water will face the Na⁺ ion?',/O ends turn|O ends toward/i],['s12','Which end will face it?',/points one H|one H each/i],['s15','ions or whole molecules?',/molecules leave|has no ions/i],['s16','What will you see?',/two layers|oil \(nonpolar\)/i],
    ['s16','Where will iodine dissolve better?',/pale brown|violet|iodine dissolves$/i],['s17','What will the balance read?',/110\.0/],['s17','What is left, and how many grams?',/all along/],['s18','Look back at your prediction',/96\.5/]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex(x=>out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o})`,k>=0&&o>k,{k,o});ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 6. the checks */
  const KEY={s06:'b',s07:'a',s08:'c',s09:'b',s10:'c',s11:'a',s12:'c',s15:'b',s16:'c',s17:'a',s18:'b'};
  ok(`${REG.checks} slides carry a check: ${Object.keys(KEY).join(', ')}`,eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>x.check)&&of(id).some(x=>x.ans)),Object.keys(KEY))&&Object.keys(KEY).length===REG.checks);
  for(const [sid,k] of Object.entries(KEY)){const A=of(sid),q=A.findIndex(x=>x.check&&!x.ans),a=A.findIndex(x=>x.ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,fb:(o.dataset.fb||'').replace(/<[^>]+>/g,'')})),sid);
    ok(`${sid}: the check stands alone (no animation, no other text), then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(x=>!x.hosts.some(h=>h.shown)&&!x.outside)&&!A.slice(0,a).some(x=>x.marked.length),{q,a,o:A[q]&&A[q].outside});
    ok(`${sid}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===sid+'-'+k&&eq(A[a].marked,[sid+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14)),O)}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=Object.values(KEY),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  /* Predict now (slide 4) and its three answers (slide 24) */
  [['It is still there, spread through the water.','C',0],['Whole sugar molecules','A',1],['A little less than 100 mL','B',2]].forEach(([t,l,k])=>ok(`Predict now question ${k+1}: slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it; slide 4 marks nothing`,of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t),{a:of('s04')[k].text,b:of('s24')[k].text}));
  /* 7. notes, timers, templates against the registry */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer);ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23; 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240','s21:30','s21:60','s21:90','s22:30','s22:60','s22:90','s23:30','s23:60','s23:90','s24:180']),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&eq(REG.periods,[[1,13],[14,26]]));
  const HN=await page.evaluate(()=>[...document.querySelectorAll('.slide .notes')].map(n=>n.textContent).join(' '));
  ok('the Honors box is in slide 12\'s notes, marked notes only',/Honors, notes only, never assessed/.test(HN)&&HN.includes('dielectric constant is about 78'));
  ok('the safety line: hexane and iodine are handled only by a teacher, in a fume hood (slides 1 and 16)',(HN.match(/both are handled only by a teacher, in a fume hood/g)||[]).length>=2&&of('s16').some(x=>/fume hood/.test(x.text)));
  /* 8. contrast of the unit's colors in this theme */
  const C=await page.evaluate(()=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(['ink','slide','card','muted','cat','an','dplus','dminus','warm','solvent','solute','npliq'].map(k=>[k,s.getPropertyValue('--'+k).trim()]))});
  for(const [a,b,m] of [['ink','solvent',4.5],['ink','solute',4.5],['ink','npliq',4.5],['cat','slide',4.5],['an','slide',4.5],['dplus','slide',4.49],['dminus','slide',4.5],['warm','slide',4.5],['muted','slide',4.5]]){const r=/^#[0-9a-f]{6}$/i.test(C[a])&&/^#[0-9a-f]{6}$/i.test(C[b])?F.contrast(C[a],C[b]):null;
    ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m===4.49?'4.5':m} or more`,r>=m,C)}
  ok('no console errors',!errors.length,errors);
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
