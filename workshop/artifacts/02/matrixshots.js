// node matrixshots.js <deck> <outdir> <theme> <w> <h> <dsf> <s.f> ... : zooms every unit of each frame ('.' key, as the zoom audit does)
// at one matrix cell and saves a screenshot per zoomed state (for the eye check; not an audit)
const {chromium}=require('playwright');
(async()=>{const [deck,out,theme,w,h,dsf,...fr]=process.argv.slice(2);require('fs').mkdirSync(out,{recursive:true});
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+dsf,reducedMotion:'reduce'});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+deck);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  if(theme==='dark')await p.evaluate(()=>Deck.theme('dark'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  let n=0;
  for(const x of fr){const [s,f]=x.split('.').map(Number);await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(350);
    const units=await p.evaluate(()=>Deck.zoomUnits().map(u=>u.kind));
    for(let i=0;i<units.length;i++){await p.keyboard.press('.');await p.waitForTimeout(450);
      await p.screenshot({path:`${out}/${String(n++).padStart(3,'0')}-s${s}f${f}-u${i+1}-${units[i]}.png`})}
    await p.keyboard.press('.');await p.waitForTimeout(300)}
  console.log(n,'shots',errs.length?'errors: '+errs.join('; '):'');await b.close()})();
