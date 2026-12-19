/* Unit 2 in the new lesson UI. Loaded last, after the kit's modules, the unit's models and the lesson's own code. It acts
   on the new pages only (compare.js loads it into the published page too, which has no #mCases).

   1. The reading's figures. Unit 2 draws them with the lesson's setup code (LESSON.init in setup.js, loaded word for word:
      2.1's microscope bumps and model pictures, 2.2's atom and nuclide symbols, 2.3's tiles and spectra, 2.4's fireworks,
      waves and strips, 2.5's figures). The kit's reader runs it once when the page is built; it runs here once, as there.
   2. Nuclide symbols in a paragraph's simpler version (2.2). The simpler-language switch writes a paragraph again from its
      text, so a symbol arrives empty; it is drawn with the expression the lesson's setup code uses (U2.isoHTML).
      Every nuclide symbol drawn on the page (reading and activities) gets a screen-reader label, a display fix: U2.isoHTML
      draws three bare numbers, which a reader announces as "23 11 Na". The label takes Unit 11's published wording
      ("Na, mass number 23, atomic number 11"), with the charge when the symbol shows one ("Na, charge 1+" in the
      ion meter's readout, which shows no numbers). Nothing visible changes.
   3. Spectrum strips in a case's evidence (2.1, the case file): <div data-lines="656.3, 486.1">. The kit's missions
      controller draws them when it shows a case, with lines() (copied below unchanged); the new page shows cases from its
      data, so a strip is drawn when it arrives.
   4. 2.1's model builder. The kit's controller draws it (buildView) around the unit's own builder (U2.modelBuilder). That
      glue is below, as the tab's mount, so the page's activity host runs it as it runs every lesson's own activity: the
      same markup, the same saved key (built), U2.modelBuilder and the missions data unchanged. Differences, display only:
      the numbered model buttons (the published #dots, beside the title) stand above the host, as the case buttons do on
      other missions; the host's own line counts what is built ("2 of 5 done"); the last button leads on through the host
      (api.next), to the next mission as on the published page. */
