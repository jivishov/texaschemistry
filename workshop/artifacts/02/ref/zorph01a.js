// Review probe 01a: in every zoomed state (Blank key '.', every unit of every frame), the re-flowed clone in .zflow:
// (a) a word bank whose last row of chips holds one chip alone (with two rows or more);
// (b) a text block that wraps and ends on a one-word line (orphan12x's measure, scoped to the clone).
// DECK=<deck> OUT=<dir> node zorph01a.js [theme] [waitMs]
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const theme=process.argv[2]||'light',Z=+(process.argv[3]||480);const {browser,page}=await L.open({reduced:true,theme});
  const ns=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));let states=0;const bad=new Map();
  const add=(k,w)=>{if(!bad.has(k))bad.set(k,[]);bad.get(k).push(w)};
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s];f++){
    await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,200);
    const nu=(await page.evaluate(()=>Deck.zoomUnits())).length;
    for(let i=0;i<nu;i++){await page.keyboard.press('.');await L.wait(page,Z);states++;
      const r=await page.evaluate(()=>{const z=document.querySelector('.zflow'),out=[];if(!z)return out;
        const vis=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&parseFloat(getComputedStyle(e).opacity)>.05;
        const inl=e=>/^(inline|contents)$/.test(getComputedStyle(e).display);
        for(const b of z.querySelectorAll('.bank')){if(!vis(b))continue;const ch=[...b.children].filter(c=>c.tagName!=='B'&&vis(c));
          const rows=[];for(const c of ch){const t=c.getBoundingClientRect().top,R=rows.find(r=>Math.abs(r.t-t)<8);if(R)R.n.push(c.textContent.trim());else rows.push({t,n:[c.textContent.trim()]})}
          rows.sort((a,b)=>a.t-b.t);if(rows.length>=2&&rows[rows.length-1].n.length===1)out.push('BANK lone chip "'+rows[rows.length-1].n[0]+'" rows '+rows.map(r=>r.n.length).join('+'))}
        const ownText=e=>[...e.childNodes].some(c=>c.nodeType===3&&c.nodeValue.trim());
        for(const e of z.querySelectorAll('*')){if(e.closest('svg,script,style')||inl(e)||!ownText(e)||!vis(e))continue;
          const W=[];const walk=x=>{for(const c of x.childNodes){if(c.nodeType===3){const re=/\S+/g;let m;while((m=re.exec(c.nodeValue))){const rg=document.createRange();rg.setStart(c,m.index);rg.setEnd(c,m.index+m[0].length);const rs=[...rg.getClientRects()].filter(x=>x.width>0);if(rs.length)W.push({w:m[0],top:rs[rs.length-1].top,h:rs[rs.length-1].height})}}else if(c.nodeType===1&&!c.matches('svg,script,style')&&inl(c))walk(c)}};walk(e);
          if(W.length<2)continue;const lines=[];for(const x of W){const L0=lines[lines.length-1];if(L0&&Math.abs(x.top-L0.top)<x.h*0.5)L0.ws.push(x.w);else lines.push({top:x.top,ws:[x.w]})}
          if(lines.length>=2&&lines[lines.length-1].ws.length===1)out.push('ONE-WORD "'+e.textContent.replace(/\s+/g,' ').trim().slice(0,60)+'" ends "'+lines[lines.length-1].ws[0]+'"')}
        return out});
      for(const o of r)add(o,`s${s+1}f${f}u${i+1}`)}
    await page.keyboard.press('Escape');await L.wait(page,150)}
  for(const [k,v] of bad)console.log(k+'  at '+v.slice(0,8).join(', ')+(v.length>8?' (+'+(v.length-8)+')':''));
  console.log(`zorph01a ${theme}: ${states} zoomed states, ${bad.size} findings`);await browser.close()})();
