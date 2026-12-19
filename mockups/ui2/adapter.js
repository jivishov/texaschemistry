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

/* 3. A model's controls in two zones. Its choices and its experiment's buttons stay above the stage; its playback and view
   controls go into one bar right under the stage (.ui2bar): previous step, Play or Pause, next step and the step count
   on the left, in the order of media players; restart, then the 3D view's zoom out, zoom in and Reset view at the right
   end. A model with no playback and no view controls gets no bar; Reset or restart joins the bar only when there is one
   (otherwise it stays with the experiment's buttons). The buttons are the model's own, moved, not copied, so its code
   keeps working on them; a model that draws its controls again (another reaction chosen) has them moved again (an
   observer, as units/3/unit.js does for 3.1). A step or restart button that shows a word ("Step", "Back", "Next step",
   "Start", "Start again") shows the house sign instead and keeps its word as its name and tooltip. The bar takes the
   stage's left and right edges, 8 px under it. A control row left empty by the move is hidden (.ui2empty). The stage is
   the model's largest drawing (a canvas, an svg or a picture, 100 px tall or more, not in a control row) and the box
   around it that holds nothing else in the flow. A model laid out while hidden (a section not shown yet) is laid out
   when it gets its size. U2.BARS, when set, limits this to the models it names (data-sim or a class). */
