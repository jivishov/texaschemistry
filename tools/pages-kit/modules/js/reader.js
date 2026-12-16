/* ===== Reading chapter controller: automatic pagination, book and scroll modes ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store=U2.store,book=$('#book'),spreads=$$('.spread',book),origPages=$$('.page',book);
const LS=window.LESSON||{};const CH=LS.ch||document.title;
origPages.forEach(p=>{const b=document.createElement('div');b.className='pbody';while(p.firstChild)b.append(p.firstChild);p.append(b);p._spread=p.closest('.spread')});
let pages=origPages.slice(),mode=store.get('mode','book'),cur=0;
const narrow=matchMedia('(max-width:1000px)'),phone=matchMedia('(max-width:700px)');
const pageTurn=window.BookTurn?BookTurn.create(book):null;

/* theme */
const root=document.documentElement;let theme=store.get('theme',null);
function applyTheme(){if(theme)root.setAttribute('data-theme',theme);else root.removeAttribute('data-theme');$('#theme').textContent=theme==='dark'?'Dark':theme==='light'?'Light':'Theme';U2.kickAll&&U2.kickAll()}
$('#theme').onclick=()=>{theme=theme==='dark'?'light':theme==='light'?null:'dark';store.set('theme',theme);applyTheme()};applyTheme();

/* simpler language */
let simple=store.get('simple',false);const sb=$('#simple');
function applySimple(){document.body.classList.toggle('simple',simple);sb.setAttribute('aria-pressed',String(simple))}
sb.onclick=()=>{simple=!simple;store.set('simple',simple);applySimple();stopSpeech();repaginate()};applySimple();

/* lesson-specific setup (opener art, model figures) */
if(LS.init)LS.init();

