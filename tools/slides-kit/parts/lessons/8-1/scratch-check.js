// Lesson 8.1 bench check: opens the scratch deck (build.py 8 1 --scratch) and checks the nine animations, 45 stages (haul 4, mine 3,
// bench 10, mol 6, hbond 4, crystal 8, shell 2, sugar 3, tubes 5). With reduced motion: every stage in the room the bench gives it (labels
// 36 px, shapes 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption line in its band) and
// the facts of facts.js STAGES. With motion on, in real time: every stage entered from the stage before it on the bench (a tween of 2 to
// 3 s with eased ends), the layout audit's overlap check at six moments, and the picture at the end the same as the picture with reduced
// motion. No stage of this lesson runs live, so 7.1's gas checks have no counterpart here.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL81);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s}}).filter(Boolean));
  for(const x of list){const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel81(id),
      cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].map(e=>e.textContent.trim())}},[x.i,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage;
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,v.panel);
    if(v.cap.length)ok(`${k}: the band holds its caption`,v.cap.filter(Boolean).join()===(v.meta.caption||''),v.cap);
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n,p,i)})}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===45);
  const o=await L.open({browser,init:instrument}),mp=o.page;
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim)continue;
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[];for(let t=0;t<6;t++){await L.wait(mp,t?500:80);const h=(await overlap(mp)).hits;h.forEach(z=>hits.push((80+t*500)+' ms: '+z.a+' ∩ '+z.b))}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    await L.wait(mp,600);const pic=p=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);await page.evaluate(i=>Deck.go(i,0),x.i);
    ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp)===await pic(page))}
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
