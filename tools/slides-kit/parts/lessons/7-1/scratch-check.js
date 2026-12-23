// Lesson 7.1 bench check (brief 01, A3 and A4): opens the scratch deck (build.py 7 1 --scratch) and checks the ten animations, 45
// stages (hockey 4, room 4, gasBox 12, syringes 3, spacing 2, speedChart 4, path 3, diffuse 4, realGas 5, rootChart 4).
// With reduced motion: every stage in every room the bench gives it (labels 36 px, shapes 60 px, a zoom sub-unit, no text cut, the
// 12 px panel margin, the layout fitting its room, no label in a box where particles move, the caption lines in the band); the meta()
// facts of plan section 4 (facts.js STAGES: counts, factors, sizes, areas, slowdowns, captions, bars, thermometer, marks, trail,
// counter, the chart's bins from √(2RT/M) at 298.15 K, the spacing ratio, the √(6Dt) points); the lesson sheet's printed values
// recomputed (facts.js ARITH); the contrast of the canvas colors in both themes; each live stage's reduced-motion snapshot (one fixed
// picture). With motion on, under the test's clock (60 frames a second): every live stage entered from its rest twin and run 60 s
// (the diffusion box's play 180 s): least gap 0 or more, no disc outside its box, the species' rms on screen 320 px/s or less in every
// 1 s window, no label box meeting the box or a disc, the layout audit's overlap check every 5 s; the opening (3 px or less at 150 ms,
// moving at 1100 ms and at 3 s); each change between live stages (the largest step of a frame 2 times the steady one or less); the
// gas box's He : N2 rms ratio (2.65 within 5%, a 30 s average), its marks 3 px clear of every disc and of the wall and 12 px inside the
// panel on every paint (brief 01a F1); the path counter (the ringed molecule's
// disc-disc collisions only); the scent in the right half (2 or fewer over the play's first 120 s; the counts at 5, 10, 20 and 40 s
// with and without air); the real gas's touching counts after 20 s and the squeeze, and its chip's mean over each second (brief 01a
// F2); Back to a rest twin restores its picture exactly.
// With motion on in real time: every other stage change (tweens and the two plays, 2 to 3 s with eased ends) by the layout audit's
// overlap check at five moments. Copied in part from parts/lessons/6-6/scratch-check.js and adapted.
// Run with the environment suite.py sets: DECK=<scratch deck> OUT=<folder> node parts/lessons/7-1/scratch-check.js
const L=require('../../../audits/lib'),{instrument,overlap}=require('../../../audits/layout'),F=require('./facts');
const {contrast,eq,NB}=F;
/* the live chains: [animation, rest twin, live stages in order, seconds per stage] */
const CHAINS=[['hockey','still',['glide']],['hockey','many',['crowd']],['room','room',['currents']],['gasBox','fill/still',['fill/play','hits']],
  ['gasBox','t150/still',['t150','t300','t300/bar']],['gasBox','mix/still',['mix/play','mix/bars']],['gasBox','sum/still',['sum']],['path','still',['play','count']],
  ['diffuse','still',['play']],['diffuse','noair/still',['noair']],['realGas','room/still',['room','squeeze','cold','stick']]];