/* checks and check tabs */
$$('[data-item]').forEach(b=>U2.renderCheck(b,U2.item(b.dataset.item),{onAnswer:()=>{progress();tabs()}}));
const sets=[];origPages.forEach(p=>{const its=$$('[data-item]',p);if(its.length<2)return;const set=document.createElement('div');set.className='checkset';const tb=document.createElement('div');tb.className='tabs';set.append(tb);its[0].before(set);
  its.forEach((it,i)=>{const b=U2.btn('Check '+(i+1),'btn');b.onclick=()=>{its.forEach((x,k)=>x.hidden=k!==i);[...tb.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};tb.append(b);set.append(it)});tb.children[0].click();sets.push({its,tb,set})});
function tabs(){const s=store.get('chk',{});sets.forEach(({its,tb})=>its.forEach((it,i)=>tb.children[i].classList.toggle('done',s[it.dataset.item]===1)))}tabs();
function progress(){const ids=$$('[data-item]').map(b=>b.dataset.item);const s=store.get('chk',{});const done=ids.filter(i=>s[i]===1).length;$('#progbar').style.width=(100*done/ids.length)+'%';buildToc()}

/* sims */
$$('[data-sim]').forEach(b=>{const f=U2[b.dataset.sim];if(f)f(b,{target:b.dataset.target})});

/* worked examples */
$$('.we').forEach(w=>{const ch=$('.wechk',w);if(!ch)return;ch.onclick=()=>{let ok=true;
  $$('.wein',w).forEach(i=>{const v=parseFloat(i.value),a=+i.dataset.ans,t=+i.dataset.tol;const g=Math.abs(v-a)<=t;i.classList.toggle('good',g);i.classList.toggle('bad',!g);ok=ok&&g});
  const sel=$('.wesel',w);if(sel){const g=sel.value==='ok';sel.classList.toggle('bad',!g);ok=ok&&g}
  $$('.wex',w).forEach(x=>x.hidden=!ok);const h=$('.wehint',w);if(h)h.hidden=ok;
  const m=$('.wemsg',w);m.hidden=ok;guard()}});
$$('.we').forEach(w=>{if(!$('.wechk',w))return;const m=document.createElement('p');m.className='wemsg wex';m.style.background='var(--bad-soft)';m.hidden=true;m.textContent=w.dataset.msg||LS.weMsg||'Not yet. Check each step against the worked example, then try again.';w.append(m)});

/* anticipation guide */
const AG=LS.ag||[];
function agRender(box,phase){const prev=store.get('ag',{});AG.forEach(([t,a,why],i)=>{const row=document.createElement('div');row.className='row';const p=document.createElement('p');p.textContent=t;row.append(p);
    const v=document.createElement('p');v.className='verdict';v.hidden=true;v.innerHTML='✓ '+why;
    const seg=U2.seg(['Agree','Disagree'],k=>{const s=store.get('ag',{});s[phase+i]=k===0?1:0;store.set('ag',s);if(phase==='a'){v.hidden=false;const ok=(k===0?1:0)===a;v.className='verdict '+(ok?'ok':'no');v.innerHTML=(ok?'✓ ':'✗ ')+why}},-1);
    const cur0=prev[phase+i];if(cur0!=null)seg.set(cur0===1?0:1);row.append(seg);
    if(phase==='a'){const b=prev['b'+i];const bf=document.createElement('span');bf.className='before';bf.textContent=b==null?'Before: no answer':'Before: '+(b===1?'Agree':'Disagree');p.append(bf);row.append(v);if(cur0!=null){const ok=cur0===a;v.hidden=false;v.className='verdict '+(ok?'ok':'no');v.innerHTML=(ok?'✓ ':'✗ ')+why}}
    box.append(row)})}
agRender($('#ag-before'),'b');agRender($('#ag-after'),'a');

/* vocabulary */
(()=>{const used=[...new Set($$('.term').map(t=>t.dataset.t))].sort();$('#vocab').innerHTML=used.map(k=>`<div><button class="term" type="button" data-t="${k}">${k}</button><i>${(GLOSS[k]||{}).es||''}</i></div>`).join('')})();
U2.glossaryPop();

/* page chrome: footer and listen button */
let speaking=null;
function stopSpeech(){try{speechSynthesis.cancel()}catch(e){}$$('.reading').forEach(x=>x.classList.remove('reading'));$$('.listen').forEach(b=>{b.textContent='Listen';b.setAttribute('aria-pressed','false')});speaking=null}
function chrome(p){const f=document.createElement('div');f.className='pfoot';f.innerHTML='<span class="pn"></span><span class="lw"></span><span class="rh"></span>';p.append(f);
  if(!('speechSynthesis' in window))return;const b=U2.btn('Listen','btn ghost listen');b.setAttribute('aria-pressed','false');b.title='Read this page aloud';$('.lw',f).append(b);
  b.onclick=()=>{if(speaking===p){stopSpeech();return}stopSpeech();speaking=p;b.textContent='Stop';b.setAttribute('aria-pressed','true');
    const parts=$$('h1,h2,h3,.dual,.laws li,.post li,.obs li,blockquote,.key p:not(.label),.objs li,.oc tr,.do,.weh,.review li,.starters li,figcaption,.aside-note',p).filter(e=>e.offsetParent!==null&&!e.closest('.check')&&!(e.classList.contains('dual')&&e.closest('li')&&e.closest('li')!==e));
    let i=0;const next=()=>{$$('.reading',p).forEach(x=>x.classList.remove('reading'));if(speaking!==p||i>=parts.length){if(speaking===p)stopSpeech();return}
      const e=parts[i++];const t=(e.classList.contains('dual')?($(simple?'.sim':'.std',e)||e):e).innerText.replace(/\s+/g,' ').trim();if(!t){next();return}
      e.classList.add('reading');const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=simple?.88:.95;u.onend=next;u.onerror=next;speechSynthesis.speak(u)};next()}}
origPages.forEach(chrome);

/* ---------- automatic pagination ----------
   Each authored page keeps its block list. In book mode, blocks that do not fit flow onto continuation pages,
   measured with every hidden answer revealed so later reveals never overflow. Lists split item by item. */
origPages.forEach(p=>{p._blocks=[...$('.pbody',p).children];p._blocks.forEach(b=>b._sp=p._spread)});
spreads.forEach(sp=>{const fp=origPages.find(p=>p._spread===sp);sp._first=fp&&fp._blocks[0]});
$$('[data-item]').forEach(e=>e._sp=e.closest('.spread'));
const LISTS=$$('ol.laws,ol.post,ul.obs,ul.review,ol.objs,ol.starters,.ag,.vocab',book);LISTS.forEach(l=>l._lis=[...l.children]);
function unpaginate(){if(pageTurn)pageTurn.cancel();origPages.forEach(p=>{const bd=$('.pbody',p);p._blocks.forEach(b=>bd.append(b))});LISTS.forEach(l=>l._lis.forEach(li=>l.append(li)));
  $$('.page.cont',book).forEach(c=>c.remove());$$('.contp',book).forEach(c=>c.remove());SPLITS.forEach(t=>{t.innerHTML=t._orig;t._orig=null});SPLITS=[];SQZ.forEach(unsqueeze);SQZ=[];$$('.check').forEach(c=>c.style.minHeight='');origPages.forEach(p=>p.classList.remove('merged'));pages=origPages.slice()}
function newCont(src){const c=document.createElement('div');c.className='page cont '+(src.classList.contains('left')?'left':'right');c._spread=src._spread;const bd=document.createElement('div');bd.className='pbody';c.append(bd);chrome(c);return c}
function longestFb(ck){const it=U2.item(ck.dataset.item);return it?it.opts.map(o=>o[2]).sort((a,b)=>b.length-a.length)[0]:''}
function reserveChecks(bd){$$('.check',bd).forEach(ck=>{const set=ck.closest('.checkset');const group=set?$$('.check',set):[ck];if(ck._done)return;
  let mx=0;const vis=group.map(g=>g.hidden);group.forEach(g=>{group.forEach(x=>x.hidden=x!==g);const fb=$('.fb',g);const keep=[fb.className,fb.innerHTML];fb.className='fb no';fb.innerHTML=longestFb(g);g.style.minHeight='';mx=Math.max(mx,g.offsetHeight);fb.className=keep[0];fb.innerHTML=keep[1]});
  group.forEach((g,k)=>{g.hidden=vis[k];g.style.minHeight=(mx+3)+'px';g._done=1})})}
const rootOf=x=>x._root||x;
/* a text paragraph may break across pages between words, like a printed book; the tail continues as the same paragraph */
const TEXT='p.dual,p:not([class])';let SPLITS=[];
function splitBlock(T,fits){const dual=T.matches('.dual'),span=dual?$(simple?'.sim':'.std',T):T;if(!span)return null;
  if(T._orig==null){T._orig=T.innerHTML;SPLITS.push(T)}
  const units=[];[...span.childNodes].forEach(n=>{if(n.nodeType===3)n.textContent.split(/(?<=\s)/).forEach(w=>w&&units.push(document.createTextNode(w)));else units.push(n)});
  if(units.length<12)return null;
  const put=k=>span.replaceChildren(...units.slice(0,k));let lo=5,hi=units.length-5,best=0;
  while(lo<=hi){const m=(lo+hi)>>1;put(m);if(fits()){best=m;lo=m+1}else hi=m-1}
  if(!best){span.replaceChildren(...units);return null}
  put(best);const C=T.cloneNode(false);C.removeAttribute('id');C.classList.add('contp');C._sp=T._sp;
  if(dual){const a=span.cloneNode(false),o=$(simple?'.std':'.sim',T).cloneNode(false);a.append(...units.slice(best));C.append(...(simple?[o,a]:[a,o]))}else C.append(...units.slice(best));
  return C}
/* a "Try it" label and instruction start a page, but the block they introduce does not fit after them: rather than leave
   them stranded, shrink that block until the group fits, first a simulation's drawing area (not below the 150 px floor),
   then the whole block (not below 85%). If it still does not fit, it moves on alone as before.
   Zoom alone does not shrink a periodic table, whose cells follow the width it is given, so the width is narrowed by the
   same factor: together they scale the block evenly, centred on the page */
const INTRO='p.label,p.do,h2,h3,.sech,header';let SQZ=[];
function unsqueeze([X,keep]){[X.style.zoom,X.style.width,X.style.marginInline]=keep;$$('.cv',X).forEach((c,k)=>c.style.minHeight=keep[k+3])}
function squeeze(X,over){const cvs=$$('.cv',X),rec=[X,[X.style.zoom,X.style.width,X.style.marginInline,...cvs.map(c=>c.style.minHeight)]];
  cvs.forEach(c=>{let v=parseFloat(getComputedStyle(c).minHeight)||0;while(over()&&v>150){v=Math.max(150,v-10);c.style.minHeight=v+'px'}});
  for(let z=40;over()&&z>34;){z--;X.style.zoom=z/40;X.style.width=z*2.5+'%';X.style.marginInline='auto';U2.fitHolds()}
  if(over()){unsqueeze(rec);U2.fitHolds();return false}SQZ.push(rec);return true}
const reachesPage=(b,bd)=>b.getBoundingClientRect().top<bd.getBoundingClientRect().bottom-2.2*(parseFloat(getComputedStyle(bd).lineHeight)||24);
/* move a block to the top of the next page; list pieces of the same list rejoin */
function moveBlock(last,cb){const f=cb.firstElementChild;
  if(last._lis&&f&&f._lis&&rootOf(f)===rootOf(last)){
    if(!last._root){[...f.children].forEach(li=>last.append(li));f.remove();cb.prepend(last)}
    else{[...last.children].reverse().forEach(li=>f.prepend(li));if(last.getAttribute('start'))f.setAttribute('start',last.getAttribute('start'));else f.removeAttribute('start');last.remove()}}
  else cb.prepend(last)}
function paginate(){const anchor=anchorBlock();unpaginate();$$('.check').forEach(c=>c._done=0);
  const single=narrow.matches;book.classList.toggle('single',single&&mode==='book');
  if(mode!=='book'||phone.matches){book.style.height='';finalize(anchor);return}
  book.style.height=(innerHeight-$('.bar').offsetHeight-$('.pager').offsetHeight)+'px';
  const cs=getComputedStyle(book);const w=(book.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))/(single?1:2),h=book.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  /* whole pixels, rounded down: the visible page can come out a fraction narrower than an exact fractional width, and text measured wider would overflow */
  book.style.setProperty('--pw',Math.floor(w)+'px');book.style.setProperty('--ph',Math.floor(h)+'px');
  /* each section flows as one stream: the right page's blocks continue after the left page's */
  {const bd=$('.pbody',origPages[0]);origPages.slice(1).forEach(q=>{[...$('.pbody',q).children].forEach(b=>bd.append(b));q.classList.add('merged')})}
  pages=origPages.filter(p=>!p.classList.contains('merged'));
  const det=$$('details',book).map(d=>[d,d.open]);det.forEach(([d])=>d.open=true);document.body.classList.add('measuring');
  for(let i=0;i<pages.length;i++){const p=pages[i];p.classList.add('measure');const bd=$('.pbody',p);reserveChecks(bd);U2.fitHolds();let c=null;
    const over=()=>bd.scrollHeight>bd.clientHeight+1;const cont=()=>{if(!c){c=newCont(p);p.after(c);pages.splice(i+1,0,c)}return $('.pbody',c)};
    let guard=0;while(over()&&guard++<300){const last=bd.lastElementChild;
      if(last&&last._lis&&last.children.length>1){const cb=cont();let L=cb.firstElementChild;
        if(!L||!L._lis||rootOf(L)!==rootOf(last)){L=last.cloneNode(false);L._root=rootOf(last);L._lis=[];L._sp=last._sp;L.removeAttribute('id');cb.prepend(L)}
        L.prepend(last.lastElementChild);if(last.tagName==='OL')L.setAttribute('start',(+last.getAttribute('start')||1)+last.children.length);continue}
      if(last.matches(TEXT)&&reachesPage(last,bd)){const C=splitBlock(last,()=>!over());if(C){cont().prepend(C);continue}}
      if(bd.children.length<=1)break;
      if(!last.matches(INTRO)&&!last.matches(TEXT)&&[...bd.children].slice(0,-1).every(k=>k.matches(INTRO))&&squeeze(last,over))break;
      moveBlock(last,cont())}
    /* keep headings and instructions with the block they introduce */
    if(c){let k=0;while(bd.children.length>1&&k++<4){const l=bd.lastElementChild;if(l.matches('p.label,p.do,h3,.sech,header')||(l._lis&&l.children.length&&[...l.children].every(ch=>ch.matches('p.label,p.do'))))moveBlock(l,cont());else break}}
    /* fill the gap left when a figure or interactive (with its label) did not fit and moved on, like a float in a printed book:
       first pull back the text that follows it in the same section (splitting it if needed); otherwise pull back a check,
       key-idea box, figure or table that comes right after it and fits whole */
    if(c){const cb=$('.pbody',c),lh=parseFloat(getComputedStyle(bd).lineHeight)||24,HEAD='h1,h2,h3,.sech,header';let g2=0;
      while(g2++<8){const lastB=bd.lastElementChild,kids=[...cb.children];if(!lastB||!kids.length)break;
        if(bd.getBoundingClientRect().bottom-lastB.getBoundingClientRect().bottom<lh*2.5)break;
        if(kids[0].matches(TEXT)||kids[0].matches(HEAD)||kids[0]._sp!==lastB._sp)break;
        let g=0;while(g<kids.length-1&&kids[g].matches('p.label,p.do'))g++;g++;
        let j=g;while(j<kids.length&&j<g+3&&!kids[j].matches(TEXT)&&!kids[j].matches(HEAD))j++;
        let T=kids[j];
        if(T&&T.matches(TEXT)&&T._sp===lastB._sp){bd.append(T);if(!over())continue;const C=splitBlock(T,()=>!over());kids[j-1].after(C||T);break}
        T=kids[g];
        if(T&&T.matches('.check,.checkset,aside.key,figure,table')&&T._sp===lastB._sp){bd.append(T);reserveChecks(bd);if(!over())continue;kids[g-1].after(T)}
        break}}
    p.classList.remove('measure')}
  document.body.classList.remove('measuring');det.forEach(([d,o])=>d.open=o);finalize(anchor)}
