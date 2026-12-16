(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store=U2.store,root=document.documentElement;
let theme=store.get('theme',null);const tb=$('#theme');
const applyTheme=()=>{if(theme)root.setAttribute('data-theme',theme);else root.removeAttribute('data-theme');tb.textContent=theme==='dark'?'Dark':theme==='light'?'Light':'Theme'};
tb.onclick=()=>{theme=theme==='dark'?'light':theme==='light'?null:'dark';store.set('theme',theme);applyTheme();U2.kickAll&&U2.kickAll()};applyTheme();
/* MISSIONS: {order:[tab keys], <key>:{title,sub,intro,next, cases:[…]} | {…, targets:[…]} (2.1 model builder) | {…, mount(el,api), total} (custom), caseUrl, noCaseTab (the case file itself)}
   A case has up to three tasks: num (one or an array; numeric with tolerance), pick (name the idea: {q,ans,why,no,opts}) or the 2.1 shorthand model/modelWhy, and the decide item (q, opts). */
const M=window.MISSIONS,ORDER=M.order||['court','build','work'];
const kind=k=>M[k].cases?'cases':M[k].targets?'build':M[k].mount?'custom':'none';
const TABS=ORDER.map(k=>[k,M[k].title,M[k].cases?M[k].cases.length:M[k].targets?M[k].targets.length:M[k].total||null]).concat(M.noCaseTab?[]:[['case','Case file',null]]);
let tab=store.get('mtab',ORDER[0]);if(!TABS.some(t=>t[0]===tab))tab=ORDER[0];const idx={};
const prog=()=>store.get('mprog',{});const setProg=(id,k,v)=>{const p=prog();p[id]=p[id]||{};if(p[id][k]===undefined||p[id][k]===0)p[id][k]=v;if(v===1&&p[id]['f_'+k]===undefined)p[id]['f_'+k]=1;if(v===0&&p[id]['f_'+k]===undefined)p[id]['f_'+k]=0;store.set('mprog',p)};
const nums=c=>c.num?[].concat(c.num):[];
const tasksOf=c=>(c.pick||c.model?['model']:[]).concat(['mc'],nums(c).map((x,i)=>'num'+(i||'')));
/* icon buttons for the "name the idea" task: tab picks, global PICKS, or (2.1) the five atomic models */
const picksFor=m=>m.picks||window.PICKS||(window.MODELS||[]).map(([k,n])=>{const t=U2.TARGETS&&U2.TARGETS[k];return[k,n,t?U2.modelSVG({pos:t.pos,e:t.e,m:t.m},'pk'+k):'']});
const solved=c=>{const p=prog()[c.id]||{};return tasksOf(c).every(k=>p[k]===1)};
const partial=c=>{const p=prog()[c.id]||{};return tasksOf(c).some(k=>p[k]!==undefined)};
const firstScore=cs=>{const p=prog();let a=0,t=0;cs.forEach(c=>tasksOf(c).forEach(k=>{const f=(p[c.id]||{})['f_'+k];if(f!==undefined){t++;if(f===1)a++}}));return[a,t]};
function tabs(){const n=$('#mtabs');n.innerHTML='';TABS.forEach(([k,t,c])=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-current',String(k===tab));
  let done='';if(k!=='case'){const kd=kind(k);if(kd==='cases')done=M[k].cases.filter(solved).length+'/'+c;if(kd==='build')done=(store.get('built',[]).length)+'/'+c;if(kd==='custom'&&c)done=(store.get('cdone',{})[k]||0)+'/'+c}
  b.innerHTML=`${t}${done?` <span class="c">${done}</span>`:''}`;b.onclick=()=>{tab=k;store.set('mtab',k);render()};n.append(b)})}
