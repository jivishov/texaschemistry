/* ===== Sub- and superscripts as markup, shared by every unit that loads it: U2.holdHtml, U2.subsup =====
   Moved from Unit 5's common/sims.js (October 2026) unchanged in behavior; Unit 5 still carries its own copy. Load it after
   kit.js and checks.js (the builder loads those before every "uses" entry), because it wraps U2.renderCheck, U2.fit and
   U2.fitHolds. SVG text is left in Unicode, so an SVG figure sets its subscripts and charges with <tspan> itself.
   Publishes U2.holdHtml(r, htmls) and U2.subsup = {marks(nodes), runs(text, into)}. ===== */
(function(){
const U2=window.U2;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u2markup')){const s=document.createElement('style');s.id='u2markup';
  /* the deck's CSS takes the line height out of sup but not sub, so a line holding a subscript opened up */
  s.textContent='sub{line-height:0}';document.head.prepend(s)}

/* ---------- sub- and superscripts as markup. The course fonts have no Unicode subscript digits and, of the superscripts,
   only ¹ ² ³, so H₂O and 10¹⁶ borrow another font's glyphs: the 2 sits at mid-height and the 6 does not match the 1. The
   data keeps Unicode, which plain-text places need (aria-labels, canvas labels, <option> text), and every text node a page
   shows is rewritten with <sub> and <sup>: on load and, as the kit's keepcase.js does, after every later change, but here
   before the change is painted. SVG, scripts, styles, form fields and options keep Unicode. Each word that holds a run is
   wrapped in a span, so the reading never splits a formula across two pages; inside a flex or grid box the whole text is
   wrapped, so it stays one item. A check is converted as soon as the kit renders it (the reading lays out its pages right
   after), and a deck refits its slide after a change outside a sim, because the engine measured the Unicode text. Unit 4
   has a string version (U2.markup) in its own common/sims.js. Unit 5 keeps its own copy of this layer. ---------- */
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',SUBD='₀₁₂₃₄₅₆₇₈₉',ANY=/[₀-₉⁰¹²³⁴-⁹⁺⁻]/,RUN=/[₀-₉]+|[⁰¹²³⁴-⁹⁺⁻]+/g,WORD=/\S*[₀-₉⁰¹²³⁴-⁹⁺⁻]\S*/g,
  KEEP='svg,script,style,textarea,select,option,canvas';
const runs=(s,into)=>{let last=0;for(const m of s.matchAll(RUN)){const r=m[0],sub=SUBD.includes(r[0]),e=document.createElement(sub?'sub':'sup');
    e.textContent=[...r].map(c=>c==='⁺'?'+':c==='⁻'?'−':(sub?SUBD:SUPD).indexOf(c)).join('');into.append(s.slice(last,m.index),e);last=m.index+r.length}
  into.append(s.slice(last));return into};
const swap=(t,whole)=>{const s=t.data,f=document.createDocumentFragment(),span=()=>document.createElement('span');
  if(whole)f.append(runs(s,span()));
  else{let last=0;for(const m of s.matchAll(WORD)){f.append(s.slice(last,m.index),runs(m[0],span()));last=m.index+m[0].length}f.append(s.slice(last))}
  t.replaceWith(f)};
/* every text node under the given nodes; the parents' display is read for all of them before any is replaced */
const marks=roots=>{const ts=new Set();roots.forEach(n=>{if(!n.isConnected)return;if(n.nodeType===3)ts.add(n);
    else if(n.nodeType===1){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);while(w.nextNode())ts.add(w.currentNode)}});
  const hit=[...ts].filter(t=>ANY.test(t.data)&&t.parentElement&&!t.parentElement.closest(KEEP))
    .map(t=>[t,t.parentElement,/flex|grid/.test(getComputedStyle(t.parentElement).display)]);
  hit.forEach(([t,,whole])=>swap(t,whole));return hit};
/* (the unit tests load this file without a page) */
if(document.body&&typeof MutationObserver==='function'){marks([document.body]);
  new MutationObserver(ms=>{const hit=marks(ms.flatMap(m=>m.type==='characterData'?[m.target]:[...m.addedNodes]));
    if(hit.some(([,p])=>!p.closest('[data-sim]')))document.getElementById('deck')?.dispatchEvent(new Event('toggle'))})
    .observe(document.body,{childList:true,subtree:true,characterData:true})}
{const rc=U2.renderCheck;if(rc)U2.renderCheck=function(box){const r=rc.apply(this,arguments);marks([box]);return r}}

