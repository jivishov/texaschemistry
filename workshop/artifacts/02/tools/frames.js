// Full frames at 1600 x 900 (reduced motion: every stage at its key, badges drawn). Usage:
//   DECK=<deck> OUT=<dir> node frames.js <theme> s2f7 s3f4 ... [s7f8:click:B] (click an option label on that frame)
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');
(async()=>{const theme=process.argv[2],specs=process.argv.slice(3);
 const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:1600,height:900}});
 const th=await page.evaluate(()=>document.documentElement.dataset.theme||'light');if(th!==theme)throw new Error('theme '+th);
 for(const sp of specs){const m=sp.match(/^s(\d+)f(\d+)(?::click:([A-D](?:,[A-D])*))?$/);const s=+m[1]-1,f=+m[2];
  await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await page.waitForTimeout(900);
  let tag='';
  if(m[3]){for(const letter of m[3].split(',')){const ok=await page.evaluate(l=>{const S=document.querySelector('.slide.current');const o=[...S.querySelectorAll('.check .opt')].find(e=>{const r=e.getBoundingClientRect();return r.width>0&&e.querySelector('b')&&e.querySelector('b').textContent.trim()===l});if(!o)return false;o.click();return true},letter);
    if(!ok)throw new Error('no option '+letter+' on '+sp);await page.waitForTimeout(500)}tag='-pick'+m[3].replace(/,/g,'')}
  const st=await page.evaluate(()=>Deck.state());
  const file=`${process.env.OUT}/${theme}-s${s+1}f${f}${tag}.png`;await page.screenshot({path:file});
  console.log(sp,'->',file,'state',st.s+1,st.f,JSON.stringify(st.sims||{}).slice(0,160))}
 console.log('console errors',errors.length,errors.slice(0,3));await browser.close()})();