function lines(el){const S=el.dataset.lines.split(',').map(t=>t.trim()),L=S.map(Number),W=600,X=l=>10+(W-20)*(l-380)/320;
  /* labels keep the author's digits (589.0 stays 589.0); a label too close to the previous one drops to a second row */
  let last=-1e9,row=0;const R=L.map(l=>{row=X(l)-last<44&&row===0?1:0;if(!row)last=X(l);return row});const hh=R.some(r=>r)?74:58;
  const abs=!!el.dataset.abs,gid='g'+Math.random().toString(36).slice(2,7);const bg=abs?`<defs><linearGradient id="${gid}">${[380,420,460,500,540,580,620,660,700].map(l=>`<stop offset="${(l-380)/320}" stop-color="${U2.wl2rgb(l)}"/>`).join('')}</linearGradient></defs><rect x="10" y="4" width="${W-20}" height="34" rx="4" fill="url(#${gid})"/>`:`<rect x="10" y="4" width="${W-20}" height="34" rx="4" fill="#0b0b12"/>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${hh}" role="img" aria-label="${abs?'Absorption':'Emission'} spectrum: lines at ${S.join(', ')} nm">${bg}${L.map((l,i)=>`<rect x="${X(l)-2}" y="4" width="4" height="34" fill="${abs?'#0b0b12':U2.wl2rgb(l)}"/>${R[i]?`<line x1="${X(l)}" y1="40" x2="${X(l)}" y2="58" stroke="var(--line)"/>`:''}<text x="${X(l)}" y="${R[i]?70:54}" text-anchor="middle" font-family="var(--mono)" font-size="13" fill="var(--muted)">${S[i]}</text>`).join('')}</svg>`}
function head(m){$('#msub').textContent=m.sub;$('#mtitle').textContent=m.title;$('#mintro').textContent=m.intro}
/* the mission header docks as the top strip of a view's .case card, so the card starts near the top of the screen; render() undocks it first */
const MH=$('.mhead');
/* the dots sit in a .pager row with Previous and Next; a unit's case file has its own page.html without that wrapper, so add it here */
if(!$('.pager',MH)){const pg=document.createElement('div');pg.className='pager';$('#dots').before(pg);pg.append($('#dots'))}
/* the frozen parts (missions.css): the docked header is sticky just under the sticky bar, so it needs the bar's height, which
   changes when its tabs wrap; the evidence column is sticky just under the header, so it needs the header's height too, and a
   column taller than the space under them sticks by its bottom (--evtop), so its end comes into view as the page scrolls.
   Each is watched by its outer size (BB), as frz() reads it: fit() trims the columns' bottom padding, which changes the column's
   height and not its content's */
const BAR=$('header.bar'),BB={box:'border-box'};let evSeen=null;
function frz(){const b=BAR.offsetHeight,h=MH.offsetHeight,c=$('#mbody>.case'),ev=c&&$(':scope>.ev',c);root.style.setProperty('--barh',b+'px');root.style.setProperty('--mhh',h+'px');
  if(ev){const t=innerHeight-ev.offsetHeight;if(t<b+h)c.style.setProperty('--evtop',t+'px');else c.style.removeProperty('--evtop')}}
const frzRO=new ResizeObserver(frz);frzRO.observe(BAR,BB);frzRO.observe(MH,BB);addEventListener('resize',frz);
/* stuck: the page has scrolled, so the frozen header gets a shadow over the content passing under it */
addEventListener('scroll',()=>$('#m').classList.toggle('stuck',scrollY>0),{passive:true});
/* a case that fits the window once the spare space under its last task is taken away does not scroll the page for that space:
   up to 12px of the gap under the card, then up to 14px of the columns' 18px bottom padding (missions.css), only as much as it needs.
   Measured from the untrimmed size, so trimming never feeds back; the observer defers to a frame so it never resizes in its own callback */
const fitRO=new ResizeObserver(()=>requestAnimationFrame(fit));addEventListener('resize',fit);
function fit(){const M=$('#m'),c=$('#mbody>.case');let o=0;
  if(c&&M.classList.contains('docked')){o=Math.ceil(c.getBoundingClientRect().bottom+scrollY+(parseFloat(M.style.getPropertyValue('--padcut'))||0)+12-innerHeight);if(o>26)o=0}
  o=Math.max(0,o);M.style.setProperty('--gapcut',Math.min(o,12)+'px');M.style.setProperty('--padcut',Math.max(0,o-12)+'px')}
/* an element whose bottom is below the window's bottom edge scrolls the page up to it, and only that far, so a tall task does not
   jump to its top; a custom tab calls it as api.reveal(el) for a result outside a task card */
