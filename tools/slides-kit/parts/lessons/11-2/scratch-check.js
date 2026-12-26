// Lesson 11.2 bench check (brief 01, A2 and A3): opens the scratch deck (build.py 11 2 --scratch) and checks the seven animations, 32
// stages (detector 3, field 6, kinds 3, shields 4, body 3, decay 6, series 7), every stage in every room the bench gives it (34 slides).
// With reduced motion: labels 36 px, shapes 60 px (the chart's cells are a texture), a zoom sub-unit, no canvas text cut, the 12 px panel
// margin, the layout in its room, the caption line; the meta() facts and brief A1's physical sense (facts.js STAGES) against the page's own
// data read by facts.js (CHART, the element table, SERIES, PASS, SHIELDS); the deck's CHART byte for byte the page's, its SERIES, PASS and
// SHIELDS the page's; every nuclide's A, Z, N and name; the series' counts (8, 6, 14), radon-222 at (86, 136), the alpha-only end
// (76, 130) above every stable cell of Z 76; the shields' tracks per lane = round(5 × share); the canvas sentences (14 words or fewer, no
// ellipsis); each moving stage's reduced-motion end state (one fixed picture); the contrast of the canvas colours in both themes (the new
// --gam as a wave and as text, the alpha ring and track, the plates' marks on their fills).
// With motion on, under the test's clock (installed, then paused, so only runFor moves time; 7.1's rule, as 11.1's bench): every scripted
// move (facts.js MOVES): 150 ms after the press nothing has moved more than 3 px from the previous stage's drawn state; it settles by its
// time plus 0.3 s (no paint after); eased ends for moves of 1.2 s or more; the layout audit's overlap check, the panel margin and the
// font floor at five moments of the move; Back to a move's first stage restores its picture exactly.
// Copied in part from parts/lessons/11-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/11-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,near,MINUS}=F;
const SNAP=['detector:open','field:on','field:alpha','field:beta','field:gamma','field:all','shields:paper','shields:aluminum','shields:lead',
  'decay:alpha/after','decay:beta/after','decay:gamma/after','series:step1','series:step2','series:path','series:alphaonly'];
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=x=>page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id],S=Deck.slides[i].el;
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]),b=m.bounds();return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,cut:U.filter(u=>u.cut).map(u=>u.label+': '+u.cut.join(', ')),panel:window.__panel112(id),
        bounds:b?[b.x,b.y,b.w,b.h].map(v=>Math.round(v)):null,host:[m.host.clientWidth,m.host.clientHeight],caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean),
        capw:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>{const W=[],T=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=T.nextNode())){const re=/\S+/g;let q;while((q=re.exec(n.data))){const r=document.createRange();r.setStart(n,q.index);r.setEnd(n,q.index+q[0].length);W.push(Math.round(r.getBoundingClientRect().top))}}
          const L={};W.forEach(t=>L[t]=(L[t]||0)+1);return Object.keys(L).sort((a,b)=>a-b).map(k=>L[k])})}},[x.i,x.host]);
  const seen={},floors=[],allTexts=[],capTable={};
  for(const r of list){const v=await visit(r),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape}${r.sim==='series'?'; the cells and the band\'s frame are a texture (11.1 call 8)'+(c.minShape==null?', no ring on this stage':''):''})`,c.minShape>=60||c.minShape==null&&r.sim==='series'&&r.stage==='alphaonly');
    ok(`${key}: zoom sub-units (${v.units}), none taking in a neighbour's text${v.cut.length?' ('+v.cut.join('; ')+')':''}`,v.units>=1&&!v.cut.length,v.cut);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    ok(`${key}: bounds() is the drawn content's rect (${v.bounds&&v.bounds.join(', ')}), inside the host (${v.host.join(' × ')}) and its panel`,v.bounds&&v.bounds[0]>=12&&v.bounds[1]>=12&&v.bounds[0]+v.bounds[2]<=v.host[0]-12&&v.bounds[1]+v.bounds[3]<=v.host[1]-12,v.bounds);
    const want=F.CAPTIONS[r.sim](r.stage);
    ok(`${key}: the caption line ${want?'"'+want+'"':'(none)'}`,eq(v.caps,want?[want]:[]),v.caps);capTable[r.sim+' '+r.stage]=want;
    ok(`${key}: the caption takes ${v.capw.map(l=>l.length).join(", ")||0} line(s), no line of two words or fewer (words per line ${v.capw.map(l=>l.join("/")).join("; ")})`,v.capw.every(l=>l.length<2||l.every(n=>n>=3)),v.capw);
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null,bounds:v.bounds})}
  /* the per-stage facts and the physical sense (brief A1), in every room a stage has */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const xs=list.filter(r=>r.sim===sim&&r.stage===st);if(!xs.length){ok(`${sim} ${st}: a scratch slide`,false);continue}
    for(const x of xs){const m=(await visit(x)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n+(xs.length>1?' ['+x.title.replace(/^.*\(/,'(').replace(/^Bench.*/,'(first room)')+']':''),p,i)}}
  /* the page's data in the deck: CHART byte for byte, its date, the element names, SERIES, PASS, SHIELDS, the nuclides */
  const DK=await page.evaluate(()=>{const X=Deck.lesson112;return {chart:JSON.stringify(X.CHART),date:X.CHART_DATE,elem:X.ELEM,series:X.SERIES,pass:X.PASS,shields:X.SHIELDS,
    nuc:Object.fromEntries(Object.entries(X.NUC).filter(([k,v])=>v&&v.A).map(([k,v])=>[k,[v.A,v.Z,v.N,v.label]])),ser:{alpha:X.SER.alpha,beta:X.SER.beta,n:X.SER.n,radon:X.SER.path[X.SER.radon],only:X.SER.only[X.SER.only.length-1],
      steps:X.SER.steps.map(s=>[s.mode,s.dZ,s.dN])},sh:['alpha','beta','gamma'].map(k=>[1,2,3].map(i=>X.SH.pass(k,i))),
    sums:[X.DK.sums([X.NUC.u238]),X.DK.sums([X.NUC.th234,'alpha']),X.DK.sums([X.NUC.i131]),X.DK.sums([X.NUC.xe131,'beta']),X.DK.sums([X.NUC.tc99m]),X.DK.sums([X.NUC.tc99,'gamma'])],
    count:[X.SER.count(238,92,206,82),X.SER.count(232,90,208,82),X.SER.count(235,92,207,82),X.SER.count(222,86,206,82)]}});
  ok(`the deck's CHART is the page's U2.NUCDATA.CHART byte for byte (${F.CHART_TEXT.length} characters, line ${F.READ.split('\n').findIndex(l=>l.startsWith(' CHART:['))+1}), data file ${DK.date}`,DK.chart===F.CHART_TEXT&&DK.date===F.CHART_DATE);
  const elemBad=Object.entries(DK.elem).filter(([z,[s,n]])=>{const e=F.ELEM(+z);return e.s!==s||e.name!==n});
  ok(`the deck's element symbols and names are the page's U2.E3 (${Object.keys(DK.elem).length} elements)`,!elemBad.length&&Object.keys(DK.elem).length>=41,elemBad);
  ok(`the deck's SERIES is the page's (15 nuclides, thorium-234 24.1 days as corrected at fb6906f), its PASS and SHIELDS the page's`,eq(DK.series,F.SERIES_PAGE)&&eq(DK.pass,F.PASS_PAGE)&&eq(DK.shields,F.SHIELDS_PAGE)&&DK.series[1][4]==='24.1 days');
  const nucBad=Object.entries(DK.nuc).filter(([k,[A,Z,N,lab]])=>!F.NUC[k]||F.NUC[k].A!==A||F.NUC[k].Z!==Z||F.NUC[k].N!==N||F.NUC[k].name!==lab);
  ok(`every nuclide of NUC: A, Z, N = A − Z and the name as the page writes it (${Object.keys(DK.nuc).length} nuclides)`,!nucBad.length&&Object.keys(DK.nuc).length===Object.keys(F.NUC).length,nucBad);
  ok(`the series from the page's SERIES: ${F.SER_COUNT.alpha} alpha, ${F.SER_COUNT.beta} beta, ${F.SER_COUNT.steps} steps (deck ${DK.ser.alpha}, ${DK.ser.beta}, ${DK.ser.n}); every alpha step (−2, −2), every beta step (+1, −1) in (ΔZ, ΔN)`,
    F.SER_COUNT.alpha===8&&F.SER_COUNT.beta===6&&F.SER_COUNT.steps===14&&DK.ser.alpha===8&&DK.ser.beta===6&&DK.ser.n===14&&eq(DK.ser.steps,F.SER_STEPS.map(s=>[s.mode,s.dZ,s.dN]))&&F.SER_STEPS.every(s=>eq([s.dZ,s.dN],s.mode==='a'?[-2,-2]:[1,-1])));
  ok(`radon-222 is at (Z ${DK.ser.radon.Z}, N ${DK.ser.radon.N}), the parent of step ${F.RADON+1} (the page's: (${F.SER_PATH[F.RADON].Z}, ${F.SER_PATH[F.RADON].N}))`,DK.ser.radon.Z===86&&DK.ser.radon.N===136&&F.SER_PATH[F.RADON].N===136);
  ok(`the alpha-only end after 8 alpha steps is (Z ${DK.ser.only.Z}, N ${DK.ser.only.N}), above every stable cell of Z 76 in CHART (N ${F.STABLE_Z76.join(', ')})`,DK.ser.only.Z===76&&DK.ser.only.N===130&&F.ONLY.Z===76&&F.ONLY.N===130&&F.STABLE_Z76.length>0&&F.STABLE_Z76.every(n=>n<130));
  const shWant=['alpha','beta','gamma'].map(k=>[1,2,3].map(i=>F.passN(k,i)));
  ok(`the shields' tracks per lane after paper, aluminum and lead = round(5 × the page's PASS): ${shWant.map(r=>r.join(', ')).join(' | ')} (deck ${DK.sh.map(r=>r.join(', ')).join(' | ')})`,eq(DK.sh,shWant)&&eq(shWant,[[0,0,0],[4,0,0],[5,5,2]]));
  ok(`the decays' sums balance: uranium-238 → thorium-234 + ⁴₂He (${DK.sums[0].A}/${DK.sums[0].Z} = ${DK.sums[1].A}/${DK.sums[1].Z}); iodine-131 → xenon-131 + ⁰₋₁e (${DK.sums[2].A}/${DK.sums[2].Z} = ${DK.sums[3].A}/${DK.sums[3].Z}); technetium-99m → technetium-99 + γ`,
    eq(DK.sums[0],DK.sums[1])&&eq(DK.sums[2],DK.sums[3])&&eq(DK.sums[4],DK.sums[5])&&eq(DK.sums[1],F.sums([F.NUC.th234,'alpha']))&&eq(DK.sums[3],F.sums([F.NUC.xe131,'beta'])));
  const cw=[F.count(238,92,206,82),F.count(232,90,208,82),F.count(235,92,207,82),F.count(222,86,206,82)].map(c=>[c.alpha,c.zAfter,c.beta]);
  ok(`the counting rule (the deck's SER.count and facts.js): uranium-238 → lead-206 ${cw[0].join(', ')}; thorium-232 → lead-208 ${cw[1].join(', ')}; uranium-235 → lead-207 ${cw[2].join(', ')}; radon-222 → lead-206 ${cw[3].join(', ')} (alpha, Z after, beta)`,
    eq(DK.count.map(c=>[c.alpha,c.zAfter,c.beta]),cw)&&eq(cw,[[8,76,6],[6,78,4],[7,78,4],[4,78,4]]));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  const words=t=>t.replace(/[·=]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:words(x.t)}));
  ok(`every canvas text 14 words or fewer (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14),uniq.filter(u=>u.words>14));
  /* each moving stage's reduced-motion end state: one fixed picture at 600 ms and 900 ms */
  for(const k of SNAP){const [sim,st]=k.split(':'),x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,900])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    ok(`${sim} ${st} with reduced motion: its end state at once (the same picture at 600 ms and 1500 ms)`,pics[0]===pics[1])}
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if((document.documentElement.dataset.theme||'light')!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const T={};['ink','muted','prot','neut','beta','alpha','gam','pull','fis','card2','card','line'].forEach(n=>T[n]=hex(v(n)));
      const chip=n=>hex(Deck.mix(T[n],card,.93));
      /* (fix round 01a, F6) the mixed fills the lines meet: the outer layer of skin, the soil; the field's stepped-back tracks at 30% */
      const X={outer:hex(Deck.mix(T.card2,T.muted,.12)),soil:hex(Deck.mix(T.card2,T.muted,.15))};['ink','alpha','beta','gam'].forEach(n=>X[n+'30']=hex(Deck.mix(panel,T[n],.3)));
      return {panel,card,slide,T,X,chips:{ink:chip('ink'),prot:chip('prot'),neut:chip('neut')}}},th);
    const T=c.T,P=c.panel;
    const mk=fill=>{const lum=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};return lum(fill)>.3?'#10201c':'#ffffff'};
    const txt=CT[th+' text']={'labels --ink on the panel':contrast(T.ink,P),'labels --muted on the panel':contrast(T.muted,P),'"beta (β)" --beta on the panel':contrast(T.beta,P),
      '"gamma (γ)", "extra energy", "some get through" --gam on the panel':contrast(T.gam,P),'--ink chip':contrast(T.ink,c.chips.ink),'--prot chip':contrast(T.prot,c.chips.prot),'--neut chip':contrast(T.neut,c.chips.neut),
      'labels --ink on the inset and the cells (--card, --card2)':Math.min(contrast(T.ink,T.card),contrast(T.ink,T.card2))};
    const lo=Object.entries(txt).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,txt);
    const shp=CT[th+' shapes']={'proton --prot on the panel':contrast(T.prot,P),'neutron --neut on the panel':contrast(T.neut,P),'electron --beta on the panel':contrast(T.beta,P),
      'disc and object outlines --ink on the panel':contrast(T.ink,P),'"+" on a proton and on the positive plate':contrast(mk(T.prot),T.prot),'"−" on the electron and on the negative plate':contrast(mk(T.beta),T.beta),
      'the alpha ring and the alpha tracks --alpha on the panel':contrast(T.alpha,P),'the gamma wave --gam on the panel':contrast(T.gam,P),'the beta tracks --beta on the panel':contrast(T.beta,P),
      'the alpha tracks on the chamber (--card)':contrast(T.alpha,T.card),'the alpha tracks on the outer layer and the lung cells (--card2)':contrast(T.alpha,T.card2),
      'the series cells: alpha --alpha, beta --beta, stable --ink on the panel':Math.min(contrast(T.alpha,P),contrast(T.beta,P),contrast(T.ink,P)),'the known cells\' 1 px edge --muted':contrast(T.muted,P),
      'the plates --beta, --prot on the panel':Math.min(contrast(T.beta,P),contrast(T.prot,P))};
    const ls=Object.entries(shp).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: discs, marks, rings, tracks, waves, plates and cells 3:1 or more against what they meet (lowest ${ls[0]} ${ls[1].toFixed(2)}:1)`,ls[1]>=3,shp);
    /* (fix round 01a, F6) every thin line read against each fill it meets (the table in docs/handoff-11-2.md). The chart's rings, the band's
       frame, the close view's step arrows and the decay's ring stand on a 2 px rim in the panel's colour: the line meets the rim, the rim the
       cell or disc; in the full view the path's cells lie over the step polyline and the alpha-only path, which meet only neutral cells */
    const X=c.X,lns=CT[th+' lines']={'--alpha tracks (8 px), rings (4 px), underline on the panel':contrast(T.alpha,P),'--alpha tracks on the chamber and the paper\'s face (--card)':contrast(T.alpha,T.card),
      '--alpha tracks into the lung cells, spot on the screen, step polyline and alpha-only path on the neutral cells (--card2)':contrast(T.alpha,T.card2),
      '--alpha tracks into the outer layer of skin (--card2, 12% --muted)':contrast(T.alpha,X.outer),'--beta tracks (4 px), arrow, underline, key on the panel':contrast(T.beta,P),
      '--beta tracks across the paper (--card)':contrast(T.beta,T.card),'--beta spots, step polyline on --card2':contrast(T.beta,T.card2),'--gam waves (4 to 6 px), halo on the panel':contrast(T.gam,P),
      '--gam waves across the paper (--card)':contrast(T.gam,T.card),'--gam waves across the aluminum and the lead (--card2)':contrast(T.gam,T.card2),
      'leaders and pointers --muted (3 px) on the panel':contrast(T.muted,P),'the americium leader --muted on the inset (--card)':contrast(T.muted,T.card),
      'the americium leader, hatching (2 px), vents (5 px), the cells\' 1 px edge --muted on --card2':contrast(T.muted,T.card2),
      'hatching and the wavy arrows --muted on the soil (--card2, 15% --muted)':contrast(T.muted,X.soil),'the outer layer\'s cell lines --muted on the outer layer':contrast(T.muted,X.outer),
      'axes, ticks, outlines --ink (2 to 4 px) on the panel':contrast(T.ink,P),'outlines --ink on --card':contrast(T.ink,T.card),'outlines, arrow casing --ink on --card2':contrast(T.ink,T.card2),
      'rings, frame, arrow casing --ink on their rim (the panel\'s colour)':contrast(T.ink,P),
      'the rim on a cell (--alpha, --beta, stable --ink) or a disc (--prot, --neut)':Math.min(...['alpha','beta','ink','prot','neut'].map(n=>contrast(P,T[n])))};
    const ll=Object.entries(lns).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: every thin line 3:1 or more against what it meets (lowest ${ll[0]} ${ll[1].toFixed(2)}:1)`,ll[1]>=3,lns);
    CT[th+' lines before 01a']={'step polyline on a path cell of the other mode (--alpha on --beta)':contrast(T.alpha,T.beta),'the last step into lead-206 (--alpha on --ink)':contrast(T.alpha,T.ink),
      'rings, frame, casing --ink on --beta':contrast(T.ink,T.beta),'--ink on --alpha':contrast(T.ink,T.alpha),'--ink on a stable cell':1,'the decay ring --ink on a neutron, a proton':Math.min(contrast(T.ink,T.neut),contrast(T.ink,T.prot))};
    CT[th+' lines exempt']={'the field\'s stepped-back tracks at 30% on the panel: --ink':contrast(X.ink30,P),'--alpha':contrast(X.alpha30,P),'--beta':contrast(X.beta30,P),'--gam':contrast(X.gam30,P),
      'the neutral cells --card2 on the panel':contrast(T.card2,P),'the body\'s divider --line (3 px; a separator, as the panel\'s border)':contrast(T.line,P)};
    CT[th+' reported']={'--card2 objects on the panel (their --ink outline carries them)':contrast(T.card2,P),'--alpha as text on the panel (not drawn: the alpha label is --ink with an --alpha underline)':contrast(T.alpha,P),
      '--fis (defined for 11.4, not drawn)':contrast(T.fis,P)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);await cp.evaluate(F.PANEL);
  const look=async id=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel112(id),font:m.minFont,out:m.outText,cur:(m.meta().cur||{})}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,cur:v.cur}};
  const dist=(a,b)=>{if(!a||!b)return 0;let m=0;b.forEach((q,n)=>{const p=a[n];if(p)m=Math.max(m,Math.hypot(q[0]-p[0],q[1]-p[1]))});return m};
  const glides=[];
  for(const [sim,from,to,dur] of F.MOVES){const x=first(sim,to);
    await cp.evaluate(([i,id,from])=>{Deck.go(i,0);Deck.sims[id].set(from,true)},[x.i,x.host,from]);await cp.clock.runFor(400);
    const c0=(await look(x.host)).cur;
    await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];window.__smp=[];let pb=h.__boxes;const t0=performance.now();
      const f=()=>{if(h.__boxes!==pb){pb=h.__boxes;const c=m.meta().cur||{};window.__smp.push([performance.now()-t0,c.pts||null])}if(performance.now()-t0<7000)requestAnimationFrame(f)};requestAnimationFrame(f)},x.host);
    await cp.evaluate(([id,to])=>Deck.sims[id].set(to),[x.host,to]);
    await cp.clock.runFor(150);const c150=(await look(x.host)).cur;
    const moments=[];let tnow=150;
    if(dur)for(const q of [.2,.4,.6,.75,.9]){const t=Math.max(tnow,Math.round(q*dur));await cp.clock.runFor(t-tnow);tnow=t;const v=await look(x.host);moments.push({at:t,hits:v.hits,panel:v.panel,font:v.font,out:v.out})}
    await cp.clock.runFor(Math.max(dur,150)+300-tnow);const cEnd=(await look(x.host)).cur;
    const S=await cp.evaluate(()=>window.__smp.slice());await cp.clock.runFor(800);const after=await cp.evaluate(()=>window.__smp.length)-S.length;
    const endAt=await cp.evaluate(([id,to])=>{Deck.sims[id].set(to,true);return (Deck.sims[id].meta().cur||{}).pts},[x.host,to]);
    const d150=dist(c0.pts,c150.pts),lastPaint=S.length?Math.round(S[S.length-1][0]):0,dEnd=dist(endAt,cEnd.pts);
    const ms=S.filter(s=>s[1]);let lastMove=0;for(let j=1;j<ms.length;j++)if(dist(ms[j-1][1],ms[j][1])>1e-6)lastMove=ms[j][0];
    let ease=null;if(dur>=1200&&ms.length>4){const tot=dist(ms[0][1],ms[ms.length-1][1])||dist(c0.pts,ms[ms.length-1][1]),mean=tot/dur,sp=(a,b)=>{const A=ms.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?dist(A[0][1],A[A.length-1][1])/(A[A.length-1][0]-A[0][0]):0};
      ease={mean:Math.round(mean*1e4)/10,start:Math.round(sp(0,.08*dur)*1e4)/10,end:Math.round(sp(.92*dur,dur)*1e4)/10}}
    const g={sim,from,to,dur,d150:Math.round(d150*100)/100,lastPaint,lastMove:Math.round(lastMove),ease,moments,repaintAfter:after,dEnd:Math.round(dEnd*100)/100};glides.push(g);
    const good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
    if(dur){ok(`${sim} ${from} → ${to}: at 150 ms ${g.d150} px from ${from}'s drawn state (3 or less)`,d150<=3,{c0:c0.pts,c150:c150.pts});
      ok(`${sim} ${from} → ${to} (${dur} ms): paints until ${lastPaint} ms, ${ms.length?'its moving parts until '+g.lastMove+' ms':'nothing moves (a fade)'}${ease?', eased ends '+ease.start+' and '+ease.end+' px/s over the first and last 8% against a mean of '+ease.mean+' px/s':''}; at rest by ${dur+300} ms (${after} paints in the next 0.8 s), ${g.dEnd} px from its end state; at ${moments.map(m=>m.at).join(', ')} ms overlaps ${moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...moments.map(m=>m.panel))} px`,
        moments.every(good)&&after===0&&lastPaint<=dur+300&&dEnd<=.01&&(!ease||ease.start<=ease.mean/3&&ease.end<=ease.mean/3),g)}
    else ok(`${sim} ${from} → ${to} (at once): the end state at 150 ms (${dist(endAt,c150.pts).toFixed(2)} px from it), no paint after (${after}); the layout's overlaps ${(await look(x.host)).hits.length}`,dist(endAt,c150.pts)<=.01&&after===0,g);
    /* Back to the first stage: its picture exactly */
    if(dur){const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
      await cp.evaluate(([id,f])=>Deck.sims[id].set(f,true),[x.host,from]);await cp.clock.runFor(200);const a=await pic();
      await cp.evaluate(([id,t])=>Deck.sims[id].set(t),[x.host,to]);await cp.clock.runFor(dur+400);await cp.evaluate(([id,f])=>Deck.sims[id].set(f,true),[x.host,from]);await cp.clock.runFor(200);const b=await pic();
      ok(`${sim} ${to} → Back to ${from}: its picture exactly`,a===b)}}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (32 stages: detector 3, field 6, kinds 3, shields 4, body 3, decay 6, series 7; ${list.length} slides, field on and shields lead in two rooms)`,stages.length===32&&F.STAGES.length===32&&list.length===34,{slides:list.length,stages:stages.length});
  ok(`no stage is live (${Object.entries(metas).filter(([k,m])=>m.live).length} live)`,Object.values(metas).every(m=>m.live===false));
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-112.json',{res,floors,glides,contrast:CT,captions:capTable,texts:uniq});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  glides.forEach(g=>console.log(`  move ${g.sim} ${g.from} → ${g.to}: ${g.dur} ms; at 150 ms ${g.d150} px; paints to ${g.lastPaint} ms, moving to ${g.lastMove} ms${g.ease?' eased '+JSON.stringify(g.ease):''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 11.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
