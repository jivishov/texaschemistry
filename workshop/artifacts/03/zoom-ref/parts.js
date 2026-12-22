const {chromium}=require('playwright');const crypto=require('crypto');const fs=require('fs');
const deck='file:///home/user/texaschemistry/unit6/slides-6-6.html',D='/tmp/claude-0/s/083988617994/scratchpad/fidz/parts/';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'});
 const p=await ctx.newPage();await p.goto(deck);await p.waitForTimeout(1200);
 const ns=await p.evaluate(()=>document.querySelectorAll('section.slide').length);const seen=new Set(),list=[];
 for(let s=0;s<ns;s++){await p.evaluate(s=>Deck.go(s,0),s);await p.waitForTimeout(300);
  const nf=await p.evaluate(()=>{let n=1;try{n=Deck.slides[Deck.state().s].frames.length}catch(e){}return n});
  for(let f=0;f<40;f++){await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(650);const st=await p.evaluate(()=>Deck.state());if(st.s!==s||st.f!==f)break;
   const units=await p.evaluate(()=>Deck.zoomUnits());
   for(let i=0;i<units.length;i++){await p.keyboard.press('.');await p.waitForTimeout(450);const u=units[i];if(u.kind!=='part'&&u.kind!=='animation')continue;
     const buf=await p.screenshot({type:'jpeg',quality:70});const h=crypto.createHash('md5').update(buf).digest('hex');if(seen.has(h))continue;seen.add(h);
     const name=`s${String(s+1).padStart(2,'0')}f${f}-u${i+1}.jpg`;fs.writeFileSync(D+name,buf);list.push({name,cap:`s${s+1}f${f} ${u.kind}: ${u.label}`})}
   await p.keyboard.press('Escape');await p.waitForTimeout(150)}}
 fs.writeFileSync(D+'list.json',JSON.stringify(list));console.log('unique part/animation zooms',list.length);
 // sheets of 48 (6 x 8) thumbnails 320x180
 const per=48;for(let k=0;k*per<list.length;k++){const L=list.slice(k*per,(k+1)*per);
   const html='<html><body style="margin:0;background:#ccc;font:13px sans-serif"><div style="display:grid;grid-template-columns:repeat(6,322px);gap:4px;padding:4px">'+L.map(x=>`<div><img src="file://${D}${x.name}" style="width:320px;height:180px;display:block;border:1px solid #888"><div style="height:16px;overflow:hidden;white-space:nowrap">${x.cap}</div></div>`).join('')+'</div></body></html>';
   fs.writeFileSync(D+`sheet${k+1}.html`,html);const q=await ctx.newPage();await q.setViewportSize({width:1960,height:1700});await q.goto('file://'+D+`sheet${k+1}.html`);await q.waitForTimeout(800);await q.screenshot({path:D+`sheet${k+1}.jpg`,type:'jpeg',quality:80,fullPage:true});await q.close()}
 await b.close()})();