function finalize(anchor){pages=$$('.page',book).filter(p=>!p.classList.contains('merged'));const single=narrow.matches||phone.matches;
  pages.forEach((p,k)=>{const fb=$('.pbody',p).firstElementChild,sp=(fb&&fb._sp)||p._spread,left=k%2===0;$('.pn',p).textContent=k+1;$('.rh',p).textContent=left?CH:(sp.dataset.sec&&sp.dataset.sec!=='review'?'§'+sp.dataset.sec+' · ':'')+sp.dataset.title});
  if(anchor){const i=pages.findIndex(p=>p.contains(anchor));if(i>=0)cur=i}show(cur,0);U2.kickAll&&U2.kickAll()}
function anchorBlock(){const p=pages[cur];return p?$('.pbody',p).firstElementChild:null}
let rpT;function repaginate(){clearTimeout(rpT);rpT=setTimeout(paginate,60)}
/* after any reveal: if a visible page overflows anyway, flow it again */
function guard(){requestAnimationFrame(()=>{if(mode!=='book'||phone.matches)return;if($$('.page.on .pbody',book).some(b=>b.scrollHeight>b.clientHeight+1))repaginate()})}
book.addEventListener('click',guard);book.addEventListener('toggle',guard,true);

/* ---------- navigation ---------- */
function show(i,dir){stopSpeech();const single=narrow.matches||phone.matches;i=Math.max(0,Math.min(pages.length-1,i||0));if(!single&&mode==='book')i-=i%2;
  const turn=pageTurn&&dir&&i!==cur&&mode==='book'?pageTurn.capture(dir,single):null;if(pageTurn)pageTurn.cancel();
  cur=i;store.set('pageAnchor',i);
  pages.forEach(p=>p.classList.remove('on','pl','pr','fwd','bwd'));
  if(mode==='book'){const a=pages[i],b=single?null:pages[i+1];a.classList.add('on');if(!single){a.classList.add('pl');if(b)b.classList.add('on','pr')}
    $('#pinfo').textContent=single?`Page ${i+1} of ${pages.length}`:(b?`Pages ${i+1}–${i+2} of ${pages.length}`:`Page ${i+1} of ${pages.length}`);
    $('#prev').disabled=i===0;$('#next').disabled=(single?i:i+1)>=pages.length-1;if(phone.matches)window.scrollTo(0,0);
    if(turn)pageTurn.play(turn,[a,b].filter(Boolean))}
  buildToc()}
