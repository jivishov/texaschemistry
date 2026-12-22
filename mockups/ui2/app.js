/* The lesson page: shell, reading sections, worked examples, checks, simulations and missions.
   Data comes in window.LIVE (written by convert.py from the pages kit's own lesson data). The kit's simulation code
   (window.U2 and the unit's module, here U2.U9) is loaded before this script and is used as it is. */
(()=>{
const LIVE=window.LIVE,U2=window.U2||{},UM=U2[LIVE.module]||{};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const numOf=s=>parseFloat(String(s).replace(/,/g,'').replace(/[−–]/g,'-').trim());
const turn=(a,k)=>a.slice(k%a.length).concat(a.slice(0,k%a.length));
/* The page can be shown where it may not write its own address: in an iframe's srcdoc (the Claude app's file preview) and
   in a sandboxed frame, history.replaceState with a URL throws. Which part is shown never depends on the address, so the
   address is updated only where that is allowed. top0 goes to the top at once, also where scrollTo takes no options. */
const mark=id=>{if(location.protocol==='about:'||location.hash.slice(1)===id)return;try{history.replaceState(null,'','#'+id)}catch(e){}};
const top0=()=>{try{scrollTo({top:0,behavior:'instant'})}catch(e){scrollTo(0,0)}};
const IC={
  check:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  arrow:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back:'<svg class="ic" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  bulb:'<svg class="ic" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>'};
const mkStore=p=>({
  get(k,d){try{const v=localStorage.getItem(p+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(p+k,JSON.stringify(v))}catch(e){}},
  del(k){try{localStorage.removeItem(p+k)}catch(e){}},
  clear(){try{Object.keys(localStorage).filter(k=>k.startsWith(p)).forEach(k=>localStorage.removeItem(k))}catch(e){}}});
const Store=mkStore('ui2:'+LIVE.id+':'),Pref=mkStore('ui2:pref:');
/* ---------- saved work from the published pages (Units 1 to 8): merged in on every load, never deleted ----------
   The published pages keep a lesson's work under u2:<lesson code>: (u2:75: for 7.5, u2:case7: for the case file) and the
   theme under u2:theme. A check answered right stays right; a mission task solved stays solved, with one try counted if
   its first try was wrong; the agree-or-disagree answers, the mission last open and the theme carry over. Nothing the new
   page already holds is overwritten, and the old keys stay as they are. Activities read their own old keys themselves. */
(function(){if(!LIVE.legacy)return;const Old=mkStore('u2:'+LIVE.legacy+':');
  const done=out=>({done:true,tries:0,hint:false,val:'',val2:'',out,bad:[]}),blank=()=>({done:false,tries:0,hint:false,val:'',val2:'',out:'',bad:[]});
  const chk=Old.get('chk',{})||{};
  Object.keys(LIVE.items||{}).forEach(id=>{if(chk[id]!==1)return;const S=Store.get('chk:'+id,null);if(S&&S.st&&S.st[0]&&S.st[0].done)return;Store.set('chk:'+id,{st:[done('✓')],cur:0})});
  const ag=Old.get('ag',{})||{},n=(LIVE.ag||[]).length;
  if(n&&Object.keys(ag).length){const A=Store.get('agree',Array(n).fill(null)),B=Store.get('agree2',Array(n).fill(null));let a2=0;
    for(let i=0;i<n;i++){if(A[i]==null&&ag['b'+i]!=null)A[i]=ag['b'+i];if(B[i]==null&&ag['a'+i]!=null)B[i]=ag['a'+i];if(B[i]!=null)a2++}
    Store.set('agree',A);Store.set('agree2',B);if(a2===n)Store.set('agShown',true)}
  /* mission progress: per case the published page notes each task (num, num1, ..., model, mc) as 1 solved or 0 tried, and
     f_<task> 1 or 0 for the first try; the new page keeps one state per case, its tasks in the order numbers, pick, decide */
  const mp=Old.get('mprog',{})||{},M=LIVE.missions;
  M.order.forEach(k=>(M.tabs[k].cases||[]).forEach(c=>{const p=mp[c.id];if(!p)return;
    const keys=c.nums.map((x,j)=>'num'+(j||'')).concat(c.pick?['model']:[]).concat(['mc']);
    const S=Store.get('mc:'+c.id,null),st=S&&S.st&&S.st.length===keys.length?S.st:keys.map(blank);
    keys.forEach((key,j)=>{if(st[j].done)return;if(p[key]===1){st[j]=done('✓');st[j].tries=p['f_'+key]===0?1:0}else if(p[key]===0&&!st[j].tries)st[j].tries=1});
    const cur=st.findIndex(x=>!x.done);Store.set('mc:'+c.id,{st,cur:cur}) }));
  const tab=Old.get('mtab',null);if(tab&&M.order.includes(tab)&&Store.get('mk',null)==null)Store.set('mk',tab);
  if(Pref.get('theme',null)==null){try{const t=JSON.parse(localStorage.getItem('u2:theme'));if(t==='dark'||t==='light')Pref.set('theme',t)}catch(e){}}
})();
/* a named wrong path: Unit 9's module has slipOf(v,wrong,tol,ans); the later units have judge(v,ans,{tol,wrong}) -> {ok,kind} */
const SLIP=UM.SLIP||{},slipOf=UM.slipOf||(UM.judge?(v,W,tol,ans)=>{const j=UM.judge(v,ans,{tol,wrong:W});return j&&!j.ok&&SLIP[j.kind]?j.kind:null}:()=>null);
window.UI2={SLIP,slipOf};
const noYet=t=>String(t||'').replace(/^Not yet\. /,'');

/* ---------- task engine: one task at a time. A task is a number (plain or in scientific notation) or a choice ---------- */
function Tasks(root,tasks,opt={}){
  const N=tasks.length,blank=()=>({done:false,tries:0,hint:false,val:'',val2:'',out:'',bad:[]});
  let S=opt.key?Store.get(opt.key,null):null;
  if(!S||!S.st||S.st.length!==N)S={st:tasks.map(blank),cur:0};
  const st=S.st;let fb=null,box=null;
  const save=()=>{if(opt.key)Store.set(opt.key,S)};
  const hintOf=t=>noYet(t.hint)||'Check the setup and the units, then try again.';
  const title=(t,i)=>`Task ${i+1}`+(t.kind?' · '+t.kind:'');
  const whyOf=t=>t.type==='num'?(t.why||''):((t.opts.find(o=>o[1])||[])[2]||'');
  function render(focus){
    const fin=!opt.compact&&S.cur===-1;let h='';
    /* the parts of a worked example with two or more answer fields: those solved stay on screen above the one being worked */
    if(opt.parts)h+=tasks.map((t,i)=>[t,st[i],i]).filter(x=>x[1].done&&x[2]!==S.cur).map(([t,s,i])=>`<p class="partdone">${IC.check}<span>Part ${i+1} of ${N}${t.label?' · '+t.label:''}</span><b>${s.out}</b></p>`).join('');
    if(!opt.compact)h+='<ol class="path">'+tasks.map((t,i)=>`<li class="${st[i].done?'done':''} ${i===S.cur?'cur':''}"><span class="nd">${st[i].done?IC.check:i+1}</span><span class="nl">${t.kind||''}</span></li>`).join('')+'</ol>';
    if(fin){const first=st.filter(s=>s.tries===0).length;
      h+=`<div class="card fin"><div class="tick">${IC.check}</div><h3>${opt.doneTitle||'Done'}</h3><p>${N} of ${N} tasks solved.</p><p>${first===N?'Every one on the first try.':first+' on the first try.'}</p>${opt.doneNote?`<p class="finnote">${opt.doneNote}</p>`:''}<div class="cta">${opt.doneCta||''}</div></div>`;
    }else h+=card(S.cur);
    const done=tasks.map((t,i)=>[t,st[i],i]).filter(x=>x[1].done);
    if(!opt.compact&&done.length)h+=`<p class="logt">Your results <button class="link" data-reset>Start over</button></p><div class="log">`+done.map(([t,s,i])=>`<details><summary>${IC.check}<span>${title(t,i)}</span><b>${s.out}</b></summary><p>${whyOf(t)}</p></details>`).join('')+'</div>';
    root.innerHTML=h;bind();
    if(focus){const f=$('[data-af]',root)||$('.field input:not(:disabled)',root);f&&f.focus({preventScroll:true})}
  }
  function card(i){
    const t=tasks[i],s=st[i];
    let h=`<article class="card task"><header><span class="kick keep">${opt.compact?(t.kick||'Stop and check'):title(t,i)+' of '+N}</span><span class="code">${t.code||''}</span></header><h3>${t.q}</h3>${t.extra||''}`;
    if(opt.parts)h+=`<p class="partq"><b>Part ${i+1} of ${N}</b>${t.label?' · '+t.label:''}</p>`;
    if(t.type==='num')h+=`<form class="ans" novalidate><div class="field">${t.key?`<span class="akey">${t.key}</span>`:''}${t.pre?`<span class="unit" style="margin:0 8px 0 0">${t.pre}</span>`:''}${t.sci?'<span data-sci></span>':`<input inputmode="decimal" autocomplete="off" aria-label="${esc(t.label||'Your answer')}" value="${esc(s.val)}" ${s.done?'disabled':''} placeholder="?">`}${t.unit?`<span class="unit">${t.unit}</span>`:''}</div>${s.done?'':'<button class="btn pri">Check</button>'}</form>${t.post?`<p class="npost">${t.post}</p>`:''}`;
    else h+=t.opts.map((o,k)=>{const bad=s.bad.includes(k),ok=s.done&&o[1];return `<button class="opt ${ok?'ok':''} ${bad?'bad':''}" data-k="${k}" ${s.done||bad?'disabled':''}><span class="l">${'ABCDEFGH'[k]}</span><span>${o[0]}${(bad||ok)&&o[2]?`<small>${o[2]}</small>`:''}</span></button>`}).join('');
    if(fb&&t.type==='num')h+=`<div class="fb ${fb.ok?'ok':'no'}" role="status"><b>${fb.ok?'Correct.':fb.soft?'':'Not yet.'}</b> ${fb.ok&&t.xkey&&fb.msg?`<span class="akey">${t.xkey}</span> `:''}${fb.msg}</div>`;
    if(s.hint&&t.hint&&!(fb&&fb.h)&&!s.done)h+=`<div class="hintbox"><b>Hint</b>${hintOf(t)}</div>`;
    h+='<footer>';
    if(s.done)h+=opt.compact?'':`<span></span><button class="btn pri" data-next data-af>${st.every(x=>x.done)?'See your results':'Next task'} ${IC.arrow}</button>`;
    else h+=(!s.hint&&t.hint?`<button class="link" data-hint>${IC.bulb} Need a hint?</button>`:'<span></span>')+(s.tries?`<span class="fine">${s.tries} ${s.tries>1?'tries':'try'} so far. Keep going.</span>`:'');
    return h+'</footer></article>';
  }
  function solve(i,out){const s=st[i];s.done=true;s.out=out;
    if(opt.parts&&i<N-1){S.cur=i+1;fb=null}   /* the next part follows; its message waits for its own answer */
    save();opt.onSolve&&opt.onSolve(i);opt.onProgress&&opt.onProgress(st.filter(x=>x.done).length)}
  function bind(){
    const rs=$('[data-reset]',root);rs&&rs.addEventListener('click',()=>{if(opt.key)Store.del(opt.key);opt.onReset?opt.onReset():location.reload()});
    const i=S.cur,t=tasks[i],s=st[i];if(!t)return;
    const form=$('form',root),slot=$('[data-sci]',root);
    if(slot&&U2.sci){box=U2.sci.make({label:t.label||'Answer'});slot.replaceWith(box.box);box.c.value=s.val;box.e.value=s.val2;box.c.placeholder='?';if(s.done)box.c.disabled=box.e.disabled=true}
    if(form)form.addEventListener('submit',e=>{e.preventDefault();let x,shown;
      if(t.sci&&box){s.val=box.c.value;s.val2=box.e.value;x=box.value();shown=isFinite(x)?box.norm(x):''}
      else{const inp=$('input',form);s.val=inp.value;x=numOf(inp.value);shown=esc(inp.value.trim())}
      if(!isFinite(x)){fb={ok:false,soft:true,msg:'Enter a number first.'};return render(true)}
      /* the task's own tolerance where it has one (a mission task in scientific notation keeps it, as the kit's engine does) */
      const tol=t.tol!=null?t.tol:t.sci?Math.abs(t.ans)*(t.rel||.005):Math.abs(t.ans)*.005;
      /* Unit 1: a right value must also have the figures the example asks for (data-sig). The published page's own code
         (U2.U1's sigWatch) judges it with U2.meas.judge after the value check and gives that slip's message after "Not yet."; the same here (the feedback block writes "Not yet." itself) */
      if(Math.abs(x-t.ans)<=tol&&t.sig&&U2.meas){const j=U2.meas.judge($('input',form).value,{ans:+t.ans,sig:+t.sig,text:t.stext,alt:t.alt,altKind:t.altkind,early:t.early,rel:.5});
        if(!j.ok){s.tries++;const m=U2.meas.SLIP[j.kind]||U2.meas.SLIP.none;fb={ok:false,msg:noYet(m)};save();render(true);const f=$('.field',root);f&&f.classList.add('shake');return}}
      if(Math.abs(x-t.ans)<=tol){
        /* the value in scientific notation follows a right answer, as the kit's notation box writes it */
        const note=t.sci&&box?(t.kind==='Calculate'?` <span class="scin">(${box.norm(x)})</span>`:` <span class="scinorm">In scientific notation: ${box.norm(x)}${t.sunit?'\u00a0'+t.sunit:''}</span>`):'';
        fb={ok:true,msg:(t.why||'')+note};solve(i,(t.pre?t.pre+' ':'')+shown+(t.unit?' '+t.unit:''));return render(true)}
      s.tries++;let m=null;
      const k=slipOf(x,t.wrong||[],tol,t.ans);if(k)m=SLIP[k];
      /* of the kit's scientific-notation slips only the two about the power of ten apply outside mole counts (Units 9 to
         11); the published pages of Units 1 to 8 give all four, and the new pages keep them */
      if(!m&&t.sci&&U2.sci){const j=U2.sci.judge(x,t.ans,t.rel||.005);if(LIVE.legacy?U2.sci.SLIP[j.kind]:(j.kind==='x10'||j.kind==='exp'))m=U2.sci.SLIP[j.kind]}
      if(m)fb={ok:false,msg:m};else if(t.miss){fb={ok:false,msg:noYet(t.miss)};if(s.tries>1)s.hint=true}else{fb={ok:false,msg:hintOf(t),h:true};s.hint=true}
      save();render(true);const f=$('.field',root);f&&f.classList.add('shake')});
    $$('.opt',root).forEach(b=>b.addEventListener('click',()=>{const k=+b.dataset.k;if(t.opts[k][1])solve(i,opt.parts?t.opts[k][0]:'✓');else{s.tries++;s.bad.push(k);save()}render(true)}));
    const hb=$('[data-hint]',root);hb&&hb.addEventListener('click',()=>{s.hint=true;fb=null;save();render()});
    const nb=$('[data-next]',root);nb&&nb.addEventListener('click',()=>{fb=null;S.cur=st.findIndex(x=>!x.done);save();render(true);if(S.cur===-1&&opt.onAll)opt.onAll()});
  }
  if(S.cur!==-1&&st[S.cur]&&st[S.cur].done)S.cur=st.findIndex(x=>!x.done);
  if(opt.compact||!tasks[S.cur]&&S.cur!==-1)S.cur=Math.max(0,Math.min(N-1,S.cur));   /* a single card has no results screen */
  render();opt.onProgress&&opt.onProgress(st.filter(x=>x.done).length);
  return {isDone:i=>st[i].done,allDone:()=>st.every(x=>x.done)};
}

/* ---------- simulations: the kit's own code, mounted where the page puts them ---------- */
function mountSims(scope=document){$$('[data-sim]',scope).forEach(d=>{if(d._m||d.dataset.on)return;d._m=1;d.dataset.on='1';   /* data-on: the kit's own mounting hooks skip it */const f=U2[d.dataset.sim];if(!f)return;
  try{f(d,{target:d.dataset.target})}catch(e){console.error('simulation '+d.dataset.sim,e)}
  U2.iconBtn&&$$('button.btn',d).forEach(U2.iconBtn);   /* Play, Pause and Reset as icons, also on a button not made with U2.btn */
  /* a picture inside the model's own wrapper (4.4's domain model) keeps the model's layout. The layout follows the shape
     the model gives its picture when it is made, then only shapes it draws on screen: a model drawn while its section is
     hidden measures no width and may pick its narrow shape (4.2's ion tiles, 4.5's deformation and conductivity), which
     would then hold it in the narrow picture column, or (kit.css sizes a picture from its shape, --ar) below the width at
     which it would draw its wide shape again. So after it is made, only a change of the picture's own shape, made while
     it is on screen, counts (a section that opens changes other styles first, before the model has drawn again). A shape
     drawn while hidden is marked stale (.ui2stale: kit.css keeps the box at the last shape that counted), and the model's
     first time on screen, two frames on, once it has drawn there, decides */
  let made=true;const ar=ms=>$$('.cv',d).forEach((cv,i)=>{const a=parseFloat(cv.style.aspectRatio);if(!a)return;
    /* a write to the picture's style that leaves its shape as it was (the house's height cap, adapter.js) is not a change */
    const same=a===cv._ui2a;cv._ui2a=a;const mine=ms&&!same&&ms.some(m=>m.target===cv);
    if(!made&&!cv.clientWidth){if(mine)cv.classList.add('ui2stale');return}
    if(!made&&ms&&!mine)return;
    cv.classList.remove('ui2stale');cv.style.setProperty('--ar',a);if(!i)d.classList.toggle('tallpic',a<1.25&&cv.parentElement===d)});ar();made=false;
  try{new MutationObserver(ar).observe(d,{subtree:true,attributes:true,attributeFilter:['style']})}catch(e){}
  try{const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&$('.cv.ui2stale',d))requestAnimationFrame(()=>requestAnimationFrame(()=>ar()))});$$('.cv',d).forEach(cv=>io.observe(cv))}catch(e){}   /* the picture itself on screen: the model draws again when its canvas is */
  $$('.simnote',d).forEach(n=>n.setAttribute('aria-live','polite'))})}

/* ---------- reading: glossary ---------- */
const GLOSS=LIVE.gloss;let glossEl=null;
document.addEventListener('click',e=>{const t=e.target.closest('.term');if(glossEl){glossEl.remove();glossEl=null}if(!t)return;
  const term=t.dataset.term||t.dataset.t,g=GLOSS[term],r=t.getBoundingClientRect();if(!g)return;glossEl=document.createElement('div');glossEl.className='card gloss';glossEl.setAttribute('role','note');
  glossEl.innerHTML=`<b>${term}</b>${g[0]}${g[1]?` <i>Spanish: ${g[1]}</i>`:''}`;document.body.append(glossEl);
  glossEl.style.left=clamp(r.left+scrollX,8,innerWidth-glossEl.offsetWidth-8)+'px';glossEl.style.top=r.bottom+scrollY+6+'px'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&glossEl){glossEl.remove();glossEl=null}});

