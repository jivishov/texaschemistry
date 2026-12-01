// Lesson 5.2 bench check (step 01): opens the scratch deck (build.py 5 2 --scratch), visits every stage of the seven animations and
// asserts every meta() fact of plan section 4 (facts.js: recomputed from workshop/lessons/5-2.md "Data the deck may use"; chem.js asserts
// the same facts on the deck's placed instances), the painter's smallest label (36 px or more), the smallest primary shape (60 px or
// more), nothing cut at the canvas edge, no live stage (the test-time instrumentation, and a still canvas at rest with motion on), the
// still frame of every stage under reduced motion, and a tween on a stage change.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/5-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),{facts,show,SHEET,WRONG,SYMBOLS,symbolCheck,paintedSymbols,crystalCheck,sameCount,symTxt,INSIDE,insideCheck}=require('./facts');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* the lesson sheet's molar masses and wrong values, computed from the formulas by the display rule */
  Object.entries(SHEET).forEach(([f,v])=>ok(`molar mass of ${f}: ${v} g/mol computed from its formula`,show(f)===v,show(f)));
  Object.entries(WRONG).forEach(([f,v])=>ok(`the reading's wrong value ${v} (${f}) computed from its wrong formula`,show(f)===v,show(f)));
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s}}));
  /* every stage: label floor, shape floor, nothing cut at the edge, no live stage, at least one zoom sub-unit, and its meta() facts */
  for(const r of list){const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];return {meta:m.meta(),minFont:m.minFont,outText:m.outText,live:!!m.host.__live,units:(m.units&&m.units()||[]).length}},[r.i,r.host]);
    const m=v.meta,key=r.sim+':'+r.stage;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: primary shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: no canvas text cut at the edge`,v.outText===0,v.outText);
    ok(`${key}: not a live stage (instrumentation)`,!v.live);
    ok(`${key}: zoom sub-units`,v.units>=1,v.units);
    facts(r.sim,r.stage,m).forEach(([n,p,i])=>ok(n,p,p?undefined:i))}
  /* brief 01a: the ions' symbols on NH4SO4/group, CaOH2/formula and CaOH2/add, twice: from meta()'s projected sphere centres and radii
     (no symbol's centre inside a nearer sphere's disc; the counts), and from the painter's own record (the instrumentation's label and
     disc boxes: no sphere symbol under a disc painted after it; the same counts) */
  for(const [stage,want] of Object.entries(SYMBOLS)){const r=list.find(x=>x.sim==='molarBuilder'&&x.stage===stage);
    if(!r){ok(`molarBuilder:${stage}: has a scratch slide`,false);continue}
    const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];m.redraw();return {meta:m.meta(),boxes:m.host.__boxes}},[r.i,r.host]);
    const c=symbolCheck(v.meta.spheres||[]),pt=paintedSymbols(v.boxes);
    ok(`molarBuilder:${stage}: symbols from the projected spheres ${symTxt(c.count)} (want ${symTxt(want)}), no centre inside a nearer disc`,sameCount(c.count,want)&&!c.centreIn.length&&!c.boxIn.length,c);
    ok(`molarBuilder:${stage}: symbols in the painter's record ${pt?symTxt(pt.count):'none recorded'} (want ${symTxt(want)}), none under a later disc`,pt&&sameCount(pt.count,want)&&!pt.under.length,pt)}
  /* brief 01b: the NaCl crystal stages that pick out ions, from meta()'s projected spheres (facts.js crystalCheck and symbolCheck, as above)
     and from the painter's own record: on pair 27 sphere symbols painted, the picked-out pair's two clear of every disc painted after them; on six 7 sphere symbols
     (+ 1, − 6), none under a disc painted after it */
  for(const stage of ['pair','six']){const r=list.find(x=>x.sim==='naclUnit'&&x.stage===stage);
    if(!r){ok(`naclUnit:${stage}: has a scratch slide`,false);continue}
    const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];m.redraw();return {meta:m.meta(),boxes:m.host.__boxes}},[r.i,r.host]);
    const c=crystalCheck(v.meta),pt=paintedSymbols(v.boxes),sl=(v.boxes&&v.boxes.labels||[]).filter(l=>l.scene);
    ok(`naclUnit:${stage}: every drawn ion opaque, none between alpha 0.01 and 0.99 (${c.drawn} drawn, ${c.hidden} faded out)`,c.drawn===c.opaque&&c.mid===0&&c.drawn===(stage==='pair'?27:7),c);
    if(stage==='pair'){const B=v.boxes||{},pl=c.picked.map(q=>sl.find(l=>Math.abs((l.x0+l.x1)/2-q.lx)<=1&&Math.abs((l.y0+l.y1)/2-q.ly)<=1)).filter(Boolean);
      const under=pl.filter(l=>(B.shapes||[]).some(s=>s.disc&&s.i>l.i&&Math.hypot((l.x0+l.x1)/2-s.disc.cx,(l.y0+l.y1)/2-s.disc.cy)<s.disc.r));
      ok(`naclUnit:pair: the painter's record holds 27 sphere symbols; the picked-out pair's "+" and "−" found there (${pl.map(l=>l.text).sort().join(' ')}), neither under a disc painted after it`,
        sl.length===27&&pl.map(l=>l.text).sort().join()==='+,−'&&!under.length,{n:sl.length,found:pl.length,under:under.length})}
    else ok(`naclUnit:six: symbols in the painter's record ${pt?symTxt(pt.count):'none recorded'} (want + 1, − 6), none under a later disc`,pt&&sameCount(pt.count,{'+':1,'−':6})&&!pt.under.length,pt)}
  /* brief 01c: every stage, the drawings inside the borders of their boxes (facts.js insideCheck, from meta().inside and the painter's
     record): every label and shape, and every mark, at least M px inside the panel's border; every drawing in a declared box (station,
     card, chip, table box, formula box, tray) at least P px inside it; each station's icon and word on one centre line */
  for(const r of list){const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];m.redraw();return {ins:m.meta().inside,boxes:m.host.__boxes}},[r.i,r.host]);
    const c=insideCheck(v.ins,v.boxes);
    ok(`${r.sim}:${r.stage}: inside the borders: ${c.items} drawings and ${c.marks} marks ${INSIDE.M} px or more inside the panel (closest ${c.minM} px); ${c.boxes} boxes, their drawings ${INSIDE.P} px or more inside (closest ${c.minP} px)${c.rows?'; '+c.rows+' station rows, icon and word centre lines '+c.rowMax+' px apart':''}`,!c.fails.length,c.fails)}
  /* reduced motion: every stage is one still frame */
  let still=0;const moving=[];for(const r of list){await page.evaluate(i=>Deck.go(i,0),r.i);await L.wait(page,120);const a=await page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),r.host);await L.wait(page,500);
    const b=await page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),r.host);if(a===b)still++;else moving.push(r.sim+':'+r.stage)}
  ok(`reduced motion: every stage holds one still frame (${still} of ${list.length})`,still===list.length,moving);
  /* motion on: no stage keeps redrawing at rest (no live stages) */
  const mo=await L.open({browser,reduced:false});let rest=0;const live=[];
  for(const r of list){await mo.page.evaluate(i=>Deck.go(i,0),r.i);await L.wait(mo.page,1000);const a=await mo.page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),r.host);await L.wait(mo.page,400);
    const b=await mo.page.evaluate(id=>document.querySelector('#'+id+' canvas').toDataURL(),r.host);if(a===b)rest++;else live.push(r.sim+':'+r.stage)}
  ok(`motion on: every stage is still at rest, so no stage is live (${rest} of ${list.length})`,rest===list.length,live);
  /* a tween: the NaCl crystal from crystal to pair with motion on: mid-way (300 ms) the canvas differs from both ends, then it holds still */
  {const a=list.find(r=>r.sim==='naclUnit'&&r.stage==='crystal');const t=await mo.page.evaluate(([i,id])=>new Promise(res=>{Deck.go(i,0);const S=Deck.sims[id],c=document.querySelector('#'+id+' canvas');
      setTimeout(()=>{const s0=c.toDataURL();S.set('pair',false);setTimeout(()=>{const s1=c.toDataURL();setTimeout(()=>{const s2=c.toDataURL();setTimeout(()=>res({mid:s1!==s0&&s1!==s2,end:s2===c.toDataURL()}),300)},900)},300)},300)}),[a.i,a.host]);
    ok('motion on: the crystal turns while its stage tweens (crystal → pair), then holds still',t.mid&&t.end,t)}
  /* brief 01b: the tween pair → six with motion on: mid-way (400 ms of 800) only the 20 ions outside the seven are fading (alpha between 0.01
     and 0.99) while the Na⁺ and its six Cl⁻ stay opaque; at rest (1200 ms) 7 drawn, the other 20 at alpha 0, none in between */
  {const a=list.find(r=>r.sim==='naclUnit'&&r.stage==='pair');const t=await mo.page.evaluate(([i,id])=>new Promise(res=>{Deck.go(i,0);const S=Deck.sims[id];
      setTimeout(()=>{S.set('six',false);setTimeout(()=>{const m1=S.meta();setTimeout(()=>{const m2=S.meta();res({mid:m1.alphas,midSph:m1.spheres.map(q=>q.alpha),end:m2.alphas,endN:m2.spheres.length})},800)},400)},300)}),[a.i,a.host]);
    const fading=t.mid.filter(x=>x>.01&&x<.99).length,ones=t.mid.filter(x=>x===1).length,rest=t.end.filter(x=>x>.01&&x<.99).length;
    ok(`motion on, pair → six: mid-tween ${fading} ions fading and ${ones} opaque (want 20 and 7); at rest ${t.endN} drawn, ${rest} between 0.01 and 0.99`,fading===20&&ones===7&&t.endN===7&&rest===0,{fading,ones,endN:t.endN,rest})}
  /* motion on: every animation tweens through all its stages in order and back to the first (cross-family and cross-example included): no page error */
  {const e0=mo.errors.length,seenSim=new Set();for(const r of list){if(seenSim.has(r.sim))continue;seenSim.add(r.sim);
      const st=list.filter(x=>x.sim===r.sim).map(x=>x.stage);await mo.page.evaluate(i=>Deck.go(i,0),r.i);await L.wait(mo.page,300);
      for(const s of st.slice(1).concat([st[0]])){await mo.page.evaluate(([id,s])=>Deck.sims[id].set(s,false),[r.host,s]);await L.wait(mo.page,150);await mo.page.evaluate(([id])=>Deck.sims[id].redraw(),[r.host]);await L.wait(mo.page,350)}}
    ok('motion on: each animation tweens through every stage in order (families and examples change mid-way): no page error',mo.errors.length===e0,mo.errors.slice(e0))}
  ok('every stage of section 4 has a scratch slide (76)',list.length===76&&new Set(list.map(r=>r.sim+':'+r.stage)).size===76,{slides:list.length});
  ok('no console errors',!errors.length&&!mo.errors.length,errors.concat(mo.errors));
  L.save('scratch-check-52.json',res);res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 5.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
