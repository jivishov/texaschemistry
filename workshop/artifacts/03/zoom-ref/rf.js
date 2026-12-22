const {chromium}=require('playwright');
const deck='file:///home/user/texaschemistry/unit6/slides-6-6.html',D='/tmp/claude-0/s/083988617994/scratchpad/fidz/';
const T=[[6,2,1],[8,8,1],[12,6,11],[17,5,1],[19,2,11],[19,4,11],[19,5,1],[21,3,3],[24,5,3],[5,2,2]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'});
 await p.goto(deck);await p.waitForTimeout(1000);
 for(const [s,f,u] of T){await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(700);for(let i=0;i<u;i++){await p.keyboard.press('.');await p.waitForTimeout(450)}
  await p.screenshot({path:D+`rf-s${s}f${f}u${u}.jpg`,type:'jpeg',quality:70});await p.keyboard.press('Escape');await p.waitForTimeout(200)}
 await b.close()})();