/* ---------- reading: agree or disagree, answered before reading, again at the end, then revealed ---------- */
const AG=LIVE.ag;
(function(){if(!$('#agRows'))return;const A=Store.get('agree',AG.map(()=>null)),B=Store.get('agree2',AG.map(()=>null));let shown=Store.get('agShown',false);
  const seg=(i,arr)=>`<span class="seg" role="group" aria-label="Statement ${i+1}"><button data-i="${i}" data-v="1" aria-pressed="${arr[i]===1}">Agree</button><button data-i="${i}" data-v="0" aria-pressed="${arr[i]===0}">Disagree</button></span>`;
  const say=v=>v===null?'no answer':v?'Agree':'Disagree';
  function rows(){$('#agRows').innerHTML=AG.map((a,i)=>`<div class="ag"><span>${a[0]}</span>${seg(i,A)}</div>`).join('');
    $$('#agRows button').forEach(b=>b.onclick=()=>{A[+b.dataset.i]=+b.dataset.v;Store.set('agree',A);rows()})}
  function end(){const root=$('#agEnd');if(!root)return;const n=B.filter(x=>x!==null).length;
    root.innerHTML=`<div class="kick">${root.dataset.kick}</div><p class="fine" style="margin:0 0 4px">${root.dataset.do}</p>`
      +AG.map((a,i)=>`<div class="ag"><span>${a[0]}</span>${shown?`<span class="fine">Before: ${say(A[i])} · Now: ${say(B[i])}</span><p class="verdict"><b class="${B[i]===a[1]?'':'n'}">${a[1]?'Agree.':'Disagree.'}</b> ${a[2].replace(/^(Agree|Disagree)\. /,'')}</p>`:seg(i,B)}</div>`).join('')
      +(shown?'':`<p style="margin:12px 0 0;display:flex;gap:12px;align-items:center"><button class="btn pri" id="agShow" ${n<AG.length?'disabled':''}>Reveal</button><span class="fine">${n<AG.length?n+' of '+AG.length+' answered':'All answered.'}</span></p>`);
    $$('#agEnd .seg button').forEach(b=>b.onclick=()=>{B[+b.dataset.i]=+b.dataset.v;Store.set('agree2',B);end()});
    const s=$('#agShow');s&&(s.onclick=()=>{shown=true;Store.set('agShown',true);end()})}
  rows();end();
})();

