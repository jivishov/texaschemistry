// Lesson 7.3 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 7 3 --scratch) and checks the nine animations, 37
// stages (seal 3, trip 3, piston 5, lab 9, plot 5, jtube 2, boyle 3, pump 3, bag 4).
// With reduced motion: every stage in the room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the 12 px
// panel margin, the layout fitting its room, no label in the cylinder, the caption lines in the band); the meta() facts of plan
// section 4 (facts.js STAGES); the lesson sheet's printed values recomputed (facts.js ARITH); the contrast of the canvas colors in both
// themes; each live stage's reduced-motion snapshot (one fixed picture). With motion on, under the test's clock (60 frames a second):
// each live chain of the piston entered from its rest twin and run 60 s a stage: least gap 0 or more, no disc outside the cylinder or
// past the moving piston, the rms on screen 320 px/s or less and within 5% of the 300 K target in every 1 s window after the move, no
// label box meeting the cylinder or a disc, the layout audit's overlap check every 5 s; the opening (3 px or less at 150 ms, moving at
// 1100 ms and at 3 s); the change full → half (the largest step of a frame 2 times the steady one or less); the hits per second on the
// piston's face and per nm of each wall over 20 s on full and on half (reported); Back to a rest twin restores its picture exactly.
// With motion on in real time: every change to a stage that is not live, sampled every frame: the start at rest (3 px or less from the
// previous stage's drawn state 150 ms after the press, moving after), the end at rest, the layout audit's overlap check at five
// moments; the lab's dashes and readings, the trip's and the bag's volumes, the J-tube's and the pump's laws, the seal's inner arrow, no
// line on the plot before inv/fit, no bar before bars, no inside push on free or taut.
// Copied in part from parts/lessons/7-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-3/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
/* the live chains: [animation, rest twin, live stages in order] */
const CHAINS=[['piston','full/still',['full','half']],['piston','sum/still',['sum']]];
const SECS=60,CAP=320;
/* the scripted parts of each animation, in px, from its meta().cur: what must start at rest and end at rest */
const PART={seal:c=>[c.plungerX,c.thumbX],trip:c=>[c.carX,c.carY].concat(c.bagPx||[]),lab:c=>[c.plungerX],plot:c=>[].concat(...(c.pts||[])),
  jtube:c=>[c.shortLevel,c.openLevel],boyle:c=>[c.plungerX],pump:c=>[c.plungerX,70*c.needle*Math.PI/180],bag:c=>(c.bagPx||[null,null]).concat(c.freePx||[null,null])};
