// slide 18 frames at rest (reduced motion: each press jumps to its key, so the key's badges are drawn): full-page PNG to OUT/s18f<N>-rest.png
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');
(async()=>{const {browser,page,errors}=await L.open({reduced:true});
 for(const f of (process.env.FRAMES||'2,3').split(',').map(Number)){await page.evaluate(([s,f])=>Deck.go(s,f),[17,f]);await page.waitForTimeout(600);
  await page.screenshot({path:process.env.OUT+'/s18f'+f+'-rest.png'})}
 console.log('errors',errors.length);await browser.close()})();
