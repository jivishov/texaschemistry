// Chemistry audit of Lesson 9.1 as placed in the deck (brief 01 C4; plan section 10), in 7.1's pattern. facts.js recomputes every fact
// from the lesson page itself (unit9/lesson-9-1.html: window.LIVE and the model Pass the proton), never from sims.html. Here, with
// reduced motion, on every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a
// zoom sub-unit, the layout inside its room; every meta() fact of facts.js STAGES on every placed instance (by slide, host, stage and
// room); all 44 stages placed. The page's words: the driving question, the eleven checks' stems, options and feedback against the
// page's items (letters C, A, B, A, C, B, A, C, B, A, C; data-item; one row or stacked as the plan says; no 2 + 1), Predict now and its
// answers (B, C, A) against the agree statements, the eight word cards' Spanish and meanings against the glossary, the legend word for
// word, the missions by name, the Next line. Every printed number: 39.1 mS/cm, 0.100 M, 25 °C, 1884, 1923, "2 in every billion", the
// mole counts 0.25 → 0.50 → 0.75 and 0.12 → 0.24 (against 0.20 and 0.15) recomputed by exact decimal arithmetic; no other decimal on
// screen. Never on screen (slides, feedback, canvas): pH, strong acid, weak acid, 1.3%, sour, Lewis, an ellipsis; every sentence of
// canvas text 14 words or fewer. No answer before its frame: no role tag on a picture before its prediction, no ions picture on slide
// 7 before the answer, no conjugate tag before slide 16's rule card; each check frame with no answer, each answer frame with it. With
// motion on (the test's paused clock): every animated entry opens at rest (3 px or less at 150 ms) and ends at rest. Run by suite.py
// (DECK and OUT from the environment; the theme from the first argument).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),F=require('./facts');
const {eq,NB,LIVE,strip}=F;
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9(−+])/).filter(Boolean);
const toks=s=>nb(strip(s)).toLowerCase().replace(/[.,:;?!"()]/g,' ').split(/\s+/).filter(w=>w.length>1&&!/^(the|a|an|of|and|it|is|to|in)$/.test(w));
const cover=(part,whole)=>{const W=new Set(toks(whole)),P=toks(part);return P.length?P.filter(w=>W.has(w)).length/P.length:0};
/* the plan's checks (section 5): slide, item, letter, layout */
const CHECKS={s06:['u91-r1','C','col'],s07:['u91-r10','A','col'],s08:['u91-r2','B','col'],s09:['u91-r3','A','row'],s10:['deck','C','col'],s11:['u91-r4','B','col'],
  s12:['u91-r11','A','col'],s15:['u91-r5','C','col'],s16:['u91-r7','B','row'],s17:['u91-r6','A','row'],s18:['u91-r9','C','row']};
/* exact decimals for the mole counts (no floating point) */
const dec=s=>{const [a,b='']=String(s).split('.');return {n:BigInt(a+b),d:b.length}},mul=(x,k)=>({n:x.n*BigInt(k),d:x.d}),add=(x,y)=>{const d=Math.max(x.d,y.d);return {n:x.n*10n**BigInt(d-x.d)+y.n*10n**BigInt(d-y.d),d}};
const show=(x,dp)=>{let s=(x.n*10n**BigInt(Math.max(0,dp-x.d))).toString().padStart(dp+1,'0');return s.slice(0,-dp)+'.'+s.slice(-dp)};
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL91);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* every frame: its hosts (shown, stage, meta, canvas texts, painter floors), the visible body text (sub- and superscripts as
     characters), the check card's state */
  await page.evaluate(()=>document.fonts.ready.then(()=>1));await page.waitForTimeout(300);
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹⁺⁻])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const me=m.meta(),c=me.cur||{};return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel91(h.id),texts:c.texts||[]}});
        out.push({s,f,sid:S.id,hosts:H,text:vtext(body),check:ck&&vis(ck)?{q:vis(document.getElementById(S.id+'-q')),ans:vis(document.getElementById(S.id+'-ans'))}:null,cue:document.getElementById('cue').textContent})})});
    return out});
  const DOM=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const txt=e=>{let t='';e.childNodes.forEach(n=>{if(n.nodeType===3)t+=n.textContent;else if(n.tagName==='SUB')t+=n.textContent.replace(/\d/g,d=>sub[d]);else if(n.tagName==='SUP')t+=n.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻');else if(n.tagName!=='svg')t+=txt(n)});return t};
    const T=e=>e?txt(e).replace(/[\s\u00a0]+/g,' ').trim():null;
    const checks={};document.querySelectorAll('.card.check[data-item]').forEach(c=>{const sid=c.id.replace('-check','');checks[sid]={item:c.dataset.item,q:T(c.querySelector('.q')),
      lay:c.querySelector('.opts').dataset.lay,col:c.querySelector('.opts').classList.contains('col1'),ans:T(c.querySelector('.ans')),
      opts:[...c.querySelectorAll('.opt')].map(o=>({l:o.querySelector('b').textContent,t:T(o.querySelector('span')),ok:o.dataset.ok,fb:o.dataset.fb}))}});
    const pn=[...document.querySelectorAll('#s04 .check')].map(c=>({q:T(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt span')].map(T)}));
    const pa=[...document.querySelectorAll('#s24 .phaseA .check')].map(c=>({l:c.querySelector('.opt b').textContent,t:T(c.querySelector('.opt span')),r:T(c.querySelector('.reason'))}));
    const wc=[...document.querySelectorAll('#s05 .wcard')].map(w=>({t:T(w.querySelector('.t')),es:T(w.querySelector('.es')),m:T(w.querySelector('.m'))}));
    const leg=[...document.querySelectorAll('#s05 .legend>span')].map(T);
    const mi=[...document.querySelectorAll('#s26 .mission')].map(m=>({b:T(m.querySelector('b')),c:T(m.querySelector('span'))}));
    const dq=[...document.querySelectorAll('#s01 .dq p:not(.tag)')].map(T),next=T(document.querySelector('#s26 .card .big'));
    const ican=[...document.querySelectorAll('#s05 .ican li')].map(li=>T(li));
    return {checks,pn,pa,wc,leg,mi,dq,next,ican}});
  /* 1. the animations as placed: floors and the stage facts on every instance */
  const placed={},inst=[];
  FR.forEach(r=>r.hosts.filter(h=>h.shown).forEach(h=>{const key=h.sim+':'+h.stage,c=h.meta.cur||{};placed[key]=(placed[key]||0)+1;inst.push({at:`s${r.s+1}f${r.f}`,key,h});
    ok(`s${r.s+1}f${r.f} ${h.sim} ${h.stage}: labels 36 px (${h.minFont}), shapes 60 px (${c.minShape}), no text cut, the 12 px margin (${h.panel.min}), ${h.units} zoom sub-units, inside its room (${c.room})`,
      (h.minFont==null||h.minFont>=36)&&c.minShape>=60&&h.out===0&&h.panel.min>=12&&h.units>=1&&c.fits===true,{panel:h.panel,fits:c.fits,minShape:c.minShape,minFont:h.minFont})}));
  const STG=Object.fromEntries(F.STAGES.map(([sim,st,fn])=>[sim+':'+st,fn]));
  const byKey={};inst.forEach(x=>{(byKey[x.key]=byKey[x.key]||[]).push(x)});
  Object.entries(byKey).forEach(([k,xs])=>{const fn=STG[k];if(!fn){ok(`${k}: a stage of section 4`,false);return}const bad=xs.map(x=>({at:x.at,r:fn(x.h.meta)})).filter(y=>!y.r[1]);
    ok(`${k}: facts.js on its ${xs.length} placed frame${xs.length>1?'s':''} (${xs.map(x=>x.at).join(', ')}): `+fn(xs[0].h.meta)[0].slice(0,300),!bad.length,bad.map(b=>({at:b.at,i:b.r[2]})))});
  const all=F.STAGES.map(([sim,st])=>sim+':'+st),miss=all.filter(k=>!placed[k]);
  ok(`every stage of section 4 is placed (44: ${all.length-miss.length} placed${miss.length?', missing '+miss.join(', '):''})`,!miss.length&&all.length===44);
  /* 1b. every equation the painter draws (the pass scenes) fits inside its panel, 8 px or more from each edge, on every placed frame,
     and its drawn width is the width measured now (no layout kept from before the web font loaded: review 01, R1) */
  const eqs=inst.filter(x=>x.h.meta&&x.h.meta.eqFit).map(x=>{const e=x.h.meta.eqFit,m={l:e.x0-3,r:e.panelW-3-e.x1,t:e.y0-3};
    return {at:x.at,key:x.key,px:e.px,min:Math.min(m.l,m.r,m.t),m,stale:Math.abs(e.w-e.wFresh)}});
  const eqBad=eqs.filter(e=>e.min<8||e.stale>.5),eqMin=eqs.reduce((a,e)=>e.min<a.min?e:a,{min:Infinity});
  ok(`every drawn equation fits its panel with 8 px or more at each side (${eqs.length} frames, ${new Set(eqs.map(e=>e.key)).size} stages; narrowest ${eqMin.min===Infinity?'-':eqMin.min.toFixed(1)+' px at '+eqMin.at+' '+eqMin.key+' ('+eqMin.px+' px type)'})`,
    eqs.length>=28&&!eqBad.length&&new Set(eqs.map(e=>e.key)).size===28,eqBad.slice(0,8));
  /* 1c. every sphere of every placed frame drawn in a water box is 8 px or more inside the box's inner edge (its rect inset by the 3 px
     border), at the frame's key and at 39 samples of the move into it, the moving H's path included (review 01a, R6); the 21 stages
     drawn in water: hcl 3, naoh apart, ba apart, nh3w 4, hf 5, ww 3, hco3 2, mea 2 */
  const wets=inst.filter(x=>x.h.meta&&x.h.meta.boxFit).map(x=>({at:x.at,key:x.key,min:x.h.meta.boxFit.min,where:x.h.meta.boxFit.at,n:x.h.meta.boxFit.n}));
  const wBad=wets.filter(w=>!(w.min>=8)),wMin=wets.reduce((a,w)=>w.min<a.min?w:a,{min:Infinity});
  ok(`every sphere drawn in a water box stands 8 px or more inside it (${wets.length} frames, ${new Set(wets.map(w=>w.key)).size} stages, ${wets.reduce((a,w)=>a+w.n,0)} sphere positions; narrowest ${wMin.min===Infinity?'-':wMin.min+' px at '+wMin.at+' '+wMin.key+', '+wMin.where})`,
    wets.length>0&&!wBad.length&&new Set(wets.map(w=>w.key)).size===21,wBad.slice(0,8));
  /* 2. the canvas text: no forbidden word, every sentence 14 words or fewer, no number on the hook, the cloud or the lamp */
  const ct=[];inst.forEach(x=>x.h.texts.forEach(t=>ct.push({at:x.at,sim:x.h.sim,t})));
  ok(`canvas text: no forbidden word or ellipsis (${ct.length} texts)`,!ct.some(x=>F.forbidden(x.t).length),ct.filter(x=>F.forbidden(x.t).length));
  ok('canvas text: every sentence 14 words or fewer',ct.every(x=>sents(x.t).every(s=>words(s)<=14)),ct.filter(x=>sents(x.t).some(s=>words(s)>14)));
  ok('no number drawn on the hook, the cloud or the lamp (formulas excepted)',!ct.some(x=>/^(catch|cloud|lamp)$/.test(x.sim)&&/\d/.test(x.t.replace(/[₀-₉⁰-⁹]/g,''))),ct.filter(x=>/^(catch|cloud|lamp)$/.test(x.sim)&&/\d/.test(x.t.replace(/[₀-₉⁰-⁹]/g,''))));
  /* 3. the slides' own words: forbidden words, the checks, Predict now, words, legend, missions, Next */
  const screen=FR.map(r=>r.text).join(' \n ');const fbAll=Object.values(DOM.checks).map(c=>c.opts.map(o=>o.fb||'').join(' ')).join(' ');
  ok('never on screen (slides and feedback): pH, strong acid, weak acid, 1.3%, sour, Lewis, an ellipsis',!F.forbidden(screen+' '+fbAll).length,F.forbidden(screen+' '+fbAll));
  const letters=Object.keys(CHECKS).map(s=>(DOM.checks[s]||{}).opts?(DOM.checks[s].opts.find(o=>o.ok==='1')||{}).l:null);
  ok(`the eleven checks' letters C, A, B, A, C, B, A, C, B, A, C (${letters.join(', ')}); no letter twice in a row`,eq(letters,['C','A','B','A','C','B','A','C','B','A','C']));
  Object.entries(CHECKS).forEach(([sid,[item,L0,lay]])=>{const c=DOM.checks[sid];if(!c){ok(`${sid}: a check card`,false);return}
    const bad=[];if(c.item!==item)bad.push('data-item '+c.item);if(c.lay!==lay||c.col!==(lay==='col'))bad.push('layout '+c.lay);if(c.opts.length!==3)bad.push(c.opts.length+' options');
    if(item!=='deck'){const P=LIVE.items[item];if(!P){bad.push('no page item');}else{
      if(cover(c.q,P.q)<.6)bad.push('stem '+cover(c.q,P.q).toFixed(2));
      c.opts.forEach(o=>{const best=P.opts.map(p=>({p,c:cover(o.t,p[0])})).sort((a,b)=>b.c-a.c)[0];if(best.c<.6)bad.push('option '+o.l+' '+best.c.toFixed(2));
        if((o.ok==='1')!==(best.p[1]===1))bad.push('option '+o.l+' right/wrong');if(cover(o.fb,best.p[2])<.6)bad.push('feedback '+o.l+' '+cover(o.fb,best.p[2]).toFixed(2));
        if(sents(o.fb).some(s=>words(s)>14))bad.push('feedback '+o.l+' over 14 words')});
      if(cover(c.ans.replace(/^[A-D]\.\s*/,''),P.opts.find(p=>p[1]===1)[2]+' '+P.opts.find(p=>p[1]===1)[0])<.6)bad.push('answer line')}}
    if(sents(c.q).some(s=>words(s)>14))bad.push('stem over 14 words');
    ok(`${sid} check (${item}, ${L0}, ${lay==='col'?'stacked':'one row'}): "${c.q}" ${c.opts.map(o=>o.l+' '+o.t).join(' / ')}; the page's words, cut`,!bad.length,bad)});
  const AG=LIVE.ag,agw=[AG[1],AG[2],AG[4]];
  ok(`Predict now: three questions, three options each, stacked (ag2, ag3, ag5); answers on slide 24 B, C, A (${DOM.pa.map(p=>p.l).join(', ')}), each reason the page's agree feedback, cut`,
    DOM.pn.length===3&&DOM.pn.every(q=>q.opts.length===3)&&eq(DOM.pa.map(p=>p.l),['B','C','A'])&&DOM.pa.every((p,i)=>cover(p.r,agw[i][2])>=.6&&cover(DOM.pn[i].q,agw[i][0])>=.3),{pa:DOM.pa,ag:agw.map(a=>a[2])});
  const G=LIVE.gloss,wbad=DOM.wc.filter(w=>!G[w.t]||G[w.t][1]!==w.es||cover(w.m,strip(G[w.t][0]))<.7);
  ok(`slide 5: eight word cards, each term the glossary's with its Spanish and its meaning cut (${DOM.wc.map(w=>w.t).join(', ')})`,DOM.wc.length===8&&!wbad.length,wbad);
  ok(`slide 5: the legend's four entries word for word (${DOM.leg.join(' | ')})`,eq(DOM.leg,['acid (gives H⁺)','base (takes H⁺)','H⁺ on the move','atom (color = which element)']));
  const T=LIVE.missions.order.map(k=>LIVE.missions.tabs[k]);
  ok(`slide 26: the three missions by name (${DOM.mi.map(m=>m.b+', '+m.c).join('; ')})`,eq(DOM.mi.map(m=>m.b),T.map(t=>t.title))&&eq(DOM.mi.map(m=>m.c),T.map(t=>(t.cases||t.items).length+' cases')));
  ok(`slide 26: the Next line, the page's cut ("${DOM.next}")`,DOM.next==='Next: Lesson 9.2 names the acids and bases you have met.'&&/names the acids and bases you have met/.test(F.PAGE));
  const DQP=strip(/class="dq[^"]*"[^>]*>([\s\S]*?)<\/(?:p|div)>/.exec(F.PAGE)?/class="dq[^"]*"[^>]*>([\s\S]*?)<\/(?:p|div)>/.exec(F.PAGE)[1]:'');
  ok(`slide 1: the driving question, the page's own words split at 14 (${DOM.dq.join(' / ')})`,DOM.dq.length===3&&DOM.dq.every(s=>words(s)<=14)&&F.PAGE.includes('Hydrogen chloride and ammonia react in the air, with no solution at all'),DQP.slice(0,200));
  ok(`slide 5: the four "I can" lines, one per objective (${DOM.ican.length})`,DOM.ican.length===4&&DOM.ican.every((l,i)=>l.startsWith('9.1.'+(i+1))));
  /* 4. numbers: the page's values and the computed mole counts; no other decimal on screen */
  const M1=mul(dec('0.25'),2),M2=add(dec('0.25'),M1),M3=mul(dec('0.12'),2),mx=[mul(dec('0.12'),2),dec('0.20'),dec('0.15')].map(x=>Number(show(x,2)));
  const NUMS=[['0.100 M HCl reads 39.1 mS/cm at 25 °C','0.100 M HCl reads 39.1 mS/cm at 25 °C.'],['1884','In 1884, Svante Arrhenius'],['1923','In 1923, Brønsted and Lowry'],
    ['two in every billion','about two water molecules in every billion are ionized'],['2 in every billion (the chip)',null],[`0.25 × 2 = ${show(M1,2)}`,'= '+show(M1,2)+' mol OH⁻'],[`0.25 + 0.50 = ${show(M2,2)}`,show(M2,2)+' mol of ions'],[`0.12 × 2 = ${show(M3,2)}`,'0.12 × 2 = '+show(M3,2)+' mol']];
  const scr=nb(screen);NUMS.forEach(([n,s])=>{if(s)ok(`printed: ${n} ("${s}")`,scr.includes(nb(s)))});
  ok(`computed: 0.12 mol Ba(OH)₂ gives the most OH⁻ (${mx.join(' > ')} mol), so A is right`,mx[0]>mx[1]&&mx[1]>mx[2]&&LIVE.items['u91-r3'].opts.find(o=>o[1]===1)[0].startsWith('0.12'));
  ok('the page prints 39.1, 1884, 1923 and the billion',['39.1','1884','1923','billion'].every(x=>F.PAGE.includes(x)));
  const decs=[...new Set((scr.replace(/Lessons? \d+\.\d+/g,'').match(/(?<![\d§.])\d+\.\d+(?![\d.])/g)||[]))],okDec=['0.100','39.1','0.25','0.50','0.75','0.12','0.24','0.20','0.15'];
  ok(`no other decimal on screen (${decs.join(', ')})`,decs.every(d=>okDec.includes(d)),decs.filter(d=>!okDec.includes(d)));
  /* 5. no answer before its frame */
  const pre=[];
  FR.forEach(r=>r.hosts.filter(h=>h.shown&&h.sim==='pass').forEach(h=>{const tags=[].concat(...(h.meta.tags||[]).map(g=>g.lines.map(l=>l.t)));
    const sn=r.s+1;if(sn<16&&tags.some(t=>/conjugate/.test(t)))pre.push(`s${sn}f${r.f} conjugate tag`);if(sn===16){const ruleF=FR.findIndex(x=>x.s===15&&/conjugate base: F/.test(x.text))-FR.findIndex(x=>x.s===15);if(r.f<ruleF&&tags.some(t=>/conjugate/.test(t)))pre.push(`s16f${r.f} conjugate tag before the rule`)}}));
  const s7ans=FR.find(r=>r.sid==='s07'&&r.check&&r.check.ans);FR.filter(r=>r.sid==='s07'&&s7ans&&r.f<s7ans.f).forEach(r=>r.hosts.forEach(h=>{if(h.shown&&h.stage==='ions')pre.push(`s7f${r.f} ions before the answer`)}));
  ['s08','s11','s12','s15'].forEach(sid=>{const P=FR.filter(r=>r.sid===sid),pf=P.findIndex(r=>/predict|Predict|Which|Watch the H|Follow the H⁺\. Which/.test(r.cue)||/Which (reactant|particle|molecule)|Where will it end up|What will its ions do/.test(r.text));
    P.forEach(r=>r.hosts.forEach(h=>{if(h.shown&&h.sim==='pass'&&r.f<pf&&[].concat(...(h.meta.tags||[]).map(g=>g.lines.map(l=>l.t))).some(t=>/^(acid|base)\b/.test(t)))pre.push(sid+'f'+r.f+' role tag before the prediction')}))});
  ok(`no answer before its frame: no role tag before its prediction, no ions picture on slide 7 before the answer, no conjugate tag before slide 16's rule card (${pre.length})`,!pre.length,pre);
  const ckf=FR.filter(r=>r.check&&CHECKS[r.sid]),badck=ckf.filter(r=>r.check.ans&&r.check.q||!r.check.ans&&!r.check.q);
  ok(`every check frame shows its question and no answer; every answer frame its answer line (${ckf.length} frames)`,!badck.length,badck.map(r=>r.sid+'f'+r.f));
  ok('no console errors (reduced motion)',!errors.length,errors);
  await page.context().close();
  /* 6. motion on, the test's paused clock: every animated entry by a press opens at rest and ends at rest */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const errs=[];
  cp.on('pageerror',e=>errs.push(e.message));await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  const DUR={pass:{pass:2000,back:2000,ions:800,apart:1500,solid:2000,roles:700,pairs:700},catch:1600,cloud:{gases:2000,cloud:1500,solid:1500},tests:1200,lamp:{base:2000,sugar:2000,ions:900}};
  const ms=(sim,st)=>sim==='pass'?DUR.pass[st.split('/')[1]]:typeof DUR[sim]==='number'?DUR[sim]:DUR[sim][st];
  const SAME=(sim,a,b)=>sim!=='pass'||a.split('/')[0]===b.split('/')[0];
  const moves=[];
  for(const r of FR){if(!r.f)continue;const prev=FR.find(x=>x.s===r.s&&x.f===r.f-1);
    for(const h of r.hosts){if(!h.shown)continue;const p=prev.hosts.find(x=>x.id===h.id);if(!p||!p.shown||p.stage===h.stage||!SAME(h.sim,p.stage,h.stage))continue;
      if(p.meta&&h.meta&&p.meta.cur&&h.meta.cur&&p.meta.cur.room!==h.meta.cur.room)continue;   // a change of room (slide 15's side column to the band) redraws at once, as a scene change
      const order=h.sim==='pass'?F.KEYS[h.stage.split('/')[0]].map(k=>h.stage.split('/')[0]+'/'+k):F.ORDER[h.sim];if(order.indexOf(h.stage)<order.indexOf(p.stage))continue;
      const snap=()=>cp.evaluate(id=>{const c=Deck.sims[id].meta().cur||{};const r=c.rec||{};return {kf:r.kf!=null?r.kf:c.kf,atoms:r.atoms||null,ball:c.ball||null,tester:c.tester||null}},h.id);
      await cp.evaluate(([s,f])=>Deck.go(s,f),[r.s,r.f-1]);await cp.clock.runFor(600);const a0=await snap();
      await cp.keyboard.press('PageDown');let t=0;const run=async to=>{while(t<to){await cp.clock.runFor(1000/60);t+=1000/60}};
      await run(150);const a1=await snap();const D=ms(h.sim,h.stage);await run(D+300);const a2=await snap();await run(D+600);const a3=await snap();
      const disp=(x,y)=>{if(x.atoms&&y.atoms){let m=0;y.atoms.forEach(q=>{const p=x.atoms.find(p=>p.id===q.id)||null;if(p)m=Math.max(m,Math.hypot(q.x-p.x,q.y-p.y))});return m}
        if(x.ball&&y.ball)return Math.hypot(y.ball[0]-x.ball[0],y.ball[1]-x.ball[1]);if(x.tester&&y.tester&&h.stage!=='ions')return Math.hypot(y.tester[0]-x.tester[0],y.tester[1]-x.tester[1]);
        return Math.abs((y.kf||0)-(x.kf||0))*({catch:780,cloud:300,tests:330,lamp:h.stage==='ions'?0:800}[h.sim]||0)};
      moves.push({at:`s${r.s+1}f${r.f}`,sim:h.sim,from:p.stage,to:h.stage,d150:+disp(a0,a1).toFixed(2),endMove:+disp(a2,a3).toFixed(2),kf:a3.kf})}}
  const mb=moves.filter(m=>m.d150>3||m.endMove>0.01||Math.abs(m.kf-Math.round(m.kf))>1e-6);
  ok(`with motion on, every animated entry opens at rest (3 px or less at 150 ms; largest ${Math.max(0,...moves.map(m=>m.d150))} px) and ends at rest by its duration plus 0.3 s (${moves.length} entries)`,moves.length>=25&&!mb.length,mb);
  ok('no console errors (motion on)',!errs.length,errs);
  await ctx.close();
  L.save(`chem-${theme}.json`,{res,moves,placed});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem ${theme}: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions, ${Object.keys(placed).length} stages placed, ${moves.length} animated entries`);await browser.close();process.exitCode=n?1:0;
})();
