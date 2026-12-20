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
    ['undo',/^Undo\b/],['reset',/^(Reset|Start over|Start again|Start|Restart)$/],['zout',/^(Zoom out|\u2212)$/],['zin',/^(Zoom in|\+)$/],['view',/^Reset view$/]];
  const role=b=>{const k=b.dataset.icon||'';if(k==='play'||k==='pause'||b.classList.contains('icpair'))return 'play';
    if(k==='step-back')return 'back';if(k==='step-forward')return 'fwd';if(/^(reset|start-over|start-again|start|restart)$/.test(k))return 'reset';
    const w=word(b);for(const [r,re] of WORDS)if(re.test(w))return r;return null};
  /* a word button as a sign: the word stays its text for the model (read and written through textContent), its name and
     its tooltip */
  const sign=(b,k)=>{if(b._ui2s||b.classList.contains('icb')||b.classList.contains('icstep'))return;b._ui2s=1;let w=T.get.call(b).replace(/\s+/g,' ').trim();
    const draw=()=>{T.set.call(b,'');b.insertAdjacentHTML('beforeend',SIGN[k]);b.setAttribute('aria-label',w);b.title=w;b.classList.add(k==='reset'?'icb':'icstep');b.dataset.icon=k==='back'?'step-back':k==='fwd'?'step-forward':w.toLowerCase().replace(/\s+/g,'-')};
    Object.defineProperty(b,'textContent',{configurable:true,get(){return w},set(v){w=String(v).replace(/\s+/g,' ').trim();draw()}});draw()};
  const ORDER=['back','play','fwd','k','undo','reset','zout','zin','view'],END=['undo','reset','zout','zin','view'];
  /* a step or restart button whose word the model or the text around it names keeps its word (6.5's message "Then press
     Next step"): the model's text and the text of the section, task or case it stands in (buttons left out), and the
     model's script strings, which hold the messages of its other states (the word counts there with another word beside
     it in the same string, so the button's own label is not one). A one-word label ("Step",
     "Start") counts only after press, click, tap, use or choose, or in quotes. */
  const core=w=>w.replace(/[\u2190\u2192\u25b6\u25c0\u25ba]/g,'').replace(/\s+/g,' ').trim();
  /* the model's own strings, one per line: the code from its U2.<name>=function to the next model's (the whole page's
     scripts for a model made otherwise), comments left out, a button's label inside a string of markup left out (it is that
     button, not a mention of it), inline tags dropped, other tags a break */
  let JS=null;const SRC={};const src=root=>{const k=root.dataset.sim||(root.querySelector('[data-sim]')||{dataset:{}}).dataset.sim||'';if(SRC[k]!=null)return SRC[k];
    if(JS==null)JS=[...document.scripts].map(x=>x.text).join('\n').replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[\s;{}(),])\/\/[^\n]*/g,'$1');
    let t=JS;if(k){const d=/\bU2\.(\w+)\s*=\s*function\b/g,at=[];let x;while((x=d.exec(JS)))at.push([x[1],x.index]);const i=at.findIndex(a=>a[0]===k);if(i>=0)t=JS.slice(at[i][1],i+1<at.length?at[i+1][1]:JS.length)}
    const o=[],re=/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g;let m;
    while((m=re.exec(t)))o.push(m[0].slice(1,-1).replace(/<button\b[^>]*>[\s\S]*?<\/button>/g,' | ').replace(/<\/?(?:b|i|em|strong|span|code|kbd|q|mark|sub|sup)\b[^>]*>/g,'').replace(/<[^>]*>/g,' | ').replace(/\n/g,' '));return SRC[k]=o.join('\n|\n')};
  const txt=e=>{let t='';const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('button,script,style')?2:1});while(w.nextNode())t+=w.currentNode.data+' ';return t.replace(/\s+/g,' ')};
  const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const named=(w,root)=>{const c=core(w);if(!c)return false;const one=!/\s/.test(c),e=esc(c),cue='(?:press|click|tap|hit|use|choose|select|pick)\\s+[\'"\u2018\u201c]?';
    const inText=new RegExp(one?`(?:\\b${cue}${e}\\b|[\'"\u2018\u201c]${e}[\'"\u2019\u201d])`:`(?<![\\w-])${e}(?![\\w-])`,one?'i':'');
    const ctx=root.closest('section,.task,.casecard,.acthost,article')||root;if(inText.test(txt(ctx)))return true;
    const inSrc=new RegExp(one?`\\b${cue}${e}\\b`:`(?:[A-Za-z][,.;:!?]?[ \\t]+${e}(?![\\w-])|(?<![\\w-])${e}[ \\t]+[a-z])`,one?'i':'');return inSrc.test(src(root))};
  U2.named=named;
  /* how a step, restart or undo button shows: its word when the text names it (.ui2word) or when it is the forward step of
     a model with no Play (the step-through's main action: filled, its word, .ui2pri; a triangle shows its name beside its
     sign); the house sign otherwise. An undo keeps its word. */
  const dress=(b,r,root,pri)=>{if(r==='undo'){b.classList.add('ui2word');return}if(r!=='back'&&r!=='fwd'&&r!=='reset')return;
    const w0=b._ui2s?b.getAttribute('aria-label')||'':word(b);
    if(r==='fwd'&&pri){b.classList.add('ui2pri');if(!b.classList.contains('icstep')&&!b._ui2s&&named(w0,root))b.classList.add('ui2word');return}
    if(!b._ui2s&&!b.classList.contains('icb')&&!b.classList.contains('icstep')&&named(w0,root)){b.classList.add('ui2word');return}
    if(!b.classList.contains('ui2word'))sign(b,r)};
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
  /* a stage beside one column in a flex row (4.4's drawing and its readouts): the row keeps its two columns and the bar
     goes under the stage in the stage's column, the side column spanning both (.ui2side: a grid of the two widths the
     row gave, the stage held at the width it had: the kit's width cap by its box would narrow it in the grid's column;
     a taller side column lengthens the bar's row, not the stage). The bar follows the side column in the
     page, so Tab goes from the stage to the side column to the bar, as they show. Undone before each new placing, so
     the row is measured as the model made it. Not in a fold (an honors box), for the reason the cap gives (below) */
  const SIDE=['display','gridTemplateColumns','gridTemplateRows','columnGap','rowGap','alignItems','gridColumn','gridRow','width','maxWidth','alignSelf'];
  /* a bar taken down gives back the room a sticky stage kept for it */
  const unst=s=>{if(s&&s._ui2st){s.style.marginBottom='';s._ui2st=0}};
  const unside=bar=>{const k=bar._ui2side;if(!k)return;bar._ui2side=null;k.p.classList.remove('ui2side');
    [[k.p,k.ps],[k.h,k.hs],[k.o,k.os]].forEach(([e,v])=>SIDE.forEach((n,i)=>{e.style[n]=v[i]}))};
  const side=(p,h,bar,need)=>{const c=getComputedStyle(p);if(p.closest('details')||!c.display.includes('flex')||!c.flexDirection.startsWith('row')||c.flexWrap!=='nowrap')return false;
    bar.remove();const k=[...p.children].filter(flow),o=k[1],a=R(h),b=o&&R(o);
    if(k.length!==2||k[0]!==h||b.left<a.right-1||a.width<need-1||Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<20){h.after(bar);return false}
    const save=e=>SIDE.map(n=>e.style[n]);bar._ui2side={p,h,o,ps:save(p),hs:save(h),os:save(o)};
    const pl=R(p).left+parseFloat(c.borderLeftWidth)+parseFloat(c.paddingLeft),hr=a.right+parseFloat(getComputedStyle(h).marginRight);
    const gap=Math.max(0,Math.round(b.left-parseFloat(getComputedStyle(o).marginLeft)-hr));
    p.classList.add('ui2side');Object.assign(p.style,{display:'grid',gridTemplateColumns:Math.round(hr-pl)+'px minmax(0,1fr)',gridTemplateRows:'auto 1fr',columnGap:gap+'px',rowGap:'0px',alignItems:'start'});
    Object.assign(h.style,{gridColumn:'1',gridRow:'1',width:Math.round(a.width)+'px',maxWidth:'none',alignSelf:'start'});Object.assign(o.style,{gridColumn:'2',gridRow:'1 / span 2',alignSelf:'stretch'});
    o.after(bar);bar.style.gridColumn='1';bar.style.gridRow='2';return true};
  const place=(root,s,bar)=>{uncap(s);unside(bar);bar.style.gridColumn=bar.style.gridRow='';let h=s;s.after(bar);const need=bar.scrollWidth;
    while(h.parentElement&&h.parentElement!==root){const p=h.parentElement,c=getComputedStyle(p),row=isRow(p);
      if(row&&side(p,h,bar,need))return p;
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
  /* the height rule: a model that the round's layout puts past the screen under the top bar (the bar's own row, the house
     sizes) gives that height back from its stage, by at most the bar's row and 24 px (24 px with no bar), so a model that
     fitted the screen still does. The stage keeps its width and gives the height alone (.ui2cap): a drawing that fills its
     box draws itself again in the box it is given, and no model meets its own narrow layout (4.4 draws another shape under
     480 px, and the kit's width cap by the screen's height then keeps it there). A drawing that does not fit the shorter
     box (a picture with its own shape) makes the stage keep its shape instead, narrower and centred. A model that answers
     the cap by changing its own layout (it gives the stage another shape, or other classes) loses that cap at this window size,
     its stage held at the width it had. Measured again at each pass from the stage's own size. A tall picture beside its
     controls has its own cap (kit.css). A model in a fold (an honors box) gets no cap: it is drawn while the fold is shut, at
     a size it never shows at, and draws again only once it is on screen, so a size measured before that does not hold
     (4.4's last domain model, capped and then held at its unseen width, grew by 92 px when opened). */
  const roomH=()=>innerHeight-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar'))||0);
  const sig=s=>s.style.aspectRatio+'|'+[...s.classList].filter(c=>!/^ui2/.test(c)).join(' ');
  const uncap=s=>{const c=s._ui2cap,st=s.style;if(!c)return null;[st.width,st.height,st.marginLeft,st.marginRight]=c.saved;s._ui2cap=null;s.classList.remove('ui2cap');return c};
  const cap=(root,s,bar)=>{const st=s.style,key=innerWidth+'x'+innerHeight,moved=s._ui2cap&&s._ui2cap.key===key&&s._ui2cap.sig!==sig(s),c=uncap(s);
    if(c&&moved){if(!s._ui2no||s._ui2no.key!==key)s._ui2no={key,m:{}};s._ui2no.m[c.mode]=1;
      if(R(s).width<c.w0-2&&!s._ui2pin){s._ui2pin={key,old:st.width};st.width=Math.round(c.w0)+'px'}}
    if(s._ui2pin&&s._ui2pin.key!==key){st.width=s._ui2pin.old;s._ui2pin=null}
    if(s._ui2st||s.closest('details'))return;const room=roomH(),over=Math.ceil(R(root).height-room),q=R(s);
    const most=(bar&&bar.isConnected&&R(bar).height?R(bar).height+8:0)+24;if(over<=0||over>most||q.height<100||q.height-over<.6*q.height)return;
    /* a drawing from edge to edge of the model that keeps its shape comes inside the frame's 16 px inset, as the model's
       other parts are, never part way */
    const rr=R(root),full=q.left<=rr.left+2&&q.right>=rr.right-2;
    const no=s._ui2no&&s._ui2no.key===key?s._ui2no.m:{},saved=[st.width,st.height,st.marginLeft,st.marginRight],h=Math.floor(q.height-over);
    for(const mode of['h','p']){if(no[mode])continue;
      if(mode==='p'){let w=Math.floor(q.width*h/q.height),hh=h;if(full&&w>rr.width-32){w=Math.floor(rr.width-32);hh=Math.floor(w*q.height/q.width)}
        st.width=w+'px';st.height=hh+'px';st.marginLeft=st.marginRight='auto'}else{st.width=Math.round(q.width)+'px';st.height=h+'px'}
      const r=R(s);if([...s.querySelectorAll('canvas,svg,img')].some(x=>{const b=R(x);return b.height>0&&(b.bottom>r.bottom+2||b.right>r.right+2)})){[st.width,st.height,st.marginLeft,st.marginRight]=saved;continue}
      s.classList.add('ui2cap');s._ui2h=1;s._ui2cap={saved,key,mode,w0:q.width,sig:sig(s)};return}};
  const ROWS='.ctl,.acts,.a3ctl,.steps';
  /* a part of the model's own answer (an answer row, a pick, a task): looked for inside the model only, as an activity's
     models sit in the activity's own task list */
  const ANS='.ans,.ask,.pick,.tasks,.task',inAns=(e,root)=>{const c=e.closest(ANS);return !!c&&c!==root&&root.contains(c)};
  /* where a moved part was, a comment marks it (ui2:N, the part data-ui2from=N): compare.js reads a model's text in the
     model's own order with it */
  let mid=0;const mark=e=>{if(e._ui2m&&e._ui2m.isConnected)return;const id=String(++mid);const m=document.createComment('ui2:'+id);e.before(m);e._ui2m=m;e.dataset.ui2from=id};
  const mine=r=>!U2.BARS||U2.BARS.some(k=>r.dataset.sim===k||r.classList.contains(k));
  /* the setup zone is one wrapping row. A control row that holds one button only, right after another control row, joins
     that row at its end (1.4's "Measure again"; .ui2join, with a mark), and goes back while the model hides its own row or
     puts more in it. A wrapped row does not end with a lone button: the part before it goes down with it, when the two fit
     on one line (2.3's "Show the average"; the part ending the line above takes the line's free room as its margin,
     .ui2wrapfix, measured again at each pass). A grid of buttons is the model's own (2.5's wide action buttons) */
  const tidy=(root,back)=>{const RW='.ctl,.acts,.a3ctl',row=c=>!c.classList.contains('ui2bar')&&!c.closest('.ui2bar')&&!inAns(c,root);
    const own=c=>{const o=c.classList.contains('ui2empty');if(o)c.classList.remove('ui2empty');const v=!c.hidden&&getComputedStyle(c).display!=='none'&&![...c.children].some(flow);if(o)c.classList.add('ui2empty');return v};
    root.querySelectorAll('.ui2join').forEach(b=>{const c=b._ui2home;if(c&&c.isConnected&&own(c))return;b.classList.remove('ui2join');if(b._ui2m&&b._ui2m.isConnected)back(b);if(c)c.classList.remove('ui2empty')});
    root.querySelectorAll(RW).forEach(c=>{if(!row(c)||!flow(c))return;const k=[...c.children].filter(flow);if(k.length!==1||!k[0].matches('button'))return;
      let p=c.previousElementSibling;while(p&&!flow(p))p=p.previousElementSibling;if(!p||!p.matches(RW)||!row(p)||!isRow(p))return;
      const b=k[0];mark(b);b._ui2home=c;b.classList.add('ui2join');p.appendChild(b);c.classList.add('ui2empty')});
    root.querySelectorAll('.ui2wrapfix').forEach(e=>{e.style.marginRight=e._ui2mr||'';e.classList.remove('ui2wrapfix')});
    root.querySelectorAll(RW).forEach(c=>{if(!row(c)||!flow(c))return;const k=[...c.children].filter(flow),cs0=getComputedStyle(c);if(k.length<3||!cs0.display.includes('flex')||cs0.flexWrap==='nowrap')return;const L=[];
      k.forEach(x=>{const q=R(x),l=L.find(l=>Math.abs(l.t-q.top)<q.height/2);if(l)l.k.push(x);else L.push({t:q.top,k:[x]})});if(L.length<2)return;
      const a=L[L.length-1].k,z=L[L.length-2].k;if(a.length!==1||!a[0].matches('button')||z.length<2)return;
      const m=z[z.length-1],e=z[z.length-2],cs=getComputedStyle(c),gap=parseFloat(cs.columnGap)||0,cw=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      if(R(m).width+gap+R(a[0]).width>cw)return;e._ui2mr=e.style.marginRight;e.classList.add('ui2wrapfix');
      e.style.marginRight=Math.max(0,Math.floor(R(c).right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth)-R(e).right))+'px'})};
  /* restart at the right end of its row, in the bar or not, in a model with a stage or without one (a sorter): outside the
     bar the restart, or the group that holds it, goes last in the row that holds the model's other controls next to it
     (moved, with a mark) and takes the row's free room (.ui2rend); a restart alone in its row goes to that row's right end */
  const rend=root=>root.querySelectorAll('button').forEach(b=>{if(role(b)!=='reset'||inAns(b,root)||b.closest('.ui2bar'))return;let it=b,row=null;
    for(let p=b.parentElement;p&&p!==root;it=p,p=p.parentElement)if(isRow(p)&&[...p.querySelectorAll('button,select,input')].some(c=>!it.contains(c)&&flow(c))){row=p;break}
    if(!row){it=b;for(let p=b.parentElement;p&&p!==root;it=p,p=p.parentElement)if(isRow(p)){row=p;break}}
    if(!row)return;const k=[...row.children];if(k.slice(k.indexOf(it)+1).some(flow)){mark(it);row.appendChild(it)}it.classList.add('ui2rend')});
  /* the row a model's step buttons stand in with its step segments: a segmented group labelled Step, or one whose segments
     are numbered (4.4's "Step" 1 · Count, 2 · Spread ...); a button in the bar counts where its mark is */
  const segRow=(root,got)=>{for(const b of [got.back,got.play,got.fwd]){if(!b)continue;
      const h=b.parentElement&&b.parentElement.classList.contains('ui2bar')?(b._ui2m&&b._ui2m.isConnected?b._ui2m.parentElement:null):b.parentElement;
      const row=h&&h.closest('.ctl,.acts,.a3ctl,.steps');if(!row||!root.contains(row)||row.classList.contains('ui2bar'))continue;
      const sg=[...row.querySelectorAll('.seg')].some(g=>{const bs=[...g.querySelectorAll('button')];if(bs.length<2||bs.some(x=>role(x)))return false;
        const l=g.closest('.grp'),lab=l&&l.querySelector('.lab');return (!!lab&&/^steps?\b/i.test(T.get.call(lab).trim()))||bs.every(x=>/^\d+\s*(?:\u00b7|[.:)]\s+\D)/.test(word(x)))});
      if(sg)return row}return null};
  /* the stepping row's order: the segments first, then back, Play and forward, side by side (one order everywhere) */
  /* back, Play and forward right after the step segments, in that order, held together (.ui2tri): a row too wide for one line
     wraps them as one piece, never one of them away from the other two */
  const segOrder=(root,got)=>{const sr=segRow(root,got);if(!sr)return null;const at=[...sr.children].filter(c=>c.matches('.seg')||c.querySelector('.seg')).pop();
    let w=sr.querySelector(':scope>.ui2tri');const bs=[got.back,got.play,got.fwd].filter(b=>b&&(b.parentElement===sr||(w&&b.parentElement===w)));
    if(at&&bs.length){if(!w){w=document.createElement('span');w.className='ui2tri'}if(at.nextElementSibling!==w)at.after(w);
      bs.forEach((b,i)=>{if(b.parentElement!==w)mark(b);if(w.children[i]!==b)w.insertBefore(b,w.children[i]||null)})}return sr};
  /* the width a row needs with its parts side by side on one line */
  const one=r=>{const c=getComputedStyle(r),g=parseFloat(c.columnGap)||0,k=[...r.children].filter(flow);
    return k.reduce((a,x)=>{const xc=getComputedStyle(x);return a+R(x).width+(parseFloat(xc.marginLeft)||0)+(parseFloat(xc.marginRight)||0)},0)+g*Math.max(0,k.length-1)+parseFloat(c.paddingLeft)+parseFloat(c.paddingRight)};
  /* a stepping row put back where the model put it */
  const unsteps=(r,s)=>{r.classList.remove('ui2steps');unside(r);['width','marginLeft','marginTop','gridColumn','gridRow','alignSelf','position','top'].forEach(k=>{r.style[k]=''});
    if(s&&s._ui2st){s.style.marginBottom='';s._ui2st=0}if(r._ui2m&&r._ui2m.isConnected)r._ui2m.after(r)};
  function lay(root,force){if(!root.isConnected||!R(root).width||!mine(root))return;root.classList.add('ui2b');
    /* every step and restart button of the model that shows a word shows the house sign, in the bar or not (a sorter's
       "Start again", a worked calculation's "Back" and "Next step"); an answer's own buttons keep their words */
    const pri=![...root.querySelectorAll('button')].some(b=>!inAns(b,root)&&role(b)==='play');
    root.querySelectorAll('button').forEach(b=>{if(inAns(b,root))return;dress(b,role(b),root,pri)});
    /* a part the layout lets go goes back to the mark it left, never out of the page */
    const back=c=>{if(c._ui2m&&c._ui2m.isConnected)c._ui2m.after(c);else c.remove()};
    const s=stage(root);if(!s){const g={};root.querySelectorAll('button').forEach(b=>{if(inAns(b,root))return;const r=role(b);if(r&&!g[r])g[r]=b});segOrder(root,g);
      tidy(root,back);rend(root);return}
    let bar=root.querySelector('.ui2bar'),h=s;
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
    /* stepping is one control: step buttons that stand in a row with the model's step segments stay in that row, and no bar
       is made (their order there below). A bar under the stage is only for playback or stepping: view controls, undo and
       restart alone keep their places, as the model put them. A bar that makes the model taller than with its controls in
       place by more than 8 px (measured before the height cap) is not made at that window size, and its controls stay in
       place (the review of 517b899: no model taller than the teacher saw it, by more than 8 px) */
    const key=innerWidth+'x'+innerHeight,sr=segRow(root,got);
    let bars=!sr&&!!(got.play||got.fwd)&&root._ui2nb!==key,trial=0,h0=0;
    if(bars&&root._ui2ok!==key){if(bar){unside(bar);[...bar.children].forEach(back);bar.remove();unst(s);bar=null}uncap(s);trial=1;h0=R(root).height}
    if(bars){const k=got.k||[...root.querySelectorAll('p,span,div')].find(e=>!s.contains(e)&&!e.children.length&&/^Step \d+ of \d+$/.test(T.get.call(e).trim()));if(k)got.k=k;
      if(!bar){bar=document.createElement('div');bar.className='ctl ui2bar'}
      const want=ORDER.filter(r=>got[r]).map(r=>got[r]);
      ORDER.forEach(r=>{const b=got[r];if(!b)return;dress(b,r,root,pri);b.dataset.ui2=r==='k'?'count':r});
      const end=want.find(b=>END.includes(b.dataset.ui2));want.forEach(b=>b.classList.toggle('ui2end',b===end));
      if(bar.children.length!==want.length||want.some((b,i)=>bar.children[i]!==b)){want.forEach(b=>{if(b.parentElement!==bar){mark(b);for(let x=b.parentElement;x&&x!==root;x=x.parentElement)x._ui2h=1}bar.appendChild(b)});[...bar.children].forEach(c=>{if(!want.includes(c))back(c)})}
      const pv=bar.isConnected&&bar.previousElementSibling;
      const sd=bar._ui2side;h=!force&&sd&&bar.parentElement===sd.p&&sd.p.lastElementChild===bar&&sd.h.contains(s)?sd.p:!force&&!sd&&pv&&(pv===s||pv.contains(s))?pv:place(root,s,bar)}
    else if(bar){unside(bar);[...bar.children].forEach(back);bar.remove();unst(s)}
    if(sr)segOrder(root,got);
    /* the stepping row goes directly under the stage, placed as a bar is (8 px under it, from its left edge: .ui2steps), when
       its parts fit the stage's width on one line and the model is not more than 8 px taller for it; otherwise it stays
       where the model put it (4.4's domain model: its row needs 608 px, its stage is 487 px wide at 1024 x 768) */
    if(sr){const fits=one(sr)<=edges(s,root).w+.5&&root._ui2snb!==key,under=sr.classList.contains('ui2steps');
      if(fits&&!under){uncap(s);const h1=R(root).height;mark(sr);place(root,s,sr);sr.classList.add('ui2steps');fit(sr,s,root);
        if(R(root).height-h1>8){root._ui2snb=key;unsteps(sr,s)}
        else if(s._ui2ro2!==sr&&typeof ResizeObserver!=='undefined'){s._ui2ro2=sr;new ResizeObserver(()=>{if(sr.classList.contains('ui2steps'))fit(sr,s,root)}).observe(s)}}
      else if(fits)fit(sr,s,root);
      else if(under)unsteps(sr,s)}
    else{const u=root.querySelector('.ui2steps');if(u)unsteps(u,s)}
    /* when the model has a bar, the experiment's control rows that come after the stage go above it (the bar takes the place
       under the stage), in their order, at each level from the stage up to the model (a row beside the stage's box, or after the box that holds it); a row with an answer box stays, and so
       does a row that shares its grid cell with another part (a slot the model shows one of at a time: 2.4's mystery pick
       over its readouts, hidden until the mystery salt is chosen). Without a bar they keep their places, as the model put
       them (moved, a row there would cost a step over the stage: 4.4's drawing view, 14 px with the 12 px steps) */
    const lap=r=>{const p=r.parentElement;if(!p||!/grid/.test(getComputedStyle(p).display))return false;const a=R(r);
      return a.height>0&&[...p.children].some(x=>{if(x===r||getComputedStyle(x).display==='none')return false;const b=R(x);return Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>4&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>4})};
    const RW='.ctl,.acts,.a3ctl',ok=r=>r!==bar&&!r.closest('.ui2bar')&&!inAns(r,root)&&r.querySelector('button,select,input')&&!r.querySelector('input[type=text],input[type=number],input:not([type])')&&!lap(r);
    const mv=[];if(bar&&bars)for(let x=h;x&&x!==root;x=x.parentElement){let n=x.nextElementSibling;while(n){
      /* a row, or the outermost rows inside a block that follows (1.3's and 1.4's action rows in the readouts' bar) */
      if(n.matches(RW)){if(ok(n))mv.push([n,x])}else n.querySelectorAll(RW).forEach(r=>{const o=r.parentElement.closest(RW);if((!o||!n.contains(o))&&ok(r))mv.push([r,x])});n=n.nextElementSibling}}
    if(!(bar&&bars))root.querySelectorAll(RW).forEach(r=>{if(r._ui2up&&r._ui2m&&r._ui2m.isConnected){r._ui2up=0;r._ui2m.after(r)}});
    mv.forEach(([r,x])=>{mark(r);r._ui2up=1;x.before(r)});
    tidy(root,back);
    /* a group or row the bar has taken every control from (a mark of a moved part in it) and that shows only its label is
       hidden with the label (11.2's "Step" over its step buttons): the buttons in the bar carry their own names */
    const lone=c=>{const k=[...c.children].filter(x=>getComputedStyle(x).display!=='none'&&!x.hidden);return k.length>0&&k.every(x=>x.matches('.lab,label')&&!x.querySelector('input,select,button,textarea'))&&[...c.childNodes].some(n=>n.nodeType===8&&/^ui2:\d+$/.test(n.data))};
    root.querySelectorAll('.grp').forEach(g=>{if(!g.closest('.ui2bar'))g.classList.toggle('ui2empty',lone(g))});
    root.querySelectorAll(ROWS).forEach(c=>{if(c===bar)return;c.classList.toggle('ui2empty',![...c.children].some(x=>getComputedStyle(x).display!=='none'&&!x.hidden)||lone(c))});
    /* a row moved above the stage that the bar has emptied goes back to its mark, so it does not stand first in the model */
    root.querySelectorAll(ROWS).forEach(c=>{if(c!==bar&&c.classList.contains('ui2empty')&&c._ui2m&&c._ui2m.isConnected&&c._ui2m.nextSibling!==c)back(c)});
    rend(root);
    if(bar&&bars){fit(bar,s,root);if(s._ui2ro!==bar&&typeof ResizeObserver!=='undefined'){s._ui2ro=bar;new ResizeObserver(()=>fit(bar,s,root)).observe(s)}}
    if(trial){if(R(root).height-h0>8){root._ui2nb=key;unside(bar);[...bar.children].forEach(back);bar.remove();unst(s);return lay(root,false)}root._ui2ok=key}
    cap(root,s,bars?bar:null);if(bar&&bars&&s._ui2cap)fit(bar,s,root)}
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