/* ---------- Canvas text has the same fault, and markup cannot reach it. The kit's fit() hands each sim its 2D context;
   here that context's fillText and measureText set a run such as ₂ or ⁻²⁴ in smaller digits below or above the line,
   at the size and height the pages give <sub> and <sup>. Alignment, baseline and maxWidth work as before, and text
   without a run is drawn by the browser untouched. ---------- */
{const SZ=.7,DOWN=.18,UP=.36,done=new WeakSet(),fit0=U2.fit;
  /* [text, 0 | 1 below | -1 above] */
  const pieces=s=>{const out=[];let last=0;for(const m of s.matchAll(RUN)){const r=m[0],sub=SUBD.includes(r[0]);
      if(m.index>last)out.push([s.slice(last,m.index),0]);
      out.push([[...r].map(c=>c==='⁺'?'+':c==='⁻'?'−':(sub?SUBD:SUPD).indexOf(c)).join(''),sub?1:-1]);last=m.index+r.length}
    if(last<s.length)out.push([s.slice(last),0]);return out};
  const dress=x=>{if(done.has(x))return;done.add(x);const fill=x.fillText,meas=x.measureText;
    const em=()=>parseFloat((x.font.match(/([\d.]+)px/)||[,10])[1]);
    const width=ps=>{const f=x.font,small=f.replace(/[\d.]+px/,em()*SZ+'px');let w=0;
      for(const[s,v]of ps){x.font=v?small:f;w+=meas.call(x,s).width}x.font=f;return w};
    x.measureText=function(s){s=String(s);const m=meas.call(this,s);if(!ANY.test(s))return m;
      const o={};for(const k in m)if(typeof m[k]==='number')o[k]=m[k];o.width=width(pieces(s));return o};
    x.fillText=function(s,X,Y,maxW){s=String(s);if(!ANY.test(s))return fill.apply(this,arguments);
      const ps=pieces(s),f=x.font,size=em(),small=f.replace(/[\d.]+px/,size*SZ+'px'),al=x.textAlign,bl=x.textBaseline,W=width(ps);
      /* the alphabetic baseline under the current one, so the small digits sit on it like <sub> and <sup> */
      const a0=meas.call(x,'0').fontBoundingBoxAscent;x.textBaseline='alphabetic';const a1=meas.call(x,'0').fontBoundingBoxAscent;
      const base=Y+(a0==null||a1==null?{top:.8,hanging:.6,middle:.3,ideographic:-.2,bottom:-.2}[bl]*size||0:a1-a0);
      const sq=maxW!=null&&W>maxW?maxW/W:1,dir=x.direction==='rtl',
        k={center:.5,right:1,end:dir?0:1,start:dir?1:0}[al]||0;
      x.save();x.translate(X-W*sq*k,0);x.scale(sq,1);x.textAlign='left';let at=0;
      for(const[t,v]of ps){x.font=v?small:f;fill.call(x,t,at,base+(v>0?DOWN:v<0?-UP:0)*size);at+=meas.call(x,t).width}
      x.restore();x.font=f;x.textAlign=al;x.textBaseline=bl}};
  if(fit0)U2.fit=function(c){const r=fit0.apply(this,arguments);if(r&&r.x)dress(r.x);return r}}

/* ---------- U2.holdHtml(r, htmls): the kit's r.hold for values that carry markup. The kit's hold measures text only, so
   6.022 × 10<sup>23</sup> would be measured as "6.022 × 1023" at full size. Same rules as the kit: it re-measures when the
   row it sits in changes width, and on U2.fitHolds(), which the deck and the reading call before they measure. Unlike the
   kit's, it also measures again, forced, each time the web fonts finish loading: the fonts are requested only once text
   needs them, after document.fonts.ready has resolved, so a first measure uses the fallback font. Unit 4 does the same.
   A forced measure of a hold that cannot be seen (a closed box, a hidden tab) waits until it can. ---------- */
const htmlHolds=[];
/* when the fonts arrive, the holds measure again, a reading flows its pages again (its resize handler keeps the reader on
   the same block) and a deck refits its slide (the engine refits on a toggle event, without re-entering the slide) */
if(document.fonts){const again=()=>{htmlHolds.forEach(f=>f(true));
    if(document.getElementById('book'))dispatchEvent(new Event('resize'));else document.getElementById('deck')?.dispatchEvent(new Event('toggle'))};
  document.fonts.ready.then(again);try{document.fonts.addEventListener('loadingdone',again)}catch(e){}}
if(U2.fitHolds&&!U2.fitHolds._markup){const kitFit=U2.fitHolds;U2.fitHolds=()=>{kitFit();htmlHolds.forEach(f=>f())};U2.fitHolds._markup=1}
U2.holdHtml=(r,htmls)=>{let w=0,fz='';const box=r.parentElement||r;
  /* re-measured when the row's width or the font size changes: the deck fits a slide by trying font sizes at one width */
  const fit=force=>{const cw=box.clientWidth,fs=getComputedStyle(r).fontSize;if(!cw){if(force)w=0;return}if(cw===w&&fs===fz&&!force)return;w=cw;fz=fs;const keep=r.v.innerHTML;r.style.minHeight='';let mh=0;
    for(const t of htmls){r.v.innerHTML=t;marks([r.v]);const b=r.getBoundingClientRect();mh=Math.max(mh,b.height*r.offsetWidth/(b.width||1))}
    r.v.innerHTML=keep;r.style.minHeight=mh/parseFloat(getComputedStyle(r).fontSize)+'em'};
  htmlHolds.push(fit);try{new ResizeObserver(()=>fit()).observe(box)}catch(e){}fit();return r};
U2.subsup={marks,runs};
})();
