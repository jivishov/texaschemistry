// Every zoom unit of every canvas animation, on every frame of a deck: the crop units() returns (fitCrops) holds the unit's own
// declared box (meta().decl) within 2 px. usage: DECK=<html> OUT=<dir> node declcheck.js [light|dark] [W H]
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');const fs=require('fs');
(async()=>{const theme=process.argv[2]||'light',W=+(process.argv[3]||1920),H=+(process.argv[4]||1080);
  const {browser,page,errors}=await L.open({reduced:true,theme,viewport:{width:W,height:H}});await L.wait(page,300);
  const nf=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));let n=0,units=0;const bad=[],seen=new Set();
  for(let s=0;s<nf.length;s++)for(let f=0;f<nf[s];f++){
    const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const out=[];Deck.slides[s].el.querySelectorAll('.sim[data-sim]').forEach(h=>{const m=Deck.sims[h.id];if(!m||!h.offsetParent||!h.clientWidth)return;
      const me=m.meta(),U=m.units()||[],D=me.decl||[];out.push({id:h.id,stage:me.stage,n:U.length,nd:D.length,res:U.map((u,i)=>{const d=D[i];if(!d)return {l:u.label,miss:true};
        const T=2,ok=u.x<=d.x0+T&&u.y<=d.y0+T&&u.x+u.w>=d.x1-T&&u.y+u.h>=d.y1-T;return {l:u.label,dl:d.label,ok,crop:[u.x,u.y,u.x+u.w,u.y+u.h].map(Math.round),decl:[d.x0,d.y0,d.x1,d.y1].map(Math.round)}})})});return out},[s,f]);
    for(const h of r){n++;for(const u of h.res){units++;const key=`${h.id} ${h.stage} ${u.l}`;
      if(u.miss||u.l!==u.dl||!u.ok||h.n!==h.nd){const msg=`s${s+1}f${f} ${key}: crop ${JSON.stringify(u.crop)} decl ${JSON.stringify(u.decl)}${u.l!==u.dl?' label '+u.dl:''}${h.n!==h.nd?' count '+h.n+'/'+h.nd:''}`;bad.push(msg)}
      seen.add(key)}}}
  const txt=[`declcheck ${theme} ${W}x${H}: ${n} host-frames, ${units} unit checks, ${seen.size} distinct units (host, stage, label); ${bad.length} fail(s)`].concat(bad).join('\n');
  fs.writeFileSync(`${process.env.OUT}/declcheck-${theme}.txt`,txt+'\n');console.log(txt);console.log('errors:',errors.length?errors.join(' | '):'none');await browser.close();process.exit(0)})();
