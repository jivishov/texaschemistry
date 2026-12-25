// Lesson 9.1 bench check (brief 01 B2): opens the scratch deck (build.py 9 1 --scratch) and checks the five animations, 44 stages
// (catch 3, cloud 4, tests 5, lamp 4, pass 28: hcl 3, naoh 2, ba 2, gas 5, nh3w 4, hf 5, ww 3, hco3 2, mea 2).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no canvas text cut,
// the 12 px panel margin, the layout fitting its room, the caption line in the band or the side column); each stage's meta() against
// facts.js (an independent recomputation from the lesson page: species, hydrogen counts, charges, the roles by the page's rule held
// against the page's words, the tags each stage shows and does not show, the ring, arrow, brackets, badges, chip, labels, OH⁻ counts,
// durations, the strips, bulb, labels and ball of the four drawings); no canvas text with an ellipsis, a forbidden word or (cloud,
// lamp) a number; the contrast of the color code in both themes; each moving stage's reduced-motion snapshot (one fixed picture).
// With motion on, under the test's paused clock (60 frames a second): every moving stage entered from the stage before it at rest
// on the stage's own slide: at rest 150 ms after the press (3 px or less from the drawn state before), moved by 1.1 s, at rest by its
// duration plus 0.3 s (the end picture, unchanged 0.3 s later); in the pass scenes the least gap between spheres of different
// particles on every paint (bonded overlaps excepted), the moving H's clearance, its peak speed (400 px/s or less over every 1/60 s);
// the layout audit's overlap check at five moments of each move; a press during a move finishes it first (the running segment to its
// key, a 0.3 s rest, then the next). Copied in part from parts/lessons/7-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/9-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
/* the moving stages and the stage each is entered from (the scene's key before it, or the drawing's stage before) */
const PREV=[];
for(const sim of ['catch','cloud','tests','lamp'])F.ORDER[sim].forEach((st,i)=>{if(i)PREV.push([sim,F.ORDER[sim][i-1],st])});
for(const st of F.ORDER.pass){if(st==='gas/sum')continue;const [sc,k]=st.split('/'),K=F.KEYS[sc],i=K.indexOf(k);if(i>0)PREV.push(['pass',sc+'/'+K[i-1],st])}
/* an upper bound of how far anything travels in a drawing's segment (px), to turn its drawn key into a displacement */
const TRAVEL={catch:780,cloud:300,tests:330,lamp:800},TRAVEL0={'lamp:ions':0};
const DUR=(sim,st)=>sim==='catch'?1600:sim==='cloud'?{gases:2000,cloud:1500,solid:1500}[st]:sim==='tests'?1200:sim==='lamp'?{base:2000,sugar:2000,ions:900}[st]:F.MS[st.split('/')[1]];
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL91);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel91(id),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={};
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    const want=m.caption?[m.caption]:[];
    ok(`${key}: the band (or the side column) holds the caption line ${want.length?'"'+want[0]+'"':'(none: the hook names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want[0]||null;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts (facts.js, from the lesson page) */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  const badT=allTexts.filter(x=>F.forbidden(x.t).length),numT=allTexts.filter(x=>(x.sim==='cloud'||x.sim==='lamp'||x.sim==='catch')&&/\d/.test(x.t)&&!/^[A-Z][a-z]?[₀-₉]*[A-Z]?[a-z]?[₀-₉]*[⁰-⁹]*[⁺⁻]$/.test(x.t));
  ok(`no canvas text holds an ellipsis or a forbidden word (pH, strong acid, weak acid, 1.3%, sour, Lewis) (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  ok(`no number drawn on the hook, the cloud or the lamp (formulas excepted)`,!numT.length,numT);
  ok(`the chip "${F.WW_CHIP}" only on ww/ions, its "2 in every billion" the lesson sheet's`,Object.entries(metas).every(([k,m])=>(m.chip||null)===(k==='pass:ww/ions'?F.WW_CHIP:null))&&/2 in every billion/.test(F.WW_CHIP));
  /* each moving stage's reduced-motion snapshot: one fixed picture at 600 ms and 900 ms */
  const RMS=[];
  for(const [sim,,st] of PREV){const x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,300])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    RMS.push(sim+' '+st);ok(`${sim} ${st} with reduced motion: its end picture, fixed (the same at 600 ms and 900 ms)`,pics[0]===pics[1])}
  /* contrast, both themes: the color code against what it stands on */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),cat:hex(v('cat')),water:hex(v('water')),metal:hex(v('metal')),line:hex(v('line'))}},th);
    const onMetal=F.contrast(c.metal,'#ffffff')>F.contrast(c.metal,'#10201c')?'#ffffff':'#10201c';
    const T=CT[th]={'labels and formulas --ink on the panel':contrast(c.ink,c.panel),'"acid", "conjugate acid", "acidic" --cat on the panel':contrast(c.cat,c.panel),'"base", "conjugate base", "basic" --an on the panel':contrast(c.an,c.panel),
      'step marks and the "H⁺" tag --e on the panel':contrast(c.e,c.panel),'the "H⁺" tag --e on --water':contrast(c.e,c.water),'labels --muted on the panel':contrast(c.muted,c.panel),'"pair" --muted on the panel':contrast(c.muted,c.panel),
      'ion tags --ink on --water':contrast(c.ink,c.water),'OH⁻ tags --an on --water':contrast(c.an,c.water),'badges --ink on --card2':contrast(c.ink,c.card2),'the chip --ink on --card2':contrast(c.ink,c.card2),
      'close-up labels --ink on --card':contrast(c.ink,c.card),'close-up labels on --metal':contrast(onMetal,c.metal)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas text 4.5:1 or more against its fill (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' shapes']={'outlines --ink on the panel':contrast(c.ink,c.panel),'the water\'s edge --ink on --water':contrast(c.ink,c.water),'the ring and the arrow --e on the panel':contrast(c.e,c.panel),
      'the ring and the arrow --e on --water':contrast(c.e,c.water),'badge rings --ink on --card2':contrast(c.ink,c.card2),'bracket end marks --cat on the panel':contrast(c.cat,c.panel),'bracket end marks --an on the panel':contrast(c.an,c.panel),
      'the close-ups\' rings --cat and --an on --card':Math.min(contrast(c.cat,c.card),contrast(c.an,c.card))};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, rings, arrows and marks 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    /* CPK fills are carried by their outline (6.1): reported */
    CT[th+' fills (reported)']={'--water on the panel':contrast(c.water,c.panel),'--metal on the panel':contrast(c.metal,c.panel),'O #e5484d on the panel':contrast('#e5484d',c.panel),'H #f2f4f3 on the panel':contrast('#f2f4f3',c.panel),
      'N #3d6fd6 on the panel':contrast('#3d6fd6',c.panel),'Cl #2fb35a on the panel':contrast('#2fb35a',c.panel),'F #7fe04f on the panel':contrast('#7fe04f',c.panel),'C #5b6470 on the panel':contrast('#5b6470',c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's paused clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);await cp.evaluate(F.PANEL91);
  /* the drawn state of an animation: pass, its spheres (id, group, x, y, diameter) and drawn key; the drawings, their drawn key and the
     ball or the tester where they move */
  const snap=id=>cp.evaluate(id=>{const m=Deck.sims[id],me=m.meta(),c=me.cur||{},r=c.rec||{};return {kf:r.kf!=null?r.kf:c.kf,clock:c.clock,atoms:r.atoms||null,ball:c.ball||null,tester:c.tester||null,key:r.key||null}},id);
  const disp=(a,b)=>{if(a.atoms&&b.atoms){let mx=0;b.atoms.forEach(q=>{const p=a.atoms.find(p=>p.id===q.id&&p.g===q.g)||a.atoms.find(p=>p.id===q.id);if(p)mx=Math.max(mx,Math.hypot(q.x-p.x,q.y-p.y))});return mx}
    return null};
  const step=ms=>cp.clock.runFor(ms);
  const motions=[];
  for(const [sim,prev,st] of PREV){const x=first(sim,st),ms=DUR(sim,st);
    await cp.evaluate(([i,id,prev])=>{Deck.go(i,0);Deck.sims[id].set(prev,true)},[x.i,x.host,prev]);await step(400);const rest=await snap(x.host);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,st]);
    const T=[],paints=[];let t=0;const sample=async upto=>{while(t<upto){await step(1000/60);t+=1000/60;const s=await snap(x.host);paints.push(Object.assign({t},s))}};
    await sample(150);const a150=paints[paints.length-1];
    const looks=[];for(const q of [.2,.4,.6,.8]){await sample(q*ms);const o=await overlap(cp),v=await cp.evaluate(id=>({panel:window.__panel91(id),font:Deck.sims[id].minFont,out:Deck.sims[id].outText}),x.host);looks.push({at:Math.round(t),hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}
    await sample(1100);const a1100=paints[paints.length-1];await sample(ms+300);const aEnd=paints[paints.length-1];
    const picA=await cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);await sample(ms+600);const aEnd2=paints[paints.length-1];
    const picB=await cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    const k0=rest.kf,k1=aEnd.kf;
    /* displacement: spheres directly; a drawing by its drawn key times an upper bound of its travel */
    const d=(a,b)=>{const v=disp(a,b);if(v!=null)return v;if(a.ball&&b.ball)return Math.hypot(b.ball[0]-a.ball[0],b.ball[1]-a.ball[1]);if(a.tester&&b.tester&&sim==='lamp'&&st!=='ions')return Math.hypot(b.tester[0]-a.tester[0],b.tester[1]-a.tester[1]);
      return Math.abs((b.kf||0)-(a.kf||0))*(TRAVEL0[sim+':'+st]!=null?TRAVEL0[sim+':'+st]:TRAVEL[sim]||0)};
    const d150=d(rest,a150),d1100=d(rest,a1100),dEnd=d(aEnd,aEnd2),kfMoved=Math.abs((a1100.kf||0)-(k0||0));
    const tagOnly=sim==='pass'&&/\/(roles|pairs)$/.test(st);
    /* pass: least gaps on every paint (spheres of different particles; pairs closer than 8 px at either key excepted), peak speed */
    let least=null,peak=0;
    if(sim==='pass'){const R0=rest.atoms,R1=aEnd.atoms,gap=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)-(p.d+q.d)/2,at=(A,p)=>A&&A.find(a=>a.id===p.id);
      paints.filter(p=>p.atoms).forEach((P,j)=>{const A=P.atoms;for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++){const p=A[a],q=A[b];if(p.g===q.g&&p.id!=='h'&&q.id!=='h')continue;
        const g0=at(R0,p)&&at(R0,q)?gap(at(R0,p),at(R0,q)):99,g1=at(R1,p)&&at(R1,q)?gap(at(R1,p),at(R1,q)):99;if(g0<8||g1<8)continue;const v=gap(p,q);if(least==null||v<least)least=v}
        if(j){const Q=paints.filter(p=>p.atoms)[j-1],dt=P.clock-Q.clock;if(dt>1e-4)peak=Math.max(peak,disp(Q,P)/dt)}})}
    const M={sim,prev,st,ms,d150:Math.round(d150*100)/100,d1100:Math.round(d1100*10)/10,kfMoved:Math.round(kfMoved*1000)/1000,atEnd:k1,still:picA===picB,least:least==null?null:Math.round(least*10)/10,peak:Math.round(peak*10)/10,looks};
    motions.push(M);
    ok(`${sim} ${prev} → ${st} (${ms} ms) opens at rest: ${M.d150} px from the drawn state before at 150 ms (3 or less)`,M.d150<=3);
    if(!tagOnly)ok(`${sim} ${prev} → ${st}: moved by 1.1 s (${M.d1100} px; the drawn key ${M.kfMoved} of a key)`,M.d1100>=5||M.kfMoved>=.5);
    else ok(`${sim} ${prev} → ${st}: a tag change, no sphere moves (${M.d1100} px at 1.1 s)`,M.d1100<.5);
    ok(`${sim} ${prev} → ${st}: at rest by ${ms+300} ms (the end key ${k1}; the picture unchanged 0.3 s later)`,M.still&&Math.abs(k1-Math.round(k1))<1e-6);
    if(sim==='pass')ok(`${sim} ${st}: on every paint spheres of different particles stay apart (least gap ${M.least} px, bonded pairs excepted); the fastest sphere ${M.peak} px/s (400 or less)`,(M.least==null||M.least>=0)&&M.peak<=400);
    const bad=looks.filter(m=>m.hits.length||m.panel==null||m.panel<12||m.font!=null&&m.font<36||m.out);
    ok(`${sim} ${st} during the move, at ${looks.map(m=>m.at).join(', ')} ms: overlaps ${looks.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...looks.map(m=>m.panel==null?-1:m.panel))} px, smallest label ${Math.min(...looks.map(m=>m.font==null?99:m.font))} px, text cut ${looks.reduce((s,m)=>s+m.out,0)}`,!bad.length,bad)}
  /* a press during a move finishes it first: the running segment to its key, a 0.3 s rest, then the next */
  const MID=[['pass','hcl/start','hcl/pass','hcl/ions',1000,2000,800],['catch','still','pass','back',800,1600,1600],['tests','two','blue','red',600,1200,1200],['lamp','acid','base','sugar',1000,2000,2000],['cloud','bottles','gases','cloud',1000,2000,1500]];
  for(const [sim,a,b,c,at,m1,m2] of MID){const x=first(sim,c);
    await cp.evaluate(([i,id,a])=>{Deck.go(i,0);Deck.sims[id].set(a,true)},[x.i,x.host,a]);await step(400);const k0=(await snap(x.host)).kf;
    await cp.evaluate(([id,b])=>Deck.sims[id].set(b),[x.host,b]);await step(at);await cp.evaluate(([id,c])=>Deck.sims[id].set(c),[x.host,c]);
    const K=[];let t=at;for(const q of [at+300,m1-250,m1+150,m1+300+m2*.5,m1+300+m2+150])(await step(q-t),t=q,K.push(Math.round((await snap(x.host)).kf*1000)/1000));
    const good=K[0]>k0&&K[0]<k0+1&&K[1]<k0+1&&Math.abs(K[2]-(k0+1))<1e-6&&K[3]>k0+1&&K[3]<k0+2&&Math.abs(K[4]-(k0+2))<1e-6;
    ok(`${sim}: a press at ${at} ms into ${a} → ${b} finishes it first: drawn keys ${K.join(', ')} at ${[at+300,m1-250,m1+150,m1+300+m2*.5,m1+300+m2+150].join(', ')} ms (moving, still moving, at rest on ${b}, on its way to ${c}, at rest)`,good,K)}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (44 stages: catch 3, cloud 4, tests 5, lamp 4, pass 28; ${list.length} slides)`,stages.length===44&&F.STAGES.length===44,{slides:list.length,stages:stages.length});
  ok('no console errors',!errors.length,errors);
  L.save('scratch-check-91.json',{res,floors,motions,contrast:CT,captions:capTable,reducedMotion:RMS});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  motions.forEach(m=>console.log(`  move ${m.sim} ${m.prev} → ${m.st}: ${m.ms} ms, ${m.d150} px at 150 ms, ${m.d1100} px at 1.1 s, end key ${m.atEnd}${m.least!=null?', least gap '+m.least+' px, peak '+m.peak+' px/s':''}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 9.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
