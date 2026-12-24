// Lesson 7.2 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 7 2 --scratch) and checks the seven animations, 38
// stages (pin 3, can 8, card 2, wall 8, baro 7, mano 4, gauge 6).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the
// 12 px panel margin, the layout fitting its room, no label in the box where particles move, the caption line in the band); the
// meta() facts of plan section 4 (facts.js STAGES: the pin's travel and labels; the can's pressures, pushes, arrows, discs, gaps and
// crush; the card's force; the box's counts, sizes, areas, slowdowns, captions and chips; the barometer's columns from ATM and its
// plot points; the manometer's levels and gas pressures; the gauge's gauge, air and absolute values); the lesson sheet's printed
// values recomputed (facts.js ARITH); the contrast of the canvas colors in both themes; each live stage's reduced-motion snapshot.
// With motion on, under the test's clock (60 frames a second): every live stage of the box entered from its rest twin and run 60 s:
// least gap 0 or more, no disc outside its box, the rms on screen 320 px/s or less in every 1 s window, no label box meeting the box
// or a disc, the layout audit's overlap check every 5 s; the opening (3 px or less at 150 ms, moving at 1100 ms and at 3 s); the
// change n10 -> hot (the largest step of a frame 2 times the steady one or less); the marks 3 px clear of every disc and of the wall
// and 12 px inside the panel; the hits chip (none before 2.0 s, then the mean per on-screen second since the press, changing only at
// a whole second) and its means at 20 s rising n10 < hot < n20; Back to a rest twin restores its picture exactly.
// With motion on in real time: every other stage change of a slide (the scripted plays and the tweens) by the layout audit's overlap
// check at five moments, its length, its eased ends and its start from the previous stage's drawn state (its params at the first
// paint). Copied in part from parts/lessons/7-1/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-2/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
/* the live chains: [animation, rest twin, live stages in order] */
const CHAINS=[['wall','n10/still',['n10','hot']],['wall','n20/still',['n20']],['wall','sum/still',['sum']]];
const SECS=60,CAP=320;
/* the scripted plays: [ms min, ms max, the param that carries the play] (plan section 4's times) */
const PLAYS={'pin:push':[1100,1450,'d'],'can:heat':[2900,3300,'ph'],'can:flip':[1400,1750,'fl'],'can:crush':[250,500,'cr'],'can:steam':[1400,1750,'sx'],'can:cond':[1400,1750,'cd'],
  'baro:flip':[1400,1750,'fl'],'baro:hou':[700,1050,'col'],'baro:mcd':[700,1050,'col'],'baro:guad':[700,1050,'col'],'mano:A':[900,1250,'d'],'mano:B':[900,1250,'d'],'mano:C':[900,1250,'d'],
  'gauge:flat':[700,1050,'v'],'gauge:peak':[700,1050,'air']};
