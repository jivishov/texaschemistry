// plancrop: on every frame of slide 19 (or the slides given), every zoom part's clip against EVERY object named in any part's crop
// facts on that stage (all columns): each must be whole inside or wholly outside. DECK=<deck> node plancrop.js [slides]
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const want=(process.argv[2]||'15,16,19').split(',').map(Number);
  const {browser,page}=await L.open({reduced:true});let n=0,bad=0;
  const ns=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  for(const s1 of want){const s=s1-1;for(let f=0;f<ns[s];f++){
    const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s],SW=S.el.offsetWidth,SH=S.el.offsetHeight,out=[];
      S.sims.forEach(x=>{const h=x.host;if(!x.units)return;const m=x.meta(),U=x.units()||[],C=(m.facts||{}).crop||{};
        const objs={};Object.values(C).forEach(p=>{Object.entries(p.hold).forEach(([k,v])=>objs[k]=v);Object.entries(p.out).forEach(([k,v])=>objs[k]=v)});
        U.forEach(u=>{if(u.el||!C[u.label])return;const z=Math.max(1,Math.min(4,(SW-48-2*(u.pad||0))/u.w,(SH-48-2*(u.pad||0))/u.h)),p=u.pad!=null?u.pad/z:12;
          const c={x0:Math.max(0,u.x-p),y0:Math.max(0,u.y-p),x1:Math.min(h.offsetWidth,u.x+u.w+p),y1:Math.min(h.offsetHeight,u.y+u.h+p)};
          const cut=[];Object.entries(objs).forEach(([k,o])=>{const inside=o.x0>=c.x0&&o.y0>=c.y0&&o.x1<=c.x1&&o.y1<=c.y1,
            outside=o.x1<=c.x0||o.x0>=c.x1||o.y1<=c.y0||o.y0>=c.y1;
            if(!inside&&!outside)cut.push(k+' ['+[o.x0,o.y0,o.x1,o.y1].map(v=>v.toFixed(1))+']')});
          out.push({stage:m.stage,label:u.label,clip:[c.x0,c.y0,c.x1,c.y1].map(v=>v.toFixed(1)).join(','),cut})})});
      return out},[s,f]);
    r.forEach(q=>{n++;if(q.cut.length)bad++;console.log((q.cut.length?'CUT ':'ok  ')+s1+'.'+f+' '+q.stage+' ['+q.label+'] clip '+q.clip+(q.cut.length?' : '+q.cut.join('; '):''))})}}
  console.log('parts '+n+', with an object cut '+bad);await browser.close()})();
