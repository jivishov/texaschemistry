// Chemistry audit of Lesson 7.3 as placed in the deck (brief 01 V2; plan section 10 item 2), in 7.1's pattern. facts.js recomputes every
// fact from the reading's own data (unit7/reading-7-3.html: the syringe model's VOLS, TUBE, P0 and NOISE, the chip bag's BAG, PLACES and
// the copied atm(), SP.N2, the worked examples' printed values) with its own readings, products, 1/V values, least-squares fits, tube
// shares, Boyle's-law answers, gauge arithmetic, J-tube lengths and bag volumes and pressures. Here, on every frame that shows an
// animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room.
// Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own stages
// (by slide, host, stage and room); all 37 stages placed, each animation's stages in the plan's order. The reading's own
// U2.syringeSim.READ, U2.U7.atm with PLACES and U2.gas.solve, run in its page, against facts.js; every printed value of the lesson
// sheet, and every number the slides print or draw, recomputed. No "STP", "Charles", "Gay-Lussac", "PV = nRT", "ideal gas law",
// "adiabatic", "mole" or "moles" (whole words) and no ellipsis (slides, feedback, canvas and notes); every canvas sentence 14 words or
// fewer. A prediction before every outcome it asks about, its outcome on no earlier frame of the deck and not on its own frame (canvas
// and DOM), no cue naming it while it is open; the check frames alone with no answer, the answer frames with theirs, and no answer
// picture before its answer frame (plan section 10 item 2: no rule card or "Less room, more hits." before slide 6's answer, no P × V
// before slide 7's, no rule card, 1/V axis or line before slide 8's, no tube label or corrected product before slide 9's, no pour
// before slide 10's, no 250 before slide 11's, no absolute-pressure rule card or bar before slide 12's, no 91.9 or inside arrows at the
// observatory before slide 13's); no solid bag above 1.65 L on any frame. The letters B, C, A, C, B, A, C, B, Predict now B, A, C; the
// checks' wording and layouts as plan section 5 prints them; the text facts of slides 1 to 5 and 14 to 23; the cognates and meanings of
// slide 5 against GLOSS; the legend of B5; the captions and badges of B6 frame by frame; the notes of B7 and B11; every animation that
// enters a frame opens at rest or eases from its drawn state, and a hidden live stage resumes without a jump (motion on); the sub- and
// superscript line-heights; ids, titles, templates, references, hosts, periods, checks and timers against the plan and the registry;
// no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NB,agrees,W,ARITH,READ,PV,PVT,INV,FIT,FITT,VOLS,TUBE,BAG,PL,CN2,roundDp}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(])/).filter(Boolean);
const th=n=>n.toLocaleString('en-US');
const RD=fs.readFileSync(path.join(ROOT,'unit7/reading-7-3.html'),'utf8');
/* the scripted parts of each animation, in px, from its meta().cur (the bench's PART): what must start from its drawn state and settle */
const PART={seal:c=>[c.plungerX,c.thumbX],trip:c=>[c.carX,c.carY].concat(c.bagPx||[]),lab:c=>[c.plungerX],plot:c=>[].concat(...(c.pts||[])),
  jtube:c=>[c.shortLevel,c.openLevel],boyle:c=>[c.plungerX],pump:c=>[c.plungerX,70*c.needle*Math.PI/180],bag:c=>(c.bagPx||[null,null]).concat(c.freePx||[null,null])};
const moved=(sim,a,b)=>{const x=PART[sim](a||{}),y=PART[sim](b||{});let m=0;x.forEach((v,i)=>{if(v!=null&&y[i]!=null)m=Math.max(m,Math.abs(v-y[i]))});return m};
const MOVES={'seal:push':1500,'seal:let':800,'trip:drive':3000,'lab:v18':1900,'lab:v16':1900,'lab:v14':1900,'lab:v12':1900,'lab:v10':1900,'plot:inv':800,'plot:tube':1500,
  'lab:tube':1900,'lab:v15':1900,'lab:v14t':1900,'jtube:pour':2500,'boyle:v40':1500,'pump:push':2500,'bag:free':1000,'bag:taut':1000};
/* the item bank of the reading: {id: {q, opts: [[text, ok, feedback]]}} */
const BANK={};for(const m of RD.matchAll(/\{id:"(u73-[a-z]+\d+)"[^]*?q:"((?:[^"\\]|\\.)*)",\s*opts:\[([^]*?)\]\]\}/g)){
  BANK[m[1]]={q:m[2],opts:[...m[3].matchAll(/\["((?:[^"\\]|\\.)*)",(\d),"((?:[^"\\]|\\.)*)"/g)].map(o=>[o[1],+o[2],o[3]])}}
/* the glyph boxes of every text a host's on-screen paint draws (fillText's actual bounding box, through the canvas transform, in host px;
   a fitted text scaled to its maxWidth): the crop rule is tested on the glyphs, the layout instrument's boxes are the font's em box */