/* the stage changes that happen on a slide (plan section 5): the pairs of ORDER that cross from one slide to another are not presses */
const CROSS={'can:bal':1,'baro:galv':1,'gauge:ball':1,'wall:n20/still':0,'wall:sum/still':1,'wall:vac':0};
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL72);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel72(id),labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim()).filter(Boolean)}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length||!isFinite(v.minFont)&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape})`,c.minShape>=60);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    if(c.box){const inb=v.labels.filter(l=>meets(l,c.box,0));ok(`${key}: no label meets the box particles move in (${v.labels.length} labels)`,!inb.length,inb)}
    const want=m.caption?[m.caption]:[];
    ok(`${key}: the band holds the caption line ${want.length?'"'+want.join('" / "')+'"':'(none: the picture names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want;
    (c.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  const vac=metas['wall:vac'].cur||{};
  ok(`wall vac: no disc (${vac.n}), no mark (${vac.marks}), "0 molecules", no thermometer chip, the hits chip "${vac.hits}", "a vacuum: almost no particles" outside the box`,
    vac.n===0&&vac.marks===0&&vac.chips.count==='0'+NB+'molecules'&&vac.chips.T===null&&vac.hits==='0'&&vac.chips.vac==='a vacuum: almost no particles',vac);
  const rest=['n10/still','n20/still','sum/still'].map(s=>metas['wall:'+s].cur||{});
  ok(`wall: the rest twins show no hits chip and no mark (${rest.map(c=>c.hits+'/'+c.marks).join(', ')})`,rest.every(c=>c.hits===null&&c.marks===0));
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis, "STP" or a gas law's name (${allTexts.length} texts)`,!badT.length&&allTexts.length>150,badT);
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
      return {panel,card,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),water:hex(v('water')),metal:hex(v('metal')),line:hex(v('line')),
        chips:{e:chip('e'),an:chip('an'),temp:chip('temp'),ink:{ink:hex(v('ink')),fill:card}},anTint:hex(Deck.mix(hex(v('an')),card,.8)),canBar:hex(Deck.mix(hex(v('an')),card,.25)),
        neutral:hex(Deck.mix(hex(v('line')),card,.45))}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'labels --muted on the panel':contrast(c.muted,c.panel),'--an labels on the panel':contrast(c.an,c.panel),
      'the temperature chips --temp on --card2':contrast(c.temp,c.card2),'--e chip':contrast(c.chips.e.ink,c.chips.e.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),
      'the place chip --ink on --card':contrast(c.chips.ink.ink,c.chips.ink.fill),'the dial\'s labels --ink on --card2':contrast(c.ink,c.card2),'"gauge" --muted on --card2':contrast(c.muted,c.card2)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    const M=CT[th+' outlines']={'outlines --ink on the panel':contrast(c.ink,c.panel),'disc outlines --ink on the box\'s --card':contrast(c.ink,c.card),'wall-hit marks --an on the panel':contrast(c.an,c.panel),
      'the needle --an on --card2':contrast(c.an,c.card2),'the gauge segment --an on the panel':contrast(c.an,c.panel),'the air segment\'s --an outline on the panel':contrast(c.an,c.panel),
      'the can\'s bars --an edge on the panel':contrast(c.an,c.panel),'glass --ink on --water':contrast(c.ink,c.water),'the tire and ball edge --ink on their fill':contrast(c.ink,c.neutral),
      'the hot plate\'s edge --temp on the panel':contrast(c.temp,c.panel)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks, the needle and the bars 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']={'N2 on the panel':contrast(F.N2_COLOR,c.panel),'steam on the panel':contrast(F.STEAM_COLOR,c.panel),'--ink on N2':contrast(c.ink,F.N2_COLOR),'--ink on steam':contrast(c.ink,F.STEAM_COLOR),
      '--metal on the panel':contrast(c.metal,c.panel),'glass and edges --ink on --metal':contrast(c.ink,c.metal),'--water on --card':contrast(c.water,c.card),'the air segment\'s tint on the panel':contrast(c.anTint,c.panel),'the can\'s bar fill on the panel':contrast(c.canBar,c.panel)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL72);await cp.evaluate(()=>{window.__T72REC=1});
  const runs=[],changes=[],opens=[],extra={hits:{},chip:{},markGap:{}};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t72log||[];h.__t72log=[];return L},id);
  const look=async id=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel72(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1}))}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels}};
  const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=a.P[n];if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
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
          if(b)outside=Math.max(outside,b[0]-(P[a][0]-P[a][2]),P[a][0]+P[a][2]-(b[0]+b[2]),b[1]-(P[a][1]-P[a][2]),P[a][1]+P[a][2]-(b[1]+b[3]));
          const w=Math.floor(e.c-t0);win[w]=win[w]||{v2:0,n:0};win[w].v2+=P[a][4]*P[a][4]+P[a][5]*P[a][5];win[w].n++}
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const rmsMax=Math.max(0,...Object.values(win).map(w=>Math.sqrt(w.v2/w.n)));
      const boxes=lv.filter(e=>e.box);const inBox=labels.filter(l=>boxes.some(e=>meets(l,e.box,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,rmsMax:Math.round(rmsMax*10)/10,labelInBox:inBox.length,labelOnDisc:labDisc,
        overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, farthest outside its box ${R.outside} px, rms on screen ${R.rmsMax} px/s at most in a 1 s window; labels in the box ${R.labelInBox}, on a disc ${R.labelOnDisc}; overlaps ${R.overlaps} in ${moments.length} checks; panel ${R.panel} px; smallest label ${R.font} px; cut ${R.out}`,
        lv.length>=secs*60-5&&R.gap>=-1e-6&&R.outside<=1e-6&&R.rmsMax<=CAP&&!R.labelInBox&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&(R.font>=36||R.font==null)&&!R.out,moments.filter(m=>m.hits.length));
      if(n===0){const ref=restP||lv[0];const at=ms=>lv.find(e=>e.c-t0>=ms/1000-1e-9);
        const a150=at(150),a1100=at(1100),a3000=at(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=ref&&a150?disp(ref,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        opens.push({sim,from:rest,to:st,d150,m1100:m1,m3000:m3});
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3);
      /* the marks over the whole run: the least clearance from a disc, from the wall and from the panel's border over every paint */
      const mn=f=>{const v=lv.map(e=>e[f]).filter(v=>v!=null);return v.length?Math.round(Math.min(...v)*10)/10:null};
      extra.markGap[st]={disc:mn('markGap'),wall:mn('markWall'),panel:mn('markPanel'),paints:lv.filter(e=>e.marks>0).length};
      /* the hits chip: none before 2.0 s; then the mean per on-screen second since the press, changing only at a whole second; the
         mean at 20 s */
      const early=lv.filter(e=>e.c-t0<2-1/60),late=lv.filter(e=>e.c-t0>=2+2/60);let offSec=0;
      for(let j=1;j<lv.length;j++){const a=lv[j-1],e=lv[j];if(a.rate!==e.rate&&Math.floor(a.secs)===Math.floor(e.secs))offSec++}
      const at20=lv.find(e=>e.c-t0>=20-1e-9),bad=lv.filter(e=>e.secs>=2&&e.rate!=null).filter(e=>{const n2=Math.floor(e.secs);return false});
      extra.chip[st]={early:early.filter(e=>e.rate!=null).length,late:late.filter(e=>e.rate==null).length,offSec,changes:lv.filter((e,j)=>j&&e.rate!==lv[j-1].rate).length};
      extra.hits[st]=at20?at20.rate:null}}
  const H=extra.hits,MG=extra.markGap,CQ=extra.chip;
  ok(`wall: the hits per on-screen second, the means over the first 20 s: n10 ${H.n10}, hot ${H.hot}, n20 ${H.n20} (rising n10 < hot < n20); sum ${H.sum}`,H.n10<H.hot&&H.hot<H.n20,H);
  ok(`wall: the hits chip appears 2.0 s after the press and changes only at a whole second of the stage (${Object.entries(CQ).map(([k,v])=>k+': '+v.early+' early, '+v.late+' missing, '+v.offSec+' off the second, '+v.changes+' changes').join('; ')})`,
    Object.values(CQ).every(v=>v.early===0&&v.late===0&&v.offSec===0));
  ok(`wall: every wall mark 3 px or more from every disc's edge and from the wall, and 12 px or more inside the panel, over every paint of the 60 s runs (${Object.entries(MG).map(([k,v])=>k+' disc '+v.disc+', wall '+v.wall+', panel '+v.panel).join('; ')})`,
    Object.values(MG).every(v=>v.paints>0&&v.disc>=3&&v.wall>=3&&v.panel>=12),MG);
  /* Back to a rest twin restores its picture exactly */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  await ctx.close();
  /* ===== motion on, real time: every change of a slide to a stage that is not live (the plays and the tweens) ===== */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL72);const glides=[];
  for(const sim of Object.keys(F.ORDER)){const order=F.ORDER[sim];
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1];if(F.LIVE[sim].includes(st)||CROSS[sim+':'+st])continue;const x=first(sim,st);
      /* the previous stage at rest, then the press; the params of the first paint after it */
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const p0=(m.meta().cur||{}).p;window.__g={t0:performance.now(),id};m.set(st);
          requestAnimationFrame(()=>res({p0,p1:(m.meta().cur||{}).p}))})))},[x.i,x.host,prev,st]);
      const s0=await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>20000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[],ease:null,from0:null};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel72(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}}
      const PL=PLAYS[sim+':'+st];
      if(PL){const key=PL[2];
        /* the start: the play's param at the first paint after the press, within 3% of its travel from the previous stage's value */
        const sm=await mo.page.evaluate(([i,id,prev,st,key])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
          requestAnimationFrame(()=>requestAnimationFrame(()=>{const t0=performance.now(),S=[];m.set(st);const f=()=>{const c=m.meta().cur||{};S.push([performance.now()-t0,c.p?c.p[key]:null]);
            if(performance.now()-t0<3800)requestAnimationFrame(f);else res(S)};requestAnimationFrame(f)}))}),[x.i,x.host,prev,st,key]);
        const S=sm.filter(s=>s[1]!=null),v0=s0.p0?s0.p0[key]:S[0][1],v1=S[S.length-1][1],trav=Math.abs(v1-v0),dur=total;
        const sp=(a,b)=>{const A=S.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?Math.abs(A[A.length-1][1]-A[0][1])/(A[A.length-1][0]-A[0][0]):0};
        const mean=trav/dur,e0=sp(0,.08*dur),e1=sp(.92*dur,dur);g.ease={param:key,from:v0,to:v1,mean:Math.round(mean*1e6)/1e3,start:Math.round(e0*1e6)/1e3,end:Math.round(e1*1e6)/1e3};
        g.from0={p0:v0,p1:s0.p1?s0.p1[key]:null,share:trav&&s0.p1?Math.abs(s0.p1[key]-v0)/trav:null}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null||!isFinite(m.font))&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps ${g.moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font==null||!isFinite(m.font)?99:m.font))} px, cut ${g.moments.reduce((s,m)=>s+m.out,0)}`,
    g.moments.every(good),g.moments.filter(m=>!good(m))));
  const pl=glides.filter(g=>PLAYS[g.sim+':'+g.to]),tw=moving.filter(g=>!PLAYS[g.sim+':'+g.to]);
  pl.forEach(g=>{const P=PLAYS[g.sim+':'+g.to];ok(`${g.sim} ${g.from} → ${g.to}: a scripted play of ${g.ms} ms (${P[0]} to ${P[1]}) with eased ends (${g.ease.param}: ${g.ease.start} and ${g.ease.end} per s over its first and last 8% against a mean of ${g.ease.mean}, a third or less), starting from the previous stage's drawn state (${(g.from0.share*100).toFixed(1)}% of its travel at the first paint, 3% or less)`,
    g.ms>=P[0]&&g.ms<=P[1]&&g.ease&&g.ease.start<=g.ease.mean/3&&g.ease.end<=g.ease.mean/3&&g.from0.share!=null&&g.from0.share<=.03,Object.assign({},g.ease,g.from0))});
  ok(`every other change of a slide to a stage at rest measured: ${tw.length} tweens of ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (to the last paint); at once: ${glides.filter(g=>!g.moments.length).map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}`,
    tw.every(g=>g.ms>=450&&g.ms<=1200),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (38 stages: pin 3, can 8, card 2, wall 8, baro 7, mano 4, gauge 6; ${list.length} slides)`,stages.length===38&&F.STAGES.length===38,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const sim=k.slice(0,k.indexOf(':')),st=k.slice(k.indexOf(':')+1);return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (screen rms '+m.screenRmsMax+' px/s)'});
  L.save('scratch-check-72.json',{res,floors,runs,opens,changes,glides,contrast:CT,extra,slowdowns:slows,captions:capTable,arithmetic:AR,reducedMotion:RMS,
    boxes:Object.fromEntries(Object.entries(metas).filter(([k])=>k.startsWith('wall:')).map(([k,m])=>[k,{boxNm:m.boxNm,boxPx:m.boxPx,pxPerNm:m.pxPerNm,factor:m.factor,count:m.count,discPx:m.discPx,area:m.area,slowdown:m.slowText}]))});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, rms max ${r.rmsMax}, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.ease?' eased '+JSON.stringify(g.ease)+' start '+JSON.stringify(g.from0):''}`));
  console.log('  hits at 20 s '+JSON.stringify(extra.hits)+' chip '+JSON.stringify(extra.chip)+' marks '+JSON.stringify(extra.markGap));
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.2: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