(function(){const U2=window.U2;if(!U2||typeof document==='undefined'||typeof MutationObserver==='undefined')return;
  U2.BARS=U2.BARS||['conductivity','saltDissolve','massSpec','u5cnt'];
  const T=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
  const svg=(cls,body)=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  const SIGN={back:svg('icf','<rect x="4.6" y="5" width="2.9" height="14" rx="1"/><path d="M19.2 6.3v11.4c0 .8-.9 1.3-1.6.8l-8.3-5.7c-.6-.4-.6-1.3 0-1.7l8.3-5.7c.7-.5 1.6 0 1.6.9z"/>'),
    fwd:svg('icf','<rect x="16.5" y="5" width="2.9" height="14" rx="1"/><path d="M4.8 6.3v11.4c0 .8.9 1.3 1.6.8l8.3-5.7c.6-.4.6-1.3 0-1.7L6.4 5.4c-.7-.5-1.6 0-1.6.9z"/>'),
    reset:svg('icr','<path d="M4.6 14.6a7.9 7.9 0 1 0 1.9-8.3L3.2 9.4"/><path d="M3.2 3.9v5.5h5.5"/>')};
  const word=b=>(b.getAttribute('aria-label')||T.get.call(b)||'').replace(/\s+/g,' ').trim();
  const WORDS=[['back',/^(Previous step|Step back|Back|\u2190 Back|\u25c0)$/],['fwd',/^(Next step|Step forward|Step|Next|Next \u2192|Next step \u2192|Next step \u25b6|\u25b6)$/],
    ['reset',/^(Reset|Start over|Start again|Start|Restart)$/],['zout',/^(Zoom out|\u2212)$/],['zin',/^(Zoom in|\+)$/],['view',/^Reset view$/]];
  const role=b=>{const k=b.dataset.icon||'';if(k==='play'||k==='pause'||b.classList.contains('icpair'))return 'play';
    if(k==='step-back')return 'back';if(k==='step-forward')return 'fwd';if(/^(reset|start-over|start-again|start|restart)$/.test(k))return 'reset';
    const w=word(b);for(const [r,re] of WORDS)if(re.test(w))return r;return null};
  /* a word button as a sign: the word stays its text for the model (read and written through textContent), its name and
     its tooltip */
  const sign=(b,k)=>{if(b._ui2s||b.classList.contains('icb')||b.classList.contains('icstep'))return;b._ui2s=1;let w=T.get.call(b).replace(/\s+/g,' ').trim();
    const draw=()=>{T.set.call(b,'');b.insertAdjacentHTML('beforeend',SIGN[k]);b.setAttribute('aria-label',w);b.title=w;b.classList.add(k==='reset'?'icb':'icstep');b.dataset.icon=k==='back'?'step-back':k==='fwd'?'step-forward':w.toLowerCase().replace(/\s+/g,'-')};
    Object.defineProperty(b,'textContent',{configurable:true,get(){return w},set(v){w=String(v).replace(/\s+/g,' ').trim();draw()}});draw()};
  const ORDER=['back','play','fwd','k','reset','zout','zin','view'];
  const R=e=>e.getBoundingClientRect(),flow=e=>{const c=getComputedStyle(e);return c.display!=='none'&&!['absolute','fixed'].includes(c.position)&&R(e).height>0};
  const stage=root=>{let best=null,ba=0;root.querySelectorAll('canvas,svg,img').forEach(d=>{if(d.closest('button,.ctl,.ui2bar')||(d.parentElement&&d.parentElement.closest('svg')))return;
      const r=R(d),a=r.width*r.height;if(r.height>=100&&a>ba){best=d;ba=a}});
    if(!best)return null;let s=best;
    while(s.parentElement&&s.parentElement!==root&&![...s.parentElement.children].some(c=>c!==s&&flow(c)))s=s.parentElement;
    return s};
  U2.stageOf=stage;
  /* the bar goes after the stage, or after the box around it when that box is a row (the stage beside a table: 6.1's
     reactions) or too narrow for the bar */
  const place=(root,s,bar)=>{let h=s;s.after(bar);const need=bar.scrollWidth;
    while(h.parentElement&&h.parentElement!==root){const p=h.parentElement,c=getComputedStyle(p),row=(c.display.includes('flex')&&c.flexDirection.startsWith('row'))||(c.display.includes('grid')&&c.gridTemplateColumns.trim().split(/\s+/).length>1);
      if(!row&&p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)>=need-1)break;h=p}
    if(bar.previousElementSibling!==h)h.after(bar);return h};
  const fit=(bar,s)=>{const p=bar.parentElement;if(!p||!s.isConnected)return;const pr=R(p),ps=getComputedStyle(p),sr=R(s);if(!sr.width)return;
    bar.style.width=Math.round(sr.width)+'px';bar.style.marginLeft=Math.round(sr.left-pr.left-parseFloat(ps.borderLeftWidth)-parseFloat(ps.paddingLeft))+'px';
    /* 8 px under the stage, whatever gap the box around it puts between its parts */
    const mt=parseFloat(getComputedStyle(bar).marginTop)||0,d=Math.round(R(bar).top-sr.bottom);if(Math.abs(d-8)>.5)bar.style.marginTop=Math.max(0,Math.round(mt+8-d))+'px'};
  const ROWS='.ctl,.acts,.a3ctl,.steps';
  /* where a moved part was, a comment marks it (ui2:N, the part data-ui2from=N): compare.js reads a model's text in the
     model's own order with it */
  let mid=0;const mark=e=>{if(e._ui2m&&e._ui2m.isConnected)return;const id=String(++mid);const m=document.createComment('ui2:'+id);e.before(m);e._ui2m=m;e.dataset.ui2from=id};
  const mine=r=>!U2.BARS||U2.BARS.some(k=>r.dataset.sim===k||r.classList.contains(k));
  function lay(root,force){if(!root.isConnected||!R(root).width||!mine(root))return;root.classList.add('ui2b');
    const s=stage(root);if(!s)return;
    const got={};[...root.querySelectorAll('button')].forEach(b=>{const r=role(b);if(!r||got[r])return;
      if(s.contains(b)&&!['zout','zin','view'].includes(r))return;got[r]=b});
    const bars=!!(got.play||got.fwd||got.zout||got.zin||got.view);
    let bar=root.querySelector('.ui2bar'),h=s;
    if(bars){const k=[...root.querySelectorAll('p,span,div')].find(e=>!s.contains(e)&&!e.children.length&&/^Step \d+ of \d+$/.test(T.get.call(e).trim()));if(k)got.k=k;
      if(!bar){bar=document.createElement('div');bar.className='ctl ui2bar'}
      const want=ORDER.filter(r=>got[r]).map(r=>got[r]);
      ORDER.forEach(r=>{const b=got[r];if(!b)return;if(r==='back'||r==='fwd'||r==='reset')sign(b,r);b.dataset.ui2=r==='k'?'count':r});
      const end=want.find(b=>['reset','zout','zin','view'].includes(b.dataset.ui2));want.forEach(b=>b.classList.toggle('ui2end',b===end));
      if(bar.children.length!==want.length||want.some((b,i)=>bar.children[i]!==b)){want.forEach(b=>{if(b.parentElement!==bar)mark(b);bar.appendChild(b)});[...bar.children].forEach(c=>{if(!want.includes(c))c.remove()})}
      const pv=bar.isConnected&&bar.previousElementSibling;
      h=!force&&pv&&(pv===s||pv.contains(s))?pv:place(root,s,bar)}
    else if(bar)bar.remove();
    /* the experiment's control rows that come after the stage go above it, in their order */
    let n=h.nextElementSibling;const mv=[];while(n){if(n!==bar&&n.matches('.ctl,.acts')&&n.querySelector('button,select,input')&&!n.querySelector('input[type=text],input[type=number],input:not([type])'))mv.push(n);n=n.nextElementSibling}
    mv.forEach(r=>{mark(r);h.before(r)});
    root.querySelectorAll(ROWS).forEach(c=>{if(c===bar)return;c.classList.toggle('ui2empty',![...c.children].some(x=>getComputedStyle(x).display!=='none'&&!x.hidden))});
    if(bar&&bars){fit(bar,s);if(s._ui2ro!==bar&&typeof ResizeObserver!=='undefined'){s._ui2ro=bar;new ResizeObserver(()=>fit(bar,s)).observe(s)}}}
  /* which models to lay out again: the one a part was added to or taken from (a readout's new text is not one), every one
     when a change was made outside them (a case or an activity drawn), one that got its size or changed its width (shown,
     or the window resized: placed again) */
  const top=e=>{let r=null;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(x.matches('[data-sim],.sim'))r=x;return r};
  const roots=()=>[...document.querySelectorAll('[data-sim],.sim')].filter(e=>!e.parentElement.closest('[data-sim],.sim'));
  const dirty=new Map();let all=0,q=0,busy=0;
  const ro=typeof ResizeObserver!=='undefined'&&new ResizeObserver(es=>{es.forEach(e=>{const r=e.target,w=Math.round(e.contentRect.width);if(r._ui2w!==w){dirty.set(r,dirty.get(r)||r._ui2w>0);r._ui2w=w}});kick()});
  const run=()=>{q=0;busy=1;try{const list=all?roots():[...dirty.keys()];const f=new Map(dirty);all=0;dirty.clear();
      list.forEach(r=>{if(ro&&!r._ui2o){r._ui2o=1;ro.observe(r)}try{lay(r,!!f.get(r))}catch(e){}})}finally{busy=0;mo.takeRecords()}};
  const kick=()=>{if(!q)q=requestAnimationFrame(run)};
  const mo=new MutationObserver(rs=>{if(busy)return;let k=0;rs.forEach(r=>{if(r.type!=='childList'||![...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1))return;const t=top(r.target);if(t){if(!dirty.has(t))dirty.set(t,false)}else if([...r.addedNodes].some(x=>x.nodeType===1))all=1;k=1});if(k)kick()});
  const start=()=>{mo.observe(document.body,{childList:true,subtree:true});all=1;run()};
  U2.bars=()=>{all=1;run()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
