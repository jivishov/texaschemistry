// Every frame reached by PageDown (1920 x 1080, F5, motion on, light): for each shown animation, its stage before and after, whether
// its host was shown on the frame before, and how its canvas changes after the press (downsampled 96 x 54 mean difference per channel):
// d0 = the canvas 30 ms after the press against the frame before, settled; dMove = 300 ms against 1100 ms (still changing after 300 ms);
// dEnd = 1100 ms against 2500 ms. DECK=<deck> OUT=<dir> node entryscan.js <out.json>
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');const fs=require('fs');
(async()=>{const {browser,page}=await L.open({theme:'light'});await page.keyboard.press('F5');await L.wait(page,500);
 await page.evaluate(()=>{window.__cap=()=>{const o={};Object.entries(Deck.sims).forEach(([id,m])=>{const h=m.host,cv=h.querySelector('canvas');if(!cv)return;
   const vis=h.getClientRects().length>0&&getComputedStyle(h).visibility==='visible'&&h.closest('.slide.current');const c=document.createElement('canvas');c.width=96;c.height=54;const x=c.getContext('2d');
   if(vis&&cv.width&&cv.height)x.drawImage(cv,0,0,96,54);o[id]={vis:!!vis,stage:m.get(),px:Array.from(x.getImageData(0,0,96,54).data)}});return o};
  window.__d=(a,b)=>{if(!a||!b)return null;let s=0;for(let i=0;i<a.px.length;i++)s+=Math.abs(a.px[i]-b.px[i]);return Math.round(s/a.px.length*100)/100}});
 await page.evaluate(()=>Deck.go(0,0));await L.wait(page,2500);const out=[];
 const total=await page.evaluate(()=>Deck.slides.reduce((a,S)=>a+S.frames.length,0));
 let prev=await page.evaluate(()=>{window.__prev=window.__cap();return 1});
 for(let n=1;n<total;n++){await page.keyboard.press('PageDown');
   const at=async ms=>{await L.wait(page,ms);return 0};
   await page.evaluate(()=>{window.__s={};});
   await L.wait(page,30);await page.evaluate(()=>{window.__s.a=window.__cap()});
   await L.wait(page,270);await page.evaluate(()=>{window.__s.b=window.__cap()});
   await L.wait(page,800);await page.evaluate(()=>{window.__s.c=window.__cap()});
   await L.wait(page,1400);
   const r=await page.evaluate(()=>{const d=window.__cap(),S=window.__s,P=window.__prev,st=Deck.state(),res=[];
     Object.keys(d).forEach(id=>{if(!d[id].vis)return;res.push({id,stage:d[id].stage,prevStage:P[id]?P[id].stage:null,prevVis:P[id]?P[id].vis:false,d0:P[id]&&P[id].vis?window.__d(P[id],S.a[id]):null,dMove:window.__d(S.b[id],S.c[id]),dEnd:window.__d(S.c[id],d[id])})});
     window.__prev=d;return {s:st.s+1,f:st.f,sims:res}});
   out.push(r)}
 fs.writeFileSync(process.argv[2],JSON.stringify(out,null,0));console.log(out.length,'frames');await browser.close()})();
