// ccheck: on every frame of slides 15, 16 and 19 of a deck, each zoom part named in facts.crop: its clip (rect plus the pad the runtime
// gives it) holds every 'hold' object whole and no 'out' object in part. DECK=<deck> OUT=<dir> node ccheck.js
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const {browser,page}=await L.open({reduced:true});let n=0,bad=0;const lines=[];
  const ns=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  for(const s1 of [15,16,19]){const s=s1-1;for(let f=0;f<ns[s];f++){
    const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s],SW=S.el.offsetWidth,SH=S.el.offsetHeight,out=[];
      S.sims.forEach(x=>{const h=x.host;if(!x.units)return;const m=x.meta(),U=x.units()||[],C=(m.facts||{}).crop||{};
        U.forEach(u=>{if(u.el||!C[u.label])return;const z=Math.max(1,Math.min(4,(SW-48-2*(u.pad||0))/u.w,(SH-48-2*(u.pad||0))/u.h)),p=u.pad!=null?u.pad/z:12;
          const c={x0:Math.max(0,u.x-p),y0:Math.max(0,u.y-p),x1:Math.min(h.offsetWidth,u.x+u.w+p),y1:Math.min(h.offsetHeight,u.y+u.h+p)};
          out.push({stage:m.stage,label:u.label,clip:c,rect:[u.x,u.y,u.x+u.w,u.y+u.h],p,hold:C[u.label].hold,out:C[u.label].out})})});return out},[s,f]);
    for(const u of r){const c=u.clip,msg=[];
      for(const [k,o] of Object.entries(u.hold)){n++;const d=Math.max(c.x0-o.x0,c.y0-o.y0,o.x1-c.x1,o.y1-c.y1);if(d>0.05){bad++;msg.push(`HOLD ${k} cut by ${d.toFixed(1)} px`)}}
      for(const [k,o] of Object.entries(u.out)){n++;const d=Math.min(o.x1-c.x0,c.x1-o.x0,o.y1-c.y0,c.y1-o.y0);if(d>0.05){bad++;msg.push(`OUT ${k} in by ${d.toFixed(1)} px`)}}
      lines.push(`${s1}.${f} ${u.stage} [${u.label}] clip ${[c.x0,c.y0,c.x1,c.y1].map(v=>v.toFixed(1)).join(',')} p ${u.p.toFixed(1)}: ${msg.length?msg.join('; '):'ok'}`)}}}
  lines.forEach(l=>console.log(l));console.log(`ccheck: ${n} assertions, ${bad} failing`);await browser.close()})();
