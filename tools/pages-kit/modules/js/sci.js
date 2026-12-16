/* ===== The scientific-notation answer box, shared by every unit that loads it: U2.sci =====
   Moved from Unit 5's common/sims.js (October 2026) unchanged in behavior; Unit 5 still carries its own copy. Needs U2.chem
   (shared/chemcalc.js) when a box is made or checked. U2.sci.reading() turns every input.wein[data-sci] of a reading's worked
   examples into the box; U2.sci.missions() does the same for every missions task whose prompt holds
   <span class="sciq" hidden data-ans data-rel></span>. The box copies its value into the engine's own (hidden) input before
   the engine's Check handler reads it. Publishes U2.sci = {make, judge, reading, missions, SLIP}. ===== */
(function(){
const U2=window.U2;const{el}=U2;
const NB=' ';
const C=()=>U2.chem;
const STY=`
.sci{display:inline-flex;align-items:baseline;gap:.3em;white-space:nowrap;vertical-align:baseline}
.sci input{font:inherit;padding:.15em .35em;border:1.5px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink)}
.sci .sc-c{width:6.2em}
.sci .sc-e{width:2.9em;font-size:.86em}
.sci sup{vertical-align:.55em;line-height:0}
.sci .sc-x{font-weight:600}
.sci.good input{border-color:var(--ok);background:var(--ok-soft)}
.sci.bad input{border-color:var(--bad)}
.scinorm{margin:.25em 0 0}
`;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u2answers')){const s=document.createElement('style');s.id='u2answers';s.textContent=STY;document.head.prepend(s)}

/* ---------- the scientific-notation answer box ----------
   The student types a coefficient and a power of ten, or the whole value (6.02e23, 6.02 x 10^23) into the first box. The box
   writes the value, as e-notation, into the page's own answer input, so the reading's and the missions engine's checks
   (parseFloat against an absolute tolerance) work unchanged; the tolerance is set from a relative one (data-rel, default
   0.5%). After a check it gives targeted feedback for the two common slips and shows the value in normal form. */
function judge(v,ans,rel=.005){if(!isFinite(v))return{ok:false,kind:'none'};
  if(Math.abs(v-ans)<=Math.abs(ans)*rel)return{ok:true,kind:'ok'};
  if(v>0&&ans>0){
    if(ans>=1&&v<1e-10)return{ok:false,kind:'div'};
    if(ans<1e-10&&v>=1)return{ok:false,kind:'mul'};
    const ev=Math.floor(Math.log10(v)),ea=Math.floor(Math.log10(ans)),cv=v/Math.pow(10,ev),ca=ans/Math.pow(10,ea);
    if(ev!==ea&&Math.abs(cv-ca)<=ca*rel*2)return{ok:false,kind:ev-ea===1?'x10':'exp',off:ev-ea}}
  return{ok:false,kind:'none'}}
const SLIP={
  div:'Your answer is far smaller than 1, but a visible sample holds a huge number of particles. You divided by Avogadro’s number where you should multiply.',
  mul:'Your answer is far too large for a single particle. You multiplied by Avogadro’s number where you should divide.',
  x10:'Your digits are right, but the answer is 10 times too large. A common cause is typing × 10 after pressing EE (or EXP). EE already means “× 10 to the power”.',
  exp:'Your digits are right, but the power of ten is not. Check how you entered the numbers in scientific notation, and use brackets or the EE key.'};
function sigOf(s){s=String(s).trim().replace(/[−–]/g,'-');const m=/^[-+]?([0-9]*\.?[0-9]+)/.exec(s);return m?Math.max(1,Math.min(6,C().sig(m[1]))):4}
function make(opts={}){const box=el('span','sci');
  const c=el('input','sc-c'),e=el('input','sc-e');c.type=e.type='text';c.inputMode='decimal';e.inputMode='text';c.autocomplete=e.autocomplete='off';c.spellcheck=e.spellcheck=false;
  c.setAttribute('aria-label',(opts.label?opts.label+': ':'')+'coefficient, or the whole number, such as 6.02e23');e.setAttribute('aria-label','power of ten');
  const sup=el('sup');sup.append(e);box.append(c,el('span','sc-x','×'+NB+'10'),sup);
  const value=()=>{const t=c.value.trim();if(!t)return NaN;const P=C().parseNum;
    if(/[eE]|10\s*\^|×|x\s*10|\*\s*10/.test(t))return P(t);
    const a=P(t),k=e.value.trim()?P(e.value):0;return isFinite(a)&&isFinite(k)&&Number.isInteger(k)?a*Math.pow(10,k):NaN};
  const set=v=>{if(!isFinite(v)){c.value='';e.value='';return}const p=C().sciParts(v,opts.sig||4);c.value=p.c;e.value=String(p.e)};
  const norm=v=>C().sciHTML(v,sigOf(c.value));
  return{box,c,e,value,set,norm}}
/* reading: every input.wein[data-sci] inside a worked example */
function reading(scope=document){scope.querySelectorAll('input.wein[data-sci]').forEach(inp=>{if(inp._sci)return;
  const ans=+inp.dataset.ans,rel=+(inp.dataset.rel||.005),we=inp.closest('.we');inp.dataset.tol=String(Math.abs(ans)*rel);
  const S=make({label:inp.getAttribute('aria-label')||'Answer'});inp._sci=S;inp.hidden=true;inp.tabIndex=-1;inp.type='text';inp.before(S.box);
  const sync=()=>{const v=S.value();inp.value=isFinite(v)?String(v):''};S.c.addEventListener('input',sync);S.e.addEventListener('input',sync);
  [S.c,S.e].forEach(x=>x.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&we){const b=we.querySelector('.wechk');if(b){ev.preventDefault();b.click()}}}));
  let nrm=null;if(we){nrm=el('p','wex scinorm');nrm.hidden=true;we.append(nrm)}
  new MutationObserver(()=>{S.box.classList.toggle('good',inp.classList.contains('good'));S.box.classList.toggle('bad',inp.classList.contains('bad'))}).observe(inp,{attributes:true,attributeFilter:['class']});
  const chk=we&&we.querySelector('.wechk');if(chk)chk.addEventListener('click',()=>setTimeout(()=>{const v=S.value(),j=judge(v,ans,rel),m=we.querySelector('.wemsg');
    if(m){if(m._base==null)m._base=m.textContent;m.textContent=!j.ok&&SLIP[j.kind]?SLIP[j.kind]:m._base}
    if(nrm&&j.ok){nrm.innerHTML='In scientific notation: '+S.norm(v)+(inp.dataset.unit?NB+inp.dataset.unit:'');}},0))})}
