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
  const big=a=>{let best=null,ba=0;a.querySelectorAll('canvas,svg,img').forEach(d=>{if(d.closest('button,.ctl,.ui2bar')||(d.parentElement&&d.parentElement.closest('svg')))return;
      const r=R(d),x=r.width*r.height;if(r.height>=100&&x>ba){best=d;ba=x}});return best};
  const isRow=p=>{const c=getComputedStyle(p);return (c.display.includes('flex')&&c.flexDirection.startsWith('row'))||(c.display.includes('grid')&&c.gridTemplateColumns.trim().split(/\s+/).length>1)};
  /* the drawing a model's view controls (zoom, Reset view) act on: the nearest box around the row they came from that holds
     a drawing. It is the stage when it is not the largest drawing (7.1's gas box beside its larger speed graph), and the
     stage then stays inside its column, so the bar goes under that drawing and not under the row of both */
  const viewOf=root=>{const b=[...root.querySelectorAll('button')].find(b=>['zout','zin','view'].includes(role(b))&&!inAns(b,root));if(!b)return null;
    for(let h=b._ui2m&&b._ui2m.isConnected?b._ui2m.parentNode:b.parentElement;h&&h!==root;h=h.parentElement){const d=big(h);if(d)return d}return null};
  const stage=root=>{let best=big(root);if(!best)return null;const v=viewOf(root),vw=!!v&&v!==best;if(vw)best=v;let s=best;
    while(s.parentElement&&s.parentElement!==root&&![...s.parentElement.children].some(c=>c!==s&&flow(c))&&!(vw&&s.parentElement.parentElement!==root&&isRow(s.parentElement.parentElement)))s=s.parentElement;
    s._ui2d=best;return s};
  U2.stageOf=stage;
  /* the bar goes after the stage, or after the box around it when that box is a row (the stage beside a table: 6.1's
     reactions) or too narrow for the bar */
  const place=(root,s,bar)=>{let h=s;s.after(bar);const need=bar.scrollWidth;
    while(h.parentElement&&h.parentElement!==root){const p=h.parentElement,c=getComputedStyle(p),row=isRow(p);
      if(!row&&p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)>=need-1)break;h=p}
    if(bar.previousElementSibling!==h)h.after(bar);return h};
  /* the stage's left and right edges: those of the drawing as it shows, the drawing and the boxes around it as wide as it
     (a 3D view's framed canvas inside a wider box); a drawing from edge to edge of the model (no side inset) gives the bar
     the frame's 16 px inset, as the model's other rows have */
  const edges=(s,root)=>{let x=s._ui2d&&s.contains(s._ui2d)?s._ui2d:s;while(x!==s&&x.parentElement&&x.parentElement!==s&&Math.abs(R(x.parentElement).width-R(x).width)<=2)x=x.parentElement;
    const xr=R(x),q=R(root);let l=xr.left,r=xr.right;if(l<=q.left+2&&r>=q.right-2){l+=16;r-=16}return {l,r,w:r-l}};
  U2.stageEdges=edges;
  /* a stage that is a sticky grid item (a tall picture beside its controls, .tallpic): the bar shares the stage's grid
     cell, starts 8 px under it (measured from the stage's own margin and height: while the stage sticks, where the two
     show says nothing of where they sit) and sticks under it; the stage keeps room for the bar under it, so the two leave
     the screen together */
  const stick=(bar,s,p)=>{const c=getComputedStyle(s),b=bar.style;
    if(c.position==='sticky'&&s.parentElement===p&&getComputedStyle(p).display.includes('grid')){const h=R(s).height;
      b.gridColumn=c.gridColumnStart+' / '+c.gridColumnEnd;b.gridRow=c.gridRowStart+' / '+c.gridRowEnd;b.alignSelf='start';b.position='sticky';
      b.top=Math.round((parseFloat(c.top)||0)+h+8)+'px';b.marginTop=Math.round((parseFloat(c.marginTop)||0)+h+8)+'px';s.style.marginBottom=Math.round(R(bar).height+8)+'px';s._ui2st=1;return true}
    if(b.position==='sticky'){b.gridColumn=b.gridRow=b.alignSelf=b.position=b.top=b.marginTop='';if(s._ui2st){s.style.marginBottom='';s._ui2st=0}}return false};
  const fit=(bar,s,root)=>{const p=bar.parentElement;if(!p||!s.isConnected||!R(s).width)return;const st=stick(bar,s,p),pr=R(p),ps=getComputedStyle(p),sr=R(s),e=edges(s,root);
    bar.style.width=Math.round(e.w)+'px';bar.style.marginLeft=Math.round(e.l-pr.left-parseFloat(ps.borderLeftWidth)-parseFloat(ps.paddingLeft))+'px';if(st)return;
    /* 8 px under the stage, whatever gap the box around it puts between its parts */
    const mt=parseFloat(getComputedStyle(bar).marginTop)||0,d=Math.round(R(bar).top-sr.bottom);if(Math.abs(d-8)>.5)bar.style.marginTop=Math.max(0,Math.round(mt+8-d))+'px'};
  const ROWS='.ctl,.acts,.a3ctl,.steps';
  /* a part of the model's own answer (an answer row, a pick, a task): looked for inside the model only, as an activity's
     models sit in the activity's own task list */
  const ANS='.ans,.ask,.pick,.tasks,.task',inAns=(e,root)=>{const c=e.closest(ANS);return !!c&&c!==root&&root.contains(c)};
  /* where a moved part was, a comment marks it (ui2:N, the part data-ui2from=N): compare.js reads a model's text in the
     model's own order with it */
  let mid=0;const mark=e=>{if(e._ui2m&&e._ui2m.isConnected)return;const id=String(++mid);const m=document.createComment('ui2:'+id);e.before(m);e._ui2m=m;e.dataset.ui2from=id};
  const mine=r=>!U2.BARS||U2.BARS.some(k=>r.dataset.sim===k||r.classList.contains(k));
  function lay(root,force){if(!root.isConnected||!R(root).width||!mine(root))return;root.classList.add('ui2b');
    /* every step and restart button of the model that shows a word shows the house sign, in the bar or not (a sorter's
       "Start again", a worked calculation's "Back" and "Next step"); an answer's own buttons keep their words */
    root.querySelectorAll('button').forEach(b=>{if(inAns(b,root))return;const r=role(b);if(r==='back'||r==='fwd'||r==='reset')sign(b,r)});
    const s=stage(root);if(!s)return;
    let bar=root.querySelector('.ui2bar'),h=s;
    /* a part the bar lets go goes back to the mark it left, never out of the page */
    const back=c=>{if(c._ui2m&&c._ui2m.isConnected)c._ui2m.after(c);else c.remove()};
    /* a button joins the bar only while the row it came from is shown: a model that hides a row of its controls (4.3's
       Lewis builder shows its step row at the Share step only) keeps them hidden; the row's own empty mark (.ui2empty) is
       not the model hiding it */
    const home=b=>b.parentElement===bar?(b._ui2m&&b._ui2m.isConnected?b._ui2m.parentElement:null):b.parentElement;
    const shownHome=b=>{for(let x=home(b);x&&x!==root;x=x.parentElement){if(x.hidden)return false;if(x.classList.contains('ui2empty')){if(x.style.display==='none')return false;continue}if(getComputedStyle(x).display==='none')return false}return true};
    /* a part the bar holds keeps its place while the model shows another word on it (a Play button that reads "Replay"
       once the run is over, a step count that reads something else) */
    const got={};if(bar)[...bar.children].forEach(c=>{const r=c.dataset.ui2==='count'?'k':c.dataset.ui2;if(r&&(r==='k'||!role(c)||role(c)===r)&&(r==='k'||shownHome(c)))got[r]=c});
    /* a playback or view button in a hidden row: its row and the boxes around it are watched, so the bar takes it when the
       model shows it */
    [...root.querySelectorAll('button')].forEach(b=>{const r=role(b);if(!r||got[r])return;if(!shownHome(b)){for(let x=home(b);x&&x!==root;x=x.parentElement)x._ui2h=1;return}
      if(s.contains(b)&&!['zout','zin','view'].includes(r))return;got[r]=b});
    const bars=!!(got.play||got.fwd||got.zout||got.zin||got.view);
    if(bars){const k=got.k||[...root.querySelectorAll('p,span,div')].find(e=>!s.contains(e)&&!e.children.length&&/^Step \d+ of \d+$/.test(T.get.call(e).trim()));if(k)got.k=k;
      if(!bar){bar=document.createElement('div');bar.className='ctl ui2bar'}
      const want=ORDER.filter(r=>got[r]).map(r=>got[r]);
      ORDER.forEach(r=>{const b=got[r];if(!b)return;if(r==='back'||r==='fwd'||r==='reset')sign(b,r);b.dataset.ui2=r==='k'?'count':r});
      const end=want.find(b=>['reset','zout','zin','view'].includes(b.dataset.ui2));want.forEach(b=>b.classList.toggle('ui2end',b===end));
      if(bar.children.length!==want.length||want.some((b,i)=>bar.children[i]!==b)){want.forEach(b=>{if(b.parentElement!==bar){mark(b);for(let x=b.parentElement;x&&x!==root;x=x.parentElement)x._ui2h=1}bar.appendChild(b)});[...bar.children].forEach(c=>{if(!want.includes(c))back(c)})}
      const pv=bar.isConnected&&bar.previousElementSibling;
      h=!force&&pv&&(pv===s||pv.contains(s))?pv:place(root,s,bar)}
    else if(bar){[...bar.children].forEach(back);bar.remove()}
    /* the experiment's control rows that come after the stage go above it, in their order, at each level from the stage
       up to the model (a row beside the stage's box, or after the box that holds it); a row with an answer box stays */
    const RW='.ctl,.acts,.a3ctl',ok=r=>r!==bar&&!r.closest('.ui2bar')&&!inAns(r,root)&&r.querySelector('button,select,input')&&!r.querySelector('input[type=text],input[type=number],input:not([type])');
    const mv=[];for(let x=h;x&&x!==root;x=x.parentElement){let n=x.nextElementSibling;while(n){
      /* a row, or the outermost rows inside a block that follows (1.3's and 1.4's action rows in the readouts' bar) */
      if(n.matches(RW)){if(ok(n))mv.push([n,x])}else n.querySelectorAll(RW).forEach(r=>{const o=r.parentElement.closest(RW);if((!o||!n.contains(o))&&ok(r))mv.push([r,x])});n=n.nextElementSibling}}
    mv.forEach(([r,x])=>{mark(r);x.before(r)});
    /* a group or row the bar has taken every control from (a mark of a moved part in it) and that shows only its label is
       hidden with the label (11.2's "Step" over its step buttons): the buttons in the bar carry their own names */
    const lone=c=>{const k=[...c.children].filter(x=>getComputedStyle(x).display!=='none'&&!x.hidden);return k.length>0&&k.every(x=>x.matches('.lab,label')&&!x.querySelector('input,select,button,textarea'))&&[...c.childNodes].some(n=>n.nodeType===8&&/^ui2:\d+$/.test(n.data))};
    root.querySelectorAll('.grp').forEach(g=>{if(!g.closest('.ui2bar'))g.classList.toggle('ui2empty',lone(g))});
    root.querySelectorAll(ROWS).forEach(c=>{if(c===bar)return;c.classList.toggle('ui2empty',![...c.children].some(x=>getComputedStyle(x).display!=='none'&&!x.hidden)||lone(c))});
    /* a row moved above the stage that the bar has emptied goes back to its mark, so it does not stand first in the model */
    root.querySelectorAll(ROWS).forEach(c=>{if(c!==bar&&c.classList.contains('ui2empty')&&c._ui2m&&c._ui2m.isConnected&&c._ui2m.nextSibling!==c)back(c)});
    if(bar&&bars){fit(bar,s,root);if(s._ui2ro!==bar&&typeof ResizeObserver!=='undefined'){s._ui2ro=bar;new ResizeObserver(()=>fit(bar,s,root)).observe(s)}}}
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
  const mo=new MutationObserver(rs=>{if(busy)return;let k=0;rs.forEach(r=>{if(r.type==='attributes'){if(r.target._ui2h){const t=top(r.target);if(t&&!dirty.has(t))dirty.set(t,false);k=1}return}
    if(r.type!=='childList'||![...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1))return;const t=top(r.target);if(t){if(!dirty.has(t))dirty.set(t,false)}else if([...r.addedNodes].some(x=>x.nodeType===1))all=1;k=1});if(k)kick()});
  const start=()=>{mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});all=1;run()};
  U2.bars=()=>{all=1;run()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
