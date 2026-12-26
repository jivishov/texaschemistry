// Slide 15 frame 5: each zoom unit's crop (as scratch-check.js computes it) and the "level 2: close in" chip against it.
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const {browser,page}=await L.open({reduced:true,viewport:{width:+(process.env.VW||1920),height:+(process.env.VH||1080)}});
  const c=await page.evaluate(()=>{const i=Deck.slides.findIndex(S=>S.id==='s15');Deck.go(i,5);return Deck.sims['s15-sim'].cropInfo()});
  const chip=c.chips.find(b=>b.x1-b.x0>140&&b.x1-b.x0<170&&b.y0<40);console.log('chip',JSON.stringify(chip&&[chip.x0,chip.y0,chip.x1,chip.y1]));
  c.U.forEach(u=>{const zz=Math.max(1,Math.min(4,1552/(u.x1-u.x0),780/(u.y1-u.y0))),P=u.pad/zz,r={x0:u.x0-P,y0:u.y0-P,x1:u.x1+P,y1:u.y1+P};
    console.log(u.label,'unit',[u.x0,u.y0,u.x1,u.y1].map(x=>+x.toFixed(2)),'pad',u.pad,'zz',zz.toFixed(3),'crop',[r.x0,r.y0,r.x1,r.y1].map(x=>+x.toFixed(2)),
      chip?(chip.x0>=r.x0-.5&&chip.x1<=r.x1+.5&&chip.y0>=r.y0-.5&&chip.y1<=r.y1+.5?'chip inside':chip.x1<=r.x0+.5||chip.x0>=r.x1-.5||chip.y1<=r.y0+.5||chip.y0>=r.y1-.5?'chip out (x1 - crop x0 = '+(chip.x1-r.x0).toFixed(2)+')':'CHIP CUT'):'')});
  await browser.close()})();
