// Step 02 item 1: the text of every frame (scratch tool, not part of the kit). usage: node framedump.js <deck.html> <out.txt>
// Per frame (reduced motion, 1920 x 1080, light theme): the slide's visible DOM text (sub/sup as characters, notes out), the footer cue,
// the frame note, and the canvas texts every shown animation drew on that frame (meta().texts, the painter's said list).
const {chromium}=require('playwright'),fs=require('fs');
const [deck,out]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const p=await ctx.newPage();
  await p.goto('file://'+deck);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(400);
  const L=await p.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(q,t)=>q.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):q.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace('+','⁺').replace('−','⁻'):t;
    const vtext=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const q=n.parentElement;if(q.closest('svg,script,.notes'))continue;if(!vis(q))continue;t+=ch(q,n.textContent)+(/^SU[BP]$/.test(q.tagName)?'':' ')}
      return t.replace(/[\s ]+/g,' ').replace(/ ([₀-₉⁰-⁹⁺⁻])/g,'$1').trim()};
    const o=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);const hosts=[...S.el.querySelectorAll('.sim[data-sim]')].filter(vis).map(h=>{const m=Deck.sims[h.id],me=m.meta()||{};return h.id+' '+(m.get?m.get():'')+': '+JSON.stringify(me.texts||[])});
      o.push(`${S.id} f${f}\n  text: ${vtext(S.el)}\n  cue: ${document.getElementById('cue').textContent}\n  note: ${(fr.note||'').replace(/\s+/g,' ')}\n  canvas: ${hosts.join(' | ')}`)}));return o});
  fs.writeFileSync(out,L.join('\n')+'\n');console.log(L.length+' frames');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
