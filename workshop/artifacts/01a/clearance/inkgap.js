// Ink clearance of every sub/sup on chosen frames against the glyphs of the neighbouring lines (same block or the next block).
// usage: node inkgap.js <deck.html> <slide> <frames comma> <container selector> <out.json>
const {chromium}=require('playwright');const fs=require('fs');
const [deck,slide,framesArg,sel,outp]=process.argv.slice(2);
const frames=framesArg.split(',').map(Number);
(async()=>{
  const browser=await chromium.launch();const res=[];
  for(const f of frames){
    const ctx=await browser.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:2,reducedMotion:'reduce'});
    const page=await ctx.newPage();
    await page.goto('file://'+deck+'#'+slide+'.'+f);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(2500);
    const info=await page.evaluate((sel)=>{
      const S=document.querySelector('.slide.current'),k=S.getBoundingClientRect().width/1600;
      const vis=e=>{for(let x=e;x&&x!==S;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)return false}return true};
      const C=S.querySelector(sel);const units=[];let n=0;
      // blocks: elements with display block/list-item/table-cell that directly hold text
      const blocks=[...C.querySelectorAll('*')].filter(e=>vis(e)&&/^(block|list-item|table-cell|flex|grid)$/.test(getComputedStyle(e).display)&&[...e.childNodes].some(c=>(c.nodeType===3&&c.nodeValue.trim())||(c.nodeType===1&&/^(inline)$/.test(getComputedStyle(c).display))));
      blocks.forEach((b,bi)=>{const cs=getComputedStyle(b),L=parseFloat(cs.lineHeight)*k,br=b.getBoundingClientRect(),T=br.top+parseFloat(cs.paddingTop)*k;
        const walk=(node,inS)=>{for(const c of [...node.childNodes]){
          if(c.nodeType===3){if(!c.nodeValue.trim()&&!inS)continue;
            if(inS){continue}
            const frag=document.createDocumentFragment();for(const ch of c.nodeValue){const sp=document.createElement('span');sp.className='__c';sp.textContent=ch;frag.appendChild(sp)}c.replaceWith(frag)}
          else if(c.nodeType===1){const d=getComputedStyle(c).display;if(d!=='inline')continue;const t=c.tagName.toLowerCase();
            if(t==='sub'||t==='sup'){c.classList.add('__c');c.dataset.kind=t}else walk(c,false)}}};
        walk(b,false);
        let last=0;b.querySelectorAll('.__c').forEach(u=>{if(u.closest('*')&&[...b.querySelectorAll('.__c')].indexOf(u)<0)return;
          // only units whose nearest block ancestor is b
          let p=u.parentElement;while(p&&p!==b&&getComputedStyle(p).display==='inline')p=p.parentElement;if(p!==b)return;
          if(!u.textContent.trim())return;const r=u.getBoundingClientRect();const cy=r.top+r.height/2;
          let ln=Math.floor((cy-T)/L);if(u.dataset.kind)ln=last;else last=ln;u.dataset.u=n;units.push({u:n++,b:bi,line:ln,kind:u.dataset.kind||'c',t:u.textContent,x0:r.left,x1:r.right,y0:r.top,y1:r.bottom,lh:+(L/k).toFixed(2),fs:parseFloat(cs.fontSize),bt:br.top})});
      });
      return {k,units,blocks:blocks.length};
    },sel);
    // global line order inside the container: by block top then line
    const lines={};for(const u of info.units){const key=u.b+':'+u.line;(lines[key]=lines[key]||{b:u.b,line:u.line,top:1e9,units:[]});lines[key].units.push(u);lines[key].top=Math.min(lines[key].top,u.kind==='c'?u.y0:1e9)}
    const order=Object.values(lines).filter(l=>l.top<1e9).sort((a,b)=>a.top-b.top);
    const idx={};order.forEach((l,i)=>idx[l.b+':'+l.line]=i);
    await page.addStyleTag({content:'.slide.current *{color:transparent!important;-webkit-text-fill-color:transparent!important;border-color:transparent!important;background:transparent!important;box-shadow:none!important;text-decoration-color:transparent!important;outline:none!important}.slide.current .__on,.slide.current .__on *{color:#000!important;-webkit-text-fill-color:#000!important}.slide.current canvas,.slide.current svg{visibility:hidden!important}'});
    const ink=async(ids,clip)=>{await page.evaluate(ids=>{document.querySelectorAll('.__on').forEach(e=>e.classList.remove('__on'));ids.forEach(i=>document.querySelector('[data-u="'+i+'"]').classList.add('__on'))},ids);
      const buf=await page.screenshot({clip,type:'png'});return buf};
    const {PNG}=(()=>{try{return require('pngjs')}catch(e){return {}}})();
    const decode=async(buf)=>page.evaluate(async(b64)=>{const img=new Image();img.src='data:image/png;base64,'+b64;await img.decode();const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,c.width,c.height).data;
      const cols=[];for(let x=0;x<c.width;x++){let top=-1,bot=-1;for(let y=0;y<c.height;y++){const i=(y*c.width+x)*4;if(d[i]<128&&d[i+3]>0){if(top<0)top=y;bot=y}}cols.push([top,bot])}return cols},buf.toString('base64'));
    const pairs=[];
    for(const u of info.units.filter(u=>u.kind!=='c')){
      const li=idx[u.b+':'+u.line];if(li===undefined)continue;
      for(const dir of [-1,1]){const nb=order[li+dir];if(!nb)continue;
        const near=nb.units.filter(v=>v.x1>u.x0-6&&v.x0<u.x1+6);if(!near.length)continue;
        const x0=Math.min(u.x0,...near.map(v=>v.x0))-2,x1=Math.max(u.x1,...near.map(v=>v.x1))+2,y0=Math.min(u.y0,...near.map(v=>v.y0))-4,y1=Math.max(u.y1,...near.map(v=>v.y1))+4;
        const clip={x:Math.max(0,x0),y:Math.max(0,y0),width:x1-x0,height:y1-y0};
        const A=await decode(await ink([u.u],clip)),B=await decode(await ink(near.map(v=>v.u),clip));
        let best=1e9;for(let x=0;x<A.length;x++){
          // nearest column window ±1 device px for diagonal contact
          for(let dx=-1;dx<=1;dx++){const a=A[x],b=B[x+dx];if(!b||a[0]<0||b[0]<0)continue;const g=dir<0?a[0]-b[1]-1:b[0]-a[1]-1;if(g<best)best=g}}
        // also the gap between ink boxes if no shared column
        pairs.push({frame:f,glyph:u.t,kind:u.kind,dir:dir<0?'above':'below',against:near.map(v=>v.t).join(''),gap_px:best===1e9?null:+(best/2/info.k).toFixed(2),lh:u.lh,fs:u.fs});
      }
    }
    res.push({frame:f,blocks:info.blocks,units:info.units.length,pairs});await ctx.close();
  }
  await browser.close();fs.writeFileSync(outp,JSON.stringify(res,null,1));
  for(const r of res){const ps=r.pairs.filter(p=>p.gap_px!==null).sort((a,b)=>a.gap_px-b.gap_px);console.log(`frame ${r.frame}: ${r.pairs.length} pairs; closest: `+ps.slice(0,6).map(p=>`${p.kind} "${p.glyph}" ${p.dir} "${p.against}" ${p.gap_px}px (lh ${p.lh}/${p.fs})`).join('; '))}
})();
