// measure01d.js deck: the brief 01d figures on the deck (reduced motion, 1920x1080): slide 12 every placed stage (bench line, names,
// chips, scale bar, caption, sample tops, gaps), slide 2 frame 4 (the guide lines), slide 10 frames 1 and 7 (outline padding, badges, margins)
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const K='/home/user/texaschemistry/tools/slides-kit';const {insideCheck}=require(K+'/parts/lessons/5-2/facts');const {instrument}=require(K+'/audits/layout');
const R=v=>v==null?null:Math.round(v*10)/10,J=JSON.stringify;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.addInitScript(instrument);await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  const get=async(s,f)=>page.evaluate(([s,f])=>{Deck.go(s-1,f);const h=Deck.slides[s-1].el.querySelector('.sim[data-sim]');const m=Deck.sims[h.id];m.redraw();return {w:h.clientWidth,h:h.clientHeight,stage:m.get(),meta:m.meta(),boxes:h.__boxes}},[s,f]);
  const inner=(a,p)=>({left:R(a.x0-p.x0),top:R(a.y0-p.y0),right:R(p.x1-a.x1),bottom:R(p.y1-a.y1)});
  console.log('## slide 12 (moleBench): one bench line, names, chips, the scale bar');
  for(const f of [0,1,3,4,5,7]){const x=await get(12,f),m=x.meta,p=m.inside.panel,c=insideCheck(m.inside,x.boxes),L=x.boxes.labels,Sh=x.boxes.shapes,K=m.inside.marks;
    const names=L.filter(l=>/^(copper|aluminum|sodium chloride|sucrose|water)$/.test(l.text)),chips=m.inside.boxes.filter(q=>q.kind==='chip');
    const mk=n=>K.find(k=>k.name===n),top=n=>R(mk(n).y0),bot=n=>R(mk(n).y1);
    const rowBottom=Math.max(...chips.map(q=>q.y1+q.lw/2),...L.filter(l=>/atoms|units|molecules|density|more than/.test(l.text)).map(l=>l.y1),-1);
    console.log(`s12f${f} ${x.stage} (host ${x.w} x ${x.h}, panel ${J(p)}): insideCheck minM ${c.minM}, minP ${c.minP}, failures ${c.fails.length}`);
    console.log(`  samples' bottoms (marks, strokes included): ${['copper','aluminum','sodium chloride','sucrose','water'].map(n=>n+' '+bot(n)).join(', ')}; bench line y ${m.bench?m.bench.base:'n/a'}; drawn bases ${(m.drawn||[]).map(d=>d.base).join(', ')}`);
    console.log(`  samples' tops: ${['copper','aluminum','sodium chloride','sucrose','water'].map(n=>n+' '+top(n)).join(', ')}`);
    console.log(`  names: centre lines ${[...new Set(names.map(l=>R((l.y0+l.y1)/2)))].join(', ')}, bottom ${R(Math.max(...names.map(l=>l.y1)))} (${R(p.y1-Math.max(...names.map(l=>l.y1)))} from the panel border); sizes ${[...new Set(names.map(l=>R(l.y1-l.y0)))].join(', ')} px`);
    if(chips.length)console.log(`  chips: top ${R(Math.min(...chips.map(q=>q.y0-q.lw/2)))} (${R(Math.min(...chips.map(q=>q.y0-q.lw/2))-p.y0)} from the panel border); the chip rows' bottom ${R(rowBottom)}`);
    const sb=mk('the scale bar');if(sb){const lab=L.filter(l=>/^(0|5|10 cm)$/.test(l.text)),cap=L.find(l=>l.text==='drawn at true relative size');
      console.log(`  scale bar: line x ${m.scaleBar.x0}..${m.scaleBar.x1} (${R(m.scaleBar.lengthPx)} px = ${R(m.scaleBar.lengthPx/m.scale*100)/100} cm at ${m.scale} px per cm) at y ${m.scaleBar.y}; mark ${J(inner(sb,p))} from the panel border`);
      console.log(`  labels ${lab.map(l=>'"'+l.text+'" '+R(l.x0)+'..'+R(l.x1)+' x '+R(l.y0)+'..'+R(l.y1)).join('; ')}`);
      console.log(`  caption "${cap.text}" ${R(cap.x0)}..${R(cap.x1)} x ${R(cap.y0)}..${R(cap.y1)} (${R(cap.y1-cap.y0)} px tall)`);
      const grp={y0:sb.y0,y1:Math.max(cap.y1,...lab.map(l=>l.y1)),x0:Math.min(sb.x0,cap.x0,...lab.map(l=>l.x0)),x1:Math.max(sb.x1,cap.x1,...lab.map(l=>l.x1))};
      console.log(`  the group ${R(grp.x0)}..${R(grp.x1)} x ${R(grp.y0)}..${R(grp.y1)}: ${rowBottom>0?R(grp.y0-rowBottom)+' px under the chip rows, ':''}${R(Math.min(mk('copper').y0,mk('aluminum').y0)-grp.y1)} px over the aluminum cube (copper ${R(mk('copper').y0-grp.y1)}), ${R(mk('sodium chloride').x0-grp.x1)} px left of the sodium chloride cube, ${R(grp.x0-p.x0)} px from the panel's left border`)}
    else console.log(`  no scale bar; marks ${K.map(k=>k.name).join(', ')}`);
    const su=mk('sucrose');if(rowBottom>0)console.log(`  sucrose cube top ${R(su.y0)}: ${R(su.y0-rowBottom)} px under the chip rows`);
    const un=await page.evaluate(()=>{const h=Deck.slides[11].el.querySelector('.sim[data-sim]');return Deck.sims[h.id].units().map(u=>u.label+' '+[u.x,u.y,u.w,u.h].map(v=>Math.round(v*10)/10).join(','))});console.log('  units: '+un.join('; '))}
  console.log('\n## slide 2 frame 4 (dozenScale one): the guide lines');
  {const x=await get(2,4),m=x.meta,c=insideCheck(m.inside,x.boxes);console.log(`s2f4 ${x.stage}: insideCheck minM ${c.minM}, minP ${c.minP}, failures ${c.fails.length}; marks ${(m.inside.marks||[]).map(k=>k.name+' '+J(inner(k,m.inside.panel))).join('; ')||'none'}`);
    (m.guides||[]).forEach(g=>console.log(`  ${g.fruit}: from ${J(g.from)} to ${J(g.to)}, ${g.len} px; starts at the empty top-row place's centre (${g.fromSlot} px), ends ${g.toFruit} px short of the lifted fruit; clear of the piles by ${g.clearPile} px, of every fruit by ${g.clearFruit} px, of the caption and the "12" chips by ${g.clearText} px (from the line's edge)`))}
  console.log('\n## slide 10 (molarBuilder): the dashed outlines');
  for(const f of [1,7]){const x=await get(10,f),m=x.meta,p=m.inside.panel,c=insideCheck(m.inside,x.boxes),O=(m.inside.boxes||[]).filter(q=>q.kind==='outline');
    console.log(`s10f${f} ${x.stage}: insideCheck minM ${c.minM}, minP ${c.minP}, failures ${c.fails.length}; ${O.length} outlines declared`);
    O.forEach(o=>{const inside=x.boxes.shapes.filter(s=>s.disc&&s.disc.cx>o.x0&&s.disc.cx<o.x1&&s.disc.cy>o.y0&&s.disc.cy<o.y1&&s.kind!=='badge');const lab=x.boxes.labels.filter(l=>(l.x0+l.x1)/2>o.x0&&(l.x0+l.x1)/2<o.x1&&(l.y0+l.y1)/2>o.y0&&(l.y0+l.y1)/2<o.y1);
      const pad=Math.min(...inside.concat(lab).map(s=>Math.min(s.x0-o.x0,s.y0-o.y0,o.x1-s.x1,o.y1-s.y1)));
      console.log(`  outline "${o.name}" path ${R(o.x0)}..${R(o.x1)} x ${R(o.y0)}..${R(o.y1)}: closest drawing inside ${R(pad)} px (spheres with strokes and labels, from the painter's record); outer edge ${J(inner({x0:o.x0-1.5,y0:o.y0-1.5,x1:o.x1+1.5,y1:o.y1+1.5},p))} from the panel border`)});
    (m.outlines||[]).forEach(o=>console.log(`  meta: ${o.ion} padding ${o.pad} px, its badge ${o.badgeClear} px outside every outline`));
    const bd=x.boxes.shapes.filter(s=>s.kind==='badge');console.log(`  badges ${bd.map(s=>J(inner(s,p))).join('; ')} from the panel border`)}
  await b.close()})();
