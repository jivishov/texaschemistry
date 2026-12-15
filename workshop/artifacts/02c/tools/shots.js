// brief 02c artifacts. DECK=<deck> OUT=<dir> node shots.js <mode> <outdir>
//  after: slide 6 f2 to f11 reached by PageDown (1920 x 1080, F5, motion on), settled 2.5 s, both themes, JPEG
//  film:  canvas snapshots after the press f2->f3 (synth) and f8->f9 (double) at 0,150,300,600,900 ms (light), composed into a strip
//  before: today's deck, the press f1->f2 at 0 and 150 ms (light)
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');const fs=require('fs'),path=require('path');
const [mode,dir]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});
async function snaps(page,from,times){ // jump to slide 6 frame `from` (settled), press PageDown, snapshot the canvas at each time
  await page.evaluate(f=>Deck.go(5,f),from);await L.wait(page,2500);
  await page.evaluate(()=>{window.crop=cv=>{const x=cv.getContext('2d'),d=x.getImageData(0,0,cv.width,cv.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
    for(let y=0;y<cv.height;y+=2)for(let X=0;X<cv.width;X+=2)if(d[(y*cv.width+X)*4+3]>10){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
    const c=document.createElement('canvas');c.width=x1-x0+4;c.height=y1-y0+4;const g=c.getContext('2d');g.fillStyle=getComputedStyle(document.querySelector('.slide.current')).backgroundColor||'#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(cv,-x0+2,-y0+2);return c.toDataURL('image/png')}});
  await page.evaluate(times=>{window.__snaps=[];const cv=document.querySelector('#s06-sim canvas'),st=document.getElementById('s06-sim');
    window.addEventListener('keydown',function h(e){if(e.key!=='PageDown')return;window.removeEventListener('keydown',h,true);const t0=performance.now();let i=0;
      const step=()=>{const el=performance.now()-t0;while(i<times.length&&el>=times[i]-8){window.__snaps.push({want:times[i],at:Math.round(el),stage:Deck.sims['s06-sim'].get(),url:crop(cv),w:cv.width,h:cv.height});i++}
        if(i<times.length)requestAnimationFrame(step)};requestAnimationFrame(step)},true)},times);
  await page.keyboard.press('PageDown');await L.wait(page,Math.max(...times)+600);return page.evaluate(()=>window.__snaps)}
async function strip(browser,rows,title,file){const p=await browser.newPage({viewport:{width:1800,height:200}});
  const html=`<html><body style="margin:0;background:#fff;font:600 22px sans-serif;color:#111"><div style="padding:10px 14px">${title}</div>`+rows.map(r=>`<div style="display:flex;gap:10px;padding:6px 14px">`+r.map(s=>`<figure style="margin:0;width:${Math.floor(1760/r.length)-10}px"><img style="width:100%;border:2px solid #999" src="${s.url}"><figcaption>+${s.want} ms (captured at ${s.at} ms), stage ${s.stage}</figcaption></figure>`).join('')+'</div>').join('')+'</body></html>';
  await p.setContent(html);await p.waitForTimeout(300);const h=await p.evaluate(()=>document.body.scrollHeight);await p.setViewportSize({width:1800,height:h});
  await p.screenshot({path:file,type:'jpeg',quality:82,fullPage:true});await p.close()}
(async()=>{
 if(mode==='after'){for(const theme of ['light','dark']){const {browser,page}=await L.open({theme});await page.keyboard.press('F5');await L.wait(page,500);
   await page.evaluate(()=>Deck.go(5,1));await L.wait(page,2500);
   for(let f=2;f<=11;f++){await page.keyboard.press('PageDown');await L.wait(page,2500);const st=await page.evaluate(()=>({f:Deck.state().f,stage:Deck.sims['s06-sim'].get(),cue:document.getElementById('cue').textContent}));
     const name=`after-${theme}-s6f${f}-${st.stage.replace('/','-')}.jpg`;await page.screenshot({path:path.join(dir,name),type:'jpeg',quality:80});console.log(name,JSON.stringify(st))}
   await browser.close()}}
 if(mode==='film'){const {browser,page}=await L.open({theme:'light'});await page.keyboard.press('F5');await L.wait(page,500);const T=[0,150,300,600,900];
   const a=await snaps(page,2,T),b=await snaps(page,8,T);
   await strip(browser,[a],'Slide 6, synthesis: the press from frame 2 (pattern/synth0, at rest) to frame 3 (pattern/synth). Light theme, 1920 x 1080, motion on.',path.join(dir,'filmstrip-light-synth.jpg'));
   await strip(browser,[b],'Slide 6, double replacement: the press from frame 8 (pattern/double0, at rest) to frame 9 (pattern/double). Light theme, 1920 x 1080, motion on.',path.join(dir,'filmstrip-light-double.jpg'));
   console.log(JSON.stringify([a,b].map(r=>r.map(s=>({want:s.want,at:s.at,stage:s.stage})))));await browser.close()}
 if(mode==='before'){const {browser,page}=await L.open({theme:'light'});await page.keyboard.press('F5');await L.wait(page,500);
   const a=await snaps(page,1,[0,150]);
   await strip(browser,[a],'Before (deck 33926c8e): slide 6, the press from frame 1 (the rule cover) to frame 2 (pattern/synth). At 150 ms the tiles are already moving. Light theme, motion on.',path.join(dir,'before-light-s6f2-press.jpg'));
   await page.screenshot({path:path.join(dir,'before-light-s6f2-settled.jpg'),type:'jpeg',quality:80});
   console.log(JSON.stringify(a.map(s=>({want:s.want,at:s.at,stage:s.stage}))));await browser.close()}
})();
