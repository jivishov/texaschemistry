// Chemistry audit of Lesson 8.4 as placed in the deck, in 8.3's pattern (parts/lessons/8-3/chem.js), adapted. facts.js holds the lesson
// sheet's data and recomputes every fact from it; here the data are first checked against the lesson page itself (unit8/lesson-8-4.html:
// U2.U8's sucrose table, tea and cube, U2.soln.dissolve and its constants, window.LIVE's items, worked examples, glossary, anticipation
// guide and missions) and the slide items against the lesson sheet (workshop/lessons/8-4.md, "Item bank"). Then, on every frame that
// shows an animation: labels 36 px, shapes 60 px, no text cut, the 12 px panel margin, a zoom sub-unit, the layout inside its room, no
// label reached by a line, and the geometry of facts.js GEO (the bench's assertions, on the placed deck). The facts of each of the 41
// stages on every placed instance; all 41 placed, in the plan's order; every moving stage entered from its own picture at rest. Every
// number on every slide (text and check feedback) is on a line of facts.js NUM that recomputes, or is not a quantity (a timer, a step or
// question number, an objective code, a slide list). A prediction before every outcome it asks about, and no cue naming it while it is
// open; the checks alone, two on slide 16; their letters, one right option, a feedback line each; words this lesson may not use on a
// slide; every canvas sentence 14 words or fewer; notes, timers, Honors, safety; contrast and hue of the code in this theme.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). Visibility is read from display and
// visibility up the tree, never from a size, so the text checks also run on a page without layout. DUMP=<file> also writes each
// slide's text (for writing facts.js NUM).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees,near}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const norm=s=>nb(String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')).toLowerCase().replace(/[^a-z0-9°²³()]+/g,' ').trim();
const PAGEFILE=path.join(ROOT,'unit8/lesson-8-4.html');
const PAGE=nb(fs.readFileSync(PAGEFILE,'utf8').replace(/&nbsp;|&#160;/g,' ').replace(/<sup>2<\/sup>/g,'²').replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span|a)\b[^>]*>/g,''));
const SHEET=fs.readFileSync(path.join(ROOT,'workshop/lessons/8-4.md'),'utf8');
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===4);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});
  for(const s of [F.PANEL84,F.LINES84])await page.evaluate(s);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* A. the lesson page's own data against facts.js (the page in a second tab, by file URL) */
  const pg=await browser.newPage();await pg.goto('file://'+PAGEFILE);await pg.waitForFunction(()=>window.U2&&window.U2.U8&&window.LIVE);
  const P=await pg.evaluate(()=>{const U=U2.U8,S=U2.soln,Li=window.LIVE;
    const runs=[[250,20,0],[250,20,1],[250,40,0],[5,0,0],[5,20,0],[5,80,0],[5,20,1],[200,20,1],[225,30,1]].map(([g,T,st])=>{const r=S.dissolve(g,S.at(U.SUCROSE,T),{T,stir:!!st});return [g,T,st,r.final,r.left,r.tEnd,r.why]});
    return {SUC:{T:U.SUCROSE.T,s:U.SUCROSE.s},TEA:U.TEA,CUBE:U.CUBE,dis:S.dissolve.toString(),DP:S.dissolve.P,runs,cubeArea:[S.cubeArea(1,0.1),S.cubeArea(2,0.5),S.cubeArea(3,1),S.cubeArea(1,0.5)],
      items:Object.fromEntries(Object.entries(Li.items).map(([k,v])=>[k,{q:v.q,opts:(v.opts||[]).map(o=>[o[0],o[1]])}])),we:Object.fromEntries(Object.entries(Li.we).map(([k,v])=>[k,{ans:v.ans,tol:v.tol,q:v.q}])),
      O2:{T:U.O2.T,v:U.O2.mgL},gloss:Li.gloss,ag:Li.ag.map(a=>[a[0],a[1]]),missions:Li.missions.order.map(k=>[Li.missions.tabs[k].title,(Li.missions.tabs[k].cases||[]).length]),next:Li.next}});
  await pg.close();
  ok('the page\'s sucrose table (U2.U8.SUCROSE, g per 100 g of water, 0 to 100 °C) is facts.js\'s',eq(P.SUC.T,F.SUCROSE.T)&&eq(P.SUC.s,F.SUCROSE.s),P.SUC);
  ok('the page\'s tea (U2.U8.TEA): 5 g of sugar in 100 g of water, as facts.js',P.TEA.sugar===F.TEA&&P.TEA.water===F.BASIS,P.TEA);
  ok('the page\'s cube (U2.U8.CUBE): a 1 cm cube into 0.1 cm pieces, 60 cm² (facts.js recomputes 6 cm² × 10)',P.CUBE.edge===1&&P.CUBE.piece===0.1&&P.CUBE.unit==='cm'&&F.cube(1,10).after===60,P.CUBE);
  ok('the page\'s U2.soln.dissolve is facts.js\'s, byte for byte, with the same constants (K 0.1, stirred 4 times, doubling every 30 °C, 1% from the end)',P.dis===F.dissolve.toString()&&eq(P.DP,F.dissolve.P),P.DP);
  for(const [g,T,st,fin,left,tEnd,why] of P.runs){const r=F.dissolve(g,F.cs(T),{T,stir:!!st});
    ok(`the page's model and facts.js agree: ${g} g at ${T} °C${st?', stirred':''}: levels at ${+fin.toFixed(1)} g, ${+left.toFixed(1)} g solid, ${why}, model time ${tEnd.toFixed(1)}`,near(r.final,fin,1e-9)&&near(r.left,left,1e-9)&&near(r.tEnd,tEnd,1e-6)&&r.why===why)}
  ok('the page\'s cubeArea: 60, 96, 162 and 12 cm² for we1, we2, we3 and u84-r5, as facts.js recomputes',eq(P.cubeArea.map(c=>+c.area.toFixed(6)),[F.cube(1,10).after,F.cube(2,4).after,F.cube(3,3).after,F.cube(1,2).after]),P.cubeArea);
  const right=id=>{const o=(P.items[id]||{opts:[]}).opts.find(o=>o[1]===1);return o?o[0]:null};
  ok('the page\'s u84-r5: 12 cm², as slide 11 shows (8 cubes of 1.5 cm²)',right('u84-r5')==='12 cm²'&&F.cube(1,2).after===12,right('u84-r5'));
  ok('the page\'s u84-r6: the mass stays the same and the area becomes 5 times as large (slide 22\'s sample)',/mass stays the same; the area becomes 5 times as large/.test(right('u84-r6')||'')&&F.cube(1,5).ratio===5&&F.cube(1,5).cubes===125,right('u84-r6'));
  ok('the page\'s u84-r7: 130 g in 50 g of water at 40 °C is 260 g per 100 g, above 238.1 g (slide 19\'s notes)',/238\.1 g/.test(P.items['u84-r7'].q)&&130*100/50===260&&F.cs(40)===238.1,P.items['u84-r7'].q);
  ok('the page\'s u84-r11: 200 g at 0 °C levels off at about 179 g (slide 19\'s notes)',/179\.2 g/.test(P.items['u84-r11'].q)&&Math.round(F.cs(0))===179,P.items['u84-r11'].q);
  for(const [w,f] of [['we2',x=>agrees(F.cube(2,4).after,String(x))],['we3',x=>agrees(F.cube(3,3).after,String(x))],['we5',x=>agrees(F.W.more,String(x))],['we8',x=>agrees(F.W.we8per,String(x))],['we9',x=>agrees(F.W.we9solid,String(x))],
    ['we6',x=>near(x,10,1e-9)&&near(F.SHEET.tEnd['room:u']/4.1,10,0.05)]])
    ok(`the page's ${w} answer (${P.we[w]&&P.we[w].ans}) is what facts.js recomputes`,P.we[w]&&P.we[w].ans!=null&&f(P.we[w].ans),P.we[w]);
  ok('the page\'s missions: How much it can hold 6, Cut it finer 4, Is it fair? 4 (slide 26), as facts.js',eq(P.missions,F.MISSIONS),P.missions);
  ok('the page\'s oxygen table (U2.U8.O2, Lesson 8.3\'s): 14.62 mg/L at 0 °C and 7.56 mg/L at 30 °C, as facts.js (slide 16\'s second check)',[0,30].every(T=>P.O2.v[P.O2.T.indexOf(T)]===F.O2[T]),P.O2);
  ok('the page\'s next lesson is 8.5, on precipitates (slide 26 says "solids that form when two solutions are mixed")',/8\.5/.test(P.next.label)&&/precipitat/i.test(P.next.label),P.next);
  /* the slide items of the lesson sheet (right option in bold) and the page's reading items behind the checks */
  const SHEETR=Object.fromEntries([...SHEET.matchAll(/^- `(u84-[sr]\d+)`[^*\n]*\*\*([^*]+)\*\*/gm)].map(m=>[m[1],m[2]]));
  const ITEM={s06:'u84-r1',s07:'u84-r2',s08:'u84-r4',s09:'u84-s2',s10:'u84-s1',s11:'u84-s3',s12:'u84-s4',s15:'u84-r10',s16:'u84-s5',s16b:'u84-s6',s17:'u84-s8',s18:'u84-s7'};
  /* the right option is the bank's, or a tightening of it (its words, in order, are a subsequence of the bank's), or the plan's own
     wording (ALIAS: the bank's words, the plan's) */
  const subseq=(a,b)=>{const B=norm(b).split(' ');let j=0;return norm(a).split(' ').every(w=>{while(j<B.length&&B[j]!==w)j++;return j++<B.length})};
  const ALIAS={'u84-r2':['Its water molecules move faster, hitting the sugar more often and harder.','Its water molecules hit the sugar more often and harder.'],'u84-s4':['4','4 times'],
    'u84-s5':['Both at about 204 g; the stirred jar gets there sooner.','both near 204 g'],'u84-s6':['Gases such as oxygen dissolve less in warm water.','Oxygen dissolves less when warm.'],
    'u84-s7':['Repeats show the spread, so a real difference can be told from chance.','Repeats show the spread, so a real difference stands out.']};
  /* B. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue, every check's state */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'},sup={'2':'²','3':'³','+':'⁺','−':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!all&&!vis(p))continue;
      const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;t+=(m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk')?'':' ')}
      return t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim()}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],vis=window.__vis,body=S.el.querySelector('.body');
    const cks=[...S.el.querySelectorAll('.card.check[id$="-check"]')].filter(c=>!c.dataset.mode);
    S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(body),
      cks:Object.fromEntries(cks.map(c=>{const p=c.id.replace(/-check$/,'');return [p,{check:vis(c),ans:vis(document.getElementById(p+'-ans')),outside:window.__txt(body,c),marked:[...c.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id)}]})),
      hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:Object.assign({},me,{cur:{texts:(me.cur||{}).texts,minShape:(me.cur||{}).minShape,fits:(me.cur||{}).fits,room:(me.cur||{}).room}}),full:me,
          texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel84(h.id),lines:window.__lines84(h.id).hits}})})});
    return out},s));
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    if(h.lines.length)bad.push('lines: '+h.lines.join('; '));
    F.GEO[h.sim](h.full).filter(r=>!r[1]).forEach(r=>bad.push(r[0]+' '+JSON.stringify(r[2]||'').slice(0,200)));
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room, no label reached by a line, its geometry`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.full);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  ok(`all ${F.STAGES.length} stages are placed (${placed.size} on their slides)`,!miss.length&&F.STAGES.length===41&&placed.size===41,miss);
  const SEQ={'s02-sim':['wet','later','dry'],'s03-sim':['pour','later'],'s06-sim':['crystal','hit'],'s07-sim':['warm/still','warm'],'s08-sim':['still','stir'],'s09-sim':['same','drop/still','drop'],'s10-sim':['three'],
    's11-sim':['whole','cut2/still','cut2'],'s12-sim':['mm/still','mm','wedo'],'s13-sim':['sum','sum/blank'],'s15-sim':['tea3','axes','race','stir'],'s16-sim':['jar/still','jar','jar/stir','jar/warm'],
    's17-sim':['flaw/still','flaw','plan','end'],'s18-sim':['time','repeat'],'s19-sim':['ex/ido/still','ex/ido','ex/wedo/still','ex/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that moves follows its own picture at rest: the host's stage on the frame before is the still, and the still was shown on
     an earlier frame of the slide (a card may cover the picture between them; the change then plays as the card goes) */
  const MOVE={'towel:later':'wet','towel:dry':'later','tea:later':'pour','surface:hit':'crystal','surface:warm':'warm/still','surface:stir':'still','pieces:drop/still':'same','pieces:drop':'drop/still',
    'cube:cut2/still':'whole','cube:cut2':'cut2/still','cube:mm':'mm/still','cube:wedo':'mm','cube:sum/blank':'sum','trace:axes':'tea3','trace:race':'axes','trace:stir':'race','trace:jar':'jar/still',
    'trace:jar/stir':'jar','trace:jar/warm':'jar/stir','trace:ex/ido':'ex/ido/still','trace:ex/wedo/still':'ex/ido','trace:ex/wedo':'ex/wedo/still','fair:flaw':'flaw/still','fair:plan':'flaw','fair:end':'plan','fair:repeat':'time'};
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{const w=MOVE[h.sim+':'+h.stage];if(!h.shown||!w)return;const p=k&&FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(p&&p.stage===h.stage)return;
    const seen=of(x.sid).slice(0,x.f).some(y=>y.hosts.some(q=>q.id===h.id&&q.shown&&q.stage===w));if(!(p&&p.stage===w&&seen))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every moving stage (${Object.keys(MOVE).length}) opens from its own picture at rest, shown before it on its slide`,!mv.length,mv);
  /* 3. the numbers: the printed values recompute; every number on every slide is on a NUM line that recomputes, or is not a quantity */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length})`,F.ARITH.every(([,x,v])=>agrees(x,v)),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  const FB=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,[...S.el.querySelectorAll('.opt[data-fb]')].map(o=>o.dataset.fb.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ').trim())])));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text).join(' | ')+' | '+FB[S.id].join(' | ')});
  if(process.env.DUMP)fs.writeFileSync(process.env.DUMP,JSON.stringify({ST,CV:Object.fromEntries(ns.map(S=>[S.id,[...new Set([].concat(...of(S.id).map(cvs)))]]))},null,1));
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid].includes(t),{sid,p});
  const NOTQ=[/\b\d:\d\d\b/g,/Question \d/g,/\b8\.4\.\d\b/g,/Lesson 8\.\d\b/g,/[Pp]eriod [12]\b/g,/\b[123] fingers?\b/g,/Review: slides? \d+( to \d+)?(, \d+)*/g,/CK-12/g,/· (30|60|90) s\b/g];
  const STEP={s13:/(^|\| | )[1-5] (?=[A-Za-z])/g,s19:/(^|\| | )[1-3]\.(?=\s)/g};
  const left={};ns.forEach(S=>{let t=ST[S.id];F.NUM.filter(n=>n[0]===S.id).sort((a,b)=>b[1].length-a[1].length).forEach(n=>{t=t.split(n[1]).join(' ')});NOTQ.concat(STEP[S.id]||[]).forEach(re=>{t=t.replace(re,' ')});
    const m=[...t.matchAll(/.{0,30}\d.{0,30}/g)].map(x=>x[0]);if(m.length)left[S.id]=m});
  ok('every number on every slide (text and feedback) is on a line that recomputes, or is a timer, a step, a question number, an objective code or a slide list',!Object.keys(left).length,left);
  /* the page's own sentences behind the slides (unit8/lesson-8-4.html) */
  const SAYS=[['the 0 °C solubility','179.2 g'],['the 20 °C solubility','203.9 g'],['the 40 °C level','238.1 g'],['the solid left at 20 °C','46.1 g'],['the 34.2 g more','34.2 g'],
    ['CK-12 on stirring and grinding','only affect the rate of dissolution'],['the units','1 cm² = 10 mm × 10 mm = 100 mm²'],['the model','model units'],['the tea','5 g'],['a fair test','controlled variable']];
  for(const [n,t] of SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t));
  for(const [en,[,es]] of Object.entries(P.gloss))ok(`slide 5: ${en}, ${es}, as the page's glossary`,ST.s05.includes(en)&&ST.s05.includes(es));
  ok('slide 5: the seven words of the page\'s vocabulary, no more',Object.keys(P.gloss).length===7);
  /* 4. words that belong to later lessons, and marks the student text never uses */
  const later=/molarit|\bmolar\b|electrolyte|precipitat|enthalpy|solubility rule|\bkJ\b|\d M\b|Honors|equilibri|δ/i;
  const wb=FR.filter(x=>later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later lesson, no Honors fact and no δ mark on any slide or canvas',!wb.length,wb);
  const mk=FR.filter(x=>/\u2026|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  /* 5. predictions: [slide, the question, words of the outcome]: asked before the outcome shows, and no cue names it while it is open */
  const PRED=[['s02','Which dries first?',/open towel is dry/],['s02','lose more water, or lose it sooner?',/both are dry/],['s03','which tea still shows grains?',/grains swirl/],
    ['s06','Where can water pull particles off a sugar crystal?',/break away/],['s07','How will its molecules hit the crystal?',/more often and harder/],['s08','What happens near the surface?',/fresh water is carried/],
    ['s09','Which is gone first?',/grains are gone/],['s11','How many cubes? How much area?',/8 cubes|12 cm²/],['s12','More area than 12 cm², or less?',/60 cm²/],
    ['s15','Which glass finishes first?',/gets there first|stop at 5 g/],['s15','Now stir each glass.',/finishes sooner/],['s16','Where will its trace stop?',/46\.1 g|saturated/],
    ['s16','Will it level off higher?',/levels off sooner/],['s16','Will it level off higher, lower or the same?',/238\.1/],['s17','Is this a fair test of stirring?',/Two variables changed/],
    ['s17','Will that show which was faster?',/neither beaker has any solid left/i],['s18','Will you get exactly the same time?',/times spread/]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex((x,i)=>i>k&&out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o}), and nothing of it shows before`,k>=0&&o>k&&!A.slice(0,k+1).some(x=>out.test(all(x).replace(q,''))),{k,o,before:A.slice(0,k+1).filter(x=>out.test(all(x).replace(q,''))).map(x=>x.f)});
    ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 6. the checks: twelve, on eleven slides (slide 16 carries two); the registry counts slides */
  const KEY={s06:'b',s07:'a',s08:'c',s09:'a',s10:'c',s11:'b',s12:'a',s15:'b',s16:'a',s16b:'c',s17:'b',s18:'a'};
  const CS=[...new Set(Object.keys(KEY).map(k=>k.slice(0,3)))];
  ok(`${REG.checks} slides carry a check (${CS.join(', ')}), ${Object.keys(KEY).length} checks`,eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>Object.values(x.cks).some(c=>c.check))&&of(id).some(x=>Object.values(x.cks).some(c=>c.ans))),CS)&&CS.length===REG.checks);
  const HN=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,S.el.querySelector('.notes').textContent+' '+S.frames.map(f=>f.note||'').join(' ')])));
  for(const [p,k] of Object.entries(KEY)){const sid=p.slice(0,3),A=of(sid),c=x=>x.cks[p]||{},q=A.findIndex(x=>c(x).check&&!c(x).ans),a=A.findIndex(x=>c(x).ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,t:window.__txt(o.querySelector('span'),null,true),fb:(o.dataset.fb||'').replace(/<[^>]+>/g,'')})),p);
    const alone=x=>!c(x).outside&&!x.hosts.some(h=>h.shown)&&Object.entries(x.cks).every(([o,v])=>o===p||!v.check);
    ok(`${p}: the check stands alone (no animation, no other text, no other check), then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(alone)&&!A.slice(0,a).some(x=>c(x).marked.length),{q,a,o:A[q]&&c(A[q]).outside});
    ok(`${p}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===p+'-'+k&&a>=0&&eq(c(A[a]).marked,[p+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14))&&/^Right\./.test(O.find(o=>o.ok==='1').fb),O);
    const it=ITEM[p],want=SHEETR[it]||right(it),r=O.find(o=>o.ok==='1');
    ok(`${p}: the right option is the lesson sheet's for ${it} ("${want}"), or a tightening of it${ALIAS[it]?', as the plan words it':''}; the notes name ${it}`,want&&r&&(norm(r.t)===norm(want)||subseq(r.t,want)||ALIAS[it]&&norm(ALIAS[it][0])===norm(want)&&norm(ALIAS[it][1])===norm(r.t))&&HN[sid].includes(it),{deck:r&&r.t,sheet:want})}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=Object.values(KEY),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  /* Predict now (slide 4) and its three answers (slide 24): the page's anticipation statements ag1, ag2, ag5, each one the page disagrees with */
  [['Yes, far more.','B',0,0],['No. The same amount, but sooner.','A',1,1],['No. Two variables changed.','C',2,4]].forEach(([t,l,k,g])=>ok(`Predict now question ${k+1} (the page's ag${g+1}, "${P.ag[g][0]}"): slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it`,
    of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t)&&P.ag[g][1]===0,{a:of('s04')[k].text,b:of('s24')[k].text}));
  ok('slide 4 marks nothing; its options only highlight (pick mode)',of('s04').every(x=>!Object.values(x.cks).some(c=>c.marked.length))&&await page.evaluate(()=>[...document.querySelectorAll('#s04 .check')].every(c=>c.dataset.mode==='pick')));
  /* 7. notes, timers, Honors, safety */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer);
  ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23 (slide 20\'s routine); 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240'].concat(...['s21','s22','s23'].map(s=>[30,60,90].map(t=>s+':'+t)),['s24:180'])),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&ns.length===26&&eq(REG.periods,[[1,13],[14,26]]));
  ok('the Honors box is in slide 16\'s notes only, marked notes only, never assessed (slide 1\'s notes only point to it)',/Honors, notes only, never assessed/.test(HN.s16)&&/leaving and returning balance/.test(HN.s16)
    &&/Honors box .* is in slide 16's notes only/.test(HN.s01)&&Object.entries(HN).filter(([k,v])=>k!=='s16'&&k!=='s01'&&/Honors/.test(v)).length===0&&Object.entries(HN).filter(([k,v])=>k!=='s16'&&k!=='s01'&&/Why a powder dissolves faster/.test(v)).length===0);
  ok('the safety line (nothing in the lab is ever tasted; hot water burns) on slides 1, 3, 7 and 17',['s01','s03','s07','s17'].every(s=>HN[s].includes('nothing is ever tasted')&&HN[s].includes('Hot water burns')));
  ok('the reading items said in notes: u84-r3 (slide 9), r5 (slide 11), r6 (slide 22), r8 and r9 (slide 17), r12 (slide 16), r7 and r11 (slide 19)',
    HN.s09.includes('u84-r3')&&HN.s11.includes('u84-r5')&&HN.s22.includes('u84-r6')&&HN.s17.includes('u84-r8')&&HN.s17.includes('u84-r9')&&HN.s16.includes('u84-r12')&&HN.s19.includes('u84-r7')&&HN.s19.includes('u84-r11'),'');
  /* 8. contrast and hue of the code in this theme */
  const TK=['ink','slide','card','muted','cat','an','dplus','dminus','warm','temp','e','accent','solvent','solute','area','cut','t0','t20','t80','j20','j40','j30','tea'];
  const C=await page.evaluate(TK=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(TK.map(k=>[k,s.getPropertyValue('--'+k).trim().toLowerCase()]))},TK);
  const cr=(a,b)=>/^#[0-9a-f]{6}$/.test(C[a])&&/^#[0-9a-f]{6}$/.test(C[b])?F.contrast(C[a],C[b]):null;
  const TINT=['area','t0','t20','t80','j20','j40','j30'];
  for(const [a,b,m] of [['ink','solvent',4.5],['ink','solute',4.5],['ink','cut',7],['ink','tea',4.5],['warm','slide',4.5],['temp','slide',4.5],['muted','slide',4.5],['warm','card',4.5],['temp','card',4.5],
    ['slide','warm',4.5],['slide','temp',4.5],['slide','area',4.5],...TINT.map(k=>[k,'slide',4.5]),...TINT.map(k=>[k,'card',4.5])]){const r=cr(a,b);
    ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m} or more`,r>=m,C)}
  const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let H=0;if(d){H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(H<0)H+=360}return H};
  for(const k of TINT){const d=['cat','an','dplus','dminus','temp','warm','e','accent','muted','solute'].map(o=>{let x=Math.abs(hue(C[k])-hue(C[o]));return [o,Math.min(x,360-x)]}).sort((a,b)=>a[1]-b[1])[0];
    ok(`${theme}: --${k} is not the hue of a code token (nearest --${d[0]}, ${d[1].toFixed(0)}°, 15° or more)`,d[1]>=15,C)}
  /* 9. the text on screen at full size, every frame, after it settles (review 01, fixes 1 and 3; the audits stay as they are):
     (a) a .stack shows at most one visible line (opacity product over 0.05, not display:none, not visibility:hidden);
     (b) no two visible text blocks that are not nested overlap by more than 4 × 4 canvas px (each element with its own text, by its line
         boxes; superscripts and subscripts are left out, supgap covers them, and so are list markers: .k, an option's letter, ::marker);
     (c) no line box starts with a bare unit, ends with "per", or ends with a blank whose unit starts the next line. */
  await page.evaluate(()=>{window.__guard84=()=>{
    const S=document.querySelector('.slide.current'),k=document.getElementById('stage').getBoundingClientRect().width/1600,res={stack:[],ov:[],brk:[],n:{stack:0,blocks:0,lines:0}};
    const op=e=>{let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none')return 0;o*=+cs.opacity}return o};
    const shown=e=>e.isConnected&&!e.closest('.notes,script,style,svg,.zoomed')&&getComputedStyle(e).visibility==='visible'&&op(e)>.05;
    const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    const name=e=>(e.id||(e.closest('[id]')||{}).id||'')+'>'+e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:'')+' "'+e.textContent.replace(/\s+/g,' ').trim().slice(0,44)+'"';
    const MARK='sup,sub,.k,.opt>b';
    /* (a) */
    for(const s of S.querySelectorAll('.stack')){if(!shown(s))continue;res.n.stack++;
      const on=[...s.children].filter(c=>!c.matches('.sim')&&shown(c)&&c.textContent.trim()&&c.getClientRects().length);if(on.length>1)res.stack.push(name(s)+': '+on.map(name).join(' + '))}
    /* (b) */
    const dsp=e=>getComputedStyle(e).display,TB=new Set();
    for(const e of S.querySelectorAll('*')){if(!own(e)||e.matches(MARK)||e.closest('sup,sub')||!shown(e))continue;let b=e;while(b!==S&&/^(inline|contents)$/.test(dsp(b)))b=b.parentElement;if(!b.matches(MARK))TB.add(b)}
    const B=[];for(const e of TB){const R=[...e.getClientRects()].filter(r=>r.width>1&&r.height>1);if(R.length)B.push({e,R})}
    res.n.blocks=B.length;
    for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.e.contains(b.e)||b.e.contains(a.e))continue;
      for(const r of a.R)for(const q of b.R){const ix=(Math.min(r.right,q.right)-Math.max(r.left,q.left))/k,iy=(Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top))/k;
        if(ix>4&&iy>4){res.ov.push(name(a.e)+' ∩ '+name(b.e)+' ('+Math.round(ix)+' × '+Math.round(iy)+' px)');break}}}
    /* (c) each block's line boxes, from its words and its inline blocks (a blank is "____") */
    const UNIT=/^(g|mg|kg|cm|mm|mL|L|mg\/L|g\/mL|°C|min)[.,;:?!)]*$/;
    for(const e of S.querySelectorAll('*')){if(/^(inline|contents|none)$/.test(dsp(e))||e.matches('sup,sub,.gap,svg,canvas')||!shown(e))continue;
      const T=[];const walk=n=>{for(const c of n.childNodes){if(c.nodeType===3){const re=/\S+/g;let m;while((m=re.exec(c.textContent))){const g=document.createRange();g.setStart(c,m.index);g.setEnd(c,m.index+m[0].length);const q=[...g.getClientRects()].filter(r=>r.width>0);if(q.length)T.push({w:m[0],r:q[0]})}}
        else if(c.nodeType===1){if(c.matches('sup,sub,script,style,svg,.notes')||!shown(c))continue;const d=dsp(c);if(d==='inline'||d==='contents')walk(c);else if(/^inline-/.test(d)){const r=c.getBoundingClientRect();if(r.width>0)T.push({w:c.matches('.gap')?'____':c.textContent.replace(/\s+/g,' ').trim().replace(/\s/g,'_')||'____',r})}}}};
      walk(e);if(T.length<2)continue;const lines=[];/* a block of one word (a unit badge such as the legend's "g") has no line break */
      T.forEach(t=>{const l=lines.find(L=>Math.min(L.b,t.r.bottom)-Math.max(L.t,t.r.top)>.5*Math.min(L.b-L.t,t.r.height));if(l){l.w.push(t);l.t=Math.min(l.t,t.r.top);l.b=Math.max(l.b,t.r.bottom)}else lines.push({t:t.r.top,b:t.r.bottom,w:[t]})});
      lines.sort((a,b)=>a.t-b.t);lines.forEach(l=>l.w.sort((a,b)=>a.r.left-b.r.left));res.n.lines+=lines.length;
      lines.forEach((l,i)=>{const f=l.w[0].w,z=l.w[l.w.length-1].w,nx=lines[i+1];
        if(UNIT.test(f))res.brk.push(name(e)+': a line starts with the bare unit "'+f+'"');
        if(/^per$/.test(z))res.brk.push(name(e)+': a line ends with "per"');
        if(/^_+$/.test(z)&&nx&&UNIT.test(nx.w[0].w))res.brk.push(name(e)+': a line ends with a blank whose unit "'+nx.w[0].w+'" starts the next line')})}
    return res}});
  const GU={stack:[],ov:[],brk:[]},GN={frames:0,stack:0,blocks:0,lines:0};
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s].nf;f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,120);const r=await page.evaluate(()=>window.__guard84());GN.frames++;
    for(const k of ['stack','blocks','lines'])GN[k]+=r.n[k];for(const k of ['stack','ov','brk'])r[k].forEach(x=>GU[k].push(`${ns[s].id} f${f}: ${x}`))}
  if(process.env.GUARD)fs.writeFileSync(process.env.GUARD,JSON.stringify({n:GN,flags:GU},null,1));
  ok(`every .stack shows at most one visible line (${GN.stack} stack-frames on ${GN.frames} frames)`,!GU.stack.length,GU.stack);
  ok(`no two visible text blocks that are not nested overlap by more than 4 × 4 px (${GN.blocks} block-frames; sub, sup and list markers left out)`,!GU.ov.length,GU.ov);
  ok(`no line box starts with a bare unit, ends with "per", or ends with a blank whose unit starts the next line (${GN.lines} line boxes)`,!GU.brk.length,GU.brk);
  ok('no console errors',!errors.length,errors);
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
