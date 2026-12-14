// Every frame's footer cue and the frame's newly shown text (what the frame adds), to scan for cue leaks.
// DECK=<deck> OUT=<dir> node cues.js <out.txt>
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');const fs=require('fs');
(async()=>{const {browser,page}=await L.open({reduced:true});
 const lines=await page.evaluate(()=>{const out=[];
  Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);
   const shown=[].concat(fr.show||[]).map(id=>{const e=document.getElementById(id)||S.el.querySelector('[data-b="'+id+'"]');if(!e)return id+':?';const c=e.cloneNode(true);c.querySelectorAll('svg,script').forEach(x=>x.remove());return id+' "'+c.textContent.replace(/\s+/g,' ').trim().slice(0,110)+'"'});
   const lab=(fr.label||'');
   out.push(`s${s+1}f${f} [label ${JSON.stringify(lab)}] cue "${document.getElementById('cue').textContent}" | stage ${(fr.stage||[]).map(x=>x.stage||x).join(',')} | shows ${shown.join(' ; ')}`)}));
  return out});
 fs.writeFileSync(process.argv[2],lines.join('\n')+'\n');console.log(lines.length);await browser.close()})();
