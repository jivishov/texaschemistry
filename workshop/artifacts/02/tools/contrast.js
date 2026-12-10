// Contrast (WCAG) on the final deck, both themes: the rows of artifacts/01/measurements.txt "Contrast" (canvas pieces from the tokens
// with the painters' own mixes: panel = mix(card, slide, .5); chips mix(col, card, .86/.88); the status tag mix(muted, card, .9); spheres
// mix(color, slide, fog) with the renderer's symbol ink, its stroke mix(c, black, .5) and its lit side mix(c, white, .62)), plus DOM
// measurements on the deck's own frames: the legend icons, the status badges (.sbadge) on their backgrounds, the graded options
// (right, wrong) and the Predict-now picked option, each read from computed styles after a click.  DECK=<deck> OUT=<dir> node contrast.js
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib');const F=require(KIT+'/parts/lessons/6-2/facts');const {contrast}=F;
const fs=require('fs');
(async()=>{const out={};
 for(const th of ['light','dark']){const {browser,page,errors}=await L.open({reduced:true,theme:th,viewport:{width:1600,height:900}});
  const c=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
    const chip=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,N:CPK.N,O:CPK.O,Na:'#9b5ce0',K:'#8f40d4',Cl:'#35c635',Br:'#a62929',Ag:'#c0c0c0',Al:'#bfa6a6',Fe:'#e06633'};
    const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff',edge:hex(Deck.mix(c,'#000000',.5)),lit:hex(Deck.mix(c,'#ffffff',.62))}}));
    return {theme:document.documentElement.dataset.theme||'light',panel,card,slide,ink:hex(v('ink')),muted:hex(v('muted')),ok:hex(v('ok')),bad:hex(v('bad')),e:hex(v('e')),onion:hex(v('on-ion')),cat:hex(v('cat')),an:hex(v('an')),accent:hex(v('accent')),
      chips:{e:chip('e',.86),ok:chip('ok',.88),muted:chip('muted',.88)},tag:chip('muted',.9),spheres:sph,dancers:Object.fromEntries(['a','b','c','d'].map(k=>[k,hex(v('dancer-'+k))]))}});
  if(c.theme!==th)throw new Error('theme '+c.theme);
  const T={'labels --ink on the panel':contrast(c.ink,c.panel),'captions --muted on the panel':contrast(c.muted,c.panel),'"yes ✓" --ok on the panel':contrast(c.ok,c.panel),
   '"=" --ok on --card':contrast(c.ok,c.card),'"≠" --bad on --card':contrast(c.bad,c.card),'"=" --ok on the panel':contrast(c.ok,c.panel),'"≠" --bad on the panel':contrast(c.bad,c.panel),
   'formula --ink on --card':contrast(c.ink,c.card),'coefficient --e on --card':contrast(c.e,c.card),'coefficient --e on the panel':contrast(c.e,c.panel),'coefficient --e on --slide':contrast(c.e,c.slide),
   'neutral chip --ink on --card':contrast(c.ink,c.card),'count chip --e on its fill':contrast(c.chips.e.ink,c.chips.e.fill),'"yes ✓" --ok on its fill':contrast(c.chips.ok.ink,c.chips.ok.fill),
   '"no ✗" --muted on its fill':contrast(c.chips.muted.ink,c.chips.muted.fill),'status badge (canvas) --muted on its fill':contrast(c.tag.ink,c.tag.fill),
   'charge badge text --on-ion on --cat':contrast(c.onion,c.cat),'charge badge text --on-ion on --an':contrast(c.onion,c.an)};
  Object.entries(c.dancers).forEach(([k,col])=>{T['dancer letter --ink on --dancer-'+k]=contrast(c.ink,col)});
  // railWeld (slide 3; RWCOL in sims-62): its labels sit on the panel; the drawn parts' fills on the panel and their --ink outline
  const RWC={steel:'#8d969e',mold:'#d2b48c',crucible:'#6b6f73',iron:'#f08a24'};
  T['railWeld labels --muted on the panel']=contrast(c.muted,c.panel);T['railWeld "mold" before the fix: --muted on the steel']=contrast(c.muted,RWC.steel);
  Object.entries(RWC).forEach(([k,col])=>{T['railWeld '+k+' fill on the panel']=contrast(col,c.panel)});T['railWeld part outlines --ink on the panel']=contrast(c.ink,c.panel);
  const S={},E={},V={},LIT={},FILL={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=contrast(q.ink,q.col);E[k]=contrast(q.edge,c.panel);FILL[k]=contrast(q.col,c.panel);V[k]=Math.max(FILL[k],E[k]);LIT[k]=contrast(q.lit,c.panel)});
  const D={'dancer and tile outlines --ink on the panel':contrast(c.ink,c.panel)};Object.entries(c.dancers).forEach(([k,col])=>{D['--dancer-'+k+' on the panel']=contrast(col,c.panel)});
  // DOM: computed colors on the deck's frames
  const dom=await page.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
    const rgb=s=>{const m=s.match(/[\d.]+/g).map(Number);return m};const L=c=>{const v=c.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
    const blend=(top,bot)=>{const a=top[3]==null?1:top[3];return [0,1,2].map(i=>top[i]*a+bot[i]*(1-a))};
    const bgOf=e=>{const stack=[];let n=e;while(n&&n.nodeType===1){const b=rgb(getComputedStyle(n).backgroundColor);if(b.length>=3&&(b[3]==null||b[3]>0))stack.push(b);if(b.length>=3&&(b[3]==null||b[3]>=1))break;n=n.parentElement}
      let col=[255,255,255];for(let i=stack.length-1;i>=0;i--)col=blend(stack[i],col);return col};
    const cr=(fg,bg)=>{const a=L(fg),b=L(bg);return +((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2)};
    const R={};const fgOf=e=>{const f=rgb(getComputedStyle(e).color);return f.length>3&&f[3]<1?blend(f,bgOf(e)):f.slice(0,3)};
    const meas=(name,e)=>{if(!e)return;R[name]=cr(fgOf(e),bgOf(e))};
    // legend icons (slide 5, last frame)
    Deck.go(4,3);await W(400);document.querySelectorAll('#s05-leg i').forEach(i=>{const cs=getComputedStyle(i);meas('legend icon "'+i.textContent+'" ('+i.className+', '+cs.fontSize+' weight '+cs.fontWeight+') text on its fill',i)});
    document.querySelectorAll('#s05-leg>span').forEach(s=>meas('legend entry text "'+s.textContent.slice(1)+'" on its background',s));
    // DOM status badges on the deck: every distinct badge text, measured where it first shows
    const seen=new Set();for(let s=0;s<Deck.slides.length;s++){const S=Deck.slides[s];for(let f=0;f<S.frames.length;f++){Deck.go(s,f);await W(30);
      S.el.querySelectorAll('.sbadge').forEach(b=>{if(!b.getClientRects().length||getComputedStyle(b).visibility!=='visible')return;const t=b.textContent.trim();if(seen.has(t))return;seen.add(t);meas('status badge (DOM) "'+t+'" s'+(s+1)+'f'+f+' text on its background',b);
        R['status badge (DOM) "'+t+'" dashed outline on its background']=cr(rgb(getComputedStyle(b).borderTopColor),bgOf(b.parentElement))})}}
    // graded options: slide 7's check (frame 8): wrong B, then (fresh) right A
    const opt=(l)=>[...document.querySelectorAll('.slide.current .check .opt')].find(e=>e.getClientRects().length&&e.querySelector('b')&&e.querySelector('b').textContent.trim()===l);
    const oneOpt=async(s,f,l,cls,tag)=>{Deck.go(s,f);await W(300);const o=opt(l);o.click();await W(400);if(!o.classList.contains(cls))R[tag+' NOT '+cls]=0;
      const b=o.querySelector('b');const txt=[...o.childNodes].filter(n=>n!==b);meas(tag+' option text on its fill',o);R[tag+' letter badge text on its fill']=cr(rgb(getComputedStyle(b).color),rgb(getComputedStyle(b).backgroundColor));
      R[tag+' option border on the card']=cr(rgb(getComputedStyle(o).borderTopColor),bgOf(o.parentElement));
      const fb=[...document.querySelectorAll('.slide.current .check .fb')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible');fb.forEach((e,i)=>meas(tag+' feedback line '+(i+1)+' "'+e.textContent.trim().slice(0,40)+'"',e))};
    await oneOpt(6,8,'B','wrong','graded check s7f8, picked wrong (B):');Deck.go(0,0);await W(200);
    await oneOpt(6,8,'A','okmk','graded check s7f8, picked right (A):');Deck.go(0,0);await W(200);
    // Predict now (slide 4, pick mode): the picked option
    await oneOpt(3,0,'B','picked','Predict now s4f0, picked (B):');
    return R});
  out[th]={tokens:{panel:c.panel,card:c.card,slide:c.slide,ink:c.ink,muted:c.muted,e:c.e,ok:c.ok,bad:c.bad,'on-ion':c.onion,cat:c.cat,an:c.an,accent:c.accent},T,dom,symbols:S,outlines:E,fill:FILL,spheres:V,lit:LIT,dancers:D,errors};
  await browser.close()}
 fs.writeFileSync(process.env.OUT+'/contrast.json',JSON.stringify(out,null,1));
 const f2=x=>x.toFixed(2),row=o=>Object.entries(o).map(([a,b])=>a+' '+(typeof b==='number'?f2(b):b)).join('; ');
 const lines=[];for(const th of ['light','dark']){const o=out[th];lines.push(`${th}: tokens ${row(o.tokens)}`,`${th}: ${row(o.T)}`,`${th} DOM: ${row(o.dom)}`,`${th} sphere symbols on their fill: ${row(o.symbols)}`,
   `${th} sphere fills on the panel: ${row(o.fill)}`,`${th} sphere outlines (renderer stroke) on the panel: ${row(o.outlines)}`,`${th} spheres on the panel (fill or outline): ${row(o.spheres)}`,`${th} sphere lit sides on the panel: ${row(o.lit)}`,`${th} dancers: ${row(o.dancers)}`,`${th} console errors: ${o.errors.length}`)}
 console.log(lines.join('\n'))})();
