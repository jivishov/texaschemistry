// shot.js deck outdir s:f[,s:f...] [theme]: full-frame 1920x1080 JPEG of slide s (1-based) frame f (0-based), reduced motion
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node-tools/node_modules/playwright')}
const {chromium}=pw;
(async()=>{const [deck,out,list,theme]=process.argv.slice(2);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await page.goto('file://'+deck+(theme?'?theme='+theme:''));await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(800);
  const th=await page.evaluate(()=>document.documentElement.getAttribute('data-theme'));console.log('data-theme '+th);
  require('fs').mkdirSync(out,{recursive:true});
  for(const sf of list.split(',')){const [s,f]=sf.split(':').map(Number);await page.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await page.waitForTimeout(600);
    const info=await page.evaluate(()=>({s:Deck.cur!==undefined?Deck.cur:null,cue:(document.getElementById('cue')||{}).textContent||'',count:(document.getElementById('count')||{}).textContent||''}));
    const p=out+'/s'+String(s).padStart(2,'0')+'f'+f+(theme?'-'+theme:'')+'.jpg';await page.screenshot({path:p,type:'jpeg',quality:85});console.log(p+'  counter "'+info.count.trim()+'"  cue "'+info.cue.trim()+'"')}
  console.log('page errors: '+errs.length+(errs.length?' '+errs.join(' | '):''));await b.close()})();
