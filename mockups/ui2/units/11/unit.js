/* Unit 11 in the new lesson UI. Loaded after the lesson's simulations.

   1. Nuclide symbols. The unit writes them as <span data-iso="238,92,U"></span> and draws them with U2.U11.renderIso
      (common.js), which it runs once when the page is built and again inside the kit's own mission box. The new page draws
      its worked examples, checks and mission cases from its data, and draws them again after every answer, so the same
      function runs whenever new content with a symbol arrives. The symbols keep the unit's markup and screen-reader labels.
   2. A model's picture in the reading is as wide as the card allows, but no taller than the screen leaves under the
      controls above it. Each card keeps that height in --above, and its picture's aspect ratio in --ar for the layout
      of the card itself (unit.css). */
(function(){const U=window.U2&&U2.U11;if(!U||!U.renderIso||typeof MutationObserver==='undefined'||!document.body)return;
  const has=n=>n.nodeType===1&&(n.matches('[data-iso]')||n.querySelector('[data-iso]'));
  new MutationObserver(rs=>{if(rs.some(r=>[...r.addedNodes].some(has)))U.renderIso(document)}).observe(document.body,{childList:true,subtree:true});
})();
(function(){if(typeof ResizeObserver==='undefined')return;
  const fit=card=>{const cv=card.querySelector('[data-sim]>.cv');if(!cv||!card.offsetParent)return;
    const ab=Math.round(cv.getBoundingClientRect().top-card.getBoundingClientRect().top),ar=cv.style.getPropertyValue('--ar');
    if(ab>0&&card.style.getPropertyValue('--above')!==ab+'px')card.style.setProperty('--above',ab+'px');
    if(ar&&card.style.getPropertyValue('--ar')!==ar)card.style.setProperty('--ar',ar)};
  const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target.closest('.model')||e.target)));
  const start=()=>document.querySelectorAll('.read .model').forEach(c=>{ro.observe(c);const s=c.querySelector('[data-sim]');s&&ro.observe(s)});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