const reveal=el=>{const d=el.getBoundingClientRect().bottom+16-innerHeight;if(d>0)scrollBy({top:d,behavior:'smooth'})};
/* feedback that a click changed in a task card is revealed. A click that changes no feedback (the table's Color by buttons) leaves
   the page where it is: the capture listener notes the task's feedback before the click's own handler runs. composedPath, not
   target.closest: a check re-renders its buttons on answer, so the clicked one is already detached. On #mbody, which every view renders into */
{const task=e=>e.composedPath().find(x=>x.classList&&x.classList.contains('task')),fbs=t=>$$('.fbx,.fb,.say',t).map(f=>[f,f.hidden+f.className+f.innerHTML]);let was=[];
  $('#mbody').addEventListener('click',e=>{const t=task(e);was=t?fbs(t).map(x=>x[1]):[]},true);
  $('#mbody').addEventListener('click',e=>{const t=task(e);if(t)setTimeout(()=>{const fb=fbs(t).filter(([f,s],i)=>s!==was[i]&&!f.hidden&&f.textContent.trim()).map(x=>x[0]).pop();
    if(fb)reveal(fb)},60)})}
/* answer-button rows (.mbtns, missions.css): balanced rows with no empty slot and no button alone on the last row (four make 2+2
   where four across do not fit, five 3+2, seven 3+2+2), as many across as fit at --mbmin each and never more than --mbmax, and
   fewer when a label's word would be cut, once each icon above its label (.stk) has not saved that count. The row becomes a
   grid of L columns, each button spanning L / the buttons in its row. A row a lesson made a flex row is left alone.
   A Decide row in one line (.check .opts, missions.css) keeps its order and widths, except that a button whose longest word
   is wider than its share keeps that word's width; if the row then overflows, it wraps.
   Laid out when a row appears and whenever its size changes, a frame later, so a layout never resizes a row inside its own
   observer callback */
const plan=(n,k)=>{for(let r=Math.ceil(n/k);;r++){const c=Math.ceil(n/r),big=n-(c-1)*r;if(big===r||c>2)return Array.from({length:r},(_,i)=>i<big?c:c-1)}};
const cut=b=>b.scrollWidth>b.clientWidth+1;
function optRow(o){const bs=[...o.children];o.style.flexWrap='';bs.forEach(b=>b.style.minWidth='');if(getComputedStyle(o).display!=='flex')return;
  for(let c;(c=bs.filter(b=>!b.style.minWidth&&cut(b))).length;)c.forEach(b=>b.style.minWidth='min-content');
  if(cut(o))o.style.flexWrap='wrap'}
function rows(mb){if(mb.matches('.opts'))return optRow(mb);const cs=getComputedStyle(mb),bs=[...mb.children],w=mb.clientWidth;if(cs.display!=='grid'||!bs.length||!w)return;
  const g=parseFloat(cs.columnGap)||0,ico=bs.some(b=>b.children.length>1);let k=Math.min(bs.length,parseInt(cs.getPropertyValue('--mbmax'))||99,Math.max(1,Math.floor((w+g)/((parseFloat(cs.getPropertyValue('--mbmin'))||0)+g))));
  for(;;){const R=plan(bs.length,k),c=R[0],L=R[R.length-1]<c?c*(c-1):c;let i=0;mb.style.gridTemplateColumns=`repeat(${L},minmax(0,1fr))`;
    R.forEach(x=>{for(let j=0;j<x;j++)bs[i++].style.gridColumn=L>x?'span '+L/x:''});
    mb.classList.remove('stk');if(!bs.some(cut))return;
    if(ico){mb.classList.add('stk');if(!bs.some(cut))return;mb.classList.remove('stk')}
    if(c===1)return;k=c-1}}
{const ro=new ResizeObserver(es=>requestAnimationFrame(()=>es.forEach(e=>rows(e.target)))),seen=new WeakSet(),all=()=>$$('#mbody .mbtns,#mbody .check .opts');
  new MutationObserver(()=>all().forEach(x=>{if(!seen.has(x)){seen.add(x);ro.observe(x)}})).observe($('#mbody'),{childList:true,subtree:true});
  document.fonts&&document.fonts.ready.then(()=>all().forEach(rows))}