/* ---------- reading: worked examples. Watch reveals line by line; Finish it and On your own are one task each ---------- */
$$('[data-we]').forEach(root=>{
  const ws=root.dataset.we.split(',').map(i=>LIVE.we[i]);
  if(ws[0].kind==='watch'){const w=ws[0];let shown=Store.get('we:'+w.id,Math.min(2,w.steps.length));
    const draw=()=>{const c=i=>(i<shown?'':'hid')+(i===shown-1&&shown>2?' rev':'');
      root.innerHTML=`<div class="kick keep">Worked example ${w.lvl}</div><h3>${w.q}</h3><dl>${w.steps.map((r,i)=>`<dt class="${c(i)}">${r[0]}</dt><dd class="${c(i)}">${r[1]}</dd>`).join('')}</dl>
      <footer>${shown<w.steps.length?`<button class="btn" data-n>Show the next line: ${w.steps[shown][0].toLowerCase()}</button><span class="fine">Say it to yourself first.</span>`:`<span class="fine">${IC.check} All ${w.steps.length} lines shown.</span>`}</footer>`;
      const b=$('[data-n]',root);b&&(b.onclick=()=>{shown++;Store.set('we:'+w.id,shown);draw()})};
    draw();return}
  root.innerHTML=ws.length>1?'<span class="seg" role="tablist" aria-label="Practice">'+ws.map((w,i)=>`<button role="tab" data-i="${i}">${w.lvl}</button>`).join('')+'</span>':'';
  const hosts=ws.map(w=>{const h=document.createElement('div');h.className='tasksin';root.append(h);
    /* 6.2: the example's task is a model of the lesson's own (coefficient boxes with their own Check and message) */
    if(w.kind==='model'){const d=document.createElement('div');Object.entries(w.sim).forEach(([k,v])=>d.setAttribute(k,v));
      h.innerHTML=`<article class="card task wesim"><header><span class="kick keep">Worked example ${w.lvl}</span></header><h3>${w.q}</h3></article>`;
      h.firstChild.append(d);w.after.forEach(([c,t])=>{const p=document.createElement('p');if(c)p.className=c;p.innerHTML=t;h.firstChild.append(p)});return h}
    const x=w.steps.length?'<dl>'+w.steps.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')+'</dl>':'';
    const base={kick:'Worked example '+w.lvl,q:w.q,extra:x?`<div class="xtra">${x}</div>`:'',hint:w.hint};
    /* one task per answer field: a single field is the whole example; with two or more each is a part, checked in turn, and
       only the last one's right answer shows the worked answer, as the kit's reader shows it once every field is right */
    const one=(p,why)=>p.type==='sel'?{...base,type:'choice',label:p.aria,key:p.key,opts:p.opts.map(o=>[o[1],o[0]==='ok'?1:0,o[0]==='ok'?(why&&w.xkey?`<span class="akey">${w.xkey}</span> `:'')+why:noYet(w.msg)])}
      :{...base,type:'num',key:p.key,xkey:why?w.xkey:'',pre:p.pre,unit:p.unit,post:p.post,ans:p.ans,tol:p.tol,sig:p.sig,stext:p.stext,alt:p.alt,altkind:p.altkind,early:p.early,sci:p.sci,rel:p.rel,sunit:p.sunit,label:p.aria,wrong:p.wrong,why,miss:w.msg};
    const ts=w.type==='multi'?w.parts.map((p,k)=>one(p,k===w.parts.length-1?w.wex:'')):[one(w,w.wex)];
    Tasks(h,ts,{compact:true,key:'we:'+w.id,parts:ts.length>1});return h});
  const show=i=>{$$('[role=tab]',root).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));hosts.forEach((h,k)=>h.hidden=k!==i)};
  $$('[role=tab]',root).forEach(b=>b.onclick=()=>show(+b.dataset.i));show(0)});

