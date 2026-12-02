// Lesson 5.5: the zoom sub-units enclose what they draw (brief 01a item 3). Run by zoomchecks.js (inside the zoom audit) as
// "node zoomparts.js <theme>" with DECK and OUT from the environment; writes OUT/zoomparts-<theme>.json and, with ZP_SHEET unset or 1,
// the zoomparts sheet OUT/zoomparts-<theme>-<n>.jpg.
//  (a) On every frame that shows an animation: every label and shape box the painter records (layout.js's instrument: text, chem,
//      fit and badge labels; circle, rrect, electron and badge shapes, the panel's own background excepted) whose centre lies inside
//      a sub-unit's box (units(), host px) lies wholly inside that box, 2 px tolerance.
//  (b) On the same frames, each sub-unit zoomed through the Blank cycle and settled: every box of (a) for that unit lies inside the
//      visible area: the clip the runtime puts on the zoomed host (the unit's rect and its pad), the slide, and above the footer.
//      A neighbour's box (centre outside the unit) that the clip cuts is allowed (the runtime does not mask neighbours): counted
//      and listed ("sliced neighbours").
//  Sheet: every sub-unit of every placed animation instance (slide and stage), zoomed, on the last frame where that instance is on
//  screen, captioned with the slide, the frame and the unit's name.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const theme=process.argv[2]||'light',TOL=2,SHEET=process.env.ZP_SHEET!=='0';
(async()=>{
  const {browser,page,errors}=await L.open({theme,reduced:true,init:instrument,viewport:{width:1366,height:768}});
  await page.setViewportSize({width:1920,height:1080});await L.wait(page,350);
  const dir=L.ensure(L.OUT+'/zoomparts-'+theme);fs.readdirSync(dir).forEach(f=>fs.unlinkSync(dir+'/'+f));
  /* the animation slides: per frame the stage of the slide's animation, and whether the host shows */
  const map=await page.evaluate(()=>Deck.slides.map((S,s)=>{const h=S.el.querySelector('.sim[data-sim]');if(!h)return null;let cur=null;
    return {s,sid:S.id,host:h.id,sim:h.dataset.sim,stages:S.frames.map(fr=>{fr.stage.forEach(x=>{if(x.sim===h.id)cur=x.s});return cur})}}).filter(Boolean));
  /* the last frame of each placed instance (slide, stage) */
  const lastOf=new Map();map.forEach(r=>r.stages.forEach((st,f)=>{if(st)lastOf.set(r.sid+':'+st,f)}));
  const shotFrames=new Set([...lastOf.entries()].map(([k,f])=>k.split(':')[0]+':'+f));
  const rest=()=>page.waitForFunction(()=>!document.getAnimations().some(a=>a.playState==='running'&&/transform|clip/.test(a.transitionProperty||'')),null,{timeout:3000}).then(()=>true,()=>false);
  const raf=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const A=[],B=[],sliced=[],shots=[];let frames=0,units=0,boxesA=0,zooms=0,boxesB=0;
  for(const r of map)for(let f=0;f<r.stages.length;f++){if(!r.stages[f])continue;
    if((await L.state(page)).zoom){await page.keyboard.press('Escape');await L.wait(page,200)}
    await page.evaluate(([s,f])=>Deck.go(s,f),[r.s,f]);await L.wait(page,140);await raf();
    /* (a) in host px, at rest */
    const a=await page.evaluate(([host,tol])=>{const m=Deck.sims[host],h=m.host,B=h.__boxes||{labels:[],shapes:[]},U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8);
      const W=h.offsetWidth,H=h.offsetHeight;
      /* the panel: the background rrect drawn first at (3, 3), the size of the room */
      const all=B.labels.map(l=>({t:'label',kind:l.kind,text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1,scene:l.scene}))
        .concat(B.shapes.filter(q=>!(q.kind==='rrect'&&q.x0<6&&q.y0<6&&(q.x1-q.x0)>W*.4&&(q.y1-q.y0)>H*.4)).map(q=>({t:'shape',kind:q.kind,text:'',x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1,scene:q.scene})));
      const res=U.map(u=>{const own=all.filter(b=>{const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;return cx>u.x&&cx<u.x+u.w&&cy>u.y&&cy<u.y+u.h});
        const bad=own.filter(b=>b.x0<u.x-tol||b.y0<u.y-tol||b.x1>u.x+u.w+tol||b.y1>u.y+u.h+tol).map(b=>({kind:b.kind,text:b.text,box:[b.x0,b.y0,b.x1,b.y1].map(v=>Math.round(v)),
          out:Math.round(Math.max(u.x-b.x0,u.y-b.y0,b.x1-u.x-u.w,b.y1-u.y-u.h))}));
        return {label:u.label,rect:[u.x,u.y,u.w,u.h].map(v=>Math.round(v)),own:own.length,bad}});
      return {stage:m.get(),W,H,n:all.length,res}},[r.host,TOL]);
    frames++;
    a.res.forEach(u=>{units++;boxesA+=u.own;if(u.bad.length)A.push({slide:r.s+1,f,stage:a.stage,unit:u.label,rect:u.rect,bad:u.bad})});
    /* (b) every sub-unit zoomed through the Blank cycle */
    const Z=await page.evaluate(()=>Deck.zoomUnits());const want=a.res.map(u=>u.label);
    const doShot=SHEET&&shotFrames.has(r.sid+':'+f);
    for(let i=0;i<Z.length;i++){await page.keyboard.press('.');await L.wait(page,i?80:460);await rest();await raf(); /* the press after the first waits 400 ms: a second press within it blanks */
      const z=Z[i];if(z.kind!=='part'||z.id!==r.host)continue;
      const b=await page.evaluate(([host,label,rect,tol])=>{const m=Deck.sims[host],h=m.host,st=Deck.state();
        if(!st.zoom||st.zoomKind!=='part')return {err:'not zoomed on a part'};
        const u=(m.units()||[]).find(x=>!x.el&&x.label===label&&Math.abs(x.x-rect.x)<2&&Math.abs(x.y-rect.y)<2);if(!u)return {err:'unit not found: '+label};
        const hr=h.getBoundingClientRect(),W=h.offsetWidth,H=h.offsetHeight,s=hr.width/W;
        const cp=(h.style.clipPath||'').match(/inset\(([-\d.]+)px ([-\d.]+)px ([-\d.]+)px ([-\d.]+)px/);
        const clip=cp?{x0:+cp[4],y0:+cp[1],x1:W-cp[2],y1:H-cp[3]}:{x0:0,y0:0,x1:W,y1:H};
        const sr=document.querySelector('.slide.current').getBoundingClientRect(),ft=document.getElementById('foot').getBoundingClientRect().top,k=sr.width/1600;
        const Bx=h.__boxes||{labels:[],shapes:[]};
        const all=Bx.labels.map(l=>({kind:l.kind,text:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1}))
          .concat(Bx.shapes.filter(q=>!(q.kind==='rrect'&&q.x0<6&&q.y0<6&&(q.x1-q.x0)>W*.4&&(q.y1-q.y0)>H*.4)).map(q=>({kind:q.kind,text:'',x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1})));
        const scr=b=>({l:hr.left+b.x0*s,t:hr.top+b.y0*s,r:hr.left+b.x1*s,b:hr.top+b.y1*s});
        const own=[],bad=[],cut=[];
        all.forEach(b=>{const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,mine=cx>u.x&&cx<u.x+u.w&&cy>u.y&&cy<u.y+u.h,q=scr(b),t=tol*k;
          if(mine){own.push(b);const why=[];
            if(b.x0<clip.x0-tol||b.y0<clip.y0-tol||b.x1>clip.x1+tol||b.y1>clip.y1+tol)why.push('outside the clip');
            if(q.l<sr.left-t||q.t<sr.top-t||q.r>sr.right+t||q.b>sr.bottom+t)why.push('outside the slide');
            if(q.b>ft+t)why.push('below the footer top');
            if(why.length)bad.push({kind:b.kind,text:b.text,why:why.join(', ')})}
          else{const ix=Math.min(b.x1,clip.x1)-Math.max(b.x0,clip.x0),iy=Math.min(b.y1,clip.y1)-Math.max(b.y0,clip.y0);
            const inside=b.x0>=clip.x0-tol&&b.y0>=clip.y0-tol&&b.x1<=clip.x1+tol&&b.y1<=clip.y1+tol;
            if(ix>tol&&iy>tol&&!inside)cut.push({kind:b.kind,text:b.text})}});
        return {z:st.zoomScale,own:own.length,bad,cut,clip:[clip.x0,clip.y0,clip.x1,clip.y1].map(v=>Math.round(v)),slide:[sr.left,sr.top,sr.right,sr.bottom].map(v=>Math.round(v)),foot:Math.round(ft)}},
        [r.host,z.label,z.rect,TOL]);
      zooms++;
      if(b.err){B.push({slide:r.s+1,f,unit:z.label,bad:[{why:b.err}]});continue}
      boxesB+=b.own;if(b.bad.length)B.push({slide:r.s+1,f,stage:a.stage,unit:z.label,z:b.z,bad:b.bad});
      b.cut.forEach(c=>sliced.push({slide:r.s+1,f,stage:a.stage,unit:z.label,kind:c.kind,text:c.text}));
      if(doShot&&lastOf.get(r.sid+':'+a.stage)===f){const file=`${String(shots.length).padStart(4,'0')}-s${r.s+1}f${f}.jpg`;
        const sr=await page.evaluate(()=>{const q=document.getElementById('stage').getBoundingClientRect();return {x:q.left,y:q.top,width:q.width,height:q.height}});
        await page.screenshot({path:dir+'/'+file,type:'jpeg',quality:70,clip:sr});shots.push({file,slide:r.s+1,f,stage:a.stage,unit:z.label,z:+b.z.toFixed(2)})}}
    await page.keyboard.press('.');await L.wait(page,120);await rest();
    const st=await L.state(page);if(st.zoom)await page.keyboard.press('Escape')}
  /* the instances on the sheet: every placed instance must have its sub-units shot */
  const missing=[...lastOf.keys()].filter(k=>{const [sid,st]=[k.slice(0,3),k.slice(4)];return !shots.some(x=>'s'+String(x.slide).padStart(2,'0')===sid&&x.stage===st)});
  let sheets=[];
  if(SHEET&&shots.length){const COLS=5,CW=360,CH=203,per=COLS*9,groups=[];for(let i=0;i<shots.length;i+=per)groups.push(shots.slice(i,i+per));
    fs.readdirSync(L.OUT).filter(f=>f.startsWith('zoomparts-'+theme+'-')&&f.endsWith('.jpg')).forEach(f=>fs.unlinkSync(L.OUT+'/'+f));
    const sp=await browser.newPage({viewport:{width:COLS*(CW+10)+30,height:800}});
    for(let n=0;n<groups.length;n++){const cells=groups[n].map(x=>`<figure><img src="file://${dir}/${x.file}"><figcaption><b>s${x.slide}f${x.f}</b> ${x.stage} · ${String(x.unit).replace(/</g,'&lt;')}</figcaption></figure>`).join('');
      fs.writeFileSync(dir+'/sheet.html',`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:12px;background:${theme==='dark'?'#222':'#ccc'};font:13px system-ui}h1{font-size:16px;margin:0 0 8px;color:${theme==='dark'?'#eee':'#111'}}
        .g{display:grid;grid-template-columns:repeat(${COLS},${CW}px);gap:8px 10px}figure{margin:0;background:#fff;padding:2px}img{width:${CW-4}px;height:${CH}px;display:block;border:1px solid #999}figcaption{padding:2px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}</style>
        <h1>${path.basename(L.DECK)} · zoomparts, ${theme} theme · every sub-unit of every placed animation instance, zoomed, on the instance's last frame · part ${n+1} of ${groups.length}</h1><div class="g">${cells}</div>`);
      await sp.goto('file://'+dir+'/sheet.html');await sp.waitForTimeout(600);const name=`zoomparts-${theme}-${n+1}.jpg`;
      await sp.screenshot({path:L.OUT+'/'+name,fullPage:true,type:'jpeg',quality:62});sheets.push(name+' ('+groups[n].length+' shots, '+Math.round(fs.statSync(L.OUT+'/'+name).size/1024)+' KB)')}
    await sp.close()}
  const out={theme,frames,units,boxesA,failsA:A,zooms,boxesB,failsB:B,sliced,instances:lastOf.size,shots:shots.length,missing,sheets,errors};
  L.save('zoomparts-'+theme+'.json',out);
  console.log(`zoomparts ${theme}: (a) ${frames} frames, ${units} sub-unit boxes, ${boxesA} painter boxes inside them, ${A.length} sub-units cut their own boxes; (b) ${zooms} zoomed sub-units, ${boxesB} own boxes, ${B.length} outside the visible area; sliced neighbours ${sliced.length}; sheet ${shots.length} shots of ${lastOf.size} instances${missing.length?' (missing '+missing.join(', ')+')':''}; ${sheets.join(', ')}`);
  A.slice(0,60).forEach(x=>console.log(`  (a) s${x.slide}f${x.f} ${x.stage} "${x.unit}" ${JSON.stringify(x.rect)}: `+x.bad.map(b=>`${b.kind} "${b.text}" ${JSON.stringify(b.box)} out ${b.out}`).join('; ')));
  B.slice(0,60).forEach(x=>console.log(`  (b) s${x.slide}f${x.f} ${x.stage||''} "${x.unit}": `+x.bad.map(b=>`${b.kind||''} "${b.text||''}" ${b.why}`).join('; ')));
  await browser.close();process.exitCode=(A.length||B.length||errors.length||missing.length)?1:0;
})();