/* missions: a num task whose prompt holds <span class="sciq" hidden></span> gets the box in place of the number input */
function missions(){const body=document.getElementById('mbody');if(!body||body._sci)return;body._sci=1;
  const scan=()=>body.querySelectorAll('.task').forEach(t=>{if(t._sci||!t.querySelector('.sciq'))return;const inp=t.querySelector('.numrow input');if(!inp)return;t._sci=1;
    const ans=+(t.querySelector('.sciq').dataset.ans||NaN),rel=+(t.querySelector('.sciq').dataset.rel||.005);
    const S=make({label:inp.getAttribute('aria-label')||'Answer'});inp.hidden=true;inp.tabIndex=-1;inp.before(S.box);
    if(inp.value)S.set(+inp.value);
    const sync=()=>{const v=S.value();inp.value=isFinite(v)?String(v):''};S.c.addEventListener('input',sync);S.e.addEventListener('input',sync);
    const b=t.querySelector('.numrow button'),fb=t.querySelector('.fbx');
    /* the engine reads the hidden input in its own click handler, so copy the box into it first (capture runs before the target's handlers) */
    t.addEventListener('click',ev=>{if(b&&ev.target===b)sync()},true);
    [S.c,S.e].forEach(x=>x.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&b){ev.preventDefault();b.click()}}));
    if(b)b.addEventListener('click',()=>setTimeout(()=>{const v=S.value();if(!isFinite(v)||!isFinite(ans))return;const j=judge(v,ans,rel);
      S.box.classList.toggle('good',j.ok);S.box.classList.toggle('bad',!j.ok);
      if(!j.ok&&SLIP[j.kind])fb.innerHTML=SLIP[j.kind];
      else if(j.ok&&!fb.querySelector('.scin'))fb.insertAdjacentHTML('beforeend',' <span class="scin">('+S.norm(v)+')</span>')},0))});
  scan();new MutationObserver(scan).observe(body,{childList:true,subtree:true})}
U2.sci={make,judge,reading,missions,SLIP};
})();
