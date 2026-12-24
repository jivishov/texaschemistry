// Lesson 11.1 bench check (brief 01, A2 and A3): opens the scratch deck (build.py 11 1 --scratch) and checks the eight animations, 39
// stages (eggs 3, iodine 3, change 4, nucleus 4, tug 5, pairs 3, chart 14, evens 3), every stage in every room the bench gives it.
// With reduced motion: labels 36 px, shapes 60 px (the chart's cells are a texture), a zoom sub-unit, no canvas text cut, the 12 px panel
// margin, the layout in its room, the caption line; the meta() facts of plan section 4 (facts.js STAGES) against the page's own data read
// by facts.js (CHART, the element table, U2.nuc's constants, I131_MEV, PAIRS, the strong rule); the deck's CHART byte for byte the
// page's; the lesson sheet's printed values recomputed (ARITH); the canvas sentences (14 words or fewer, no ellipsis); each moving
// stage's reduced-motion end state (one fixed picture); the contrast of the canvas colors in both themes.
// With motion on, under the test's clock (installed, then paused, so only runFor moves time; 7.1's rule): every scripted move of the
// deck (facts.js MOVES): 150 ms after the press nothing has moved more than 3 px from the previous stage's drawn state; it settles by its
// time plus 0.3 s (no paint after); eased ends; the layout audit's overlap check at five moments of the move; the tug's arrows on every
// paint against the page's rule (the pull full to 2 fm, half at 2.5 fm, zero at 3 fm; the push ∝ 1/d²); the reveal of pairs c12 from
// the entry of its slide (no line at 150 ms; 15 lines and the chip by 3.3 s); Back to a move's first stage restores its picture exactly.
// Copied in part from parts/lessons/7-4/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/11-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,near,NB,MINUS}=F;
const SNAP=['eggs:spin','iodine:nuclei','change:chem/after','change:nuc/after','tug:far','pairs:c12','pairs:bars','chart:light/stable','chart:all/stable','evens:split'];
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel111(id),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean)}},[x.i,x.host]);
  const seen={},floors=[],allTexts=[],capTable={};
  for(const r of list){const v=await visit(r),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape}${c.minShape==null?': cells only, a texture (plan call 8)':''})`,c.minShape>=60||c.minShape==null&&r.sim==='chart');
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    const want=F.CAPTIONS[r.sim](r.stage);
    ok(`${key}: the caption line ${want?'"'+want+'"':'(none)'}`,eq(v.caps,want?[want]:[]),v.caps);capTable[r.sim+' '+r.stage]=want;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the page's data in the deck: CHART byte for byte, its date, the element names, the energy, the strong rule */
  const DK=await page.evaluate(()=>{const X=Deck.lesson111;return {chart:JSON.stringify(X.CHART),date:X.CHART_DATE,elem:X.ELEM,kj:X.EN.i131,ratio:X.EN.ratio,
    strong:[0.5,1,1.9,2,2.25,2.5,2.75,3,3.5].map(d=>X.strong(d)),nuc:Object.fromEntries(Object.entries(X.NUC).filter(([k,v])=>v&&v.A).map(([k,v])=>[k,[v.A,v.Z,v.N,v.label]]))}});
  ok(`the deck's CHART is the page's U2.NUCDATA.CHART byte for byte (${F.CHART_TEXT.length} characters, line ${F.READ.split('\n').findIndex(l=>l.startsWith(' CHART:['))+1}), data file ${DK.date}`,DK.chart===F.CHART_TEXT&&DK.date===F.CHART_DATE);
  const elemBad=Object.entries(DK.elem).filter(([z,[s,n]])=>{const e=F.ELEM(+z);return e.s!==s||e.name!==n});
  ok(`the deck's element symbols and names are the page's U2.E3 (${Object.keys(DK.elem).length} elements)`,!elemBad.length,elemBad);
  const nucBad=Object.entries(DK.nuc).filter(([k,[A,Z,N,lab]])=>F.NUC[k]&&(F.NUC[k].A!==A||F.NUC[k].Z!==Z||F.NUC[k].N!==N||F.NUC[k].name!==lab));
  ok(`every nuclide of NUC: A, Z, N = A − Z and the name as the page writes it (${Object.keys(DK.nuc).length} nuclides)`,!nucBad.length&&Object.keys(DK.nuc).length>=26,nucBad);
  ok(`iodine-131's decay per mole, ${F.I131_MEV} MeV × ${F.MEV_J} J × ${F.NA}: deck ${DK.kj.toFixed(1)} kJ, facts ${F.KJ.toFixed(1)} kJ (printed 9.37 × 10⁷); ratios ${F.sci(DK.ratio.i131,3)}, ${F.sci(DK.ratio.u238,3)}, ${F.sci(DK.ratio.c14,3)}`,
    near(DK.kj,F.KJ,1e-6)&&F.sci(DK.ratio.i131,3)==='1.05 × 10^5'&&F.sci(DK.ratio.u238,3)==='4.63 × 10^5'&&F.sci(DK.ratio.c14,3)==='1.70 × 10^4');
  ok(`the strong pull is the page's rule (${F.STRONG_SRC}) at 0.5 to 3.5 fm: ${DK.strong.join(', ')}`,eq(DK.strong,[0.5,1,1.9,2,2.25,2.5,2.75,3,3.5].map(F.strongPage)));
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  ok(`the chart's counts from CHART: ${F.COUNTS.known} known, ${F.COUNTS.stable} stable, ${F.COUNTS.ee} even-even, ${F.COUNTS.one} one odd, ${F.COUNTS.oo} odd-odd (${F.COUNTS.ooNames.join(', ')}), ${F.COUNTS.oddZ} with odd Z; no stable isotope at Z ${F.COUNTS.noStable.join(', ')} (Z ≤ 82) nor above ${F.COUNTS.lastStableZ}; the heaviest stable N = Z: Z ${F.COUNTS.heaviestNeqZ.Z}`,
    F.COUNTS.known===3215&&F.COUNTS.stable===244&&F.COUNTS.ee===140&&F.COUNTS.one===100&&F.COUNTS.oo===4&&F.COUNTS.oddZ===52&&eq(F.COUNTS.noStable,[43,61])&&F.COUNTS.lastStableZ===82&&F.COUNTS.heaviestNeqZ.Z===20);
  ok(`the ringed nuclides' modes from CHART: carbon-14 ${F.mode(6,8)}, sodium-24 ${F.mode(11,13)}, fluorine-18 ${F.mode(9,9)}, bismuth-209 ${F.mode(83,126)}, calcium-40 ${F.mode(20,20)}, iron-56 ${F.mode(26,30)}, lead-208 ${F.mode(82,126)}, sodium-23 ${F.mode(11,12)}, fluorine-19 ${F.mode(9,10)}`,
    F.mode(6,8)==='b'&&F.mode(11,13)==='b'&&F.mode(9,9)==='p'&&F.mode(83,126)==='a'&&['20,20','26,30','82,126','11,12','9,10'].every(k=>F.mode(...k.split(',').map(Number))==='S'));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  const words=t=>t.replace(/[·=]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:words(x.t)}));
  ok(`every canvas text 14 words or fewer (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14),uniq.filter(u=>u.words>14));
  /* each moving stage's reduced-motion end state: one fixed picture at 600 ms and 1500 ms */
  for(const k of SNAP){const [sim,st]=k.split(':'),x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,900])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    ok(`${sim} ${st} with reduced motion: its end state at once (the same picture at 600 ms and 1500 ms)`,pics[0]===pics[1])}
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if((document.documentElement.dataset.theme||'light')!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const T={};['ink','muted','prot','neut','beta','alpha','pull','fis','card2','line'].forEach(n=>T[n]=hex(v(n)));
      const chip=n=>hex(Deck.mix(T[n],card,.93));
      return {panel,card,slide,T,chips:{ink:chip('ink'),prot:chip('prot'),neut:chip('neut'),beta:chip('beta')}}},th);
    const T=c.T,P=c.panel;
    const txt=CT[th+' text']={'labels --ink on the panel':contrast(T.ink,P),'labels --muted on the panel':contrast(T.muted,P),'"push", "53 protons" --prot on the panel':contrast(T.prot,P),
      '"no charge: no push" --neut on the panel':contrast(T.neut,P),'"fast electron", "beta decay" --beta on the panel':contrast(T.beta,P),'"pull" --pull on the panel':contrast(T.pull,P),
      '--ink chip':contrast(T.ink,c.chips.ink),'--prot chip':contrast(T.prot,c.chips.prot),'--neut chip':contrast(T.neut,c.chips.neut)};
    const lo=Object.entries(txt).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,txt);
    const inkOn=f=>{const l=F.contrast(f,'#000000');return l>=F.contrast(f,'#ffffff')?'#10201c':'#ffffff'};
    const mkP=(c=>c)(T.prot),mk=(fill)=>{const lum=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};return lum(fill)>.3?'#10201c':'#ffffff'};
    const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)+(parseInt(b.slice(i,i+2),16)-parseInt(a.slice(i,i+2),16))*t).toString(16).padStart(2,'0')).join('');
    const shp=CT[th+' shapes']={'proton --prot on the panel':contrast(T.prot,P),'neutron --neut on the panel':contrast(T.neut,P),'electron --beta on the panel':contrast(T.beta,P),
      'disc outlines --ink on the panel':contrast(T.ink,P),'"+" on a proton':contrast(mk(T.prot),T.prot),'"−" on the electron':contrast(mk(T.beta),T.beta),
      'push arrows --prot':contrast(T.prot,P),'pull arrows --pull':contrast(T.pull,P),'alpha cells --alpha':contrast(T.alpha,P),'other cells --muted':contrast(T.muted,P),'stable cells --ink':contrast(T.ink,P),
      'known cells\' edge --muted':contrast(T.muted,P),'rings and frames --ink':contrast(T.ink,P),'region underlines (the lowest of --beta, --prot, --alpha)':Math.min(contrast(T.beta,P),contrast(T.prot,P),contrast(T.alpha,P))};
    const ls=Object.entries(shp).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: discs, marks, arrows, cells, rings and underlines 3:1 or more against what they meet (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,shp);
    /* the atom balls (fixed colors): each symbol on its flat fill and on the shaded centre (the renderer's gradient, 20% toward white) */
    const AT={C:['#4a4f55','#ffffff'],H:['#f4f4f0','#10201c'],O:['#e5484d','#000000']},sym={};
    Object.entries(AT).forEach(([e,[f,k]])=>{sym[e+' on its fill']=contrast(k,f);sym[e+' on the shaded centre']=contrast(k,mix(f,'#ffffff',.203))});
    const la=Object.entries(sym).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: the atom symbols 4.5:1 or more on their balls (lowest ${la[0]} ${la[1].toFixed(2)}:1)`,la[1]>=4.5,sym);CT[th+' atoms']=sym;
    CT[th+' reported']={'--card2 known cells on the panel (their --muted edge carries them)':contrast(T.card2,P),'the egg white #fbfaf5 on the panel (4 px --ink edge)':contrast('#fbfaf5',P),
      'the yolk #e8a317 on the white (3 px --ink edge)':contrast('#e8a317','#fbfaf5'),'--fis (defined for 11.4, not drawn) on the panel':contrast(T.fis,P),'--alpha as text on the panel (not drawn: notes are --ink)':contrast(T.alpha,P)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);await cp.evaluate(F.PANEL);
  const look=async id=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel111(id),font:m.minFont,out:m.outText,cur:(m.meta().cur||{})}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,cur:v.cur}};
  const dist=(a,b)=>{if(!a||!b)return 0;let m=0;b.forEach((q,n)=>{const p=a[n];if(p)m=Math.max(m,Math.hypot(q[0]-p[0],q[1]-p[1]))});return m};
  const glides=[],tugRule=[];
  for(const [sim,from,to,dur] of F.MOVES){const x=first(sim,to);
    await cp.evaluate(([i,id,from])=>{Deck.go(i,0);Deck.sims[id].set(from,true)},[x.i,x.host,from]);await cp.clock.runFor(400);
    const c0=(await look(x.host)).cur;
    await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];window.__smp=[];let pb=h.__boxes;const t0=performance.now();
      const f=()=>{if(h.__boxes!==pb){pb=h.__boxes;const c=m.meta().cur||{};window.__smp.push([performance.now()-t0,c.pts||null,c.arrows||null,c.lines==null?null:c.lines,c.th1==null?null:[c.th1,c.th2]])}if(performance.now()-t0<6000)requestAnimationFrame(f)};requestAnimationFrame(f)},x.host);
    await cp.evaluate(([id,to])=>Deck.sims[id].set(to),[x.host,to]);
    await cp.clock.runFor(150);const c150=(await look(x.host)).cur;
    const moments=[];let tnow=150;
    if(dur)for(const q of [.2,.4,.6,.75,.9]){const t=Math.max(tnow,Math.round(q*dur));await cp.clock.runFor(t-tnow);tnow=t;const v=await look(x.host);moments.push({at:t,hits:v.hits,panel:v.panel,font:v.font,out:v.out})}
    await cp.clock.runFor(Math.max(dur,150)+300-tnow);const cEnd=(await look(x.host)).cur;
    const S=await cp.evaluate(()=>window.__smp.slice());await cp.clock.runFor(800);const after=await cp.evaluate(()=>window.__smp.length)-S.length;
    /* the end state equals the stage set at once */
    const endAt=await cp.evaluate(([id,to])=>{Deck.sims[id].set(to,true);return (Deck.sims[id].meta().cur||{}).pts},[x.host,to]);
    const d150=dist(c0.pts,c150.pts),lastPaint=S.length?Math.round(S[S.length-1][0]):0,dEnd=dist(endAt,cEnd.pts);
    const ms=S.filter(s=>s[1]);let lastMove=0;for(let j=1;j<ms.length;j++)if(dist(ms[j-1][1],ms[j][1])>1e-6)lastMove=ms[j][0];
    let ease=null;if(dur>=1200&&ms.length>4&&sim!=='eggs'){const tot=dist(ms[0][1],ms[ms.length-1][1])||dist(c0.pts,ms[ms.length-1][1]),mean=tot/dur,sp=(a,b)=>{const A=ms.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?dist(A[0][1],A[A.length-1][1])/(A[A.length-1][0]-A[0][0]):0};
      ease={mean:Math.round(mean*1e4)/10,start:Math.round(sp(0,.08*dur)*1e4)/10,end:Math.round(sp(.92*dur,dur)*1e4)/10}}
    /* the eggs: each egg's turn eased at both ends (egg 1 over 4.0 s, egg 2 over 2.0 s): its angular speed over the first and last 8% of
       its own time a third of its mean or less */
    if(sim==='eggs'&&to==='spin'){const A=S.filter(s=>s[4]),sp=(k,a,b)=>{const W=A.filter(s=>s[0]>=a&&s[0]<=b);return W.length>1?Math.abs(W[W.length-1][4][k]-W[0][4][k])/(W[W.length-1][0]-W[0][0]):0};
      const T=[4000,2000];ease={egg1:{mean:A[A.length-1][4][0]/T[0],start:sp(0,0,.08*T[0]),end:sp(0,.92*T[0],T[0])},egg2:{mean:Math.abs(A.find(s=>s[0]>=T[1])[4][1])/T[1],start:sp(1,0,.08*T[1]),end:sp(1,.92*T[1],T[1])}};
      Object.values(ease).forEach(e=>Object.keys(e).forEach(k=>e[k]=Math.round(e[k]*1e7)/1e4))}
    const g={sim,from,to,dur,d150:Math.round(d150*100)/100,lastPaint,lastMove:Math.round(lastMove),ease,moments,repaintAfter:after,dEnd:Math.round(dEnd*100)/100};glides.push(g);
    const good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
    if(dur){ok(`${sim} ${from} → ${to}: at 150 ms ${g.d150} px from ${from}'s drawn state (3 or less)`,d150<=3,{c0:c0.pts,c150:c150.pts});
      ok(`${sim} ${from} → ${to} (${dur} ms): paints until ${lastPaint} ms, ${ms.length?'its moving parts until '+g.lastMove+' ms':'nothing moves (a fade)'}${ease?', eased ends '+ease.start+' and '+ease.end+' px/s over the first and last 8% against a mean of '+ease.mean+' px/s':''}; at rest by ${dur+300} ms (${after} paints in the next 0.8 s), ${g.dEnd} px from its end state; at ${moments.map(m=>m.at).join(', ')} ms overlaps ${moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...moments.map(m=>m.panel))} px`,
        moments.every(good)&&after===0&&lastPaint<=dur+300&&dEnd<=.01&&(!ease||(ease.egg1?[ease.egg1,ease.egg2]:[ease]).every(e=>e.start<=e.mean/3&&e.end<=e.mean/3)),g)}
    else ok(`${sim} ${from} → ${to} (at once): the end state at 150 ms (${dist(endAt,c150.pts).toFixed(2)} px from it), no paint after (${after}); the layout's overlaps ${(await look(x.host)).hits.length}`,dist(endAt,c150.pts)<=.01&&after===0,g);
    if(sim==='tug'&&to==='far'){const P=S.filter(s=>s[2]&&s[2][0]).map(s=>s[2][0]);let worst=0;P.forEach(a=>{worst=Math.max(worst,Math.abs(a.pull-F.PULL*F.strongPage(a.d)),Math.abs(a.push-F.PUSH/(a.d*a.d)))});
      const at=d=>P.reduce((b,a)=>Math.abs(a.d-d)<Math.abs(b.d-d)?a:b,P[0]);const pts=[1,2,2.5,3].map(d=>{const a=at(d);return [d,a.d,a.pull,a.push]});tugRule.push(...pts);
      ok(`tug pull → far: on every paint (${P.length}) the pull is ${F.PULL} × strong(d) and the push ${F.PUSH} ÷ d² (largest error ${worst.toFixed(3)} px); the nearest paints to 1, 2, 2.5, 3 fm: ${pts.map(p=>p[1].toFixed(3)+' fm pull '+p[2].toFixed(1)+' push '+p[3].toFixed(1)).join('; ')}`,
        worst<.02&&P.length>60&&Math.abs(at(2).d-2)<.1&&Math.abs(at(2.5).d-2.5)<.1&&near(at(1).pull,F.PULL,.01)&&near(at(3).pull,0,.01))}
    /* Back to the first stage: its picture exactly */
    if(dur){const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
      await cp.evaluate(([id,f])=>Deck.sims[id].set(f,true),[x.host,from]);await cp.clock.runFor(200);const a=await pic();
      await cp.evaluate(([id,t])=>Deck.sims[id].set(t),[x.host,to]);await cp.clock.runFor(dur+400);await cp.evaluate(([id,f])=>Deck.sims[id].set(f,true),[x.host,from]);await cp.clock.runFor(200);const b=await pic();
      ok(`${sim} ${to} → Back to ${from}: its picture exactly`,a===b)}}
  /* the reveal of pairs c12 from the entry of its slide */
  for(const [sim,st,dur] of F.ENTRY){const x=first(sim,st),other=list.find(r=>r.i!==x.i);
    await cp.evaluate(i=>Deck.go(i,0),other.i);await cp.clock.runFor(300);await cp.evaluate(i=>Deck.go(i,0),x.i);
    await cp.clock.runFor(150);const v150=await look(x.host);const moments=[];let tnow=150;
    for(const q of [.2,.4,.6,.75,.9]){const t=Math.round(q*dur);await cp.clock.runFor(t-tnow);tnow=t;const v=await look(x.host);moments.push({at:t,hits:v.hits.length,lines:v.cur.lines,panel:v.panel})}
    await cp.clock.runFor(dur+300-tnow);const vEnd=await look(x.host);
    await cp.evaluate(id=>{const h=document.getElementById(id);window.__pb=h.__boxes},x.host);await cp.clock.runFor(800);const still=await cp.evaluate(id=>document.getElementById(id).__boxes===window.__pb,x.host);
    ok(`${sim} ${st} entered with its slide: ${v150.cur.lines} lines at 150 ms; ${moments.map(m=>m.lines).join(', ')} at ${moments.map(m=>m.at).join(', ')} ms (one by one); ${vEnd.cur.lines} lines and the chip "${vEnd.cur.chip}" by ${dur+300} ms; at rest after (no paint in 0.8 s: ${still}); overlaps ${moments.map(m=>m.hits).join(', ')}`,
      v150.cur.lines===0&&!v150.cur.chip&&moments.every((m,i)=>!m.hits&&m.panel>=12&&(i===0||m.lines>=moments[i-1].lines))&&vEnd.cur.lines===15&&vEnd.cur.chip==='15 pairs push apart'&&still&&!vEnd.hits.length)}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (39 stages: eggs 3, iodine 3, change 4, nucleus 4, tug 5, pairs 3, chart 14, evens 3; ${list.length} slides)`,stages.length===39&&F.STAGES.length===39,{slides:list.length,stages:stages.length});
  ok(`no stage is live (${Object.entries(metas).filter(([k,m])=>m.live).length} live)`,Object.values(metas).every(m=>m.live===false));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-111.json',{res,floors,glides,tugRule,contrast:CT,captions:capTable,arithmetic:AR,texts:uniq});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  move ${g.sim} ${g.from} → ${g.to}: ${g.dur} ms; at 150 ms ${g.d150} px; paints to ${g.lastPaint} ms, moving to ${g.lastMove} ms${g.ease?' eased '+JSON.stringify(g.ease):''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 11.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