/* ---------- reading: check questions. The kit shuffles the options; here each takes a fixed turn ---------- */
$$('[data-check]').forEach(el=>{const id=el.dataset.check,it=LIVE.items[id];if(!it)return;const k=parseInt(id.slice(id.lastIndexOf('-r')+2));   /* the check's number turns its choices: u31-r2, or r2 and r5b in 2.1 */
  Tasks(el,[{type:'choice',code:`Objective ${it.obj} · ${(LIVE.obj[it.obj]||{}).teks||''}`,q:it.q,opts:turn(it.opts,k)}],{compact:true,key:'chk:'+id})});
if($('#vocab'))$('#vocab').innerHTML=LIVE.vocab.map(t=>`<div><button class="term" data-term="${esc(t)}">${t}</button><i>${(GLOSS[t]||[])[1]||''}</i></div>`).join('');
if($('#s-read'))mountSims($('#s-read'));
/* Units 1 to 8: models that the lessons' own code mounts in the missions area (it watches #mbody) get the icon buttons too */
const iconSweep=(root,sel)=>{if(!U2.iconBtn||typeof MutationObserver==='undefined')return;let q=0;
  const run=()=>{q=0;$$(sel,root).forEach(U2.iconBtn)};run();
  new MutationObserver(rs=>{if(!q&&rs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))q=requestAnimationFrame(run)}).observe(root,{childList:true,subtree:true})};
if($('#mbody'))try{iconSweep($('#mbody'),'.sim button.btn')}catch(e){}

/* ---------- missions: one case and one task at a time ---------- */
/* the case file page (LIVE.page 'case', case.html) has no reading: its parts (briefing, evidence files, recommendation)
   are its missions, shown as steps, each with its count */
const CASE=LIVE.page==='case';
const MIS=LIVE.missions,MK=MIS.order;
let mk=Store.get('mk',MK[0]),caseI=Store.get('caseI',{});if(!MK.includes(mk))mk=MK[0];
const caseDone=c=>{const s=Store.get('mc:'+c.id,null);return !!(s&&s.st&&s.st.length&&s.st.every(x=>x.done))};
/* an activity reports how many of its total it has done (api.done), under the kit's own key, as on the published page */
const KS=U2.store||{get:(k,d)=>d,set(){}},actN=k=>(KS.get('cdone',{})||{})[k]||0;
const mDone=k=>MIS.tabs[k].act?actN(k)>=MIS.tabs[k].total:MIS.tabs[k].cases.every(caseDone);
const tabMission=()=>{const t=$('#tabM');if(t)t.textContent=MK.filter(mDone).length+'/'+MK.length};
/* the kit's missions controller words a task the lesson leaves unworded this way; the new page keeps them */
const KIT={num:'Not yet. Check which quantities to compare, then try again.',pickQ:'Which model first explained this evidence?',pickLabel:'Model',
  pickNo:name=>`Not ${name}. Ask which model first had the idea this evidence needs. Earlier models lacked it; later ones inherited it.`};
window.UI2KIT={num:KIT.num};   /* guard.js: the line a number task's bare "Not yet." takes when a hold leaves it */
function caseTasks(m,c,ci){const P=c.pick,teks=(LIVE.obj[c.obj]||{}).teks||'';
  return c.nums.map(n=>({type:'num',kind:'Calculate',code:'SEP 2(C)',unit:n.unit,ans:n.ans,tol:n.tol,sci:n.sci,rel:n.rel,q:n.q,wrong:n.wrong,why:n.why,hint:n.hint,miss:n.hint?null:KIT.num}))
    .concat(P?[{type:'choice',kind:m.pickLabel||KIT.pickLabel,code:m.pickTeks||teks,q:P.q||m.pickQ||KIT.pickQ,
      opts:(P.opts||m.picks).map(o=>[(o[2]||'')+o[1],o[0]===P.ans?1:0,o[0]===P.ans?(/^Correct\b/.test(P.why)?'':'Correct. ')+P.why:(P.no||m.pickNo||KIT.pickNo(o[1]))])}]:[])
    .concat([{type:'choice',kind:'Decide',code:'SEP 3(A)',q:c.q,opts:turn(c.opts,ci+1)}])}
const partCount=k=>{const t=MIS.tabs[k];return t.act?`${Math.min(actN(k),t.total)}/${t.total}`:`${t.cases.filter(caseDone).length}/${t.cases.length}`};
function missionChips(){$('#mPick').innerHTML=MK.map((k,i)=>{const d=mDone(k);return `<button class="chip ${d?'done':''}" data-m="${k}" aria-pressed="${k===mk}">${d?IC.check:`<i>${i+1}</i>`}<span>${MIS.tabs[k].title}</span>${CASE?`<small>${partCount(k)}</small>`:''}</button>`}).join('')}
/* the line above the title: the mission's place and subtitle, or on the case file page the case file's own line */
const kick=(m,mi)=>CASE?LIVE.kick:`Mission ${mi+1} of ${MK.length} · ${m.sub}`;
function mset(k,ci){mk=k;Store.set('mk',mk);if(ci!=null){caseI[k]=ci;Store.set('caseI',caseI)}mcase()}
/* ---------- missions: an activity. The lesson's own code (window.MISSIONS[k].mount, from its missions data, loaded
   unchanged) draws into the host and reports through the kit's api: store (the kit's, under the published page's keys),
   reveal, done(n) and next() ---------- */
const reveal=el=>{const d=el.getBoundingClientRect().bottom+16-innerHeight;if(d>0)scrollBy({top:d,behavior:'smooth'})};
function mact(){const m=MIS.tabs[mk],mi=MK.indexOf(mk),own=(window.MISSIONS||{})[mk];
  $('#mKick').textContent=kick(m,mi);$('#mH1').innerHTML=m.title;
  $('#mCases').innerHTML=`<div class="actwrap">${CASE?`<p class="caselead">${m.intro}</p>`:`<details class="card actbrief" open><summary>Mission brief</summary><p>${m.intro}</p></details>`}
    <div class="actprog" role="status"><span id="mScore"></span><span class="bar2"><i id="actBar"></i></span></div>
    <div class="acthost docked" data-act="${mk}"></div><div class="card actend" id="actEnd" hidden></div></div>`;
  const upd=()=>{const n=Math.min(actN(mk),m.total);$('#mScore').textContent=`${n} of ${m.total} done`;$('#actBar').style.width=(100*n/m.total)+'%';missionChips();tabMission();
    const e=$('#actEnd'),nm=MK.find(k=>!mDone(k));e.hidden=!mDone(mk);
    if(mDone(mk))e.innerHTML=`<span class="fine">${IC.check} ${CASE?'Part complete.':'Mission complete.'}</span>`+(nm?`<button class="btn pri" data-m="${nm}">${CASE?'Next':'Next mission'}: ${MIS.tabs[nm].title} ${IC.arrow}</button>`:LIVE.next?`<a class="btn pri" href="${LIVE.next.href}">${LIVE.next.label} ${IC.arrow}</a>`:'')};
  const host=$('#mCases .acthost');
  if(!own||typeof own.mount!=='function'){host.textContent='This activity could not be loaded.';return}
  try{own.mount(host,{store:U2.store,reveal,done(n){const d=KS.get('cdone',{})||{};d[mk]=Math.max(d[mk]||0,n);KS.set('cdone',d);upd()},
    next(){const i=MK.indexOf(mk);if(MK[i+1]){mset(MK[i+1]);top0()}else{upd();const e=$('#actEnd');e.hidden=false;if(!mDone(mk))e.innerHTML=LIVE.next?`<span></span><a class="btn pri" href="${LIVE.next.href}">${LIVE.next.label} ${IC.arrow}</a>`:'';reveal(e)}}})}
  catch(e){console.error('activity '+mk,e)}
  try{iconSweep(host,'button.btn')}catch(e){}try{actHost(host)}catch(e){console.error('activity host',e)}upd()}

