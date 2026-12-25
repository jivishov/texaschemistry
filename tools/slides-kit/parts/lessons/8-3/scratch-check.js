// Lesson 8.3 bench check: opens the scratch deck (build.py 8 3 --scratch) and checks the seven animations, 46 stages (bus 3, pond 5,
// sat 5, seed 4, curves 19, warmer 5, gas 5). With reduced motion: every stage in the room the bench gives it (labels 36 px, shapes
// 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption line in its band, no label
// reached by a curve, guide, bracket or leader), every plotted point and ring read back from the graph's scale against the lesson
// sheet's tables, and the facts of facts.js STAGES (the values, the classes, the outcomes kept off the stages a prediction stands on).
// With motion on, in real time: every stage at rest 150 ms, 1.1 s and 3 s after its slide is entered; every stage entered from the
// stage before it on the bench (one eased tween of 1,000 ms or less), the layout audit's overlap check and the label-against-line check at
// six moments, and the picture at 1.1 s and at the end the same as the picture with reduced motion.
// Copied from parts/lessons/8-1/scratch-check.js and extended.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-3/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL83);await page.evaluate(F.LINES83);await page.evaluate(F.PLOT83);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s,frames:S.frames.length}}).filter(Boolean));
  const pic=(p,id)=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),id);
  const ref={};
  for(const x of list)for(let f=0;f<x.frames;f++){const v=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel83(id),
      lines:window.__lines83(id),plot:window.__plot83(id),cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim())}},[x.i,f,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage+(f?' (frame '+(f+1)+', '+c.room+')':'');
    if(!f)ref[x.i]=await pic(page,x.host);
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room} ${c.R})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,v.panel);
    ok(`${k}: no label reached by a curve, guide, bracket or leader (${(c.lines||[]).length} lines, ${(c.labels||[]).length} labels)`,!v.lines.hits.length,v.lines.hits);
    if(v.cap.length)ok(`${k}: the band holds its caption`,v.cap.filter(Boolean).join(' ')===(v.meta.caption||''),v.cap);
    ok(`${k}: its play lasts 1,000 ms or less (${v.meta.dur} ms)`,v.meta.dur>0&&v.meta.dur<=1000);
    if(v.plot){const m=v.meta,tol=x.sim==='gas'?.005:.05,bad=[];
      v.plot.curves.forEach(q=>{const t=x.sim==='gas'?F.O2.T.map((T,i)=>[T,F.O2.v[i]]):F.PTS[q.id];if(!t||t.length!==q.pts.length)bad.push(q.id+': '+q.pts.length+' points');
        else q.pts.forEach(([T,s],i)=>{if(Math.abs(T-t[i][0])>.05||Math.abs(s-t[i][1])>tol)bad.push(q.id+' '+t[i]+' drawn at '+T.toFixed(3)+', '+s.toFixed(3))})});
      const want=x.sim==='gas'?m.points.map(([T,v])=>({T,v})):m.rings;
      if(v.plot.rings.length!==want.length)bad.push('rings '+v.plot.rings.length+' of '+want.length);
      else want.forEach((r,i)=>{const [T,s]=v.plot.rings[i];if(Math.abs(T-r.T)>.05||Math.abs(s-r.v)>tol)bad.push('ring '+r.T+', '+r.v+' drawn at '+T.toFixed(3)+', '+s.toFixed(3))});
      if(x.sim==='curves')m.rings.forEach(r=>{if(r.c&&!(r.c==='Na2SO4'&&r.T===F.NA2SO4.peak.T)&&Math.abs(r.v-F.read(r.c,r.T))>.05)bad.push('ring '+r.c+' '+r.T+' is not on its curve')});
      ok(`${k}: every plotted point and ring is its table value (within ${tol} ${x.sim==='gas'?'mg/L':'g'})`,!bad.length,bad)}
    if(f)continue;
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n,p,i)})}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===46);
  const o=await L.open({browser,init:instrument}),mp=o.page;await mp.evaluate(F.LINES83);
  /* at rest: entered with motion on, nothing moves 150 ms, 1.1 s and 3 s after the slide is entered */
  for(const x of list){await mp.evaluate(i=>Deck.go(i,0),x.i);const shots=[];let t0=Date.now();
    for(const t of [150,1100,3000]){const w=t-(Date.now()-t0);if(w>0)await L.wait(mp,w);shots.push(await pic(mp,x.host))}
    ok(`${x.sim} ${x.stage}: at rest 150 ms, 1.1 s and 3 s after its slide is entered, as reduced motion shows it`,shots.every(s=>s===ref[x.i]))}
  /* every change: from the stage before it on the bench, on one slide of the deck (a curves stage on another slide is entered at rest,
     never changed to, so the slides' groups of curves stages are kept apart) */
  const grp=await mp.evaluate(()=>window.__data83.groups),same=(a,b,s)=>!grp[s]||grp[s].some(q=>q.includes(a)&&q.includes(b));
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim||!same(q.stage,x.stage,x.sim))continue;
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{window.__t83=performance.now();Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[],lh=[];let at11=null;
    for(let t=0;t<6;t++){const due=80+t*500,now=await mp.evaluate(()=>performance.now()-window.__t83);if(due>now)await L.wait(mp,due-now);
      const h=(await overlap(mp)).hits;h.forEach(z=>hits.push(due+' ms: '+z.a+' ∩ '+z.b));(await mp.evaluate(id=>window.__lines83(id).hits,x.host)).forEach(z=>lh.push(due+' ms: '+z));
      if(t===2)at11=await pic(mp,x.host)}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    ok(`${x.sim} ${q.stage} to ${x.stage}: no label reached by a line at six moments of the change`,!lh.length,lh);
    ok(`${x.sim} ${x.stage}: the change has ended by 1.1 s, on the picture reduced motion shows`,at11===ref[x.i]);
    await L.wait(mp,400);ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp,x.host)===ref[x.i])}
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
