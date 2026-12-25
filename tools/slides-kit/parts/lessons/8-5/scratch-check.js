// Lesson 8.5 bench check: opens the scratch deck (build.py 8 5 --scratch) and checks the eight animations, 28 stages (ride 3, home 2,
// tubes 3, mix 6, plate 3, lattice 1, mass 5, hard 5). With reduced motion: every stage in the room the bench gives it (labels 36 px,
// shapes 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption lines in its band, no label
// reached by a leader, bracket, arrow or tail), and the facts of facts.js STAGES (the values, the verdicts, the geometry of every
// apparatus, the outcomes kept off the stages a prediction stands on). Against the course page itself (unit8/lesson-8-5.html, loaded
// in the bench browser, its path and md5 in the check's name): the tubes' verdicts, the mix's solid and spectators, the no-reaction
// pair and the sixteen wells equal the page's own U2.soln. Across stages: the K+ and NO3- stay where they were when the solid forms;
// no clump of soap moves up or down; the heater's crust is thicker on heat than on heat/still.
// Step 01a: on every bench frame, each zoom unit's crop (fitCrops, units()) holds the unit's own declared box (meta().decl) within
// 2 px; the eight Na+ stay where they are on soft, hard/still and hard.
// With motion on, in real time: every stage at rest 150 ms, 1.1 s and 3 s after its slide is entered; every stage entered from the
// stage before it on the bench (one eased tween of 1,000 ms or less), the layout audit's overlap check and the label-against-line check at
// six moments, and the picture at 1.1 s and at the end the same as the picture with reduced motion.
// Copied from parts/lessons/8-3/scratch-check.js and adapted (no plotted points; the page and the cross-stage checks new).
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-5/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const PAGE=path.resolve(__dirname,'../../../../../unit8/lesson-8-5.html');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL85);await page.evaluate(F.LINES85);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s,frames:S.frames.length}}).filter(Boolean));
  const pic=(p,id)=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),id);
  const ref={},M={};
  for(const x of list)for(let f=0;f<x.frames;f++){const v=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,U:(m.units()||[]).map(u=>({l:u.label,x0:u.x,y0:u.y,x1:u.x+u.w,y1:u.y+u.h})),panel:window.__panel85(id),
      lines:window.__lines85(id),cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim())}},[x.i,f,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage+(f?' (frame '+(f+1)+', '+c.room+')':'');
    if(!f){ref[x.i]=await pic(page,x.host);(M[x.sim+' '+x.stage]=M[x.sim+' '+x.stage]||[]).push(v.meta)}
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room} ${c.R})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,v.panel);
    ok(`${k}: no label reached by a leader, bracket, arrow or tail (${(c.lines||[]).length} lines, ${(c.labels||[]).length} labels)`,!v.lines.hits.length,v.lines.hits);
    if(v.cap.length||v.meta.caption)ok(`${k}: the band holds its caption lines`,v.cap.filter(Boolean).join(' ')===(v.meta.caption||''),v.cap);
    /* every zoom unit (brief 01a): the crop fitCrops returns holds the unit's own declared box (meta().decl), within 2 px */
    {const d=v.meta.decl||[],T=2,bad=v.U.filter((u,i)=>!d[i]||d[i].label!==u.l||!(u.x0<=d[i].x0+T&&u.y0<=d[i].y0+T&&u.x1>=d[i].x1-T&&u.y1>=d[i].y1-T)).map(u=>u.l);
      ok(`${k}: each zoom unit's crop holds its own declared box within 2 px (${v.U.length} unit(s))`,v.U.length>0&&v.U.length===d.length&&!bad.length,{bad,U:v.U,decl:d})}
    ok(`${k}: its play lasts 1,000 ms or less (${v.meta.dur} ms)`,v.meta.dur>0&&v.meta.dur<=1000);
    if(f)continue;
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n+(x.host&&list.filter(y=>y.sim===x.sim&&y.stage===x.stage).length>1?' ('+c.room+' '+c.R+')':''),p,i)})}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===28);
  /* across stages, in the same room (the first bench slide of each stage) */
  const G=(s,k)=>(M[s][0].cur||{}).geo[k];
  {const a=G('mix poured','mix').ions.filter(o=>!o.mover),b=G('mix solid','mix').ions.filter(o=>!o.mover),c=G('mix spect','mix').ions.filter(o=>!o.mover);
    ok('mix poured to solid to spect: the K⁺ and NO₃⁻ stay where they were',a.length===6&&F.eq(a,b)&&F.eq(b,c),{a,b})}
  {const a=G('hard soft','hard').na,b=G('hard hard/still','hard').na,c=G('hard hard','hard').na;
    ok('hard soft to hard/still to hard: the eight Na⁺ stay where they are (spectators, as K⁺ and NO₃⁻ in mix)',a.length===8&&F.eq(a,b)&&F.eq(b,c),{a,c})}
  {const a=G('hard hard/still','hard').heads,b=G('hard hard','hard').heads,ys=h=>[0,1,2,3].map(j=>h.filter(q=>q.pair===j).map(q=>q.y));
    ok('hard hard/still to hard: no clump moves up or down (each pair\'s heads at the same height), the pairs close sideways',F.eq(ys(a),ys(b))&&b.every((q,i)=>Math.abs(q.x-(a[i].x))<=30),{a:ys(a),b:ys(b)})}
  {const a=G('hard heat/still','hard').heater.crust,b=G('hard heat','hard').heater.crust;ok(`hard heat/still to heat: the crust thickens (${a.t} to ${b.t} px), on the element only`,b.t>a.t&&b.x0===a.x0,{a,b})}
  {const a=G('home heater','home').heater,b=G('hard heat','hard').heater,sh=h=>({W:h.tank.x1-h.tank.x0,H:h.tank.bottom-h.tank.top,pipes:h.pipes.length,el:h.element.tip>h.tank.x0});
    ok('home heater and hard heat: one painter (the same tank shape, larger on slide 18)',Math.abs(sh(a).W/sh(a).H-sh(b).W/sh(b).H)<.01&&sh(b).H>sh(a).H&&sh(a).pipes===2&&sh(b).pipes===2,{a:sh(a),b:sh(b)})}
  /* the course page's own U2.soln */
  const md5=crypto.createHash('md5').update(fs.readFileSync(PAGE)).digest('hex'),pg=await browser.newPage();
  await pg.goto('file://'+PAGE,{waitUntil:'load'}).catch(()=>{});await pg.waitForFunction(()=>window.U2&&window.U2.soln,null,{timeout:20000}).catch(()=>{});
  const U=await pg.evaluate(()=>{const S=window.U2&&window.U2.soln;if(!S)return null;const P=(a,b)=>{const p=S.precipitation(a,b);return {reacts:p.reacts,solids:p.products.filter(q=>q.state==='s').map(q=>q.f),spectators:p.spectators}};
    return {tubes:['NaCl','CaSO4','AgCl'].map(f=>S.solubility(f)).map(v=>({soluble:v.soluble,row:v.row,exception:v.exception})),ag:P('AgNO3','KCl'),ca:P('CaCl2','NaNO3'),
      wells:['AgNO3','Ba(NO3)2','Zn(NO3)2','Pb(NO3)2'].flatMap(a=>['NaI','Na2CO3','Na3PO4','NaF'].map(b=>P(a,b).solids[0]||null)),rules:S.RULES.map(r=>r.says)}});
  const tag=`(unit8/lesson-8-5.html, md5 ${md5})`;
  ok(`the course page loads and has U2.soln ${tag}`,!!U);
  if(U){const m=s=>M[s][0];
    ok(`tubes: the verdicts equal the page's U2.soln.solubility ${tag}`,F.eq(m('tubes shake').verdicts,U.tubes.map(v=>v.soluble?'soluble':'insoluble'))&&F.eq(m('tubes shake').rows,U.tubes.map(v=>v.row))&&F.eq(m('tubes shake').exceptions,U.tubes.map(v=>v.exception)),U.tubes);
    ok(`mix solid and spect: the solid and the spectators equal the page's U2.soln.precipitation('AgNO3', 'KCl') ${tag}`,U.ag.reacts===true&&F.eq(m('mix solid').insoluble,U.ag.solids)&&F.eq([...m('mix spect').spectators].sort(),[...U.ag.spectators].sort()),U.ag);
    ok(`mix none: no reaction, as the page's U2.soln.precipitation('CaCl2', 'NaNO3') ${tag}`,U.ca.reacts===false&&m('mix none').reaction===false&&!U.ca.solids.length,U.ca);
    ok(`plate: the sixteen wells equal the page's U2.soln.precipitation ${tag}`,F.eq(m('plate mixed').wells,U.wells)&&F.eq(U.wells,F.WELLS)&&U.wells.filter(Boolean).length===12,U.wells);
    ok(`Table 4.1: the seven rows' sentences equal the page's U2.soln.RULES word for word ${tag}`,F.eq(U.rules,F.TABLE.map(r=>r[3])),U.rules)}
  await pg.close();
  const o=await L.open({browser,init:instrument}),mp=o.page;await mp.evaluate(F.LINES85);
  /* at rest: entered with motion on, nothing moves 150 ms, 1.1 s and 3 s after the slide is entered */
  for(const x of list){await mp.evaluate(i=>Deck.go(i,0),x.i);const shots=[];let t0=Date.now();
    for(const t of [150,1100,3000]){const w=t-(Date.now()-t0);if(w>0)await L.wait(mp,w);shots.push(await pic(mp,x.host))}
    ok(`${x.sim} ${x.stage}: at rest 150 ms, 1.1 s and 3 s after its slide is entered, as reduced motion shows it`,shots.every(s=>s===ref[x.i]))}
  /* every change: from the stage before it on the bench */
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim||q.stage===x.stage)continue;
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{window.__t85=performance.now();Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[],lh=[];let at11=null;
    for(let t=0;t<6;t++){const due=80+t*500,now=await mp.evaluate(()=>performance.now()-window.__t85);if(due>now)await L.wait(mp,due-now);
      const h=(await overlap(mp)).hits;h.forEach(z=>hits.push(due+' ms: '+z.a+' ∩ '+z.b));(await mp.evaluate(id=>window.__lines85(id).hits,x.host)).forEach(z=>lh.push(due+' ms: '+z));
      if(t===2)at11=await pic(mp,x.host)}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    ok(`${x.sim} ${q.stage} to ${x.stage}: no label reached by a line at six moments of the change`,!lh.length,lh);
    ok(`${x.sim} ${x.stage}: the change has ended by 1.1 s, on the picture reduced motion shows`,at11===ref[x.i]);
    await L.wait(mp,400);ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp,x.host)===ref[x.i])}
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
