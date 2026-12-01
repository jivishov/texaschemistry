// shot.js deck outdir s:f[,s:f...] [theme]: full-frame 1920x1080 JPEG of slide s (1-based) frame f, reduced motion
const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const [deck,out,list,theme]=process.argv.slice(2);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto('file://'+deck+(theme?'?theme='+theme:''));await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(800);
  require('fs').mkdirSync(out,{recursive:true});
  for(const sf of list.split(',')){const [s,f]=sf.split(':').map(Number);await page.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await page.waitForTimeout(400);
    const p=out+'/s'+String(s).padStart(2,'0')+'-f'+f+(theme?'-'+theme:'')+'.jpg';await page.screenshot({path:p,type:'jpeg',quality:85});console.log(p)}
  console.log('page errors: '+errs.length);await b.close()})();
