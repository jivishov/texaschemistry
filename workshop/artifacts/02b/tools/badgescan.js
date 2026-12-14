// Deck-wide: the visible DOM status badges (.sbadge) and the compacted .acc cards on every frame, reached two ways:
// (a) the walk's way: 1920 x 1080, F5, motion on, PageDown, 1100 ms; (b) a Deck.go jump, reduced motion. Lists every frame where they differ.
// DECK=<deck> OUT=<dir> node badgescan.js <theme>
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');
const snap=page=>page.evaluate(()=>{const st=Deck.state(),S=document.querySelector('.slide.current');
  const vis=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const cs=getComputedStyle(n);if(cs.display==='none'||cs.visibility!=='visible')return false}return e.getClientRects().length>0};
  const b=[...S.querySelectorAll('.sbadge')].filter(vis).map(e=>e.textContent.trim()).sort();
  const c=[...S.querySelectorAll('.acc>.cmp')].filter(vis).map(e=>e.id).sort();
  return {k:'s'+(st.s+1)+'f'+st.f,b,c}});
(async()=>{const theme=process.argv[2];
 const A={},B={};
 {const {browser,page}=await L.open({theme});await page.keyboard.press('F5');await L.wait(page,500);
  const n=await page.evaluate(()=>Deck.slides.reduce((a,S)=>a+S.frames.length,0));
  for(let i=0;i<n;i++){const r=await snap(page);A[r.k]=r;if(i<n-1){await page.keyboard.press('PageDown');await L.wait(page,1100)}}
  await browser.close()}
 {const {browser,page}=await L.open({theme,reduced:true});
  const fr=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  for(let s=0;s<fr.length;s++)for(let f=0;f<fr[s];f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,60);const r=await snap(page);B[r.k]=r}
  await browser.close()}
 const keys=Object.keys(B);let nb=0,nc=0;
 for(const k of keys){const a=A[k]||{b:['(not reached)'],c:[]},b=B[k];
   if(JSON.stringify(a.b)!==JSON.stringify(b.b)){nb++;console.log(theme,k,'BADGES differ: press',JSON.stringify(a.b),'jump',JSON.stringify(b.b))}
   if(JSON.stringify(a.c)!==JSON.stringify(b.c)){nc++;console.log(theme,k,'compaction differs: press',JSON.stringify(a.c),'jump',JSON.stringify(b.c))}}
 console.log(theme,'frames',keys.length,'pressed',Object.keys(A).length,'badge differences',nb,'compaction differences',nc)})();
