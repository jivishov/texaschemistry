// Slide 2's height-post unit on every frame: the crop (units(), with pad), the clip box the runtime draws, and the sign's box.
// usage: DECK=<html> OUT=<dir> node post.js [light|dark] [W H]
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const theme=process.argv[2]||'light',W=+(process.argv[3]||1920),H=+(process.argv[4]||1080);
  const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:W,height:H}});await L.wait(page,300);
  const nf=await page.evaluate(()=>Deck.slides[1].frames.length);
  for(let f=0;f<nf;f++){const r=await page.evaluate(f=>{Deck.go(1,f);const h=document.getElementById('s02-sim');if(!h||!h.offsetParent)return null;const m=Deck.sims[h.id],me=m.meta(),U=m.units()||[];
      const geo=(me.geo||me.G||{});return {stage:me.stage,units:U.map(u=>({l:u.label,x:+u.x.toFixed(1),y:+u.y.toFixed(1),x1:+(u.x+u.w).toFixed(1),y1:+(u.y+u.h).toFixed(1),pad:u.pad})),keys:JSON.stringify(me.decl)}},f);
    if(!r){console.log('f'+f+': no sim');continue}
    console.log('f'+f+' '+r.stage+' meta keys '+r.keys);for(const u of r.units)console.log('   '+JSON.stringify(u))}
  console.log('errors:',errors.length?errors.join(' | '):'none');await browser.close();process.exit(0)})();