/* ---------- the activity host's refinements; the activity's own code and markup are unchanged ----------
   1. Enter in an answer box presses that task's own Check button (the nearest one around the box), as Enter submits a
      standard case. A box inside a form is left to its form.
   2. A unit's settings (window.UI2ACT, from its unit.js) name its task lists: tasks (one task), ok (the class of a solved
      one), head (its title line), input and unit. A solved task folds to its title line, with the student's answer and a
      check mark, and opens again when its title is pressed; the task solved last stays open with its explanation. A task
      that appears is brought into view.
   3. The activity's two columns: the source (model) and the task list. By default the published layout, the case card's
      source column (.case > .ev) beside its tasks (.case > .tasks); a unit's settings may name others (cols: model, list;
      Unit 7 keeps its model in .tasks). Side by side, the source stays in view under the top bar while the task list
      scrolls, as on the published page; a source taller than the window scrolls inside its own frame. Only classes,
      attributes and generated text (CSS) are added, so the activity's text and code are as published. */
function actHost(host){const A=window.UI2ACT||{},T=A.tasks,C=A.cols||{model:':scope>.case>.ev',list:':scope>.case>.tasks'};
  host.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;const i=e.target;
    if(!i.matches||!i.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit])')||i.form)return;
    for(let p=i.parentElement;p&&p!==host.parentElement;p=p.parentElement){const b=[...p.querySelectorAll('button')].find(x=>/^Check\b/.test(x.textContent.trim())&&!x.disabled&&x.offsetParent);
      if(b){e.preventDefault();b.click();return}}});
  if(!T&&!C)return;
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=null,first=true,q=0;
  const fold=()=>{const ts=$$(T.tasks,host);
    ts.forEach(t=>{const ok=t.classList.contains(T.ok),h=$(T.head,t);if(!h)return;t.classList.add('ui2task');
      if(!h._ui2){h._ui2=1;h.classList.add('ui2head');
        const tog=()=>{if(!t.classList.contains(T.ok))return;t.classList.toggle('ui2fold');h.setAttribute('aria-expanded',String(!t.classList.contains('ui2fold')))};
        h.addEventListener('click',tog);h.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&h.getAttribute('role')==='button'){e.preventDefault();tog()}})}
      if(ok&&!t._ui2ok){t._ui2ok=1;if(!first)last=t;const i=$(T.input,t),u=T.unit&&$(T.unit,t);
        h.dataset.ui2ans=i?(i.value.trim()+(u?' '+u.textContent.trim():'')):'';h.setAttribute('role','button');h.tabIndex=0}
      if(ok&&t!==last&&!t._ui2seen){t._ui2seen=1;t.classList.add('ui2fold');h.setAttribute('aria-expanded','false')}});
    if(last&&!last._ui2shown){last._ui2shown=1;ts.filter(t=>t!==last&&t.classList.contains(T.ok)).forEach(t=>{t.classList.add('ui2fold');$(T.head,t)&&$(T.head,t).setAttribute('aria-expanded','false')});
      const nx=ts.find(t=>!t.classList.contains(T.ok)&&t.offsetParent);
      if(nx)requestAnimationFrame(()=>nx.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}))}
    first=false};
  const stick=()=>{const m=$(C.model,host),l=$(C.list,host);if(!m||!l)return;
    const bar=$('.bar'),top=(bar?bar.getBoundingClientRect().height:56)+12,room=innerHeight-top-12;host.style.setProperty('--ui2top',top+'px');
    /* the activity's own sticky rules for the published frame (top: its bar's height plus its docked header's, --barh and
       --mhh, which that page's code sets) take the new top bar instead: there is no header between it and the activity */
    host.style.setProperty('--barh',top+'px');host.style.setProperty('--mhh','0px');
    const a=m.getBoundingClientRect(),c=l.getBoundingClientRect(),side=a.width>0&&c.width>0&&(a.left>=c.right-2||c.left>=a.right-2);
    /* a column's own height, from its content: side by side in a grid both columns stretch to the taller one */
    const tall=c=>{const k=[...c.children].filter(x=>x.offsetParent);if(!k.length)return c.offsetHeight;
      return Math.max(...k.map(x=>x.getBoundingClientRect().bottom))-c.getBoundingClientRect().top+(parseFloat(getComputedStyle(c).paddingBottom)||0)};
    /* side by side, the model stays in view beside the task list; a model taller than the window scrolls in its own frame */
    const over=side&&tall(m)>room;host.style.setProperty('--ui2room',room+'px');
    m.classList.toggle('ui2stick',side);m.classList.toggle('ui2scroll',over);host.dataset.ui2stick=side?(over?'model, scrolling':'model'):''};
  const run=()=>{q=0;if(T)fold();if(C)stick()};run();
  if(typeof MutationObserver!=='undefined')new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
  if(window._ui2rs)removeEventListener('resize',window._ui2rs);window._ui2rs=()=>{if(!q)q=requestAnimationFrame(run)};addEventListener('resize',window._ui2rs)}
function mcase(){if(MIS.tabs[mk].act)return mact();const m=MIS.tabs[mk],cs=m.cases,i=clamp(caseI[mk]||0,0,cs.length-1),c=cs[i],o=LIVE.obj[c.obj]||{teks:''},mi=MK.indexOf(mk);
  $('#mKick').textContent=kick(m,mi);$('#mH1').innerHTML=m.title;
  $('#mCases').innerHTML=`<div class="work"><div class="card casecard"><div class="kick keep">Case ${i+1} of ${cs.length} · ${c.ctx} <span class="code">· Objective ${c.obj} · ${o.teks}</span></div><h2>${c.title}</h2>${c.ev}
      <details class="fine how"><summary>How to work these cases</summary><p>${m.intro}</p></details></div>
    <div><div class="cpath" role="group" aria-label="Cases"><span class="lab">Case</span>${cs.map((x,k)=>`<button data-case="${k}" title="${esc(x.title.replace(/<[^>]+>/g,''))}" ${k===i?'aria-current="step"':''}><b></b></button>`).join('')}<span class="mscore" id="mScore"></span></div><div id="cTasks"></div></div></div>`;
  mountSims($('#mCases'));
  const upd=()=>{const n=cs.filter(caseDone).length;$('#mScore').textContent=n+' of '+cs.length+' cases solved';
    $$('#mCases .cpath button').forEach((b,j)=>{const d=caseDone(cs[j]);b.classList.toggle('done',d);$('b',b).innerHTML=d?IC.check:j+1;b.setAttribute('aria-label',`Case ${j+1}${d?', solved':''}`)});missionChips();tabMission()};
  const cta=()=>{const left=cs.findIndex(x=>!caseDone(x)),nm=MK.find(k=>!mDone(k));
    return left>=0?`<button class="btn pri" data-case="${left}">Next case ${IC.arrow}</button>`
      :nm?`<button class="btn pri" data-m="${nm}">${cs.every(caseDone)&&m.next&&MK[mi+1]===nm?'Next mission':'Next mission: '+MIS.tabs[nm].title} ${IC.arrow}</button>`
      :LIVE.next?`<a class="btn pri" href="${LIVE.next.href}">${LIVE.next.label} ${IC.arrow}</a>`:''};
  Tasks($('#cTasks'),caseTasks(m,c,i),{key:'mc:'+c.id,doneTitle:'Case solved',get doneCta(){return cta()},get doneNote(){return cs.every(caseDone)?m.next||'':''},onReset:()=>mcase(),onProgress:upd,onAll:upd});
}
/* the page's own mission chips, Next mission buttons and case path; a lesson's own markup may use the same attributes for
   something else (Unit 1's case file: data-m on its instrument buttons), so only known keys outside its content count */
