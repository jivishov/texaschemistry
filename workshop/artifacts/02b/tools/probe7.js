// Slide 7 side column probe. DECK=<deck> OUT=<dir> node probe7.js <theme> <w> <h> <reduced 0|1> <mode press|go>
// press: F5 then PageDown from the start, as walk does; go: Deck.go(6,f). Samples #s07-mg classes, badge visibility and column sizes.
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');
(async()=>{const [theme,w,h,red,mode]=process.argv.slice(2);
 const {browser,page,errors}=await L.open({theme,viewport:{width:+w,height:+h},reduced:red==='1'});
 const probe=()=>page.evaluate(()=>{const st=Deck.state(),q=id=>document.getElementById(id);const col=q('s07-side'),mg=q('s07-mg'),b=q('s07-mgb');
  const r=e=>{if(!e)return null;const R=e.getBoundingClientRect();return R.width?Math.round(R.height):0};
  const kids=[...col.children].filter(c=>c.getClientRects().length).map(c=>c.id+'['+[...c.classList].filter(x=>/adone|cmp|act|lone/.test(x)).join('.')+']'+r(c));
  return `s${st.s+1}f${st.f} col ${col.clientHeight}/${col.scrollHeight} mgBadge ${b&&b.getClientRects().length?'shown':'HIDDEN'} kids ${kids.join(' ')} fs ${document.fullscreenElement?1:0} k ${getComputedStyle(document.getElementById('stage')).transform}`});
 if(mode==='press'){await page.keyboard.press('F5');await L.wait(page,500);
   await page.evaluate(()=>Deck.go(6,4));await L.wait(page,3000);await page.keyboard.press('PageDown');
   for(let f=5;f<=8;f++){const st=await page.evaluate(()=>Deck.state());if(st.f!==f)console.log('at',st.s+1,st.f);
     for(const t of [100,500,1100,2500,5000]){await L.wait(page,t-(t===100?0:[100,500,1100,2500,5000][[100,500,1100,2500,5000].indexOf(t)-1]));console.log(`  +${t}ms`,await probe())}
     await page.keyboard.press('PageDown')}}
 else{for(let f=5;f<=8;f++){await page.evaluate(f=>Deck.go(6,f),f);for(const t of [100,900,3000]){await L.wait(page,t===100?100:t===900?800:2100);console.log(`  +${t}ms`,await probe())}}}
 console.log('errors',errors.length);await browser.close()})();
