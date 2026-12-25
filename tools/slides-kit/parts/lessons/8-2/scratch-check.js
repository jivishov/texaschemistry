// Lesson 8.2 bench check: opens the scratch deck (build.py 8 2 --scratch) and checks the seven animations, 42 stages (hook 2, meter 7,
// scale 3, cell 7, dissoc 11, acid 5, bars 7). With reduced motion: every stage in the room the bench gives it (labels 36 px, shapes
// 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption line in its band) and the facts of
// facts.js STAGES (each ion's move, the electrons' way, the counts and charges, the log axis, the bars' lengths, no outcome on a stage a
// prediction stands on). For the cell, the ions' paths over the whole tween: no two ions meet and none reaches a plate. In sims.html,
// every stage's tween is 500 to 1,000 ms. With motion on, in real time: every stage entered from the stage before it on the bench, the
// picture at rest 1.1 s after the change (the walk's shot), then the layout audit's overlap check at six moments of a change, and the
// picture at the end the same as the picture with reduced motion. Nothing in this lesson runs live.
// Copied from parts/lessons/8-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts'),fs=require('fs'),path=require('path');
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* the tweens: every sim82 call's dur names each of its stages, 500 to 1,000 ms */
  const src=fs.readFileSync(path.join(__dirname,'sims.html'),'utf8'),calls=[...src.matchAll(/sim82\('(\w+)',(\w+)|sim82\('(\w+)',\[([^\]]*)\]/g)];
  const durs=[...src.matchAll(/\{dur:\{([^}]*)\}/g)].map(m=>[...m[1].matchAll(/'?([\w/]+)'?:(\d+)/g)].map(x=>[x[1],+x[2]]));
  ok(`seven animations, each with a tween of 500 to 1,000 ms for every stage (${durs.flat().length} stages)`,calls.length===7&&durs.length===7&&durs.flat().length===42&&durs.flat().every(([,v])=>v>=500&&v<=1000),durs);
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL82);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s}}).filter(Boolean));
  for(const x of list){const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel82(id),
      cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].map(e=>e.textContent.trim())}},[x.i,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage;
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,[v.panel,c.outside]);
    if(v.cap.length)ok(`${k}: the band holds its caption`,v.cap.filter(Boolean).join(' ')===(v.meta.caption||''),v.cap);
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n+(list.filter(y=>y.sim===x.sim&&y.stage===x.stage).length>1?` (${c.room})`:''),p,i)});
    /* the cell's ions over the whole tween: 2 px apart or more, never at a plate */
    const X=c.extra||{};if(x.sim==='cell'&&X.ions&&X.ions.some(q=>q.dir)){let worst=1e9,at='',wall=1e9;const I=X.ions,T=Math.abs(I.find(q=>q.dir).x-I.find(q=>q.dir).x0);
      for(let t=0;t<=1.0001;t+=.02){const P=I.map(q=>({x:q.x0+q.dir*T*t,y:q.y,r:q.r+3,k:q.k}));
        for(let a=0;a<P.length;a++){for(let b=a+1;b<P.length;b++){const d=Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y)-P[a].r-P[b].r;if(d<worst){worst=d;at=`t ${t.toFixed(2)}: ${P[a].k} and ${P[b].k}`}}
          wall=Math.min(wall,P[a].x-P[a].r-(X.plates.positive+32),(X.plates.negative-32)-(P[a].x+P[a].r))}}
      ok(`${k} (${c.room}): over the whole drift no two ions come within 2 px (closest ${worst.toFixed(1)} px, ${at}) and none within 4 px of a plate (${wall.toFixed(1)} px)`,worst>=2&&wall>=4)}}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===42);
  const o=await L.open({browser,init:instrument}),mp=o.page;const pic=(p,id)=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),id);
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim)continue;
    await page.evaluate(i=>Deck.go(i,0),x.i);const still=await pic(page,x.host);
    /* at rest 1.1 s after the change, as the walk shoots it */
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,150);await mp.evaluate(([id,st])=>{Deck.sims[id].set(st)},[x.host,x.stage]);
    await L.wait(mp,1100);ok(`${x.sim} ${q.stage} to ${x.stage}: at rest 1.1 s after the change`,await pic(mp,x.host)===still);
    /* the overlap check during the change */
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[];for(let t=0;t<6;t++){await L.wait(mp,t?180:60);const h=(await overlap(mp)).hits;h.forEach(z=>hits.push((60+t*180)+' ms: '+z.a+' ∩ '+z.b))}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    await L.wait(mp,600);ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp,x.host)===still)}
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
