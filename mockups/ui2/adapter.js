/* Loaded after the kit's modules and before the unit's simulations.
   1. Readouts keep their subscripts. The kit's readout keeps its height with r.hold(texts), which measures by writing plain
   text into the value and writing the value's text back. A value that has been set as markup (H<sub>2</sub>O) comes back as
   "H2O" whenever the row changes width. The new pages show a section at a time, so every row changes width after its
   simulation is made. U2.holdHtml, from the kit's markup module, measures with markup and puts the markup back, so readouts
   hold their height through it. */
(function(){const U2=window.U2;if(!U2||!U2.ro||!U2.holdHtml)return;
  const ro=U2.ro;U2.ro=function(){const r=ro.apply(this,arguments);r.hold=texts=>U2.holdHtml(r,texts);return r}})();

/* 2. Play, Pause and Reset are icons. The models make their buttons with U2.btn(label) and switch Play to Pause by setting
   the button's textContent. A button whose label is one of these words gets the icon instead, and keeps the word as its
   name (aria-label) and tooltip (title). Its textContent still reads and writes the word, so a model that sets
   textContent='Pause' gets the Pause icon, and one that sets any other label gets that label as text again. "Start over"
   is the models' other word for Reset and takes the same icon. Every other button keeps its text: there is no icon for
   "Next step" or "+1.00 mL" that every student reads the same way. U2.iconBtn(button) does the same for a button made
   another way; app.js runs it over each model after mounting. */
(function(){const U2=window.U2;if(!U2||!U2.btn)return;
  const svg=(cls,body)=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const back=svg('icr','<path d="M4.6 14.6a7.9 7.9 0 1 0 1.9-8.3L3.2 9.4"/><path d="M3.2 3.9v5.5h5.5"/>');
  const ICONS={Play:svg('icf','<path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/>'),
    Pause:svg('icf','<rect x="6" y="4.5" width="4.4" height="15" rx="1.3"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.3"/>'),
    Reset:back,'Start over':back};
  const T=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
  const label=b=>b.getAttribute('aria-label');
  function paint(b,k){T.set.call(b,'');b.insertAdjacentHTML('beforeend',ICONS[k]);b.setAttribute('aria-label',k);b.title=k;b.classList.add('icb');b.dataset.icon=k.toLowerCase().replace(/\s+/g,'-')}
  function plain(b,v){b.classList.remove('icb');b.removeAttribute('aria-label');b.removeAttribute('title');delete b.dataset.icon;T.set.call(b,v)}
  U2.iconBtn=b=>{if(!b||b._icb||b.tagName!=='BUTTON')return b;const k=T.get.call(b).trim();if(!ICONS[k])return b;b._icb=1;
    Object.defineProperty(b,'textContent',{configurable:true,get(){return b.classList.contains('icb')?label(b):T.get.call(b)},
      set(v){const k=String(v).trim();if(ICONS[k])paint(b,k);else plain(b,v)}});
    paint(b,k);return b};
  const btn=U2.btn;U2.btn=function(){return U2.iconBtn(btn.apply(this,arguments))};
})();
