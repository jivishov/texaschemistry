// The text of every frame: the slide's visible DOM text (innerText), the footer (#sec, #cue, #count), the notes, and the canvas labels
// each visible animation painted (layout.js's instrumentation, host.__boxes.labels), one block per frame, for a text diff of two decks.
// usage: DECK=<html> OUT=<dir> node frametext.js [light|dark] > frames.txt
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
const {instrument}=require('/home/user/texaschemistry/tools/slides-kit/audits/layout');
(async()=>{const theme=process.argv[2]||'light';
  const {browser,page,errors}=await L.open({reduced:true,theme,init:instrument,viewport:{width:1920,height:1080}});await L.wait(page,300);
  const nf=await page.evaluate(()=>Deck.slides.map(S=>S.frames.length));const out=[];
  for(let s=0;s<nf.length;s++)for(let f=0;f<nf[s];f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,250);
    const r=await page.evaluate(()=>{const S=Deck.slides[Deck.cur.s],q=id=>document.getElementById(id).textContent;
      const notes=S.el.querySelector('.notes');const nt=notes?notes.textContent.replace(/\s+/g,' ').trim():'';
      const dom=S.el.innerText.replace(/[ \t]+/g,' ').split('\n').map(x=>x.trim()).filter(Boolean);
      const cv=[];S.el.querySelectorAll('.sim').forEach(h=>{if(!h.offsetParent)return;const b=h.__boxes;if(b&&b.labels)cv.push(h.id+': '+b.labels.map(l=>l.text||l.t||l.s||'').filter(Boolean).join(' | '))});
      return {foot:[q('sec'),q('cue'),q('count')].join(' || '),dom,cv,nt}});
    out.push(`=== s${s+1}f${f}`,'footer: '+r.foot,...r.dom.map(x=>'dom: '+x),...r.cv.map(x=>'canvas '+x),'notes: '+r.nt)}
  console.log(out.join('\n'));if(errors.length)console.error('errors: '+errors.join(' | '));await browser.close();process.exit(0)})();
