// Chemistry audit of Lesson 9.2 as placed in the deck (brief 01 C4; plan section 10), in 9.1's pattern. facts.js recomputes every fact
// from the lesson page itself (unit9/lesson-9-2.html: window.LIVE and the model's ANIONS and HYDROXIDES), never from sims.html. Here,
// with reduced motion, on every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, every label, formula
// and shape 12 px or more inside the panel (so every canvas formula 8 px or more), a zoom sub-unit, the layout inside its room; the
// layout laid out again from empty caches gives the same boxes (no layout kept from before the web font loaded: 9.1's fontKey lesson);
// every meta() fact of facts.js STAGES on every placed instance; all 44 stages placed. The page's words: the driving question, the four
// objectives, the rule cards cut from the page, the eleven checks' stems, options and feedback against the page's items (letters B, A,
// C, B, A, C, B, A, C, B, A; data-item; one row or stacked as the plan says; no 2 + 1), Predict now and its answers (C, A, B) against the
// agree statements, the five word cards' Spanish and meanings against the glossary, the legend's six entries word for word, the worked
// examples used (we1, we3, we4, we5, we7, we8, we9), the missions by name, the Next line; every charge sum on screen recomputed. Never on
// screen (slides, feedback, canvas): pH, strong, weak, per-, hypo-, perchlor, %, dihydroxidodioxidosulfur, an ellipsis; every sentence
// of canvas text 14 words or fewer. No answer before its frame (plan section 10): no HI row before slide 6's answer, no sulfur acid name
// before slide 10's answer, no acidic-H ring before slide 15's answer, no "NH₃(aq), aqueous ammonia" label before slide 18's answer,
// no "iron(III)" or Fe³⁺ before slide 17's prediction is answered; each check frame with no answer, each answer frame with it. 8.6's
// stack guard: each stacked band or column shows one child at a time. With motion on (the test's paused clock): every animated entry
// by a press opens at rest (3 px or less at 150 ms where the animation records its tiles or spheres, else 600 or fewer pixels changed)
// and ends at rest by its duration plus 0.3 s. Run by suite.py (DECK and OUT from the environment; the theme from the first argument).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),F=require('./facts');
const {eq,LIVE,strip}=F;
const nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9(−+])/).filter(Boolean);
const toks=s=>nb(strip(s)).toLowerCase().replace(/[.,:;?!"()]/g,' ').split(/\s+/).filter(w=>w.length>1&&!/^(the|a|an|of|and|it|is|to|in)$/.test(w));
const cover=(part,whole)=>{const W=new Set(toks(whole)),P=toks(part);return P.length?P.filter(w=>W.has(w)).length/P.length:0};
/* the plan's checks (section 5): slide, item, letter, layout */
const CHECKS={s06:['u92-r1','B','row'],s07:['u92-r10','A','row'],s08:['u92-r2','C','row'],s09:['u92-r3','B','col'],s10:['u92-r4','A','col'],s11:['u92-r12','C','col'],
  s12:['u92-r5','B','row'],s15:['u92-r6','A','col'],s16:['u92-r8','C','row'],s17:['u92-r9','B','col'],s18:['u92-r11','A','col']};
const PAGETEXT=strip(F.PAGE.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,' '));
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL92);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  await page.evaluate(()=>document.fonts.ready.then(()=>1));await page.waitForTimeout(300);
  /* every frame: its hosts (shown, stage, meta, canvas texts, painter floors, the label boxes now and after an empty-cache redraw), the
     visible body text (sub- and superscripts as characters), the check card's state, the stacks showing more than one child */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&p.closest(skip))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹¹²³⁺⁻])/g,'$1').trim()};
    const boxes=id=>{const B=document.getElementById(id).__boxes;return B?B.labels.map(l=>[l.text,Math.round(l.x0*2)/2,Math.round(l.y0*2)/2,Math.round(l.x1*2)/2,Math.round(l.y1*2)/2].join(' ')):[]};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const me=m.meta(),c=me.cur||{},b0=boxes(h.id);window.__sims92.dev.clear();m.redraw&&m.redraw();const b1=boxes(h.id);
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,panel:window.__panel92(h.id),texts:c.texts||[],fresh:JSON.stringify(b0)===JSON.stringify(b1),nb:b0.length}});
        const stacks=[...S.el.querySelectorAll('.stack')].map(st=>({id:st.id||(st.closest('[id]')||{}).id||'?',shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1);
        out.push({s,f,sid:S.id,hosts:H,text:vtext(body),textNoCheck:vtext(body,'.check'),check:ck&&vis(ck)?{q:vis(document.getElementById(S.id+'-q')),ans:vis(document.getElementById(S.id+'-ans'))}:null,cue:document.getElementById('cue').textContent,stacks})})});
    return out});
  const DOM=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const txt=e=>{let t='';e.childNodes.forEach(n=>{if(n.nodeType===3)t+=n.textContent;else if(n.tagName==='SUB')t+=n.textContent.replace(/\d/g,d=>sub[d]);else if(n.tagName==='SUP')t+=n.textContent.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻');else if(n.tagName!=='svg')t+=txt(n)});return t};
    const T=e=>e?txt(e).replace(/[\s\u00a0]+/g,' ').trim():null;
    const checks={};document.querySelectorAll('.card.check[data-item]').forEach(c=>{const sid=c.id.replace('-check','');checks[sid]={item:c.dataset.item,q:T(c.querySelector('.q')),
      lay:c.querySelector('.opts').dataset.lay,col:c.querySelector('.opts').classList.contains('col1'),ans:T(c.querySelector('.ans')),
      opts:[...c.querySelectorAll('.opt')].map(o=>({l:o.querySelector('b').textContent,t:T(o.querySelector('span')),ok:o.dataset.ok,fb:o.dataset.fb}))}});
    const pn=[...document.querySelectorAll('#s04 .check')].map(c=>({q:T(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt>span')].map(T)}));
    const pa=[...document.querySelectorAll('#s24 .phaseA .check')].map(c=>({l:c.querySelector('.opt b').textContent,t:T(c.querySelector('.opt span')),r:T(c.querySelector('.reason'))}));
    const wc=[...document.querySelectorAll('#s05 .wcard')].map(w=>({t:T(w.querySelector('.t')),es:T(w.querySelector('.es')),m:T(w.querySelector('.m'))}));
    const leg=[...document.querySelectorAll('#s05 .legend>span>.lt')].map(T);
    const mi=[...document.querySelectorAll('#s26 .mission')].map(m=>({b:T(m.querySelector('b')),c:T(m.querySelector('span'))}));
    const dq=[...document.querySelectorAll('#s01 .dq p:not(.tag)')].map(T),next=T(document.querySelector('#s26 .card .big'));
    const ican=[...document.querySelectorAll('#s05 .ican li')].map(li=>T(li));
    const rules=[...document.querySelectorAll('.card.rule')].map(c=>({id:c.id,lines:[...c.querySelectorAll('p.big')].map(T)}));
    return {checks,pn,pa,wc,leg,mi,dq,next,ican,rules}});
  /* 1. the animations as placed: floors and the stage facts on every instance */
  const placed={},inst=[];
  FR.forEach(r=>r.hosts.filter(h=>h.shown).forEach(h=>{const key=h.sim+':'+h.stage,c=h.meta.cur||{};placed[key]=(placed[key]||0)+1;inst.push({at:`s${r.s+1}f${r.f}`,key,h,r});
    ok(`s${r.s+1}f${r.f} ${h.sim} ${h.stage}: labels 36 px (${h.minFont}), shapes 60 px (${c.minShape}), no text cut, every label, formula and shape 12 px or more inside the panel (${h.panel.min}), ${h.units} zoom sub-units, inside its room (${c.room})`,
      (h.minFont==null||h.minFont>=36)&&c.minShape>=60&&h.out===0&&h.panel.min>=12&&h.units>=1&&c.fits===true,{panel:h.panel,fits:c.fits,minShape:c.minShape,minFont:h.minFont})}));
  const stale=inst.filter(x=>!x.h.fresh);
  ok(`every placed frame laid out again from empty layout caches draws the same label boxes (${inst.length} frames, ${inst.reduce((a,x)=>a+x.h.nb,0)} labels): no layout kept from before the web font loaded`,inst.length>=60&&!stale.length,stale.map(x=>x.at+' '+x.key));
  const STG=Object.fromEntries(F.STAGES.map(([sim,st,fn])=>[sim+':'+st,fn]));
  const byKey={};inst.forEach(x=>{(byKey[x.key]=byKey[x.key]||[]).push(x)});
  Object.entries(byKey).forEach(([k,xs])=>{const fn=STG[k];if(!fn){ok(`${k}: a stage of section 4`,false);return}const bad=xs.map(x=>({at:x.at,r:fn(x.h.meta)})).filter(y=>!y.r[1]);
    ok(`${k}: facts.js on its ${xs.length} placed frame${xs.length>1?'s':''} (${xs.map(x=>x.at).join(', ')}): `+fn(xs[0].h.meta)[0].slice(0,300),!bad.length,bad.map(b=>({at:b.at,i:b.r[2]})))});
  const all=F.STAGES.map(([sim,st])=>sim+':'+st),miss=all.filter(k=>!placed[k]);
  ok(`every stage of section 4 is placed (44: ${all.length-miss.length} placed${miss.length?', missing '+miss.join(', '):''})`,!miss.length&&all.length===44);
  /* 2. the canvas text: no forbidden word, every sentence 14 words or fewer */
  const ct=[];inst.forEach(x=>x.h.texts.forEach(t=>ct.push({at:x.at,sim:x.h.sim,t})));
  ok(`canvas text: no forbidden word or ellipsis (${ct.length} texts)`,ct.length>200&&!ct.some(x=>F.forbidden(x.t).length),ct.filter(x=>F.forbidden(x.t).length));
  ok('canvas text: every sentence 14 words or fewer',ct.every(x=>sents(x.t).every(s=>words(s)<=14)),ct.filter(x=>sents(x.t).some(s=>words(s)>14)));
  /* 3. the slides' own words */
  const screen=FR.map(r=>r.text).join(' \n ');const fbAll=Object.values(DOM.checks).map(c=>c.opts.map(o=>o.fb||'').join(' ')).join(' ');
  ok('never on screen (slides and feedback): pH, strong, weak, per-, hypo-, perchlor, %, dihydroxidodioxidosulfur, an ellipsis',!F.forbidden(screen+' '+fbAll).length,F.forbidden(screen+' '+fbAll));
  const letters=Object.keys(CHECKS).map(s=>(DOM.checks[s]||{}).opts?(DOM.checks[s].opts.find(o=>o.ok==='1')||{}).l:null);
  ok(`the eleven checks' letters B, A, C, B, A, C, B, A, C, B, A (${letters.join(', ')}); no letter twice in a row`,eq(letters,['B','A','C','B','A','C','B','A','C','B','A'])&&letters.every((l,i)=>!i||l!==letters[i-1]));
  const STATE=/\((?:aq|g|l|s)\)/;
  Object.entries(CHECKS).forEach(([sid,[item,L0,lay]])=>{const c=DOM.checks[sid];if(!c){ok(`${sid}: a check card`,false);return}
    const bad=[];if(c.item!==item)bad.push('data-item '+c.item);if(c.lay!==lay||c.col!==(lay==='col'))bad.push('layout '+c.lay);if(c.opts.length!==3)bad.push(c.opts.length+' options');
    const P=LIVE.items[item];if(!P){bad.push('no page item');}else{
      if(cover(c.q,P.q)<.6)bad.push('stem '+cover(c.q,P.q).toFixed(2));
      c.opts.forEach(o=>{const exact=P.opts.find(p=>nb(strip(p[0]))===o.t),best=exact?{p:exact,c:1}:P.opts.map(p=>({p,c:cover(o.t,p[0])})).sort((a,b)=>b.c-a.c)[0];if(best.c<.6)bad.push('option '+o.l+' '+best.c.toFixed(2));
        if((o.ok==='1')!==(best.p[1]===1))bad.push('option '+o.l+' right/wrong');if(cover(o.fb,best.p[2])<.6)bad.push('feedback '+o.l+' '+cover(o.fb,best.p[2]).toFixed(2));
        if(sents(o.fb).some(s=>words(s)>14))bad.push('feedback '+o.l+' over 14 words')});
      const R=P.opts.find(p=>p[1]===1);if(cover(c.ans.replace(/^[A-D]\.\s*/,''),R[2]+' '+R[0])<.6)bad.push('answer line')}
    if(sents(c.q).some(s=>words(s)>14))bad.push('stem over 14 words');
    if(STATE.test(c.q)&&!['u92-r1','u92-r10','u92-r11'].includes(item))bad.push('a state symbol in the stem where it is not the question\'s point');
    ok(`${sid} check (${item}, ${L0}, ${lay==='col'?'stacked':'one row'}): "${c.q}" ${c.opts.map(o=>o.l+' '+o.t).join(' / ')}; the page's words, cut`,!bad.length,bad)});
  const AG=LIVE.ag,agw=[AG[0],AG[2],AG[4]];
  ok(`Predict now: three questions, three options each, stacked (ag1, ag3, ag5); answers on slide 24 C, A, B (${DOM.pa.map(p=>p.l).join(', ')}), each reason the page's agree feedback, cut`,
    DOM.pn.length===3&&DOM.pn.every(q=>q.opts.length===3)&&eq(DOM.pa.map(p=>p.l),['C','A','B'])&&DOM.pa.every((p,i)=>cover(p.r,agw[i][2])>=.6&&cover(DOM.pn[i].q,agw[i][0])>=.3&&DOM.pn[i].opts['CAB'.charCodeAt(i)-65]===p.t),{parts:DOM.pa.map((p,i)=>[+cover(p.r,agw[i][2]).toFixed(2),+cover((DOM.pn[i]||{}).q||'',agw[i][0]).toFixed(2),((DOM.pn[i]||{}).opts||[])['CAB'.charCodeAt(i)-65]===p.t]),pn:DOM.pn});
  const G=LIVE.gloss,wbad=DOM.wc.filter(w=>!G[w.t]||G[w.t][1]!==w.es||cover(w.m,strip(G[w.t][0]))<.7);
  ok(`slide 5: the page's five word cards, each term the glossary's with its Spanish and its meaning cut (${DOM.wc.map(w=>w.t+' / '+w.es).join(', ')})`,DOM.wc.length===5&&eq(DOM.wc.map(w=>w.t),LIVE.vocab)&&!wbad.length,wbad);
  ok(`slide 5: the legend's six entries, 9.1's four word for word, then 9.2's two (${DOM.leg.join(' | ')})`,eq(DOM.leg,['acid (gives H⁺)','base (takes H⁺)','H⁺ on the move','atom (color = which element)','neither acid nor base','piece a rule adds']));
  const T=LIVE.missions.order.map(k=>LIVE.missions.tabs[k]);
  ok(`slide 26: the three missions by name (${DOM.mi.map(m=>m.b+', '+m.c).join('; ')})`,eq(DOM.mi.map(m=>m.b),T.map(t=>t.title))&&eq(DOM.mi.map(m=>m.c),T.map(t=>(t.cases||t.items).length+' cases')));
  ok(`slide 26: the Next line, the page's cut before "with pH" ("${DOM.next}")`,DOM.next==='Next: Lesson 9.3 measures how acidic a solution is.'&&/Lesson 9\.3 then measures how acidic a solution is/.test(F.PAGE));
  ok(`slide 1: the driving question, the page's own words in its two sentences (${DOM.dq.join(' / ')})`,DOM.dq.length===2&&DOM.dq.every(s=>words(s)<=14)&&F.PAGE.includes('<p>'+DOM.dq.join(' ')+'</p>'));
  const OB=Object.entries(LIVE.obj);
  ok(`slide 5: the four "I can" lines, one per objective, each the plan's line from the page's objective, 0.4 or more of its words the page's (${DOM.ican.map(l=>l.slice(0,5)).join(', ')})`,DOM.ican.length===4&&DOM.ican.every((l,i)=>l.startsWith(OB[i][0])&&cover(l.slice(6),OB[i][1].t)>=.4),DOM.ican.map((l,i)=>cover(l.slice(6),OB[i][1].t).toFixed(2)));
  const rl=[].concat(...DOM.rules.map(r=>r.lines.map(t=>({id:r.id,t,c:cover(t,PAGETEXT)})))),rlow=rl.filter(x=>x.c<.6),rmin=rl.reduce((a,x)=>x.c<a.c?x:a,{c:2});
  ok(`the rule cards cut from the page: every line's words are the page's (${rl.length} lines on ${DOM.rules.length} cards, 0.6 or more of each line's words; lowest ${rmin.c.toFixed(2)}, "${rmin.t}")`,rl.length>=20&&!rlow.length,rlow);
  /* the worked examples used: their results on screen, and in the page's worked example */
  const WE=LIVE.we,weT=k=>strip(JSON.stringify(WE[k])),scr=nb(screen);
  const WEU=[['we1','hydrobromic acid','s11'],['we3','nitrous acid','s19'],['we4','H₃PO₄','s19'],['we4','3(+1) + (−3) = 0','s19'],['we5','H₂CO₃','s22'],['we7','iron(III) hydroxide','s17'],['we7','z + 3(−1) = 0','s17'],
    ['we8','Mg(OH)₂','s19'],['we8','(+2) + 2(−1) = 0','s19'],['we9','copper(II) hydroxide','s19']];
  const wb=WEU.filter(([k,s,sid])=>!(weT(k).includes(s)&&nb(FR.filter(r=>r.sid===sid).map(r=>r.text).join(' ')).toLowerCase().includes(s.toLowerCase())));
  ok(`the worked examples used (we1, we3, we4, we5, we7, we8, we9): each result on its slide and in the page's example (${WEU.map(w=>w[0]+' "'+w[1]+'"').join('; ')})`,!wb.length,wb);
  /* the charge sums on screen, recomputed: n(+a) + m(−b) = 0 */
  const SUMS=[...new Set((scr.match(/\d*\([+−]\d\) \+ \d*\([+−]\d\) = 0/g)||[]))];
  const sumBad=SUMS.filter(s=>{const m=/(\d*)\(([+−])(\d)\) \+ (\d*)\(([+−])(\d)\) = 0/.exec(s);const v=(n,sg,d)=>(n?+n:1)*(sg==='+'?1:-1)*(+d);return v(m[1],m[2],m[3])+v(m[4],m[5],m[6])!==0});
  ok(`every charge sum on screen balances (${SUMS.join('; ')})`,SUMS.length>=3&&!sumBad.length,sumBad);
  ok('the page prints the sums 2(+1) + (−2) = 0, 3(+1) + (−3) = 0 and z + 3(−1) = 0',['2(+1) + (−2) = 0','3(+1) + (−3) = 0','z + 3(−1) = 0'].every(s=>PAGETEXT.includes(s)||strip(JSON.stringify(LIVE)).includes(s)));
  /* 4. no answer before its frame (plan section 10) */
  const pre=[],fr=sid=>FR.filter(r=>r.sid===sid),ansF=sid=>{const x=fr(sid).find(r=>r.check&&r.check.ans);return x?x.f:99};
  fr('s06').filter(r=>r.f<ansF('s06')).forEach(r=>{if(/hydroiodic/.test(r.textNoCheck))pre.push('s6f'+r.f+' hydroiodic acid before the answer')});
  FR.filter(r=>r.s+1<10||(r.sid==='s10'&&r.f<ansF('s10'))).forEach(r=>{if(/(?<![a-z])sulfur(ic|ous)/i.test(r.textNoCheck))pre.push(`s${r.s+1}f${r.f} a sulfur acid name on screen`);
    r.hosts.filter(h=>h.shown).forEach(h=>{if((h.texts||[]).some(t=>/(?<![a-z])sulfur(ic|ous)/i.test(t)))pre.push(`s${r.s+1}f${r.f} a sulfur acid name on the canvas`)})});
  fr('s15').filter(r=>r.f<ansF('s15')).forEach(r=>r.hosts.filter(h=>h.shown&&h.sim==='oxy').forEach(h=>{if(h.meta.acidicH&&h.meta.acidicH.ring)pre.push('s15f'+r.f+' the acidic-H ring before the answer')}));
  fr('s18').filter(r=>r.f<ansF('s18')).forEach(r=>{if(/NH₃\(aq\), aqueous ammonia/.test(r.textNoCheck))pre.push('s18f'+r.f+' the new label\'s words on the slide');
    r.hosts.filter(h=>h.shown&&h.sim==='jar').forEach(h=>{if(h.meta.newLabel)pre.push('s18f'+r.f+' the new label before the answer')})});
  const s17a=fr('s17').findIndex(r=>/So iron is Fe³⁺/.test(r.text));
  fr('s17').filter(r=>r.f<s17a).forEach(r=>{if(/iron\(III\)|Fe³⁺/.test(r.text))pre.push('s17f'+r.f+' iron(III) on the slide');r.hosts.filter(h=>h.shown).forEach(h=>{if((h.texts||[]).some(t=>/\(III\)|Fe³⁺/.test(t)))pre.push('s17f'+r.f+' iron(III) on the canvas')})});
  ok(`no answer before its frame: no HI row before slide 6's answer, no sulfur acid name before slide 10's, no acidic-H ring before slide 15's, no new label before slide 18's, no iron(III) before slide 17's prediction is answered (frame ${s17a}) (${pre.length})`,!pre.length&&s17a>0,pre);
  /* fix round 01a: slide 18 asks u92-r11 before its rule card, so the card closes the argument and never gives the answer early */
  const r18=fr('s18').find(r=>/It keeps its own name/.test(r.text));
  ok(`slide 18: the rule card after u92-r11's answer (answer frame ${ansF('s18')}, rule card frame ${r18?r18.f:'none'})`,!!r18&&r18.f>ansF('s18'),r18&&r18.f);
  const ckf=FR.filter(r=>r.check&&CHECKS[r.sid]),badck=ckf.filter(r=>r.check.ans&&r.check.q||!r.check.ans&&!r.check.q);
  ok(`every check frame shows its question and no answer; every answer frame its answer line (${ckf.length} frames)`,ckf.length>=22&&!badck.length,badck.map(r=>r.sid+'f'+r.f));
  /* 5. 8.6's stack guard */
  const STK=FR.filter(x=>x.stacks.length).map(x=>`s${x.s+1}f${x.f}: `+x.stacks.map(k=>k.id+' shows '+k.shown.join(' + ')).join('; '));
  ok('every frame: each stacked band shows one line at a time (8.6\'s stack guard)',!STK.length,STK);
  ok('no console errors (reduced motion)',!errors.length,errors);
  await page.context().close();
  /* 6. motion on, the test's paused clock: every animated entry by a press opens at rest and ends at rest */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const errs=[];
  cp.on('pageerror',e=>errs.push(e.message));await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  const moves=[];
  for(const r of FR){if(!r.f)continue;const prev=FR.find(x=>x.s===r.s&&x.f===r.f-1);
    for(const h of r.hosts){if(!h.shown)continue;const p=prev.hosts.find(x=>x.id===h.id);if(!p||!p.shown||p.stage===h.stage)continue;
      const sc=h.sim==='shelf'?'shelf':h.stage.split('/')[0];if(sc!==(h.sim==='shelf'?'shelf':p.stage.split('/')[0]))continue;   // a scene change draws at once
      const order=F.ORDER[h.sim];if(order.indexOf(h.stage)<order.indexOf(p.stage))continue;
      const snap=()=>cp.evaluate(id=>{const c=Deck.sims[id].meta().cur||{};const r=c.rec||{};return {kf:r.kf!=null?r.kf:c.kf,atoms:r.atoms||null,tiles:r.tiles||null}},h.id);
      const grab=()=>cp.evaluate(id=>{const c=document.getElementById(id).querySelector('canvas');window.__pix0=c.getContext('2d').getImageData(0,0,c.width,c.height).data},h.id);
      const changed=()=>cp.evaluate(id=>{const c=document.getElementById(id).querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,a=window.__pix0;let n=0;
        if(!a||a.length!==d.length)return -1;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-a[i])>64||Math.abs(d[i+1]-a[i+1])>64||Math.abs(d[i+2]-a[i+2])>64)n++;return n},h.id);
      await cp.evaluate(([s,f])=>Deck.go(s,f),[r.s,r.f-1]);await cp.clock.runFor(600);const a0=await snap();await grab();
      await cp.keyboard.press('PageDown');let t=0;const run=async to=>{while(t<to){await cp.clock.runFor(1000/60);t+=1000/60}};
      await run(150);const a1=await snap(),px=await changed();const D=F.msOf(h.sim,h.stage);await run(D+300);const a2=await snap();await run(D+600);const a3=await snap();
      const disp=(x,y)=>{const A=x.atoms&&y.atoms?[x.atoms,y.atoms]:x.tiles&&y.tiles?[x.tiles,y.tiles]:null;if(!A)return null;let m=0;A[1].forEach(q=>{const p=A[0].find(p=>p.id===q.id);if(p)m=Math.max(m,Math.hypot(q.x-p.x,q.y-p.y))});return m};
      const d150=disp(a0,a1),dEnd=disp(a2,a3);
      moves.push({at:`s${r.s+1}f${r.f}`,sim:h.sim,from:p.stage,to:h.stage,ms:D,d150:d150==null?null:+d150.toFixed(2),px150:d150==null?px:null,endMove:dEnd==null?0:+dEnd.toFixed(2),kf:a3.kf})}}
  const mb=moves.filter(m=>(m.d150!=null?m.d150>3:m.px150>600)||m.endMove>0.01||Math.abs(m.kf-Math.round(m.kf))>1e-6);
  ok(`with motion on, every animated entry opens at rest (3 px or less at 150 ms, largest ${Math.max(0,...moves.map(m=>m.d150||0))} px; or 600 or fewer pixels changed where nothing is recorded, largest ${Math.max(0,...moves.map(m=>m.px150||0))}) and ends at rest by its duration plus 0.3 s (${moves.length} entries)`,moves.length>=25&&!mb.length,mb);
  ok('no console errors (motion on)',!errs.length,errs);
  await ctx.close();
  L.save(`chem-${theme}.json`,{res,moves,placed});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem ${theme}: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions, ${Object.keys(placed).length} stages placed, ${moves.length} animated entries`);await browser.close();process.exitCode=n?1:0;
})();
