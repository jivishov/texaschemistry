// Lesson 10.2, fix round 01b (brief 01b, item 3): the measuring half of zoomchecks.js's zoom-fit checks. zoomchecks.js runs it with
// the zoom audit's own environment (DECK; ZF_THEME from the audit's theme) and reads the JSON it prints. Node only; build.py does not
// read it. It walks every frame at 1920 x 1080 (reduced motion), zooms every unit with the Blank key as the audit does, and in every
// re-flowed state (the runtime's clone in .zflow) measures:
//   1. opt: in a zoomed check, every option's text (letter and words) inside its own option box, and no two option boxes overlapping;
//   2. text: every text line inside the box it sits in (its nearest enclosing element with a border or a background, else the clone),
//      2 px sideways, a quarter of its font size up or down;
//   3. brk: no rendered line that ends with "=" after a right-hand side ("ΔT = 30 − 90 ="; a line that is only a symbol and its "=",
//      the left side over a long expression, is the layout brief 01a kept), and no line that holds an answer letter alone ("C."),
//      outside the fill-in frames and word banks (where a blank may follow an "=").
// node parts/lessons/10-2/zoomfit.js  (DECK=<deck>; ZF_THEME=light|dark)
const {chromium}=require('playwright'),path=require('path');
(async()=>{
  const deck=path.resolve(process.env.DECK),theme=process.env.ZF_THEME||'light';
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const p=await ctx.newPage();
  await p.goto('file://'+deck+'?theme='+theme);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(400);
  const nf=await p.evaluate(()=>Deck.slides.map(S=>S.frames.length));
  const out={deck:path.basename(deck),theme,states:0,reflow:0,checks:0,opt:[],text:[],brk:[]};
  const measure=()=>p.evaluate(()=>{
    const z=document.querySelector('.zflow');if(!z)return null;
    const vis=e=>{for(let a=e;a&&a!==z.parentElement;a=a.parentElement){const c=getComputedStyle(a);if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)===0)return false}return true};
    const txt=n=>n.nodeValue.replace(/[\s\u00a0\u202f]+/g,' ').trim();
    const R=[],T=[],K=[];
    /* 1. the options */
    const opts=[...z.querySelectorAll('.opt')].filter(vis);
    opts.forEach(o=>{const r=o.getBoundingClientRect(),L=(o.querySelector('b')||{}).textContent||'?';const w=document.createTreeWalker(o,NodeFilter.SHOW_TEXT);let n,worst=0,what='';
      while((n=w.nextNode())){if(!txt(n)||!vis(n.parentElement))continue;const rg=document.createRange();rg.selectNodeContents(n);
        for(const q of rg.getClientRects()){if(!q.width)continue;const d=Math.max(r.left-q.left,q.right-r.right,r.top-q.top-4,q.bottom-r.bottom-4);if(d>worst){worst=d;what=txt(n)}}}
      if(worst>1)R.push(`option ${L} "${what}" runs ${Math.round(worst)} px past its box`)});
    for(let i=0;i<opts.length;i++)for(let j=i+1;j<opts.length;j++){const a=opts[i].getBoundingClientRect(),c=opts[j].getBoundingClientRect();
      const ix=Math.min(a.right,c.right)-Math.max(a.left,c.left),iy=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);
      if(ix>1&&iy>1)R.push(`options ${(opts[i].querySelector('b')||{}).textContent} and ${(opts[j].querySelector('b')||{}).textContent} overlap (${Math.round(ix)} × ${Math.round(iy)} px)`)}
    /* 2. every text line inside the box it sits in */
    const boxed=e=>{const c=getComputedStyle(e);const bw=['Top','Right','Bottom','Left'].some(s=>parseFloat(c['border'+s+'Width'])>0&&c['border'+s+'Style']!=='none');
      const bg=c.backgroundImage!=='none'||!/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(c.backgroundColor);return bw||bg};
    const root=z.firstElementChild;
    const w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);let n;
    while((n=w.nextNode())){if(!txt(n)||!vis(n.parentElement))continue;let e=n.parentElement;while(e&&e!==root&&e!==z&&!boxed(e))e=e.parentElement;if(!e||e===z)e=root;
      const r=e.getBoundingClientRect(),fs=parseFloat(getComputedStyle(n.parentElement).fontSize)||20,rg=document.createRange();rg.selectNodeContents(n);let worst=0;
      for(const q of rg.getClientRects()){if(!q.width)continue;const d=Math.max(r.left-q.left-2,q.right-r.right-2,r.top-q.top-fs/4,q.bottom-r.bottom-fs/4);if(d>worst)worst=d}
      if(worst>0)T.push(`"${txt(n).split(' ').slice(0,6).join(' ')}" runs ${Math.round(worst)} px past its ${e.className?'.'+String(e.className).split(' ')[0]:e.tagName.toLowerCase()} box`)}
    /* 3. the line breaks of answers, rows and lines (not the fill-in frames or the word banks) */
    const cont=new Set();const w2=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);
    while((n=w2.nextNode())){if(!txt(n)||!vis(n.parentElement)||n.parentElement.closest('.frames,.bank'))continue;let e=n.parentElement;while(e&&e!==z&&getComputedStyle(e).display==='inline')e=e.parentElement;if(e&&e!==z)cont.add(e)}
    for(const e of cont){const words=[];const w3=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let m;
      while((m=w3.nextNode())){if(!vis(m.parentElement))continue;let a=m.parentElement;while(a&&a!==e&&getComputedStyle(a).display==='inline')a=a.parentElement;if(a!==e)continue;
        const t=m.nodeValue,re=/[^\s\u00a0\u202f]+/g;let k;while((k=re.exec(t))){const rg=document.createRange();rg.setStart(m,k.index);rg.setEnd(m,k.index+k[0].length);const qs=[...rg.getClientRects()].filter(q=>q.width);if(!qs.length)continue;const q=qs[qs.length-1];words.push({w:k[0],top:q.top,h:q.height,x:q.left})}}
      if(words.length<2)continue;const lines=[];words.forEach(x=>{let l=lines.find(L=>Math.abs(L.top-x.top)<x.h*.5);if(!l){l={top:x.top,ws:[]};lines.push(l)}l.ws.push(x)});
      if(lines.length<2)continue;lines.sort((a,b)=>a.top-b.top);const full=words.map(x=>x.w).join(' ').slice(0,70);
      lines.forEach((l,i)=>{l.ws.sort((a,b)=>a.x-b.x);const last=l.ws[l.ws.length-1].w;
        if(i<lines.length-1&&/=$/.test(last)&&!(l.ws.length===2&&/^[A-Za-zΔ]{1,3}$/.test(l.ws[0].w)))K.push(`a line ends with "=" in "${full}"`);
        if(l.ws.length===1&&/^[A-D]\.$/.test(l.ws[0].w))K.push(`the answer letter "${l.ws[0].w}" stands alone in "${full}"`)})}
    return {opt:R,text:T,brk:K,nopt:opts.length}});
  for(let s=0;s<nf.length;s++)for(let f=0;f<nf[s];f++){
    await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(140);
    const units=await p.evaluate(()=>Deck.zoomUnits());if(!units.length)continue;
    await p.keyboard.press('.');await p.waitForTimeout(460);
    for(let i=0;i<units.length;i++){if(i>0){await p.keyboard.press('.');await p.waitForTimeout(150)}
      out.states++;const m=await measure();if(!m)continue;out.reflow++;const where=`s${s+1}f${f} u${i+1} (${units[i].kind})`;
      if(units[i].kind==='check'||m.nopt)out.checks++;
      m.opt.forEach(x=>out.opt.push(where+': '+x));m.text.forEach(x=>out.text.push(where+': '+x));m.brk.forEach(x=>out.brk.push(where+': '+x))}
    await p.keyboard.press('.');await p.waitForTimeout(140)}
  await b.close();
  process.stdout.write(JSON.stringify(out));
})().catch(e=>{process.stdout.write(JSON.stringify({error:String(e&&e.stack||e)}));process.exit(0)});