document.addEventListener('click',e=>{const own=x=>x&&!x.closest('.acthost, .casecard')?x:null;
  const m0=own(e.target.closest('[data-m]')),m=m0&&MK.includes(m0.dataset.m)?m0:null,c=own(e.target.closest('.cpath [data-case]'));
  if(m){mset(m.dataset.m);top0()}else if(c){caseI[mk]=+c.dataset.case;Store.set('caseI',caseI);mcase();top0()}});
mcase();

/* ---------- shell ---------- */
const SCREENS=CASE?['mission']:['read','mission'];
function show(id){if(!SCREENS.includes(id))id=SCREENS[0];$$('.screen').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===id));
  document.body.classList.toggle('is-read',id==='read');closePop();mark(id);top0();onScroll();U2.kickAll&&U2.kickAll();
  /* the front page's Continue band reads this: the page last opened and the part of it on screen */
  Pref.set('last',{id:LIVE.id,screen:id,at:Date.now()})}
const closePop=()=>{$('#pop').classList.remove('on');$('#bAa').setAttribute('aria-expanded',false)};
/* a link to a part of this page (#read, #mission) switches here: in a srcdoc frame the browser would resolve it against
   the parent page's address and leave the lesson */
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]'),a=e.target.closest('a[href^="#"]'),h=a&&a.getAttribute('href').slice(1);
  if(b)show(b.dataset.go);else if(a&&SCREENS.includes(h)){e.preventDefault();show(h)}else if(!e.target.closest('#pop,#bAa'))closePop()});
function onScroll(){const on=!!$('#s-read')&&$('#s-read').classList.contains('on'),m=document.documentElement.scrollHeight-innerHeight;const f=m>0?scrollY/m:0;$('#prog').style.width=!on?'0':(paged?(secI+f)/SECS.length:f)*100+'%'}
addEventListener('scroll',onScroll,{passive:true});
$('#bAa').onclick=e=>{const on=$('#pop').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',on)};
const theme=t=>{document.documentElement.dataset.theme=t;Pref.set('theme',t);$$('#segTheme button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===t));U2.kickAll&&requestAnimationFrame(()=>U2.kickAll())};
$$('#segTheme button').forEach(b=>b.onclick=()=>theme(b.dataset.t));theme(Pref.get('theme','light'));
const teach=on=>{document.body.classList.toggle('teacher',on);$('#swTeach').setAttribute('aria-pressed',on)};
$('#swTeach').onclick=()=>teach(!document.body.classList.contains('teacher'));
if(/[?&]teacher=1/.test(location.search))teach(true);
$('#bReset').onclick=()=>{if(confirm('Clear your saved answers for this lesson?')){Store.clear();location.reload()}};
if($('#bPrint'))$('#bPrint').onclick=()=>{closePop();print()};
let fs=Pref.get('fs',0)||parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||18;
const setFs=d=>{fs=clamp(fs+d,15,24);document.documentElement.style.setProperty('--fs',fs+'px');if(d)Pref.set('fs',fs)};
$('#fMinus').onclick=()=>setFs(-1);$('#fPlus').onclick=()=>setFs(1);if(Pref.get('fs',0))setFs(0);
if($('#swSimple'))$('#swSimple').onclick=e=>{const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$$('[data-simple]').forEach(p=>{if(!p._full)p._full=p.innerHTML;p.innerHTML=on?p.dataset.simple:p._full})};
/* read aloud: a symbol drawn as an image with a label (a nuclide symbol) is read by its label, not as its run-together digits */
const spoken=p=>{const c=p.cloneNode(true);c.querySelectorAll('[role=img][aria-label]').forEach(e=>e.replaceWith(' '+e.getAttribute('aria-label')+' '));return c.textContent};
$$('[data-listen]').forEach(b=>b.onclick=()=>{if(!('speechSynthesis' in window))return;if(speechSynthesis.speaking){speechSynthesis.cancel();b.textContent='Listen';return}
  const u=new SpeechSynthesisUtterance($$('#'+b.dataset.listen+' > p').map(spoken).join(' '));u.rate=.95;u.onend=()=>b.textContent='Listen';speechSynthesis.speak(u);b.textContent='Stop'});

/* ---------- reading: one section at a time, or the whole chapter on one page ---------- */
const SECS=$$('#s-read article > section'),RAIL=$$('.read-rail a'),POPA=$$('#pop a[data-sec]');
let secI=clamp(Store.get('sec',0),0,SECS.length-1),paged=Pref.get('paged',true);
function pagerBar(){const p=$('#pager'),n=SECS.length,t=i=>SECS[i].dataset.title;if(!p||!n)return;
  if(!paged){p.innerHTML=`<span class="mid"></span><button class="btn pri" data-go="mission"><span>Start missions</span> ${IC.arrow}</button>`;return}
  p.innerHTML=(secI?`<button class="btn" data-sec-go="${secI-1}">${IC.back} <span>${t(secI-1)}</span></button>`:'<span></span>')+`<span class="mid">Section ${secI+1} of ${n}</span>`
    +(secI<n-1?`<button class="btn pri" data-sec-go="${secI+1}"><span>Next: ${t(secI+1)}</span> ${IC.arrow}</button>`:`<button class="btn pri" data-go="mission"><span>Start missions</span> ${IC.arrow}</button>`)}
function goSec(i,scroll=true){const from=secI;secI=clamp(i,0,SECS.length-1);Store.set('sec',secI);const seen=Store.get('seen',[]);if(!seen.includes(secI)){seen.push(secI);Store.set('seen',seen)}
  if('speechSynthesis' in window&&speechSynthesis.speaking){speechSynthesis.cancel();$$('[data-listen]').forEach(b=>b.textContent='Listen')}
  SECS.forEach((s,k)=>s.hidden=paged&&k!==secI);
  /* the turn: a section comes in from the side it lies on (the next from the right, the one before from the left). Only
     the section coming in moves, and only sideways, so a model in it measures its usual width while it does */
  if(paged&&scroll&&secI!==from&&SECS[secI]){const t=SECS[secI];t.classList.remove('turn-n','turn-p');void t.offsetWidth;t.classList.add(secI>from?'turn-n':'turn-p')}
  [RAIL,POPA].forEach(L=>L.forEach((a,k)=>{a.classList.toggle('on',k===secI);a.classList.toggle('seen',seen.includes(k)&&k!==secI)}));
  pagerBar();if(scroll&&SECS.length){if(paged)top0();else SECS[secI].scrollIntoView({block:'start'})}
  onScroll();U2.kickAll&&U2.kickAll()}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-sec]'),b=e.target.closest('[data-sec-go]');
  if(a){e.preventDefault();closePop();show('read');goSec(SECS.findIndex(s=>s.id===a.dataset.sec))}else if(b)goSec(+b.dataset.secGo)});
$$('#segLayout button').forEach(b=>b.onclick=()=>{paged=b.dataset.l==='sec';Pref.set('paged',paged);$$('#segLayout button').forEach(x=>x.setAttribute('aria-pressed',x===b));goSec(secI)});
$$('#segLayout button').forEach(x=>x.setAttribute('aria-pressed',(x.dataset.l==='sec')===paged));
addEventListener('scroll',()=>{if(paged||!$('#s-read')||!$('#s-read').classList.contains('on'))return;let k=0;SECS.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)k=i});
  if(k!==secI){secI=k;const seen=Store.get('seen',[]);if(!seen.includes(k)){seen.push(k);Store.set('seen',seen)}RAIL.forEach((a,i)=>{a.classList.toggle('on',i===k);a.classList.toggle('seen',seen.includes(i)&&i!==k)})}},{passive:true});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(SCREENS.includes(h))show(h)});
/* Left and Right turn the section, in the paged reading only and never from inside a control or a model (their sliders and
   lists use the arrows themselves). A sideways swipe does the same on a touch screen, unless it starts in a model, a field
   or something that scrolls sideways (a wide table) */
