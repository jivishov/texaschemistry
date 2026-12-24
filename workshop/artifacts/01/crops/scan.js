// Lesson 3.1 crop scan (6.6 round 03's crop rule, brief 01 V3: "No canvas zoom slices a label"). For every frame of the deck and every
// canvas sub-unit the zoom cycle offers there, the runtime's own clip (02-runtime.html zoomTo: z = max(1, min(4, (SW - 48 - 2 pad) / w,
// (SH - 48 - 2 pad) / h)); the clip pad b.pad / z, else 12 host px) is applied to the host's recorded labels (layout instrument,
// host.__boxes, host px): a label is sliced when it is neither wholly inside the clip nor wholly outside it, 2 screen px clear. Then each
// unit is zoomed for real once (the runtime's zoomTo through D.dot) and its clip-path read back, to check the computed clip equals the
// runtime's. Usage: DECK=<deck> node scan.js <out.json> [theme] [width height dsf]
const {chromium}=require('playwright'),fs=require('fs');const {instrument}=require(process.env.KIT+'/audits/layout');
(async()=>{const [out,theme='light',W='1600',Hh='900',dsf='1']=process.argv.slice(2);const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:+W,height:+Hh},deviceScaleFactor:+dsf,reducedMotion:'reduce'});const p=await ctx.newPage();await p.addInitScript(instrument);
  /* the ink box of every fillText of the latest paint, per canvas (the log resets at a full-canvas clearRect), in canvas px */
  await p.addInitScript(()=>{const P=CanvasRenderingContext2D.prototype,ft=P.fillText,cr=P.clearRect;
    P.clearRect=function(x,y,w,h){const c=this.canvas,m=this.getTransform();if(x<=0&&y<=0&&(w*m.a>=c.width-1||w>=c.width-1)&&(h*m.d>=c.height-1||h>=c.height-1))c.__ink=[];return cr.apply(this,arguments)};
    P.fillText=function(t,x,y){const c=this.canvas;if(!c.__ink)c.__ink=[];if(this.globalAlpha>.01&&String(t).trim()){const q=this.measureText(t),m=this.getTransform();let a=1e9,b=1e9,cc=-1e9,d=-1e9;
      for(const [px,py] of [[x-q.actualBoundingBoxLeft,y-q.actualBoundingBoxAscent],[x+q.actualBoundingBoxRight,y-q.actualBoundingBoxAscent],[x-q.actualBoundingBoxLeft,y+q.actualBoundingBoxDescent],[x+q.actualBoundingBoxRight,y+q.actualBoundingBoxDescent]]){const r=m.transformPoint(new DOMPoint(px,py));a=Math.min(a,r.x);b=Math.min(b,r.y);cc=Math.max(cc,r.x);d=Math.max(d,r.y)}
      c.__ink.push({text:String(t),x0:a,y0:b,x1:cc,y1:d})}return ft.apply(this,arguments)}});
  await p.goto('file://'+process.env.DECK+'?theme='+theme);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(600);
  const R=await p.evaluate(async()=>{const res=[];const wait=ms=>new Promise(r=>setTimeout(r,ms));
    for(let s=0;s<Deck.slides.length;s++){const S=Deck.slides[s];for(let f=0;f<S.frames.length;f++){Deck.go(s,f);await wait(30);
      const sr=S.el.getBoundingClientRect(),k=sr.width/1600,SW=sr.width/k,SH=sr.height/k,m=24;
      const U=Deck.zoomUnits();U.forEach((u,i)=>{if(u.kind!=='part'||!u.rect)return;const h=document.getElementById(u.id);const cv=h&&h.querySelector('canvas');if(!cv||!cv.__ink)return;const cs=cv.width/cv.clientWidth,ox=cv.offsetLeft,oy=cv.offsetTop;const LB=cv.__ink.map(l=>({text:l.text,x0:l.x0/cs+ox,y0:l.y0/cs+oy,x1:l.x1/cs+ox,y1:l.y1/cs+oy}));const B=u.rect,pz=B.pad||0;
        const z=Math.max(1,Math.min(4,(SW-2*m-2*pz)/B.w,(SH-2*m-2*pz)/B.h)),pad=B.pad!=null?B.pad/z:12,c=2/z;
        const rr=h.getBoundingClientRect(),w=rr.width/k,hh=rr.height/k;
        const C={x0:Math.max(0,B.x-pad),y0:Math.max(0,B.y-pad),x1:Math.min(w,B.x+B.w+pad),y1:Math.min(hh,B.y+B.h+pad)};
        const sliced=[];let inside=0;
        LB.forEach(l=>{const inn=l.x0>=C.x0+c-0.01&&l.x1<=C.x1-c+0.01&&l.y0>=C.y0+c-0.01&&l.y1<=C.y1-c+0.01;
          const outx=l.x1<=C.x0-c+0.01||l.x0>=C.x1+c-0.01||l.y1<=C.y0-c+0.01||l.y0>=C.y1+c-0.01;if(inn)inside++;else if(!outx)sliced.push(l.text)});
        res.push({s:s+1,f,i,id:u.id,label:u.label,z:+z.toFixed(3),clip:[C.x0,C.y0,C.x1,C.y1].map(v=>+v.toFixed(1)),inside,sliced})})}}
    return res});
  /* the runtime's own clip, read back for one zoom of each slide's first part (a sample: the formula is the runtime's) */
  const samples=[];for(const r of R.filter((r,i,a)=>a.findIndex(q=>q.s===r.s)===i)){await p.evaluate(([s,f])=>Deck.go(s-1,f),[r.s,r.f]);await p.waitForTimeout(100);for(let n=0;n<=r.i;n++){await p.evaluate(()=>Deck.dot());await p.waitForTimeout(450)}
    const cp=await p.evaluate(()=>{const el=document.querySelector('.zoomed');const v=el?el.style.clipPath:'';return v});await p.keyboard.press('Escape');await p.waitForTimeout(100);
    const v=((/inset\(([^r)]*)/.exec(cp)||[])[1]||'').trim().split(/\s+/).map(parseFloat),m=v.length?[v[0],v[1],v.length>2?v[2]:v[0],v.length>3?v[3]:v[1]]:null;samples.push({at:r.s+'.'+r.f+' '+r.label,runtime:cp,top:m&&m[0],left:m&&m[3],ours:[r.clip[1],r.clip[0]],same:!!m&&Math.abs(m[0]-r.clip[1])<0.2&&Math.abs(m[3]-r.clip[0])<0.2})}
  const bad=R.filter(r=>r.sliced.length);
  fs.writeFileSync(out,JSON.stringify({theme,view:W+'x'+Hh+'@'+dsf,units:R.length,sliced:bad,samples,all:R},null,1));
  console.log(`crop scan ${theme} ${W}x${Hh}@${dsf}: ${R.length} canvas sub-unit zooms over ${new Set(R.map(r=>r.s+'.'+r.f)).size} frames; ${bad.length} slice a label`+(bad.length?': '+bad.slice(0,20).map(r=>r.s+'.'+r.f+' '+r.label+' ['+r.sliced.join(', ')+']').join('; '):'')+`; runtime clip read back on ${samples.length} samples, ${samples.filter(x=>x.same).length} equal`);
  if(samples.some(x=>!x.same))console.log('  differs: '+JSON.stringify(samples.filter(x=>!x.same)).slice(0,800));
  await b.close();process.exitCode=bad.length?1:0})();
