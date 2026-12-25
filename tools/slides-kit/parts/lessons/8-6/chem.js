// Chemistry audit of Lesson 8.6 as placed in the deck, in 8.3's pattern (parts/lessons/8-3/chem.js), adapted. facts.js holds the lesson
// sheet's data and recomputes every fact from it; here the data are first checked against the lesson page itself (unit8/lesson-8-6.html:
// window.LIVE's items, worked examples, glossary, anticipation guide and missions, and the reading's text) and the slide items against
// the lesson sheet (workshop/lessons/8-6.md, "Item bank"). Then, on every frame that shows an animation: labels 36 px, shapes 60 px, no
// text cut, the 12 px panel margin, a zoom sub-unit, the layout inside its room, no label reached by a line. The facts of each of the 46
// stages on every placed instance; all 46 placed, in the plan's order; every moving stage entered from its own picture at rest. Every
// number on every slide (text and check feedback) is on a line of facts.js NUM that recomputes, or is not a quantity (a timer, a step or
// question number, an objective code, a slide list). A prediction before every outcome it asks about, and no cue naming it while it is
// open; the twelve checks alone, or beside the flask on slide 11; their letters, one right option, a feedback line each; words this
// lesson may not use on a slide; every canvas sentence 14 words or fewer; 35 words of prose a frame at most (model captions and checks
// apart), 30 words a check at most; notes, timers, Honors, safety; contrast and hue of the code in this theme.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). Visibility is read from display and
// visibility up the tree, never from a size, so the text checks also run on a page without layout. DUMP=<file> writes each slide's text
// (for NUM) and each frame's word counts.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees,near}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const norm=s=>nb(String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')).toLowerCase().replace(/[^a-z0-9°₀-₉()]+/g,' ').trim();
const PAGEFILE=path.join(ROOT,'unit8/lesson-8-6.html');
const PAGE=nb(fs.readFileSync(PAGEFILE,'utf8').replace(/&nbsp;|&#160;/g,' ').replace(/&#x27;/g,"'").replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span)\b[^>]*>/g,''));
const SHEET=fs.readFileSync(path.join(ROOT,'workshop/lessons/8-6.md'),'utf8');
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===6);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});
  for(const s of [F.PANEL86,F.LINES86])await page.evaluate(s);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* A. the lesson page's own data against facts.js (the page in a second tab, by file URL) */
  const pg=await browser.newPage();await pg.goto('file://'+PAGEFILE);await pg.waitForFunction(()=>window.LIVE&&window.LIVE.items);
  const P=await pg.evaluate(()=>{const Li=window.LIVE;
    return {items:Object.fromEntries(Object.entries(Li.items).map(([k,v])=>[k,{q:v.q,opts:(v.opts||[]).map(o=>[o[0],o[1],o[2]])}])),we:Object.fromEntries(Object.entries(Li.we).map(([k,v])=>[k,{ans:v.ans,q:v.q,steps:v.steps,wex:v.wex}])),
      gloss:Li.gloss,ag:Li.ag.map(a=>[a[0],a[1]]),missions:Li.missions.order.map(k=>[Li.missions.tabs[k].title,(Li.missions.tabs[k].cases||[]).length]),obj:Object.keys(Li.obj)}});
  await pg.close();
  const right=id=>{const o=(P.items[id]||{opts:[]}).opts.find(o=>o[1]===1);return o?o[0]:null};
  /* the page's reading items: their right options are what facts.js recomputes */
  const RI=[['u86-r2','0.200 M',F.sf3(2.98/F.MM.KCl/0.2000)===0.2],['u86-r5','0.979 M',F.sf3(F.KG.mol/1.021)===F.KG.M],['u86-r6','0.60 M',near(F.ion(0.20,3),0.60,1e-9)],
    ['u86-r7','0.20 M',near(F.ions(0.050,[3,1]),0.20,1e-9)],['u86-r9','0.150 M',near(0.600*50.0/200.0,0.150,1e-9)],['u86-r10','3.00 mg/L',near(100*3.00/100.0,3.00,1e-9)],
    ['u86-r12','500.0 mL of 0.300 M',near(0.300*0.5000,0.150,1e-9)&&[0.400*0.2500,0.120*1.000,1.25*0.1000].every(x=>x<0.150)]];
  for(const [id,t,p] of RI)ok(`the page's ${id}: "${t}", as facts.js recomputes`,(right(id)||'').startsWith(t)&&p,right(id));
  /* the page's worked examples: their answers recompute; the ones the slides work are the deck's */
  const WEA=[['we2',0.0420/0.3000,'0.140'],['we3',0.0150/0.0750,'0.200'],['we5',9.01/F.MM.glucose/0.2500,'0.200'],['we6',3.55/F.MM.Na2SO4/0.1000,'0.250'],['we9',0.100*0.0500*F.MM.FeSO4_7H2O,'1.39'],
    ['we11',F.ion(0.150,3),'0.450'],['we12',F.ions(0.120,[2,1]),'0.360'],['we14',F.W.ido,'50.0'],['we15',F.W.wedoB,'0.00400']];
  for(const [w,x,v] of WEA){const a=P.we[w]&&P.we[w].ans;ok(`the page's ${w}: its answer ${a!=null?a:'(a watched example: its result line)'} is ${v}, as facts.js recomputes`,agrees(x,v)&&(a==null?JSON.stringify(P.we[w]||'').includes(v):agrees(a,v)),P.we[w]&&{ans:a,q:P.we[w].q})}
  for(const [w,v] of [['we1','0.500 M'],['we4','0.400 M'],['we7','3.79 g'],['we8','3.08 g'],['we10','0.75 M'],['we13','0.100 M']])ok(`the page's ${w} (watch) gives ${v}`,JSON.stringify(P.we[w]||'').replace(/<[^>]+>/g,'').replace(/\\u00a0|\u00a0/g,' ').includes(v),P.we[w]&&P.we[w].q);
  ok('the page\'s missions: Make the standard 6, Molarity 4, Dilutions 4 (slide 26)',eq(P.missions,[['Make the standard',6],['Molarity',4],['Dilutions',4]]),P.missions);
  ok('the page\'s objectives: 8.6.1 to 8.6.4, as the registry\'s matrix',eq(P.obj,REG.matrix),P.obj);
  /* the slide items of the lesson sheet (right option in bold) and the page's reading items behind the checks: [prefix, slide, key, item,
     the stage beside a side check] */
  const SHEETR=Object.fromEntries([...SHEET.matchAll(/^- `(u86-[sr]\d+)`[^*\n]*\*\*([^*]+)\*\*/gm)].map(m=>[m[1],m[2]]));
  const CHK=[['s06','s06','b','u86-r1'],['s07','s07','a','u86-s1'],['s08','s08','c','u86-r2'],['s09','s09','a','u86-s2'],['s10','s10','c','u86-r3'],['s11','s11','b','u86-s3','near'],['s11k','s11','c','u86-s4'],
    ['s12','s12','b','u86-r4'],['s15','s15','a','u86-s5'],['s16','s16','c','u86-s6'],['s17','s17','a','u86-s7'],['s18','s18','b','u86-s8']];
  /* the right option is the bank's, or a tightening of it (its words, in order, are a subsequence of the bank's), or the plan's own
     wording (ALIAS: the bank's words, the plan's) */
  const subseq=(a,b)=>{const B=norm(b).split(' ');let j=0;return norm(a).split(' ').every(w=>{while(j<B.length&&B[j]!==w)j++;return j++<B.length})};
  const ALIAS={'u86-r1':['Each liter of the solution holds 0.50 mol of glucose.','0.50 mol in each liter of solution']};
  /* B. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'},sup={'2':'²','3':'³','+':'⁺','−':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip(p))continue;if(!all&&!vis(p))continue;
      const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;t+=(m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk')?'':' ')}
      return t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim()}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],cks=[...S.el.querySelectorAll('.card.check[id$="-check"]')],sd=document.getElementById(S.id+'-side'),vis=window.__vis;
    const inCk=p=>cks.some(c=>c.contains(p)),cap=p=>!!p.closest('.simcap'),
      notProse=p=>inCk(p)||!!p.closest('.ptrow,.simcap,.tbl,ol.frames,.bank,.rail,.chips,.legend,.wcard,.tag,.timer,.scale,.mission,.lsw');
    S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body');
      out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(body),outside:window.__txt(body,p=>inCk(p)||cap(p)),prose:window.__txt(body,notProse),
        checks:Object.fromEntries(cks.map(c=>{const p=c.id.replace(/-check$/,'');return [p,{shown:vis(c),ans:vis(document.getElementById(p+'-ans')),marked:[...c.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id),
          words:window.__txt(c,q=>q.closest('.ans,.reason,.tag,.opt>b'))}]})),side:vis(sd),
        stacks:[...S.el.querySelectorAll('.stack')].map(st=>({id:st.id||(st.closest('[id]')||{}).id||'?',shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1),
        hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
          return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:Object.assign({},me,{cur:{texts:(me.cur||{}).texts,minShape:(me.cur||{}).minShape,fits:(me.cur||{}).fits,room:(me.cur||{}).room}}),full:me,
            texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel86(h.id),lines:window.__lines86(h.id).hits}})})});
    return out},s));
  /* the stack guard (review 01): the layout audit does not test overlaps between the children of one .stack (they share one grid cell),
     so on every frame each .stack of the slide shows one child at most (shown: block B's vis) */
  const STK=FR.filter(x=>x.stacks.length).map(x=>`s${x.s}f${x.f}: `+x.stacks.map(k=>k.id+' shows '+k.shown.join(' + ')).join('; '));
  ok('every frame: each stacked band shows one line at a time',!STK.length,STK);
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    if(h.lines.length)bad.push('lines: '+h.lines.join('; '));
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room, no label reached by a line`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.full);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  const nst=new Set(F.STAGES.map(q=>q[0]+' '+q[1])).size;
  ok(`all ${nst} stages are placed (${placed.size} host-stages on their slides)`,!miss.length&&nst===46,miss);
  const SEQ={'s02-sim':['two/still','two','top/still','top'],'s03-sim':['sample','lab'],'s06-sim':['words','liter','half/still','half'],'s07-sim':['m1/still','m1'],'s08-sim':['m4/still','m4'],
    's09-sim':['m7/still','m7'],'s10-sim':['hyd/still','hyd'],'s11-sim':['parts','weigh','half','swirl','near','mark','mix'],'s12-sim':['kg/still','kg','flask1'],'s13-sim':['mix'],
    's15-sim':['na2so4/still','na2so4','all'],'s16-sim':['alcl3/still','alcl3','total/still','total'],'s17-sim':['same/still','same','pipette','fill'],'s18-sim':['stock','step1','step2','times','acid'],'s19-sim':['ex/ido','ex/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that moves follows its own picture at rest: the host's stage on the frame before is the still, and the still was shown on
     an earlier frame of the slide (a card may cover the picture between them; the change then plays as the card goes) */
  const MOVE={'pail two':'two/still','pail top':'top/still','bench half/still':'liter','bench half':'half/still','bench m1':'m1/still','bench m4':'m4/still','bench m7':'m7/still','bench hyd':'hyd/still',
    'flask weigh':'parts','flask half':'weigh','flask swirl':'half','flask near':'swirl','flask mark':'near','flask mix':'mark','flask kg':'kg/still','flask flask1':'kg',
    'ions na2so4':'na2so4/still','ions all':'na2so4','ions alcl3':'alcl3/still','ions total':'total/still','dil same':'same/still','dil fill':'pipette','serial step1':'stock','serial step2':'step1','serial times':'step2'};
  /* slide 13 holds the flask's mix at rest from its first frame: no move there */
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{const want=MOVE[h.sim+' '+h.stage];if(!h.shown||!want||x.sid==='s13')return;
    const p=k&&FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(p&&p.stage===h.stage)return;
    const seen=of(x.sid).slice(0,x.f).some(y=>y.hosts.some(q=>q.id===h.id&&q.shown&&q.stage===want));if(!(p&&p.stage===want&&seen))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every moving stage (${Object.keys(MOVE).length}) opens from its own picture at rest, shown before it on its slide`,!mv.length,mv);
  /* 3. the numbers: the printed values recompute; every number on every slide is on a NUM line that recomputes, or is not a quantity */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length})`,F.ARITH.every(([,x,v])=>agrees(x,v)),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  const FB=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,[...S.el.querySelectorAll('.opt[data-fb]')].map(o=>o.dataset.fb.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ').trim())])));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text).join(' | ')+' | '+FB[S.id].join(' | ')});
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid]&&ST[sid].includes(t),{sid,p});
  const NOTQ=[/\b\d:\d\d\b/g,/Question \d/g,/\b8\.6\.\d\b/g,/Lesson \d\.\d\b/g,/Unit [5-9]\b/g,/period [12]\b/g,/\b[123] fingers?\b/g,/Review: slides? \d+( to \d+)?(, \d+)*/g,/\b[0-9] cases\b/g,/§8\.6(\.\d)?/g,/\bDQ\b/g];
  const STEP={s13:/(^|\| | )[1-5] (?=[A-Z])/g,s19:/(^|\| |\s)[1-3]\.(?=\s)/g};
  const left={};ns.forEach(S=>{let t=ST[S.id];F.NUM.filter(n=>n[0]===S.id).sort((a,b)=>b[1].length-a[1].length).forEach(n=>{t=t.split(n[1]).join(' ')});NOTQ.concat(STEP[S.id]||[]).forEach(re=>{t=t.replace(re,' ')});
    const m=[...t.matchAll(/.{0,30}\d.{0,30}/g)].map(x=>x[0]);if(m.length)left[S.id]=m});
  ok('every number on every slide (text and feedback) is on a line that recomputes, or is a timer, a step, a question number, an objective code or a slide list',!Object.keys(left).length,left);
  /* the page's own sentences behind the slides (unit8/lesson-8-6.html) */
  const SAYS=[['the wells','In 2001 the U.S. Geological Survey sampled 48 wells'],['the wells at the standard','16 of them had 4 mg/L of fluoride or more'],['the density','At 25 °C its density is 1.03621 g/cm³ (USGS Bulletin 1421-C, 1977)'],
    ['the volume','1058.44 g ÷ 1.03621 g/mL = 1021 mL'],['the molarity','1.000 mol ÷ 1.021 L = 0.979 M'],['the method','Method 9214'],['the stock','That gives 1,000 mg/L of fluoride (its step 5.8)'],
    ['the tiny mass','would need a tiny mass of solid'],['the rule\'s source','University of Illinois Division of Research Safety'],['the rule','Always dilute by adding acid to water and not water to acid'],
    ['the splash','boil violently and splash'],['the standard','4.0 mg/L (40 CFR 141.62)'],['sulfate','A polyatomic ion such as sulfate stays whole'],['the meniscus','until the bottom of the meniscus sits on the mark'],
    ['calibration','They use them for calibration']];
  for(const [n,t] of SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t));
  const GL=[['concentration','concentración'],['molarity','molaridad'],['hydrate','hidrato'],['volumetric flask','matraz aforado'],['meniscus','menisco'],['stock solution','solución madre'],['dilution','dilución'],['standard solution','solución patrón']];
  for(const [en,es] of GL)ok(`slide 5: ${en}, ${es}, as the page's glossary`,P.gloss[en]&&P.gloss[en][1]===es&&ST.s05.includes(en)&&ST.s05.includes(es),P.gloss[en]);
  /* 4. words that belong to later lessons or units, or to the notes only, and marks the student text never uses */
  const later=/\bpH\b|hydronium|neutraliz|titrat|hydrochloric|sulfuric|nitric acid|acetic acid|molality|\bppm\b|parts per million|mass percent|Honors|\bHCl\b|H₂SO₄|HNO₃/i;
  const wb=FR.filter(x=>later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later unit, no acid name, no ppm and no Honors fact on any slide or canvas',!wb.length,wb);
  const mk=FR.filter(x=>/…|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  /* the 35-word prose budget a frame is readability.js's (the kit's exclusions); here the plan's check budget: 30 words or fewer, the letters apart */
  const cw=[];FR.forEach(x=>Object.entries(x.checks).forEach(([p,c])=>{if(c.shown&&words(c.words)>30)cw.push(`${p} f${x.f}: ${words(c.words)}`)}));ok('30 words or fewer in every check (its question and options)',!cw.length,[...new Set(cw)]);
  /* 5. predictions: [slide, the question, words of the outcome]: asked before the outcome shows, and no cue names it while it is open */
  const PRED=[['s02','Which bucket will be darker?',/\bpale\b|is dark/],['s02','How dark will it be?',/same pale color/],['s06','What is the smaller flask\'s molarity?',/still 1\.00 M/],['s07','What is the solution\'s molarity?',/0\.500 M/],
    ['s08','Can you just divide 7.46 by 250.0?',/grams to moles|0\.1001/],['s09','What mass of KNO₃ goes on the balance?',/3\.79/],['s10','Which molar mass goes with the crystals',/3\.08/],
    ['s12','Is the solution 1.00 M?',/1021|0\.979/],['s15','What is the molarity of the sodium ions?',/0\.50 M/],['s16','What is the total molarity of its ions?',/0\.360/],
    ['s17','What happens to the 8 particles?',/Still 8 particles|8 particles after/],['s17','What is the new molarity?',/0\.100 M/],['s18','How many times more dilute than the stock is the 1.00 mg/L standard?',/1,000 times|÷ 100\b/],
    ['s18','Does the order matter?',/Always add acid|slowly/]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex((x,i)=>i>k&&out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o}), and nothing of it shows before`,k>=0&&o>k&&!A.slice(0,k+1).some(x=>out.test(all(x).replace(q,''))),{k,o,before:A.slice(0,k+1).filter(x=>out.test(all(x).replace(q,''))).map(x=>x.f)});
    ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 6. the checks */
  const csl=[...new Set(CHK.map(c=>c[1]))];
  /* the plan's 12 checks; the registry's "checks" counts the slides with a check, as xcheck reads it (7.5's form) */
  ok(`${CHK.length} checks on ${csl.length} slides, the registry's "checks" ${REG.checks} (${CHK.map(c=>c[0]).join(', ')})`,CHK.length===12&&csl.length===REG.checks&&eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>Object.values(x.checks).some(c=>c.shown&&!c.ans))),csl));
  const HN=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,S.el.querySelector('.notes').textContent+' '+S.frames.map(f=>f.note||'').join(' ')])));
  for(const [p,sid,k,it,side] of CHK){const A=of(sid),q=A.findIndex(x=>x.checks[p]&&x.checks[p].shown&&!x.checks[p].ans),a=A.findIndex(x=>x.checks[p]&&x.checks[p].ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,t:window.__txt(o.querySelector('span'),null,true),fb:(o.dataset.fb||'').replace(/<[^>]+>/g,'')})),p);
    const shownCk=x=>Object.entries(x.checks).filter(([,c])=>c.shown).map(([q])=>q);
    const alone=x=>!x.outside&&eq(shownCk(x),[p])&&(side?x.side&&x.hosts.filter(h=>h.shown).every(h=>h.stage===side)&&x.hosts.some(h=>h.shown):!x.hosts.some(h=>h.shown));
    ok(`${p}: the check ${side?'stands in the side column beside the flask ('+side+'), no other text':'stands alone (no animation, no other text)'}, then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(alone)&&!A.slice(0,a).some(x=>x.checks[p].marked.length),{q,a,o:A[q]&&A[q].outside});
    ok(`${p}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===p+'-'+k&&eq(A[a].checks[p].marked,[p+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14))&&/^Right\./.test(O.find(o=>o.ok==='1').fb),O);
    const want=SHEETR[it],r=O.find(o=>o.ok==='1');
    ok(`${p}: the right option is the lesson sheet's for ${it} ("${want}"), or a tightening of it${ALIAS[it]?', as the plan words it':''}; the notes name ${it}`,want&&r&&(norm(r.t)===norm(want)||subseq(r.t,want)||ALIAS[it]&&norm(ALIAS[it][0])===norm(want)&&norm(ALIAS[it][1])===norm(r.t))&&HN[sid].includes(it),{deck:r&&r.t,sheet:want})}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=CHK.map(c=>c[2]),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  /* Predict now (slide 4) and its three answers (slide 24): the page's anticipation statements ag1, ag2 and ag4, each one the page disagrees with */
  [['No, a little less than 1.00 M','B',0,0],['0.50 M','A',1,1],['The final volume of the solution','C',2,3]].forEach(([t,l,k,g])=>ok(`Predict now question ${k+1} (the page's ag${g+1}, "${P.ag[g][0]}"): slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it`,
    of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t)&&P.ag[g][1]===0,{a:of('s04')[k].text,b:of('s24')[k].text}));
  ok('the page\'s ag3 (agree) and ag5 (disagree) are answered in the notes of slides 17 and 18',P.ag[2][1]===1&&P.ag[4][1]===0&&HN.s17.includes('ag3')&&HN.s18.includes('ag5'));
  ok('slide 4 marks nothing; its options only highlight (pick mode)',of('s04').every(x=>Object.values(x.checks).every(c=>!c.marked.length))&&await page.evaluate(()=>[...document.querySelectorAll('#s04 .check')].every(c=>c.dataset.mode==='pick')));
  /* 7. notes, timers, templates against the registry, Honors, safety */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer),R=[30,60,90];
  ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23 (slide 20\'s routine); 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240'].concat(...['s21','s22','s23'].map(s=>R.map(t=>s+':'+t)),['s24:180'])),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&eq(REG.periods,[[1,13],[14,26]]));
  ok('the Honors box is in slide 18\'s notes only, marked notes only (slides 1 and 5 name it, without its facts)',/Honors, notes only, never assessed/.test(HN.s18)&&HN.s18.includes('ppm')&&Object.entries(HN).filter(([k,v])=>k!=='s18'&&/\bppm\b|10⁶|2\.11 × 10⁻⁴/.test(v)).length===0,{s18:[/Honors, notes only, never assessed/.test(HN.s18),HN.s18.includes('ppm')],others:Object.entries(HN).filter(([k,v])=>k!=='s18'&&/\bppm\b|10⁶|2\.11 × 10⁻⁴/.test(v)).map(([k])=>k)});
  ok('the safety lines: nothing tasted, potassium nitrate an oxidizer, acid only on paper (slide 1); the oxidizer at slides 9 and 21; the pipette filler, never by mouth (slide 17); acid into water (slides 18, 23)',
    HN.s01.includes('Nothing in the laboratory is tasted')&&['s01','s09','s21'].every(s=>HN[s].includes('oxidizer'))&&HN.s17.includes('never by mouth')&&['s18','s23'].every(s=>/acid to water/.test(HN[s])&&/only on paper|on paper only/.test(HN[s])));
  ok('the reading items said in notes: u86-r5 (slide 12), r6 (slide 22), r7 (slide 16), r8 (slide 17), r9 and r10 (slide 19), r11 (slide 23), r12 (slide 19)',
    HN.s12.includes('u86-r5')&&HN.s22.includes('u86-r6')&&HN.s16.includes('u86-r7')&&HN.s17.includes('u86-r8')&&HN.s19.includes('u86-r9')&&HN.s19.includes('u86-r10')&&HN.s23.includes('u86-r11')&&HN.s19.includes('u86-r12'),'');
  /* 8. contrast and hue of the code in this theme */
  const TK=['ink','slide','card','muted','cat','an','warm','temp','e','accent','solvent','solute','conc','dye'];
  const C=await page.evaluate(TK=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(TK.map(k=>[k,s.getPropertyValue('--'+k).trim().toLowerCase()]))},TK);
  const cr=(a,b)=>/^#[0-9a-f]{6}$/.test(C[a])&&/^#[0-9a-f]{6}$/.test(C[b])?F.contrast(C[a],C[b]):null;
  for(const [a,b,m] of [['ink','solvent',4.5],['ink','solute',4.5],['warm','slide',4.5],['temp','slide',4.5],['e','slide',4.5],['accent','slide',4.5],['muted','slide',4.5],['warm','card',4.5],['temp','card',4.5],['e','card',4.5],['accent','card',4.5],
    ['cat','slide',4.5],['an','slide',4.5],['conc','slide',4.2],['conc','card',4.2],['dye','slide',4.2],['dye','card',4.2],['conc','solvent',3]]){const r=cr(a,b);
    ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m} or more`,r>=m,C)}
  const hd=(a,b)=>{const x=Math.abs(F.hue(C[a])-F.hue(C[b]));return Math.min(x,360-x)};
  ok(`${theme}: --conc's hue within 3° of --e's (${hd('conc','e').toFixed(1)}°): the tint codes a concentration, as M does`,hd('conc','e')<=3,C);
  {const d=['cat','an','temp','warm','e','accent','muted','solute','solvent'].map(o=>[o,hd('dye',o)]).sort((a,b)=>a[1]-b[1])[0];ok(`${theme}: --dye is 50° or more from every code hue (nearest --${d[0]}, ${d[1].toFixed(0)}°)`,d[1]>=50,C)}
  ok('no console errors',!errors.length,errors);
  if(process.env.DUMP)fs.writeFileSync(process.env.DUMP,JSON.stringify({ST,left,prose:FR.map(x=>[x.sid,x.f,words(x.prose),x.prose]),checks:FR.map(x=>[x.sid,x.f,Object.fromEntries(Object.entries(x.checks).filter(([,c])=>c.shown).map(([p,c])=>[p,[words(c.words),c.words]]))])},null,1));
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
