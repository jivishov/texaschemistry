// measure.js deck: per placed stage (first frame that shows it), reduced motion: insideCheck's closest margin to the panel (minM),
// closest padding in a box (minP), row centre-line gap, the number of failures; then named measurements for the brief's items
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const K='/home/user/texaschemistry/tools/slides-kit';const {insideCheck}=require(K+'/parts/lessons/5-2/facts');const {instrument}=require(K+'/audits/layout');
const R=v=>v==null?null:Math.round(v*10)/10;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();
  await page.addInitScript(instrument);await page.goto('file://'+process.argv[2]);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(500);
  const fr=await page.evaluate(()=>{const out=[],seen=new Set();Deck.slides.forEach((S,s)=>S.frames.forEach((x,f)=>{Deck.go(s,f);S.el.querySelectorAll('.sim[data-sim]').forEach(h=>{const m=Deck.sims[h.id];const k=s+'|'+m.get();if(seen.has(k))return;seen.add(k);
    m.redraw();out.push({s:s+1,f,sim:h.dataset.sim,stage:m.get(),ins:m.meta().inside,boxes:h.__boxes,w:h.clientWidth,h:h.clientHeight})})}));return out});
  const P=(x)=>x.ins&&x.ins.panel;
  fr.forEach(x=>{const c=insideCheck(x.ins,x.boxes);console.log(`s${x.s}f${x.f} ${x.sim} ${x.stage}: minM ${c.minM}, minP ${c.minP}${c.rows?', row '+c.rowMax:''}, failures ${c.fails.length}`)});
  const get=(s,st)=>fr.find(x=>x.s===s&&x.stage===st);const inner=(a,p)=>({left:R(a.x0-p.x0),top:R(a.y0-p.y0),right:R(p.x1-a.x1),bottom:R(p.y1-a.y1)});
  const items=(x,pred)=>[...x.boxes.labels.map(l=>Object.assign({t:'label',text:l.text},l)),...x.boxes.shapes.map(s=>Object.assign({t:s.kind},s))].filter(pred);
  console.log('\n## named measurements');
  {const x=get(17,'H2O/given'),p=P(x),st=x.ins.boxes.filter(q=>q.kind==='station');
    st.forEach(q=>{const o={x0:q.x0-q.lw/2,y0:q.y0-q.lw/2,x1:q.x1+q.lw/2,y1:q.y1+q.lw/2};console.log(`s17 stations: "${q.name}" path ${q.x0}..${q.x1} x ${q.y0}..${q.y1}, outer edge from the panel border ${JSON.stringify(inner(o,p))}`)});
    console.log(`s17 stations: gaps between paths ${R(st[1].x0-st[0].x1)}, ${R(st[2].x0-st[1].x1)}`);
    x.ins.rows.forEach(r=>{const q=st.find(b=>b.name===r.box);console.log(`s17 row "${r.box}": icon ${JSON.stringify(inner(r.icon,q))} inside the station, word ${JSON.stringify(inner(r.word,q))}, centre lines ${R(Math.abs((r.icon.y0+r.icon.y1)/2-(r.word.y0+r.word.y1)/2))} px apart, icon-word gap ${R(r.word.x0-r.icon.x1)}`)});
    const ch=x.ins.boxes.filter(q=>q.kind==='chip');ch.forEach(q=>{const s=st.find(b=>q.x0>=b.x0&&q.x1<=b.x1&&q.y0>=b.y0&&q.y1<=b.y1);if(s)console.log(`s17 chip "${q.name}" in "${s.name}": ${JSON.stringify(inner({x0:q.x0-1.5,y0:q.y0-1.5,x1:q.x1+1.5,y1:q.y1+1.5},s))}`)});
    x.ins.marks.forEach(m=>console.log(`s17 mark "${m.name}": y ${m.y0}..${m.y1}; the stations' outer bottom ${R(st[0].y1+2)}`));
    items(x,l=>l.t==='label'&&/molar mass \(g|10\^/.test(l.text)).forEach(l=>console.log(`s17 label "${l.text}": ${JSON.stringify(inner(l,p))} from the panel border`))}
  {const x=get(19,'glu/result');if(x){const st=x.ins.boxes.filter(q=>q.kind==='station');console.log(`s19 (host ${x.w} x ${x.h}) stations: widths ${st.map(q=>R(q.x1-q.x0)).join(', ')}; ${x.ins.rows.map(r=>r.box+' centre lines '+R(Math.abs((r.icon.y0+r.icon.y1)/2-(r.word.y0+r.word.y1)/2))).join('; ')}`)}}
  {const x=get(9,'glu/formula'),p=P(x),c=x.ins.boxes.find(q=>q.kind==='card');console.log(`s9 card path ${c.x0}..${c.x1} x ${c.y0}..${c.y1}, outer edge from the panel ${JSON.stringify(inner({x0:c.x0-1.5,y0:c.y0-1.5,x1:c.x1+1.5,y1:c.y1+1.5},p))}`);
    items(x,s=>s.t==='circle').forEach(s=>console.log(`s9 ring (r ${R((s.x1-s.x0)/2)}): ${JSON.stringify(inner(s,c))} inside the card`));
    items(x,l=>l.t==='label'&&/glucose/.test(l.text)).forEach(l=>console.log(`s9 label "${l.text}": ${JSON.stringify(inner(l,c))} inside the card`));
    const hd=items(x,l=>l.t==='label'&&/atomic/.test(l.text))[0];if(hd)console.log(`s9 table header "× atomic" top ${R(hd.y0)}, the card's outer bottom ${R(c.y1+1.5)}: gap ${R(hd.y0-c.y1-1.5)}`)}
  for(const st of ['count','mass']){const x=get(12,st),p=P(x);const ch=items(x,s=>s.t==='rrect'&&s.y1-s.y0<80&&s.x1-s.x0<400);const top=Math.min(...ch.map(s=>s.y0));
    const nm=items(x,l=>l.t==='label'&&/^(copper|aluminum|sodium chloride|sucrose|water)$/.test(l.text));
    console.log(`s12 ${st} (host ${x.w} x ${x.h}, panel ${JSON.stringify(p)}): chips' top ${R(top)} (${R(top-p.y0)} from the panel border); names bottom ${R(Math.max(...nm.map(l=>l.y1)))} (${R(p.y1-Math.max(...nm.map(l=>l.y1)))} from the border); marks ${x.ins.marks.map(m=>m.name+' '+JSON.stringify(inner(m,p))).join('; ')}`);
    items(x,l=>l.t==='label'&&/drawn at true/.test(l.text)).forEach(l=>console.log(`s12 ${st} "drawn at true relative size": ${JSON.stringify(inner(l,p))}`))}
  for(const [f,st] of [[3,'atoms'],[5,'hop'],[6,'mass']]){const x=get(11,st),p=P(x),A=items(x,s=>s.t!=='label'||true);
    const u={x0:Math.min(...A.map(a=>a.x0)),y0:Math.min(...A.map(a=>a.y0)),x1:Math.max(...A.map(a=>a.x1)),y1:Math.max(...A.map(a=>a.y1))};
    const card=items(x,s=>s.t==='rrect'&&s.x1-s.x0>600&&s.x0>5);console.log(`s11 ${st}: inner card ${card.length?JSON.stringify(inner(card[0],p))+' from the panel border':'none'}; everything drawn (no card) from the panel border ${JSON.stringify(inner(items(x,s=>!(s.t==='rrect'&&s.x1-s.x0>600)).reduce((a,b)=>({x0:Math.min(a.x0,b.x0),y0:Math.min(a.y0,b.y0),x1:Math.max(a.x1,b.x1),y1:Math.max(a.y1,b.y1)}),{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}),p))}`)}
  await b.close()})();
