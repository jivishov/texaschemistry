// Lesson 7.4 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 7 4 --scratch) and checks the seven animations, 35
// stages (bottle 3, norther 3, heat 9, bath 8, plot 6, soft 2, tire 4).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the
// 12 px panel margin, the layout fitting its room, no label in the gas space, the caption line with its badge); the meta() facts of
// plan section 4 (facts.js STAGES); the lesson sheet's printed values recomputed (facts.js ARITH); the bath readings and the tire's
// night against the reading's own U2.bathSim.DATA and U2.tireSim.tireAt, run in the reading's page; the canvas sentences (14 words or
// fewer); the contrast of the canvas colors in both themes; each live stage's reduced-motion snapshot (one fixed picture).
// With motion on, under the test's clock (60 frames a second): every live heat stage entered from its rest twin and run 60 s: least gap
// 0 or more, no disc outside the gas space (the piston's face included), the rms on screen 320 px/s or less in every 1 s window, the
// measured temperature within 5% of the target in every 1 s window after each ease, no label box meeting the gas space or a disc,
// the layout audit's overlap check every 5 s; the opening (3 px or less at 150 ms, moving at 1100 ms and at 3 s); each change between
// live stages (the largest step of a frame 2 times the steady one or less); the piston at 6, 9 and 12 nm (free) and 9 nm (rigid); the
// marks clear of every disc, outside the wall, on the plate's face, 12 px inside the panel; the push arrow outside the gas space; the
// hits, impulses and push per nm of wall over 20 s (reported, nothing asserted about them); Back to a rest twin restores its picture.
// Every scripted move of the deck (facts.js MOVES): at 150 ms within 3 px of the previous stage's drawn state; its time; eased ends;
// the layout audit's overlap check at five moments; the bath's dashes during the move; at rest after it.
// Copied in part from parts/lessons/7-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-4/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
const path=require('path');
/* the live chains: [animation, rest twin, live stages in order] */
const CHAINS=[['heat','f200/still',['f200','f300','f400']],['heat','r300/still',['r300','r400']],['heat','sum/still',['sum']]];
const SECS=60,CAP=320,EASE=3;
const WARMS={f300:1,f400:1,r400:1};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL74);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel74(id),labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    if(r.sim==='heat'){const inb=v.labels.filter(l=>meets(l,c.box,0));ok(`${key}: no label meets the gas space (${v.labels.length} labels)`,c.box&&!inb.length,inb)}
    /* the caption line in the band (or under the picture): the animation's caption with its badge */
    const want=m.caption?[m.caption+(m.badge?' '+m.badge:'')]:[];
    ok(`${key}: the caption line ${want.length?'"'+want[0]+'"':'(none: the picture names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,sim:r.sim,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* the reading's own models, run in the reading's page: U2.bathSim.DATA and U2.tireSim.tireAt */
  const rp=await browser.newPage();await rp.goto('file://'+path.resolve(__dirname,'../../../../../unit7/reading-7-4.html'));await rp.waitForFunction(()=>window.U2&&U2.bathSim&&U2.bathSim.DATA&&U2.tireSim&&U2.tireSim.tireAt);
  const RD=await rp.evaluate(fills=>({DATA:U2.bathSim.DATA,night:fills.map(p=>U2.tireSim.NIGHT.map((s,i)=>U2.tireSim.tireAt(p,i))),WARN:U2.tireSim.WARN}),[35,29,+F.roundDp(F.THRESH,1)]);await rp.close();
  const bm=metas,bathV=['v0','v22','v50','v80'].map(s=>bm['bath:'+s].reading),bathP=['p0','p22','p50','p80'].map(s=>bm['bath:'+s].reading);
  ok(`bath: the model's readings ${bathV.join(', ')} mL and ${bathP.join(', ')} kPa equal facts.js's DATA and the reading's own U2.bathSim.DATA (${RD.DATA.V.map(d=>d.v).join(', ')}; ${RD.DATA.P.map(d=>d.v).join(', ')})`,
    eq(bathV,RD.DATA.V.map(d=>d.v))&&eq(bathP,RD.DATA.P.map(d=>d.v))&&eq(bathV,F.DATA.V.map(d=>d.v))&&eq(bathP,F.DATA.P.map(d=>d.v)));
  const tm=[bm['tire:night35'].traces[0].rings,bm['tire:low29'].traces[1].rings,bm['tire:thr30'].traces[1].rings];
  ok(`tire: the model's traces equal the reading's own tireAt for fills 35, 29 and ${F.roundDp(F.THRESH,1)} psi to 1e-9 (${RD.night.map(t=>t.map(v=>v.toFixed(2)).join(' ')).join(' | ')}), WARN ${RD.WARN}`,
    RD.night.every((t,j)=>t.every((v,i)=>Math.abs(v-tm[j][i])<1e-9))&&RD.WARN===F.WARN);
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis or "STP" (${allTexts.length} texts)`,!badT.length&&allTexts.length>200,badT);
  /* the canvas sentences and labels: 14 words or fewer each (B6's table, by unique text) */
  const words=t=>t.replace(/[·=]/g,' ').split(/\s+/).filter(w=>/[A-Za-z0-9]/.test(w)).length;
  const uniq=[...new Map(allTexts.map(x=>[x.t,x])).values()].map(x=>({sim:x.sim,t:x.t,words:words(x.t)}));
  ok(`every canvas text 14 words or fewer (${uniq.length} distinct texts, the longest ${Math.max(...uniq.map(u=>u.words))} words)`,uniq.every(u=>u.words<=14),uniq.filter(u=>u.words>14));
  /* each live stage's reduced-motion snapshot: one fixed picture at 600 ms and 1500 ms */
  const RMS=[];
  for(const [sim,,live] of CHAINS)for(const st of live){const x=first(sim,st);await page.evaluate(i=>Deck.go(i,0),x.i);const pics=[];
    for(const ms of [600,900])(await L.wait(page,ms),pics.push(await page.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host)));
    RMS.push(sim+' '+st);ok(`${sim} ${st} with reduced motion: its fixed snapshot (the same picture at 600 ms and 1500 ms)`,pics[0]===pics[1])}
  /* contrast, both themes */
  const CT={};
  for(const th of ['light','dark']){const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=n=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,.93))}),metal=hex(v('metal'));
      const pale=hex(Deck.mix(card,'#7fb6e6',.45)),gray=hex(Deck.mix(card,metal,.45));
      return {panel,card,slide,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),water:hex(v('water')),metal,line:hex(v('line')),pale,gray,
        chips:{e:chip('e'),temp:chip('temp'),an:chip('an'),ink:chip('ink')}}},th);
    const D74=require('./facts');
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'labels --muted on the panel':contrast(c.muted,c.panel),'labels --an on the panel':contrast(c.an,c.panel),
      'labels --temp on the panel':contrast(c.temp,c.panel),'--temp chip':contrast(c.chips.temp.ink,c.chips.temp.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),'--e chip':contrast(c.chips.e.ink,c.chips.e.fill),
      '--ink chip':contrast(c.chips.ink.ink,c.chips.ink.fill),'"steel bulb" --ink on --water':contrast(c.ink,c.water),'the sensor\'s --an digits on --card2':contrast(c.an,c.card2),
      '"the norther" --ink on the gray sky':contrast(c.ink,c.gray),'the caption --muted on the slide':contrast(c.muted,c.slide)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' outlines']={'outlines --ink on the panel':contrast(c.ink,c.panel),'outlines --ink on --card':contrast(c.ink,c.card),'outlines --ink on --water':contrast(c.ink,c.water),
      'outlines --ink on --card2':contrast(c.ink,c.card2),'rings --an on --card2':contrast(c.an,c.card2),'rings --an on the panel':contrast(c.an,c.panel),'rings --ink on --card2':contrast(c.ink,c.card2),
      'the zero ring --temp on --card2':contrast(c.temp,c.card2),'wall-hit marks --an on the panel':contrast(c.an,c.panel),'face marks --an on the plate --card2':contrast(c.an,c.card2),
      'the dashed lines --muted on the panel':contrast(c.muted,c.panel),'the lit lamp on its dark panel':contrast('#c47a12','#1d2227'),'the lamp\'s panel edge --ink on the panel':contrast(c.ink,c.panel),
      'wind lines --ink on the gray sky':contrast(c.ink,c.gray)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks, rings, lines and the lit lamp 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']={'N2 on --card':contrast('#3050f8',c.card),'--ink on N2':contrast(c.ink,'#3050f8'),'the unlit lamp on its panel':contrast('#8a939b','#1d2227'),'the lamp\'s panel on the panel':contrast('#1d2227',c.panel),
      '--metal on --water':contrast(c.metal,c.water),'the cloud band on the gray sky':contrast('#46525e',c.gray),'the tire on the panel':contrast('#2b2f33',c.panel),'--water on --card':contrast(c.water,c.card),'the pale sky on the panel':contrast(c.pale,c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  /* the clock stands still between runs (pauseAt): the probes' own work between two runs takes no time on it, so every paint is 1/60 s after the last */
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL74);await cp.evaluate(()=>{window.__T71REC=1});
  const runs=[],changes=[],opens=[],push={},temps={},marks={};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t71log||[];h.__t71log=[];return L},id);
  const look=async(id)=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel74(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),cur:(m.meta().cur||{})}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels,cur:v.cur}};
  const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=a.P[n];if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
  const K74=F.SLOW.s,vpx=T=>F.vrms(F.MN2,T)*1e9/K74*66;
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(600);
    const restLog=(await take(x.host)).filter(e=>e.s===rest);const restP=restLog.length?restLog[restLog.length-1]:null;
    let prevTail=null;
    for(let n=0;n<live.length;n++){const st=live[n],secs=SECS;
      const t0=await cp.evaluate(([id,st])=>{Deck.sims[id].set(st);return performance.now()/1000},[x.host,st]);
      const log=[],moments=[];
      for(let t=0;t<secs;t+=5){await cp.clock.runFor(5000);log.push(...await take(x.host));moments.push(Object.assign({at:t+5},await look(x.host)))}
      const lv=log.filter(e=>e.s===st&&e.live&&Array.isArray(e.P));
      let gap=Infinity,outside=-Infinity,steps=[],win={},labDisc=0;const labels=[].concat(...moments.map(m=>m.labels));
      lv.forEach((e,j)=>{const P=e.P,b=e.box;
        for(let a=0;a<P.length;a++){for(let c=a+1;c<P.length;c++)gap=Math.min(gap,Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1])-P[a][2]-P[c][2]);
          outside=Math.max(outside,b[0]-(P[a][0]-P[a][2]),P[a][0]+P[a][2]-(b[0]+b[2]),b[1]-(P[a][1]-P[a][2]),P[a][1]+P[a][2]-(b[1]+b[3]));
          const w=Math.floor(e.c-t0);const s=win[w]||(win[w]={v2:0,n:0,T:0,nt:0});s.v2+=P[a][4]*P[a][4]+P[a][5]*P[a][5];s.n++}
        const s=win[Math.floor(e.c-t0)];s.T+=e.T;s.nt++;
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const W=Object.entries(win).map(([w,s])=>({w:+w,rms:Math.sqrt(s.v2/s.n),T:s.T/s.nt}));
      const rmsMax=Math.max(0,...W.map(w=>w.rms));
      /* the measured temperature per 1 s window after the ease (the ramp's first second skipped on an opening): T × (rms ÷ rms(T))² */
      const from=WARMS[st]?EASE:1,TW=W.filter(w=>w.w>=from&&w.w<secs).map(w=>({w:w.w,T:w.T,meas:w.T*Math.pow(w.rms/vpx(w.T),2)}));
      const dev=Math.max(...TW.map(w=>Math.abs(w.meas/w.T-1)));temps[st]={windows:TW.length,worst:Math.round(dev*1e4)/100,first:TW.slice(0,4).map(w=>Math.round(w.meas*10)/10),mean:Math.round(TW.reduce((a,w)=>a+w.meas,0)/TW.length*100)/100};
      const inBox=labels.filter(l=>lv.some(e=>meets(l,e.box,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,rmsMax:Math.round(rmsMax*10)/10,labelInBox:inBox.length,labelOnDisc:labDisc,
        overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, farthest outside the gas space ${R.outside} px, rms on screen ${R.rmsMax} px/s at most in a 1 s window; labels in the gas space ${R.labelInBox}, labels on a disc ${R.labelOnDisc}; every 5 s the layout audit's overlaps ${moments.map(m=>m.hits.length).join(',')}, closest to the panel's border ${R.panel} px, smallest label ${R.font} px, text cut ${R.out}`,
        lv.length>=secs*60-5&&R.gap>=-1e-6&&R.outside<=1e-6&&R.rmsMax<=CAP&&!R.labelInBox&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&R.font>=36&&!R.out,moments.filter(m=>m.hits.length));
      ok(`${sim} ${st}: the measured temperature within 5% of the target in every 1 s window from ${from} s (${TW.length} windows; the worst ${temps[st].worst}%; the mean ${temps[st].mean} K against ${TW[0]&&TW[0].T} K)`,dev<=.05,temps[st]);
      /* the piston's place, the marks, the arrow, over the run */
      const end=lv[lv.length-1],xs=[...new Set(lv.filter(e=>e.c-t0>=EASE+.05).map(e=>Math.round(e.xR*1e6)/1e6))];
      ok(`${sim} ${st}: the piston at ${xs.join(', ')} nm after the ease (${F.HX[st]} nm${st[0]==='r'?', pinned':''}); the volume chip "${end.chipV}"`,xs.length===1&&Math.abs(xs[0]-F.HX[st])<1e-6&&end.chipV==='volume: '+Math.round(F.HX[st]/12*100)+'% of full');
      const mn=f=>{const v=lv.map(e=>e[f]).filter(v=>v!=null);return v.length?Math.round(Math.min(...v)*10)/10:null};
      const seenM=[];for(let t=.5;t<=20+1e-9;t+=.5){const e=lv.find(e=>e.c-t0>=t-1e-9);if(e)seenM.push(e.marksVisible)}
      marks[st]={disc:mn('markGap'),wall:mn('markWall'),panel:mn('markPanel'),face:mn('markFace'),paints:lv.filter(e=>e.marks>0).length,facePaints:lv.filter(e=>e.faceMarks>0).length,
        seen:{mean:Math.round(seenM.reduce((a,v)=>a+v,0)/seenM.length*10)/10,min:Math.min(...seenM),max:Math.max(...seenM)}};
      const MK=marks[st];
      ok(`${sim} ${st}: the wall-hit marks over every paint: ${MK.disc} px or more from every disc's edge, ${MK.wall} px outside the walls, the face's marks ${MK.face} px inside the plate (${MK.facePaints} paints with a face mark), ${MK.panel} px inside the panel; seen every 0.5 s over 20 s: mean ${MK.seen.mean}, ${MK.seen.min} to ${MK.seen.max}`,
        MK.paints>0&&MK.facePaints>0&&MK.disc>=3&&MK.wall>=3&&MK.face>=0&&MK.panel>=12,MK);
      if(st[0]!=='r'){const bad=lv.filter(e=>!e.arrow||e.arrow[0]<e.box[0]+e.box[2]+28);ok(`${sim} ${st}: the push arrow outside the gas space and the plate on every paint (${lv.length-bad.length} of ${lv.length})`,!bad.length)}
      else ok(`${sim} ${st}: no push arrow on the rigid stage`,lv.every(e=>!e.arrow));
      /* the hits and the push over 20 s, from 5 s to 25 s (reported) */
      const at=s=>lv.find(e=>e.c-t0>=s-1e-9),a5=at(5),a25=at(25);
      if(a5&&a25&&a5.acc&&a25.acc){const dt=a25.acc.t-a5.acc.t,dl=a25.acc.lenTB-a5.acc.lenTB,dn={},di={};['L','R','T','B'].forEach(k=>{dn[k]=a25.acc.n[k]-a5.acc.n[k];di[k]=a25.acc.imp[k]-a5.acc.imp[k]});
        const H=6.2,r3=v=>Math.round(v*1000)/1000;
        push[st]={secs:r3(dt),xR:r3(dl/dt),hitsPerSecFace:r3(dn.R/dt),hitsPerNmSec:{left:r3(dn.L/(H*dt)),face:r3(dn.R/(H*dt)),top:r3(dn.T/dl),bottom:r3(dn.B/dl)},
          impulsePerHit:{left:r3(di.L/dn.L),face:r3(di.R/dn.R),top:r3(di.T/dn.T),bottom:r3(di.B/dn.B)},
          pushPerNm:{left:r3(di.L/(H*dt)),face:r3(di.R/(H*dt)),top:r3(di.T/dl),bottom:r3(di.B/dl),all:r3((di.L+di.R+di.T+di.B)/(2*H*dt+2*dl))},hits:dn}}
      /* the opening (from the rest twin) or the change (from the stage before) */
      if(n===0){const ref=restP||lv[0];const atm=ms=>lv.find(e=>e.c-t0>=ms/1000-1e-9);
        const a150=atm(150),a1100=atm(1100),a3000=atm(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=ref&&a150?disp(ref,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        opens.push({sim,from:rest,to:st,d150,m1100:m1,m3000:m3});
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3)}}
  const pr=(a,b,k)=>push[a]&&push[b]?Math.round(push[b].pushPerNm[k]/push[a].pushPerNm[k]*1000)/1000:null;
  const ratios={'f400/f200 (all walls)':pr('f200','f400','all'),'f400/f200 (face)':pr('f200','f400','face'),'f300/f200 (all walls)':pr('f200','f300','all'),'r400/r300 (all walls)':pr('r300','r400','all'),'r400/r300 (face)':pr('r300','r400','face')};
  /* Back to a rest twin restores its picture exactly: the rest picture, the live stage 3 s, the rest twin again */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  /* ===== the deck's scripted moves, under the test's clock ===== */
  const glides=[];
  const metric=(sim,c)=>sim==='bottle'?(c.balloon||{}).box:sim==='norther'?[c.bandX]:sim==='bath'?(c.d==null?null:[c.d]):sim==='soft'?[c.w,c.h]:sim==='tire'?c.head:null;
  const dm=(a,b)=>a&&b?Math.max(...a.map((v,i)=>Math.abs(v-b[i]))):0;
  for(const [sim,from,to,dur] of F.MOVES){const x=first(sim,to);
    await cp.evaluate(([i,id,from])=>{Deck.go(i,0);Deck.sims[id].set(from,true)},[x.i,x.host,from]);await cp.clock.runFor(400);
    const c0=(await look(x.host)).cur;
    /* a sampler in the page: every paint's moving part and its time */
    await cp.evaluate(([id,sim])=>{const h=document.getElementById(id),m=Deck.sims[id];window.__smp=[];let pb=h.__boxes;const t0=performance.now();
      const f=()=>{if(h.__boxes!==pb){pb=h.__boxes;const c=m.meta().cur||{};window.__smp.push([performance.now()-t0,c,c.shown||null])}if(performance.now()-t0<5000)requestAnimationFrame(f)};requestAnimationFrame(f)},[x.host,sim]);
    await cp.evaluate(([id,to])=>Deck.sims[id].set(to),[x.host,to]);
    await cp.clock.runFor(150);const c150=(await look(x.host)).cur;
    const moments=[];let tnow=150;
    for(const q of [.2,.4,.6,.75,.9]){const t=Math.max(tnow,Math.round(q*Math.max(dur,700)));await cp.clock.runFor(t-tnow);tnow=t;const v=await look(x.host);moments.push({at:t,hits:v.hits,panel:v.panel,font:v.font,out:v.out,shown:v.cur.shown})}
    await cp.clock.runFor(Math.max(dur,700)+600-tnow);
    const S=await cp.evaluate(()=>window.__smp.map(([t,c,s])=>[t,c,s]));const cEnd=(await look(x.host)).cur;
    await cp.clock.runFor(800);const still=await cp.evaluate(()=>window.__smp.length);
    /* the tire: each trace drawn before keeps its head; a trace the press adds starts at its own 4 PM ring */
    const m0=metric(sim,c0),m150=metric(sim,c150),d150=sim==='tire'?Math.max(dm(c0.heads.A,c150.heads.A),c0.heads.B?dm(c0.heads.B,c150.heads.B):c150.heads.B?dm(c150.heads.B0,c150.heads.B):0):dm(m0,m150);
    const lastPaint=S.length?Math.round(S[S.length-1][0]):0;
    const ms=S.map(([t,c])=>[t,metric(sim,c)]).filter(s=>s[1]);let lastMove=0;for(let j=1;j<ms.length;j++)if(dm(ms[j-1][1],ms[j][1])>1e-6)lastMove=ms[j][0];
    let ease=null;if(dur>=1500&&ms.length>2){const T=dur,tot=dm(ms[0][1],ms[ms.length-1][1])||dm(m0,ms[ms.length-1][1]),mean=tot/T,sp=(a,b)=>{const A=ms.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?dm(A[0][1],A[A.length-1][1])/(A[A.length-1][0]-A[0][0]):0};
      ease={mean:Math.round(mean*1e4)/10,start:Math.round(sp(0,.08*T)*1e4)/10,end:Math.round(sp(.92*T,T)*1e4)/10}}
    const g={sim,from,to,dur,d150,lastPaint,lastMove:Math.round(lastMove),ease,moments,repaintAfter:still-S.length,shownEnd:cEnd.shown,shownMid:moments.map(m=>m.shown)};
    glides.push(g);
    const good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
    ok(`${sim} ${from} → ${to}: at 150 ms ${d150.toFixed(2)} px from ${from}'s drawn state (3 or less)`,d150<=3,{m0,m150});
    ok(`${sim} ${from} → ${to} (${dur?dur+' ms':'at once'}): paints until ${lastPaint} ms, ${ms.length?'its moving part until '+Math.round(lastMove)+' ms':'nothing moves'}${ease?', eased ends '+ease.start+' and '+ease.end+' px/s over the first and last 8% against a mean of '+ease.mean+' px/s':''}; at rest after it (${g.repaintAfter} paints in the next 0.8 s); at ${moments.map(m=>m.at).join(', ')} ms overlaps ${moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...moments.map(m=>m.panel))} px`,
      moments.every(good)&&g.repaintAfter===0&&(dur<1500||Math.abs(lastPaint-dur)<=60&&(!ms.length||!lastMove||lastMove<=dur+20&&lastMove>=dur-120)&&(!lastMove||ease&&ease.start<=ease.mean/3&&ease.end<=ease.mean/3)),g);
    if(sim==='bath'){const dash=to[0]==='v'?'V = ---.-'+NB+'mL':'---.-'+NB+'kPa';
      ok(`bath ${from} → ${to}: dashes "${dash}" at ${moments.map(m=>m.at).join(', ')} ms, then "${cEnd.shown}" at rest`,moments.every(m=>m.shown===dash)&&cEnd.shown!==dash&&!/-/.test(cEnd.shown))}}
  await ctx.close();
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (35 stages: bottle 3, norther 3, heat 9, bath 8, plot 6, soft 2, tire 4; ${list.length} slides)`,stages.length===35&&F.STAGES.length===35,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const [sim,st]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (screen rms '+m.screenRms+' px/s, at 400 K '+m.screenRmsMax+' px/s)'});
  L.save('scratch-check-74.json',{res,floors,runs,opens,changes,glides,temps,marks,push,pushRatios:ratios,contrast:CT,slowdowns:slows,captions:capTable,arithmetic:AR,reading:RD,texts:uniq,reducedMotion:RMS});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, rms max ${r.rmsMax}, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  move ${g.sim} ${g.from} → ${g.to}: ${g.dur} ms; at 150 ms ${g.d150.toFixed(2)} px; paints to ${g.lastPaint} ms, moving to ${g.lastMove} ms${g.ease?' eased '+JSON.stringify(g.ease):''}`));
  Object.entries(temps).forEach(([k,v])=>console.log(`  temperature ${k}: ${JSON.stringify(v)}`));
  Object.entries(push).forEach(([k,v])=>console.log(`  push ${k}: ${JSON.stringify(v)}`));
  console.log('  push ratios '+JSON.stringify(ratios));
  Object.entries(marks).forEach(([k,v])=>console.log(`  marks ${k}: ${JSON.stringify(v)}`));
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.4: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