const SECS=(sim,st)=>sim==='diffuse'&&st==='play'?180:60;
const CAP=320;
(async()=>{
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,3000)});
  /* ===== reduced motion ===== */
  const {browser,page,errors}=await L.open({reduced:true,init:instrument});await page.evaluate(F.PANEL71);
  const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,id:S.id,sim:h.dataset.sim,host:h.id,stage:S.frames[0].stage[0].s,nf:S.frames.length,title:S.el.dataset.title}}));
  const first=(sim,st)=>list.find(r=>r.sim===sim&&r.stage===st);
  const visit=(x,f)=>page.evaluate(([i,id,f])=>{Deck.go(i,f||0);const m=Deck.sims[id],S=Deck.slides[i].el,h=document.getElementById(id);
      const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'};
      const U=(m.units&&m.units()||[]);return {meta:m.meta(),minFont:m.minFont,out:m.outText,units:U.length,panel:window.__panel71(id),labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),
        caps:[...S.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>e.textContent.trim())}},[x.i,x.host,f]);
  const seen={},floors=[],allTexts=[],capTable={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  if(!process.env.ONLY_MOTION)for(const r of list)for(let f=0;f<r.nf;f++){const v=await visit(r,f),m=v.meta,c=m.cur||{},key=r.title.replace('Bench: ','')+(f?' (frame '+f+')':'');seen[r.sim+':'+r.stage]=1;
    ok(`${key}: labels at 36 px or more (painter minFont ${v.minFont})`,v.minFont>=36||v.minFont==null&&!(c.texts||[]).length);
    ok(`${key}: shapes at 60 px or more (smallest ${c.minShape}${c.shapes===0?', no shape drawn':''})`,c.minShape>=60||c.minShape==null&&c.shapes===0);
    ok(`${key}: zoom sub-units (${v.units})`,v.units>=1);
    ok(`${key}: no canvas text cut at an edge`,v.out===0,v.out);
    ok(`${key}: every label and shape 12 px or more inside the panel's border (closest ${v.panel.min} px${v.panel.worst?', '+v.panel.worst:''})`,v.panel.min!=null&&v.panel.min>=12,v.panel);
    ok(`${key}: the layout fits its room (${c.room}${c.R?' '+c.R.join(' × '):''})`,c.fits===true,c.room);
    if(c.box){const inb=v.labels.filter(l=>meets(l,c.box,0));ok(`${key}: no label meets the box particles move in (${v.labels.length} labels)`,!inb.length,inb)}
    /* the caption lines in the band (or the side column): the animation's caption, and on inside the sketch line under it */
    const want=m.caption&&r.sim!=='spacing'?[m.caption].concat(m.sketch?[m.sketch]:[]):[];
    ok(`${key}: the band holds the caption line${want.length>1?'s':''} ${want.length?'"'+want.join('" / "')+'"':'(none: the picture names itself)'}`,eq(v.caps,want),v.caps);
    capTable[r.sim+' '+r.stage]=want.concat(r.sim==='spacing'?[m.caption+' (on the canvas)']:[]);
    (c.texts||[]).forEach(t=>allTexts.push({at:key,t}));
    floors.push({stage:key,minFont:v.minFont,minShape:c.minShape,units:v.units,panel:v.panel.min,room:c.room||null,R:c.R||null})}
  /* the per-stage facts of plan section 4 */
  const metas={};
  for(const [sim,st,fn] of F.STAGES){const x=first(sim,st);if(!x){ok(`${sim} ${st}: a scratch slide`,false);continue}const m=(await visit(x,0)).meta;metas[sim+':'+st]=m;const [n,p,i]=fn(m);ok(n,p,i)}
  /* the lesson sheet's printed values */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:F.agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length} values: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const badT=allTexts.filter(x=>F.NO_MARKS.test(x.t));
  ok(`no canvas text holds an ellipsis or "STP" (${allTexts.length} texts)`,!badT.length&&allTexts.length>150,badT);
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
        chips:{e:chip('e'),temp:chip('temp'),ink2:{ink:hex(v('ink')),fill:hex(v('card2'))},muted2:{ink:hex(v('muted')),fill:hex(v('card2'))}},bar:hex(Deck.mix(hex(v('e')),card,.6))}},th);
    const T=CT[th]={'labels --ink on the panel':contrast(c.ink,c.panel),'captions on the canvas --muted on the panel':contrast(c.muted,c.panel),'the bars\' title --e on the panel':contrast(c.e,c.panel),
      'the hits label --an on the panel':contrast(c.an,c.panel),'the thermometer\'s reading --temp on the panel':contrast(c.temp,c.panel),'--e chip':contrast(c.chips.e.ink,c.chips.e.fill),
      'the temperature chip --temp on --card2':contrast(c.temp,c.card2),'--ink chip on --card2':contrast(c.chips.ink2.ink,c.chips.ink2.fill),'--muted chip on --card2':contrast(c.chips.muted2.ink,c.chips.muted2.fill)};
    const lo=Object.entries(T).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: canvas labels and chips 4.5:1 or more against their fills (lowest ${lo[0]} ${lo[1].toFixed(2)}:1)`,lo[1]>=4.5,T);
    /* a disc's 3 px --ink outline carries it against what it moves over (the box's --card, the panel, the table's --card2), as 6.6's
       discs; the fills against the outline are reported */
    const M=CT[th+' outlines']={'disc and box outlines --ink on the panel':contrast(c.ink,c.panel),'disc outlines --ink on the box\'s --card':contrast(c.ink,c.card),
      'the syringe\'s water --ink on --water':contrast(c.ink,c.water),'puck outlines and the table\'s rail --ink on --card2':contrast(c.ink,c.card2),
      'the bars\' edge --e on the panel':contrast(c.e,c.panel),'the ring --e on the panel':contrast(c.e,c.panel),'wall-hit marks --an on the panel':contrast(c.an,c.panel),'the thermometer --temp on --card':contrast(c.temp,c.card)};
    const lm=Object.entries(M).sort((a,b)=>a[1]-b[1])[0];
    ok(`${th} theme: outlines, marks, rings and bars 3:1 or more against what they meet (lowest ${lm[0]} ${lm[1].toFixed(2)}:1)`,lm[1]>=3,M);
    CT[th+' fills (reported)']={'N2 on the panel':contrast('#3050f8',c.panel),'He on the panel':contrast('#e8912d',c.panel),'ethanol on the panel':contrast('#2e9e5b',c.panel),'--metal on --card2':contrast(c.metal,c.card2),
      '--water on --card':contrast(c.water,c.card),'--ink on N2':contrast(c.ink,'#3050f8'),'--ink on He':contrast(c.ink,'#e8912d'),'--ink on ethanol':contrast(c.ink,'#2e9e5b'),'--ink on --metal':contrast(c.ink,c.metal)}}
  await page.evaluate(()=>Deck.theme('light'));await page.context().close();
  /* ===== motion on, under the test's clock ===== */
  const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();
  cp.on('console',m=>{if(m.type()==='error')errors.push(m.text())});cp.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  /* the clock stands still between runs (pauseAt): the probes' own work between two runs takes no time on it, so every paint is 1/60 s after the last */
  await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
  await cp.evaluate(F.PANEL71);await cp.evaluate(()=>{window.__T71REC=1});
  const runs=[],changes=[],opens=[],extra={};
  const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=h.__t71log||[];h.__t71log=[];return L},id);
  const look=async(id,box)=>{const o=await overlap(cp),v=await cp.evaluate(id=>{const h=document.getElementById(id),m=Deck.sims[id];
      return {panel:window.__panel71(id),font:m.minFont,out:m.outText,labels:(h.__boxes||{labels:[]}).labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1}))}},id);
    return {hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out,labels:v.labels}};
  const disp=(a,b)=>{let mx=0;const idx=a.P[0]&&a.P[0].length>6?6:-1;
    b.P.forEach((q,n)=>{const p=idx<0?a.P[n]:a.P.find(r=>r[6]===q[6]);if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
  /* each chain on the slide of its first live stage (the deck's room for it), entered from its rest twin set at once there */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(600);
    const restLog=(await take(x.host)).filter(e=>e.s===rest);const restP=restLog.length?restLog[restLog.length-1]:null;
    let prevTail=null;
    for(let n=0;n<live.length;n++){const st=live[n],secs=SECS(sim,st);
      const t0=await cp.evaluate(([id,st])=>{Deck.sims[id].set(st);return performance.now()/1000},[x.host,st]);
      const log=[],moments=[];
      for(let t=0;t<secs;t+=5){await cp.clock.runFor(5000);log.push(...await take(x.host));moments.push(Object.assign({at:t+5},await look(x.host)))}
      const lv=log.filter(e=>e.s===st&&e.live&&Array.isArray(e.P));if(log.some(e=>!Array.isArray(e.P)))console.log('  note: log entries without discs',sim,st,JSON.stringify(log.find(e=>!Array.isArray(e.P))).slice(0,300));
      /* the gaps, the box, the rms by 1 s windows, the step of each frame */
      let gap=Infinity,outside=-Infinity,steps=[],win={},labDisc=0;const labels=[].concat(...moments.map(m=>m.labels));
      lv.forEach((e,j)=>{const P=e.P,b=e.box;
        for(let a=0;a<P.length;a++){for(let c=a+1;c<P.length;c++)gap=Math.min(gap,Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1])-P[a][2]-P[c][2]);
          if(b)outside=Math.max(outside,b[0]-(P[a][0]-P[a][2]),P[a][0]+P[a][2]-(b[0]+b[2]),b[1]-(P[a][1]-P[a][2]),P[a][1]+P[a][2]-(b[1]+b[3]));
          const w=Math.floor(e.c-t0),k=P[a][3];if(sim!=='room'){win[w]=win[w]||{};const s=win[w][k]||(win[w][k]={v2:0,n:0});s.v2+=P[a][4]*P[a][4]+P[a][5]*P[a][5];s.n++}}
        if(j%6===0)labels.forEach(l=>P.forEach(p=>{const nx=Math.min(Math.max(p[0],l.x0),l.x1),ny=Math.min(Math.max(p[1],l.y0),l.y1);if(Math.hypot(nx-p[0],ny-p[1])<p[2])labDisc++}));
        if(j)steps.push({t:e.c-t0,d:disp(lv[j-1],e)})});
      const rms=Object.values(win).map(w=>Object.fromEntries(Object.entries(w).map(([k,s])=>[k,Math.sqrt(s.v2/s.n)])));
      const rmsMax=Math.max(0,...rms.map(w=>Math.max(...Object.values(w))));
      const boxes=lv.filter(e=>e.box);const inBox=labels.filter(l=>boxes.some(e=>meets(l,e.box,0)));
      const R={sim,stage:st,secs,frames:lv.length,gap:Math.round(gap*100)/100,outside:Math.round(outside*100)/100,rmsMax:Math.round(rmsMax*10)/10,labelInBox:inBox.length,labelOnDisc:labDisc,
        overlaps:moments.reduce((s,m)=>s+m.hits.length,0),panel:Math.min(...moments.map(m=>m.panel)),font:Math.min(...moments.map(m=>m.font==null?99:m.font)),out:moments.reduce((s,m)=>s+m.out,0)};
      runs.push(R);
      ok(`${sim} ${st} with motion on, ${secs} s at 60 frames a second (${R.frames} paints): least gap ${R.gap} px, ${sim==='room'?'no box (the scent rides the currents)':'farthest outside its box '+R.outside+' px'}, rms on screen ${sim==='room'?'(no model)':R.rmsMax+' px/s at most in a 1 s window'}; labels in the box ${R.labelInBox}, labels on a disc ${R.labelOnDisc}; every 5 s the layout audit's overlaps ${moments.map(m=>m.hits.length).join(',')}, closest to the panel's border ${R.panel} px, smallest label ${R.font} px, text cut ${R.out}`,
        lv.length>=secs*60-5&&(sim==='room'||R.gap>=-1e-6&&R.outside<=1e-6&&R.rmsMax<=CAP)&&!R.labelInBox&&!R.labelOnDisc&&!R.overlaps&&R.panel>=12&&(R.font>=36||R.font==null)&&!R.out,moments.filter(m=>m.hits.length));
      /* the opening (from the rest twin) or the change (from the stage before) */
      if(n===0){const ref=restP||lv[0];const at=ms=>{const e=lv.find(e=>e.c-t0>=ms/1000-1e-9);return e};
        const a150=at(150),a1100=at(1100),a3000=at(3000),idx=lv.indexOf(a1100),idx3=lv.indexOf(a3000);
        const d150=ref&&a150?disp(ref,a150):null,m1=idx>0?disp(lv[idx-1],a1100):0,m3=idx3>0?disp(lv[idx3-1],a3000):0;
        opens.push({sim,from:rest,to:st,d150,m1100:m1,m3000:m3});
        ok(`${sim} ${rest} → ${st} opens at rest: ${d150==null?'?':d150.toFixed(2)} px moved at 150 ms (3 or less); moving at 1100 ms (${m1.toFixed(2)} px a frame) and at 3 s (${m3.toFixed(2)} px a frame)`,d150!=null&&d150<=3&&m1>.2&&m3>.2)}
      else{const head=steps.filter(s=>s.t<=1.5),steady=Math.max(...prevTail.map(s=>s.d)),peak=Math.max(...head.map(s=>s.d));
        changes.push({sim,from:live[n-1],to:st,steady,peak});
        ok(`${sim} ${live[n-1]} → ${st}: the largest step of a frame in the first 1.5 s ${peak.toFixed(2)} px, the steady largest (last 3 s before) ${steady.toFixed(2)} px: ${(peak/steady).toFixed(2)} times (2 or less), no jump`,peak<=2*steady)}
      prevTail=steps.filter(s=>s.t>=secs-3);
      /* the animation's own facts */
      if(sim==='gasBox'&&st==='mix/play'){const W=rms.slice(2,32),he=W.reduce((s,w)=>s+(w.He||0),0)/W.length,n2=W.reduce((s,w)=>s+(w.N2||0),0)/W.length;extra.mixRatio=he/n2;
        ok(`gasBox mix/play: the He : N₂ rms ratio, averaged over 30 s (2 s to 32 s), ${(he/n2).toFixed(3)} (2.65 within 5%); He ${he.toFixed(1)} px/s, N₂ ${n2.toFixed(1)} px/s`,Math.abs(he/n2-2.65)<=.05*2.65)}
      /* the wall-hit marks over the whole run (brief 01a F1): the least clearance from a disc, from the wall and from the panel's border
         over every paint; the marks seen (opacity over 0.5) every 0.5 s over the first 20 s */
      if(sim==='gasBox'&&(st==='hits'||st==='sum')){const mn=f=>{const v=lv.map(e=>e[f]).filter(v=>v!=null);return v.length?Math.round(Math.min(...v)*10)/10:null};
        const seen=[];for(let t=.5;t<=20+1e-9;t+=.5){const e=lv.find(e=>e.c-t0>=t-1e-9);if(e)seen.push(e.marksVisible)}
        (extra.markGap=extra.markGap||{})[st]={disc:mn('markGap'),wall:mn('markWall'),panel:mn('markPanel'),paints:lv.filter(e=>e.marks>0).length,
          seen:{mean:Math.round(seen.reduce((a,v)=>a+v,0)/seen.length*10)/10,min:Math.min(...seen),max:Math.max(...seen),n:seen.length,values:seen}}}
      /* the real gas's chip (brief 01a F2): the mean over each whole second of the chain's time, so it changes only at a whole second;
         in the chain's first second it is the count of the moment; each value near the mean of the paints' counts in the second before */
      if(sim==='realGas'){const sec=e=>Math.floor(e.tf+1e-6);let changes=0,offSec=0,first=0,firstBad=0,far=0;
        /* in the chain's first second the chip follows the count of the moment, so a change there is not counted */
        for(let j=1;j<lv.length;j++){const a=lv[j-1],e=lv[j];if(a.tf<1-1e-6)continue;if(e.touchingShown!==a.touchingShown){changes++;if(sec(e)===sec(a))offSec++}}
        if(n===0)lv.filter(e=>e.tf<1-1e-6).forEach(e=>{first++;if(e.touchingShown!==e.touching)firstBad++});
        lv.filter(e=>e.tf>=1).forEach(e=>{const w=lv.filter(q=>sec(q)===sec(e)-1);if(w.length){const m=w.reduce((a,q)=>a+q.touching,0)/w.length;if(Math.abs(e.touchingShown-m)>1)far++}});
        const shown=[];for(let t=.5;t<=20+1e-9;t+=.5){const e=lv.find(e=>e.c-t0>=t-1e-9);if(e)shown.push(e.touchingShown)}
        (extra.counter=extra.counter||{})[st]={changes,offSec,first,firstBad,far,secs:Math.round(lv[lv.length-1].tf-lv[0].tf),shown}}
      if(sim==='path'&&st==='count'){const a=lv[0],b=lv[lv.length-1],pl=runs.find(r=>r.sim==='path'&&r.stage==='play');
        const dc=b.count-a.count,dk=b.colls-a.colls,dw=b.walls0-a.walls0;extra.path={count:b.count,colls:dk,walls:dw};
        ok(`path count: the counter rose ${dc} in ${secs} s with the ringed molecule's disc-disc collisions (${dk}); its ${dw} wall bounces in that time not counted; on play no counter is drawn`,
          dc===dk&&dc>0&&dw>0&&!metas['path:play'].counter&&!(metas['path:play'].cur||{}).count)}
      if(sim==='diffuse'){const cnt=s=>{const e=lv.find(e=>e.c-t0>=s);return e?e.right:null},first3=lv.find(e=>e.right>2);
        (extra.diffuse=extra.diffuse||{})[st]={at5:cnt(5),at10:cnt(10),at20:cnt(20),at40:cnt(40),max120:Math.max(...lv.filter(e=>e.c-t0<=120).map(e=>e.right)),firstOver2:first3?Math.round((first3.c-t0)*10)/10:null}}
      if(sim==='realGas'){const tc=lv.filter(e=>e.c-t0>=20).map(e=>e.touching);(extra.real=extra.real||{})[st]={avg:tc.reduce((s,v)=>s+v,0)/tc.length,min:Math.min(...tc),max:Math.max(...tc),
          wallEnd:Math.round(lv[lv.length-1].box[2]*10)/10}}
      if(sim==='hockey'||sim==='room'){}
    }}
  /* the diffusion box, the real gas, the marks */
  const DF=extra.diffuse;
  ok(`diffuse play: scent in the right half ${DF.play.max120} at most over the first 120 s (2 or fewer; it first passes 2 at ${DF.play.firstOver2} s); with air ${['at5','at10','at20','at40'].map(k=>DF.play[k]).join(', ')} and without ${['at5','at10','at20','at40'].map(k=>DF.noair[k]).join(', ')} at 5, 10, 20 and 40 s: faster without air`,
    DF.play.max120<=2&&['at5','at10','at20','at40'].every(k=>DF.noair[k]>=DF.play[k])&&['at10','at20','at40'].some(k=>DF.noair[k]>DF.play[k]));
  const RG=extra.real;
  ok(`realGas: molecules touching a neighbor after 20 s, on average: room ${RG.room.avg.toFixed(1)}, squeeze ${RG.squeeze.avg.toFixed(1)}, cold ${RG.cold.avg.toFixed(1)}, stick ${RG.stick.avg.toFixed(1)} (of 12; stick at least twice room and cold, and 8 or more)`,
    RG.stick.avg>=8&&RG.stick.avg>=2*Math.max(RG.room.avg,RG.cold.avg),RG);
  const sq=runs.find(r=>r.sim==='realGas'&&r.stage==='squeeze');
  ok(`realGas squeeze never jams: the wall reaches a third of the box (${RG.squeeze.wallEnd} px, a third of 696 is 232), least gap ${sq.gap} px, no molecule past the wall (${sq.outside} px)`,Math.abs(RG.squeeze.wallEnd-232)<=.5&&sq.gap>=0&&sq.outside<=1e-6);
  const MG=extra.markGap||{};
  ok(`gasBox: every wall mark 3 px or more from every disc's edge and from the wall, and 12 px or more inside the panel, over every paint of the 60 s runs (least: ${['hits','sum'].map(k=>k+' disc '+(MG[k]||{}).disc+', wall '+(MG[k]||{}).wall+', panel '+(MG[k]||{}).panel+' px').join('; ')}); marks seen (opacity over 0.5) every 0.5 s over 20 s: ${['hits','sum'].map(k=>k+' mean '+((MG[k]||{}).seen||{}).mean+', '+((MG[k]||{}).seen||{}).min+' to '+((MG[k]||{}).seen||{}).max).join('; ')}`,
    ['hits','sum'].every(k=>MG[k]&&MG[k].paints>0&&MG[k].disc>=3&&MG[k].wall>=3&&MG[k].panel>=12),MG);
  const CQ=extra.counter||{};
  ok(`realGas: the chip's count is the mean over each second: it changes only at a whole second of the chain's time (${['room','squeeze','cold','stick'].map(k=>k+' '+(CQ[k]||{}).changes+' changes in '+(CQ[k]||{}).secs+' s').join(', ')}), shows the count of the moment in the chain's first second (${(CQ.room||{}).first} paints), and each value within 1 of the paints' mean in the second before`,
    ['room','squeeze','cold','stick'].every(k=>CQ[k]&&CQ[k].offSec===0&&CQ[k].far===0&&CQ[k].changes<=CQ[k].secs+1)&&CQ.room.first>0&&CQ.room.firstBad===0,CQ);
  /* Back to a rest twin restores its picture exactly: the rest picture, the live stage 3 s, the rest twin again */
  for(const [sim,rest,live] of CHAINS){const x=first(sim,live[0]);
    const pic=()=>cp.evaluate(id=>document.getElementById(id).querySelector('canvas').toDataURL(),x.host);
    await cp.evaluate(([i,id,rest])=>{Deck.go(i,0);Deck.sims[id].set(rest,true)},[x.i,x.host,rest]);await cp.clock.runFor(300);const a=await pic();
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st),[x.host,live[live.length-1]]);await cp.clock.runFor(3000);
    await cp.evaluate(([id,st])=>Deck.sims[id].set(st,true),[x.host,rest]);await cp.clock.runFor(300);const b=await pic();
    ok(`${sim} ${live[live.length-1]} → Back to ${rest}: the rest picture exactly`,a===b)}
  await ctx.close();
  /* ===== motion on, real time: every change to a stage that is not live (tweens and plays) ===== */
  const mo=await L.open({browser,init:instrument});await mo.page.evaluate(F.PANEL71);const glides=[];
  const PLAYS={'room:fly':[2900,3300],'syringes:push':[1900,2300]};
  for(const sim of Object.keys(F.ORDER)){const order=F.ORDER[sim];
    for(let n=1;n<order.length;n++){const st=order[n],prev=order[n-1];if(F.LIVE[sim].includes(st))continue;const x=first(sim,st);
      const start=()=>mo.page.evaluate(([i,id,prev,st])=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
        return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__g={t0:performance.now(),id};m.set(st);res()})))},[x.i,x.host,prev,st]);
      await start();
      const total=await mo.page.evaluate(()=>new Promise(res=>{const h=document.getElementById(window.__g.id),t0=window.__g.t0;
        let last=t0,pb=h.__boxes;const step=()=>{const now=performance.now();if(h.__boxes!==pb){pb=h.__boxes;last=now}if(now-last>450||now-t0>20000)res(Math.round(last-t0));else requestAnimationFrame(step)};requestAnimationFrame(step)}));
      const g={sim,from:prev,to:st,ms:total,moments:[],ease:null};
      if(total>=100){await start();
        for(const q of [.2,.4,.6,.75,.9]){const t=await mo.page.evaluate(ms=>new Promise(res=>{const step=()=>{const e=performance.now()-window.__g.t0;if(e>=ms)res(Math.round(e));else requestAnimationFrame(step)};step()}),q*total);
          const o=await overlap(mo.page),v=await mo.page.evaluate(id=>{const m=Deck.sims[id];return {panel:window.__panel71(id),font:m.minFont,out:m.outText}},x.host);
          g.moments.push({at:t,hits:o.hits.map(h=>h.a+' ∩ '+h.b),panel:v.panel.min,font:v.font,out:v.out})}}
      /* a play's eased ends: its moving part sampled every frame; the speed over the first and the last 8% of the play a third of
         the mean or less */
      if(PLAYS[sim+':'+st]){const sm=await mo.page.evaluate(([i,id,prev,st])=>new Promise(res=>{Deck.go(i,0);const m=Deck.sims[id];m.set(prev,true);
          requestAnimationFrame(()=>{const t0=performance.now(),S=[];m.set(st);const f=()=>{const c=m.meta().cur||{},v=st==='fly'?(c.mol?c.mol[0]:null):c.airTravel;S.push([performance.now()-t0,v]);
            if(performance.now()-t0<3600)requestAnimationFrame(f);else res(S)};requestAnimationFrame(f)})}),[x.i,x.host,prev,st]);
        const S=sm.filter(s=>s[1]!=null),T=S[S.length-1][0],v0=S[0][1],v1=S[S.length-1][1],dur=total,sp=(a,b)=>{const A=S.filter(s=>s[0]>=a&&s[0]<=b);return A.length>1?Math.abs(A[A.length-1][1]-A[0][1])/(A[A.length-1][0]-A[0][0]):0};
        const mean=Math.abs(v1-v0)/dur,s0=sp(0,.08*dur),s1=sp(.92*dur,dur);g.ease={mean:Math.round(mean*1e3*10)/10,start:Math.round(s0*1e3*10)/10,end:Math.round(s1*1e3*10)/10}}
      glides.push(g)}}
  const moving=glides.filter(g=>g.moments.length),good=m=>!m.hits.length&&m.panel!=null&&m.panel>=12&&(m.font>=36||m.font==null)&&m.out===0;
  moving.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to} with motion on (${g.ms} ms), at ${g.moments.map(m=>m.at).join(', ')} ms: overlaps ${g.moments.map(m=>m.hits.length).join(', ')}, closest to the panel's border ${Math.min(...g.moments.map(m=>m.panel))} px, smallest label ${Math.min(...g.moments.map(m=>m.font==null?99:m.font))} px, text cut ${g.moments.reduce((b,m)=>b+m.out,0)}`,g.moments.every(good),g.moments.filter(m=>!good(m))));
  const pl=glides.filter(g=>PLAYS[g.sim+':'+g.to]),tw=moving.filter(g=>!PLAYS[g.sim+':'+g.to]);
  pl.forEach(g=>ok(`${g.sim} ${g.from} → ${g.to}: a scripted play of ${g.ms} ms (2 to 3 s) with eased ends: ${g.ease.start} and ${g.ease.end} px/s over its first and last 8% against a mean of ${g.ease.mean} px/s (a third or less)`,
    g.ms>=PLAYS[g.sim+':'+g.to][0]&&g.ms<=PLAYS[g.sim+':'+g.to][1]&&g.ease&&g.ease.start<=g.ease.mean/3&&g.ease.end<=g.ease.mean/3,g.ease));
  ok(`every other change to a stage at rest measured: ${tw.length} tweens of ${Math.min(...tw.map(g=>g.ms))} to ${Math.max(...tw.map(g=>g.ms))} ms (to the last paint); at once: ${glides.filter(g=>!g.moments.length).map(g=>g.sim+' '+g.from+' → '+g.to).join(', ')||'none'}`,
    tw.every(g=>g.ms>=450&&g.ms<=1200),glides.map(g=>g.sim+' '+g.from+' → '+g.to+' '+g.ms));
  await mo.page.context().close();errors.push(...mo.errors);
  const stages=Object.keys(seen);
  ok(`every stage of section 4 has a scratch slide (45 stages: hockey 4, room 4, gasBox 12, syringes 3, spacing 2, speedChart 4, path 3, diffuse 4, realGas 5, rootChart 4; ${list.length} slides)`,stages.length===45&&F.STAGES.length===45,{slides:list.length,stages:stages.length});
  ok(`live stages as brief A1 lists them (${Object.entries(metas).filter(([k,m])=>m.live).map(([k])=>k).join(', ')})`,Object.entries(metas).every(([k,m])=>{const [sim,st]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)];return !!m.live===F.LIVE[sim].includes(st)}));
  ok('no console errors',!errors.length,errors);
  /* the slowdowns and the captions per stage (reported) */
  const slows={};Object.entries(metas).forEach(([k,m])=>{if(m.slowText)slows[k]=m.slowText+' (screen rms '+m.screenRmsMax+' px/s)'});
  L.save('scratch-check-71.json',{res,floors,runs,opens,changes,glides,contrast:CT,extra,slowdowns:slows,captions:capTable,arithmetic:AR,reducedMotion:RMS});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  runs.forEach(r=>console.log(`  run ${r.sim} ${r.stage}: ${r.secs} s, ${r.frames} paints, gap ${r.gap}, outside ${r.outside}, rms max ${r.rmsMax}, overlaps ${r.overlaps}`));
  opens.forEach(o=>console.log(`  open ${o.sim} ${o.from} → ${o.to}: ${o.d150&&o.d150.toFixed(2)} px at 150 ms; ${o.m1100.toFixed(2)} / ${o.m3000.toFixed(2)} px a frame at 1.1 / 3 s`));
  changes.forEach(c=>console.log(`  change ${c.sim} ${c.from} → ${c.to}: peak ${c.peak.toFixed(2)} px, steady ${c.steady.toFixed(2)} px`));
  glides.forEach(g=>console.log(`  glide ${g.sim} ${g.from} → ${g.to}: ${g.ms} ms${g.ease?' eased '+JSON.stringify(g.ease):''}`));
  console.log('  diffuse '+JSON.stringify(extra.diffuse));console.log('  realGas '+JSON.stringify(extra.real));console.log('  path '+JSON.stringify(extra.path)+' mix ratio '+(extra.mixRatio||0).toFixed(3)+' marks '+JSON.stringify(Object.fromEntries(Object.entries(extra.markGap||{}).map(([k,v])=>[k,Object.assign({},v,{seen:Object.assign({},v.seen,{values:v.seen.values.join(',')})})]))));
  console.log('  counter '+JSON.stringify(Object.fromEntries(Object.entries(extra.counter||{}).map(([k,v])=>[k,Object.assign({},v,{shown:v.shown.join(',')})]))));
  Object.entries(slows).forEach(([k,v])=>console.log(`  slowdown ${k}: ${v}`));
  Object.entries(CT).forEach(([k,v])=>console.log(`  contrast ${k}: `+Object.entries(v).map(([a,b])=>a+' '+b.toFixed(2)).join('; ')));
  const n=res.filter(r=>!r.pass).length;console.log(`scratch-check 7.1: ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
