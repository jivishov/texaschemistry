// G3 sweep (brief 01b): every frame at rest and every re-flowed zoom state of the deck; in each visible text block (p, li, td, th,
// caption row, model caption, option) the rendered lines (word tops); faults: a one-word last line, a number torn from its label
// (a label word, "=" or a lone letter at a line's end, the number at the next line's start), a number torn from its noun or unit
// (a number at a line's end, a word at the next line's start), a word-bank row with a single chip.
// node sweep.js <deck> <out.json> [slides "a,b,c"]
const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const [deck,out,only]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'})).newPage();
  await p.goto('file://'+deck);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(400);
  const probe=()=>p.evaluate(()=>{const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&+getComputedStyle(e).opacity>.05;
    const st=Deck.state(),zf=document.querySelector('.zflow'),root=st.zoomMode==='reflow'&&zf?zf:document.querySelector('.slide.current .body');if(!root)return [];
    const SEL='p,li,td,th,.caprow,.simcap,.opt,.big,.rate li>span:first-child,.rev';
    const lines=el=>{const W=[];const T=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
      while((n=T.nextNode())){const pe=n.parentElement;if(!vis(pe)||pe.closest('.isn')||pe.closest('.notes'))continue;const re=/\S+/g;let q;
        while((q=re.exec(n.data))){const rg=document.createRange();rg.setStart(n,q.index);rg.setEnd(n,q.index+q[0].length);const rc=rg.getClientRects()[0];if(rc&&rc.width>0)W.push({t:q[0],top:rc.top,mid:rc.top+rc.height/2,left:rc.left,h:rc.height})}}
      el.querySelectorAll('.isn,.gap').forEach(i=>{if(!vis(i))return;const rc=i.getBoundingClientRect(),fz=parseFloat(getComputedStyle(i).fontSize)||36,g=i.classList.contains('gap');W.push({t:g?'[gap]':'['+i.textContent.replace(/\s+/g,'')+']',mid:g?rc.bottom-.45*fz:rc.top+rc.height/2,left:rc.left,h:g?fz*1.2:Math.min(rc.height,40)})});
      W.sort((a,c)=>a.mid-c.mid||a.left-c.left);const L=[];W.forEach(w=>{const l=L[L.length-1];if(l&&Math.abs(w.mid-l.mid)<Math.max(12,Math.min(w.h,l.h)*.5))l.ws.push(w);else L.push({mid:w.mid,h:w.h,ws:[w]})});
      L.forEach(l=>l.ws.sort((a,c)=>a.left-c.left));return L.map(l=>l.ws.map(w=>w.t))};
    const P=/^[.,;:!?)\]]+$/,num=/^[(\[]?[+−\-–]?\d/,numW=/^[(\[]?[+−\-–]?\d([\d.,]*\d)?$/,lab=/^(charge|z|a|n|=|number|about|by|mass|minus|plus|×|÷|−|\+)$/i,elem=/^[A-Z][a-z]?$/,stop=/^(and|or|so|but|to|the|a|an|is|are|was|asks|of|in|on|at|by|for|from|with|then)$/i;
    const out=[];const els=[...root.querySelectorAll(SEL)].filter(e=>vis(e)&&!e.closest('.notes')&&!e.querySelector(SEL));
    els.forEach(e=>{const name=(e.id?'#'+e.id:'')+'<'+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+'>';
      if(e.classList.contains('bank')){const rows={};[...e.children].forEach(c=>{if(!vis(c))return;const t=Math.round(c.getBoundingClientRect().top/8);(rows[t]=rows[t]||[]).push(c.tagName)});
        const R=Object.values(rows);if(R.length>1&&R.some(r=>r.filter(x=>x==='SPAN').length===1))out.push({k:'lone chip',el:name,text:e.textContent.replace(/\s+/g,' ').trim().slice(0,70)});return}
      const L=lines(e);if(L.length<2)return;const txt=L.map(l=>l.join(' ')).join(' / ');
      const last=L[L.length-1].filter(t=>!P.test(t));if(last.length===1)out.push({k:'one-word last line',el:name,text:txt});
      for(let i=0;i+1<L.length;i++){const a=L[i][L[i].length-1],c=L[i+1][0];
        if((num.test(c)&&(lab.test(a)||/^[A-Za-z]$/.test(a)))||(elem.test(a)&&/^\(\d/.test(c)))out.push({k:'number torn from its label',el:name,text:a+' / '+c,all:txt});
        else if(numW.test(a)&&/^[A-Za-zµ%]/.test(c)&&!stop.test(c.replace(/[.,;:!?]+$/,'')))out.push({k:'number torn from its noun or unit',el:name,text:a+' / '+c,all:txt});
        else if(num.test(c)&&!/[.,;:!?)\]]$/.test(a))out.push({k:'(eye) a line starts with a number',el:name,text:a+' / '+c,all:txt})}});
    return out});
  const res=[],sl=only?only.split(',').map(Number):null;const ns=await p.evaluate(()=>Deck.slides.length);let states=0,zstates=0;
  for(let s=1;s<=ns;s++){if(sl&&!sl.includes(s))continue;const nf=await p.evaluate(s=>Deck.slides[s-1].frames.length,s);
    for(let f=0;f<nf;f++){await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(150);states++;(await probe()).forEach(x=>res.push({at:`${s}.${f} rest`,...x}));
      for(let u=1;u<30;u++){await p.keyboard.press('.');await p.waitForTimeout(520);const st=await p.evaluate(()=>Deck.state());if(st.zoom===null||st.zoom===undefined||st.s!==s-1||st.f!==f)break;
        zstates++;if(st.zoomMode==='reflow')(await probe()).forEach(x=>res.push({at:`${s}.${f} zoom ${u}`,...x}))}
      const st=await p.evaluate(()=>Deck.state());if(st.s!==s-1||st.f!==f||st.zoom!=null)await p.evaluate(([s,f])=>{Deck.go(s-1,f)},[s,f])}}
  fs.writeFileSync(out,JSON.stringify(res,null,1));
  const by={};res.forEach(r=>{by[r.k]=(by[r.k]||0)+1});
  console.log('states at rest',states,'zoomed',zstates,'faults',JSON.stringify(by));
  const seen=new Set();res.filter(r=>!r.k.startsWith('(eye)')).forEach(r=>{const key=r.k+r.el+r.text;if(seen.has(key))return;seen.add(key);console.log(r.at.padEnd(12),r.k.padEnd(34),r.el.slice(0,40).padEnd(40),r.text.slice(0,150))});
  await b.close()})();
