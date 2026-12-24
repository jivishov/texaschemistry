// every frame's visible text (innerText of the current slide, notes and scripts out), plus the feedback line of every option:
// DECK=... OUT=file node frametext.js ; one line per frame "s.f<TAB>text", U+00A0 written as "~" so a non-breaking space shows in a diff
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto('file://'+process.env.DECK);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);
const list=await p.evaluate(()=>Deck.slides.flatMap((S,s)=>S.frames.map((f,i)=>[s,i])));const out=[];
for(const [s,f] of list){const t=await p.evaluate(([s,f])=>{Deck.go(s,f);const S=document.querySelector('.slide.current');const parts=[];
  const w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let x;
  while((x=w.nextNode())){const e=x.parentElement;if(e.closest('.notes,aside,script,style'))continue;const cs=getComputedStyle(e);
    if(cs.visibility==='hidden'||cs.display==='none'||!e.getClientRects().length)continue;const v=x.nodeValue.replace(/[ \t\n]+/g,' ');const u=v.replace(/^ +| +$/g,'');if(u.replace(/\u00a0/g,'').trim())parts.push(u)}
  return parts.join(' | ').replace(/\u00a0/g,'~')},[s,f]);out.push((s+1)+'.'+f+'\t'+t)}
// feedback lines: every option's data-fb (or the runtime's feedback table) as the deck holds it
const fb=await p.evaluate(()=>{const r=[];document.querySelectorAll('[data-fb]').forEach(e=>r.push((e.closest('[id]')||{id:'?'}).id+'\t'+e.getAttribute('data-fb')));return r});
fb.forEach(l=>out.push('fb\t'+l.replace(/\u00a0/g,'~')));
fs.writeFileSync(process.env.OUT,out.join('\n')+'\n');console.log(out.length,'lines,',fb.length,'feedback');await b.close()})();