(function(){if(!document.getElementById('mCases'))return;
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

  /* 1 */
  if(window.LESSON&&typeof LESSON.init==='function'&&document.getElementById('s-read'))try{LESSON.init()}catch(e){console.error('reading figures',e)}

  /* 3: the kit's missions controller, unchanged */
  function lines(el){const S=el.dataset.lines.split(',').map(t=>t.trim()),L=S.map(Number),W=600,X=l=>10+(W-20)*(l-380)/320;
  let last=-1e9,row=0;const R=L.map(l=>{row=X(l)-last<44&&row===0?1:0;if(!row)last=X(l);return row});const hh=R.some(r=>r)?74:58;
  const abs=!!el.dataset.abs,gid='g'+Math.random().toString(36).slice(2,7);const bg=abs?`<defs><linearGradient id="${gid}">${[380,420,460,500,540,580,620,660,700].map(l=>`<stop offset="${(l-380)/320}" stop-color="${U2.wl2rgb(l)}"/>`).join('')}</linearGradient></defs><rect x="10" y="4" width="${W-20}" height="34" rx="4" fill="url(#${gid})"/>`:`<rect x="10" y="4" width="${W-20}" height="34" rx="4" fill="#0b0b12"/>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${hh}" role="img" aria-label="${abs?'Absorption':'Emission'} spectrum: lines at ${S.join(', ')} nm">${bg}${L.map((l,i)=>`<rect x="${X(l)-2}" y="4" width="4" height="34" fill="${abs?'#0b0b12':U2.wl2rgb(l)}"/>${R[i]?`<line x1="${X(l)}" y1="40" x2="${X(l)}" y2="58" stroke="var(--line)"/>`:''}<text x="${X(l)}" y="${R[i]?70:54}" text-anchor="middle" font-family="var(--mono)" font-size="13" fill="var(--muted)">${S[i]}</text>`).join('')}</svg>`}

  /* 2 and 3: drawn when they arrive */
  const fill=root=>{
    if(U2.isoHTML)$$('[data-iso]',root).forEach(s=>{if(s.firstChild)return;const[A,Z,sym,q]=s.dataset.iso.split(',');s.innerHTML=U2.isoHTML(A,Z,sym,+(q||0))});
    if(U2.wl2rgb)$$('[data-lines]',root).forEach(el=>{if(!el.querySelector('svg'))lines(el)});
    $$('.isn:not([role])',root).forEach(e=>{const az=e.querySelectorAll('.isn-az>span'),s=e.querySelector('.isn-s'),q=e.querySelector('.isn-q');if(!s)return;
      const c=q?q.textContent.trim():'',t=x=>x.textContent.trim();e.setAttribute('role','img');
      e.setAttribute('aria-label',t(s)+(az.length>1?`, mass number ${t(az[0])}, atomic number ${t(az[1])}`:'')+(c?', charge '+(/^\d/.test(c)?c:'1'+c):''))})};
  const W='[data-iso],[data-lines],.isn';
  if(typeof MutationObserver!=='undefined'&&document.body)new MutationObserver(rs=>{if(rs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(W)||n.querySelector(W)))))fill(document)}).observe(document.body,{childList:true,subtree:true});
  fill(document);

  /* 4: the kit's buildView, as an activity of the host */
  const M=window.MISSIONS;
  if(!M||!M.build||!M.build.targets||!U2.modelBuilder)return;
  M.build.mount=function(host,api){const m=M.build,store=api.store;let built=store.get('built',[]);const T=m.targets;let cur=T.find(t=>!built.includes(t))||T[T.length-1];
    const nav=document.createElement('div');nav.className='cpath bdots';nav.setAttribute('role','group');nav.setAttribute('aria-label','Models');nav.innerHTML='<span class="lab">Model</span>';
    T.forEach((t,k)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${k+1}</b>`;b.setAttribute('aria-label','Model '+(k+1));b.onclick=()=>{cur=t;draw()};nav.append(b)});
    host.before(nav);
    const dots=()=>$$('button',nav).forEach((b,k)=>{b.classList.toggle('done',built.includes(T[k]));if(T[k]===cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    host.innerHTML=`<div class="build"><div class="card" id="bwork"></div><div class="card"><p class="label">Your model timeline</p><ol class="btrack" id="btrack"></ol></div></div>`;
    function track(){$('#btrack').innerHTML=T.map(t=>{const x=U2.TARGETS[t];return`<li class="${built.includes(t)?'done':''} ${t===cur?'cur':''}">${built.includes(t)?U2.modelSVG({pos:x.pos,e:x.e,m:x.m},'bt'+t):U2.modelSVG({pos:-1,e:-1,m:-1},'bt'+t)}<span><b>${x.name.replace(/ \(.*/,'')}</b><br><span class="yr">${x.name.match(/\((.*)\)/)[1]}</span></span></li>`}).join('')}
    function draw(){const w=$('#bwork');w.innerHTML='';const bd=document.createElement('div');w.append(bd);
      dots();
      U2.modelBuilder(bd,{target:cur,onDone:ok=>{if(!ok)return;const wi=m.why[cur];if(wi===undefined){finish();return}
        const q=document.createElement('div');q.className='evq';q.innerHTML=`<p class="q"><b>Which evidence forced this model?</b></p>`;const s=document.createElement('select');s.append(new Option('Choose the evidence…',''));m.ev.forEach((e,i)=>s.append(new Option(e,i)));
        const c=U2.btn('Check','btn');const f=document.createElement('p');f.className='fbx';f.hidden=true;const r=document.createElement('div');r.className='numrow';r.append(s,c);q.append(r,f);w.append(q);
        c.onclick=()=>{const ok=+s.value===wi&&s.value!=='';f.hidden=false;f.className='fbx '+(ok?'ok':'no');f.innerHTML=ok?'✓ Right. '+U2.TARGETS[cur].why.e:'Not that one. Which result could the previous model not explain?';if(ok)finish()}}});
      track()}
    function finish(){if(!built.includes(cur)){built.push(cur);store.set('built',built)}api.done(built.length);dots();track();
      const nxt=T.find(t=>!built.includes(t));const w=$('#bwork');const b=U2.btn(nxt?'Next model →':'All five built. Go to Models at work →','btn primary');b.style.marginTop='12px';b.onclick=()=>{if(nxt){cur=nxt;draw()}else api.next()};w.append(b)}
    draw()};
  /* the models already built (saved by the published page under its key, built) count as done from the start */
  try{const b=U2.store.get('built',[])||[],d=U2.store.get('cdone',{})||{};if(b.length>(d.build||0)){d.build=b.length;U2.store.set('cdone',d)}}catch(e){}
})();