const turnable=()=>paged&&SECS.length>1&&!!$('#s-read')&&$('#s-read').classList.contains('on');
const OWN='input,select,textarea,button,a,summary,[contenteditable],[data-sim],[role=slider],[role=tab],[role=radio],[role=listbox],.pop,.drawer';
document.addEventListener('keydown',e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!turnable())return;
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||(e.target.closest&&e.target.closest(OWN)))return;
  const to=clamp(secI+d,0,SECS.length-1);if(to!==secI){e.preventDefault();goSec(to)}});
{let t0=null;const sideways=el=>{for(let n=el;n&&n!==document.body;n=n.parentElement){if(n.scrollWidth>n.clientWidth+2&&/(auto|scroll)/.test(getComputedStyle(n).overflowX))return true}return false};
  const art=$('#s-read article');
  if(art){art.addEventListener('touchstart',e=>{const t=e.touches[0];t0=e.touches.length===1&&turnable()&&!e.target.closest('[data-sim],input,select,textarea,canvas,.pop')&&!sideways(e.target)?{x:t.clientX,y:t.clientY,at:Date.now()}:null},{passive:true});
    art.addEventListener('touchend',e=>{if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0.x,dy=t.clientY-t0.y,quick=Date.now()-t0.at<700;t0=null;
      if(!quick||Math.abs(dx)<70||Math.abs(dx)<2.2*Math.abs(dy)||String(getSelection&&getSelection())!=='')return;
      const to=clamp(secI+(dx<0?1:-1),0,SECS.length-1);if(to!==secI)goSec(to)},{passive:true});
    art.addEventListener('touchcancel',()=>{t0=null},{passive:true})}}
if(SECS.length)goSec(secI,false);
show(SCREENS.includes(location.hash.slice(1))?location.hash.slice(1):SCREENS[0]);
})();

(function(){
/* The drawing finish: a soft light on the filled shapes of a drawing, so that a flat sketch reads as objects.
   Where: every drawing of the reading the build marks (figure[data-fin], flags in patches.py), and every drawing a model
   makes in SVG (an svg inside .sim; the models' canvases get the same look from finish2d.js).
   What: a dot or ball gets a highlight and a darker edge (flag c, or cLO-HI for a range of radii); any other filled shape
   light from the upper left, or an even light from above when it is a rectangle or a long bar, so a bar keeps one color
   along its length (v); and, in a reading drawing only, a soft shadow under the shape (s). A reading drawing also gets:
   a faint light on a card or box drawn in a paper color with an outline, and a shadow under it when it stands alone
   (p; tiles packed in a grid get the light and no shadow); a light on a tinted tile with an outline in its own color
   (t); and a soft shadow under a thick colored line such as a wave or a pipe (l). A model's drawing gets the same
   cards, tiles and lines; there the shadow of a card or a line is a shape of its own laid under it (at most 24 cards
   and 12 lines a drawing), and balls and other shapes get no shadow.
   How: the light is a second shape laid over the first, with a see-through gradient. The drawing's own markup, colors
   and words stay as written; a model's shapes are not touched at all, and the added shapes carry no id, class or data
   of the shape they copy, so a model's own lookups never meet them. When a model redraws or moves a shape, its drawing
   is finished again. If that costs a slow machine more than 5 ms while the drawing keeps changing, the finish waits
   until the drawing has been still for half a second.
   Left alone: a shape in a panel color with no outline, a dashed outline (an empty place), a see-through wash, a shape that fills most of the drawing,
   one already drawn with a gradient, a line that only has the default fill, rings around one center (a wheel or a
   target is flat, not a ball), icons in buttons, and everything when window.U2NOFIN is set. A drawing is finished the
   first time it comes into view, because a hidden drawing has no sizes to measure. */
const NS='http://www.w3.org/2000/svg',GEO=['cx','cy','r','rx','ry','x','y','width','height','d','points','transform','clip-path'];
const rgb=s=>{const m=/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+%?))?/.exec(s||'');if(m)return[+m[1],+m[2],+m[3],m[4]==null?1:m[4].endsWith('%')?parseFloat(m[4])/100:+m[4]];
  const c=/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?/.exec(s||'');return c?[c[1]*255,c[2]*255,c[3]*255,c[4]==null?1:+c[4]]:null};
