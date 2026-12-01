// dump.js deck s:f[,s:f] : host size, inside record and painter's record for the frames listed (reduced motion)
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const K='/home/user/texaschemistry/tools/slides-kit';const {insideCheck}=require(K+'/parts/lessons/5-2/facts');const {instrument}=require(K+'/audits/layout');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.addInitScript(instrument);await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  for(const sf of process.argv[3].split(',')){const [s,f]=sf.split(':').map(Number);
    const x=await page.evaluate(([s,f])=>{Deck.go(s-1,f);const h=Deck.slides[s-1].el.querySelector('.sim[data-sim]');const m=Deck.sims[h.id];m.redraw();return {w:h.clientWidth,h:h.clientHeight,band:h.dataset.band,stage:m.get(),meta:m.meta(),boxes:h.__boxes}},[s,f]);
    const c=insideCheck(x.meta.inside,x.boxes);
    console.log(`== s${s}f${f} ${x.stage} host ${x.w}x${x.h} band ${x.band}: minM ${c.minM} minP ${c.minP} fails ${c.fails.length}`);c.fails.forEach(l=>console.log('  FAIL '+l));
    if(process.env.V){x.boxes.labels.forEach(l=>console.log(`  L "${l.text}" ${l.x0},${l.y0} ${l.x1},${l.y1}`));x.boxes.shapes.forEach(q=>console.log(`  S ${q.kind} ${q.x0},${q.y0} ${q.x1},${q.y1}${q.disc?' disc '+JSON.stringify(q.disc):''}`));
      (x.meta.inside.boxes||[]).forEach(q=>console.log(`  B ${q.kind} "${q.name}" ${q.x0},${q.y0} ${q.x1},${q.y1} lw ${q.lw}`));(x.meta.inside.marks||[]).forEach(q=>console.log(`  K "${q.name}" ${q.x0},${q.y0} ${q.x1},${q.y1}`))}
    if(process.env.META)console.log(JSON.stringify(Object.assign({},x.meta,{inside:undefined})))}
  await b.close()})();
