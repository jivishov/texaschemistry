// brief 02 item 4: 3x crops of slide 16 (stage hydrogen) for clear.py. node zoom.js <outdir> before=<deck> after=<deck>
// crops of the hatched cells on slide 16 (stage hydrogen), before and after the halo, both themes, at 3x
const {chromium}=require('playwright');const [OUT,...decks]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const [tag,deck] of decks.map(d=>d.split('='))){for(const theme of ['light','dark']){
 const ctx=await b.newContext({viewport:{width:1600,height:900},deviceScaleFactor:3,reducedMotion:'reduce'});const p=await ctx.newPage();
 await p.goto('file://'+deck+'?theme='+theme);await p.waitForTimeout(800);
 const s=await p.evaluate(()=>[...document.querySelectorAll('section.slide')].findIndex(x=>x.id==='s16'));
 await p.evaluate(s=>Deck.go(s,6),s);await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const h=document.querySelector('#s16 [data-sim]')||document.querySelector('#s16 canvas');const q=h.getBoundingClientRect();return {x:q.x,y:q.y,w:q.width,h:q.height}});
 // the right part of periods 6 and 7 (At, Rn, and 104 to 118)
 await p.screenshot({path:`${OUT}/${tag}-${theme}.png`,clip:{x:r.x+r.w*0.50,y:r.y+r.h*0.47,width:r.w*0.50,height:r.h*0.20}});
 await ctx.close()}}
await b.close()})();
