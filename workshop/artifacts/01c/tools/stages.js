const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  const o=await page.evaluate(()=>{const o={};Deck.slides.forEach((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return;S.frames.forEach((x,f)=>{Deck.go(s,f);const k='s'+(s+1)+' '+h.dataset.sim+' '+Deck.sims[h.id].get();(o[k]=o[k]||[]).push(f)})});return o});
  Object.entries(o).forEach(([k,v])=>console.log(k+': f'+v.join(',')));await b.close()})();
