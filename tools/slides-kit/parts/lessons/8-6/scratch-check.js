// Lesson 8.6 bench check: opens the scratch deck (build.py 8 6 --scratch) and checks the seven animations, 46 stages (pail 4, wells 2,
// bench 12, flask 10, ions 7, dil 4, serial 7). With reduced motion: every stage in each room the bench gives it (labels 36 px, shapes
// 60 px, a zoom sub-unit, no text cut, the 12 px panel margin, the layout inside its room, the caption line in its band, no label reached
// by an arrow or a leader), the facts of facts.js STAGES (every chip and number recomputed, the outcomes kept off the stages a prediction
// stands on) and the physical sense of plan section 4 from the stage's recorded geometry (facts.js ALWAYS and REST). With motion on, in
// real time: every stage at rest 150 ms, 1.1 s and 3 s after its slide is entered; every stage entered from the stage before it on the
// bench (one eased tween of 1,000 ms or less), the layout audit's overlap check, the label-against-line check and the physical sense that
// holds at every moment (ALWAYS) at six moments, and the picture at 1.1 s and at the end the same as the picture with reduced motion.
// Writes scratch-check.json and geometry.txt (each geometry assertion with its stage and result) to OUT.
// Copied from parts/lessons/8-3/scratch-check.js and extended.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/8-6/scratch-check.js
const fs=require('fs'),path=require('path');
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
(async()=>{
  const res=[],geoLog=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  const gk=(where,list)=>{const bad=list.filter(q=>!q[1]);list.forEach(q=>geoLog.push(`${q[1]?'PASS':'FAIL'}  ${where}: ${q[0]}${q[1]?'':'  '+JSON.stringify(q[2]).slice(0,400)}`));return bad};
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL86);await page.evaluate(F.LINES86);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return h&&{i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s,frames:S.frames.length}}).filter(Boolean));
  const pic=(p,id)=>p.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),id);
  const ref={};
  for(const x of list)for(let f=0;f<x.frames;f++){const v=await page.evaluate(([i,f,id])=>{Deck.go(i,f);const m=Deck.sims[id];return {meta:m.meta(),font:m.minFont,cut:m.outText,units:(m.units()||[]).length,panel:window.__panel86(id),
      lines:window.__lines86(id),cap:[...Deck.slides[i].el.querySelectorAll('.simcap[data-cap]')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden').map(e=>e.textContent.trim())}},[x.i,f,x.host]),c=v.meta.cur||{},k=x.sim+' '+x.stage+(f?' (frame '+(f+1)+', '+c.room+')':' ('+c.room+')');
    if(!f)ref[x.i]=await pic(page,x.host);
    ok(`${k}: labels 36 px or more (${v.font}), shapes 60 px or more (${c.minShape}), no text cut, 12 px margin (${v.panel.min} ${v.panel.worst||''}), ${v.units} sub-unit(s), inside its room (${c.room} ${c.R})`,
      (v.font>=36||v.font==null&&!(c.texts||[]).length)&&(c.minShape>=60||c.minShape==null)&&!v.cut&&v.panel.min>=12&&v.units>0&&c.fits===true,v.panel);
    ok(`${k}: no label reached by an arrow or a leader (${(c.lines||[]).length} lines, ${(c.labels||[]).length} labels)`,!v.lines.hits.length,v.lines.hits);
    if(v.cap.length)ok(`${k}: the band holds its caption`,v.cap.filter(Boolean).join(' ')===(v.meta.caption||''),v.cap);
    ok(`${k}: its play lasts 1,000 ms or less (${v.meta.dur} ms)`,v.meta.dur>0&&v.meta.dur<=1000);
    /* physical sense: what holds at every moment, and what the stage itself shows */
    const G=c.geo||[],bad=gk(k,F.ALWAYS(G,c.Rb).concat(F.REST(x.sim,x.stage,G,v.meta)));
    ok(`${k}: every drawing makes physical sense (${G.length} objects)`,G.length>0&&!bad.length,bad.map(q=>q[0]+' '+JSON.stringify(q[2]).slice(0,300)));
    /* the liquid fills each flask below its level (pixels of the picture): six points across the bulb on one row (under a level in the
       neck, a row 0.3 of the bulb's radius above its centre; under a level in the bulb, a row 10 px under it; off the printed patch) hold
       the color of the liquid just under the level, at the neck's middle */
    const fl=G.filter(q=>q.kind==='flask'&&q.level!=null&&q.level+14<q.yBi);
    const P=fl.map(q=>{const inN=q.level<q.yJi,a=[q.cx,inN?q.level+q.men+6:q.level+6];let y=inN?q.yc-.3*q.rbi:q.level+10;const pr=q.print;
      if(pr&&y>pr.y0-3&&y<pr.y1+3)y=pr.y1+8<q.yBi-6?pr.y1+8:pr.y0-8;if(y<=q.level+3)return null;
      const hw=Math.sqrt(Math.max(0,q.rbi*q.rbi-(y-q.yc)**2));return [a].concat([-.85,-.55,-.3,.3,.55,.85].map(k=>[q.cx+k*hw,y]))});
    if(fl.length){const C=await page.evaluate(([id,P])=>{const cv=document.getElementById(id).querySelector('canvas'),s=cv.width/cv.clientWidth,cx=cv.getContext('2d');
        return P.map(ps=>ps&&ps.map(([x,y])=>Array.from(cx.getImageData(Math.round(x*s),Math.round(y*s),1,1).data).slice(0,3)))},[x.host,P]);
      gk(k,fl.map((q,j)=>{if(!C[j])return [`flask ${q.id}: the liquid fills it below its level (no row off the patch to test)`,true];const [a,...r]=C[j];
        return [`flask ${q.id}: the liquid fills it below its level (${r.length} points)`,r.every(b=>Math.max(...b.map((v,i)=>Math.abs(v-a[i])))<=8),{at:P[j].map(p=>p.map(Math.round)),rgb:C[j]}]}))
        .forEach(b=>ok(`${k}: ${b[0]}`,false,b[2]))}
    if(f)continue;
    const r=F.STAGES.filter(q=>q[0]===x.sim&&q[1]===x.stage);ok(`${k}: a known stage`,r.length===1);r.forEach(q=>{const [n,p,i]=q[2](v.meta);ok(n,p,i)})}
  ok(`all ${F.STAGES.length} stages are on the bench`,F.STAGES.every(q=>list.some(x=>x.sim===q[0]&&x.stage===q[1]))&&F.STAGES.length===46&&list.length>=46);
  const o=await L.open({browser,init:instrument}),mp=o.page;await mp.evaluate(F.LINES86);
  /* at rest: entered with motion on, nothing moves 150 ms, 1.1 s and 3 s after the slide is entered */
  for(const x of list){await mp.evaluate(i=>Deck.go(i,0),x.i);const shots=[];let t0=Date.now();
    for(const t of [150,1100,3000]){const w=t-(Date.now()-t0);if(w>0)await L.wait(mp,w);shots.push(await pic(mp,x.host))}
    ok(`${x.sim} ${x.stage}: at rest 150 ms, 1.1 s and 3 s after its slide is entered, as reduced motion shows it`,shots.every(s=>s===ref[x.i]))}
  /* every change: from the stage before it on the bench, within one of the deck's groups (window.__data86.groups) */
  const grp=await mp.evaluate(()=>window.__data86.groups),same=(a,b,s)=>!grp[s]||grp[s].some(q=>q.includes(a)&&q.includes(b));
  for(let n=1;n<list.length;n++){const x=list[n],q=list[n-1];if(q.sim!==x.sim||q.stage===x.stage||!same(q.stage,x.stage,x.sim))continue;
    await mp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,q.stage]);await L.wait(mp,120);await mp.evaluate(([id,st])=>{window.__t86=performance.now();Deck.sims[id].set(st)},[x.host,x.stage]);
    const hits=[],lh=[],gh=[];let at11=null;
    for(let t=0;t<6;t++){const due=80+t*500,now=await mp.evaluate(()=>performance.now()-window.__t86);if(due>now)await L.wait(mp,due-now);
      const h=(await overlap(mp)).hits;h.forEach(z=>hits.push(due+' ms: '+z.a+' ∩ '+z.b));(await mp.evaluate(id=>window.__lines86(id).hits,x.host)).forEach(z=>lh.push(due+' ms: '+z));
      const c=await mp.evaluate(id=>Deck.sims[id].meta().cur,x.host);if(c)gk(`${x.sim} ${q.stage} to ${x.stage} at ${due} ms`,F.ALWAYS(c.geo||[],c.Rb)).forEach(b=>gh.push(due+' ms: '+b[0]));
      if(t===2)at11=await pic(mp,x.host)}
    ok(`${x.sim} ${q.stage} to ${x.stage}: nothing overlaps at six moments of the change`,!hits.length,hits);
    ok(`${x.sim} ${q.stage} to ${x.stage}: no label reached by a line at six moments of the change`,!lh.length,lh);
    ok(`${x.sim} ${q.stage} to ${x.stage}: every drawing makes physical sense at six moments of the change`,!gh.length,gh);
    ok(`${x.sim} ${x.stage}: the change has ended by 1.1 s, on the picture reduced motion shows`,at11===ref[x.i]);
    await L.wait(mp,400);ok(`${x.sim} ${x.stage}: the change ends on the picture reduced motion shows`,await pic(mp,x.host)===ref[x.i])}
  ok('no console errors',!errors.length&&!o.errors.length,errors.concat(o.errors));
  L.save('scratch-check.json',res);fs.writeFileSync(path.join(L.OUT,'geometry.txt'),geoLog.join('\n')+'\n');
  const n=res.filter(r=>!r.pass).length;res.filter(r=>!r.pass).forEach(r=>console.log('  FAIL  '+r.n+'  '+r.i));
  const gf=geoLog.filter(s=>s.startsWith('FAIL')).length;console.log(`geometry: ${geoLog.length} assertions, ${gf} failed`);
  console.log(`scratch-check: ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);
  await browser.close();process.exitCode=n?1:0;
})();
