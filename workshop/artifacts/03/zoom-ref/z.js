const {chromium}=require('playwright');
const deck='file:///home/user/texaschemistry/unit6/slides-6-6.html';
const out='/tmp/claude-0/s/083988617994/scratchpad/fidz/';
(async()=>{const b=await chromium.launch();
 for(const theme of ['light']){
 const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
 await p.goto(deck);await p.waitForTimeout(800);
 const go=async(s,f)=>{await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(900)};
 // s18 f7: card unit
 await go(17,7);
 const units=await p.evaluate(()=>Deck.zoomUnits().map(u=>({kind:u.kind,id:(u.el&&u.el.id)||u.id||'',label:u.label||''})));
 console.log('s18f7 units',JSON.stringify(units));
 await p.keyboard.press('.');await p.waitForTimeout(900);
 await p.screenshot({path:out+'s18f7-zoom1.png'});
 const ov=await p.evaluate(()=>{const z=document.querySelector('.zflow')||document.querySelector('.zoomed')||document.body;
   const els=[...z.querySelectorAll('span,li,p,div')].filter(e=>e.children.length===0&&e.textContent.trim());
   const r=els.map(e=>({t:e.textContent.trim(),b:e.getBoundingClientRect(),sw:e.scrollWidth,cw:e.clientWidth}));
   const hits=[];for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i].b,c=r[j].b;const x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>1&&y>1&&a.width>0&&c.width>0)hits.push([r[i].t,r[j].t,Math.round(x),Math.round(y)])}
   return {zoomMode:(window.Deck&&Deck.state&&Deck.state().zoomMode)||'', n:r.length,hits:hits.slice(0,10),over:r.filter(x=>x.sw>x.cw+1).map(x=>x.t)}});
 console.log(JSON.stringify(ov));
 await p.keyboard.press('Escape');await p.waitForTimeout(300);
 // s3f0 and s6f3: hofmann part units
 for(const [s,f] of [[2,0],[5,3]]){await go(s,f);
  const u=await p.evaluate(()=>Deck.zoomUnits().map(u=>u.kind+':'+(u.label||'')));console.log(`s${s+1}f${f}`,JSON.stringify(u));
  await p.keyboard.press('.');await p.waitForTimeout(700);await p.keyboard.press('.');await p.waitForTimeout(900);
  await p.screenshot({path:out+`s${s+1}f${f}-zoom2.png`});await p.keyboard.press('Escape');await p.waitForTimeout(300)}
 }
 await b.close()})();
