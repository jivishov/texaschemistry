// Every ions stage of a bench (or deck): each chip (an rrect holding a label) against every disc (gap = nearest distance minus r,
// inside = -r), against every label and box outside it, and against the atoms' level rings from meta().facts (radius + 1, the 2 px stroke).
// DECK=<deck> node ionsgaps.js
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib'),{instrument}=require('/home/user/texaschemistry/tools/slides-kit/audits/layout');
(async()=>{const {browser,page}=await L.open({reduced:true,init:instrument,viewport:{width:1920,height:1080}});
  const res=await page.evaluate(async()=>{const out=[];const wait=ms=>new Promise(r=>setTimeout(r,ms));
    for(let i=0;i<Deck.slides.length;i++){const S=Deck.slides[i],h=S.el.querySelector('.sim[data-sim="ions"]');if(!h)continue;
      for(let f=0;f<S.frames.length;f++){Deck.go(i,f);await wait(60);const B=h.__boxes,m=Deck.sims[h.id].meta();
        out.push({slide:i+1,frame:f,stage:Deck.sims[h.id].get(),labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
          shapes:B.shapes.map(s=>({k:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null})),atoms:(m.facts&&m.facts.atoms||[]).map(a=>({sym:a.sym,cx:a.cx,cy:a.cy,rings:a.rings}))})}}
    return out});
  const seen=new Set();
  for(const v of res){const key=v.stage+JSON.stringify(v.shapes.map(s=>[s.x0,s.y0]));if(seen.has(key))continue;seen.add(key);
    const inB=(b,c,t)=>b.x0>=c.x0-t&&b.x1<=c.x1+t&&b.y0>=c.y0-t&&b.y1<=c.y1+t,bg=(a,b)=>Math.max(a.x0-b.x1,b.x0-a.x1,a.y0-b.y1,b.y0-a.y1);
    const chips=v.shapes.filter(s=>s.k==='rrect'&&v.labels.some(l=>inB(l,s,1))&&s.x1-s.x0<=420&&s.y1-s.y0<=170);
    console.log(`slide ${v.slide} frame ${v.frame} stage ${v.stage}: ${chips.length} chips, ${v.shapes.filter(s=>s.disc).length} discs`);
    for(const c of chips){const txt=v.labels.filter(l=>inB(l,c,1)).map(l=>l.t).join(' / '),rows=[];
      v.shapes.forEach(s=>{if(s===c)return;if(s.disc){const d=s.disc,nx=Math.max(c.x0,Math.min(d.cx,c.x1)),ny=Math.max(c.y0,Math.min(d.cy,c.y1)),ins=d.cx>=c.x0&&d.cx<=c.x1&&d.cy>=c.y0&&d.cy<=c.y1;
        rows.push([ins?-d.r:Math.hypot(nx-d.cx,ny-d.cy)-d.r,`${s.k} disc (${d.cx.toFixed(1)}, ${d.cy.toFixed(1)}) r ${d.r}`])}
        else if(!inB(s,c,1.5)&&!inB(c,s,0))rows.push([bg(c,s),`${s.k} [${[s.x0,s.y0,s.x1,s.y1].map(Math.round)}]`])});
      v.labels.filter(l=>!inB(l,c,1)).forEach(l=>rows.push([bg(c,l),`label "${l.t}"`]));
      v.atoms.forEach(a=>a.rings.forEach(r=>{const nx=Math.max(c.x0,Math.min(a.cx,c.x1)),ny=Math.max(c.y0,Math.min(a.cy,c.y1)),near=Math.hypot(nx-a.cx,ny-a.cy),
        far=Math.max(...[[c.x0,c.y0],[c.x1,c.y0],[c.x0,c.y1],[c.x1,c.y1]].map(([x,y])=>Math.hypot(x-a.cx,y-a.cy)));
        rows.push([far<r-1?r-1-far:near>r+1?near-r-1:-(Math.min(r+1-near,far-r+1)),`${a.sym} ring ${r} (arc, not recorded)`])}));
      rows.sort((a,b)=>a[0]-b[0]);
      console.log(`  chip "${txt}" [${[c.x0,c.y0,c.x1,c.y1].map(x=>+x.toFixed(2))}]: `+rows.slice(0,+(process.env.N||5)).map(r=>r[0].toFixed(2)+' '+r[1]).join('; '))}}
  await browser.close()})();
