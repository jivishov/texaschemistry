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
   is the models' other word for Reset and takes the same icon. A step button, a model's plain triangle with a name of its
   own ("Previous step", "Step forward"), takes the step sign of media players, a triangle against a bar, so it no longer
   looks like Play; its name and tooltip stay the model's, and its textContent still reads and writes the model's triangle.
   Every other button keeps its text: there is no icon for "+1.00 mL" that every student reads the same way. U2.iconBtn(button) does the same for a button made
   another way; app.js runs it over each model after mounting, over models in a case's evidence and over an activity as
   they are drawn. */
(function(){const U2=window.U2;if(!U2||!U2.btn)return;
  const svg=(cls,body)=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const back=svg('icr','<path d="M4.6 14.6a7.9 7.9 0 1 0 1.9-8.3L3.2 9.4"/><path d="M3.2 3.9v5.5h5.5"/>');
  const ICONS={Play:svg('icf','<path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/>'),
    Pause:svg('icf','<rect x="6" y="4.5" width="4.4" height="15" rx="1.3"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.3"/>'),
    Reset:back,'Start over':back};
  const STEP={'\u25c0':svg('icf','<rect x="4.6" y="5" width="2.9" height="14" rx="1"/><path d="M19.2 6.3v11.4c0 .8-.9 1.3-1.6.8l-8.3-5.7c-.6-.4-.6-1.3 0-1.7l8.3-5.7c.7-.5 1.6 0 1.6.9z"/>'),
    '\u25b6':svg('icf','<rect x="16.5" y="5" width="2.9" height="14" rx="1"/><path d="M4.8 6.3v11.4c0 .8.9 1.3 1.6.8l8.3-5.7c.6-.4.6-1.3 0-1.7L6.4 5.4c-.7-.5-1.6 0-1.6.9z"/>')};
  const T=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
  const label=b=>b.getAttribute('aria-label');
  /* paint keeps the name and tooltip the model gave the button, if any, and plain gives them back; a button that shows its
     word already only takes the new word */
  const put=(b,n,v)=>v==null?b.removeAttribute(n):b.setAttribute(n,v);
  function paint(b,k){if(!b.classList.contains('icb'))b._own=[b.getAttribute('aria-label'),b.getAttribute('title')];
    T.set.call(b,'');b.insertAdjacentHTML('beforeend',ICONS[k]);b.setAttribute('aria-label',k);b.title=k;b.classList.add('icb');b.dataset.icon=k.toLowerCase().replace(/\s+/g,'-')}
  function plain(b,v){if(b.classList.contains('icb')){const o=b._own||[null,null];b.classList.remove('icb');put(b,'aria-label',o[0]);put(b,'title',o[1]);delete b.dataset.icon}T.set.call(b,v)}
  /* A button that holds both of its words, one span each, and shows one by hiding the other (Unit 7's gas boxes: Play and
     Pause in .gbrp, the hidden one .off): each span shows its own icon instead of its word, and the button takes the shown
     word as its name and tooltip whenever the model switches. Its text still reads both words, as the model wrote them. */
  const pair=b=>{const sp=[...b.querySelectorAll('.gbrp>span')];if(sp.length!==2||!sp.every(x=>ICONS[T.get.call(x).trim()]))return false;b._icb=1;
    const words=sp.map(x=>T.get.call(x).trim()),text=T.get.call(b);
    sp.forEach((x,i)=>{T.set.call(x,'');x.insertAdjacentHTML('beforeend',ICONS[words[i]])});
    Object.defineProperty(b,'textContent',{configurable:true,get(){return text},set(v){T.set.call(b,v)}});
    const name=()=>{const i=sp.findIndex(x=>!x.classList.contains('off'));const k=words[i<0?0:i];
      if(label(b)!==k){b.setAttribute('aria-label',k);b.title=k;b.dataset.icon=k.toLowerCase().replace(/\s+/g,'-')}};
    b.classList.add('icb','icpair');name();
    if(typeof MutationObserver!=='undefined')new MutationObserver(name).observe(b,{subtree:true,attributes:true,attributeFilter:['class']});
    return true};
  /* a plain-text button keeps its word until the model sets it to one of these (Unit 4's "Freeze" becomes "Pause" while
     the ice grows): then the icon, and its own word again when the model sets that */
  const watch=b=>{b._icb=1;Object.defineProperty(b,'textContent',{configurable:true,get(){return b.classList.contains('icb')?label(b):T.get.call(b)},
      set(v){const k=String(v).trim();if(ICONS[k])paint(b,k);else plain(b,v)}})};
  /* a step button: the model's triangle stays its text (read and written through textContent), the sign is drawn */
  const step=(b,k)=>{b._icb=1;let g=k;const draw=()=>{T.set.call(b,'');b.insertAdjacentHTML('beforeend',STEP[g]);b.classList.add('icstep');b.dataset.icon=g==='\u25c0'?'step-back':'step-forward'};
    Object.defineProperty(b,'textContent',{configurable:true,get(){return g==null?T.get.call(b):g},
      set(v){const s=String(v).trim();if(STEP[s]){g=s;draw()}else{g=null;b.classList.remove('icstep');delete b.dataset.icon;T.set.call(b,v)}}});draw()};
  U2.iconBtn=b=>{if(!b||b._icb||b.tagName!=='BUTTON')return b;if(b.querySelector('.gbrp')&&pair(b))return b;const k=T.get.call(b).trim();
    /* a triangle is made by U2.btn before the model names it: it is looked at again once the model's code has run (a
       microtask), and by the pass after mounting; a model that makes its scene again (another reaction chosen) names its
       new buttons in the same run */
    if(STEP[k]&&!b.children.length){if(b.getAttribute('aria-label'))step(b,k);
      else queueMicrotask(()=>{const g=T.get.call(b).trim();if(!b._icb&&STEP[g]&&!b.children.length&&b.getAttribute('aria-label'))step(b,g)});return b}
    if(!ICONS[k]){if(!b.children.length)watch(b);return b}
    watch(b);paint(b,k);return b};
  const btn=U2.btn;U2.btn=function(){return U2.iconBtn(btn.apply(this,arguments))};
})();
