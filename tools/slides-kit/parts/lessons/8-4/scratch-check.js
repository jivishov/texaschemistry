// Lesson 8.4 bench check: opens the scratch deck (build.py 8 4 --scratch) and checks the seven animations, 41 stages (towel 3, tea 2,
// surface 7, pieces 3, cube 8, trace 12, fair 6). With reduced motion: every stage in the room the bench gives it (labels 36 px, shapes
// 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption line in its band, no label
// reached by a trace, reference line, leader, arrow or motion line), the geometry of facts.js GEO on every frame (towels on the line,
// tea and sugar inside the vessels, the ice floating (its top above the surface by 5% to 15% of its height, its bottom below it), the crystal's particles apart, the cube's pieces apart and drawn back to front, every trace point
// the model's output and inside its plot, the rods over the rims, the stopwatches outside the beakers, the trial marks on one line),
// and the facts of facts.js STAGES (the values, and the outcomes kept off the stages a prediction stands on); the trace tints and the
// area tint 4.5 : 1 or more on --slide and --card in both themes. With motion on, in real time: every stage at rest 150 ms, 1.1 s and
// 3 s after its slide is entered; every stage entered from the stage before it on the bench when the deck changes between them on one
// slide (one eased tween of 1,000 ms or less), the layout audit's overlap check and the label-against-line check at six moments, and the
// picture at 1.1 s and at the end the same as the picture with reduced motion.
// Copied from parts/lessons/8-3/scratch-check.js (which copied 8.1's) and extended.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-4/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL84);await page.evaluate(F.LINES84);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s,frames:S.frames.length}}).filter(Boolean));
  const pic=(p,id)=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),id);
  const ref={};
  for(const x of list)for(let f=0;f<x.frames;f++){const v=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel84(id),
      lines:window.__lines84(id),cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim())}},[x.i,f,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage+(f?' (frame '+(f+1)+', '+c.room+')':'');
    if(!f)ref[x.i]=await pic(page,x.host);
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room} ${c.R})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,{panel:v.panel,outside:c.outside});
    ok(`${k}: no label reached by a line (${(c.lines||[]).length} lines, ${(c.labels||[]).length} labels)`,!v.lines.hits.length,v.lines.hits);
    if(v.cap.length)ok(`${k}: the band holds its caption`,v.cap.filter(Boolean).join(' ')===(v.meta.caption||''),v.cap);
    ok(`${k}: its play lasts 1,000 ms or less (${v.meta.dur} ms)`,v.meta.dur>0&&v.meta.dur<=1000);
    F.GEO[x.sim](v.meta).forEach(([n,p,i])=>ok(`${k}: ${n}`,p,i));
    if(f)continue;
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n,p,i)})}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===41&&list.length===41);
  /* the tints that carry words: each 4.5 : 1 or more on --slide and --card, in both themes */
  for(const th of ['light','dark']){const t=await page.evaluate(th=>{document.documentElement.dataset.theme=th;const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const o={};['t0','t20','t80','j20','j40','j30','area','temp','warm','slide','card'].forEach(n=>o[n]=v(n));return o},th);
    ['t0','t20','t80','j20','j40','j30','area'].forEach(n=>{const a=F.contrast(t[n],t.slide),b=F.contrast(t[n],t.card);ok(`--${n} ${th}: ${a.toFixed(2)} on --slide, ${b.toFixed(2)} on --card (4.5 or more)`,a>=4.5&&b>=4.5,t)})}
  await page.evaluate(()=>{document.documentElement.dataset.theme='light'});
  const o=await L.open({browser,init:instrument}),mp=o.page;await mp.evaluate(F.LINES84);
  /* at rest: entered with motion on, nothing moves 150 ms, 1.1 s and 3 s after the slide is entered */
  for(const x of list){await mp.evaluate(i=>Deck.go(i,0),x.i);const shots=[];let t0=Date.now();
    for(const t of [150,1100,3000]){const w=t-(Date.now()-t0);if(w>0)await L.wait(mp,w);shots.push(await pic(mp,x.host))}
    ok(`${x.sim} ${x.stage}: at rest 150 ms, 1.1 s and 3 s after its slide is entered, as reduced motion shows it`,shots.every(s=>s===ref[x.i]))}
  /* every change: from the stage before it on the bench, when the deck changes between the two on one slide (window.__data84.groups) */
  const grp=await mp.evaluate(()=>window.__data84.groups),same=(a,b,s)=>!grp[s]||grp[s].some(q=>q.includes(a)&&q.includes(b));let changes=0;
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim||!same(q.stage,x.stage,x.sim))continue;changes++;
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{window.__t84=performance.now();Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[],lh=[],gb=[];let at11=null;
    for(let t=0;t<6;t++){const due=80+t*500,now=await mp.evaluate(()=>performance.now()-window.__t84);if(due>now)await L.wait(mp,due-now);
      const h=(await overlap(mp)).hits;h.forEach(z=>hits.push(due+' ms: '+z.a+' ∩ '+z.b));(await mp.evaluate(id=>window.__lines84(id).hits,x.host)).forEach(z=>lh.push(due+' ms: '+z));
      const mm=await mp.evaluate(id=>{const m=Deck.sims[id].meta();return m},x.host);if(mm.cur)F.GEO[x.sim](mm).filter(r=>!r[1]&&/overlap|apart|outside|inside|clear/.test(r[0])).forEach(r=>gb.push(due+' ms: '+r[0]));
      if(t===2)at11=await pic(mp,x.host)}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    ok(`${x.sim} ${q.stage} to ${x.stage}: no label reached by a line at six moments of the change`,!lh.length,lh);
    ok(`${x.sim} ${q.stage} to ${x.stage}: no particle, piece or drawing out of place at six moments of the change`,!gb.length,gb);
    ok(`${x.sim} ${x.stage}: the change has ended by 1.1 s, on the picture reduced motion shows`,at11===ref[x.i]);
    await L.wait(mp,400);ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp,x.host)===ref[x.i])}
  ok(`${changes} changes checked (26 in the deck)`,changes===26,changes);
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