const moved=(sim,a,b)=>{const x=PART[sim](a),y=PART[sim](b);let m=0;x.forEach((v,i)=>{if(v!=null&&y[i]!=null)m=Math.max(m,Math.abs(v-y[i]))});return m};
/* the times plan section 4 names for each move (ms), and the moves of labels and fades only (700 ms, the runtime's default) */
const MOVES={'seal:push':1500,'seal:let':800,'trip:drive':3000,'lab:v18':1900,'lab:v16':1900,'lab:v14':1900,'lab:v12':1900,'lab:v10':1900,'plot:inv':800,'plot:tube':1500,
  'lab:tube':1900,'lab:v15':1900,'lab:v14t':1900,'jtube:pour':2500,'boyle:v40':1500,'pump:push':2500,'bag:free':1000,'bag:taut':1000};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL73);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel73(id),labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  if(!process.env.ONLY_MOTION)for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''}${c.mode?', '+c.mode:''})`,c.fits===true,c.room);
    if(c.box){const inb=v.labels.filter(l=>meets(l,c.box,0));ok(`${key}: no label meets the cylinder (${v.labels.length} labels)`,!inb.length,inb)}
    const want=F.capOf(r.sim,m);
    ok(`${key}: the band holds the caption line${want.length>1?'s':''} "${want.join('" / "')}"`,eq(v.caps,want)&&eq([].concat(m.caption),want),v.caps);
    capTable[r.sim+' '+r.stage]=want;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null,mode:c.mode||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis (${allTexts.length} texts)`,!badT.length&&allTexts.length>100,badT);
  /* each live stage's reduced-motion snapshot: one fixed picture at 600 ms and 1500 ms */
  const RMS=[];
  for(const [sim,,live] of CHAINS)for(const st of live){const x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,900])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    RMS.push(sim+' '+st);ok(`${sim} ${st} with reduced motion: its fixed snapshot (the same picture at 600 ms and 1500 ms)`,pics[0]===pics[1])}
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=n=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,.88))});
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),metal:hex(v('metal')),line:hex(v('line')),
        chips:{e:chip('e'),an:chip('an'),temp:chip('temp'),ink2:{ink:hex(v('ink')),fill:hex(v('card2'))}},air:hex(Deck.mix(hex(v('an')),card,.75))}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'label lines --muted on the panel':contrast(c.muted,c.panel),'pressures --an on the panel':contrast(c.an,c.panel),
      'the temperature chips --temp on --card2':contrast(c.temp,c.card2),'--e chip':contrast(c.chips.e.ink,c.chips.e.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),
      '--ink chip on --card2':contrast(c.chips.ink2.ink,c.chips.ink2.fill),'the gauge\'s labels --ink on its --card2 face':contrast(c.ink,c.card2),'the sensor\'s digits --an on its window (--an chip)':contrast(c.chips.an.ink,c.chips.an.fill),
      'the bar\'s labels --an on the panel':contrast(c.an,c.panel),'"CHIPS" #3d2a00 on the gold film':contrast('#3d2a00','#e9b949')};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' outlines']={'outlines --ink on the panel':contrast(c.ink,c.panel),'disc outlines --ink on the cylinder\'s --card':contrast(c.ink,c.card),'the piston plate\'s edge --ink on --card2':contrast(c.ink,c.card2),
      'wall-hit marks --an on the panel':contrast(c.an,c.panel),'marks on the piston\'s face --an against the plate --card2':contrast(c.an,c.card2),'the rings --an on the panel':contrast(c.an,c.panel),
      'the gold film\'s 4 px --ink outline on the panel':contrast(c.ink,c.panel),'mercury\'s 4 px --ink outline on the panel':contrast(c.ink,c.panel),
      'the bar\'s air segment edge --an on its tint':contrast(c.an,c.air),'the needle --an on the --card2 face':contrast(c.an,c.card2)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks, rings, the needle and the bar 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']={'the gold film\'s --ink outline against the gold':contrast(c.ink,'#e9b949'),'mercury\'s --ink outline against --metal':contrast(c.ink,c.metal),'N2 on the panel':contrast('#3050f8',c.panel),'--ink on N2':contrast(c.ink,'#3050f8'),'the gold on the panel':contrast('#e9b949',c.panel),'--metal on the panel':contrast(c.metal,c.panel),
      'the bar\'s gauge segment --an on the panel':contrast(c.an,c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL73);await cp.evaluate(()=>{window.__T73REC=1});
  const runs=[],changes=[],opens=[],extra={};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t73log||[];h.__t73log=[];return L},id);
  const look=async(id)=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel73(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),cyl:(m.meta().cur||{}).box}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels,cyl:v.cyl}};
  const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=a.P[n];if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(600);
    const restLog=(await take(x.host)).filter(e=>e.s===rest);const restP=restLog.length?restLog[restLog.length-1]:null;
    let prevTail=null;
    for(let n=0;n<live.length;n++){const st=live[n],secs=SECS,moveEnd=st==='half'?3:0;
      const t0=await cp.evaluate(([id,st])=>{Deck.sims[id].set(st);return performance.now()/1000},[x.host,st]);
      const log=[],moments=[];
      for(let t=0;t<secs;t+=5){await cp.clock.runFor(5000);log.push(...await take(x.host));moments.push(Object.assign({at:t+5},await look(x.host)))}
      const lv=log.filter(e=>e.s===st&&e.live&&Array.isArray(e.P));
      let gap=Infinity,outside=-Infinity,steps=[],win={},labDisc=0;const labels=[].concat(...moments.map(m=>m.labels));
      lv.forEach((e,j)=>{const P=e.P,b=e.box;
        for(let a=0;a<P.length;a++){for(let c=a+1;c<P.length;c++)gap=Math.min(gap,Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1])-P[a][2]-P[c][2]);
          if(b)outside=Math.max(outside,b[0]-(P[a][0]-P[a][2]),P[a][0]+P[a][2]-(b[0]+b[2]),b[1]-(P[a][1]-P[a][2]),P[a][1]+P[a][2]-(b[1]+b[3]));
          const w=Math.floor(e.c-t0);const s=win[w]||(win[w]={v2:0,n:0});s.v2+=P[a][4]*P[a][4]+P[a][5]*P[a][5];s.n++}
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const target=metas['piston:'+st].screenRmsMax;
      const rms=Object.entries(win).map(([w,s])=>({w:+w,v:Math.sqrt(s.v2/s.n)}));const after=rms.filter(r=>r.w>=Math.ceil(moveEnd+.8)&&r.w<secs);
      const rmsMax=Math.max(0,...rms.map(r=>r.v)),dev=Math.max(0,...after.map(r=>Math.abs(r.v-target)/target));
      const inCyl=labels.filter(l=>moments.some(m=>m.cyl&&meets(l,m.cyl,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,rmsMax:Math.round(rmsMax*10)/10,rmsDev:Math.round(dev*1000)/10,target,
        labelInCylinder:inCyl.length,labelOnDisc:labDisc,overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, farthest outside the cylinder or past the piston ${R.outside} px, rms on screen ${R.rmsMax} px/s at most in a 1 s window (${CAP} or less), within ${R.rmsDev}% of the 300 K target ${target} px/s in every 1 s window from ${Math.ceil(moveEnd+.8)} s (5% or less); labels in the cylinder ${R.labelInCylinder}, labels on a disc ${R.labelOnDisc}; every 5 s the layout audit's overlaps ${moments.map(m=>m.hits.length).join(',')}, closest to the panel's border ${R.panel} px`,
        lv.length>=secs*60-5&&R.gap>=-1e-6&&R.outside<=1e-6&&R.rmsMax<=CAP&&dev<=.05&&!R.labelInCylinder&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&R.font>=36&&!R.out,moments.filter(m=>m.hits.length));
      if(n===0){const ref=restP||lv[0];const at=ms=>lv.find(e=>e.c-t0>=ms/1000-1e-9);
        const a150=at(150),a1100=at(1100),a3000=at(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=ref&&a150?disp(ref,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        opens.push({sim,from:rest,to:st,d150,m1100:m1,m3000:m3});
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3);
      /* the piston on half: its face eases to 6 nm over 3.0 s and stops; the volume chip changes when it stops */
      if(st==='half'){const face=t=>{const e=lv.find(e=>e.c-t0>=t-1e-9);return e?e.face:null};const f0=face(0),f15=face(1.5),f3=face(3.05),f10=face(10);
        extra.face={start:f0,mid:f15,stop:f3,later:f10};
        ok(`piston half: the face eases in over 3.0 s (${f0&&f0.toFixed(1)} px at the press, ${f15&&f15.toFixed(1)} at 1.5 s, ${f3&&f3.toFixed(1)} at 3.05 s, ${f10&&f10.toFixed(1)} at 10 s; 6 nm = 396 px from the left wall)`,
          f0>f15&&f15>f3&&Math.abs(f3-f10)<1e-6&&Math.abs(f3-(lv[0].box[0]+6*66))<.01,extra.face)}}}
  /* Back to a rest twin restores its picture exactly: the rest picture, the live stage 3 s, the rest twin again */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  /* the hits per second on the piston's face and per nm of each wall over 20 s (reported; never drawn) */
  const HR=await cp.evaluate(id=>{window.__T73RATES=1;const m=Deck.sims[id];const o={};for(const s of ['full','half']){Deck.sims[id].set(s,true);o[s]=window.__S73.hitRates(s)}return o},first('piston','full').host);
  extra.hits=HR;
  ok(`piston: hits per second on the piston's face over 20 s: full ${HR.full.face}, half ${HR.half.face} (ratio ${(HR.half.face/HR.full.face).toFixed(2)}, above 2 because hard discs crowd); per nm of the top wall ${HR.full.perNm.T} and ${HR.half.perNm.T} (ratio ${(HR.half.perNm.T/HR.full.perNm.T).toFixed(2)}); none drawn`,
    HR.half.face>HR.full.face&&!metas['piston:full'].cur.texts.some(t=>/hit|kPa|atm/.test(t)),HR);
  await ctx.close();
  /* ===== motion on, real time: every change to a stage that is not live, sampled every frame ===== */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL73);const glides=[];
  const sample=(x,prev,st,ms)=>mo.page.evaluate(([i,id,prev,st,ms])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{const c0=JSON.parse(JSON.stringify(m.meta().cur||{}));const t0=performance.now(),S=[];m.set(st);
        const f=()=>{const t=performance.now()-t0,c=m.meta().cur||{};S.push([t,JSON.parse(JSON.stringify(c))]);if(t<ms)requestAnimationFrame(f);else res({c0,S})};requestAnimationFrame(f)}))}),[x.i,x.host,prev,st,ms]);
  const facts={};
  for(const sim of Object.keys(F.ORDER)){const order=F.ORDER[sim];
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1];if(F.LIVE[sim].includes(st)||F.LIVE[sim].includes(prev)&&sim==='piston')continue;if(sim==='piston')continue;
      const x=first(sim,st),dur=MOVES[sim+':'+st]||700;
      const {c0,S}=await sample(x,prev,st,dur+700);
      const g={sim,from:prev,to:st,dur,moments:[]};
      /* the start at rest and the end at rest */
      const at=ms=>S.find(s=>s[0]>=ms)||S[S.length-1];
      /* the part's displacement 150 ms after the press, between the paints either side of it */
      const j150=S.findIndex(s=>s[0]>=150),b150=S[j150],a150=j150>0?S[j150-1]:[0,c0],da=moved(sim,c0,a150[1]),db=moved(sim,c0,b150[1]);
      const d150=da+(db-da)*(150-a150[0])/Math.max(1e-6,b150[0]-a150[0]);
      const last=S[S.length-1][1],endMove=S.filter(s=>s[0]>=dur+120).reduce((mx,s,j,A)=>j?Math.max(mx,moved(sim,A[j-1][1],s[1])):0,0);
      const total=moved(sim,c0,last);let stopAt=0;for(let j=1;j<S.length;j++)if(moved(sim,S[j-1][1],S[j][1])>.05)stopAt=S[j][0];
      const mid=at(dur/2),midPrev=S[Math.max(0,S.indexOf(mid)-1)],midMove=moved(sim,midPrev[1],mid[1]);
      Object.assign(g,{d150:Math.round(d150*100)/100,travel:Math.round(total*10)/10,stopAt:Math.round(stopAt),endMove:Math.round(endMove*100)/100,midMove:Math.round(midMove*100)/100});
      /* the layout audit's overlap check at five moments of a second play */
      await mo.page.evaluate(([i,id,prev,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()}))}),[x.i,x.host,prev,st]);
      for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*dur);
        const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel73(id),font:m.minFont,out:m.outText}},x.host);
        g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}
      glides.push(g);
      const good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
      const isMove=!!MOVES[sim+':'+st]&&total>.5;
      ok(`${sim} ${prev} → ${st} with motion on (${dur} ms${isMove?', travel '+g.travel+' px, last moving at '+g.stopAt+' ms':''}): ${g.d150} px from the drawn state at 150 ms (3 or less)${isMove?', moving at the middle ('+g.midMove+' px a frame)'+(dur>=1500?' and at 1,100 ms':''):''}, at rest after (${g.endMove} px a frame); at ${g.moments.map(m=>m.at).join(', ')} ms overlaps ${g.moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px`,
        g.d150<=3&&g.endMove<=.05&&(!isMove||g.midMove>.05&&(dur<1500||moved(sim,S[Math.max(0,S.indexOf(at(1100))-1)][1],at(1100)[1])>.05))&&g.moments.every(good),g.moments.filter(m=>!good(m)));
      /* the animation's own laws, at every sampled moment */
      const C=S.map(s=>s[1]).concat([c0]);
      if(sim==='lab'&&['v18','v16','v14','v12','v10','v14t'].includes(st)){const v=F.VOLS.indexOf(parseInt(st.slice(1))),want=F.roundDp(F.READ[v],1)+NB+'kPa';
        const during=S.filter(s=>s[0]<1900-60),after=S.filter(s=>s[0]>1900+60),stop=S.filter(s=>s[0]>1500+60);
        const f={dashesDuring:during.every(s=>s[1].dashes&&s[1].window==='---.-'+NB+'kPa'||s[1].dashes),readAfter:after.every(s=>!s[1].dashes&&s[1].window===want),
          plungerStopped:stop.every(s=>Math.abs(s[1].plungerX-last.plungerX)<.01),window:last.window};facts['lab '+st]=f;
        ok(`lab ${prev} → ${st}: the window shows dashes during the move and 0.4 s after (${during.length} paints), then exactly ${want} (${after.length} paints); the plunger still from 1.5 s`,f.dashesDuring&&f.readAfter&&f.plungerStopped,f)}
      if(sim==='plot'){const noLine=['pv','pv/curve','inv'].includes(st)?C.every(c=>!c.line):true;const ringMin=Math.min(...C.filter(c=>c.ringMin!=null).map(c=>c.ringMin));
        facts['plot '+st]={noLine,ringMinDuring:ringMin,ringMinRest:last.ringMin};
        ok(`plot ${prev} → ${st}: ${['pv','pv/curve','inv'].includes(st)?'no fit line at any moment; ':''}the least ring distance at rest ${last.ringMin} px (64 or more); the marker ${last.marker?'an arrowhead (not a ring)':'none'}`,noLine&&last.ringMin>=64)}
      if(sim==='trip'){const mx=Math.max(...C.map(c=>c.bagV||0));facts['trip '+st]={maxDrawn:mx};ok(`trip ${prev} → ${st}: the bag drawn at ${mx} L at most (1.65 or less)`,mx<=F.BAG.max+1e-9)}
      if(sim==='bag'){const solid=Math.max(...C.filter(c=>c.solid).map(c=>c.V)),inner=['free','taut'].includes(st)?S.every(s=>!s[1].arrowsIn&&s[1].inside==null):true;
        facts['bag '+st]={solidMax:solid,noInside:inner};ok(`bag ${prev} → ${st}: no solid bag above 1.65 L (${solid} L at most)${['free','taut'].includes(st)?'; no inside chip or arrow at any moment':''}`,solid<=F.BAG.max+1e-9&&inner)}
      if(sim==='jtube'){const dev=Math.max(...C.map(c=>Math.abs(c.boyle-12)/12));facts['jtube '+st]={maxDev:dev,end:[last.air,last.riseUnits]};
        ok(`jtube ${prev} → ${st}: P × L within ${(dev*100).toFixed(3)}% of 12 at every sampled moment (1% or less); the end ${last.air} units of air, the open arm ${last.riseUnits} units higher`,dev<=.01&&last.air===6&&F.agrees(last.riseUnits,'29.9'))}
      if(sim==='pump'){const dev=Math.max(...C.map(c=>Math.abs(c.needlePsi-(14.7*.6/c.V-14.7))/44.1)),bar=st!=='bars'?C.every(c=>!c.bar):last.bar;
        facts['pump '+st]={maxDev:dev,bar};ok(`pump ${prev} → ${st}: the needle within ${(dev*100).toFixed(3)}% of 14.7 × 0.60 ÷ V − 14.7 (of the 44.1 psi end) at every sampled moment (1% or less); ${st!=='bars'?'no bar':'the bar'}`,dev<=.01&&bar)}
      if(sim==='seal'){const k=C.filter(c=>c.inner!=null).map(c=>c.innerTimesAir),dev=k.length?Math.max(...k.map(v=>Math.abs(v/(80*666)-1))):0;facts['seal '+st]={paints:k.length,dev};
        ok(`seal ${prev} → ${st}: the inner arrow's length × the air's length constant within ${(dev*100).toFixed(3)}% over ${k.length} paints (80 px at the full 666 px of air)`,dev<=.005)}}}
  await mo.page.context().close();errors.push(...mo.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (37 stages: seal 3, trip 3, piston 5, lab 9, plot 5, jtube 2, boyle 3, pump 3, bag 4; ${list.length} slides)`,stages.length===37&&F.STAGES.length===37,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const [sim,st]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (screen rms '+m.screenRmsMax+' px/s)'});
  const plotA={};Object.entries(metas).filter(([k])=>k.startsWith('plot:')).forEach(([k,m])=>plotA[k]={ringMin:m.cur.ringMin,axis:m.cur.axis});
  L.save('scratch-check-73.json',{res,floors,runs,opens,changes,glides,facts,contrast:CT,extra,slowdowns:slows,captions:capTable,arithmetic:AR,reducedMotion:RMS,plot:plotA,
    tautHeight:metas['trip:hou'].tautHeight});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, rms max ${r.rmsMax}, within ${r.rmsDev}%, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.dur} ms, ${g.d150} px at 150 ms, travel ${g.travel} px, still from ${g.stopAt} ms`));
  console.log('  hits '+JSON.stringify(extra.hits));console.log('  plot '+JSON.stringify(plotA));console.log('  taut height '+metas['trip:hou'].tautHeight+' m');
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.3: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
