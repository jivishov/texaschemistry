const {chromium}=require('playwright');
const deck='file:///home/user/texaschemistry/'+(process.argv[2]||'unit6/slides-6-6.html');
(async()=>{const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{window.__TX=new Map();const P=CanvasRenderingContext2D.prototype,ft=P.fillText,cr=P.clearRect;
   P.clearRect=function(x,y,w,h){if(w>=this.canvas.width*.9&&h>=this.canvas.height*.9)window.__TX.set(this.canvas,[]);return cr.apply(this,arguments)};
   P.fillText=function(t,x,y){try{if(this.globalAlpha>.05&&String(t).trim()){const m=this.measureText(String(t)),T=this.getTransform();
     const x0=x-m.actualBoundingBoxLeft,x1=x+m.actualBoundingBoxRight,y0=y-m.actualBoundingBoxAscent,y1=y+m.actualBoundingBoxDescent;
     const pts=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([a,c])=>T.transformPoint(new DOMPoint(a,c)));
     const L=window.__TX.get(this.canvas)||[];L.push({t:String(t),x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y))});window.__TX.set(this.canvas,L)}}catch(e){}
     return ft.apply(this,arguments)}});
 const p=await ctx.newPage();await p.goto(deck);await p.waitForTimeout(1200);
 const ns=await p.evaluate(()=>Deck.slides?Deck.slides.length:document.querySelectorAll('section.slide').length);
 const cuts=[],ovs=[];let nstates=0;
 for(let s=0;s<ns;s++){const nf=await p.evaluate(s=>{Deck.go(s,0);return (Deck.slides&&Deck.slides[s]&&Deck.slides[s].frames)?Deck.slides[s].frames.length:Deck.frames?Deck.frames(s):1},s);
  for(let f=0;f<nf;f++){await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(700);
   const units=await p.evaluate(()=>Deck.zoomUnits());
   // canvas part cuts
   const c=await p.evaluate((units)=>{const out=[];for(const u of units){if(!u.rect)continue;const host=document.getElementById(u.id)||document.querySelector('[data-sim="'+u.id+'"]');if(!host)continue;
       const cv=host.querySelector('canvas');if(!cv)continue;const k=cv.width/cv.clientWidth;const L=window.__TX.get(cv)||[];
       const R={x0:u.rect.x,y0:u.rect.y,x1:u.rect.x+u.rect.w,y1:u.rect.y+u.rect.h};
       for(const q of L){const a={x0:q.x0/k,x1:q.x1/k,y0:q.y0/k,y1:q.y1/k};const ix=Math.min(a.x1,R.x1)-Math.max(a.x0,R.x0),iy=Math.min(a.y1,R.y1)-Math.max(a.y0,R.y0);
         if(ix<=0||iy<=0)continue;const out_=Math.max(R.x0-a.x0,a.x1-R.x1,R.y0-a.y0,a.y1-R.y1);if(out_>3)out.push({unit:u.label,t:q.t,by:Math.round(out_),inside:Math.round(100*ix*iy/((a.x1-a.x0)*(a.y1-a.y0)))})}}return out},units);
   c.forEach(x=>cuts.push(`s${s+1}f${f} [${x.unit}] "${x.t}" out by ${x.by}px, ${x.inside}% inside`));
   // reflow overlaps: press through units
   for(let i=0;i<units.length;i++){await p.keyboard.press('.');await p.waitForTimeout(480);nstates++;
     const o=await p.evaluate(()=>{const z=document.querySelector('.zflow');if(!z)return null;const els=[...z.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
       const r=els.map(e=>{const R=e.getBoundingClientRect();return {t:e.textContent.trim().slice(0,40),b:R}}).filter(x=>x.b.width>0);const hits=[];
       for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i].b,c=r[j].b;if(els[i].contains(els[j])||els[j].contains(els[i]))continue;const x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>2&&y>2)hits.push(`"${r[i].t}" x "${r[j].t}" ${Math.round(x)}x${Math.round(y)}`)}
       const vw=innerWidth,off=r.filter(x=>x.b.right>vw+1||x.b.left<-1).map(x=>x.t);return {hits,off}});
     if(o&&(o.hits.length||o.off.length))ovs.push(`s${s+1}f${f} unit ${i+1} [${units[i].kind}:${units[i].label}] ${o.hits.join('; ')} ${o.off.length?'offscreen: '+o.off.join(' | '):''}`)}
   await p.keyboard.press('Escape');await p.waitForTimeout(150);
  }}
 const uniq=a=>[...new Set(a)];
 console.log('states',nstates);console.log('CANVAS CUTS',cuts.length);uniq(cuts).forEach(x=>console.log(' ',x));console.log('REFLOW OVERLAPS',ovs.length);ovs.forEach(x=>console.log(' ',x));
 await b.close()})();
