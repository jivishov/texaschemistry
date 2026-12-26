// Text scan by DOM for deck 9.2 (brief 01, Verify): on every frame at 1920 x 1080, with reduced motion, two hunts no audit makes.
//   ONEWORD: a visible text block (p, li, td, a caption row, an option, a step) that wraps onto two or more lines and whose last line
//            holds a single word.
//   SUPHIT:  a superscript or subscript whose glyph box touches or overlaps a word of the line above or below it in the same block, or
//            reaches into the border of the chip, card or cell around it. Glyphs are compared by their ink, not their font box: a range's
//            client rect is the font's content area (taller than the glyphs), so each box is cut to the em square centred in it, and
//            within that to 0.18 to 0.82 em for a superscript or subscript (digits and signs) and 0.16 to 0.98 em for a word of the base
//            line (capitals to descenders).
// Usage (from the repo root): node workshop/artifacts/01/textscan.js unit9/slides-9-2.html [out.txt]
// Prints one line per hit and a summary; exit code 0 always (a report, not a gate).
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{
  const deck=path.resolve(process.argv[2]||'unit9/slides-9-2.html'),outF=process.argv[3];
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const p=await ctx.newPage();
  await p.goto('file://'+deck);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  const n=await p.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  const hits=[];let frames=0,blocks=0,sups=0;
  for(let s=0;s<n.length;s++)for(let f=0;f<n[s];f++){
    await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(60);frames++;
    const r=await p.evaluate(()=>{
      const S=document.querySelector('.slide.current'),vis=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)<.05)return false}return e.getClientRects().length>0};
      const BLK='p,li,td,th,.caprow,.simcap,.opt>span,.ans,.reason,.big,h2';const out={one:[],sup:[],nb:0,ns:0};
      const wordRects=el=>{const R=[];const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode())){if(!t.nodeValue.trim())continue;const pe=t.parentElement;if(!vis(pe))continue;
          const sup=!!pe.closest('sup,sub');const re=/\S+/g;let m;while((m=re.exec(t.nodeValue))){const rg=document.createRange();rg.setStart(t,m.index);rg.setEnd(t,m.index+m[0].length);
            const rs=[...rg.getClientRects()].filter(q=>q.width>0&&q.height>0);const fs=parseFloat(getComputedStyle(pe).fontSize);rs.forEach(q=>{const em=q.top+(q.height-fs)/2,a=sup?.18:.16,z=sup?.82:.98;R.push({x0:q.left,x1:q.right,y0:em+a*fs,y1:em+z*fs,c:(q.top+q.bottom)/2,h:q.height,t:m[0],sup})})}}return R};
      const blocks=[...S.querySelectorAll(BLK)].filter(e=>vis(e)&&!e.closest('.notes,script,svg')&&!e.querySelector(BLK.replace(/,h2/,'')));
      for(const e of blocks){out.nb++;const W=wordRects(e);if(!W.length)continue;
        /* lines: base words (not sup/sub) grouped by their vertical centre */
        const base=W.filter(w=>!w.sup).sort((a,b)=>a.c-b.c),lines=[];
        base.forEach(w=>{const c=w.c,L=lines.find(l=>Math.abs(l.c-c)<w.h*.4);if(L){L.w.push(w)}else lines.push({c,w:[w]})});
        lines.sort((a,b)=>a.c-b.c);
        if(lines.length>=2){const last=lines[lines.length-1].w.filter(w=>/[A-Za-z]{2,}/.test(w.t));const all=lines[lines.length-1].w;
          if(all.length===1&&last.length===1)out.one.push({el:(e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+[...e.classList].join('.')),t:e.textContent.replace(/\s+/g,' ').trim().slice(0,90),last:all[0].t})}
        /* sup/sub glyphs: against the words of other lines in the same block, and the padding box of the nearest chip, card or cell */
        W.filter(w=>w.sup).forEach(q=>{out.ns++;const my=lines.find(l=>l.w.some(w=>Math.abs(w.x1-q.x0)<3||Math.abs(q.x1-w.x0)<3||(q.x0>=w.x0-2&&q.x1<=w.x1+2)));
          const others=lines.filter(l=>l!==my).flatMap(l=>l.w);const touch=others.find(w=>q.x0<w.x1-1&&q.x1>w.x0+1&&q.y0<w.y1-1&&q.y1>w.y0+1);
          if(touch)out.sup.push({el:(e.id?'#'+e.id:e.tagName.toLowerCase()),t:q.t,with:touch.t,why:'overlaps a word of another line'});
          const box=e.closest('.bank span,.term,.opt,.card,td,.wcard,.chip');if(box){const c=getComputedStyle(box),r=box.getBoundingClientRect(),pt=parseFloat(c.paddingTop)*0+parseFloat(c.borderTopWidth),pb=parseFloat(c.borderBottomWidth);
            if(q.y0<r.top+pt-0.5||q.y1>r.bottom-pb+0.5)out.sup.push({el:(box.id?'#'+box.id:box.tagName.toLowerCase()+'.'+[...box.classList].join('.')),t:q.t,why:'reaches past its box\'s border'})}})}
      return out});
    blocks+=r.nb;sups+=r.ns;
    r.one.forEach(h=>hits.push(`ONEWORD s${s+1}f${f} ${h.el}: last line "${h.last}" of "${h.t}"`));
    r.sup.forEach(h=>hits.push(`SUPHIT  s${s+1}f${f} ${h.el}: "${h.t}" ${h.why}${h.with?' ("'+h.with+'")':''}`))}
  const uniq=[...new Set(hits)];
  const lines=[`textscan ${path.basename(deck)}: ${frames} frames, ${blocks} text blocks, ${sups} superscript or subscript glyphs measured at 1920 x 1080`,
    `ONEWORD hits: ${uniq.filter(h=>h.startsWith('ONEWORD')).length}; SUPHIT hits: ${uniq.filter(h=>h.startsWith('SUPHIT')).length}`].concat(uniq);
  console.log(lines.join('\n'));if(outF)fs.writeFileSync(outF,lines.join('\n')+'\n');await b.close();
})();
