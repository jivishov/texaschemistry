const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');
(async()=>{for(const theme of ['light','dark']){const {browser,page}=await L.open({reduced:true,theme,viewport:{width:1600,height:900}});
 const r=await page.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));const out=[];
  for(const [s,f] of [[8,7],[2,5],[6,5]]){Deck.go(s,f);await W(400);Deck.slides[s].el.querySelectorAll('.sbadge').forEach(b=>{if(!b.getClientRects().length)return;const cs=getComputedStyle(b),p=b.parentElement,pc=getComputedStyle(p);
   out.push({s:s+1,f,text:b.textContent.trim().slice(0,30),cls:b.className,border:cs.borderTopColor+' '+cs.borderTopStyle+' '+cs.borderTopWidth,bg:cs.backgroundColor,color:cs.color,vis:cs.visibility,op:cs.opacity,parent:p.tagName+'.'+p.className,parentBg:pc.backgroundColor,gp:p.parentElement.className,gpBg:getComputedStyle(p.parentElement).backgroundColor})})}
  return out});console.log(theme,JSON.stringify(r,null,1));await browser.close()}})();
