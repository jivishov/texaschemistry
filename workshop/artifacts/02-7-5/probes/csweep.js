// DOM contrast sweep of every frame: DECK=... THEME=light|dark OUT=file.json node csweep.js
// every visible text node outside the notes: its color (alpha and the opacity of its ancestors applied) over the composited
// backgrounds of its ancestors; the WCAG ratio; grouped by the text's token and its background's token
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});await p.emulateMedia({reducedMotion:'reduce'});
await p.goto('file://'+process.env.DECK+'?theme='+process.env.THEME);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);await p.waitForTimeout(500);
const res=await p.evaluate(async()=>{
 const toks=['ink','muted','an','temp','e','accent','warm','ok','bad','slide','card','card2','accent-ink','ok-ink','accent-soft','warm-soft','ok-soft','bad-soft','water','metal','line'];
 const cs0=getComputedStyle(document.documentElement);const T={};
 const cv=document.createElement('canvas').getContext('2d');
 const rgb=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [a[0],a[1],a[2],a.length>3?a[3]:1]};
 const norm=s=>{cv.fillStyle='#000';cv.fillStyle=s;const v=cv.fillStyle;if(v[0]==='#'){return [parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16),1]}return rgb(v)};
 for(const t of toks){const v=cs0.getPropertyValue('--'+t).trim();if(v)T[t]=norm(v)}
 const name=c=>{let best=null,bd=1e9;for(const k in T){const d=Math.abs(T[k][0]-c[0])+Math.abs(T[k][1]-c[1])+Math.abs(T[k][2]-c[2]);if(d<bd){bd=d;best=k}}return bd<=3?best:'rgb('+c.slice(0,3).map(Math.round).join(',')+')'};
 const L=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const ratio=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const mix=(c,d,a)=>[c[0]*(1-a)+d[0]*a,c[1]*(1-a)+d[1]*a,c[2]*(1-a)+d[2]*a,1];
 const list=Deck.slides.flatMap((S,s)=>S.frames.map((f,i)=>[s,i]));const items=[];
 for(const [s,f] of list){Deck.go(s,f);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const S=document.querySelector('.slide.current');const w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let x;
  while((x=w.nextNode())){if(!x.nodeValue.trim())continue;const e=x.parentElement;if(e.closest('.notes,aside,script,style'))continue;
   const st=getComputedStyle(e);if(st.visibility==='hidden'||st.display==='none'||!e.getClientRects().length)continue;
   const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;
   const chain=[];for(let a=e;a;a=a.parentElement)chain.unshift(a);
   let C=[255,255,255,1],o=1,hidden=false;
   for(const a of chain){const sa=getComputedStyle(a);if(sa.display==='none'){hidden=true;break}o*=parseFloat(sa.opacity);const bg=rgb(sa.backgroundColor);if(bg&&bg[3]>0)C=mix(C,bg,bg[3]*o)}
   if(hidden||o<0.05)continue;
   const isSvg=e instanceof SVGElement;const tc=rgb(isSvg?st.fill:st.color);if(!tc)continue;
   const eff=mix(C,tc,tc[3]*o);const q=ratio(eff,C);
   const bgT=name(C),tT=name(tc);
   items.push({at:(s+1)+'.'+f,id:(e.closest('[id]')||{id:'?'}).id,cls:e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className,t:x.nodeValue.trim().slice(0,40),tok:tT,bg:bgT,o:+o.toFixed(2),r:+q.toFixed(2)})}}
 return {T,items}});
fs.writeFileSync(process.env.OUT,JSON.stringify(res));
const it=res.items;const by={};for(const i of it){const k=i.tok+' on '+i.bg+(i.o<1?' (opacity '+i.o+')':'');(by[k]=by[k]||[]).push(i)}
const rows=Object.entries(by).map(([k,v])=>{const m=v.reduce((a,b)=>b.r<a.r?b:a);return [m.r,k,v.length,m.at+' '+m.id+' "'+m.t+'"']}).sort((a,b)=>a[0]-b[0]);
console.log(process.env.THEME+': '+it.length+' text items on '+new Set(it.map(i=>i.at)).size+' frames; under 4.5: '+it.filter(i=>i.r<4.5).length);
for(const r of rows)console.log('  '+r[0].toFixed(2)+'  '+r[1]+'  ('+r[2]+' items; lowest '+r[3]+')');
await b.close()})();
