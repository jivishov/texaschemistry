// Slide 15 frame 5: the "level 2: close in" chip box with the web fonts loaded, and with fonts.googleapis.com blocked (the fallback font).
// DECK=<deck> node nofont.js
const {chromium}=require('playwright'),{instrument}=require('/home/user/texaschemistry/tools/slides-kit/audits/layout');
(async()=>{const browser=await chromium.launch();
  for(const block of [false,true]){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
    if(block)await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
    const page=await ctx.newPage();await page.addInitScript(instrument);await page.goto('file://'+process.env.DECK);
    await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(2500);
    const v=await page.evaluate(()=>{const i=Deck.slides.findIndex(S=>S.id==='s15');Deck.go(i,0);Deck.go(i,5);const B=document.getElementById('s15-sim').__boxes;
      const lab=B.labels.filter(l=>/^level 2:$|^close in$/.test(l.text)),chip=B.shapes.filter(s=>s.kind==='rrect'&&lab.every(l=>l.x0>=s.x0-2&&l.x1<=s.x1+2&&l.y0>=s.y0-2&&l.y1<=s.y1+2)).sort((a,b)=>(a.x1-a.x0)-(b.x1-b.x0))[0];
      const ring=B.shapes.find(s=>s.disc&&Math.abs(s.disc.r-29)<.6);
      return {dm:document.fonts.check('700 36px "DM Sans"'),chip:[chip.x0,chip.y0,chip.x1,chip.y1],ring:ring&&ring.disc,gap:ring&&chip.x0-ring.disc.cx-ring.disc.r}});
    console.log((block?'fonts blocked':'fonts loaded ')+' '+JSON.stringify(v));await ctx.close()}
  await browser.close()})();
