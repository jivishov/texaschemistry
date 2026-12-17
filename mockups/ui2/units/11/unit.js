/* Unit 11 in the new lesson UI. Loaded after the lesson's simulations.

   1. Nuclide symbols. The unit writes them as <span data-iso="238,92,U"></span> and draws them with U2.U11.renderIso
      (common.js), which it runs once when the page is built and again inside the kit's own mission box. The new page draws
      its worked examples, checks and mission cases from its data, and draws them again after every answer, so the same
      function runs whenever new content with a symbol arrives. The symbols keep the unit's markup and screen-reader labels.
   2. A model in the reading fits on one screen where it can. Each card's height without its picture is kept in --chrome,
      and unit.css lets the picture give up height first. */
(function(){const U=window.U2&&U2.U11;if(!U||!U.renderIso||typeof MutationObserver==='undefined'||!document.body)return;
  const has=n=>n.nodeType===1&&(n.matches('[data-iso]')||n.querySelector('[data-iso]'));
  new MutationObserver(rs=>{if(rs.some(r=>[...r.addedNodes].some(has)))U.renderIso(document)}).observe(document.body,{childList:true,subtree:true});
})();
(function(){if(typeof ResizeObserver==='undefined')return;
  const fit=card=>{const cv=card.querySelector('[data-sim]>.cv');if(!cv||!card.offsetParent)return;
    const ch=Math.round(card.getBoundingClientRect().height-cv.getBoundingClientRect().height);
    if(ch>0&&card.style.getPropertyValue('--chrome')!==ch+'px')card.style.setProperty('--chrome',ch+'px')};
  const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target.closest('.model')||e.target)));
  const start=()=>document.querySelectorAll('.read .model').forEach(c=>{ro.observe(c);const s=c.querySelector('[data-sim]');s&&ro.observe(s)});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
