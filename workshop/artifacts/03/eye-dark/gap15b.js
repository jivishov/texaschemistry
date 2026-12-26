// Slide 15 frame 5 (ions na2): the "level 2: close in" chip's clearance to every other mark the layout instrumentation records
// (discs by distance minus radius, half the stroke included; boxes by box distance). DECK=<deck> OUT=<folder> [VW=1366] node gap15b.js
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib'),{instrument}=require('/home/user/texaschemistry/tools/slides-kit/audits/layout');
(async()=>{const vw=+(process.env.VW||1920),vp=vw===1366?{width:1366,height:768}:{width:1920,height:1080};
  const {browser,page}=await L.open({reduced:true,init:instrument,viewport:vp});
  const v=await page.evaluate(()=>{const i=Deck.slides.findIndex(S=>S.id==='s15');Deck.go(i,5);const h=document.getElementById('s15-sim'),B=h.__boxes;
    return {labels:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),shapes:B.shapes.map(s=>({k:s.kind,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1,disc:s.disc||null}))}});
  const lab=v.labels.filter(l=>/^level 2:$|^close in$/.test(l.t));
  const rr=v.shapes.filter(s=>s.k==='rrect'&&lab.every(l=>l.x0>=s.x0-2&&l.x1<=s.x1+2&&l.y0>=s.y0-2&&l.y1<=s.y1+2)).sort((a,b)=>(a.x1-a.x0)*(a.y1-a.y0)-(b.x1-b.x0)*(b.y1-b.y0));
  const chip=rr[0],own=b=>b.x0>=chip.x0-1.5&&b.x1<=chip.x1+1.5&&b.y0>=chip.y0-1.5&&b.y1<=chip.y1+1.5,bg=(a,b)=>Math.max(a.x0-b.x1,b.x0-a.x1,a.y0-b.y1,b.y0-a.y1);
  const out=[];
  v.labels.filter(l=>!own(l)).forEach(l=>out.push({what:'label "'+l.t+'"',gap:+bg(chip,l).toFixed(2)}));
  v.shapes.filter(s=>s!==chip&&!own(s)&&!(s.k==='rrect'&&s.x0<=chip.x0&&s.x1>=chip.x1&&s.y0<=chip.y0&&s.y1>=chip.y1)).forEach(s=>{let g;if(s.disc){const d=s.disc,dx=Math.max(chip.x0,Math.min(d.cx,chip.x1))-d.cx,dy=Math.max(chip.y0,Math.min(d.cy,chip.y1))-d.cy,inside=d.cx>=chip.x0&&d.cx<=chip.x1&&d.cy>=chip.y0&&d.cy<=chip.y1;g=inside?-d.r:Math.hypot(dx,dy)-d.r;out.push({what:s.k+' at ('+d.cx.toFixed(1)+', '+d.cy.toFixed(1)+') r '+d.r,gap:+g.toFixed(2)})}else out.push({what:s.k+' ['+[s.x0,s.y0,s.x1,s.y1].map(Math.round)+']',gap:+bg(chip,s).toFixed(2)})});
  out.sort((a,b)=>a.gap-b.gap);console.log('chip',JSON.stringify([chip.x0,chip.y0,chip.x1,chip.y1].map(x=>+x.toFixed(2))));out.slice(0,6).forEach(o=>console.log('  ',o.gap,o.what));await browser.close()})();