/* a view that starts with a .case card takes the header as the card's top strip. Any other view (a case file's briefing or
   recommendation, a build, the Case file tab) docks flat: the header stays above it as the same compact strip, frozen under the bar */
function dock(){const c=$('#mbody>.case'),M=$('#m'),ev=c&&$(':scope>.ev',c);if(c)c.prepend(MH);M.classList.add('docked');M.classList.toggle('flat',!c);fitRO.disconnect();if(c)fitRO.observe(c);fit();
  if(evSeen)frzRO.unobserve(evSeen);evSeen=ev;if(ev)frzRO.observe(ev,BB);frz();
  /* a custom tab's own .cnav (under its card, or at the top level of a flat view) joins the pager: plain buttons before the dots, the primary one after */
  const n=c?c.nextElementSibling:$('#mbody>.cnav');if(n&&n.classList.contains('cnav')){$$('button',n).forEach(x=>{x.classList.add('pg');x.classList.contains('primary')?$('.pager',MH).append(x):$('#dots').before(x)});n.remove()}}
function undock(){$('#m').insertBefore(MH,$('#mbody'));$('#m').classList.remove('docked','flat');$$('.pg',MH).forEach(b=>b.remove())}
function caseView(key){const m=M[key],cs=m.cases,i=idx[key]=Math.min(idx[key]??0,cs.length-1),c=cs[i];head(m);
  const dots=$('#dots');dots.innerHTML='';cs.forEach((x,k)=>{const b=document.createElement('button');b.type='button';b.textContent=k+1;b.className=(k===i?'cur ':'')+(solved(x)?'done':partial(x)?'part':'');b.setAttribute('aria-label','Case '+(k+1)+(solved(x)?', solved':partial(x)?', in progress':''));b.onclick=()=>{idx[key]=k;render()};dots.append(b)});
  const[a,t]=firstScore(cs);$('#mscore').textContent=`${cs.filter(solved).length} of ${cs.length} cases solved · first-try accuracy ${t?Math.round(100*a/t)+'%':'–'}`;
  const o=window.OBJ[c.obj];const body=$('#mbody');
  body.innerHTML=`<article class="case"><div class="ev"><p class="ctx">${c.ctx} <span class="oid">· Objective ${c.obj} · ${o.teks}</span></p><h2>${c.title}</h2><div class="evb">${c.ev}</div></div><div class="tasks" id="tasks"></div></article>`;
  dots.before(Object.assign(document.createElement('button'),{className:'btn pg',id:'cprev',type:'button',textContent:'← Previous'}));
  dots.after(Object.assign(document.createElement('button'),{className:'btn pg',id:'cnext',type:'button',textContent:'Next case →'}));
  $$('[data-lines]',body).forEach(lines);
  const T=$('#tasks',body);let n=0;const P=prog()[c.id]||{};
  nums(c).forEach((nm,ni)=>{const key='num'+(ni||'');n++;const d=document.createElement('div');d.className='task';d.innerHTML=`<p class="tl"><b>Task ${n} · Calculate</b><span>SEP 2(C)</span></p><div class="qrow"><p class="q">${nm.p}</p><div class="numrow"><input type="number" step="any" inputmode="decimal" aria-label="${nm.p.replace(/<[^>]+>/g,'')}"><span class="u">${nm.unit}</span><button class="btn" type="button">Check</button></div></div><p class="fbx" hidden></p>`;
    const inp=$('input',d),fb=$('.fbx',d);const show=ok=>{fb.hidden=false;fb.className='fbx '+(ok?'ok':'no');fb.innerHTML=ok?'✓ '+nm.why:(nm.hint||'Not yet. Check which quantities to compare, then try again.');d.classList.toggle('ok',ok)};
    $('button',d).onclick=()=>{const v=parseFloat(inp.value);if(isNaN(v)){fb.hidden=false;fb.className='fbx no';fb.textContent='Enter a number first.';return}const ok=Math.abs(v-nm.ans)<=nm.tol;setProg(c.id,key,ok?1:0);show(ok);upd()};
    if(P[key]===1){inp.value=nm.ans;show(true)}T.append(d)});
  const pk=c.pick||(c.model?{ans:c.model,why:c.modelWhy}:null);
  if(pk){n++;const dm=document.createElement('div');dm.className='task';dm.innerHTML=`<p class="tl"><b>Task ${n} · ${m.pickLabel||'Model'}</b><span>${m.pickTeks||o.teks}</span></p><p class="q">${pk.q||m.pickQ||'Which model first explained this evidence?'}</p><div class="mbtns"></div><p class="fbx" hidden></p>`;
    const mb=$('.mbtns',dm),mf=$('.fbx',dm);
    (pk.opts||picksFor(m)).forEach(([k,name,icon])=>{const b=document.createElement('button');b.type='button';b.className='btn';b.innerHTML=(icon||'')+`<span>${name}</span>`;
      b.onclick=()=>{$$('.btn',mb).forEach(x=>x.classList.remove('correct','wrong'));const ok=k===pk.ans;b.classList.add(ok?'correct':'wrong');setProg(c.id,'model',ok?1:0);mf.hidden=false;mf.className='fbx '+(ok?'ok':'no');
        mf.innerHTML=ok?'✓ '+pk.why:(pk.no||m.pickNo||`Not ${name}. Ask which model first had the idea this evidence needs. Earlier models lacked it; later ones inherited it.`);dm.classList.toggle('ok',ok);upd()};mb.append(b);
      if(P.model===1&&k===pk.ans){b.classList.add('correct');mf.hidden=false;mf.className='fbx ok';mf.innerHTML='✓ '+pk.why;dm.classList.add('ok')}});
    T.append(dm)}
  n++;const dq=document.createElement('div');dq.className='task';dq.innerHTML=`<p class="tl"><b>Task ${n} · Decide</b><span>SEP 3(A)</span></p><div class="ck"></div>`;
  U2.renderCheck($('.ck',dq),{id:c.id,obj:c.obj,q:c.q,opts:c.opts},{label:'',onAnswer:ok=>{setProg(c.id,'mc',ok?1:0);dq.classList.toggle('ok',ok);upd()}});
  if(P.mc===1)dq.classList.add('ok');T.append(dq);
  $('#cprev').disabled=i===0;$('#cprev').onclick=()=>{idx[key]=i-1;render()};
  const nx=$('#cnext');if(i===cs.length-1){nx.textContent='Finish';nx.onclick=()=>summary(key)}else nx.onclick=()=>{idx[key]=i+1;render()};
  /* Next stays a plain button while the case is open and turns primary once it is solved: the cue to move on */
  const go=()=>nx.classList.toggle('primary',solved(c));go();
  function upd(){tabs();go();const d=$$('#dots button')[i];if(d)d.className='cur '+(solved(c)?'done':partial(c)?'part':'');const[a2,t2]=firstScore(cs);$('#mscore').textContent=`${cs.filter(solved).length} of ${cs.length} cases solved · first-try accuracy ${t2?Math.round(100*a2/t2)+'%':'–'}`}
  window.scrollTo({top:0})}