const stop=(o,c,a)=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`;
let seq=0,panel=[],panelAt=-1e9;
function tokens(){const t=Date.now();if(t-panelAt<800)return;panelAt=t;const p=document.createElement('i');p.style.display='none';document.body.append(p);
  panel=['--paper','--paper2','--sunk','--surface','--bg','--line','--line2'].map(n=>{p.style.color='';p.style.color=`var(${n})`;return p.style.color?rgb(getComputedStyle(p).color):null}).filter(Boolean);p.remove()}
const isPanel=c=>panel.some(p=>Math.abs(p[0]-c[0])+Math.abs(p[1]-c[1])+Math.abs(p[2]-c[2])<7);
const strip=svg=>svg.querySelectorAll('[data-fin]').forEach(x=>x.remove());
/* shadow: true puts a shadow on the shape itself (a reading drawing); 'under' adds it as a shape of its own under the
   shape (a model's drawing, whose own shapes are never changed), for cards and thick lines only; false gives none. */
function light(svg,flagText,shadow){
  tokens();
  const flags=flagText.split(' '),has=k=>flags.some(f=>f[0]===k),cf=flags.find(f=>f[0]==='c')||'',cr=/^c([\d.]+)-([\d.]+)$/.exec(cf),lo=cr?+cr[1]:2.2,hi=cr?+cr[2]:34;
  const id='fin'+(seq++)+Math.random().toString(36).slice(2,7),vb=svg.viewBox.baseVal,area=(vb&&vb.width*vb.height)||1e9;
  const defs=document.createElementNS(NS,'defs');defs.setAttribute('data-fin','d');
  defs.innerHTML=`<radialGradient id="${id}b" cx=".36" cy=".3" r=".78">${stop(0,'#fff',.72)+stop(.3,'#fff',.16)+stop(.62,'#000',0)+stop(1,'#000',.36)}</radialGradient>`
    +`<radialGradient id="${id}B" cx=".36" cy=".3" r=".82">${stop(0,'#fff',.4)+stop(.4,'#fff',.08)+stop(.7,'#000',0)+stop(1,'#000',.2)}</radialGradient>`
    +`<linearGradient id="${id}v" x1=".3" y1="0" x2=".7" y2="1">${stop(0,'#fff',.26)+stop(.42,'#fff',0)+stop(.58,'#000',0)+stop(1,'#000',.13)}</linearGradient>`
    +`<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1">${stop(0,'#fff',.2)+stop(.42,'#fff',0)+stop(.58,'#000',0)+stop(1,'#000',.11)}</linearGradient>`
    +`<linearGradient id="${id}p" x1=".2" y1="0" x2=".8" y2="1">${stop(0,'#fff',.5)+stop(.5,'#fff',0)+stop(.6,'#000',0)+stop(1,'#000',.06)}</linearGradient>`
    +`<linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1">${stop(0,'#fff',.5)+stop(.5,'#fff',0)+stop(.62,'#000',0)+stop(1,'#000',.1)}</linearGradient>`
    +`<filter id="${id}s" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="1.3" stdDeviation="1.7" flood-color="#0b1f1a" flood-opacity=".2"/></filter>`
    +`<filter id="${id}S" x="-20%" y="-25%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0b1f1a" flood-opacity=".17"/></filter>`
    +`<filter id="${id}l" x="-10%" y="-80%" width="120%" height="280%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.4" flood-color="#0b1f1a" flood-opacity=".26"/></filter>`
    +`<filter id="${id}u" x="-30%" y="-40%" width="160%" height="200%"><feGaussianBlur stdDeviation="2.6"/><feOffset dy="2"/></filter>`
    +`<filter id="${id}w" x="-12%" y="-90%" width="124%" height="300%"><feGaussianBlur stdDeviation="1.4"/><feOffset dy="1.5"/></filter>`;
  const list=[],thick=[];let lines=0,unders=0;
  /* a shape of the finish: the geometry of a shape and nothing else of it */
  const copy=(el,css)=>{const t=document.createElementNS(NS,el.tagName);for(const a of GEO)if(el.hasAttribute(a))t.setAttribute(a,el.getAttribute(a));
    t.setAttribute('data-fin','1');t.setAttribute('aria-hidden','true');
    const st=el.style,keep=['transform','transformOrigin','transformBox','clipPath','d'].map(k=>st[k]?k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+':'+st[k]+';':'').join('');
    t.setAttribute('style',keep+css+';pointer-events:none');return t};
  svg.querySelectorAll('circle,ellipse,rect,path,polygon').forEach(el=>{
    if(el.closest('defs,marker,pattern,clipPath,mask,symbol'))return;
    const cs=getComputedStyle(el),f=cs.fill;if(!f||f.startsWith('url')||cs.visibility==='hidden'||cs.display==='none')return;
    const sw=cs.stroke&&cs.stroke!=='none'?parseFloat(cs.strokeWidth)||0:0,sc=sw?rgb(cs.stroke):null,dash=cs.strokeDasharray&&cs.strokeDasharray!=='none';
    if(f==='none'){ /* a thick colored line (a wave, a pipe): a soft shadow under it */
      if(!shadow||!has('l')||!has('s')||el.tagName!=='path'||sw<2.6||dash||!sc||isPanel(sc)||Math.max(sc[0],sc[1],sc[2])-Math.min(sc[0],sc[1],sc[2])<60||el.style.filter||el.getAttribute('filter'))return;
      let lb;try{lb=el.getBBox()}catch(e){return}if(!lb||lb.width<8||lb.height<8)return;
      if(shadow===true){el.style.filter='url(#'+id+'l)';lines++}else thick.push({el,cs});return}
    const c=rgb(f);if(!c)return;
    if(c[0]+c[1]+c[2]===0&&cs.stroke!=='none'&&!el.closest('[fill]')&&!el.style.fill)return;
    const own=c[3]*(+cs.fillOpacity||1)*(+cs.opacity||1);let eff=own;for(let g=el.parentElement;g&&g!==svg;g=g.parentElement)eff*=+getComputedStyle(g).opacity||1;
    let kind='';
    if(isPanel(c)){if(!has('p')||!sw||dash||eff<.9)return;kind='p'} /* a card or a box in a paper color, with an outline */
    else if(eff<.45){if(!has('t')||el.tagName!=='rect'||!sw||dash||eff<.1||!sc||isPanel(sc))return;kind='t'} /* a tinted tile with an outline in its own color */
    let b;try{b=el.getBBox()}catch(e){return}if(!b||b.width<=0||b.height<=0)return;
    if(!kind&&sw&&!dash&&has('p')&&el.tagName==='rect'&&eff>=.9&&b.width*b.height>.3*area)kind='p'; /* a large colored card */
    const disc=(el.tagName==='circle'||el.tagName==='ellipse')&&Math.abs(b.width-b.height)<.2*b.width,round=!kind&&disc,q=el.getBoundingClientRect();
    list.push({el,cs,b,own,eff,round,disc,kind,q,r:b.width/2,x:q.left+q.width/2,y:q.top+q.height/2,w:q.width})});
  const cards=list.filter(o=>o.kind),near=(a,z)=>a.left<z.right+3&&z.left<a.right+3&&a.top<z.bottom+3&&z.top<a.bottom+3;
  /* a card stands alone when no card of about its size touches it: tiles packed in a grid get the light but no shadow */
  const alone=o=>!cards.some(p=>{if(p===o||!near(o.q,p.q))return false;const A=o.q.width*o.q.height,Z=p.q.width*p.q.height;return A<4*Z&&Z<4*A});
  const rings=list.filter(o=>o.disc);let n=0;
  list.forEach(o=>{const{el,cs,b,own,eff,round,disc,r,kind}=o;let g=null;const m=Math.min(b.width,b.height),a=b.width*b.height;
    const ring=disc&&rings.some(p=>p!==o&&Math.abs(p.x-o.x)<.7&&Math.abs(p.y-o.y)<.7&&Math.abs(p.w-o.w)>.12*Math.max(p.w,o.w));
    if(kind==='p'){if(m<14||a>.95*area||ring)return;g='p'} /* rings in a paper color around one center (a target) stay flat */
    else if(kind==='t'){if(m<8||a>.3*area)return;g='t'}
    else if(round&&!ring){if(!has('c')||r<lo)return;g=r<=hi?'b':'B'}
    else{if(!has('v')||Math.min(b.width,b.height)<5||b.width*b.height>.3*area)return;g=el.tagName!=='rect'&&b.width<1.6*b.height&&b.height<1.6*b.width?'v':'h'}
    const st=el.style;
    el.after(copy(el,(cs.fillRule==='evenodd'?'fill-rule:evenodd;':'')+'fill:url(#'+id+g+');fill-opacity:1;stroke:none;opacity:'+(kind||own>=.98?1:own.toFixed(2))+';filter:none'));n++;
    if(!shadow||!has('s')||st.filter||el.getAttribute('filter'))return;
    if(kind){if(a>.6*area||!alone(o))return;
      if(shadow===true)st.filter='url(#'+id+(m>=24?'S':'s')+')';
      else if(unders<24){el.before(copy(el,'fill:#0b1f1a;fill-opacity:'+(m>=24?.17:.2)+';stroke:none;filter:url(#'+id+(m>=24?'u':'w')+')'));unders++}}
    else if(shadow===true&&eff>=.9&&m>=(round?10:7))st.filter='url(#'+id+'s)'});
  if(shadow==='under')thick.slice(0,12).forEach(({el,cs})=>{
    el.before(copy(el,'fill:none;stroke:#0b1f1a;stroke-opacity:.28;stroke-width:'+cs.strokeWidth+';stroke-linecap:'+cs.strokeLinecap+';stroke-linejoin:'+cs.strokeLinejoin+';filter:url(#'+id+'w)'));lines++});
  if(n||lines)svg.prepend(defs);return n}
const done=new WeakSet(),state=new WeakMap();
const figOf=svg=>{const f=svg.closest('figure[data-fin]');return f&&!svg.closest('.sim,[data-sim]')?f:null};
const isModel=svg=>!!(svg.viewBox&&svg.viewBox.baseVal&&svg.viewBox.baseVal.width>0&&svg.closest('.sim')&&!svg.closest('button,a,label,select,summary,.v3'));
function model(svg){
  if(!svg.isConnected||window.U2NOFIN)return;const box=svg.getBoundingClientRect();if(!box.width||!box.height){io&&io.observe(svg);return}if(box.width<140)return;
  const root=svg.closest('.sim'),s=state.get(root)||(state.set(root,{at:-1e9,cost:0,timer:0}),state.get(root)),now=performance.now();clearTimeout(s.timer);
  if(s.cost>5&&now-s.at<250){s.at=now;strip(svg);s.timer=setTimeout(()=>{s.cost=0;root.querySelectorAll('svg').forEach(v=>{if(isModel(v))model(v)});mo&&mo.takeRecords()},500);return}
  strip(svg);light(svg,'c v p t l s','under');s.cost=performance.now()-now;s.at=now}
function figure(svg){const f=figOf(svg);if(!f||done.has(svg)||window.U2NOFIN||/\boff\b/.test(f.dataset.fin))return;
  const box=svg.getBoundingClientRect();if(!box.width||!box.height)return;done.add(svg);io&&io.unobserve(svg);light(svg,f.dataset.fin,true)}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const v=e.target;if(figOf(v))figure(v);else{io.unobserve(v);if(isModel(v))model(v)}});mo&&mo.takeRecords()},{rootMargin:'300px'}):null;
const mo='MutationObserver' in window?new MutationObserver(rs=>{const set=new Set();
  for(const r of rs){const t=r.target;
    if(r.type==='childList'){if(t instanceof SVGElement)set.add(t.ownerSVGElement||t);
      else for(const n of r.addedNodes)if(n.nodeType===1){if(n instanceof SVGSVGElement)set.add(n);else if(n.firstElementChild)n.querySelectorAll('svg').forEach(v=>set.add(v))}}
    else if(t instanceof SVGElement&&!t.hasAttribute('data-fin'))set.add(t.ownerSVGElement||t)}
  set.forEach(v=>{if(isModel(v))model(v);else if(figOf(v)&&!done.has(v)&&io)io.observe(v)});mo.takeRecords()}):null;
function start(){
  document.querySelectorAll('figure[data-fin] svg').forEach(v=>{if(!figOf(v))return;if(io)io.observe(v);else figure(v)});
  document.querySelectorAll('.sim svg').forEach(v=>{if(isModel(v))model(v)});
  if(mo){mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:[...GEO,'style','class','fill','fill-opacity','opacity','display','visibility','hidden']});mo.takeRecords()}}
start();
})();
