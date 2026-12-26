// canvprobe: for every zoom part (non-element unit) of the drawings on slides 15, 16, 19 (or those given), read the host's canvas pixels
// along each edge of the part's clip (rect plus the runtime's pad), one canvas pixel inside the edge, and list the runs of drawn pixels
// (alpha > 24) in host px. A run is an object (or a line) the clip edge passes through. The rounded corners (16 px / zoom) are skipped.
// DECK=<deck> OUT=<dir> node canvprobe.js [slides]
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const want=(process.argv[2]||'15,16,19').split(',').map(Number);
  const {browser,page}=await L.open({reduced:true,theme:process.env.THEME||undefined});let n=0,hit=0;
  const ns=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  for(const s1 of want){const s=s1-1;for(let f=0;f<ns[s];f++){
    await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await page.waitForTimeout(700);const r=await page.evaluate(([s,f])=>{const S=Deck.slides[s],SW=S.el.offsetWidth,SH=S.el.offsetHeight,out=[];
      S.sims.forEach(x=>{const h=x.host;if(!x.units)return;const cv=h.querySelector('canvas');if(!cv)return;
        const k=cv.width/h.offsetWidth,ctx=cv.getContext('2d'),D=ctx.getImageData(0,0,cv.width,cv.height).data,W=cv.width,H=cv.height;
        const cnt={};for(let i=0;i<D.length;i+=4*97){const key=D[i]+','+D[i+1]+','+D[i+2]+','+D[i+3];cnt[key]=(cnt[key]||0)+1};const bg=Object.entries(cnt).sort((p,q)=>q[1]-p[1])[0][0].split(',').map(Number);const a=(px,py)=>{px=Math.floor(px);py=Math.floor(py);if(px<0||py<0||px>=W||py>=H)return 0;const j=(py*W+px)*4;return Math.abs(D[j]-bg[0])+Math.abs(D[j+1]-bg[1])+Math.abs(D[j+2]-bg[2])+Math.abs(D[j+3]-bg[3])};
        const m=x.meta(),U=x.units()||[];
        U.forEach((u,ui)=>{if(u.el)return;const z=Math.max(1,Math.min(4,(SW-48-2*(u.pad||0))/u.w,(SH-48-2*(u.pad||0))/u.h)),p=u.pad!=null?u.pad/z:12;
          const c={x0:Math.max(0,u.x-p),y0:Math.max(0,u.y-p),x1:Math.min(h.offsetWidth,u.x+u.w+p),y1:Math.min(h.offsetHeight,u.y+u.h+p)},rc=16/z+1;
          const runs=[];const scan=(side,fixed,from,to,vert)=>{let st=null,last=null;
            for(let v=from;v<=to;v+=1/k){const px=vert?fixed:v,py=vert?v:fixed,on=a(px*k,py*k)>30;
              if(on&&st==null)st=v;if(on)last=v;if(!on&&st!=null){runs.push(side+' '+st.toFixed(1)+'..'+last.toFixed(1));st=null}}
            if(st!=null)runs.push(side+' '+st.toFixed(1)+'..'+last.toFixed(1))};
          if(c.x0>0.5)scan('left',c.x0+0.05/k,c.y0+rc,c.y1-rc,true);
          if(c.x1<h.offsetWidth-0.5)scan('right',c.x1-0.05/k,c.y0+rc,c.y1-rc,true);
          if(c.y0>0.5)scan('top',c.y0+0.05/k,c.x0+rc,c.x1-rc,false);
          if(c.y1<h.offsetHeight-0.5)scan('bottom',c.y1-0.05/k,c.x0+rc,c.x1-rc,false);
          out.push({bg:bg.join('/'),stage:m.stage,u:ui,label:u.label,clip:[c.x0,c.y0,c.x1,c.y1].map(v=>v.toFixed(1)).join(','),runs})})});
      return out},[s,f]);
    r.forEach(q=>{n++;if(q.runs.length)hit++;console.log((q.runs.length?'INK ':'ok  ')+s1+'.'+f+' u'+q.u+' '+q.stage+' ['+q.label+'] clip '+q.clip+' bg '+q.bg+(q.runs.length?' : '+q.runs.join('; '):''))})}}
  console.log('parts '+n+', with drawn pixels on an edge '+hit);await browser.close()})();