/* the summary opens at the top of the tasks column, inside the card, and replaces any earlier one; no accuracy before any attempt */
function summary(key){const cs=M[key].cases,[a,t]=firstScore(cs),s=cs.filter(solved).length;$$('.summary').forEach(x=>x.remove());const box=document.createElement('div');box.className='summary';box.setAttribute('role','status');
  box.innerHTML=`<h3>${s===cs.length?'Mission complete':'Almost there'}</h3><p>${s} of ${cs.length} cases solved.${t?` First-try accuracy: ${Math.round(100*a/t)}%.`:''} ${s<cs.length?'Open the dots that are not green to finish the remaining cases.':(M[key].next||'Next: the Unit %%UNIT%% case file.')}</p>`;
  const T=$('#tasks');if(T){T.prepend(box);scrollTo({top:0,behavior:'smooth'})}else{$('#mbody').append(box);box.scrollIntoView({behavior:'smooth'})}}
function buildView(){const m=M.build;head(m);let built=store.get('built',[]);const T=m.targets;let cur=T.find(t=>!built.includes(t))||T[T.length-1];
  const dots=$('#dots');dots.innerHTML='';T.forEach((t,k)=>{const b=document.createElement('button');b.type='button';b.textContent=k+1;b.className=(t===cur?'cur ':'')+(built.includes(t)?'done':'');b.onclick=()=>{cur=t;draw()};dots.append(b)});
  $('#mscore').textContent=`${built.length} of ${T.length} models built`;
  const body=$('#mbody');body.innerHTML=`<div class="build"><div class="card" id="bwork"></div><div class="card"><p class="label">Your model timeline</p><ol class="btrack" id="btrack"></ol></div></div>`;
  function track(){$('#btrack').innerHTML=T.map(t=>{const x=U2.TARGETS[t];return`<li class="${built.includes(t)?'done':''} ${t===cur?'cur':''}">${built.includes(t)?U2.modelSVG({pos:x.pos,e:x.e,m:x.m},'bt'+t):U2.modelSVG({pos:-1,e:-1,m:-1},'bt'+t)}<span><b>${x.name.replace(/ \(.*/,'')}</b><br><span class="yr">${x.name.match(/\((.*)\)/)[1]}</span></span></li>`}).join('')}
  function draw(){const w=$('#bwork');w.innerHTML='';const bd=document.createElement('div');w.append(bd);
    $$('#dots button').forEach((b,k)=>b.className=(T[k]===cur?'cur ':'')+(built.includes(T[k])?'done':''));
    U2.modelBuilder(bd,{target:cur,onDone:ok=>{if(!ok)return;const wi=m.why[cur];if(wi===undefined){finish();return}
      const q=document.createElement('div');q.className='evq';q.innerHTML=`<p class="q"><b>Which evidence forced this model?</b></p>`;const s=document.createElement('select');s.append(new Option('Choose the evidence…',''));m.ev.forEach((e,i)=>s.append(new Option(e,i)));
      const c=U2.btn('Check','btn');const f=document.createElement('p');f.className='fbx';f.hidden=true;const r=document.createElement('div');r.className='numrow';r.append(s,c);q.append(r,f);w.append(q);
      c.onclick=()=>{const ok=+s.value===wi&&s.value!=='';f.hidden=false;f.className='fbx '+(ok?'ok':'no');f.innerHTML=ok?'✓ Right. '+U2.TARGETS[cur].why.e:'Not that one. Which result could the previous model not explain?';if(ok)finish()}}});
    track()}
  function finish(){if(!built.includes(cur)){built.push(cur);store.set('built',built)}tabs();$('#mscore').textContent=`${built.length} of ${T.length} models built`;track();
    const nxt=T.find(t=>!built.includes(t));const w=$('#bwork');const b=U2.btn(nxt?'Next model →':'All five built. Go to Models at work →','btn primary');b.style.marginTop='12px';b.onclick=()=>{if(nxt){cur=nxt;draw()}else{tab='work';store.set('mtab','work');render()}};w.append(b)}
  draw()}
