// Lesson 1.2 bench check (brief 01, P1.1): opens the scratch deck (build.py 1 2 --scratch), visits every stage of the six animations
// (49 stages: snack 3, dishes 14, boxes 14, look 3, separate 8, plan 7) in the room the deck gives it, and asserts every meta() fact of
// plan section 4, recomputed independently in facts.js from the reading's own data (COL, RAD, SAMPLES, SDAYS, the dishes' levels, PART,
// MIX): the readouts per stage (none before the rule's frame), the particle rules (radii in RAD's ratio with H 60 px across, joined atoms
// touching, water at 104.5 degrees, particles 16 px apart, atoms 12 px inside the box, the counts, no atom from nowhere), the keys naming
// exactly the elements shown, the chips, rings and tags per stage, every caption, and the physical-sense geometry of the snack, the
// dishes, the lab drawings and the plan's icons (plan section 4, call 12); the painter's smallest label (36 px) and shape (60 px), a zoom
// sub-unit per stage, no canvas text cut at an edge, the 12 px panel margin, the layout fitting its room; no kind word, formula or
// ellipsis on any canvas; every stage change the deck makes with motion on at five moments of its length by the layout audit's own
// overlap check (the stage order, and the deck's other forward changes); the thirteen plays at their lengths, their moving points at
// 400 px/s or less (sampled each paint); every start stage and moving stage opening at rest (its canvas at 150 ms, 1100 ms and 3 s
// after the press that enters it the same picture, the stage's own); a press during a play ending it at its end state; reduced motion
// showing every play's end state at once; the contrast of the canvas texts, chips, readouts, symbols and marks in both themes; the
// fixed colours (the atoms' COL) identical in both themes; no console errors. No live stage and no 3D in 1.2.
// Brief 02a: every zoom part of separate and plan (30 on their 15 stages) holds whole, inside its clip, the objects its crop fact names
// and keeps the others wholly outside.
// Pattern copied from parts/lessons/1-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/1-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL12);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id];const U=(m.units&&m.units()||[]);
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel12(id)}},[x.i,x.host,f]);
  const at=async(sim,stage)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x,0)};
  /* every stage in the room the bench gives it */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,m.fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* brief 02a: the zoom parts of separate and plan (the drawings' parts). Each part's clip, its box plus the pad the runtime gives it
     (02-runtime.html: pad / zoom, 12 px when the unit sets none), holds whole every object its crop fact (meta().facts.crop) names to
     hold, and keeps wholly outside every object it names to keep out (host px, strokes included); a failure names the object and the px */
  const CROPN={'separate:mix':1,'separate:magnet':1,'separate:pour':2,'separate:filter':2,'separate:evap':1,'separate:evapDone':2,'separate:distill':2,'separate:distilled':2,
    'plan:ido':1,'plan:ido1':2,'plan:ido2':3,'plan:wedo':1,'plan:wedo1':4,'plan:youdo':3,'plan:youdo1':3},cropN={};
  for(const r of list.filter(r=>r.sim==='separate'||r.sim==='plan')){
    const Z=await page.evaluate(([i,id])=>{Deck.go(i,0);const S=Deck.slides[i],x=Deck.sims[id],h=document.getElementById(id),SW=S.el.offsetWidth,SH=S.el.offsetHeight,C=(x.meta().facts||{}).crop||{};
      return (x.units()||[]).filter(u=>!u.el&&C[u.label]).map(u=>{const z=Math.max(1,Math.min(4,(SW-48-2*(u.pad||0))/u.w,(SH-48-2*(u.pad||0))/u.h)),p=u.pad!=null?u.pad/z:12;
        return {label:u.label,p,clip:{x0:Math.max(0,u.x-p),y0:Math.max(0,u.y-p),x1:Math.min(h.offsetWidth,u.x+u.w+p),y1:Math.min(h.offsetHeight,u.y+u.h+p)},hold:C[u.label].hold,out:C[u.label].out}})},[r.i,r.host]);
    cropN[r.sim+':'+r.stage]=Z.length;
    for(const u of Z){const c=u.clip,bad=[];
      Object.entries(u.hold).forEach(([k,o])=>{const d=Math.max(c.x0-o.x0,c.y0-o.y0,o.x1-c.x1,o.y1-c.y1);if(d>.05)bad.push(`${k}: cut by ${d.toFixed(1)} px`)});
      Object.entries(u.out).forEach(([k,o])=>{const d=Math.min(o.x1-c.x0,c.x1-o.x0,o.y1-c.y0,c.y1-o.y0);if(d>.05)bad.push(`${k}: ${d.toFixed(1)} px inside the clip`)});
      ok(`${r.sim} ${r.stage}: the zoom part "${u.label}" (clip ${[c.x0,c.y0,c.x1,c.y1].map(v=>Math.round(v)).join(', ')}, pad ${u.p.toFixed(1)} px) holds whole ${Object.keys(u.hold).join(', ')}${Object.keys(u.out).length?'; keeps wholly outside '+Object.keys(u.out).join(', '):''}`,!bad.length,bad)}}
  ok(`every zoom part of separate and plan has its crop fact (${Object.values(cropN).reduce((a,b)=>a+b,0)} parts on ${Object.keys(cropN).length} stages; 30 on 15)`,eq(cropN,CROPN),cropN);
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m,metas);ok(n,p,i)}
  /* brief 01a item 3: dish B's one water particle, at the same place in the box on every dish B stage, joined to nothing, and outside
     the rust's outline on modelB's day 8 box */
  const wrel=st=>{const f=metas['dishes:'+st].facts,c=f.box.clear,W=f.particles.filter(p=>p.kind==='water');return W.length===1?W[0].atoms.map(a=>[a.e,Math.round((a.x-c.x0-12)*10)/10,Math.round((a.y-c.y0-12)*10)/10]):W.length};
  const WR=['pB1','pB4','pB8'].map(wrel),mB=metas['dishes:modelB'].facts,mR=(mB.rings||[]).find(r=>r.what==='the rust')||{};
  const mW=mB.boxes.map(b=>b.particles.filter(p=>p.kind==='water').length),mG=mB.boxes.map(b=>{const W=b.particles.find(p=>p.kind==='water');let g=Infinity;b.particles.filter(p=>p!==W).forEach(p=>p.atoms.forEach(q=>W.atoms.forEach(a=>{g=Math.min(g,Math.hypot(a.x-q.x,a.y-q.y)-a.r-q.r)})));return Math.round(g*10)/10});
  ok(`dish B's water particle: one on pB1, pB4, pB8 and in both modelB boxes, at the same place in the box (${JSON.stringify(WR[0])}), joined to nothing (modelB ${mG.join(' and ')} px clear), ${mR.waterOut} px outside the rust's outline`,
    WR.every(w=>Array.isArray(w)&&JSON.stringify(w)===JSON.stringify(WR[0]))&&mW.every(n=>n===1)&&mG.every(g=>g>=16-.25)&&mR.waterOut>=6,{WR,mW,mG,mR});
  /* the canvas texts: no kind word (element, compound, mixture, homogeneous, heterogeneous), no "ion", no formula, no ellipsis */
  const badT=allTexts.filter(x=>F.FORBID(x.t));
  ok(`no canvas text holds a kind word, "ion", a formula or an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  /* readouts only on their rule's stage: no "Kinds of particle" on a stage without R, no mass on bare1/bare8 */
  const ro=allTexts.filter(x=>/Kinds of particle|Same all through/.test(x.t)).map(x=>x.at.split(' ')[2]),roBad=ro.filter(s=>!/R$/.test(s));
  ok(`the boxes' readouts are drawn only on the readout stages (${[...new Set(ro)].join(', ')})`,!roBad.length&&new Set(ro).size===4,roBad);
  const mb=allTexts.filter(x=>/^\d+\.\d g$/.test(x.t)&&/bare/.test(x.at));
  ok('no mass readout on the launch\'s bare1 and bare8 (the masses wait for slide 10)',!mb.length,mb);
  /* the contrast of the canvas texts, chips, readouts, symbols and marks: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(([th,COL])=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const T=['ink','muted','accent','e','line','sea','salt','sand','filings','rust','glass','metal','steel','paper','choc','mallow','char','wood','sun','flame','gas','gas2','atomA','atomB'];const o={card,slide,panel};T.forEach(n=>o[n]=hex(v(n)));
      o.chip={};['accent','e','ink'].forEach(n=>o.chip[n]=hex(Deck.mix(o[n],card,.9)));
      o.atom={};Object.keys(COL).forEach(e=>{const f=hex(v('a'+e));o.atom[e]={fill:f,hi:hex(Deck.mix(f,'#ffffff',.35)),edge:hex(Deck.mix(f,'#000000',.5))}});return o},[th,F.COL]);
    const P=c.panel,best=(a,b,g)=>Math.max(contrast(a,g),contrast(b,g)),sym=e=>{const a=c.atom[e],m=k=>Math.min(contrast(k,a.fill),contrast(k,a.hi));return Math.max(m('#10201c'),m('#ffffff'))};
    const T=CT[th]={'labels, readouts and heads --ink on the panel':contrast(c.ink,P),'captions and leaders --muted on the panel':contrast(c.muted,P),
      'readout label lines --accent on the panel':contrast(c.accent,P),'--ink on --card':contrast(c.ink,c.card),'--e on the panel':contrast(c.e,P),
      'an --accent chip on its fill':contrast(c.accent,c.chip.accent),'an --e chip on its fill':contrast(c.e,c.chip.e),'an --ink chip on its fill':contrast(c.ink,c.chip.ink)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts, chips and readouts 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const Y=CT[th+' symbols']=Object.fromEntries(Object.keys(F.COL).map(e=>['the symbol '+e+' (36 px bold) on its fill and its highlight',sym(e)]));
    const ly=Object.entries(Y).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: the atoms' symbols (large bold text) 3:1 or more on the fill and its highlight (lowest ${ly[0]} ${ly[1].toFixed(2)}:1)`,ly[1]>=3,Y);
    const M=CT[th+' marks']={'outlines --ink on the panel':contrast(c.ink,P),'--ink edge on --atomA':contrast(c.ink,c.atomA),'--ink ring on --atomB':contrast(c.ink,c.atomB),
      ...Object.fromEntries(Object.keys(F.COL).map(e=>['the atom '+e+' (fill or edge) on the panel',best(c.atom[e].fill,c.atom[e].edge,P)])),
      ...Object.fromEntries(['sea','salt','sand','filings','rust','glass','metal','steel','paper','choc','mallow','char','wood','sun','flame','gas','gas2'].map(n=>['--'+n+' (fill or --ink edge) on the panel',best(c[n],c.ink,P)]))};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: marks 3:1 or more against the ground they stand on (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fixed']=Object.fromEntries(Object.keys(F.COL).map(e=>[e,c.atom[e].fill]))}
  ok(`the fixed colours, the atoms' COL, are the same in both themes and equal the reading's (${Object.entries(CT['light fixed']).map(([e,v])=>e+' '+v).join(', ')})`,
    eq(CT['light fixed'],CT['dark fixed'])&&Object.entries(F.COL).every(([e,v])=>CT['light fixed'][e]===v.toLowerCase()),[CT['light fixed'],CT['dark fixed']]);
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change the deck makes forward with motion on: the stage order of each animation and the deck's other forward changes;
     a first run measures the change's length (the time of the canvas's last paint); a second run stops it at 20%, 40%, 60%, 75% and
     90% of that length and applies the layout audit's own overlap check there, with the 12 px margin, labels 36 px and no text cut */
  const PLAYS=Object.fromEntries(Object.entries(F.PLAYS).map(([k,v])=>[k,v[1]])),FROM=Object.fromEntries(Object.entries(F.PLAYS).map(([k,v])=>[k,v[0]]));
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL12);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))],pairs=[];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);for(let n=1;n<order.length;n++)pairs.push([sim,order[n-1],order[n]])}
  F.EXTRA.forEach(p=>{if(!pairs.some(q=>eq(q,p)))pairs.push(p)});
  const startOf=([sim,prev,st])=>{const x=list.find(r=>r.sim===sim&&r.stage===st);return mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
    return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st])};
  for(const pr of pairs){const [sim,prev,st]=pr,x=list.find(r=>r.sim===sim&&r.stage===st);
    await startOf(pr);
    const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
      let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
    const g={sim,from:prev,to:st,ms:total,moments:[],play:FROM[sim+':'+st]===prev};
    if(g.play){const mt=await mo.page.evaluate(id=>Deck.sims[id].meta().motion,x.host);g.peak=F.peak(mt)}
    if(total>=100){await startOf(pr);
      for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel12(id),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
    glides.push(g)}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const into=g=>g.play&&PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!into(g)),pl=glides.filter(g=>g.play);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length}; the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint: 450 to 1000); the plays ${pl.map(g=>g.from+' → '+g.to+' '+g.ms+' ms').join(', ')}`,
    moving.length===glides.length&&tw.every(g=>g.ms>=450&&g.ms<=1000),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  pl.forEach(g=>ok(`the play ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms (about ${PLAYS[g.sim+':'+g.to]} ms; 1000 to 2500), its moving points sampled each paint (${g.peak.n} paints): peak ${g.peak.peak} px/s (400 or less)`,
    g.peak.peak!=null&&g.peak.peak<=400&&g.ms>=PLAYS[g.sim+':'+g.to]-60&&g.ms<=PLAYS[g.sim+':'+g.to]+250&&PLAYS[g.sim+':'+g.to]>=1000&&PLAYS[g.sim+':'+g.to]<=2500,g.peak));
  ok(`the thirteen plays are measured (${pl.map(g=>g.sim+' '+g.to).join(', ')})`,pl.length===13&&Object.keys(PLAYS).length===13,pl.map(g=>g.to));
  /* a press during a play (the runtime sets the stage at once) ends it at its end state */
  for(const k of Object.keys(PLAYS)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);await startOf([sim,FROM[k],st]);await L.wait(mo.page,Math.round(PLAYS[k]*.4));
    const r=await mo.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(st,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=cv.toDataURL();m.set(m.stages.find(s=>s!==st),true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res({same:a===cv.toDataURL(),stage:m.get()})))}))}),[x.host,st]);
    ok(`${k}: a press during the play (at 40%) ends it at once at its end state`,r.same&&r.stage===st,r)}
  await mo.page.context().close();errors.push(...mo.errors);
  /* reduced motion: every play's end state at once */
  for(const k of Object.keys(PLAYS)){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st);
    const r=await page.evaluate(([i,id,from,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id],cv=document.getElementById(id).querySelector('canvas');m.set(from,true);
      requestAnimationFrame(()=>{m.set(st);requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=cv.toDataURL();m.set(from,true);m.set(st,true);requestAnimationFrame(()=>requestAnimationFrame(()=>res(a===cv.toDataURL())))}))})}),[x.i,x.host,FROM[k],st]);
    ok(`${k} with reduced motion: the end state on the first paint after the press`,r)}
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it, with motion on (1920 × 1080,
     F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the picture the stage gives when it is set at once */
  const STARTS=[...new Set([].concat(...Object.entries(F.PLAYS).map(([k,[from]])=>{const sim=k.split(':')[0];return [sim+':'+from,k]}),['boxes:copper','plan:ido','separate:mix']))];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);const SR=[];
  for(const k of STARTS){const [sim,st]=k.split(':'),x=list.find(r=>r.sim===sim&&r.stage===st),prev=x.i?list[x.i-1]:null;
    if(prev){await so.page.evaluate(([i,f])=>Deck.go(i,f),[prev.i,prev.nf-1]);await L.wait(so.page,1200);await so.page.keyboard.press('PageDown')}
    else{await so.page.evaluate(i=>Deck.go(i,0),x.i+1);await L.wait(so.page,1200);await so.page.keyboard.press('PageUp')}let t=0;const S=[];
    for(const ms of [150,1100,3000]){await L.wait(so.page,ms-t);t=ms;
      S.push(await so.page.evaluate(id=>{const m=Deck.sims[id];return {at:Deck.state().s,stage:m.get(),pic:document.getElementById(id).querySelector('canvas').toDataURL()}},x.host))}
    const ref=await so.page.evaluate(([id,st])=>new Promise(res=>{const m=Deck.sims[id],o=m.stages.find(s=>s!==st);m.set(o,true);m.set(st,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>res(document.getElementById(id).querySelector('canvas').toDataURL())))}),[x.host,st]);
    const bad=[];S.forEach((s,n)=>{const when=[150,1100,3000][n]+' ms';if(s.stage!==st||s.at!==x.i)bad.push(when+': stage '+s.stage);if(s.pic!==S[2].pic)bad.push(when+': the picture differs from 3 s');if(s.pic!==ref)bad.push(when+': not the stage set at once')});
    SR.push({stage:k,bad});ok(`${k} opens at rest (reached by ${x.i?'PageDown':'PageUp from the slide after it (the first slide)'} with motion on): the same picture at 150 ms, 1100 ms and 3 s, the stage's own`,!bad.length,bad)}
  await so.page.context().close();errors.push(...so.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (49 stages: snack 3, dishes 14, boxes 14, look 3, separate 8, plan 7; ${list.length} slides)`,stages.length===49&&F.STAGES.length===49&&new Set(list.map(r=>r.sim+':'+r.stage)).size===49,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-12.json',{res,glides,floors,contrast:CT,starts:SR});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.peak?', peak '+g.peak.peak+' px/s':''}${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):', at once'}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 1.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
