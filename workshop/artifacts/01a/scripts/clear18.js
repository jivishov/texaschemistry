// Slide 18's soap stages: the smallest clearances of the Na+ (edge to edge) and the charges' gaps, from meta().cur.geo.
// usage: DECK=<html> OUT=<dir> node clear18.js
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const {browser,page}=await L.open({reduced:true,viewport:{width:1920,height:1080}});await L.wait(page,300);
  for(const f of [2,4,5]){const g=await page.evaluate(f=>{Deck.go(17,f);return Deck.sims['s18-sim'].meta().cur.geo.hard},f);
    const dpt=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
    const dseg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
    const m={head:1e9,tail:1e9,ca:1e9,patch:1e9,unit:1e9,na:1e9,chip:1e9};
    g.na.forEach((n,i)=>{g.heads.forEach(h=>m.head=Math.min(m.head,Math.hypot(n.x-h.x,n.y-h.y)-h.r-n.r));
      g.tails.forEach(t=>t.pts.slice(1).forEach((q,k)=>m.tail=Math.min(m.tail,dseg(n.x,n.y,t.pts[k],q)-t.w/2-n.r)));
      g.ca.forEach(c=>m.ca=Math.min(m.ca,dseg(n.x,n.y,[c.x,c.from],[c.x,c.y])-c.r-n.r));g.clumps.forEach(k=>m.patch=Math.min(m.patch,dpt(k,n.x,n.y)-1.5-n.r));
      g.units.forEach(u=>m.unit=Math.min(m.unit,dpt(u,n.x,n.y)-n.r));g.chips.forEach(c=>m.chip=Math.min(m.chip,dpt(c,n.x,n.y)-n.r));
      g.na.forEach((o,j)=>{if(j!==i)m.na=Math.min(m.na,Math.hypot(n.x-o.x,n.y-o.y)-2*n.r)})});
    const q=g.charges.map(c=>{const h=g.heads[c.head];return +(dpt(c,h.x,h.y)-h.r).toFixed(2)});
    const above=g.na.filter(n=>g.heads.some(h=>n.y<h.y)).length;
    console.log(`s18f${f} ${Object.entries(m).map(([k,v])=>k+' '+(v>1e8?'-':v.toFixed(1))).join(', ')}; charge gaps ${[...new Set(q)].join('/')}; Na above a head's centre line: ${above}; water ${JSON.stringify(g.water)}`)}
  await browser.close();process.exit(0)})();
