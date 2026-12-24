// Lesson 3.1 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 3 1 --scratch), visits every stage of the eight
// animations (39 stages: slot 3, spoon 4, triad 3, deal 4, mendeleev 8, moseley 4, ptable 7, massGraph 6) and asserts every meta() fact
// of plan section 4, recomputed independently in facts.js from the reading itself: every mass, density, Z, symbol, formula and H count;
// every average, difference and slope as printed; the deal's orders, columns and marks; the 1871 figure cell for cell, the gaps, the
// cross; the Moseley points from the reading's sq; every cell's period, group, block and region (and the reading's own pos(), block()
// and region() as a second opinion); the inversions and the nucleus bars; the captions; no answer on a stage a check stands on and no
// outcome on a stage a prediction stands on; the painter's smallest label (36 px) and shape (60 px) per stage, the 12 px panel margin, a
// zoom sub-unit per stage, no canvas text cut at an edge, the layout fitting its room; every stage change with motion on at five moments
// of its length by the layout audit's own overlap check; every start stage and every moving stage opening at rest (its canvas at 150 ms,
// 1100 ms and 3 s after the press that enters it the same picture, and the picture of the stage set at once); the contrast of the canvas
// texts, chips, cells, cards, bars and marks in both themes; no ellipsis on any canvas; no console errors. No live stage in 3.1.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/3-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq}=F;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL31);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const seen={},floors=[],allTexts=[];
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id];const U=(m.units&&m.units()||[]);
      return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel31(id)}},[x.i,x.host,f]);
  const at=async(sim,stage)=>{const x=list.find(r=>r.sim===sim&&r.stage===stage);if(!x)return {meta:{missing:true}};seen[sim+':'+stage]=1;return visit(x)};
  /* every stage in every room the bench gives it: floors, sub-units, the edge, the 12 px panel margin, the room */
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    const fits=m.fits!=null?m.fits:(m.facts||{}).fits;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${m.minShape})`,m.minShape!=null&&m.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${m.room}${m.R?' '+m.R.join(' × '):''})`,fits===true,m.room);
    (m.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:m.minShape,units:v.units,panel:v.panel.min,room:m.room||null,R:m.R||null})}
  /* the per-stage facts of section 4 (facts.js STAGES; chem.js asserts the same on the deck) */
  const metas={};
  for(const [sim,stage,fn] of F.STAGES){const m=(await at(sim,stage)).meta;metas[sim+':'+stage]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* no answer on a stage a check stands on, no outcome on a stage a prediction stands on (brief A3) */
  const fx=k=>(metas[k]||{}).facts||{},tx=k=>(metas[k]||{}).texts||[];
  const NO=[['slot:start','no price in the slot',()=>{const q=(fx('slot:start').slots||[]).find(s=>s.row==='drinks'&&s.col==='medium');return q&&q.price===null&&tx('slot:start').filter(t=>t==='$2.00').length===1}],
    ['spoon:start','no melt',()=>fx('spoon:start').melted===false&&fx('spoon:start').spoon==='whole'],
    ['triad:cl','no average',()=>!tx('triad:cl').some(t=>/average|81\.175/.test(t))],
    ['deal:six','no seven-column hint',()=>!tx('deal:six').some(t=>/H atoms/.test(t))&&(metas['deal:six'].cols||[]).every(c=>c.match===false)],
    ['mendeleev:table','no dash caption',()=>!tx('mendeleev:table').includes(F.CAP.dash)],['mendeleev:oxides','no dash caption',()=>!tx('mendeleev:oxides').includes(F.CAP.dash)],
    ['mendeleev:tei','no dash caption',()=>!tx('mendeleev:tei').includes(F.CAP.dash)],['mendeleev:cross','no average',()=>!tx('mendeleev:cross').some(t=>/Average|73\.9|5\.1 g/.test(t))],
    ['moseley:cnmass','no straight line',()=>!fx('moseley:cnmass').equal&&!fx('moseley:cnmass').straight&&!tx('moseley:cnmass').includes('equal steps')],
    ['ptable:plain','no block or region color',()=>fx('ptable:plain').fill==='neutral'],['ptable:period','no block or region color',()=>fx('ptable:period').fill==='neutral'],
    ['ptable:group','no block or region color',()=>fx('ptable:group').fill==='neutral'],['massGraph:ark','no nucleus bars',()=>!fx('massGraph:ark').bars&&!tx('massGraph:ark').some(t=>/protons|neutrons/.test(t))]];
  NO.forEach(([k,what,fn])=>ok(`${k}: ${what}`,fn(),{texts:tx(k)}));
  /* the arithmetic of the lesson sheet's printed values, recomputed in facts.js */
  ok(`every printed value of the lesson sheet and the brief equals facts.js (${F.ARITH.length} values: ${F.ARITH.map(a=>a[2]).join(', ')})`,F.ARITH.every(a=>a[1]===a[2]),F.ARITH.filter(a=>a[1]!==a[2]));
  ok(`the RSC layout worked in facts.js equals the reading's own pos(), block() and region() for all ${F.CELLS.length} elements (${F.RDIFF.length} disagreements)`,F.CELLS.length===118&&!F.RDIFF.length,F.RDIFF);
  /* no ellipsis on any canvas */
  const badT=allTexts.filter(x=>/…|\.\.\./.test(x.t));
  ok(`no canvas text on any bench stage holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>500,badT);
  /* the contrast of the canvas texts, chips, cells, cards and bars, and of the marks: both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(([th,TC])=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const tmix=parseFloat(v('tmix')),tedge=parseFloat(v('tedge'));const HC={0:'#a070dc',1:'#e05d5d',2:'#e0a030',3:'#3fae6e',4:'#4c78c8'};
      const cat=col=>({fill:hex(Deck.mix(col,card,tmix)),edge:hex(Deck.mix(col,'#000000',tedge))});
      const tint=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});
      const tok=n=>hex(v(n));
      return {th,panel,card,card2:hex(v('card2')),ink:tok('ink'),muted:tok('muted'),e:tok('e'),warm:tok('warm'),accent:tok('accent'),ok:tok('ok'),bad:tok('bad'),line:tok('line'),tmix,tedge,
        cssTC:Object.fromEntries(['s','p','d','f','metal','nonmetal','metalloid','unknown'].map(k=>[k,tok('c-'+k)])),
        cats:Object.fromEntries(Object.entries(TC).map(([k,col])=>[k,cat(col)])),hcol:Object.fromEntries(Object.entries(HC).map(([k,col])=>[k,cat(col)])),
        chips:{ink:tint('ink',.86),warm:tint('warm',.86),e:tint('e',.86),warmCard:tint('warm',.88),okD:tint('ok',.88),badD:tint('bad',.88)},
        tints:{tea:tok('tea'),ga:tok('ga'),cl2:tok('cl2'),br2:tok('br2'),i2:tok('i2'),snack1:tok('snack1'),snack2:tok('snack2'),snack3:tok('snack3')},
        hitRing:hex(Deck.mix(tok('ink'),card,.9)),warmRing:hex(Deck.mix(tok('warm'),card,.85))}},[th,F.TC]);
    ok(`${th} theme: the lesson tokens --c-s to --c-unknown equal the readings' palette (${Object.values(c.cssTC).join(' ')})`,eq(c.cssTC,F.TC),c.cssTC);
    const T=CT[th]={'labels and symbols --ink on the panel':contrast(c.ink,c.panel),'captions, ticks, group and period numbers --muted on the panel':contrast(c.muted,c.panel),
      'masses --warm on the panel':contrast(c.warm,c.panel),'atomic numbers --e on the panel':contrast(c.e,c.panel),
      'card text --ink on --card2 (deal cards, cross cells, word chips)':contrast(c.ink,c.card2),'card mass --warm on --card2 (cross cells)':contrast(c.warm,c.card2),
      'figure text --ink on --card':contrast(c.ink,c.card),'figure masses --warm on --card':contrast(c.warm,c.card),'the gap "?" --ink on --card':contrast(c.ink,c.card),
      'chip --ink on its tint':contrast(c.chips.ink.ink,c.chips.ink.fill),'mass chip --warm on its tint (.86)':contrast(c.chips.warm.ink,c.chips.warm.fill),'mass chip --warm on its tint (.88)':contrast(c.chips.warmCard.ink,c.chips.warmCard.fill),
      'Z chip --e on its tint':contrast(c.chips.e.ink,c.chips.e.fill),'element chip symbol --ink on the warm tint':contrast(c.ink,c.chips.warmCard.fill),
      'zoom labels --ink and --warm on the panel':Math.min(contrast(c.ink,c.panel),contrast(c.warm,c.panel)),
      ...Object.fromEntries(Object.entries(c.cats).map(([k,q])=>['symbol --ink on the '+k+' fill',contrast(c.ink,q.fill)])),
      ...Object.fromEntries(Object.entries(c.hcol).map(([k,q])=>['count chip "'+k+' H" --ink on its fill',contrast(c.ink,q.fill)]))};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas texts 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' marks']={...Object.fromEntries(Object.entries(c.cats).map(([k,q])=>['the '+k+' edge on the panel',contrast(q.edge,c.panel)])),
      ...Object.fromEntries(Object.entries(c.hcol).map(([k,q])=>['the "'+k+' H" chip edge on --card2',contrast(q.edge,c.card2)])),
      'bands and rings --accent on the panel':contrast(c.accent,c.panel),'outlines, rings and the staircase --ink on the panel':contrast(c.ink,c.panel),'the staircase --ink on the lightest region fill':Math.min(...Object.values(c.cats).map(q=>contrast(c.ink,q.fill))),
      '✓ --ok on the panel':contrast(c.ok,c.panel),'✗ --bad on the panel':contrast(c.bad,c.panel),'the out-of-place outline --bad on the panel':contrast(c.bad,c.panel),
      'graph points --warm on the panel':contrast(c.warm,c.panel),'the graph line --muted on the panel':contrast(c.muted,c.panel),'Moseley dots --ink on their ring':contrast(c.ink,c.hitRing),'zoom dots --warm on their ring':contrast(c.warm,c.warmRing),
      'proton boxes --e on the panel':contrast(c.e,c.panel),'neutron box edge --muted on the panel':contrast(c.muted,c.panel),'neutron box edge --muted on its --card inside':contrast(c.muted,c.card),'proton boxes --e against a neutron box\'s --card inside':contrast(c.e,c.card),
      'the cup, jars and spoon --ink outline on the panel':contrast(c.ink,c.panel),'the dashed predicted chip outline --ink on the panel':contrast(c.ink,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: edges, outlines, bands, rings, marks, points, bars and the staircase 3:1 or more against what they cross (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']=Object.assign({tmix:c.tmix,tedge:c.tedge},Object.fromEntries(Object.entries(c.cats).map(([k,q])=>['the '+k+' edge on its own fill',contrast(q.edge,q.fill)])),Object.fromEntries(Object.entries(c.cats).map(([k,q])=>[k+' fill '+q.fill+' edge '+q.edge,contrast(q.fill,c.panel)])),
      Object.fromEntries(Object.entries(c.tints).map(([k,col])=>['--'+k+' '+col+' on the panel',contrast(col,c.panel)])))}
  await page.evaluate(()=>Deck.theme('light'));
  /* every stage change with motion on: a first run measures the change's length (the time of the canvas's last paint); a second run stops
     it at 20%, 40%, 60%, 75% and 90% of that length and applies the layout audit's own overlap check there, with the 12 px margin,
     labels 36 px and no text cut */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL31);const glides=[];
  const sims=[...new Set(list.map(r=>r.sim))];
  for(const sim of sims){const x0=list.find(r=>r.sim===sim),order=await mo.page.evaluate(id=>Deck.sims[id].stages,x0.host);
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1],x=list.find(r=>r.sim===sim&&r.stage===st)||x0;
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel31(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),labels:o.labels,shapes:o.shapes,panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&m.font>=36&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps by the layout audit's rule ${g.moments.map(m=>m.hits.length).join(', ')} (${g.moments.reduce((b,m)=>b+m.labels+m.shapes,0)} canvas boxes), closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  /* the plays and the tweens: the melt about 2 s, the deals' glides 900 ms, the graph's draw 1.5 s; every other change 500 to 900 ms
     (measured to the last paint: 450 to 1000) */
  const PLAYS={'spoon:melt':[1900,2150],'massGraph:all':[1400,1650]};
  const isPlay=g=>!!PLAYS[g.sim+':'+g.to],tw=moving.filter(g=>!isPlay(g)),pl=moving.filter(isPlay),atOnce=glides.filter(g=>!g.moments.length);
  ok(`every stage change with motion on measured: ${moving.length} of ${glides.length} stage changes (at once: ${atOnce.map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}); the tweens ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (500 to 900 ms, measured to the last paint); the plays ${pl.map(g=>g.sim+' '+g.to+' '+g.ms+' ms').join(', ')}`,
    glides.length===31&&!atOnce.length&&tw.every(g=>g.ms>=450&&g.ms<=1000)&&pl.length===1&&pl.every(g=>g.ms>=PLAYS[g.sim+':'+g.to][0]&&g.ms<=PLAYS[g.sim+':'+g.to][1]),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  /* massGraph all plays from any stage: measured from slope back to all as well */
  {const x=list.find(r=>r.sim==='massGraph'&&r.stage==='all');await mo.page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id];m.set('slope',true);
      return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set('all');res()})))},[x.i,x.host]);
    const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;let last=t0,pb=h.__boxes;
      const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>60000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
    glides.push({sim:'massGraph',from:'slope',to:'all',ms:total,moments:[]});
    ok(`massGraph slope → all with motion on: the line draws again (${total} ms; 1400 to 1650)`,total>=1400&&total<=1650,total)}
  await mo.page.context().close();errors.push(...mo.errors);
  /* every start stage and every moving stage opens at rest: each reached by PageDown from the slide before it (PageUp from the slide
     after it for the first slide), with motion on (1920 × 1080, F5); at 150 ms, 1100 ms and 3 s its canvas is the same picture, and the
     picture the stage gives when it is set at once from another stage */
  const STARTS=['slot:rows','slot:found','spoon:start','spoon:melt','spoon:story','triad:cl','triad:mid','triad:br','deal:six','deal:seven','deal:noble8','deal:byz8',
    'moseley:cnmass','moseley:cnz','massGraph:all','massGraph:slope'];
  const so=await L.open({browser});await so.page.keyboard.press('F5');await L.wait(so.page,500);
  const SR=[];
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
  ok(`every stage of section 4 has a scratch slide (39 stages: slot 3, spoon 4, triad 3, deal 4, mendeleev 8, moseley 4, ptable 7, massGraph 6; ${list.length} slides)`,stages.length===39&&F.STAGES.length===39&&new Set(list.map(r=>r.sim+':'+r.stage)).size===39,{slides:list.length,stages:stages.length});
  ok('no live stage: no stage reports live',Object.values(metas).every(m=>!m.live),Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-31.json',{res,glides,floors,contrast:CT,starts:SR,arithmetic:F.ARITH});res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.moments.length?', at '+g.moments.map(m=>m.at+' ms '+m.hits.length+' overlaps, margin '+m.panel+' px, font '+m.font+' px').join('; '):''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+(typeof b==='number'?b.toFixed(2):b)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 3.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
