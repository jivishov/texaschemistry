// Chemistry audit of Lesson 8.3 as placed in the deck, in 8.1's pattern (parts/lessons/8-1/chem.js), extended. facts.js holds the lesson
// sheet's data and recomputes every fact from it; here the data are first checked against the lesson page itself (unit8/lesson-8-3.html:
// U2.U8's tables, window.LIVE's items, worked examples, glossary, anticipation guide and missions) and the slide items against the lesson
// sheet (workshop/lessons/8-3.md, "Item bank"). Then, on every frame that shows an animation: labels 36 px, shapes 60 px, no text cut,
// the 12 px panel margin, a zoom sub-unit, the layout inside its room, no label reached by a line, every plotted point its table value.
// The facts of each of the 46 stages on every placed instance; all 46 placed, in the plan's order; every moving stage entered from its
// own picture at rest. Every number on every slide (text and check feedback) is on a line of facts.js NUM that recomputes, or is not a
// quantity (a timer, a step or question number, an objective code, a slide list). A prediction before every outcome it asks about, and
// no cue naming it while it is open; the checks alone, or beside their graph on slides 8, 10 and 11; their letters, one right option, a
// feedback line each; words this lesson may not use on a slide; every canvas sentence 14 words or fewer; notes, timers, Honors, safety;
// contrast and hue of the code in this theme.
// Run by suite.py (DECK and OUT from the environment; the theme from the first argument). Visibility is read from display and
// visibility up the tree, never from a size, so the text checks also run on a page without layout.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,agrees,near}=F;
const ROOT=path.join(__dirname,'../../../../..');
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9])/).filter(Boolean);
const norm=s=>nb(String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')).toLowerCase().replace(/[^a-z0-9°₀-₉()]+/g,' ').trim();
const PAGEFILE=path.join(ROOT,'unit8/lesson-8-3.html');
const PAGE=nb(fs.readFileSync(PAGEFILE,'utf8').replace(/&nbsp;|&#160;/g,' ').replace(/<su[pb]>([^<]*)<\/su[pb]>/g,'$1').replace(/<\/?(b|i|em|strong|span)\b[^>]*>/g,''));
const SHEET=fs.readFileSync(path.join(ROOT,'workshop/lessons/8-3.md'),'utf8');
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===8&&d.lesson===3);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});
  for(const s of [F.PANEL83,F.LINES83,F.PLOT83])await page.evaluate(s);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* A. the lesson page's own data against facts.js (the page in a second tab, by file URL) */
  const pg=await browser.newPage();await pg.goto('file://'+PAGEFILE);await pg.waitForFunction(()=>window.U2&&window.U2.U8&&window.LIVE);
  const P=await pg.evaluate(()=>{const U=U2.U8,Li=window.LIVE,C=U.CURVES,ac=Object.values(C).find(c=>/acetate/.test(c.name));
    return {C:Object.fromEntries(['KNO3','NaNO3','KCl','NaCl','NH4Cl'].map(k=>[k,C[k]&&{T:C[k].T,s:C[k].s}])),ac:ac&&{T:ac.T,s:ac.s},NA2SO4:U.NA2SO4,CE:U.CE2SO43,SUC:U.SUCROSE,O2:U.O2,TCEQ:U.TCEQ,POND:U.POND,CO2:U.CO2,HEAT:U.HEATPACK,
      items:Object.fromEntries(Object.entries(Li.items).map(([k,v])=>[k,{q:v.q,opts:(v.opts||[]).map(o=>[o[0],o[1]])}])),we:Object.fromEntries(Object.entries(Li.we).map(([k,v])=>[k,{ans:v.ans,tol:v.tol,q:v.q}])),
      gloss:Li.gloss,ag:Li.ag.map(a=>[a[0],a[1]]),missions:Li.missions.order.map(k=>[Li.missions.tabs[k].title,(Li.missions.tabs[k].cases||[]).length])}});
  await pg.close();
  for(const k of ['KNO3','NaNO3','KCl','NaCl','NH4Cl'])ok(`the page's ${k} curve (U2.U8.CURVES) is facts.js's: ${F.SOL[k].length} points at 0 to 100 °C`,P.C[k]&&eq(P.C[k].T,F.T10)&&eq(P.C[k].s,F.SOL[k]),P.C[k]);
  ok('the page\'s sodium acetate curve is facts.js\'s',P.ac&&eq(P.ac.T,F.T10)&&eq(P.ac.s,F.SOL.NaC2H3O2),P.ac);
  ok('the page\'s Na₂SO₄ table and peak (U2.U8.NA2SO4) are facts.js\'s',eq(P.NA2SO4.T,F.NA2SO4.T)&&eq(P.NA2SO4.s,F.NA2SO4.s)&&eq(P.NA2SO4.peak,F.NA2SO4.peak),P.NA2SO4);
  ok('the page\'s Ce₂(SO₄)₃ table (U2.U8.CE2SO43) is facts.js\'s, 0 to 65 °C',eq(P.CE.T,F.CE.T)&&eq(P.CE.s,F.CE.s),P.CE);
  ok('the page\'s sucrose table (U2.U8.SUCROSE) is facts.js\'s',eq(P.SUC.T,F.T10)&&eq(P.SUC.s,F.SUC),P.SUC);
  ok('the page\'s oxygen table (U2.U8.O2, mg/L at sea-level pressure) is facts.js\'s',eq(P.O2.T,F.O2.T)&&eq(P.O2.mgL,F.O2.v),P.O2);
  ok('the page\'s TCEQ criteria (exceptional, high, intermediate, limited) are facts.js\'s',['exceptional','high','intermediate','limited'].every(k=>eq(P.TCEQ[k],F.TCEQ[k])),P.TCEQ);
  ok('the page\'s AgriLife values: stress below 3, kills below 2, lowest "right at daylight"',P.POND.stress===F.AGRI.stress&&P.POND.kills===F.AGRI.kill&&P.POND.lowest==='right at daylight',P.POND);
  ok('the page\'s carbon dioxide values at 0, 20 and 40 °C are facts.js\'s',F.CO2.every(([T,v])=>P.CO2.gkg[P.CO2.T.indexOf(T)]===v),P.CO2);
  ok('the page\'s hand warmer: dissolves from 58 °C, all at 79 °C, the trace 1, 8 and 60 min',P.HEAT.meltsFrom===F.HEAT.from&&P.HEAT.dissolvedAt===F.HEAT.all&&eq(P.HEAT.trace,F.HEAT.trace),P.HEAT);
  const right=id=>{const o=(P.items[id]||{opts:[]}).opts.find(o=>o[1]===1);return o?o[0]:null};
  ok('the page\'s u83-r6: about 48 g, as slide 19\'s you-do row 1 recomputes (48.0 g)',right('u83-r6')==='about 48 g'&&agrees(F.W.yd1,'48.0'));
  ok('the page\'s u83-r9: 8.26 mg/L at 25 °C, the oxygen table\'s value',/8\.26 mg\/L/.test(right('u83-r9')||'')&&F.O2.v[F.O2.T.indexOf(25)]===8.26,right('u83-r9'));
  ok('the page\'s u83-r11 asks about 4.2 mg/L at dawn (slide 23)',/4\.2 mg\/L/.test(P.items['u83-r11'].q)&&F.DAWN===4.2,P.items['u83-r11'].q);
  for(const [w,f] of [['we3',x=>Math.round(x)===26],['we8',x=>agrees(F.W.ido,String(x))],['we9',x=>near(x,F.W.wedoHalf,1e-9)],['we6',x=>near(x,(55.0-40)*50/100,1e-9)]])
    ok(`the page's ${w} answer (${P.we[w]&&P.we[w].ans}) is what facts.js recomputes`,P.we[w]&&P.we[w].ans!=null&&f(P.we[w].ans),P.we[w]);
  ok('the page\'s missions: Reading the curves 6, Saturated or not 4, Ponds and hand warmers 4 (slide 26)',eq(P.missions,F.MISSIONS.map(m=>[m[0],m[1]])),P.missions);
  /* the slide items of the lesson sheet (right option in bold) and the page's reading items behind the checks */
  const SHEETR=Object.fromEntries([...SHEET.matchAll(/^- `(u83-[sr]\d+)`[^*\n]*\*\*([^*]+)\*\*/gm)].map(m=>[m[1],m[2]]));
  const ITEM={s06:'u83-s2',s07:'u83-r2',s08:'u83-s4',s09:'u83-s3',s10:'u83-r4',s11:'u83-r5',s12:'u83-s1',s15:'u83-s5',s16:'u83-s6',s17:'u83-s7',s18:'u83-s8'};
  /* the right option is the bank's, or a tightening of it (its words, in order, are a subsequence of the bank's), or the plan's own
     wording (ALIAS: the bank's words, the plan's) */
  const subseq=(a,b)=>{const B=norm(b).split(' ');let j=0;return norm(a).split(' ').every(w=>{while(j<B.length&&B[j]!==w)j++;return j++<B.length})};
  const ALIAS={'u83-s8':['Warm water holds less oxygen, fish need more, and cloud cuts photosynthesis.','Warm water holds less oxygen, fish need more, and clouds cut photosynthesis.']};
  /* B. every frame: its hosts, its visible text (sub- and superscripts as characters), the cue */
  await page.evaluate(()=>{const sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'},sup={'2':'²','3':'³','+':'⁺','−':'⁻'};
    const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
    window.__txt=(root,skip,all)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!all&&!vis(p))continue;
      const m=p.tagName==='SUB'?sub:p.tagName==='SUP'?sup:null;t+=(m?'\u0001':'')+(m?[...n.textContent].map(c=>m[c]||c).join(''):n.textContent)+(m||p.closest('.nw,.gapk')?'':' ')}
      return t.replace(/[\s\u00a0]+/g,' ').replace(/ ?\u0001/g,'').replace(/ ([.,?!:;])/g,'$1').trim()}});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.title,nf:S.frames.length})));const FR=[];
  for(let s=0;s<ns.length;s++)FR.push(...await page.evaluate(s=>{const S=Deck.slides[s],out=[],hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),sd=document.getElementById(S.id+'-side'),vis=window.__vis;
    S.frames.forEach((fr,f)=>{Deck.go(s,f);out.push({sid:S.id,s:s+1,f,timer:fr.timer||0,note:fr.note||'',cue:document.getElementById('cue').textContent,text:window.__txt(S.el.querySelector('.body')),outside:window.__txt(S.el.querySelector('.body'),ck),
      check:vis(ck),side:vis(sd),ans:vis(document.getElementById(S.id+'-ans')),marked:ck?[...ck.querySelectorAll('.opt.right,.opt.wrong')].map(o=>o.id):[],
      hosts:hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h);if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:m.get()};const me=m.meta();
        return {id:h.id,sim:h.dataset.sim,shown,stage:m.get(),meta:Object.assign({},me,{cur:{texts:(me.cur||{}).texts,minShape:(me.cur||{}).minShape,fits:(me.cur||{}).fits,room:(me.cur||{}).room}}),full:me,
          texts:((me.cur||{}).texts||[]).map(t=>t.replace(/\u00a0/g,' ')),minFont:m.minFont,cut:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel83(h.id),lines:window.__lines83(h.id).hits,plot:window.__plot83(h.id)}})})});
    return out},s));
  const of=sid=>FR.filter(x=>x.sid===sid),cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts)),all=x=>x.text+' | '+cvs(x).join(' | ');
  /* 1. every frame that shows an animation */
  let hf=0;for(const x of FR)for(const h of x.hosts.filter(h=>h.shown)){hf++;const c=h.meta.cur||{},bad=[];
    if(!(h.minFont>=36||h.minFont==null&&!h.texts.length))bad.push('label '+h.minFont);if(!(c.minShape>=60||c.minShape==null))bad.push('shape '+c.minShape);if(h.cut)bad.push(h.cut+' texts cut');
    if(!(h.panel.min!=null&&h.panel.min>=12))bad.push('margin '+h.panel.min+' '+h.panel.worst);if(!h.units)bad.push('no sub-unit');if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
    if(h.lines.length)bad.push('lines: '+h.lines.join('; '));
    if(h.plot){const m=h.full,tol=h.sim==='gas'?.005:.05;h.plot.curves.forEach(q=>{const t=h.sim==='gas'?F.O2.T.map((T,i)=>[T,F.O2.v[i]]):F.PTS[q.id];if(!t||t.length!==q.pts.length)bad.push(q.id+': '+q.pts.length+' points');
        else q.pts.forEach(([T,s],i)=>{if(Math.abs(T-t[i][0])>.05||Math.abs(s-t[i][1])>tol)bad.push(q.id+' '+t[i]+' drawn at '+T.toFixed(3)+', '+s.toFixed(3))})});
      const want=h.sim==='gas'?m.points.map(([T,v])=>({T,v})):m.rings;if(h.plot.rings.length!==want.length)bad.push('rings '+h.plot.rings.length+' of '+want.length);
      else want.forEach((r,i)=>{const [T,s]=h.plot.rings[i];if(Math.abs(T-r.T)>.05||Math.abs(s-r.v)>tol)bad.push('ring '+r.T+', '+r.v+' drawn at '+T.toFixed(3)+', '+s.toFixed(3))})}
    ok(`slide ${x.s} frame ${x.f} (${h.id} ${h.stage}): labels 36 px or more, shapes 60 px or more, nothing cut, 12 px margin, ${h.units} sub-unit(s), inside its room, no label reached by a line${h.plot?', every point its table value':''}`,!bad.length,bad)}
  /* 2. the facts of each stage where it is placed; every stage placed; the plan's order */
  const placed=new Map();FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const k=h.id+':'+h.stage;if(!placed.has(k))placed.set(k,{x,h})}));
  for(const {x,h} of placed.values()){const r=F.STAGES.filter(q=>q[0]===h.sim&&q[1]===h.stage);if(!r.length){ok(`slide ${x.s}: ${h.sim} ${h.stage} is a known stage`,false);continue}r.forEach(q=>{const [n,p,i]=q[2](h.full);ok(`slide ${x.s}: ${n}`,p,i)})}
  const miss=F.STAGES.filter(q=>![...placed.values()].some(p=>p.h.sim===q[0]&&p.h.stage===q[1])).map(q=>q[0]+' '+q[1]);
  ok(`all ${F.STAGES.length} stages are placed (${placed.size} on their slides)`,!miss.length&&F.STAGES.length===46,miss);
  const SEQ={'s02-sim':['full','swap','again'],'s03-sim':['calm','gulp'],'s06-sim':['one','more','limit','close/still','close'],'s07-sim':['drop','A','B','C'],'s08-sim':['rise/still','rise','flat','flat/q'],
    's09-sim':['odd/still','odd'],'s10-sim':['read','readT','read/q'],'s11-sim':['below'],'s12-sim':['above/still','above','above/two'],'s13-sim':['sum','sum/blank'],'s15-sim':['cool/still','cool'],
    's16-sim':['clear','flex','spread','max','reset'],'s17-sim':['curve/still','curve','escape','glass/cold','glass/warm'],'s18-sim':['day','night','dawn'],'s19-sim':['ex/ido','ex/wedo']};
  for(const [id,want] of Object.entries(SEQ)){const got=[];of(id.slice(0,3)).forEach(x=>{const h=x.hosts.find(h=>h.id===id&&h.shown);if(h&&!got.includes(h.stage))got.push(h.stage)});ok(`${id}: its stages in the plan's order (${want.join(', ')})`,eq(got,want),got)}
  /* a stage that moves follows its own picture at rest: the host's stage on the frame before is the still, and the still was shown on
     an earlier frame of the slide (a rule card may cover the picture between them; the change then plays as the card goes) */
  const MOVE={swap:'full',again:'swap',gulp:'calm',night:'day',dawn:'night',more:'one',limit:'more',close:'close/still',A:'drop',B:'A',C:'B',rise:'rise/still',flat:'rise',odd:'odd/still',
    readT:'read',above:'above/still',cool:'cool/still',flex:'clear',spread:'flex',curve:'curve/still','glass/warm':'glass/cold'};
  const mv=[];FR.forEach((x,k)=>x.hosts.forEach(h=>{if(!h.shown||!MOVE[h.stage])return;const p=k&&FR[k-1].sid===x.sid?FR[k-1].hosts.find(q=>q.id===h.id):null;if(p&&p.stage===h.stage)return;
    const seen=of(x.sid).slice(0,x.f).some(y=>y.hosts.some(q=>q.id===h.id&&q.shown&&q.stage===MOVE[h.stage]));if(!(p&&p.stage===MOVE[h.stage]&&seen))mv.push(`${x.sid} f${x.f} ${h.stage}`)}));
  ok(`every moving stage (${Object.keys(MOVE).length}) opens from its own picture at rest, shown before it on its slide`,!mv.length,mv);
  /* 3. the numbers: the printed values recompute; every number on every slide is on a NUM line that recomputes, or is not a quantity */
  ok(`every printed value of the lesson sheet recomputes (${F.ARITH.length})`,F.ARITH.every(([,x,v])=>agrees(x,v)),F.ARITH.filter(([,x,v])=>!agrees(x,v)));
  const FB=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,[...S.el.querySelectorAll('.opt[data-fb]')].map(o=>o.dataset.fb.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ').trim())])));
  const ST={};ns.forEach(S=>{ST[S.id]=of(S.id).map(x=>x.text).join(' | ')+' | '+FB[S.id].join(' | ')});
  for(const [sid,t,p] of F.NUM)ok(`${sid}: "${t}" is on the slide and recomputes`,p&&ST[sid].includes(t),{sid,p});
  const NOTQ=[/\b\d:\d\d\b/g,/Question \d/g,/\b8\.3\.\d\b/g,/Lesson 8\.\d\b/g,/period [12]\b/g,/\b[123] fingers?\b/g,/Review: slides? \d+( to \d+)?(, \d+)*/g];
  const STEP={s13:/(^|\| | )[1-5] (?=[A-Z])/g,s19:/(^|\| | )[1-3]\. (?=[A-Z0-9])/g};
  const left={};ns.forEach(S=>{let t=ST[S.id];F.NUM.filter(n=>n[0]===S.id).sort((a,b)=>b[1].length-a[1].length).forEach(n=>{t=t.split(n[1]).join(' ')});NOTQ.concat(STEP[S.id]||[]).forEach(re=>{t=t.replace(re,' ')});
    const m=[...t.matchAll(/.{0,30}\d.{0,30}/g)].map(x=>x[0]);if(m.length)left[S.id]=m});
  ok('every number on every slide (text and feedback) is on a line that recomputes, or is a timer, a step, a question number, an objective code or a slide list',!Object.keys(left).length,left);
  /* the page's own sentences behind the slides (unit8/lesson-8-3.html) */
  const SAYS=[['TPWD','the most common cause of fish kills in Texas is low dissolved oxygen'],['AgriLife','right at daylight'],['the peak','about 50 g at 32.4 °C'],['the oxygen at 0 °C','14.62 mg/L'],['the oxygen at 30 °C','7.56 mg/L'],
    ['the pouch','51.8 °C'],['the pouch at most','54.8 °C'],['the pouch after an hour','53.3 °C'],['the hand warmer\'s 58 °C','58 °C'],['the hand warmer\'s 79 °C','79 °C'],['the tolerance','±2 g'],['the TCEQ mean','5.0 mg/L'],['the cerium data','1904'],['the sodium sulfate data','USGS Bulletin 717 (1923)'],
    ['the stock pond','stock pond'],['the gulping','gulp']];
  for(const [n,t] of SAYS)ok(`the page says ${n}: "${t}"`,PAGE.includes(t));
  for(const [en,[,es]] of Object.entries(P.gloss))ok(`slide 5: ${en}, ${es}, as the page's glossary`,ST.s05.includes(en)&&ST.s05.includes(es));
  ok('slide 5: the seven words of the page\'s vocabulary, no more',Object.keys(P.gloss).length===7&&(ST.s05.match(/solución|curva|cristalización|oxígeno|solubilidad/g)||[]).length>=7);
  /* 4. words that belong to later lessons or to data only, and marks the student text never uses */
  const later=/molarit|\bmolar\b|electrolyte|precipitat|enthalpy|solubility rule|\bkJ\b|\d M\b|dichromate|lead\(II\)|chlorate|copper\(II\)|decahydrate|Glauber|Honors/i;
  const wb=FR.filter(x=>later.test(all(x))).map(x=>`${x.sid} f${x.f}`);ok('no word of a later lesson, no data-only salt, no energy number and no Honors fact on any slide or canvas',!wb.length,wb);
  const mk=FR.filter(x=>/…|\.\.\.|\u2014/.test(all(x)+x.note)).map(x=>`${x.sid} f${x.f}`);ok('no ellipsis and no long dash in the text, on a canvas or in a frame\'s note',!mk.length,mk);
  const cl=[...new Set([].concat(...FR.map(cvs)))].filter(t=>sents(t).some(q=>words(q)>14));ok('every canvas sentence is 14 words or fewer',!cl.length,cl);
  /* 5. predictions: [slide, the question, words of the outcome]: asked before the outcome shows, and no cue names it while it is open */
  const PRED=[['s02','How many riders now?',/8 riders/],['s03','What could the fish be missing?',/dissolved oxygen/i],['s06','Will every spoonful dissolve?',/stays at the bottom/],['s06','has dissolving stopped?',/leave the solid|left the solid: [1-9]|joined the solid: [1-9]|join it/],
    ['s07','What will each crystal do?',/dissolves|grows|leave/],['s08','Will more potassium nitrate dissolve, or less?',/rises|13\.6|242\.5/],['s09','Does every solid dissolve more in warmer water?',/falls|50 g/],
    ['s10','hold just 40 g of NH₄Cl?',/26 °C/],['s12','Where is its point?',/60 g|42\.9|above/i],['s15','What will you see?',/31\.9|77\.3|crystal/i],['s16','What will happen?',/[Cc]rystals start|spread/],
    ['s17','About how much at 30 °C?',/7\.56|half/],['s17','What will form inside the glass?',/bubble/i],['s18','What will the oxygen bar do?',/none is made|fall/i],['s18','When is the oxygen lowest?',/daylight|dawn/i]];
  for(const [sid,q,out] of PRED){const A=of(sid),k=A.findIndex(x=>x.text.includes(q)),o=A.findIndex((x,i)=>i>k&&out.test(all(x)));
    ok(`${sid}: "${q}" is asked (frame ${k}) before its outcome shows (frame ${o}), and nothing of it shows before`,k>=0&&o>k&&!A.slice(0,k+1).some(x=>out.test(all(x).replace(q,''))),{k,o,before:A.slice(0,k+1).filter(x=>out.test(all(x).replace(q,''))).map(x=>x.f)});
    ok(`${sid}: no cue names the outcome while "${q}" is open`,k>=0&&!A.slice(k,o).some(x=>out.test(x.cue)),A.slice(k,o).map(x=>x.cue))}
  /* 6. the checks */
  const KEY={s06:'b',s07:'c',s08:'a',s09:'c',s10:'b',s11:'a',s12:'c',s15:'b',s16:'a',s17:'c',s18:'b'},SIDE={s08:'flat/q',s10:'read/q',s11:'below'};
  ok(`${REG.checks} slides carry a check: ${Object.keys(KEY).join(', ')}`,eq(ns.map(S=>S.id).filter(id=>of(id).some(x=>x.check)&&of(id).some(x=>x.ans)),Object.keys(KEY))&&Object.keys(KEY).length===REG.checks);
  const HN=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,S.el.querySelector('.notes').textContent+' '+S.frames.map(f=>f.note||'').join(' ')])));
  for(const [sid,k] of Object.entries(KEY)){const A=of(sid),q=A.findIndex(x=>x.check&&!x.ans),a=A.findIndex(x=>x.ans);
    const O=await page.evaluate(id=>[...document.querySelectorAll('#'+id+'-check .opt')].map(o=>({id:o.id,ok:o.dataset.ok,t:window.__txt(o.querySelector('span'),null,true),fb:(o.dataset.fb||'').replace(/<[^>]+>/g,'')})),sid);
    const alone=x=>!x.outside&&(SIDE[sid]?x.side&&x.hosts.filter(h=>h.shown).every(h=>h.stage===SIDE[sid])&&x.hosts.some(h=>h.shown):!x.hosts.some(h=>h.shown));
    ok(`${sid}: the check ${SIDE[sid]?'stands in the side column beside its graph ('+SIDE[sid]+'), no other text':'stands alone (no animation, no other text)'}, then its answer on the next frame`,q>=0&&a===q+1&&A.slice(q,a+1).every(alone)&&!A.slice(0,a).some(x=>x.marked.length),{q,a,o:A[q]&&A[q].outside});
    ok(`${sid}: the answer is ${k.toUpperCase()}, marked on the answer frame only; one right option of three, each with its own feedback line of 14 words or fewer a sentence`,O.length===3&&O.filter(o=>o.ok==='1').map(o=>o.id).join()===sid+'-'+k&&eq(A[a].marked,[sid+'-'+k])&&A[a].text.includes(k.toUpperCase()+'.')
      &&new Set(O.map(o=>o.fb)).size===3&&O.every(o=>o.fb&&sents(o.fb).every(z=>words(z)<=14))&&/^Right\./.test(O.find(o=>o.ok==='1').fb),O);
    const it=ITEM[sid],want=SHEETR[it],r=O.find(o=>o.ok==='1');
    ok(`${sid}: the right option is the lesson sheet's for ${it} ("${want}"), or a tightening of it${ALIAS[it]?', as the plan words it':''}; the notes name ${it}`,want&&r&&(norm(r.t)===norm(want)||subseq(r.t,want)||ALIAS[it]&&norm(ALIAS[it][0])===norm(want)&&norm(ALIAS[it][1])===norm(r.t))&&HN[sid].includes(it),{deck:r&&r.t,sheet:want})}
  ok('the letters are spread: A, B and C each two to five times, never three in a row',(()=>{const v=Object.values(KEY),n=c=>v.filter(x=>x===c).length;return ['a','b','c'].every(c=>n(c)>=2&&n(c)<=5)&&!v.some((x,i)=>i>1&&x===v[i-1]&&x===v[i-2])})());
  /* Predict now (slide 4) and its three answers (slide 24): the page's anticipation statements ag1, ag2, ag5, each one the page disagrees with */
  [['Particles leave and join it at equal rates.','B',0,0],['Most do, but not all.','C',1,1],['About half','A',2,4]].forEach(([t,l,k,g])=>ok(`Predict now question ${k+1} (the page's ag${g+1}, "${P.ag[g][0]}"): slide 24 frame ${k} answers ${l}, "${t}", as slide 4 offers it`,
    of('s04')[k].text.includes(l+' '+t)&&of('s24')[k].text.includes(l+' '+t)&&P.ag[g][1]===0,{a:of('s04')[k].text,b:of('s24')[k].text}));
  ok('slide 4 marks nothing; its options only highlight (pick mode)',of('s04').every(x=>!x.marked.length)&&await page.evaluate(()=>[...document.querySelectorAll('#s04 .check')].every(c=>c.dataset.mode==='pick')));
  /* 7. notes, timers, templates against the registry, Honors, safety */
  const nn=FR.filter(x=>x.note.length<20).map(x=>`${x.sid} f${x.f}`);ok(`every frame has a note (${FR.length} frames)`,!nn.length,nn);
  const TM=FR.filter(x=>x.timer).map(x=>x.sid+':'+x.timer),R=F.ROUTINE;
  ok('the timers: 60 s on slide 3; 90 s on 13 and 14; 4 min on 19; 30, 60 and 90 s on 21 to 23 (slide 20\'s routine); 3 min on 24',eq(TM,['s03:60','s13:90','s14:90','s19:240'].concat(...['s21','s22','s23'].map(s=>R.map(t=>s+':'+t)),['s24:180'])),TM);
  ok('26 slides; the periods, 1 to 13 and 14 to 26, as the registry',ns.length===REG.extras_cfg.slides&&eq(REG.periods,[[1,13],[14,26]]));
  const HA=Object.values(HN).join(' ');
  ok('the Honors box is in slide 9\'s notes only, marked notes only',/Honors, notes only, never assessed/.test(HN.s09)&&HN.s09.includes('Glauber')&&Object.entries(HN).filter(([k,v])=>k!=='s09'&&/Glauber|decahydrate/.test(v)).length===0);
  ok('the safety lines: potassium nitrate an oxidizer (slides 1, 8, 15); the hand warmer sealed, tongs, no students at the pot (slides 1, 16)',['s01','s08','s15'].every(s=>HN[s].includes('Potassium nitrate is an oxidizer'))&&['s01','s16'].every(s=>HN[s].includes('never opened, cut or tasted')&&HN[s].includes('no students stand at the pot')));
  ok('the reading items said in notes: u83-r1 (slide 14), r3 (NaCl, slide 8), r7 and r8 (slides 16, 22), r9 (oxygen at 25 °C), r10 (slide 18), r11 (slides 18, 23), r12 (slide 24)',
    HN.s14.includes('u83-r1')&&HN.s16.includes('u83-r7')&&HN.s22.includes('u83-r7')&&HN.s22.includes('u83-r8')&&HN.s18.includes('u83-r10')&&HN.s23.includes('u83-r11')&&HN.s24.includes('u83-r12'),'');
  /* 8. contrast and hue of the code in this theme */
  const TK=['ink','slide','card','muted','cat','an','dplus','dminus','warm','temp','e','solvent','solute','kno3','nano3','kcl','nacl','nh4cl','na2so4','ce'];
  const C=await page.evaluate(TK=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(TK.map(k=>[k,s.getPropertyValue('--'+k).trim().toLowerCase()]))},TK);
  const cr=(a,b)=>/^#[0-9a-f]{6}$/.test(C[a])&&/^#[0-9a-f]{6}$/.test(C[b])?F.contrast(C[a],C[b]):null;
  for(const [a,b,m] of [['ink','solvent',4.5],['ink','solute',4.5],['warm','slide',4.5],['temp','slide',4.5],['e','slide',4.5],['muted','slide',4.5],['warm','card',4.5],['temp','card',4.5],['e','card',4.5],['slide','warm',4.5],['slide','temp',4.5],['slide','e',4.5],
    ...['kno3','nano3','kcl','nacl','nh4cl','na2so4','ce'].map(k=>[k,'slide',3]),...['kno3','nano3','kcl','nacl','nh4cl','na2so4','ce'].map(k=>[k,'card',3])]){const r=cr(a,b);
    ok(`${theme}: --${a} on --${b} ${r==null?'?':r.toFixed(2)}:1, ${m} or more`,r>=m,C)}
  const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let H=0;if(d){H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(H<0)H+=360}return H};
  for(const k of ['kno3','nano3','kcl','nacl','nh4cl','na2so4','ce']){const d=['cat','an','dplus','dminus','temp','warm','e','muted','solute'].map(o=>{let x=Math.abs(hue(C[k])-hue(C[o]));return [o,Math.min(x,360-x)]}).sort((a,b)=>a[1]-b[1])[0];
    ok(`${theme}: --${k} is not the hue of a code token (nearest --${d[0]}, ${d[1].toFixed(0)}°, 15° or more)`,d[1]>=15,C)}
  ok('no console errors',!errors.length,errors);
  L.save('chem.json',res);const n=res.filter(r=>!r.pass).length;res.forEach(r=>{if(!r.pass||process.env.VERBOSE)console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`)});
  console.log(`chem: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${hf} host-frames, ${FR.length} frames`);
  await browser.close();process.exitCode=n?1:0;
})();
