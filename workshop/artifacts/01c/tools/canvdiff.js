// compares the canvas of every frame (reduced motion) of two decks: same pixels or not, per slide/frame
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const crypto=require('crypto');
async function grab(browser,file){const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.goto('file://'+file);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(800);
  const out=await page.evaluate(()=>{const o={};Deck.slides.forEach((S,s)=>S.frames.forEach((x,f)=>{Deck.go(s,f);S.el.querySelectorAll('.sim[data-sim]').forEach(h=>{const c=h.querySelector('canvas');if(!c)return;Deck.sims[h.id].redraw();o[S.id+'f'+f+' '+h.id]=c.toDataURL()})}));return o});
  await ctx.close();const h={};for(const k in out)h[k]=crypto.createHash('md5').update(out[k]).digest('hex');return h}
(async()=>{const b=await chromium.launch();const A=await grab(b,process.argv[2]),B=await grab(b,process.argv[3]);await b.close();
  const keys=[...new Set([...Object.keys(A),...Object.keys(B)])],diff=keys.filter(k=>A[k]!==B[k]);
  console.log(`canvases compared: ${keys.length}, identical ${keys.length-diff.length}, different ${diff.length}`);diff.forEach(k=>console.log('  differs: '+k))})();