function caseFile(){$('#msub').textContent='Unit %%UNIT%% capstone';$('#mtitle').textContent='Case file: %%CASE_TITLE%%';$('#mintro').textContent='';$('#dots').innerHTML='';$('#mscore').textContent='';
  $('#mbody').innerHTML=`<div class="locked"><p class="label">Unit %%UNIT%% case file</p><h2>%%CASE_Q%%</h2><p>%%CASE_BLURB%%${M.caseNote?' '+M.caseNote:''}</p><p><a class="btn primary" href="${M.caseUrl||'casefile.html'}">Open the case file →</a></p></div>`}
/* custom tab: the lesson mounts its own activity and reports progress through api.done(n) */
function customView(k){const m=M[k];head(m);$('#dots').innerHTML='';const sc=()=>{const d=store.get('cdone',{});$('#mscore').textContent=m.total?`${d[k]||0} of ${m.total} done`:''};
  const body=$('#mbody');body.innerHTML='';
  m.mount(body,{store,reveal,done(n){const d=store.get('cdone',{});d[k]=Math.max(d[k]||0,n);store.set('cdone',d);tabs();sc()},
    next(){const i=ORDER.indexOf(k);tab=ORDER[i+1]||'case';store.set('mtab',tab);render()}});
  sc();window.scrollTo({top:0})}
function render(){tabs();undock();if(tab==='case')caseFile();else{const kd=kind(tab);if(kd==='cases')caseView(tab);else if(kd==='build')buildView();else if(kd==='custom')customView(tab)}dock()}
U2.glossaryPop&&U2.glossaryPop();render();
})();
