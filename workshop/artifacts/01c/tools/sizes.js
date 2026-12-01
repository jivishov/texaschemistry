const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1600,height:900},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  const o=await page.evaluate(()=>{const o=[];Deck.slides.forEach((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return;Deck.go(s,0);const r=new Set();S.frames.forEach((x,f)=>{Deck.go(s,f);r.add(h.clientWidth+'x'+h.clientHeight+(h.dataset.band?' band '+h.dataset.band:''))});o.push(S.id+' '+h.dataset.sim+' '+[...r].join(', '))});return o});
  console.log(o.join('\n'));await b.close()})();
