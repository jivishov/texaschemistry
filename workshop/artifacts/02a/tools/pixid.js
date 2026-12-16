// Brief 02a item 1: light-theme pixel identity of slides 3 and 6 (every frame, 1920 x 1080, at rest, reduced motion), deck A vs deck B.
// usage: node pixid.js <deckA> <deckB> <theme> <outdir>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [A,B,th,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
async function shots(deck,tag,b){const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce',deviceScaleFactor:1});const p=await ctx.newPage();
  await p.goto('file://'+deck+'?theme='+th);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(500);
  await p.keyboard.press('F5');await p.waitForTimeout(500);const R=[];
  for(const s of [3,6]){const nf=await p.evaluate(s=>Deck.slides[s-1].frames.length,s);
    for(let f=0;f<nf;f++){await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(700);
      const st=await p.evaluate(()=>{const S=document.querySelector('.slide.current');return {s:Deck.state().s,f:Deck.state().f,theme:document.documentElement.dataset.theme||'light',
        sims:[...S.querySelectorAll('.sim[data-sim]')].filter(h=>h.getClientRects().length).map(h=>h.id+' '+Deck.sims[h.id].get()).join(', ')}});
      const buf=await p.screenshot({type:'png'});R.push({s,f,st,buf})}}
  await ctx.close();return R}
(async()=>{const b=await chromium.launch();const a=await shots(A,'a',b),c=await shots(B,'b',b);const lines=[];let same=0;
  a.forEach((x,i)=>{const y=c[i],eq=y&&x.s===y.s&&x.f===y.f&&Buffer.compare(x.buf,y.buf)===0;if(eq)same++;
    else{fs.writeFileSync(path.join(out,`A-s${x.s}-f${x.f}.png`),x.buf);if(y)fs.writeFileSync(path.join(out,`B-s${y.s}-f${y.f}.png`),y.buf)}
    lines.push(`slide ${x.s} frame ${x.f} (${x.st.theme}; ${x.st.sims||'no animation'}): ${eq?'identical':'DIFFERENT'} (${x.buf.length} bytes PNG)`)});
  lines.push(`${th}: ${same} of ${a.length} frame pairs identical (slides 3 and 6, every frame, 1920 x 1080, reduced motion, F5, at rest)`);
  console.log(lines.join('\n'));await b.close();process.exitCode=same===a.length&&a.length===c.length?0:1})().catch(e=>{console.error(e);process.exit(1)});