function step(d){const single=narrow.matches||phone.matches;const n=cur+d*(single?1:2);if(n<0||n>=pages.length)return;show(n,d)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{if(mode!=='book'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,canvas,[data-sim],[contenteditable]'))return;if(e.key==='ArrowRight'||e.key==='PageDown'){step(1);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='PageUp'){step(-1);e.preventDefault()}});
let swipe=null;book.addEventListener('touchstart',e=>{swipe=null;if(mode!=='book'||e.touches.length!==1||e.target.closest('canvas,input,button,a,.tl,select,textarea,[data-sim],[contenteditable]'))return;swipe={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
book.addEventListener('touchend',e=>{const start=swipe;swipe=null;if(!start||mode!=='book'||e.touches.length)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.25)step(dx<0?1:-1)},{passive:true});
book.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
function setMode(m){mode=m;store.set('mode',m);book.className=m;$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===m)));paginate();
  if(m==='scroll')requestAnimationFrame(()=>{const p=pages[cur];if(p)p._spread.scrollIntoView({block:'start'})})}
$$('#mode button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
addEventListener('resize',repaginate);narrow.addEventListener('change',repaginate);phone.addEventListener('change',repaginate);
try{document.fonts.ready.then(repaginate)}catch(e){}

/* contents */
const tocB=$('#toc-b'),toc=$('#toc');
function buildToc(){const s=store.get('chk',{});toc.innerHTML='';const onSp=new Set($$('.page.on .pbody>*',book).map(b=>b._sp));spreads.forEach(sp=>{const ids=$$('[data-item]').filter(e=>e._sp===sp).map(b=>b.dataset.item);const done=ids.filter(i=>s[i]===1).length;
  const b=document.createElement('button');b.type='button';if(mode==='book'&&onSp.has(sp))b.classList.add('cur');
  b.innerHTML=`<span class="n">${sp.dataset.sec&&sp.dataset.sec!=='review'?'§'+sp.dataset.sec:''}</span><span style="flex:1">${sp.dataset.title}</span><span class="p">${ids.length?done+'/'+ids.length+' ✓':''}</span>`;
  b.onclick=()=>{toc.hidden=true;tocB.setAttribute('aria-expanded','false');const i=Math.max(0,pages.findIndex(p=>p.contains(sp._first)));if(mode==='book')show(i,i>cur?1:-1);else{cur=i;sp.scrollIntoView({behavior:'smooth',block:'start'})}};toc.append(b)})}
tocB.onclick=e=>{e.stopPropagation();toc.hidden=!toc.hidden;tocB.setAttribute('aria-expanded',String(!toc.hidden))};
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))toc.hidden=true});
{const io=new IntersectionObserver(es=>es.forEach(en=>{if(mode==='scroll'&&en.isIntersecting){cur=pages.indexOf($('.page',en.target))}}),{rootMargin:'-40% 0px -55% 0px'});spreads.forEach(s=>io.observe(s))}

$('#print').onclick=()=>window.print();
addEventListener('beforeprint',()=>{stopSpeech();if(mode==='book'){unpaginate()}});
addEventListener('afterprint',()=>{if(mode==='book')paginate()});

cur=Math.max(0,store.get('pageAnchor',0));setMode(mode);progress();
})();
