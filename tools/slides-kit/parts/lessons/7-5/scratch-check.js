// Lesson 7.5 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 7 5 --scratch) and checks the eight animations, 34
// stages (party 2, launch 2, avo 7, tiles 7, cube 5, flight 5, rxn 3, realWall 3).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the
// 12 px panel margin, the layout fitting its room, no label in a barrel where atoms move, the layout audit's overlap check, the
// caption lines in the band or the side column); the meta() facts of plan section 4 (facts.js STAGES: counts, factors, sizes, areas,
// slowdowns, captions, tiles, cubes, the atmosphere, the reaction, the wall); every printed value of the lesson sheet and the plan
// recomputed (facts.js ARITH); the per-animation rules of A3 (mass chips only on pair/mass, no --temp on avo, no --e text in or on the
// argon barrel, the cube's chips beside it, the flight's chips at 0 and 30 km only and no factor before vol, "Simulation only." on
// every flight and rxn stage, no number on party, launch's only number its "1.5 m"); the contrast of the canvas colors in both themes;
// each live stage's reduced-motion snapshot (one fixed picture).
// With motion on, under the test's clock (60 frames a second): every live stage entered from its rest twin and run 60 s: least gap 0
// or more through the port entries and the swap's growth, no disc outside its box (an entering disc in the port's tube on the
// port's axis), the rms on screen 320 px/s or less in every 1 s window, no label box meeting a barrel or a disc, the layout audit's
// overlap check every 5 s; the opening (3 px or less at 150 ms, moving at 1100 ms and at 3 s); the change pair → pair/mass (the
// largest step of a frame 2 times the steady one or less); the piston at 9 nm at the end of add9 (the glide finished), the two
// pistons equal at every paint of the pair stages, the argon piston's hits about 1/3.16 of helium's over 30 s; Back to a rest twin
// restores its picture exactly.
// With motion on in real time: every other stage change (tweens and the plays: party go, launch up, flight rise and burst, rxn fizz)
// by the layout audit's overlap check at five moments; each play's start at rest (3 px or less at 150 ms, moving at 1100 ms) and its
// length (1.2 to 4 s); rise's steady climb after its eased start.
// Brief 01a: the flight's axis marks the radiosonde's foot (0 km on the ground line, 30 km at the foot in the 30 km picture, 10 and
// 20 km evenly between, the axis to just above 30 km; the foot on its height's tick through the whole rise); no burst label on the
// canvas; realWall's motion arrow RW_R + 8 px or more from every other disc's centre, each attraction line 30 px or more between the
// disc edges, no two discs overlapping.
// Copied in part from parts/lessons/7-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-5/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
/* the live chains: [animation, rest twin, live stages in order] */
const CHAINS=[['avo','n6/still',['add9']],['avo','pair/still',['pair','pair/mass']],['avo','sum/still',['sum']]];
const SECS=60,CAP=320;
/* the plays: [animation, from, to, the moving part's meta path] */
const PLAYS={'party:go':'helium.top','launch:up':'balloon.cy','flight:rise':'foot','flight:burst':'sonde','rxn:fizz':'plungerPx'};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL75);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel75(id),labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>[...e.querySelectorAll('.sen')].map(s=>s.textContent))}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={},texts={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  if(!process.env.ONLY_MOTION)for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape}${c.shapes===0?', no shape drawn':''})`,c.minShape>=60||c.minShape==null&&c.shapes===0);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    if(c.barRects){const inb=v.labels.filter(l=>c.barRects.some(b=>meets(l,b,0)));ok(`${key}: no label meets a barrel where atoms move (${v.labels.length} labels)`,!inb.length,inb)}
    const o=await overlap(page);ok(`${key}: the layout audit's overlap check (${o.hits.length})`,!o.hits.length,o.hits);
    /* brief 01a fix 2: the flight's height axis marks the radiosonde's foot */
    if(r.sim==='flight'&&c.axis){const A=c.axis,tk=A.ticks.map(t=>t[1]),g=A.ground,t30=tk[3],at=z=>g+(t30-g)*z/30000,sp=[tk[0]-tk[1],tk[1]-tk[2],tk[2]-tk[3]];
      const want=r.stage==='ground'?0:30000,ft=r.stage==='burst'?null:c.foot;
      ok(`${key}: the axis marks the radiosonde's foot (0 km on the ground line ${g.toFixed(1)}; ticks ${tk.map(y=>y.toFixed(1)).join(', ')}, evenly ${sp.map(d=>d.toFixed(1)).join('/')} px; the axis from the ground line to ${(t30-A.top).toFixed(1)} px above 30 km; the foot at ${ft==null?'its fall (burst)':ft.toFixed(1)+', its height '+(want/1000)+' km at '+at(want).toFixed(1)})`,
        Math.abs(tk[0]-g)<.01&&Math.max(...sp)-Math.min(...sp)<.01&&sp[0]>0&&A.top<t30&&t30-A.top<=24&&(ft==null||Math.abs(ft-at(want))<=.5&&Math.abs(c.z-want)<1),{A,foot:c.foot,z:c.z})}
    if(r.sim==='flight'){const bl=(c.T||[]).filter(t=>/burst|6 to 8/.test(t.t));ok(`${key}: no burst label on the canvas (brief 01a fix 3; the side card says it)`,!bl.length,bl)}
    /* brief 01a fix 4: realWall's crowd clear of the motion arrow, the attraction lines visible, no discs overlapping */
    if(r.sim==='realWall'&&c.discs){const D=c.discs.filter(d=>d[3]>.5),RR=D[0][2];
      if(c.arrow){const [x0,y0,x1,y1]=c.arrow,seg=(px,py)=>{const dx=x1-x0,dy=y1-y0,t=Math.max(0,Math.min(1,((px-x0)*dx+(py-y0)*dy)/(dx*dx+dy*dy)));return Math.hypot(px-x0-t*dx,py-y0-t*dy)};
        const ds=D.slice(1).map(d=>seg(d[0],d[1])),dm=Math.min(...ds);
        ok(`${key}: the motion arrow ${RR+8} px or more from every other disc's centre (closest ${dm.toFixed(1)} px: its edge ${(dm-RR-3).toFixed(1)} px from the shaft's edge)`,ds.length>0&&dm>=RR+8,ds.map(d=>+d.toFixed(1)))}
      else ok(`${key}: no motion arrow (pack)`,r.stage==='pack');
      if(r.stage==='pull'){const vl=(c.lines||[]).map(([a,b,x,y])=>Math.hypot(x-a,y-b)-2*RR);
        ok(`${key}: three attraction lines, each 30 px or more between the disc edges (${vl.map(v=>v.toFixed(1)).join(', ')} px)`,vl.length===3&&vl.every(v=>v>=30),vl)}
      let gm=Infinity;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)gm=Math.min(gm,Math.hypot(D[i][0]-D[j][0],D[i][1]-D[j][1])-D[i][2]-D[j][2]);
      ok(`${key}: no two discs overlap, outlines included (${D.length} discs; least gap between the disc edges ${gm.toFixed(1)} px, 3 or more)`,gm>=3,gm)}
    /* the caption lines in the band (or the side column) */
    const want=F.CAPS[r.sim](m);
    ok(`${key}: the band holds the caption ${want.length?want.map(l=>'"'+l.join(' ')+'"').join(' / '):'(none: the picture names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want.map(l=>l.join(' '));
    (c.T||[]).forEach(t=>allTexts.push({at:key,t:t.t,tok:t.tok}));texts[r.sim+':'+r.stage]=c.T||[];
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet and the plan agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis or "STP" (${allTexts.length} texts)`,!badT.length&&allTexts.length>100,badT);
  /* the per-animation rules of A3 */
  const T=k=>texts[k]||[];
  const avoK=F.ORDER.avo.map(s=>'avo:'+s);
  ok(`avo: mass chips only on pair/mass (${T('avo:pair/mass').filter(t=>/ u$/.test(t.t)||/times$/.test(t.t)).map(t=>t.t).join(', ')})`,
    avoK.every(k=>T(k).some(t=>/\du$/.test(t.t.replace(NB,'')))===(k==='avo:pair/mass'))&&eq(T('avo:pair/mass').filter(t=>/\du$/.test(t.t.replace(NB,''))).map(t=>t.t),['mass of the gas: 24.02'+NB+'u','239.7'+NB+'u']));
  ok('avo: no --temp chip or mark on any stage',avoK.every(k=>!T(k).some(t=>t.tok==='temp')));
  const ar=metas['avo:pair'].cur&&metas['avo:pair'].cur.argonBar,arM=metas['avo:pair/mass'].cur&&metas['avo:pair/mass'].cur.argonBar;
  ok('avo: no --e text inside or touching the argon barrel (pair, pair/mass)',ar&&arM&&!T('avo:pair').some(t=>t.tok==='e'&&meets(t,ar,0))&&!T('avo:pair/mass').some(t=>t.tok==='e'&&meets(t,arM,0)));
  const cubeK=F.ORDER.cube.map(s=>'cube:'+s);
  ok('cube: the conditions chips beside, never on, a cube',cubeK.every(k=>{const c=metas[k].cur;return c&&c.rects&&T(k).filter(t=>t.tok==="temp"||t.tok==="an").every(t=>c.rects.every(b=>!meets(t,b,0)))}));
  const flK=F.ORDER.flight.map(s=>'flight:'+s);
  ok('flight: chips only at 0 and 30 km (ground at launch; rise at its end, vol, size and burst at 30 km; none at 10 or 20 km)',flK.every(k=>{const c=metas[k].cur;return c&&c.chips===(k==='flight:ground'?'ground':'top')}));
  ok('flight: no width or volume factor on ground and rise',['flight:ground','flight:rise'].every(k=>!T(k).some(t=>/times/.test(t.t))));
  ok('flight and rxn: "Simulation only." on every stage',flK.concat(F.ORDER.rxn.map(s=>'rxn:'+s)).every(k=>T(k).some(t=>t.t==='Simulation only.')));
  ok('party: no number',F.ORDER.party.every(s=>T('party:'+s).every(t=>!/\d/.test(t.t))));
  ok('launch: no number but its dimension "1.5 m" on ground (plan section 4)',F.ORDER.launch.every(s=>T('launch:'+s).filter(t=>/\d/.test(t.t)).every(t=>t.t==='1.5'+NB+'m'))&&T('launch:ground').some(t=>t.t==='1.5'+NB+'m'));
  ok('realWall: no label inside a disc (the overlap checks above), the push on pull shorter than on apart, more marks on pack than on apart',
    metas['realWall:pull'].push<metas['realWall:apart'].push&&metas['realWall:pack'].marks>metas['realWall:apart'].marks);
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
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),warm:hex(v('warm')),water:hex(v('water')),metal:hex(v('metal')),line:hex(v('line')),
        chips:{e:chip('e'),an:chip('an'),temp:{ink:hex(v('temp')),fill:card},warm:chip('warm'),ink2:{ink:hex(v('ink')),fill:hex(v('card2'))}}}},th);
    const T2=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'labels --muted on the panel':contrast(c.muted,c.panel),'--an labels on the panel':contrast(c.an,c.panel),'--warm labels on the panel':contrast(c.warm,c.panel),
      '--e chip':contrast(c.chips.e.ink,c.chips.e.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),'--temp chip (on --card)':contrast(c.chips.temp.ink,c.chips.temp.fill),'--warm chip':contrast(c.chips.warm.ink,c.chips.warm.fill),
      '--ink chip on --card2':contrast(c.chips.ink2.ink,c.chips.ink2.fill),'--ink on --card2 (tiles)':contrast(c.ink,c.card2),'--an on --card2 (tiles)':contrast(c.an,c.card2),'--temp on --card2 (tiles)':contrast(c.temp,c.card2),
      '--muted on --card2 (tiles)':contrast(c.muted,c.card2)};
    const lo=Object.entries(T2).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T2);
    const M=CT[th+' outlines']={'outlines --ink on the panel':contrast(c.ink,c.panel),'outlines --ink on --card':contrast(c.ink,c.card),'the acid --ink on --water':contrast(c.ink,c.water),
      '--ink on --card2':contrast(c.ink,c.card2),'wall-hit marks --an on the panel':contrast(c.an,c.panel),'the push arrow --an on the panel':contrast(c.an,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks and arrows 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']={'He on the panel':contrast('#e8912d',c.panel),'Ar on the panel':contrast('#9a5bd8',c.panel),'CO2 on the panel':contrast('#8c8c8c',c.panel),'--ink on He':contrast(c.ink,'#e8912d'),
      '--ink on Ar':contrast(c.ink,'#9a5bd8'),'--ink on CO2':contrast(c.ink,'#8c8c8c'),'--metal on --water':contrast(c.metal,c.water)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  if(process.env.ONLY_RM){res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.5 (reduced motion only): ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;return}
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL75);await cp.evaluate(()=>{window.__T75REC=1});
  const runs=[],changes=[],opens=[],extra={};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t75log||[];h.__t75log=[];return L},id);
  const look=async(id)=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel75(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),bars:(m.meta().cur||{}).barRects||[]}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels,bars:v.bars}};
  const disp=(a,b)=>{let mx=0;a.P.forEach((p,n)=>{const q=b.P[n];if(q&&q[6]===p[6])mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(600);
    const restLog=(await take(x.host)).filter(e=>e.s===rest);
    /* the rest twin's picture is not live, so it logs nothing: its discs come from the first logged paint's chain (the rest frame) */
    let prevTail=null;
    for(let n=0;n<live.length;n++){const st=live[n],secs=SECS;
      const t0=await cp.evaluate(([id,st])=>{Deck.sims[id].set(st);return performance.now()/1000},[x.host,st]);
      const log=[],moments=[];
      for(let t=0;t<secs;t+=5){await cp.clock.runFor(5000);log.push(...await take(x.host));moments.push(Object.assign({at:t+5},await look(x.host)))}
      const lv=log.filter(e=>e.s===st&&e.live&&Array.isArray(e.P));
      let gap=Infinity,outside=-Infinity,tube=0,tubeClear=Infinity,steps=[],win={},labDisc=0;const labels=[].concat(...moments.map(m=>m.labels)),bars=moments[0].bars;
      lv.forEach((e,j)=>{const P=e.P,B=e.boxes;
        for(let a=0;a<P.length;a++){for(let c=a+1;c<P.length;c++)if(P[a][6]===P[c][6])gap=Math.min(gap,Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1])-P[a][2]-P[c][2]);
          const b=B[P[a][6]],q=P[a];
          if(q[7]){/* an entering disc: in the port's tube (its edge inside the tube's opening), near its axis */const pt=e.port,dy=Math.abs(q[1]-(pt[1]+pt[3]/2));tube=Math.max(tube,dy);tubeClear=Math.min(tubeClear,pt[3]/2-dy-q[2]);
            outside=Math.max(outside,q[1]-q[2]-(b[1]+b[3]),b[1]-(q[1]-q[2]),q[0]+q[2]-(b[0]+b[2]))}
          else outside=Math.max(outside,b[0]-(q[0]-q[2]),q[0]+q[2]-(b[0]+b[2]),b[1]-(q[1]-q[2]),q[1]+q[2]-(b[1]+b[3]));
          const w=Math.floor(e.c-t0),k=q[3];if(!q[7]){win[w]=win[w]||{};const s=win[w][k]||(win[w][k]={v2:0,n:0});s.v2+=q[4]*q[4]+q[5]*q[5];s.n++}}
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const rms=Object.values(win).map(w=>Object.fromEntries(Object.entries(w).map(([k,s])=>[k,Math.sqrt(s.v2/s.n)])));
      const rmsMax=Math.max(0,...rms.map(w=>Math.max(...Object.values(w))));
      const inBar=labels.filter(l=>bars.some(b=>meets(l,b,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,tube:Math.round(tube*100)/100,tubeClear:Math.round(tubeClear*100)/100,rmsMax:Math.round(rmsMax*10)/10,labelInBox:inBar.length,labelOnDisc:labDisc,
        overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, farthest outside its box ${R.outside} px${st==='add9'?', entering discs off the port\'s axis '+R.tube+' px at most, '+R.tubeClear+' px or more inside the tube\'s opening':''}, rms on screen ${R.rmsMax} px/s at most in a 1 s window; labels in a barrel ${R.labelInBox}, labels on a disc ${R.labelOnDisc}; every 5 s the layout audit's overlaps ${R.overlaps}, the panel margin ${R.panel} px, smallest label ${R.font} px, text cut ${R.out}`,
        lv.length>=secs*60-5&&R.gap>=-1e-6&&R.outside<=1e-6&&(st!=='add9'||R.tubeClear>=0&&isFinite(R.tubeClear))&&R.rmsMax<=CAP&&!R.labelInBox&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&(R.font>=36||R.font==null)&&!R.out,moments.filter(m=>m.hits.length));
      if(n===0){const at=ms=>lv.find(e=>e.c-t0>=ms/1000-1e-9),a0=lv[0],a150=at(150),a1100=at(1100),a3000=at(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=a0&&a150?disp(a0,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        /* the rest picture against the first paint of the live stage: the chain starts on its rest frame */
        const r0=restLog.length?restLog[restLog.length-1]:null,dr=r0?disp(r0,a0):0;
        opens.push({sim,from:rest,to:st,d150,dr,m1100:m1,m3000:m3,pist150:a150?a150.pistons:null,pist0:a0?a0.pistons:null});
        const pd=a150&&a0?Math.max(...a150.pistons.map((v,i)=>Math.abs(v-a0.pistons[i])))*66:0;
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms, the piston ${pd.toFixed(2)} px (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&pd<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3);
      /* the animation's own facts */
      if(st==='add9'){const last=lv[lv.length-1],gl=lv.find(e=>e.glide>=1),pr=last.pistons[0]/6;
        extra.add9={piston:last.pistons[0],ratio:pr,glideDone:gl?Math.round((gl.c-t0)*100)/100:null,entered:last.ent,entColl:last.entColl,inside:last.P.filter(q=>!q[7]).length};
        ok(`avo add9: the piston at ${last.pistons[0].toFixed(4)} nm at the end (from 6 nm: ${pr.toFixed(4)}, 1.5 within 0.5%); the glide finished at ${extra.add9.glideDone} s, inside the stage; 9 atoms inside (${extra.add9.inside})`,
          Math.abs(pr-1.5)<=.0075&&gl&&last.glide===1&&extra.add9.inside===9)}
      if(st==='pair'||st==='pair/mass'){const d=Math.max(...lv.map(e=>Math.abs(e.pistons[0]-e.pistons[1])));(extra.pairs=extra.pairs||{})[st]={maxDiff:d};
        ok(`avo ${st}: the two pistons equal at every paint (largest difference ${d} nm)`,d===0)}
      if(st==='pair'){const a=lv.find(e=>e.c-t0>=2),b=lv.find(e=>e.c-t0>=32)||lv[lv.length-1],he=b.hitN[0]-a.hitN[0],arh=b.hitN[1]-a.hitN[1],r=he/arh;
        extra.hits={He:he,Ar:arh,secs:Math.round((b.c-a.c)*10)/10,ratio:r};
        ok(`avo pair: piston hits over ${extra.hits.secs} s (2 s to 32 s): helium ${he}, argon ${arh}: helium ÷ argon ${r.toFixed(2)} (about 3.16, within 25%)`,Math.abs(r-3.16)<=.25*3.16)}
    }}
  /* Back to a rest twin restores its picture exactly */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  await cp.evaluate(()=>{window.__T75REC=0});
  /* the plays under the clock: at rest at 150 ms, moving at 1100 ms, their length; rise's steady climb */
  const playRes={};
  for(const key of Object.keys(PLAYS)){const [sim,st]=key.split(':'),order=F.ORDER[sim],prev=order[order.indexOf(st)-1],x=first(sim,st),f=PLAYS[key];
    await cp.evaluate(([i,id,prev])=>{Deck.go(i,0);Deck.sims[id].set(prev,true)},[x.i,x.host,prev]);await cp.clock.runFor(300);
    const S=[];const val=()=>cp.evaluate(([id,f])=>{let c=Deck.sims[id].meta().cur||{};for(const k of f.split('.'))c=c==null?null:c[k];return c==null?null:c},[x.host,f]);
    const v0=await val();await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,st]);
    const qv=()=>cp.evaluate(id=>{const c=Deck.sims[id].meta().cur||{};return c.q==null?null:c.q},x.host);
    /* the rise: the foot against its height's tick at every sample (brief 01a fix 2) */
    const zf=()=>cp.evaluate(id=>{const c=Deck.sims[id].meta().cur||{};if(!c.axis)return null;const g=c.axis.ground,t30=c.axis.ticks[3][1];return Math.abs(c.foot-(g+(t30-g)*c.z/30000))},x.host);let zoff=0,zn=0;
    for(let t=0;t<=5000;t+=10){S.push([t,await val(),key==='flight:rise'?await qv():null]);if(key==='flight:rise'){const d=await zf();if(d!=null){zoff=Math.max(zoff,d);zn++}}await cp.clock.runFor(10)}
    if(key==='flight:rise')ok(`flight rise: the radiosonde's foot on its height's tick at every sample of the play (${zn} samples; farthest ${zoff.toFixed(2)} px)`,zn>400&&zoff<=.5,zoff);
    const vs=S.filter(s=>s[1]!=null),end=vs[vs.length-1][1],fin=S.find(s=>s[1]!=null&&Math.abs(s[1]-end)<1e-9&&S.slice(S.indexOf(s)).every(r=>Math.abs(r[1]-end)<1e-9)),dur=fin?fin[0]:null;
    const at=ms=>{const r=S.find(s=>s[0]>=ms&&s[1]!=null);return r?r[1]:v0},a150=at(150),a1100=at(1100);
    playRes[key]={v0,a150,a1100,end,dur};
    /* the play's length: the press to the first sample at its end value (10 ms samples; a frame of 17 ms after the end allowed) */
    const d150=Math.abs(a150-v0),m=Math.abs(a1100-v0),want=key==='flight:burst'?1200:key==='flight:rise'?4000:key==='launch:up'?3000:key==='party:go'?2500:3000;
    ok(`${sim} ${prev} → ${st} (a play under the test's clock): ${d150.toFixed(2)} px moved at 150 ms (3 or less), ${m.toFixed(1)} px at 1100 ms (moving); its end reached at ${dur} ms (the plan's ${want} ms, 1.2 to 4 s)`,
      d150<=3&&m>3&&dur!=null&&dur>=want&&dur<=want+30&&want>=1200&&want<=4000,S.filter((s,i)=>i%25===0).map(s=>[s[0],s[1]]));
    if(key==='flight:rise'){/* after its eased start the climb is steady: the radiosonde's foot linear in the play's own linear progress q (the
         runtime's k, linear in time) from q 0.3 to 1, within 0.5 px of a straight line; the eased start: its speed over q 0 to 0.05 under
         a third of the steady speed */
      const Q=S.filter(s=>s[2]!=null&&s[1]!=null),A=Q.filter(s=>s[2]>=.3&&s[2]<1),n=A.length,mq=A.reduce((a,s)=>a+s[2],0)/n,my=A.reduce((a,s)=>a+s[1],0)/n;
      const b=A.reduce((a,s)=>a+(s[2]-mq)*(s[1]-my),0)/A.reduce((a,s)=>a+(s[2]-mq)*(s[2]-mq),0),res=Math.max(...A.map(s=>Math.abs(s[1]-(my+b*(s[2]-mq)))));
      const E=Q.filter(s=>s[2]>0&&s[2]<=.05),es=E.length>1?Math.abs((E[E.length-1][1]-E[0][1])/(E[E.length-1][2]-E[0][2])):0;playRes[key].steady={slope:b,res,start:es,n};
      ok(`flight rise: a steady climb after its eased start (from q 0.3 to the end the foot's height is a straight line in time: ${Math.abs(b).toFixed(1)} px per unit q, largest residual ${res.toFixed(2)} px over ${n} samples); the start eased (${es.toFixed(1)} px per unit q over q 0 to 0.05, under a third)`,
        n>100&&res<=.5&&es<Math.abs(b)/3)}}
  /* the end states of party go and launch up */
  for(const [sim,st,want] of [['party','go','helium up, air down'],['launch','up','the balloon off the top']]){const x=first(sim,st);
    await cp.evaluate(([i,id,st])=>{Deck.go(i,0);Deck.sims[id].set(st,true)},[x.i,x.host,st]);await cp.clock.runFor(300);
    const m=await cp.evaluate(id=>Deck.sims[id].meta().cur,x.host);const e=sim==='party'?{heliumTop:m.helium.top,ceiling:m.helium.ceiling,airBottom:m.air.bottom,floor:m.air.floor}:{balloonTop:m.balloon.top,gone:m.balloon.gone};extra[sim+'End']=e;
    ok(`${sim} ${st}: its end state (${want}${sim==='party'?', each 2 px or less from its line':''}): ${JSON.stringify(e)}`,sim==='party'?Math.abs(e.heliumTop-e.ceiling)<=2&&Math.abs(e.airBottom-e.floor)<=2:e.gone===true)}
  await ctx.close();
  /* ===== motion on, real time: every change to a stage that is not live (tweens and plays) ===== */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL75);const glides=[];
  for(const sim of Object.keys(F.ORDER)){const order=F.ORDER[sim];
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1];if(F.LIVE[sim].includes(st))continue;const x=first(sim,st);
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>20000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[]};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel75(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps ${g.moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font==null?99:m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const tw=moving.filter(g=>!PLAYS[g.sim+':'+g.to]);
  ok(`every other change to a stage at rest measured: ${tw.length} tweens of ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (to the last paint); at once: ${glides.filter(g=>!g.moments.length).map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}`,
    tw.every(g=>g.ms>=450&&g.ms<=1200),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (34 stages: party 2, launch 2, avo 7, tiles 7, cube 5, flight 5, rxn 3, realWall 3; ${list.length} slides)`,stages.length===34&&F.STAGES.length===34,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const [sim,st]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (screen rms He '+m.screenRms.He.toFixed(1)+', Ar '+m.screenRms.Ar.toFixed(1)+' px/s)'});
  L.save('scratch-check-75.json',{res,floors,runs,opens,changes,glides,plays:playRes,contrast:CT,extra,slowdowns:slows,captions:capTable,arithmetic:AR,reducedMotion:RMS});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, tube ${r.tube}, rms max ${r.rmsMax}, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; rest → first paint ${o.dr.toFixed(2)} px; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms`));
  Object.entries(playRes).forEach(([k,v])=>console.log(`  play ${k}: `+JSON.stringify(v)));
  console.log('  extra '+JSON.stringify(extra));
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.5: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