function glyphs(){const P=CanvasRenderingContext2D.prototype,ft=P.fillText;
  P.fillText=function(s,x,y,mw){const cv=this.canvas,h=cv&&cv.parentNode;
    if(h&&h.__boxes){if(h.__glRec!==h.__boxes){h.__glRec=h.__boxes;h.__gl=[]}
      const m=this.measureText(String(s)),sc=mw!=null&&m.width>mw?mw/m.width:1,T=this.getTransform(),k=cv.width/(cv.clientWidth||cv.width);
      const xs=[x-m.actualBoundingBoxLeft*sc,x+m.actualBoundingBoxRight*sc],ys=[y-m.actualBoundingBoxAscent,y+m.actualBoundingBoxDescent];
      const q=[];xs.forEach(a=>ys.forEach(b=>{const p=T.transformPoint(new DOMPoint(a,b));q.push([p.x/k,p.y/k])}));
      if(String(s).trim()&&this.globalAlpha>.01)h.__gl.push({t:String(s),x0:Math.min(...q.map(v=>v[0])),y0:Math.min(...q.map(v=>v[1])),x1:Math.max(...q.map(v=>v[0])),y1:Math.max(...q.map(v=>v[1]))})}
    return ft.apply(this,arguments)}}
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:'('+instrument.toString()+')();('+glyphs.toString()+')();',theme});await page.evaluate(F.PANEL73);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text
     of the slide's body (sub- and superscripts as characters; notes and icons out), the visible text outside the check card, the
     caption lines in the band, the badges, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d|-|−/g,d=>d==='-'||d==='−'?'⁻':sup[d]):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹⁻])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          const U=(m.units&&m.units()||[]);
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:U.map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            parts:U.filter(u=>!u.el).map(u=>({l:u.label||'',x0:u.x,y0:u.y,x1:u.x+u.w,y1:u.y+u.h})),lb:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),gl:(h.__glRec===h.__boxes&&h.__gl||[]).slice(),
            texts:(cur.texts||[]).slice(),panel:window.__panel73(h.id)}});
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const rows=[...S.el.querySelectorAll('.caprow')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        const bd=[...S.el.querySelectorAll('.sbadge')].filter(vis);
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),caps,rows,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[],
          badges:bd.length,badgeText:bd.map(b=>b.textContent.replace(/[\s\u00a0]+/g,' ').trim()),badgeIcon:bd.every(b=>!!b.querySelector('svg'))})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  const gi=x=>FR.indexOf(x);
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d|-|−/g,d=>d==='-'||d==='−'?'⁻':sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&c.shapes===0))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s), inside its room (${c.room||'-'})`,!bad.length,bad)}}
  /* 7.1's crop rule on every shown host and frame: each sub-unit's crop holds its labels whole and cuts no neighbour's text (every drawn
     label wholly inside the crop or wholly outside it, to half a pixel) */
  const CR=[],EM=[];let nParts=0,nGl=0;const cutBy=(b,r)=>!(b.x0>=r.x0-.5&&b.x1<=r.x1+.5&&b.y0>=r.y0-.5&&b.y1<=r.y1+.5)&&!(b.x1<=r.x0+.5||b.x0>=r.x1-.5||b.y1<=r.y0+.5||b.y0>=r.y1-.5);
  let nLb=0;const glMiss=[];
  for(const x of FR)for(const v of x.hosts.filter(h=>h.shown)){nGl+=v.gl.length;nLb+=v.lb.length;v.lb.forEach(l=>{if(!v.gl.some(g=>g.t===l.t))glMiss.push(x.sid+' f'+x.f+' '+v.id+' "'+l.t+'"')});for(const r of v.parts){nParts++;const at=x.sid+' f'+x.f+' '+v.id+' "'+r.l+'"';
    const cut=v.gl.filter(b=>cutBy(b,r));if(cut.length)CR.push({at,cut:cut.map(b=>b.t)});
    const em=v.lb.filter(b=>cutBy(b,r)&&!cut.some(c=>c.t===b.t));if(em.length)EM.push({at,em:em.map(b=>b.t+' ['+[b.x0,b.y0,b.x1,b.y1].map(Math.round).join(',')+'] crop ['+[r.x0,r.y0,r.x1,r.y1].map(Math.round).join(',')+']')})}}
  ok(`7.1's crop rule: on every frame each animation's sub-unit crop holds its own labels whole and cuts no neighbour's text, every drawn glyph wholly inside or wholly outside each crop (${nParts} crops; ${nGl} glyph runs for the ${nLb} drawn labels, every label's glyphs found); the font's em box alone crosses a crop edge at ${EM.length} crop-frames (${[...new Set(EM.map(e=>e.at.replace(/ f\d+ /,' ')+': '+e.em.map(t=>t.split(' [')[0]).join(', ')))].join('; ')||'none'}; an open question, not redrawn)`,
    nParts>=90&&!glMiss.length&&!CR.length,{cut:CR,glMiss:glMiss.slice(0,10),em:EM.slice(0,4)});
  /* the frames of animation slides with every host hidden: the cards, rule cards, the Watch, the driving question, the
     checks and answers that stand alone (slide 14's thread stands beside its running box) */
  const COVERS=['s03 f5','s03 f6','s06 f4','s06 f5','s06 f7','s06 f8','s07 f7','s07 f8','s08 f2','s08 f3','s08 f4','s08 f5','s08 f6','s08 f7',
    's09 f0','s09 f1','s09 f2','s09 f3','s09 f5','s09 f6','s09 f7','s09 f8','s09 f9','s10 f0','s10 f1','s10 f3','s10 f4','s10 f9',
    's11 f0','s11 f4','s11 f5','s11 f6','s11 f7','s11 f9','s11 f10','s12 f3','s12 f4','s12 f5','s12 f6','s12 f7','s12 f8',
    's13 f1','s13 f2','s13 f3','s13 f4','s13 f5','s13 f9','s13 f10'];
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are the cards, rule cards, the Watch and Finish-it cards, the driving question and the checks that stand alone (slide 10's timeline stands beside the J-tube, slide 14's thread beside its box) (${covers.length}: ${covers.join(', ')})`,eq(covers,COVERS),{covers,want:COVERS});
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===37,unplaced);
  /* the slide order of the stages (B2's frame orders): each animation's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','push','let'],'s03-sim':['hou','drive','top'],'s06-sim':['full/still','full','half'],'s07-sim':['v20','v18','v16','v14','v12','v10'],
    's08-sim':['pv','pv/curve','inv','inv/fit'],'s09-sim':['tube'],'s09-sim2':['inv/fit','tube'],'s10-sim':['start','pour'],'s11-sim':['v60','v40','ans'],'s12-sim':['start','push','bars'],
    's13-sim':['hou','free','taut','held'],'s14-sim':['sum/still','sum'],'s16-sim':['v15','v14t']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  /* slide 6's answer picture: the same box at half, live, after the answer (B2) */
  const h6=slideFR('s06').map(x=>(x.hosts.find(h=>h.id==='s06-sim')||{}));
  ok('slide 6: half on frame 3, hidden on the check and the answer (frames 4 and 5), shown again live at half on frame 6 with its band and the thread',h6[3].shown&&h6[3].stage==='half'&&!h6[4].shown&&!h6[5].shown&&h6[6].shown&&h6[6].stage==='half'&&h6[6].meta.live===true
    &&slideFR('s06')[6].rows.includes('Less room, more hits.'),h6.map(h=>(h.shown?h.stage:'-')));

  /* 3. the numbers: the reading's own U2.syringeSim.READ, U2.U7.atm with PLACES and U2.gas.solve in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-3.html'));
  await rp.waitForFunction(()=>window.U2&&U2.gas&&U2.gas.solve&&U2.U7&&U2.U7.atm&&U2.syringeSim&&U2.syringeSim.READ,null,{timeout:30000});
  const RG=await rp.evaluate(()=>{const G=U2.gas,U=U2.U7,s=(law,g,f,o)=>{const r=G.solve(law,g,f,o||{});return {value:r.value,unit:r.unit,direction:r.direction}};
    const kPa=v=>({v,u:'kPa'}),mL=v=>({v,u:'mL'}),Lt=v=>({v,u:'L'}),psi=v=>({v,u:'psi'});
    return {READ:U2.syringeSim.READ.map(r=>[r.V,r.P]),TUBE:U2.syringeSim.TUBE,hou:U.atm(U.PLACES.houston.m).P/1000,mcd:U.atm(U.PLACES.mcdonald.m).P/1000,
      places:[U.PLACES.houston.name,U.PLACES.houston.ft,U.PLACES.houston.m,U.PLACES.mcdonald.name,U.PLACES.mcdonald.ft,U.PLACES.mcdonald.m],
      we3:s('boyle',{P1:kPa(101.3),V1:mL(20.0),V2:mL(15.0)},'P2'),we7:s('boyle',{P1:kPa(101.3),V1:mL(60.0),V2:mL(40.0)},'P2'),we8:s('boyle',{P1:kPa(100.0),V1:mL(50.0),V2:mL(20.0)},'P2'),
      we9:s('boyle',{P1:kPa(98.0),V1:mL(30.0),P2:kPa(147)},'V2'),
      we10:s('boyle',{P1:{v:0,u:'psi',kind:'gauge'},V1:Lt(.60),V2:Lt(.15)},'P2',{patm:psi(14.7),unit:'psi'}),we10g:s('boyle',{P1:{v:0,u:'psi',kind:'gauge'},V1:Lt(.60),V2:Lt(.15)},'P2',{patm:psi(14.7),unit:'psi',kind:'gauge'}),
      we11:s('boyle',{P1:kPa(101.1),V1:Lt(1.50),P2:kPa(78.94)},'V2'),we12:s('boyle',{P1:kPa(101.1),V1:Lt(1.50),V2:Lt(1.65)},'P2'),
      jt:s('boyle',{P1:{v:1,u:'atm'},V1:Lt(12),V2:Lt(6)},'P2'),slip8:s('boyle',{P1:kPa(101.3),V1:mL(40.0),V2:mL(60.0)},'P2'),slip11:s('boyle',{P1:kPa(78.94),V1:Lt(1.50),P2:kPa(101.1)},'V2')}});
  await rp.close();
  const rel=(a,b,r)=>Math.abs(a-b)<=(r||1e-9)*Math.max(1e-300,Math.abs(b));
  ok(`the reading's own U2.syringeSim.READ, run in its page, equals facts.js's readings (${RG.READ.map(r=>r[1]).join(', ')} kPa at ${RG.READ.map(r=>r[0]).join(', ')} mL; tube ${RG.TUBE} mL)`,
    eq(RG.READ.map(r=>r[0]),VOLS)&&eq(RG.READ.map(r=>r[1]),READ)&&RG.TUBE===TUBE,RG.READ);
  ok(`the reading's own U2.U7.atm at PLACES (${RG.places.join(', ')}): ${RG.hou.toFixed(4)} and ${RG.mcd.toFixed(4)} kPa, the same as facts.js's copy (${W.Ph.toFixed(4)}, ${W.Pm.toFixed(4)}) and printed 101.1 and 78.94`,
    rel(RG.hou,W.Ph,1e-12)&&rel(RG.mcd,W.Pm,1e-12)&&agrees(RG.hou,'101.1')&&agrees(RG.mcd,'78.94')&&RG.places[2]===PL.houston.m&&RG.places[5]===PL.mcdonald.m&&RG.places[1]===50&&RG.places[4]===6750,RG);
  const SV=[['we3 P₂ (kPa)',RG.we3,W.we3,'135.1','up'],['we7 P₂ (kPa)',RG.we7,W.we7,'152','up'],['we8 P₂ (kPa)',RG.we8,W.we8,'250','up'],['we9 V₂ (mL)',RG.we9,W.we9,'20.0','down'],
    ['we10 P₂ absolute (psi)',RG.we10,W.abs10,'58.8','up'],['we10 P₂ gauge (psi)',RG.we10g,W.gauge10,'44','up'],['we11 V₂ free (L)',RG.we11,W.free,'1.92','up'],['we12 P₂ taut (kPa)',RG.we12,W.held,'91.9','down'],
    ['the J-tube, 12 → 6 units (atm)',RG.jt,2,'2','up'],['u73-r8\'s slip, the ratio upside down (kPa)',RG.slip8,101.3*40/60,'67.5','down'],['u73-r11\'s slip, the ratio upside down (L)',RG.slip11,1.50*78.94/101.1,'1.17','down']];
  const SVV=SV.map(([n,r,f,p,d])=>({n,reading:r.value,facts:f,printed:p,dir:r.direction,same:rel(r.value,f,1e-9),agrees:agrees(r.value,p),dirOK:r.direction===d}));
  ok(`the reading's own U2.gas.solve('boyle', …), run in its page, agrees with facts.js and with the printed value, and its direction is the one each example decides first (${SVV.length}: ${SVV.map(u=>u.n+' '+u.printed+' '+u.dir).join('; ')})`,
    SVV.every(u=>u.same&&u.agrees&&u.dirOK),SVV.filter(u=>!u.same||!u.agrees||!u.dirOK));
  const AR=ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* every number the slides print or draw, recomputed: [slide, the text as printed (DOM or canvas), recomputed value agreeing with it] */
  const RISE=READ.slice(1).map((p,i)=>p-READ[i]);
  const NUM=[
    ['s03','Houston · 50 ft',PL.houston.ft===50],['s03','McDonald Observatory · 6,750 ft',PL.mcdonald.ft===6750],
    ['s06','300'+NB+'K',F.TK===300],['s06','volume: 50% of full',true],['s06','in a cylinder 12'+NB+'nm long',true],
    ['s07','112.4 kPa: up 11.1 kPa.',agrees(RISE[0],'11.1')],['s07','Each step raised it more: up 31.0 kPa at the last.',agrees(RISE[4],'31.0')&&RISE.every((r,i)=>!i||r>RISE[i-1])],
    ['s07','Half the volume, 10.0 mL: 195.3 kPa, about twice.',agrees(READ[5]/READ[0],'1.9')],['s07','P × V: 2,026 kPa·mL at 20.0 mL and 1,953 at 10.0 mL.',agrees(PV[0],'2026')&&agrees(PV[5],'1953')],
    ['s07','Close, within 4%. But it falls a little each step.',1-PV[5]/PV[0]<.04&&PV.every((p,i)=>!i||p<PV[i-1])],
    ['s08','1/V at 12.0 mL: 1 ÷ 12.0 mL = 0.0833 mL⁻¹, per milliliter.',agrees(1/12,'0.0833')],['s08','1/V (mL⁻¹): '+INV.map(v=>v.toFixed(4)).join(', '),INV.every((v,i)=>agrees(v,['0.0500','0.0556','0.0625','0.0714','0.0833','0.1000'][i]))],
    ['s08','Close to a straight line. It meets the axis about 8 kPa above zero.',agrees(FIT.b,'8')],['s08','about 8'+NB+'kPa',agrees(FIT.b,'8')],
    ['s09','P × V on the scale: '+PV.map(p=>th(Math.round(p))).join(', ')+' kPa·mL',PV.every((p,i)=>agrees(p,['2026','2023','2003','1999','1972','1953'][i]))],
    ['s09','On the scale, P × V drifts down from 2,026 to 1,953 kPa·mL.',agrees(PV[0],'2026')&&agrees(PV[5],'1953')],['s09','Count the tube: 20.8 mL and 10.8 mL.',VOLS[0]+TUBE===20.8&&VOLS[5]+TUBE===10.8],
    ['s09','101.3 kPa × 20.8 mL = 2,107 kPa·mL',agrees(PVT[0],'2107')],['s09','195.3 kPa × 10.8 mL = 2,109 kPa·mL',agrees(PVT[5],'2109')],['s09','They agree to 0.1%.',agrees(Math.abs(PVT[5]-PVT[0])/PVT[0]*100,'0.1')],
    ['s09','the tube: 0.8'+NB+'mL of air the scale leaves out',TUBE===.8],['s09','close to zero',Math.abs(FITT.b)<1&&agrees(FITT.b,'0.10')],
    ['s10','trapped air: 12 units',true],['s10','trapped air: 6 units',true],['s10','about 2'+NB+'atm',agrees(12/6,'2')],['s10','about 760'+NB+'mm',agrees(W.rise*25.4,'760')],
    ['s10','One more atm of mercury: the air went from 12 units to 6.',12*1===6*2],['s10','Twice the pressure gave about half the volume.',true],
    ['s11','Watch: 60.0 mL of air at 101.3 kPa. The tip is sealed.',true],['s11','P₂ = 101.3 kPa × 60.0 mL ÷ 40.0 mL',true],['s11','P₂ = 152 kPa',agrees(W.we7,'152')],
    ['s11','The volume fell 1.5 times, so the pressure rose 1.5 times.',60/40===1.5&&agrees(W.we7/101.3,'1.5')],['s11','100.0 kPa × 50.0 mL ÷ 20.0 mL = 250 kPa.',agrees(W.we8,'250')],
    ['s11','40.0 kPa',agrees(100*20/50,'40.0')],['s11','130 kPa',100+30===130],['s11','P₂ = 152'+NB+'kPa',agrees(W.we7,'152')],
    ['s12','P₁ = 0 psi + 14.7 psi = 14.7 psi',true],['s12','P₂ = 14.7 psi × 0.60 L ÷ 0.15 L = 58.8 psi',agrees(W.abs10,'58.8')],['s12','Gauge: 58.8 psi − 14.7 psi = 44 psi',agrees(W.gauge10,'44')],
    ['s12','The gauge reads 44 psi, not 0.',agrees(W.gauge10,'44')],['s12','A quarter of the volume, four times the absolute pressure.',.15/.60===.25&&agrees(W.abs10/14.7,'4')],
    ['s12','58.8 psi absolute',agrees(W.abs10,'58.8')],['s12','gauge 44',agrees(W.gauge10,'44')],['s12','air outside: 14.7 psi',true],
    ['s13','At the observatory, the air outside is at only 78.94 kPa.',agrees(W.Pm,'78.94')],['s13','V₂ = 101.1 kPa × 1.50 L ÷ 78.94 kPa',agrees(W.Ph,'101.1')],['s13','V₂ = 1.92 L',agrees(W.free,'1.92')],
    ['s13','101.1 kPa × 1.50 L ÷ 1.65 L = 91.9 kPa',agrees(W.held,'91.9')],['s13','inside: 91.9'+NB+'kPa',agrees(W.held,'91.9')],['s13','outside: 101.1'+NB+'kPa',agrees(W.Ph,'101.1')],
    ['s13','if it could stretch: 1.92'+NB+'L',agrees(W.free,'1.92')],['s13','taut: 1.65'+NB+'L',BAG.max===1.65],['s13','1.50'+NB+'L',BAG.V1===1.5],
    ['s14','free: 1.92 L at 78.94 kPa; taut at 1.65 L: 91.9 kPa inside',agrees(W.free,'1.92')&&agrees(W.held,'91.9')],['s14',"random: the scatter; systematic: the tube's 0.8 mL of air",TUBE===.8],
    ['s15','The piston goes from 100% to 33% of full at 300 K.',true],['s15','It becomes about 3 times as large: three times the hits on each area.',agrees(100/33,'3')],
    ['s16','P × V = 101.3 kPa × 20.0 mL = 2,026 kPa·mL',agrees(PV[0],'2026')],['s16','P = 2,026 kPa·mL ÷ 15.0 mL = 135.1 kPa',agrees(W.we3,'135.1')],
    ['s16','It lies between the readings at 16.0 and 14.0 mL, as it should.',W.we3>READ[2]&&W.we3<READ[3]],['s16','142.8 kPa × (14.0 mL + 0.8 mL) = 142.8 kPa × 14.8 mL',14+TUBE===14.8],
    ['s16','= 2,113 kPa·mL, within the scatter of 2,107 and 2,109.',agrees(W.we5,'2113')&&Math.abs(W.we5-PVT[0])/PVT[0]<.005],['s16','98.0 kPa × 30.0 mL ÷ 147 kPa = 20.0 mL',agrees(W.we9,'20.0')],
    ['s16','0.8 mL ÷ 10.8 mL × 100 = 7.4%',agrees(W.share10,'7.4')],['s16','142.8'+NB+'kPa',READ[3]===142.8],
    ['s20','At 0 psi on the gauge, the air inside is at 14.7 psi.',true],
    ['s21','101.1 and 78.94 kPa',agrees(W.Ph,'101.1')&&agrees(W.Pm,'78.94')],['s21','1.92 L if free',agrees(W.free,'1.92')],['s21','91.9 kPa inside',agrees(W.held,'91.9')],
    ['s21','So its gas stays at 91.9 kPa, above the 78.94 kPa outside.',W.held>W.Pm]];
  const NV=NUM.map(([sid,t,v])=>{const c=canvasOfSlide(sid).map(nb);return {sid,t,v:!!v,seen:DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||c.some(x=>x.includes(nb(t)))}});
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));
  /* the table and the sensor print exactly the readings: slide 7's rows (V, P, P × V), and the sensor's window on every lab frame */
  const TB=await page.evaluate(()=>[...document.querySelectorAll('#s07-tbl tbody tr')].map(r=>[...r.querySelectorAll('td')].map(td=>td.textContent.replace(/[\s\u00a0]+/g,' ').trim())));
  ok(`slide 7's table: the six rows ${TB.map(r=>r.join(' | ')).join('; ')}, the volumes chosen and the readings and products as facts.js computes them`,
    eq(TB,VOLS.map((v,i)=>[v.toFixed(1),roundDp(READ[i],1),th(Math.round(PV[i]))])),TB);
  const CN=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta,c=m.cur||{};
    if(h.sim==='lab'){const want=h.stage==='v15'?'?':roundDp(READ[VOLS.indexOf(c.mark)],1)+NB+'kPa';CN.push({at:x.sid+' f'+x.f,v:c.window,ok:c.window===want&&!c.dashes})}
    if(h.sim==='lab'&&x.sid==='s07'){const rowsOn=x.on.filter(b=>/^s07-r\d$/.test(b));const last=rowsOn.length?+rowsOn[rowsOn.length-1].slice(5)-1:-1;CN.push({at:x.sid+' f'+x.f+' table',v:c.window+' / row '+(last+1),ok:last>=0&&c.window===roundDp(READ[last],1)+NB+'kPa'})}
    if(h.sim==='pump')CN.push({at:x.sid+' f'+x.f,v:c.reading,ok:c.reading===(h.stage==='start'?'0':'44')+NB+'psi'});
    if(h.sim==='boyle')CN.push({at:x.sid+' f'+x.f,v:(c.chips||[]).join(' '),ok:(c.chips||[]).length===(h.stage==='v60'?2:4)});
    if(h.sim==='plot'&&c.markerLabel)CN.push({at:x.sid+' f'+x.f,v:c.markerLabel,ok:c.markerLabel==='about 8 kPa'?agrees(FIT.b,'8')&&h.stage==='inv/fit':c.markerLabel==='close to zero'&&h.stage==='tube'&&Math.abs(FITT.b)<.5});
    if(h.sim==='bag'&&c.inside!=null)CN.push({at:x.sid+' f'+x.f,v:c.inside,ok:h.stage==='hou'?c.inside===+roundDp(W.Ph,1):c.inside===W.held&&agrees(W.held,'91.9')||+roundDp(c.inside,1)===91.9})}));
  ok(`the numbers drawn on the canvases agree with facts.js: the sensor's window with the table's last row on slide 7, the pump's chip, the boyle chips, the plot's marker, the bag's inside chip (${CN.length}: ${[...new Set(CN.map(c=>c.v))].join(', ')})`,CN.length>=20&&CN.every(c=>c.ok),CN.filter(c=>!c.ok));

  /* 4. forbidden: no "STP", "Charles", "Gay-Lussac", "PV = nRT", "ideal gas law", "adiabatic", "mole" or "moles" (whole words) and no
     ellipsis anywhere (slides, feedback, canvas texts and zoom units, notes) */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/…|\.\.\.|\bSTP\b|\bCharles\b|Gay-Lussac|PV\s*=\s*nRT|ideal gas law|\badiabatic\b|\bmoles?\b/i;
  const noteBad=NT.map((n,i)=>BADW.test(n.aside+' '+n.frames.join(' '))?'slide '+(i+1)+': '+(n.aside+' '+n.frames.join(' ')).match(BADW)[0]:null).filter(Boolean);
  ok(`no "STP", "Charles", "Gay-Lussac", "PV = nRT", "ideal gas law", "adiabatic", "mole" or "moles" (whole words) and no ellipsis in the slides' text and feedback (${DT.length} slides), the canvas texts and zoom units of every frame (${canvasT.length}) or the notes`,
    !DT.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t))&&!noteBad.length,
    {slides:DT.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t)),notes:noteBad});
  ok('the bank\'s u73-s3 option "V against T" and its feedback naming Lesson 7.4 stand as written (slide 8)',DT[7].includes('V against T')&&DT[7].includes('That graph belongs to Lesson 7.4.'));
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM) */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));
  /* no stage draws a solid bag above 1.65 L, the trip's bag included */
  const BG=[];FR.forEach(x=>x.hosts.filter(h=>h.shown&&(h.sim==='bag'||h.sim==='trip')).forEach(h=>{const c=h.meta.cur||{};BG.push({at:x.sid+' f'+x.f+' '+h.stage,V:h.sim==='trip'?c.bagV:c.solid?c.V:null})}));
  ok(`no solid bag above 1.65 L on any frame (${BG.length} frames: largest ${Math.max(...BG.map(b=>b.V||0))} L)`,BG.every(b=>b.V==null||b.V<=BAG.max+1e-9),BG.filter(b=>b.V>BAG.max+1e-9));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its
     answer line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside
     the prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the
     prompt may show, cue words] */
  const PR=[['s02','Push the plunger in. What will you feel?','s02-sim','push','The air pushes back. The further you push, the harder it pushes.',['pushes back','harder it pushes'],/back|harder/i],
    ['s02','Now let go. What will the plunger do?','s02-sim','let','It springs back to where it started.',['springs back','where it started'],/spring|start/i],
    ['s03','On the drive up, how much bigger will the bag get?','s03-sim','drive','At the McDonald Observatory, the bag is puffed up tight like a pillow.',['1.65','like a pillow','1.92'],/bigger|pillow|1\.65|twice/i],
    ['s06','Push the piston in to half the space. Will each hit be harder?','s06-sim','half','Same speeds, twice as crowded: more hits on each part of the wall.',['Less room, more hits','twice as crowded','just as hard','just as fast'],/harder|twice|crowd|same speed/i],
    ['s07','Each step is 2.0 mL. Will each step raise the pressure by the same amount?','s07-sim','v18','Each step raised it more: up 31.0 kPa at the last.',['11.1','raised it more','112.4','31.0'],/more|same amount|11\.1/i],
    ['s08','Will the line through the six points pass exactly through zero?','s08-sim','inv/fit','Close to a straight line. It meets the axis about 8 kPa above zero.',['about 8 kPa','above zero','8.04'],/8|zero|close/i],
    ['s09',"Count the tube's air too. Where will the line meet the axis now?",'s09-sim2','tube','With the tube counted, the line meets the axis close to zero.',['close to zero','tube counted'],/zero|close/i],
    ['s11','Push it slowly to 40.0 mL. About how many times the pressure?','s11-sim','ans','The volume fell 1.5 times, so the pressure rose 1.5 times.',['152','1.5 times'],/152|1\.5/i],
    ['s12','Squeeze the air slowly to 0.15 L. A student says four times 0 is 0. Will the gauge read 0?','s12-sim','push','The gauge reads 44 psi, not 0.',['44 psi','44.1','58.8'],/44|not 0/i],
    ['s13','If the film could stretch freely, how much room would the gas fill?','s13-sim','free','V₂ = 1.92 L',['1.92'],/1\.92/i],
    ['s13','A bag is not a balloon. Will the real bag reach 1.92 L?','s13-sim','taut','No. Its film goes taut at 1.65 L.',['1.65','goes taut','taut:'],/1\.65|taut|\bno\b/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),af=R.findIndex(r=>r.text.includes(a)),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},
      sf=host?R.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host?host+' '+st+' (frame '+sf+') and ':''}its answer "${a}" (frame ${af}); its frame shows ${host?(hs(v).shown?hs(v).stage:'no '+host):'no answer'} and none of ${JSON.stringify(forb)}; no earlier frame of the deck shows them`,
      pf>=0&&sf>pf&&af>pf&&!(host&&hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length,{hit,earlier,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': "'+x.c+'"'))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);
  /* the outcomes plan section 10 item 2 names for the predictions, by the animations' own meta: no step size before v18 (the table's
     second row), no fit line or intercept before inv/fit, no shifted line before the second host's tube, no shrunken air column before
     pour, no needle at 44 before push, no solid bag at 1.65 L on slide 13 before taut */
  const firstG=pred=>FR.findIndex(pred),hostAt=(x,id)=>x.hosts.find(h=>h.id===id)||{};
  const OC=[['slide 7: no second row before v18',firstG(x=>x.sid==='s07'&&x.on.includes('s07-r2')),firstG(x=>x.sid==='s07'&&hostAt(x,'s07-sim').shown&&hostAt(x,'s07-sim').stage==='v18')],
    ['slide 8: no fit line or intercept marker before inv/fit',firstG(x=>x.sid==='s08'&&hostAt(x,'s08-sim').shown&&(hostAt(x,'s08-sim').meta.cur.line||hostAt(x,'s08-sim').meta.cur.marker)),firstG(x=>x.sid==='s08'&&hostAt(x,'s08-sim').shown&&hostAt(x,'s08-sim').stage==='inv/fit')],
    ['slide 9: no tube-counted line before tube',firstG(x=>x.sid==='s09'&&hostAt(x,'s09-sim2').shown&&/tube/.test(hostAt(x,'s09-sim2').texts.join(' '))),firstG(x=>x.sid==='s09'&&hostAt(x,'s09-sim2').shown&&hostAt(x,'s09-sim2').stage==='tube')],
    ['slide 10: no shrunken air column before pour',firstG(x=>x.sid==='s10'&&hostAt(x,'s10-sim').shown&&hostAt(x,'s10-sim').meta.cur.air<12),firstG(x=>x.sid==='s10'&&hostAt(x,'s10-sim').shown&&hostAt(x,'s10-sim').stage==='pour')],
    ['slide 12: no needle at 44 before push',firstG(x=>x.sid==='s12'&&hostAt(x,'s12-sim').shown&&hostAt(x,'s12-sim').meta.cur.needlePsi>1),firstG(x=>x.sid==='s12'&&hostAt(x,'s12-sim').shown&&hostAt(x,'s12-sim').stage==='push')],
    ['slide 13: no solid bag at 1.65 L before taut',firstG(x=>x.sid==='s13'&&hostAt(x,'s13-sim').shown&&hostAt(x,'s13-sim').meta.cur.solid&&hostAt(x,'s13-sim').meta.cur.V>BAG.V1+1e-9),firstG(x=>x.sid==='s13'&&hostAt(x,'s13-sim').shown&&hostAt(x,'s13-sim').stage==='taut')]];
  ok(`no prediction's outcome before its stage (plan section 10 item 2): ${OC.map(o=>o[0]+' (first at '+(FR[o[1]]?FR[o[1]].sid+' f'+FR[o[1]].f:'none')+', the stage at '+(FR[o[2]]?FR[o[2]].sid+' f'+FR[o[2]].f:'none')+')').join('; ')}`,OC.every(o=>o[1]>=0&&o[1]===o[2]),OC);
  /* the answer pictures and their marks only from their answer frame on (plan section 10 item 2), in the deck's order */
  const ansG=sid=>gi(slideFR(sid).find(r=>r.ans)||{});
  const txt=x=>x.outside+' | '+cvs(x).join(' | ');
  const AP=[['s06','the rule card',x=>x.on.includes('s06-rule')],['s06','"Less room, more hits."',x=>txt(x).includes('Less room, more hits.')],
    ['s07','P × V',x=>/P × V/.test(txt(x))],['s07','the P × V column',x=>x.on.includes('s07-pv')],
    ['s08','the rule card',x=>x.on.includes('s08-rule')],['s08','1/V outside the check',x=>txt(x).includes('1/V')],['s08','the 1/V axis',x=>x.hosts.some(h=>h.shown&&h.sim==='plot'&&h.texts.some(t=>/1\/V/.test(t)))],
    ['s08','the fit line',x=>x.hosts.some(h=>h.shown&&h.sim==='plot'&&h.meta.cur.line)],
    ['s09','the tube label',x=>x.hosts.some(h=>h.shown&&h.sim==='lab'&&h.meta.cur.tubeLabel)],['s09','a corrected product',x=>/2,107|2,109|2,113|20\.8 mL/.test(txt(x))],
    ['s10','pour',x=>x.hosts.some(h=>h.shown&&h.sim==='jtube'&&h.stage==='pour')],['s11','250 outside the check',x=>/\b250\b/.test(txt(x)),1],
    ['s12','the absolute-pressure rule card',x=>x.on.includes('s12-rule')],['s12','the bar',x=>x.hosts.some(h=>h.shown&&h.sim==='pump'&&h.meta.cur.bar)],['s12','"absolute pressure" outside the check',x=>/absolute pressure/.test(txt(x))],
    ['s13','91.9',x=>/91\.9/.test(txt(x))],['s13','inside arrows at the observatory',x=>x.hosts.some(h=>h.shown&&h.sim==='bag'&&h.stage!=='hou'&&h.meta.cur.arrowsIn)],['s13','held',x=>x.hosts.some(h=>h.shown&&h.sim==='bag'&&h.stage==='held')]];
  /* the last item may never show: 250 stands only in the check's option and answer line (its fourth field) */
  const APV=AP.map(([sid,what,pred,may])=>{const fx=firstG(pred),af=ansG(sid);return {sid,what,first:FR[fx]?FR[fx].sid+' f'+FR[fx].f:'none',answer:FR[af]?FR[af].sid+' f'+FR[af].f:'none',ok:af>=0&&(fx>af||may&&fx<0)}});
  ok(`no answer picture before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on '+a.first+' (answer '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d|-|−/g,d=>d==='-'||d==='−'?'⁻':sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line, the bank item] */
  const PLAN={s06:['Why does a smaller volume raise the pressure, at one temperature?',['The particles hit the walls harder.','The same particles hit each part of the wall more often.','The particles push each other apart.'],'col','B','They move just as fast, but they are crowded closer together.','u73-s2'],
    s07:['In the syringe lab, which quantities stay the same while the plunger moves?',['The pressure and the volume','The volume and the temperature','The amount of air and its temperature'],'col','C','The syringe is sealed to the sensor. The plunger moves slowly.','u73-r3'],
    s08:['Which graph of the syringe data is close to a straight line?',['P against 1/V','P against V','V against T'],'row','A','P is inversely proportional to V, so directly proportional to 1/V.','u73-s3'],
    s09:['On the scale, P × V drifts down from 2,026 to 1,953 kPa·mL. What kind of error?',['No error: P × V should fall.','Random: the sensor scatters.','Systematic: the tube\'s air is left out of every volume.'],'col','C','It shifts every result the same way. More readings do not remove it.','u73-s4'],
    s10:['Boyle added mercury to the open arm. What happened to the trapped air?',['It let the air escape.','It raised the air\'s pressure, and its volume shrank.','It warmed the air, and its volume grew.'],'col','B','Twice the pressure gave about half the volume.','u73-s5'],
    s11:['Air in a syringe at 100.0 kPa fills 50.0 mL. The tip is sealed and the plunger pushed to 20.0 mL. What is the new pressure?',['250 kPa','40.0 kPa','130 kPa'],'row','A','100.0 kPa × 50.0 mL ÷ 20.0 mL = 250 kPa.','u73-s6'],
    s12:['Why must the pressures in Boyle\'s law be absolute?',['Absolute pressures are always in kPa.','Gauges are not accurate enough.','The law describes the push of all the particles, measured from zero.'],'col','C','A gauge reading of 0 would give zero at every volume.','u73-s7'],
    s13:['The bag is taut at 1.65 L, not the free 1.92 L. What is true?',['The gas has leaked out.','The taut film holds the gas above the outside pressure.','Boyle\'s law is wrong for chip bags.'],'col','B','At 1.65 L the gas is at about 91.9 kPa.','u73-s8']};
  const PN={'s04-q1':['Squeeze a gas into half the space at one temperature. What happens to its pressure?',['It goes up, but less than double.','It doubles.','It goes up four times.']],
    's04-q2':['Graph a gas\'s pressure against its volume, at one temperature. What shape do you get?',['A curve','A straight line going up','A straight line going down']],
    's04-q3':['A sealed chip bag rides up a mountain. What does its gas do?',['Nothing: it is sealed.','It spreads to match the outside air.','It stops once the film is tight, at a higher pressure.']]};
  const CQbad=[],dot=s=>/[.?!]$/.test(s)?s:s+'.',FBT=[];
  const cw=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>=4);
  /* the bank option an option is cut from: the one holding most of its content words (all of them for a short option), 60% or more */
  const share=(a,b)=>{const w=cw(a),h=new Set(cw(b));return w.length?w.filter(x=>h.has(x)).length/w.length:nb(a)===nb(b)?1:0};
  const bankOpt=(op,B)=>{const r=B.opts.map(x=>[share(op,x[0])+(nb(x[0]).startsWith(nb(op).replace(/\.$/,''))?1:0),x]).sort((p,q)=>q[0]-p[0])[0];return r&&r[0]>=.6?r[1]:null};
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a,bid]])=>{const c=CQ.find(x=>x.id===sid+'-check');const k='ABC'.indexOf(Rt);
    if(!c||c.q!==q||!eq(c.opts,o)||c.fb[k]!=='Right. '+dot(a)||c.ans!==Rt+'. '+a||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,ans:Rt+'. '+a}});
    /* each wrong option's feedback line: the bank's feedback for that option, cut (most of its content words are the bank's) */
    const B=BANK[bid]||{opts:[]};o.forEach((op,j)=>{if(j===k)return;const bo=bankOpt(op,B);const fw=cw(c?c.fb[j]:''),bw=new Set(cw(bo?bo[2]:''));
      const share=fw.length?fw.filter(w=>bw.has(w)).length/fw.length:0;FBT.push({sid,bank:bid,opt:'ABC'[j],deck:c?c.fb[j]:'',bankFb:bo?bo[2]:null,share:+share.toFixed(2)})})});
  Object.entries(PN).forEach(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!=='col'||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.length===3&&c.fb.every(f=>f&&sents(f).every(s=>words(s)<=14)));
  ok(`the eight checks and the three Predict now questions: question, options and answer line as plan section 5 prints them; a feedback line on every option ("Right." and the plan's reason on the right one), 34 px or more, sentences of 14 words or fewer; Predict now in pick mode, stacked, no right option`,
    CQ.length===11&&!CQbad.length&&fbw,CQbad);
  ok(`every wrong option's feedback line is the bank's for that option, cut (the bank items ${[...new Set(FBT.map(f=>f.bank))].join(', ')}; at least half of its content words the bank's; lowest share ${Math.min(...FBT.map(f=>f.share))})`,FBT.length===16&&FBT.every(f=>f.bankFb&&f.share>=.5),FBT.filter(f=>!f.bankFb||f.share<.5));
  const OPM=Object.entries(PLAN).map(([sid,[,o,,Rt,,bid]])=>{const B=BANK[bid]||{opts:[]},m=o.map(op=>bankOpt(op,B));
    return {sid,bid,map:m.map(x=>x?x[0]:null),exact:o.filter((op,j)=>m[j]&&nb(m[j][0])===nb(op)).length,ok:m.every(Boolean)&&new Set(m.map(x=>x[0])).size===3&&m['ABC'.indexOf(Rt)][1]===1&&m.filter(x=>x[1]===1).length===1}});
  ok(`every check's three options are its bank item's three options, in the plan's order and cuts (${OPM.map(x=>x.bid+' on '+sn(x.sid)+', '+x.exact+' of 3 word for word').join('; ')}), the right one the bank's right one`,OPM.every(x=>x.ok),OPM.filter(x=>!x.ok));
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'C',s10:'B',s11:'A',s12:'C',s13:'B'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:'',fb:[]};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 13: B, C, A, C, B, A, C, B; no letter twice in a row), data-ok on that option only, its feedback line the "Right." line, the answer line starting with the letter`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, C, B, A, C, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  const LAY=CQ.map(c=>c.id.slice(0,3)+' '+c.lay);
  ok(`the option layouts: one row on slides 8 and 11, stacked on slides 4, 6, 7, 9, 10, 12 and 13 (${LAY.join(', ')})`,CQ.every(c=>c.lay===(['s08-check','s11-check'].includes(c.id)?'row':'col')),LAY);
  /* each check: the answer as the frames before the check may not show it */
  const CK={s06:/Less room, more hits|twice as crowded|crowded closer|just as fast/i,s07:/amount of air and its temperature|sealed to the sensor/i,s08:/P against 1\/V|directly proportional to 1\/V/,s09:/systematic|left out of every volume/i,
    s10:/raised the air's pressure|volume shrank|half the volume|6 units/i,s11:/\b250\b/,s12:/measured from zero|push of all the particles|absolute pressure/i,s13:/91\.9|holds the gas above/i};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation, caption or badge shown, the answer line hidden, no option marked, no answer elsewhere on the slide (${pre.source})`,
      Q.checkShown&&!shownH(Q).length&&!Q.caps.length&&!Q.badges&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, no animation shown`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].startsWith(sid+'-'+RIGHT[sid].toLowerCase()+' ')&&/right/.test(A.marked[0])
      &&!shownH(A).length,{af,qf,marked:A.marked});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.ans);
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok('the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option',
    CUE.every(c=>/▶\s*check$/.test(c.q||'')&&/▶\s*answer$/.test(c.a||''))&&!leak.length,{CUE,leak});
  /* the answer's picture follows the answer frame, with its line in the band, where section 5 names one (slides 6, 10, 13) */
  const PIC={s06:['s06-sim','half','Same speeds, twice as crowded: more hits on each part of the wall.'],s10:['s10-sim','pour','One more atm of mercury: the air went from 12 units to 6.'],s13:['s13-sim','held','The taut film holds back the difference. The bag feels as tight as a drum.']};
  const PV2=Object.entries(PIC).map(([sid,[id,st,line]])=>{const R=slideFR(sid),af=R.findIndex(r=>r.ans),N=R[af+1]||{hosts:[],rows:[]},h=N.hosts.find(h=>h.id===id)||{};return {sid,f:af+1,stage:h.shown?h.stage:null,line:N.rows.includes(line),ok:h.shown&&h.stage===st&&N.rows.includes(line)}});
  ok(`the answer's picture on the frame after the answer, with its line in the band: ${PV2.map(p=>'slide '+sn(p.sid)+' frame '+p.f+' '+p.stage).join(', ')}`,PV2.every(p=>p.ok),PV2);

  /* 7. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg,.sbadge'+(drop?','+drop:'')).forEach(x=>x.remove());
      c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d|-|−/g,d=>d==='-'||d==='−'?'⁻':sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    const col=(q,prop)=>{const e=document.querySelector(q);return e?getComputedStyle(e)[prop]:null};
    return {dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),s03bank:all('#s03-st .bank>span'),dq21:one('#s21-B .dq p'),
      s02card:[one('#s02-an .tag'),one('#s02-an .anlt')],s02lines:all('#s02-band .line'),s03lines:all('#s03-band .line'),
      s14r:[1,2,3,4,5].map(i=>[one('#s14-r'+i+' .ro'),one('#s14-r'+i+' .rx')]),thread:one('#s14-th p'),s14gas:one('#s14-cap .gasl'),
      s15p:one('#s15-q .card>p:not(.bank)'),s15f:all('#s15-q .frames li'),s15bank:all('#s15-q .bank>span'),s15q:all('#s15-tbl tbody td:first-child'),s15a:all('#s15-tbl tbody td:last-child'),
      s16steps:all('#s16-steps .steps li>span:last-child'),s16i:all('#s16-i .isteps li'),s16w:all('#s16-w .isteps li'),s16yq:one('#s16-yq p'),s16q:all('#s16-ydt .yq'),s16f:all('#s16-ydt .yf'),s16a:all('#s16-ydt .ya'),
      s17:all('#s17 .steprows li'),
      cp:['s18','s19','s20'].map(p=>({prompt:one('#'+p+'-pr p'),read:one('#'+p+'-read p'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think p'),one('#'+p+'-talk p')]})),
      pred:[1,2,3].map(i=>({letter:one('#s21-p'+i+' .opt.right b'),right:one('#s21-p'+i+' .opt.right span'),reason:one('#s21-p'+i+' .reason')})),hands:one('#s21 .handsup'),
      s21f:all('#s21-fr .frames li'),s21b:all('#s21-bank>span'),s21c:all('#s21-check .chip'),s21s:[one('#s21-sample p:not(.tag)'),one('#s21-sample2 p:not(.tag)')],s21rail:all('#s21-B .rail li'),
      rev:all('#s22 .rev'),t22:all('#s22 .rate li>span:first-child','b'),t22k:all('#s22 .rate li b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t')),X(w.querySelector('.es')),X(w.querySelector('.m'))]),wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span','i'),legFill:[...document.querySelectorAll('#s05-leg circle')].map(c=>getComputedStyle(c).fill),legStroke:[...document.querySelectorAll('#s05-leg circle')].map(c=>getComputedStyle(c).stroke),
      legArc:col('#s05-leg path.k-an','stroke'),legWall:col('#s05-leg path.k-ink','stroke'),legT:col('#s05-leg .i-t','backgroundColor'),legN:col('#s05-leg .i-n','backgroundColor'),
      gasFill:col('#s14-cap circle','fill'),gasStroke:col('#s14-cap circle','stroke'),
      tokens:['--ink','--an','--temp','--e'].map(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
      m23:[...document.querySelectorAll('#s23 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n23:one('#s23 .card:not(.mission) p'),
      puzzle:[...document.querySelectorAll('.slide')].filter(s=>[...s.querySelectorAll('.tag')].some(t=>t.textContent.trim()==='An everyday puzzle')).map(s=>s.id),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),cls:Deck.slides.map(S=>S.el.className),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const DQ='A sealed bag of chips rides from Houston up to the McDonald Observatory. Why is it puffed up tight when it gets there?';
  ok(`slides 1, 3 and 21: the driving question in two sentences, "${DQ}" (slide 3's at 56 px or more), and slide 3's 60 s starter "I think the bag puffs up because ____." with its bank (air outside, pushes, less, gas inside)`,
    T.dq1===DQ&&T.dq3===DQ&&T.dq21===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the bag puffs up because ____.'])&&eq(T.s03bank,['air outside','pushes','less','gas inside'])&&sents(DQ).every(s=>words(s)<=14),{dq:[T.dq1,T.dq3,T.dq21],px:T.dq3px,f:T.s03f,bank:T.s03bank});
  const S2L=['A syringe full of air. A finger seals its tip.','Push the plunger in. What will you feel?','The air pushes back. The further you push, the harder it pushes.','Now let go. What will the plunger do?','It springs back to where it started.'];
  const s2cv=canvasOfSlide('s02');
  ok('slide 2: its five lines as plan section 5 prints them, then the card labeled "An everyday puzzle", "No air got in or out. Why does the air push back harder in less room?", on slide 2 only; no particles and no numbers on the slide or its canvas',
    eq(T.s02lines,S2L)&&eq(T.s02card,['An everyday puzzle','No air got in or out. Why does the air push back harder in less room?'])&&eq(T.puzzle,['s02'])
    &&!/\d|particle|molecule/i.test(DT[1])&&!s2cv.some(t=>/\d/.test(t))&&!slideFR('s02').some(x=>x.hosts.some(h=>h.shown&&(h.meta.cur||{}).P)),{lines:T.s02lines,card:T.s02card,puzzle:T.puzzle,canvas:s2cv});
  const S3L=['A family buys a bag of chips in Houston. The bag is sealed and slack.','On the drive up, how much bigger will the bag get?','They drive west into the Davis Mountains, up Mount Locke. The car stays near one temperature.',
    'At the McDonald Observatory, the bag is puffed up tight like a pillow.','Nobody opened it. Nothing was added.'];
  ok('slide 3: its five lines as plan section 5 prints them (the drive in full, its two sentences)',eq(T.s03lines,S3L),T.s03lines);
  const RV=[['Particles','less room: the same particles hit each part of the wall more often'],['Boyle\'s law','P₁V₁ = P₂V₂ for a fixed amount of gas at one temperature; absolute pressures'],
    ['Graphs','P against V: a curve; P against 1/V: close to a straight line'],['Errors','random: the scatter; systematic: the tube\'s 0.8 mL of air'],['The bag','free: 1.92 L at 78.94 kPa; taut at 1.65 L: 91.9 kPa inside']];
  ok('slide 14: the review table\'s five rows as plan section 5 prints them, row 3 cut for the 14-word rule ("P against V: a curve; P against 1/V: close to a straight line"); the thread "Less room, more hits."; the gas named beside the caption ("nitrogen" with its disc)',eq(T.s14r,RV)&&T.thread==='Less room, more hits.'&&T.s14gas==='nitrogen',{r:T.s14r,t:T.thread,gas:T.s14gas});
  ok('slide 15 warm-up: "Answer in your notebook." with its three frames and the bank (3, 1/V, 14.7, V, one-third); the three questions and answers as plan section 5 prints them, each frame completed by its answer',
    T.s15p==='Answer in your notebook.'&&eq(T.s15f,['A third of the volume: about ____ times the pressure.','P against ____ is close to a straight line.','In Boyle\'s law, P₁ is ____ psi, not 0.'])&&eq(T.s15bank,['3','1/V','14.7','V','one-third'])
    &&eq(T.s15q,['The piston goes from 100% to 33% of full at 300 K. What happens to the pressure?','Why do scientists graph P against 1/V?','A pump\'s gauge reads 0 psi. The air is at 14.7 psi. What is P₁ in Boyle\'s law?'])
    &&eq(T.s15a,['It becomes about 3 times as large: three times the hits on each area.','Its points fall close to a straight line, which is easy to test.','14.7 psi: Boyle\'s law uses absolute pressure.']),[T.s15p,T.s15f,T.s15bank,T.s15q,T.s15a]);
  ok('slide 16: the four steps; the I do (we3: 2,026 kPa·mL, 135.1 kPa, "as it should") and the we do (we5: the tube\'s 0.8 mL, 2,113 kPa·mL) one step per line, as plan section 5 prints them, the we do\'s "Ask first" line cut for the 35-word budget ("Ask first: the tube adds 0.8 mL of gas.")',
    eq(T.s16steps,['Write what is given, with units.','Make both pressures absolute, in one unit.','Decide: should the answer be larger or smaller?','Use P₁V₁ = P₂V₂. Check that the answer moves that way.'])
    &&eq(T.s16i,['Use P × V from the 20.0 mL reading. Predict the reading at 15.0 mL.','P × V = 101.3 kPa × 20.0 mL = 2,026 kPa·mL','P = 2,026 kPa·mL ÷ 15.0 mL = 135.1 kPa','It lies between the readings at 16.0 and 14.0 mL, as it should.'])
    &&eq(T.s16w,['The sensor reads 142.8 kPa at the 14.0 mL mark. Find P × V with the tube.','Ask first: the tube adds 0.8 mL of gas.','142.8 kPa × (14.0 mL + 0.8 mL) = 142.8 kPa × 14.8 mL','= 2,113 kPa·mL, within the scatter of 2,107 and 2,109.']),[T.s16steps,T.s16i,T.s16w]);
  const YQ=['1. A syringe holds 30.0 mL of air at 98.0 kPa. What volume gives 147 kPa?','2. At the 10.0 mL mark, what percent of the gas is in the tube?','3. Why may Boyle\'s law use milliliters instead of liters?'];
  const YF=['V₂ = ____ × ____ ÷ ____','Share = ____ ÷ ____ × 100','The same ____ is on both sides, so it ____.'],YA=['98.0 kPa × 30.0 mL ÷ 147 kPa = 20.0 mL','0.8 mL ÷ 10.8 mL × 100 = 7.4%','The same unit is on both sides, so it cancels.'];
  ok('slide 16 you do: "Show each step with its units."; the three rows (we9, we6, u73-r9), their frames and the three answers as plan section 5 prints them (frame 2 starts "Share" with a capital, so it reads as its own sentence); each frame completed by its answer (98.0 kPa, 30.0 mL, 147 kPa; 0.8 mL, 10.8 mL; unit, cancels)',
    T.s16yq==='Show each step with its units.'&&eq(T.s16q,YQ)&&eq(T.s16f,YF)&&eq(T.s16a,YA)&&fill(YF[1],['0.8 mL','10.8 mL']).replace(/^Share = /,'')+' = 7.4%'===YA[1]&&fill(YF[2],['unit','cancels'])===YA[2]
    &&fill(YF[0],['98.0 kPa','30.0 mL','147 kPa'])==='V₂ = 98.0 kPa × 30.0 mL ÷ 147 kPa'&&agrees(98*30/147,'20.0'),[T.s16yq,T.s16q,T.s16f,T.s16a]);
  ok('slide 17: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "Did you say what particles do: less room, more hits?" (the line of plan section 5 less its "the", for the 35-word budget)',T.s17.length===5&&/Think · 30 s/.test(T.s17[0])&&/Talk · 60 s/.test(T.s17[1])&&/Write · 90 s/.test(T.s17[2])
    &&/^Self-check.*Did you say what particles do: less room, more hits\?$/.test(T.s17[3])&&/^Compare/.test(T.s17[4]),T.s17);
  const CPX=[{prompt:'A student says squeezing a gas makes its particles hit the walls harder. Explain the error.',frames:['At one temperature the particles move ____ fast.','In half the space they are twice as ____.','So each part of the wall is hit ____ as often.'],fill:[['just as'],['crowded'],['twice']],
      bank:['just as','crowded','twice','harder','faster'],sample:'At one temperature the particles move just as fast. In half the space they are twice as crowded. So each part of the wall is hit twice as often.',crit:/same speeds.*just as hard.*twice as crowded.*twice the hits/},
    {prompt:'A student says more readings will remove the drift in P × V. Explain the error.',frames:['Averaging reduces ____ error, the scatter.','The drift goes one way, so it is ____ error.','It goes away when the tube\'s ____ is counted.'],fill:[['random'],['systematic'],['0.8 mL']],
      bank:['random','systematic','0.8 mL','more readings','temperature'],sample:'Averaging reduces random error, the scatter. The drift goes one way, so it is systematic error. It goes away when the tube\'s 0.8 mL is counted.',crit:/random error only.*systematic.*0\.8 mL/},
    {prompt:'A pump\'s gauge reads 0 psi. A student puts P₁ = 0 into Boyle\'s law. Explain the error.',frames:['A gauge reads only the pressure above the ____.','At 0 psi on the gauge, the air inside is at ____ psi.','Boyle\'s law needs ____ pressures, measured from zero.'],fill:[['air\'s'],['14.7'],['absolute']],
      bank:['air\'s','14.7','absolute','gauge','zero'],sample:'A gauge reads only the pressure above the air\'s. At 0 psi on the gauge, the air inside is at 14.7 psi. Boyle\'s law needs absolute pressures, measured from zero.',crit:/above the air's.*14\.7 psi absolute.*absolute pressures/}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${18+i} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; the criteria as questions; the read line a question; the sample the frames completed; the think and talk lines`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&c.crit.every(s=>/\?$/.test(s))&&x.crit.test(c.crit.join(' '))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',c)});
  const PRD=[['B','It doubles.','P₁V₁ = P₂V₂: half the volume, twice the pressure.'],['A','A curve.','P against 1/V is the straight line.'],['C','It stops once the film is tight, at a higher pressure.','Once the film is taut, the gas stays above the outside pressure.']];
  ok('slide 21 the three predictions: B, A, C with plan section 5\'s reasons; each option slide 4\'s option at that letter (slide 21 writes "A curve." with its full stop, as the plan prints it); "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),PRD)&&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.right.replace(/\.$/,'')===q.opts['ABC'.indexOf(p.letter)].replace(/\.$/,'')})&&T.hands==='Hands up if you predicted this.',T.pred);
  const S21F=['In Houston the gas in the slack bag is at ____.','As the car climbs, the air outside ____.','Boyle\'s law says the gas would fill ____.','The bag stops growing because ____.'];
  ok('slide 21 the exit ticket: the driving question on screen; the rail (Claim, Evidence, Reasoning, Self-check, Sample); the reading\'s four starters as frames ending in a blank; the reading\'s bank (9); the self-check as four chips; the two samples the frames completed',
    eq(T.s21f,S21F)&&eq(T.s21rail,['Claim','Evidence','Reasoning','Self-check','Sample'])&&eq(T.s21b,['pressure','volume','Boyle\'s law','inversely proportional','collisions','absolute pressure','taut','kPa','liters'])
    &&eq(T.s21c,['101.1 and 78.94 kPa','1.92 L if free','taut at 1.65 L','91.9 kPa inside'])&&T.s21s[0]===[fill(S21F[0],['101.1 kPa']),fill(S21F[1],['pushes less: 78.94 kPa at the top'])].join(' ')
    &&T.s21s[1]===[fill(S21F[2],['1.92 L, if the film could stretch']),fill(S21F[3],['its film is taut at 1.65 L']),'So its gas stays at 91.9 kPa, above the 78.94 kPa outside.'].join(' '),[T.s21f,T.s21b,T.s21c,T.s21s]);
  const ICAN=['explain with particle hits why less room means more pressure.','record and graph syringe data, and find its errors.','use Boyle\'s law, and explain the free and the taut bag.'];
  ok('slide 5 the three "I can" lines (7.3.1 to 7.3.3) as plan section 5 prints them, and slide 22 the same three targets with the review lines "slide 6", "slides 7 to 10", "slides 11 to 13"',
    eq(T.ican,ICAN)&&eq(T.icanK,['7.3.1','7.3.2','7.3.3'])&&eq(T.t22,ICAN)&&eq(T.t22k,['7.3.1','7.3.2','7.3.3'])&&eq(T.rev,['Review: slide 6','Review: slides 7 to 10','Review: slides 11 to 13']),{ican:T.ican,t22:T.t22,rev:T.rev});
  ok('slide 23: the three mission cards (Syringe data, 4 tasks; Boyle\'s law, 4 cases; Free or taut, 4 cases) and "Next: Lesson 7.4 holds the volume or the pressure and changes the temperature."',
    eq(T.m23,[['Syringe data','4 tasks'],['Boyle\'s law','4 cases'],['Free or taut','4 cases']])&&T.n23==='Next: Lesson 7.4 holds the volume or the pressure and changes the temperature.',[T.m23,T.n23]);
  const COG=[['Boyle\'s law','ley de Boyle','For a fixed amount of gas at one temperature, P₁V₁ = P₂V₂.'],['inversely proportional','inversamente proporcional','Their product stays the same: double one, and the other halves.'],
    ['directly proportional','directamente proporcional','Their ratio stays the same: double one, and the other doubles.'],['pressure sensor','sensor de presión','An instrument that measures a gas\'s pressure, usually in kilopascals.'],
    ['random error','error aleatorio','Readings scatter above and below the true value. Averaging reduces it.'],['systematic error','error sistemático','Every reading shifts the same way. More readings do not remove it.']];
  ok('slide 5 six word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them, each meaning sentence 14 words or fewer',eq(T.wc,COG)&&T.wcIcon&&COG.every(c=>sents(c[2]).every(s=>words(s)<=14)),T.wc);
  const gl={};for(const m2 of RD.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').toLowerCase(),es:m2[3]};
  const KEYW={'Boyle\'s law':['fixed amount','constant temperature','p₁v₁ = p₂v₂'],'inversely proportional':['product stays the same','divided by 2'],'directly proportional':['ratio stays the same','so is the other'],
    'pressure sensor':['measures the pressure of a gas','usually in kilopascals'],'random error':['above and below the true value','averaging reduces it'],'systematic error':['shifts every reading the same way','more readings do not']};
  /* the plan prints Boyle's law's cognate as "ley de Boyle", the glossary's first form; the glossary adds "(ley de Boyle-Mariotte)", which
     the slide-5 notes and slide 10 say (the report's open question) */
  const COGV=COG.map(([t,es])=>({t,es,gloss:gl[t]&&gl[t].es,exact:!!gl[t]&&gl[t].es===es,first:!!gl[t]&&gl[t].es.startsWith(es+' ('),keys:!!gl[t]&&KEYW[t].every(w=>gl[t].d.includes(w))}));
  ok(`slide 5 the cognates match the reading's glossary (unit7/reading-7-3.html, GLOSS): five exactly, and Boyle's law's "${COG[0][1]}" the glossary's first form of "${gl['Boyle\'s law']&&gl['Boyle\'s law'].es}" (plan section 5); each meaning's key words come from the glossary's definition`,
    COGV.every(c=>(c.exact||c.t==='Boyle\'s law'&&c.first)&&c.keys)&&COGV.filter(c=>c.exact).length===5&&/Boyle-Mariotte/.test(notesOf(4)),COGV);
  const hex=c=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c||'');return m?'#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''):c};
  ok(`slide 5 the Unit 7 legend: four entries word for word, "pressure (P)" (a hit-mark arc in --an beside a wall line in --ink), "temperature (T)" (--temp), "particles (number, speed, energy)" (--e), "gas particle (color = which gas)" with the nitrogen disc only, in the reading's SP color (${CN2}) with its --ink outline; slide 14's gas label the same disc`,
    eq(T.legend,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas)'])&&T.legFill.length===1&&hex(T.legFill[0])===CN2.toLowerCase()&&hex(T.legStroke[0])===T.tokens[0].toLowerCase()
    &&hex(T.legArc)===T.tokens[1].toLowerCase()&&hex(T.legWall)===T.tokens[0].toLowerCase()&&hex(T.legT)===T.tokens[2].toLowerCase()&&hex(T.legN)===T.tokens[3].toLowerCase()&&hex(T.gasFill)===CN2.toLowerCase()&&hex(T.gasStroke)===T.tokens[0].toLowerCase(),
    {legend:T.legend,fill:T.legFill.map(hex),stroke:T.legStroke.map(hex),arc:hex(T.legArc),wall:hex(T.legWall),t:hex(T.legT),n:hex(T.legN),gas:[hex(T.gasFill),hex(T.gasStroke)],tokens:T.tokens});

  /* 8. B6: the captions and badges frame by frame. Every shown animation carries its caption lines from section 4 (the piston's with its
     own slowdown and drawn factor), in the band or the caption block, 34 px or more; the badge "Simulation only." with its sim icon on
     every frame that shows seal, lab, boyle, pump or bag, one per such picture; nothing on a frame without a picture */
  const BADGED=['seal','lab','boyle','pump','bag'];
  const CAPF=FR.map(x=>{const sh=x.hosts.filter(h=>h.shown),want=[].concat(...sh.map(h=>F.capOf(h.sim,h.meta))),bw=sh.filter(h=>BADGED.includes(h.sim)).length;
    const got=x.caps.map(c=>c.t);return {k:x.sid+' f'+x.f,want:want.map(nb).sort(),got:got.map(nb).sort(),px:x.caps.map(c=>c.px),badges:x.badges,badgeWant:bw,badgeText:x.badgeText,icon:x.badgeIcon}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||c.px.some(p=>p<34)||c.badges!==c.badgeWant||c.badgeText.some(t=>t!=='Simulation only.')||!c.icon);
  const nOf=t=>CAPF.filter(c=>c.got.some(g=>g.startsWith(t))).length;
  ok(`B6: every frame's caption lines are exactly its pictures' (piston ${nOf('A model, slowed')}, lab ${nOf('A model of a school lab')}, plot ${nOf('The six readings')}, J-tube ${nOf('A drawing to scale')}, seal ${nOf('A drawing: the arrows')}, trip ${nOf('A drawing of the reading')}, boyle and pump ${nOf('Pushed slowly')}, bag ${nOf('A model bag')}), 34 px or more; the badge "Simulation only." with its icon on every frame with seal, lab, boyle, pump or bag (${CAPF.filter(c=>c.badges).length} frames), on no other; none on a frame without a picture`,
    !capBad.length,capBad);
  const CAPS=[...new Set([].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>F.capOf(h.sim,h.meta).map(c=>h.sim+': '+c))))))];
  const capS=CAPS.map(c=>({c,w:Math.max(...sents(c.replace(/^\w+: /,'')).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions; the J-tube's "Mercury is toxic, so this lesson only draws the J-tube." on screen)`,capS.every(c=>c.w<=14)&&CAPS.includes('jtube: Mercury is toxic, so this lesson only draws the J-tube.'),capS.filter(c=>c.w>14));
  /* 9. the notes (B7, B11) */
  const N0=nb(notesOf(0)),where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const SAFE='mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations.';
  ok(`B7: the blueprint's 1(C) line in the cover notes; the mercury line in slide 10's notes (and on screen in its caption); "never heat a sealed container" in the notes of slides 11 and 13 (found on ${where(/never heat a sealed container/i).join(', ')})`,
    N0.includes(SAFE)&&/Mercury is toxic/.test(notesOf(9))&&[11,13].every(i=>where(/never heat a sealed container/i).includes(i)));
  ok(`B11: the Honors box only in slide 7's notes (${where(/415 K/).join(', ')}), written out (415 K, 396 K, the cool-back to the Boyle value), never on screen`,
    eq(where(/415 K/),[7])&&['415 K','396 K','Boyle value','pushes slowly'].every(w=>notesOf(6).includes(w))&&!DT.some(t=>/Honors|415 K/.test(t)),{at:where(/415 K/)});
  const BANKN={'u73-r1':[2,6],'u73-r2':[6],'u73-r4':[7,8],'u73-r5':[9],'u73-r6':[9],'u73-r7':[10],'u73-r8':[11],'u73-r10':[12],'u73-r11':[13],'u73-r12':[13],'u73-r9':[16]};
  const BNV=Object.entries(BANKN).map(([b,ss])=>({b,want:ss,at:where(new RegExp(esc(b)+'\\b'))}));
  ok(`B11: the bank's other items said on their slides (${BNV.map(x=>x.b+' on '+x.want.join(' and ')).join(', ')}); u73-r9 asked only on slide 16 (slide 11's notes only point to it)`,
    BNV.every(x=>x.want.every(s=>x.at.includes(s)))&&where(/u73-r9\b/).every(s=>s===16||s===11&&/u73-r9[^.]*waits for slide 16/.test(notesOf(10))),BNV);
  const CUT=[7,9,10,13];
  ok(`B11: the bank's full stem in the notes wherever a check's stem is cut (u73-r3, s4, s5 and s8 on slides ${CUT.join(', ')}); slide 12's note that 44 psi is we10's 44.1 rounded`,
    CUT.every(i=>/bank's full stem/i.test(notesOf(i-1)))&&/44\.1 rounded/.test(notesOf(11)),CUT.map(i=>[i,/bank's full stem/i.test(notesOf(i-1))]));
  const MIS=['Squeezing a gas makes its particles hit the walls harder.','A graph of P against V for a gas at one temperature is a straight line.','More readings remove every error.',
    'A gauge reading can go straight into Boyle\'s law.','A sealed bag at the observatory always grows to the volume Boyle\'s law predicts.'];
  const MW=MIS.map(m=>({m,at:where(new RegExp(esc(m)))}));
  ok(`B11: the blueprint's five misconceptions in its words in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const COV=[/Why is a sealed bag of chips from Houston puffed up tight by the time it reaches the McDonald Observatory\?/,/Period 1 is slides 1 to 14, about 46 minutes/,/about 28 minutes/,/missions fill the rest/,
    /7\.2 pressure from collisions/,/7\.3 pressure and volume/,/7\.4 temperature/,/7\.5 all four/,/7\.6 mixtures/,/amount of gas/,/the law that joins all four quantities/,/Colors are a code/,/Simulation only\./,
    /slide 10 \(the J-tube and the history\) moves to period 2/,/OpenStax Chemistry 2e/,/Science History Institute/,/Wellcome Collection/,/Internet Archive/,/Towneley/,/Mariotte/,/U\.S\. Standard Atmosphere, 1976/,/McDonald Observatory \(2,057 m/,/EPA on mercury/,/R800/,/Honors/];
  ok('B11: the cover notes hold the blueprint\'s driving question with its scene, the pacing (period 1 about 46 minutes, period 2 about 28, the missions after), the order of lessons, what 7.3 leaves out in other words, the safety line, the sources, what the captions mean, the fallback of call 2 and the clicker map',
    COV.every(r=>r.test(N0)),COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const PLANMIN=[0.5,2,3.5,2,2.5,4.5,4.5,4,4,3.75,4.25,4,4.25,2.5,2.5,7.75,1,3.25,3.25,3.25,5.5,1,0.5];
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,14).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(14).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json and to the plan's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (46.25 and 28)`,T.ids.every((id,i)=>Math.abs(TS[id]-BUD[id])<1e-6&&Math.abs(TS[id]-PLANMIN[i])<1e-6)&&Math.abs(P1-46.25)<1e-6&&Math.abs(P2-28)<1e-6,TS);
  const MINF=FR.filter(x=>!(x.t>0)||(x.timer&&x.t*60<x.timer-1e-9)).map(x=>x.sid+' f'+x.f+' '+x.t);
  ok('B11: every frame carries its minutes (0.25 or more) and each timed frame at least its timer',!MINF.length,MINF);

  /* 10. motion on (plan section 10 item 9, B2), reached by PageDown at the walk's conditions (1920 × 1080, F5), each paint of the piston
     logged (window.__T73REC, the bench's probe). Every stage that enters a frame or changes on it is one of: an opening (a live stage
     entered from rest): at 150 ms no disc 3 px or more from the picture before the press, and moving by 3 s; a change (a live stage
     after a live stage on screen) or a resume (a live stage on a host that was hidden after a live stage): no jump, the bench's rule,
     the fastest disc of a paint in the first 1.5 s (the step across the change included) no more than twice the fastest of the 3 s
     before; a glide (a scripted stage after another on the same host, shown or entering): 3 px or less from the drawn state at 150 ms,
     and at rest at its end; a still (a stage entered at once with the slide, or a host shown again at its stage): the same picture at
     1.1 s and 3 s */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;
    if(was&&was.shown&&was.stage===h.stage)return;const isLive=st=>F.LIVE[h.sim].includes(st);
    const lastShown=slideFR(x.sid).slice(0,x.f).reverse().map(r=>r.hosts.find(p=>p.id===h.id)).find(q=>q&&q.shown),enter=!was||!was.shown,drawn=was?was.stage:null;
    let kind;if(isLive(h.stage))kind=lastShown&&isLive(lastShown.stage)?(enter?'resume':'change'):'open';
    else{const seen=enter?(lastShown?lastShown.stage:null):drawn;kind=x.f>0&&seen&&seen!==h.stage?'glide':'still'}
    ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,stage:h.stage,from:lastShown?lastShown.stage:drawn,drawn,enter,kind,room0:(h.meta.cur||{}).room})})});
  const RST=[];{/* under the test's clock, as the bench (60 paints a second exactly) */
    const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const merr=[];
    cp.on('console',m=>{if(m.type()==='error')merr.push(m.text())});cp.on('pageerror',e=>merr.push('pageerror: '+e.message));
    await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
    await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
    const run=ms=>cp.clock.runFor(ms);await cp.keyboard.press('F5');await run(500);
    await cp.evaluate(()=>{window.__T73REC=1;window.__hook73=id=>{const h=document.getElementById(id);const hid=()=>{for(let e=h;e&&e.classList;e=e.parentElement){if(e.classList.contains('blk')&&!e.classList.contains('on'))return true;if(e.classList.contains('slide'))break}return false};
      const a=[];a.push=function(e){e.vis=!hid();e.w=performance.now()/1000;return Array.prototype.push.call(this,e)};h.__t73log=a};document.querySelectorAll('.sim[data-sim]').forEach(h=>__hook73(h.id))});
    const snap=id=>cp.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]};return {d:B.shapes.filter(q=>q.disc).map(q=>[(q.x0+q.x1)/2,(q.y0+q.y1)/2]),
      all:JSON.stringify(B.labels.map(l=>[l.text,Math.round(l.x0*2)/2,Math.round(l.y0*2)/2]).concat(B.shapes.map(q=>[q.kind,Math.round(q.x0*2)/2,Math.round(q.y0*2)/2,Math.round(q.x1*2)/2,Math.round(q.y1*2)/2])))}},id);
    const cur=id=>cp.evaluate(id=>JSON.parse(JSON.stringify((Deck.sims[id].meta().cur)||{},(k,v)=>k==='P'||k==='B'?undefined:v)),id);
    const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=[...(h.__t73log||[])];__hook73(id);
      return L.filter(e=>Array.isArray(e.P)&&e.live&&e.vis).map(e=>({w:e.w,s:e.s,P:e.P.map(p=>[p[0],p[1],null])}))},id);
    const moveD=(a,b)=>a&&b&&a.d.length===b.d.length?Math.max(0,...a.d.map((p,i)=>Math.hypot(p[0]-b.d[i][0],p[1]-b.d[i][1]))):null;
    const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=a.P[n];if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
    const step=L=>L.slice(1).map((p,j)=>disp(L[j],p));
    const runs={},lastCur={};
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];let at=await cp.evaluate(()=>Deck.state());
      if(at.s===pf[0]&&at.f<pf[1]){while(at.f<pf[1]){await cp.keyboard.press('PageDown');await run(300);at=await cp.evaluate(()=>Deck.state())}}
      else if(at.s!==pf[0]||at.f!==pf[1])await cp.evaluate(([s,f])=>Deck.go(s,f),pf);
      await run(1600);const R={at:e.sid+' f'+e.f+' '+e.id+' '+(e.from&&e.from!==e.stage?e.from+' → ':'')+e.stage,kind:e.kind};
      if(F.LIVE[e.sim].length&&e.sim==='piston'){const beforeP=(runs[e.id]||[]).concat(await take(e.id)),pre=e.enter?null:await snap(e.id);
        await cp.keyboard.press('PageDown');await run(34);const first=await snap(e.id);await run(116);const s150=await snap(e.id);await run(950);const s1100=await snap(e.id);
        await run(1900);const s3000=await snap(e.id);const st=await cp.evaluate(()=>Deck.state());
        const after=(await take(e.id)).filter(p=>p.s===e.stage);runs[e.id]=after;
        const reached=st.s===e.s&&st.f===e.f,ref=pre||first;const d150=moveD(ref,s150),d3=moveD(s1100,s3000);
        Object.assign(R,{reached,discs:s150.d.length,d150,moving:d3,static:s1100.all===s3000.all,paints:after.length});
        if(e.kind==='open')R.ok=reached&&d150!=null&&d150<=3&&d3>0;
        else if(e.kind==='still')R.ok=reached&&R.static;
        else{const B0=beforeP.filter(p=>p.s===e.from),tail=B0.length?B0[B0.length-1]:null,B=tail?B0.filter(p=>p.w>=tail.w-3):[];
          const steady=Math.max(0,...step(B)),head=after.filter(p=>p.w<=(after[0]?after[0].w+1.5:0)),across=tail&&head[0]?disp(tail,head[0]):0;
          const peak=Math.max(across,...step(head));Object.assign(R,{steady:+steady.toFixed(2),peak:+peak.toFixed(2),across:+across.toFixed(2),beforePaints:B.length});
          R.ok=reached&&B.length>=60&&head.length>=60&&peak<=2*steady&&d3>0}}
      else{/* the drawn state: the host's picture before the press, or, for a host shown again, its picture when it was last shown (a hidden
           host has no picture: its meta measures a canvas that is not laid out) */
        const last=lastCur[e.id],c0=e.enter?(last&&last.room===e.room0?last.c:null):await cur(e.id),dur=MOVES[e.sim+':'+e.stage]||700;
        await cp.keyboard.press('PageDown');await run(17);const c17=await cur(e.id);await run(133);const c150=await cur(e.id);await run(Math.max(0,dur/2-150));const cm=await cur(e.id);await run(17);const cm2=await cur(e.id);
        await run(Math.max(0,dur/2+500));const ce=await cur(e.id);await run(17);const ce2=await cur(e.id);await run(1100);const s1=await snap(e.id);await run(1900);const s3=await snap(e.id);
        const st=await cp.evaluate(()=>Deck.state()),reached=st.s===e.s&&st.f===e.f;
        const ref=c0||c17,d150=moved(e.sim,ref,c150),mid=moved(e.sim,cm,cm2),end=moved(e.sim,ce,ce2),travel=moved(e.sim,ref,ce2),at17=moved(e.sim,c17,ce2);
        lastCur[e.id]={c:ce2,room:ce2.room};
        Object.assign(R,{reached,from:c0?(e.enter?'last shown':'drawn'):'first paint',d150:+d150.toFixed(2),travel:+travel.toFixed(1),mid:+mid.toFixed(2),end:+end.toFixed(3),at17:+at17.toFixed(2),static:s1.all===s3.all});
        /* a glide starts from the drawn state (3 px or less at 150 ms), moves, and rests at its end; a still is at its end on its first paint */
        if(e.kind==='glide')R.ok=reached&&!!c0&&d150<=3&&end<=.05&&R.static&&(!(MOVES[e.sim+':'+e.stage]&&travel>.5)||mid>.05);
        else R.ok=reached&&R.static&&at17<=.05}
      RST.push(R)}
    errors.push(...merr);await ctx.close()}
  const rstBad=RST.filter(r=>!r.ok),RK=k=>RST.filter(r=>r.kind===k);
  ok(`every animation that enters a frame or changes its stage, reached by PageDown with motion on (${RST.length} entries): ${RK('open').length} openings at rest (at 150 ms, largest ${Math.max(0,...RK('open').map(r=>r.d150||0)).toFixed(2)} px), `+
    `${RK('change').length} changes and ${RK('resume').length} resumes without a jump (the largest step of a paint in the first 1.5 s at most ${Math.max(0,...RK('change').concat(RK('resume')).map(r=>r.peak/r.steady)).toFixed(2)} times the largest of the 3 s before), `+
    `${RK('glide').length} glides from the drawn state (largest ${Math.max(0,...RK('glide').map(r=>r.d150)).toFixed(2)} px at 150 ms) settled at their end, ${RK('still').length} stills unchanged from 1.1 s to 3 s: `+
    RST.map(r=>r.at+' ('+r.kind+(r.d150!=null&&r.kind!=='change'&&r.kind!=='resume'?' '+(+r.d150).toFixed(1)+' px':'')+(r.peak!=null?' '+r.peak+'/'+r.steady+' px a paint':'')+(r.travel?' travel '+r.travel+' px':'')+')').join(', '),
    RST.length>=40&&!rstBad.length,rstBad);
  /* 11. sub- and superscripts clear of the neighbouring lines (6.3's rule, as 7.1): every visible block that wraps and holds a sub or sup
     has a line-height of 1.1 × its font size or more, on every frame */
  const LHB=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,body=S.querySelector('.body')||S,k=S.getBoundingClientRect().width/1600;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==S;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      const blocks=[...new Set(marks.map(m=>{let q=m.parentElement;while(q&&q!==body&&getComputedStyle(q).display==='inline')q=q.parentElement;return q}))].filter(Boolean);
      return blocks.map(b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight),lines=Math.round(b.getBoundingClientRect().height/k/((lh||fs*1.2)));
        return {block:(b.id?'#'+b.id:'')+'<'+b.tagName.toLowerCase()+'.'+String(b.className).trim().split(/\s+/).join('.')+'>',fs,lh,ratio:lh==null?null:lh/fs,lines}})},[x.s,x.f]);
    r.forEach(o=>LHB.push(Object.assign({at:x.sid+' f'+x.f},o)))}
  const LHW=LHB.filter(o=>o.lines>=2),lhBad=LHW.filter(x=>!(x.ratio>=1.1-1e-9));
  ok(`every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more (${LHB.length} block-frames hold one, in ${new Set(LHB.map(o=>o.block)).size} blocks: ${[...new Set(LHB.map(o=>o.block+' '+o.lines+' line'+(o.lines>1?'s':'')+(o.ratio?' at '+o.ratio.toFixed(2):'')))].join(', ')}; ${LHW.length} of them wrap)`,!lhBad.length,lhBad.slice(0,20));
  /* 12. ids, titles, templates, references, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['Pressure and volume: Boyle\'s law','A syringe sealed with a finger','A bag of chips goes up a mountain','Predict now','Targets and words','Pressure and volume','A syringe and a pressure sensor',
    'Graphing Boyle\'s data','Sources of error','Boyle\'s J-tube','Boyle\'s law','Absolute pressure in Boyle\'s law','The chip bag','One picture: less room, more hits','Warm-up',
    'The syringe and Boyle\'s law: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 23 titles of plan section 5 (revision 2; the hook and launch without their role words)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine pn','t-words'].concat(Array(8).fill('t-concept wide'),['t-summary tfill','t-turn two','t-example','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext']);
  const REFS=['Reading §7.3','Reading §7.3.1 (an everyday squeeze)','Reading §7.3 opener','Reading §7.3 Before you read','Reading §7.3 Vocabulary','Reading §7.3.1','Reading §7.3.2','Reading §7.3.2','Reading §7.3.2','Reading §7.3.2',
    'Reading §7.3.3','Reading §7.3.3','Reading §7.3.3','Reading §7.3 Review','Reading §7.3.1 to §7.3.3','Reading §7.3.2, §7.3.3','Objectives 7.3.1 to 7.3.3','Objective 7.3.1','Objective 7.3.2','Objective 7.3.3',
    'Objectives 7.3.1 to 7.3.3','All objectives','Missions 7.3'];
  const tplBad=T.cls.map((c,i)=>{const have=c.split(/\s+/);return TPL[i].split(' ').every(k=>have.includes(k))?null:(i+1)+': '+c}).filter(Boolean);
  ok('the templates and footer references of plan section 5 (slides 6 to 13 t-concept wide; slide 16 t-example)',!tplBad.length&&eq(T.refs,REFS),{tplBad,refs:T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean)});
  const HOSTS=['s02-sim:seal','s03-sim:trip','s06-sim:piston','s07-sim:lab','s08-sim:plot','s09-sim:lab','s09-sim2:plot','s10-sim:jtube','s11-sim:boyle','s12-sim:pump','s13-sim:bag','s14-sim:piston','s16-sim:lab'];
  ok(`slides s01 to s23 (data-period 1 on slides 1 to 14, 2 on 15 to 23); the hosts ${HOSTS.join(', ')} (nine animations)`,eq(T.ids,Array.from({length:23},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((x,i)=>i<14?1:2))&&eq(T.hosts,HOSTS)
    &&new Set(HOSTS.map(h=>h.split(':')[1])).size===9,{hosts:T.hosts,periods:T.periods});
  ok('eight checks on slides 6 to 13',T.checks.join()==='6,7,8,9,10,11,12,13',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===3);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides)`,T.checks.length===reg.checks&&T.n===23&&eq(reg.periods,[[1,14],[15,23]]),{checks:reg.checks,periods:reg.periods});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s15:[90],s16:[240],s18:[30,60,90],s19:[30,60,90],s20:[30,60,90],s21:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const yd=slideFR('s16').findIndex(r=>r.on.includes('s16-yd'));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 15's on frame 1, slide 16's on its you-do frame); every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s15 f1')&&TMR.some(x=>x.at==='s16 f'+yd),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem73-deck.json',{res,reading:{READ:RG.READ,atm:[RG.hou,RG.mcd],places:RG.places,solve:SVV},arith:AR,numbers:NV,table:TB,canvasNumbers:CN,canvasSentences:CSV,captions:CAPF,feedback:FBT,rest:RST,covers,stages:SQ,lineHeights:LHB,texts:T,bags:BG});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  console.log('  canvas sentences ('+CSV.length+'):');CSV.forEach(c=>console.log(`    ${c.w} words  "${c.t}"  (${c.at})`));
  console.log('  feedback lines against the bank:');FBT.forEach(f=>console.log(`    ${f.sid} ${f.opt} (${f.bank}, share ${f.share}): "${f.deck}"  |  bank: "${f.bankFb}"`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem73 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
