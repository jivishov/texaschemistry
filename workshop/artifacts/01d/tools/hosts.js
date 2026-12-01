const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  const o=await page.evaluate(re=>{const o=[];Deck.slides.forEach((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return;S.frames.forEach((x,f)=>{Deck.go(s,f);const st=Deck.sims[h.id].get();if(new RegExp(re).test(h.dataset.sim+':'+st))o.push(`s${s+1}f${f} ${h.dataset.sim}:${st} ${h.clientWidth}x${h.clientHeight}`)})});return o},process.argv[3]);
  console.log([...new Set(o)].join('\n'));await b.close()})();
