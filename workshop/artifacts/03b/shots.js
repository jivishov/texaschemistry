// Slide 15 frames 4, 5, 6 of a deck: full shots at 1920 x 1080 and 1366 x 768, light and dark, unzoomed and in every zoom state of
// the slide (". " presses), and a x3 crop of the "level 2: close in" chip and its ring on frame 5 (unzoomed, and zoomed to "level 2").
// DECK=<deck> OUT=<folder> TAG=<before|after> node shots.js
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib'),path=require('path'),fs=require('fs');
const OUT=process.env.OUT,TAG=process.env.TAG||'x';
(async()=>{const {chromium}=require('playwright');const browser=await chromium.launch();const log=[];
  for(const [w,h] of [[1920,1080],[1366,768]])for(const th of ['light','dark'])for(const dsf of [1,3]){
    const {page}=await L.open({browser,viewport:{width:w,height:h},theme:th,reduced:true,dsf});
    const i=await page.evaluate(()=>Deck.slides.findIndex(S=>S.id==='s15'));
    for(const f of dsf===1?[4,5,6]:[5]){await page.evaluate(([i,f])=>Deck.go(i,f),[i,f]);await L.wait(page,400);
      const crop=async name=>{const r=await page.evaluate(()=>{const c=document.querySelector('#s15-sim canvas'),R=c.getBoundingClientRect(),k=R.width/749;
          return {x:R.left+130*k,y:R.top+4*k,w:290*k,h:140*k}});
        await page.screenshot({path:path.join(OUT,name),type:'jpeg',quality:88,clip:{x:r.x,y:r.y,width:r.w,height:r.h}})};
      if(dsf===3){await crop(`${TAG}-s15f5-${w}-${th}-crop-x3.jpg`)}
      else await page.screenshot({path:path.join(OUT,`${TAG}-s15f${f}-${w}-${th}.jpg`),type:'jpeg',quality:80});
      for(let z=1;z<=8;z++){await page.keyboard.press('.');await L.wait(page,700);const st=await page.evaluate(()=>{const s=Deck.state();return {zoom:!!s.zoom,i:s.zoomIndex,label:s.zoomLive&&s.zoomLive.label||''}});
        if(!st.zoom)break;
        if(dsf===1){const n=`${TAG}-s15f${f}-${w}-${th}-z${z}.jpg`;await page.screenshot({path:path.join(OUT,n),type:'jpeg',quality:80});log.push(n+' '+JSON.stringify(st))}}
      await L.wait(page,500)}
    await page.context().close()}
  fs.writeFileSync(path.join(OUT,TAG+'-shots.txt'),log.join('\n')+'\n');await browser.close()})();
