// Chemistry audit of Lesson 7.1 as placed in the deck (brief 01 V2; plan section 10 item 2), in 6.6's pattern. facts.js recomputes every
// fact from the reading's own data (unit7/reading-7-1.html: the Avogadro and Boltzmann constants of its U2.gas, the molar masses, the
// diameters and colors of its SP table, the molecules per liter and ethanol's diffusion coefficient its text prints) with its own
// spacing, kinetic-energy, rms, mean and most-probable-speed, Maxwell-Boltzmann bin-share, √(6Dt), x² ÷ 6D, kelvin and slowdown
// arithmetic. Here, on every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a
// zoom sub-unit, the layout inside its room. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every
// placed instance at the deck's own stages (by slide, host, stage and room); all 45 stages placed. The reading's own U2.gas, run in its
// page, against facts.js (vrms, vmean, numberDensity, spacing, packing, collisionRate, diffusionDistance, diffusionTime); every value the
// lesson sheet prints, and every number the slides print or draw, recomputed. No "STP", "effusion", "Graham" or ellipsis (slides,
// feedback, canvas and notes); every canvas sentence 14 words or fewer. A prediction before every outcome it asks about, its outcome on
// no earlier frame of the deck and not on its own frame (canvas and DOM), no cue naming it while it is open; the check frames alone
// with no answer, the answer frames with theirs, and no answer picture before its answer frame (no energy bar before t300/bar, no helium
// line before both/rms, no close-up before inside, no wall marks before hits, no collision counter before count); no air current or
// zig-zag before slide 15. The letters C, A, B, C, B, A, C and B, A, C, B, Predict now B, C, A; the checks' wording and layouts as plan
// section 5 prints them; the text facts of slides 1, 3, 5, 13, 14, 19 to 26; the cognates and meanings of slide 5 against GLOSS; the
// legend of B5 (its disc colors the reading's SP colors); the captions of B6 frame by frame; no badge (B7); the notes of B7 and B11;
// every animation that enters a frame opens at rest, and a hidden live stage resumes without a jump (motion on); the sub- and
// superscript line-heights; ids, titles, templates, references, hosts, periods, checks and timers against the plan and the registry;
// no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NB,agrees,W,ARITH,MN2,MHE,DN2,DHE,DETOH,T25,TK,SPT,contrast}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(])/).filter(Boolean);
const READ=fs.readFileSync(path.join(ROOT,'unit7/reading-7-1.html'),'utf8');
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL71);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text
     of the slide's body (sub- and superscripts as characters; notes and icons out), the visible text outside the check card, the
     caption lines in the band, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel71(h.id)}});
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const rows=[...S.el.querySelectorAll('.caprow')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),caps,rows,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[],
          badges:[...S.el.querySelectorAll('.sbadge')].filter(vis).length})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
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
  /* the frames of animation slides with every host hidden: the cards, rule cards, the Watch, the checks and answers that stand alone */
  const COVERS=['s03 f4','s03 f5','s06 f2','s06 f3','s06 f4','s06 f5','s09 f0','s09 f1','s09 f2','s09 f6','s09 f7','s10 f3','s10 f4','s10 f5','s10 f7','s10 f8','s10 f9',
    's11 f2','s11 f3','s11 f4','s12 f0','s12 f1','s12 f6','s12 f7','s12 f8','s13 f6','s13 f7','s15 f2','s15 f3','s15 f5','s15 f6','s15 f7','s16 f5','s16 f6','s16 f7','s16 f8','s16 f11',
    's17 f7','s17 f8','s17 f9','s17 f10','s17 f11'];
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are the cards, rule cards, the Watch, the driving question and the checks that stand alone (${covers.length}: ${covers.join(', ')})`,eq(covers,COVERS),{covers,want:COVERS});
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===45,unplaced);
  /* the slide order of the stages (B2's frame orders): each animation's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','glide','many','crowd'],'s03-sim':['room','fly','wait'],'s06-sim':['fill/still','fill/play','hits'],'s08-sim':['still','push','inside'],'s09-sim':['cell','ruler'],
    's10-sim':['t150/still','t150','t300','t300/bar'],'s11-sim':['mix/still','mix/play','mix/bars'],'s12-sim':['n2','n2/rms','both','both/rms'],'s13-sim':['sum/still','sum'],'s15-sim':['still','play','count'],
    's16-sim':['still','play','noair/still','noair'],'s16-sim2':['room','currents'],'s17-sim':['room/still','room','squeeze','cold','stick'],'s19-sim':['start','ido','wedo','youdo']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  ok('slide 7 has no particle box and slide 18 no picture (plan call 5)',!slideFR('s07')[0].hosts.length&&!slideFR('s18')[0].hosts.length);

  /* 3. the numbers: the reading's own U2.gas in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-1.html'));
  await rp.waitForFunction(()=>window.U2&&U2.gas&&U2.gas.vrms&&U2.gas.diffusionTime,null,{timeout:20000});
  const RG=await rp.evaluate(([MN2,MHE,DN2,D,T])=>{const G=U2.gas,atm={v:1,u:'atm'};return {vrmsN2:G.vrms(T,MN2),vrmsHe:G.vrms(T,MHE),vmeanN2:G.vmean(T,MN2),n:G.numberDensity(T,atm),spacing:G.spacing(T,atm),
    packing:G.packing(DN2*1e-9,T,atm),collisionRate:G.collisionRate(DN2*1e-9,T,atm,MN2),mfp:G.meanFreePath(DN2*1e-9,T,atm),d1:G.diffusionDistance(D*1e-4,60),d10:G.diffusionDistance(D*1e-4,600),
    d60:G.diffusionDistance(D*1e-4,3600),d40:G.diffusionDistance(D*1e-4,2400),t8:G.diffusionTime(D*1e-4,8),NA:G.NA,KB:G.KB,R:G.R_SI}},[MN2,MHE,DN2,DETOH,T25]);await rp.close();
  const rel=(a,b,r)=>Math.abs(a-b)<=(r||1e-9)*Math.max(1e-300,Math.abs(b));
  const UG=[['vrms(298.15 K, 28.01 g/mol), N₂ rms (m/s)',RG.vrmsN2,W.rmsN2,'515'],['vrms(298.15 K, 4.003 g/mol), He rms (m/s)',RG.vrmsHe,W.rmsHe,'1363'],
    ['vmean(298.15 K, 28.01 g/mol), N₂ mean speed (m/s)',RG.vmeanN2,W.vmeanN2,'475'],['numberDensity(298.15 K, 1 atm) ÷ 1000, molecules per liter (× 10²²)',RG.n/1000/1e22,W.perL/1e22,'2.461'],
    ['spacing(298.15 K, 1 atm), nm',RG.spacing*1e9,Math.cbrt(1e24/W.perL),'3.44'],['packing(0.364 nm, 298.15 K, 1 atm), %',RG.packing*100,Math.PI*Math.pow(DN2,3)/6/(1e24/W.perL)*100,'0.0622'],
    ['diffusionDistance(0.129 cm²/s, 1 min), cm',RG.d1*100,W.d1,'6.8'],['diffusionDistance(0.129 cm²/s, 10.0 min), cm',RG.d10*100,W.d10,'21.5'],['diffusionDistance(0.129 cm²/s, 1.00 h), cm',RG.d60*100,W.d60,'52.8'],
    ['diffusionDistance(0.129 cm²/s, 40 min), cm',RG.d40*100,W.d40,'43'],['diffusionTime(0.129 cm²/s, 8 m), s (× 10⁵)',RG.t8/1e5,W.cross/1e5,'8.27'],['the same in days',RG.t8/86400,W.days,'9.6']];
  const UGV=UG.map(([n,r,f,p])=>({n,reading:r,facts:f,printed:p,same:rel(r,f,1e-12),agrees:agrees(r,p)}));
  /* facts.js's spacing and share come from P ÷ kT, as the reading's U2.gas computes them (the printed 2.461 × 10²² per liter gives 3.4379 nm, the
     same 3.44) */
  ok(`the reading's own U2.gas, run in its page, agrees with facts.js to 1e-12 and with the printed value on every case it covers (${UGV.length}: ${UGV.map(u=>u.n.split(',')[0]+' '+u.printed).join('; ')})`,UGV.every(u=>u.same&&u.agrees),UGV.filter(u=>!u.same||!u.agrees));
  ok(`the reading's collisionRate(0.364 nm, 298.15 K, 1 atm) ${(RG.collisionRate/1e9).toFixed(2)} billion a second (its hard-sphere mean free path ${(RG.mfp*1e9).toFixed(1)} nm) and the slide's 475 m/s ÷ 65 nm ${(W.collide/1e9).toFixed(2)} billion both read "about 7 billion"; its constants NA, k, R are CODATA's (facts.js's)`,
    agrees(RG.collisionRate/1e9,'7')&&agrees(W.collide/1e9,'7')&&RG.NA===F.NA&&RG.KB===F.KB&&rel(RG.R,F.R,1e-12),{RG});
  const AR=ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* every number the slides print or draw, recomputed: [slide, the text as printed (DOM or canvas), recomputed value agreeing with it] */
  const NUM=[
    ['s03','8 m ÷ 500 m/s = 0.016 s.',agrees(W.fly,'0.016')],['s03','That is about a sixtieth of a second.',Math.abs(W.fly-W.sixtieth)/W.sixtieth<.05],['s03','0.016'+NB+'s',agrees(W.fly,'0.016')],
    ['s06','each cm² of wall takes about 3 × 10²³ hits a second.',agrees(W.hits/1e23,'3')],
    ['s09','A liter of air at 25 °C and 1 atm holds 2.461 × 10²² molecules.',agrees(W.perL/1e22,'2.461')],['s09','1.00 L = 1.00 × 10²⁴ nm³',true],
    ['s09','Share: 1.00 × 10²⁴ nm³ ÷ 2.461 × 10²² = 40.63 nm³',agrees(1e24/2.461e22,'40.63')],['s09','∛(40.63 nm³) = 3.44 nm, the typical spacing.',agrees(Math.cbrt(40.63),'3.44')],
    ['s09','3.44 nm ÷ 0.364 nm = 9.45: about nine diameters.',agrees(3.44/DN2,'9.45')],['s09','about 0.06%',agrees(W.fill,'0.06')],['s09','well under a thousandth of the space',W.fill/100<1e-3],
    ['s09','That is a hundred times too much.',agrees(6/W.fill,'100')],['s09','9.45',agrees(3.44/DN2,'9.45')],
    ['s10','300 K is twice 150 K, so the average kinetic energy doubles.',300/150===2],['s10','It rises by √2, about 1.4 times.',agrees(Math.SQRT2,'1.4')],
    ['s10','313.15 K ÷ 293.15 K = 1.068, about 7%',agrees(W.warm,'1.068')&&agrees((W.warm-1)*100,'7')],['s10','K = °C + 273.15',TK===273.15],['s10','The 300 K bar is twice as long as the 150 K bar.',true],
    ['s11','A helium atom has one-seventh the mass of a nitrogen molecule.',agrees(W.massRatio,'7')],
    ['s12','At 25 °C both gases have the same average kinetic energy: 6.17 × 10−²¹ J.',agrees(W.ke/1e-21,'6.17')],['s12','the root-mean-square speed: 515 m/s.',agrees(W.rmsN2,'515')],
    ['s12','Helium 1,363 m/s against nitrogen 515 m/s: 2.65 times as fast.',agrees(W.rmsHe,'1363')&&agrees(W.rmsN2,'515')&&agrees(W.rmsHe/W.rmsN2,'2.65')],['s12','√(28.01 ÷ 4.003) = 2.65',agrees(W.speedRatio,'2.65')],
    ['s12','Helium atoms move about 2.6 times as fast.',agrees(W.speedRatio,'2.6')],['s12','7 is the ratio of the masses.',agrees(W.massRatio,'7')],
    ['s14','No: 293 K to 313 K is only about 7%.',agrees((W.warm-1)*100,'7')],
    ['s15','In air, a molecule goes only about 65 nm between collisions.',true],['s15','At its average speed, 475 m/s, it collides about 7 billion times a second.',agrees(W.vmeanN2,'475')&&agrees(W.collide/1e9,'7')],
    ['s15','In one second it travels about half a kilometer of zig-zag.',agrees(W.vmeanN2/1000,'0.5')],
    ['s16','Ethanol in air at 298 K: D = 0.129 cm²/s.',DETOH===.129],['s16','1 minute: 6.8 cm. 1 hour: 53 cm.',agrees(W.d1,'6.8')&&agrees(W.d60,'53')],
    ['s16','In still air, ethanol diffuses about 53 cm in an hour.',agrees(W.d60,'53')],['s16','t = x² ÷ 6D = (800 cm)² ÷ (6 × 0.129 cm²/s)',true],['s16','= 8.27 × 10⁵ s, about 9.6 days',agrees(W.cross/1e5,'8.27')&&agrees(W.days,'9.6')],
    ['s16','about 10 days',agrees(W.days,'10')],['s16','15 times the distance takes 225 times as long.',agrees(W.far,'15')&&15*15===225],
    ['s17','Nitrogen condenses at 77 K (−196 °C) at 1 atm.',agrees(-W.cond,'196')],
    ['s19','t = 600 s',10.0*60===600],['s19','6Dt = 6 × 0.129 cm²/s × 600 s = 464.4 cm²',agrees(6*DETOH*600,'464.4')],['s19','x = √(464.4 cm²) = 21.5 cm',agrees(Math.sqrt(464.4),'21.5')&&agrees(W.d10,'21.5')],
    ['s19','6Dt = 6 × 0.129 cm²/s × 3,600 s = 2,786 cm²',agrees(6*DETOH*3600,'2786')],['s19','x = √(2,786 cm²) = 52.8 cm',agrees(Math.sqrt(2786),'52.8')&&agrees(W.d60,'52.8')],
    ['s19','Six times the time gives only √6 = 2.45 times the distance.',agrees(W.root6,'2.45')],['s19','13.2 diameters.',agrees(3.44/DHE,'13.2')],
    ['s19','600.30 K − 273.15 = 327.2 °C.',agrees(W.doubled,'327.2')&&(27.0+273.15)*2===600.3],['s19','Doubling 27 °C to 54 °C raises the energy only 9%.',agrees((W.rise54-1)*100,'9')],
    ['s19','About 43 cm, twice as far: √4 = 2.',agrees(2*21.5,'43')&&agrees(W.d40,'43')&&Math.sqrt(4)===2],['s19','21.5'+NB+'cm',agrees(W.d10,'21.5')],['s19','52.8'+NB+'cm',agrees(W.d60,'52.8')],
    ['s21','They fill only about 0.06% of the space.',agrees(W.fill,'0.06')],['s21','In air the molecules are about nine diameters apart.',agrees(W.ratio,'9')],
    ['s24','About nine diameters apart: they fill well under 1% of the space.',agrees(W.ratio,'9')&&W.fill<1],['s24','about ten days',agrees(W.days,'10')]];
  const NV=NUM.map(([sid,t,v])=>{const c=canvasOfSlide(sid).map(nb);return {sid,t,v:!!v,seen:DT[sidx(sid)].includes(t.replace(/ ([.,:;?])/g,'$1'))||c.some(x=>x.includes(nb(t)))}});
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));
  /* the canvas numbers by meta: the speed chart's rms texts, the spacing's ratio, the root chart's points, the flight */
  const CN=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta;
    if(h.sim==='speedChart'&&/rms/.test(h.stage))CN.push({at:x.sid+' f'+x.f,v:m.rmsText.N2+' '+m.rmsText.He,ok:agrees(W.rmsN2,'515')&&m.rmsText.N2==='515'+NB+'m/s'&&m.rmsText.He==='1,363'+NB+'m/s'&&h.texts.concat(h.labels).some(t=>t.includes('515'))});
    if(h.sim==='spacing')CN.push({at:x.sid+' f'+x.f,v:m.ratioText,ok:m.ratioText==='9.45'&&agrees(W.ratio,'9.45')});
    if(h.sim==='rootChart')m.points.forEach(p=>CN.push({at:x.sid+' f'+x.f,v:p.text,ok:agrees(F.dist(p.tmin),p.text.split(NB)[0])}));
    if(h.sim==='room'&&h.stage==='fly')CN.push({at:x.sid+' f'+x.f,v:m.fly.text,ok:m.fly.text==='0.016'+NB+'s'&&agrees(W.fly,'0.016')})}));
  ok(`the numbers drawn on the canvases agree with facts.js (${CN.length}: ${[...new Set(CN.map(c=>c.v))].join(', ')})`,CN.length>=8&&CN.every(c=>c.ok),CN.filter(c=>!c.ok));

  /* 4. forbidden: no "STP", "effusion", "Graham" or ellipsis anywhere (slides, feedback, canvas texts and zoom units, notes) */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/…|\.\.\.|\bSTP\b|effusion|Graham/i;
  const noteBad=NT.map((n,i)=>BADW.test(n.aside+' '+n.frames.join(' '))?'slide '+(i+1)+': '+(n.aside+' '+n.frames.join(' ')).match(BADW)[0]:null).filter(Boolean);
  ok(`no "STP", "effusion", "Graham" or ellipsis in the slides' text and feedback (${DT.length} slides), the canvas texts and zoom units of every frame (${canvasT.length}) or the notes`,!DT.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t))&&!noteBad.length,
    {slides:DT.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t)),notes:noteBad});
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM) */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));
  /* no air current or zig-zag before slide 15: no trail, no current, no "zig-zag" or "current" on any frame before it */
  const early=FR.filter(x=>x.s<14),earlyBad=early.filter(x=>x.hosts.some(h=>h.shown&&(h.meta.trail===true||h.meta.currents===true))||/zig-zag|air current|currents/i.test(x.text+' '+cvs(x).join(' ')));
  ok(`no air current or zig-zag before slide 15 (${early.length} frames: no trail drawn, no current, no "zig-zag" or "current" on screen); no gasBox stage draws a trail on any slide`,!earlyBad.length&&!FR.some(x=>x.hosts.some(h=>h.shown&&h.sim==='gasBox'&&h.meta.trail!==false)),earlyBad.map(x=>x.sid+' f'+x.f));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its
     answer line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside
     the prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the
     prompt may show, cue words] */
  const PR=[['s02','Add eleven pucks at one end. What will the table look like soon?','s02-sim','crowd','They glide, collide and spread over the whole table.',['spread over','whole table'],/spread|whole/i],
    ['s03','Air molecules move at about 500 m/s. How long could one take to cross 8 m?','s03-sim','fly','If it flew straight: 8 m ÷ 500 m/s = 0.016 s.',['0.016','sixtieth'],/0\.016|sixtieth|straight/i],
    ['s06','Lift the divider. Will the gas particles slow down and stop?','s06-sim','fill/play','The particles never stop. They spread through the whole box.',['never stop','spread through'],/never|spread/i],
    ['s08','Push both plungers equally hard. How far will each one move?','s08-sim','push','The air squeezes into a much smaller space. The water barely moves.',['barely moves','much smaller space'],/barely|smaller/i],
    ['s09','About how many molecule widths is the spacing?','s09-sim','ruler','3.44 nm ÷ 0.364 nm = 9.45: about nine diameters.',['9.45','nine diameters','about 9 diameters'],/9|nine/i],
    ['s10','Heat the gas. Do its particles get bigger, or faster?','s10-sim','t300','At 300 K they move faster on average. They stay the same size.',['faster on average','same size'],/same size|faster on/i],
    ['s11','Which particles move faster on average?','s11-sim','mix/play','The small, light helium atoms move faster on average.',['helium atoms move faster','light helium'],/helium.*fast/i],
    ['s12','Do all the nitrogen molecules move at one speed?','s12-sim','n2','Nitrogen at 25 °C: a wide spread of speeds.',['wide spread','almost still'],/spread|wide/i],
    ['s12','Will helium\'s speeds spread wider or narrower?','s12-sim','both','Helium at 25 °C: its bars spread further right.',['further right'],/wider|further/i],
    ['s15','Will the ringed molecule cross the box in a straight line?','s15-sim','play','Follow the ringed molecule. Its path is a zig-zag of short straight lines.',['zig-zag'],/zig/i],
    ['s16','How soon will the scent reach the right half?','s16-sim','play','They wander. Few reach the right half.',['Few reach','wander'],/few|wander/i],
    ['s16','Start again with the air removed. How will the scent move now?','s16-sim','noair','With no air to hit, the scent crosses at once.',['crosses at once','no air to hit'],/at once|cross/i],
    ['s17','Squeeze the gas hard. Which postulate might stop fitting?','s17-sim','squeeze','Now the molecules fill a real share of the space. Postulate 2 fails.',['Postulate 2 fails','real share'],/postulate 2|share/i],
    ['s17','Cool the gas to 80 K and switch on attractions. What will the molecules do?','s17-sim','cold','With attractions on, the slow molecules stay close and gather.',['stay close and gather','just slows down'],/gather|close|slow/i],
    ['s18','Bernoulli had the idea in 1738. How soon did scientists take it up?',null,null,'More than a century. Each step was tested against measurements.',['century','1857'],/century|1857|clausius/i]];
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
  /* the answer pictures and their marks only from their answer frame on (plan section 10 item 2) */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans);
  const AP=[['s06','s06-sim','wall marks',h=>h.meta.marks===true,'hits'],['s08','s08-sim','the close-ups',h=>!!h.meta.closeUp,'inside'],['s10','s10-sim','the energy bars',h=>!!h.meta.bars,'t300/bar'],
    ['s11','s11-sim','the bars',h=>!!h.meta.bars,'mix/bars'],['s12','s12-sim','the helium rms line',h=>(h.meta.lines||[]).includes('He'),'both/rms'],['s15','s15-sim','the collision counter',h=>h.meta.counter===true,'count']];
  const APV=AP.map(([sid,id,what,pred,st])=>{const fx=FIRST(sid,id,pred),af=ansF(sid),stF=FIRST(sid,id,h=>h.stage===st);return {sid,what,first:fx,answer:af,stage:stF,ok:fx>af&&af>=0&&fx===stF}});
  ok(`no answer picture before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}; the wall marks only on hits and sum, the bars only on t300/bar and mix/bars`,
    APV.every(a=>a.ok)&&!FR.some(x=>x.hosts.some(h=>h.shown&&h.sim==='gasBox'&&(h.meta.marks!==(h.stage==='hits'||h.stage==='sum')||!!h.meta.bars!==(h.stage==='t300/bar'||h.stage==='mix/bars')))),APV.filter(a=>!a.ok));

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line, feedback of the two wrong options] */
  const PLAN={s06:['Where does the pressure of a gas come from?',['The weight of the molecules resting on the bottom','The molecules pushing each other apart','Collisions of the molecules with the container walls'],'col','C','Each molecule that hits a wall pushes on it.',
      {A:'The molecules do not rest. They hit every wall, the top and sides included.',B:'The theory says the molecules exert no forces on each other. The push comes from their collisions with the walls.'}],
    s07:['A gas spreads to fill every part of its container. Which postulate explains this?',['1 · continuous straight-line motion','3 · pressure from wall collisions','5 · average kinetic energy and temperature'],'col','A','The molecules never stop, so they reach every part of the container.',
      {B:'That postulate is about the push on the walls, not about reaching every part.',C:'That postulate links speed and temperature. Filling the container comes from constant motion.'}],
    s08:['Which postulate explains why only the air squeezes?',['Pressure comes from collisions with the walls.','Gas molecules are tiny and far apart: mostly empty space.','Gas molecules attract each other strongly.'],'col','B','Pushing closes up the empty space. In water the particles already touch.',
      {A:'That explains the push on the plunger. It does not explain the room to squeeze.',C:'The theory assumes no attractions. The room comes from the empty space.'}],
    s09:['Think of air at 25 °C and 1 atm. About what share of its volume do the molecules themselves fill?',['about 60%','about 6%','about 0.06%'],'row','C','About nine diameters apart: the molecules fill well under a thousandth of the space.',
      {A:'That would be a liquid, with its particles touching. A gas is mostly empty space.',B:'That is a hundred times too much. The molecules fill well under 1% of the space.'}],
    s10:['A gas is warmed from 150 K to 300 K. What happens to the average kinetic energy?',['It rises four times.','It doubles.','It rises by √2, about 1.4 times.'],'col','B','300 K is twice 150 K, so the average kinetic energy doubles.',
      {A:'The average kinetic energy follows the kelvin temperature directly, not its square.',C:'√2 is how much the average speed rises. The energy doubles.'}],
    s11:['Helium and nitrogen share a box at 300 K. Which have the greater average kinetic energy?',['Neither: both have the same average.','The nitrogen molecules, because they are heavier','The helium atoms, because they move faster'],'col','A','Every gas at one temperature has the same average kinetic energy.',
      {B:'Heavier particles move slower, by just enough that the average energy is the same.',C:'Helium is faster but lighter. The two effects cancel.'}],
    s12:['Helium and nitrogen share one temperature. How do their average speeds compare?',['They move at the same speed.','Helium atoms move about 7 times as fast.','Helium atoms move about 2.6 times as fast.'],'col','C','√(28.01 ÷ 4.003) = 2.65',
      {A:'The average kinetic energies match, not the speeds.',B:'7 is the ratio of the masses. The speeds differ by its square root.'}],
    s15:['A nitrogen molecule in air moves at about 500 m/s. Why does it zig-zag?',['It slows down and speeds up.','It hits a molecule about every 65 nm and turns.','Other molecules attract it sideways.'],'col','B','It goes straight between collisions, but those lines are very short.',
      {A:'Its speed changes only in collisions. The zig-zag comes from the turns.',C:'The ideal model has no attractions. The turns come from collisions.'}],
    s16:['In still air, ethanol diffuses about 53 cm in an hour. How long would diffusion alone take to cross 8 m?',['about 10 days','about 15 hours','about 2 minutes'],'row','A','t = x² ÷ 6D = (800 cm)² ÷ (6 × 0.129 cm²/s) = 8.27 × 10⁵ s, about 9.6 days',
      {B:'The distance grows only with √t. 15 times the distance takes 225 times as long.',C:'That is what an air current can do. Diffusion through still air is far slower.'}],
    s17:['At 80 K with attractions on, the model\'s nitrogen clumps. Which postulate stops describing it?',['1 · continuous straight-line motion','5 · average kinetic energy and temperature','4 · no forces between the molecules'],'col','C','Slow molecules stay close, and dispersion forces hold them: condensation begins.',
      {A:'The molecules still move. What has changed is that their attractions now matter.',B:'The temperature still sets the average kinetic energy. The new part is the attraction.'}],
    s18:['Why is the kinetic molecular theory a theory, not a law?',['It has not been tested yet.','It explains gas behavior with a model of moving particles.','It is only a guess about gases.'],'col','B','A law describes a pattern. A theory explains why it happens.',
      {A:'It has been tested for over 150 years. A theory is a well-tested explanation.',C:'A scientific theory is supported by many lines of evidence.'}]};
  /* slide 8's answer line without its letter (the side column's answer frame holds 35 words: the report's cut); the "Right." line ends
     with a full stop where the plan's answer line has none */
  const NOLETTER={s08:true};
  const PN={'s04-q1':['How close together are the molecules of air?',['Touching, as in a liquid','Far apart, with mostly empty space between','About one molecule apart']],
    's04-q2':['In nitrogen at one temperature, do all the molecules move at the same speed?',['Yes: one temperature means one speed.','Yes, until the gas is heated.','No: some move slowly and some move fast.']],
    's04-q3':['Real gases are not perfect. When do they act most like the model?',['At low pressure and high temperature','At high pressure and low temperature','Only at 0 °C and 1 atm']]};
  const CQbad=[],dot=s=>/[.?!]$/.test(s)?s:s+'.';
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===sid+'-check');const want=['A','B','C'].map(k=>k===Rt?'Right. '+dot(a):fb[k]);
    if(!c||c.q!==q||!eq(c.opts,o)||!eq(c.fb,want)||c.ans!==(NOLETTER[sid]?a:Rt+'. '+a)||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,fb:want,ans:Rt+'. '+a}})});
  Object.entries(PN).forEach(([id,[q,o]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!=='col'||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok(`the eleven checks and the three Predict now questions: question, options, feedback lines ("Right." and the plan's reason for the right option, the plan's line for each wrong one, 34 px or more, sentences of 14 words or fewer) and answer line as plan section 5 prints them (the report's cut: slide 8's answer line without its letter); Predict now in pick mode, stacked, no right option`,
    CQ.length===14&&!CQbad.length&&fbw,CQbad);
  const RIGHT={s06:'C',s07:'A',s08:'B',s09:'C',s10:'B',s11:'A',s12:'C',s15:'B',s16:'A',s17:'C',s18:'B'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[],ans:'',fb:[]};return {sid,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 12: C, A, B, C, B, A, C; slides 15 to 18: B, A, C, B), data-ok on that option only, its feedback line the "Right." line, the answer line starting with the letter (slide 8's excepted)`,
    LT.map(x=>x.right.join('')).join(', ')==='C, A, B, C, B, A, C, B, A, C, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&(NOLETTER[x.sid]||x.ans===x.L+'. ')&&/^Right\./.test(x.fb)),LT);
  const LAY=CQ.map(c=>c.id.slice(0,3)+' '+c.lay);
  ok(`the option layouts: one row on slides 9 and 16, stacked on slides 4, 6, 7, 8, 10, 11, 12, 15, 17 and 18 (${LAY.join(', ')})`,CQ.every(c=>c.lay===(['s09-check','s16-check'].includes(c.id)?'row':'col')),LAY);
  /* each check: the answer as the frames before the check may not show it */
  const CK={s06:/hits? (on )?a wall pushes|Each mark is one hit/i,s07:/reach every part/i,s08:/closes up the empty space|already touch/i,s09:/0\.06|thousandth|well under 1%/,s10:/doubles|twice/i,
    s11:/same average kinetic energy/i,s12:/2\.6/,s15:/65 nm/,s16:/10 days|9\.6 days|8\.27/,s17:/dispersion|condensation begins/i,s18:/law describes a pattern|explains why it happens/i};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    const alone=sid==='s08'?(shownH(Q).length===1&&shownH(Q)[0].stage==='push'):!shownH(Q).length;
    ok(`slide ${sn(sid)} check frame ${qf}: ${sid==='s08'?'the check in the side column beside the syringes at the end of push':'the check alone (its subject in its stem), no animation shown'}, the answer line hidden, no option marked, no answer elsewhere on the slide (${pre.source})`,
      Q.checkShown&&alone&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, ${sid==='s08'?'the syringes still at push':'no animation shown'}`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].startsWith(sid+'-'+RIGHT[sid].toLowerCase()+' ')&&/right/.test(A.marked[0])
      &&(sid==='s08'?shownH(A).length===1&&shownH(A)[0].stage==='push':!shownH(A).length),{af,qf,marked:A.marked});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  const CUE=Object.keys(RIGHT).map(sid=>{const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);return {sid,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check'),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.ans);
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok('the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option',
    CUE.every(c=>/▶\s*check$/.test(c.q||'')&&/▶\s*answer$/.test(c.a||''))&&!leak.length,{CUE,leak});

  /* 7. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg,.sbadge'+(drop?','+drop:'')).forEach(x=>x.remove());
      c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    const col=(q,prop)=>{const e=document.querySelector(q);return e?getComputedStyle(e)[prop]:null};
    return {dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),s03bank:all('#s03-st .bank>span'),dq24:one('#s24-B .dq p'),
      s02card:[one('#s02-an .tag'),one('#s02-an .anlt')],
      s13r:[1,2,3,4,5].map(i=>[one('#s13-r'+i+' .ro'),one('#s13-r'+i+' .rx')]),thread:one('#s13-th p'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14-q .card>p:not(.bank)'),s14f:all('#s14-q .frames li'),s14bank:all('#s14-q .bank>span'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:all('#s19-steps .steps li>span:last-child'),s19i:all('#s19-i .isteps li'),s19w:all('#s19-w .isteps li'),s19yq:one('#s19-yq p'),s19q:all('#s19-ydt .yq'),s19f:all('#s19-ydt .yf'),s19a:all('#s19-ydt .ya'),
      s20:all('#s20 .steprows li'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+'-pr p'),read:one('#'+p+'-read p'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think p'),one('#'+p+'-talk p')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason')})),hands:one('#s24 .handsup'),
      s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),t25k:all('#s25 .rate li b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t')),X(w.querySelector('.es')),X(w.querySelector('.m'))]),wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span','i'),legFill:['n2','he','etoh'].map(k=>col('#s05-leg circle.f-'+k,'fill')),legStroke:['n2','he','etoh'].map(k=>col('#s05-leg circle.f-'+k,'stroke')),
      legRing:document.querySelectorAll('#s05-leg circle[fill="none"]').length,legArc:col('#s05-leg path.k-an','stroke'),legT:col('#s05-leg .i-t','backgroundColor'),legN:col('#s05-leg .i-n','backgroundColor'),
      tokens:['--ink','--an','--temp','--e'].map(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
      m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      model:[...document.querySelectorAll('.slide')].filter(s=>[...s.querySelectorAll('.tag')].some(t=>t.textContent.trim()==='An everyday model')).map(s=>s.id),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),cls:Deck.slides.map(S=>S.el.className),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      badges:document.querySelectorAll('.sbadge').length,
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const DQ='Air molecules move at hundreds of meters per second. So why does a scent take minutes to cross a room?';
  ok(`slides 1, 3 and 24: the driving question in two sentences, "${DQ}" (slide 3's at 56 px or more), and slide 3's 60 s starter "I think the scent takes minutes because ____." with its bank (bump into, path, still air, slow down; brief 01a F3)`,
    T.dq1===DQ&&T.dq3===DQ&&T.dq24===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the scent takes minutes because ____.'])&&eq(T.s03bank,['bump into','path','still air','slow down'])&&sents(DQ).every(s=>words(s)<=14),{dq:[T.dq1,T.dq3,T.dq24],px:T.dq3px,f:T.s03f,bank:T.s03bank});
  ok('slide 2: the card labeled "An everyday model", "Real pucks slow down and stop on their own.", on slide 2 only; no chemistry on the slide',eq(T.s02card,['An everyday model','Real pucks slow down and stop on their own.'])&&eq(T.model,['s02'])
    &&!/molecule|particle|gas|nitrogen|atom/i.test(DT[1]),{card:T.s02card,model:T.model});
  const RV=[['A gas fills its container','Postulate 1: continuous straight-line motion'],['A gas can be compressed','Postulate 2: tiny particles, far apart'],['A gas pushes on its walls','Postulate 3: collisions with the walls'],
    ['A gas does not run down','Postulate 4: no forces, elastic collisions'],['Hotter gas, faster particles','Postulate 5: average kinetic energy ∝ kelvin temperature']];
  ok('slide 13: the review table\'s five rows (observation, then the postulate that explains it) as the reading prints them; the thread "Explain each one by what the particles do."; the write frame "A gas can be squeezed because its particles ____." with the bank tiny, far apart, empty space, touch',
    eq(T.s13r,RV)&&T.thread==='Explain each one by what the particles do.'&&eq(T.s13f,['A gas can be squeezed because its particles ____.'])&&eq(T.s13b,['tiny','far apart','empty space','touch']),{r:T.s13r,t:T.thread,f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook." with its three frames and the bank (3, hit, lighter, faster, 293); the three questions and answers as plan section 5 prints them',
    T.s14p==='Answer in your notebook.'&&eq(T.s14f,['Postulate ____: the particles ____ the walls.','Helium is ____, so it moves ____.','In kelvins, 20 °C is ____ K.'])&&eq(T.s14bank,['3','hit','lighter','faster','293'])
    &&eq(T.s14q,['A balloon stays round. Which postulate explains it?','At one temperature, why do helium atoms move faster than nitrogen molecules?','Air warms from 20 °C to 40 °C. Does its energy double?'])
    &&eq(T.s14a,['Postulate 3: the gas particles hit every part of the rubber.','They are lighter, and they carry the same average kinetic energy.','No: 293 K to 313 K is only about 7%.'])&&+roundK(20)===293,[T.s14p,T.s14f,T.s14bank,T.s14q,T.s14a]);
  function roundK(c){return Math.round(c+TK)}
  ok('slide 19: the four steps; the I do (10.0 minutes, 21.5 cm, "About the width of a sheet of paper.") and the we do (1.00 hour, 52.8 cm, the √6 line) one step per line, as plan section 5 prints them',
    eq(T.s19steps,['Write what is given, with units.','Pick the equation.','Put in the numbers with matching units.','Check that the answer makes sense.'])
    &&eq(T.s19i,['How far does ethanol typically diffuse in still air in 10.0 minutes?','t = 600 s','6Dt = 6 × 0.129 cm²/s × 600 s = 464.4 cm²','x = √(464.4 cm²) = 21.5 cm','About the width of a sheet of paper.'])
    &&eq(T.s19w,['Now 1.00 hour. How far does it diffuse?','6Dt = 6 × 0.129 cm²/s × 3,600 s = 2,786 cm²','x = √(2,786 cm²) = 52.8 cm','Six times the time gives only √6 = 2.45 times the distance.']),[T.s19steps,T.s19i,T.s19w]);
  const YQ=['1. At the same temperature and pressure, helium has the same 3.44 nm spacing. A helium atom is 0.26 nm across. How many diameters apart?','2. A gas is at 27.0 °C. To what °C must it be heated to double its average kinetic energy?',
    '3. In still air, a scent diffuses about 21.5 cm in 10 minutes. About how far in 40 minutes?'];
  ok('slide 19 you do: "Show each step with its units."; the three rows, their frames and the three answers as plan section 5 prints them; each frame completed by its answer\'s numbers (0.26 and 13.2; 300.15, 600.30 and 327.2; 2, 2 and 43)',
    T.s19yq==='Show each step with its units.'&&eq(T.s19q,YQ)&&eq(T.s19f,['3.44 nm ÷ ____ nm = ____ diameters','27.0 + 273.15 = ____ K; × 2 = ____ K; − 273.15 = ____ °C','√4 = ____, so ____ × 21.5 cm = ____ cm'])
    &&eq(T.s19a,['13.2 diameters. Helium is smaller, so it has more diameters of room.','600.30 K − 273.15 = 327.2 °C. Doubling 27 °C to 54 °C raises the energy only 9%.','About 43 cm, twice as far: √4 = 2.'])
    &&agrees(3.44/0.26,'13.2')&&(27.0+273.15).toFixed(2)==='300.15'&&(2*300.15).toFixed(2)==='600.30'&&agrees(600.30-273.15,'327.2')&&2*21.5===43,[T.s19yq,T.s19q,T.s19f,T.s19a]);
  ok('slide 20: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "did you say what the particles do?"',T.s20.length===5&&/Think · 30 s/.test(T.s20[0])&&/Talk · 60 s/.test(T.s20[1])&&/Write · 90 s/.test(T.s20[2])
    &&/^Self-check.*did you say what the particles do\?/i.test(T.s20[3])&&/^Compare/.test(T.s20[4]),T.s20);
  const CPX=[{prompt:'A student draws air as particles touching, like a liquid. Explain the error.',frames:['In air the molecules are about ____ diameters apart.','They fill only about ____ of the space.','That is why air can be ____.'],fill:[['nine'],['0.06%'],['squeezed']],
      bank:['nine','0.06%','squeezed','empty space','touch'],sample:'In air the molecules are about nine diameters apart. They fill only about 0.06% of the space. That is why air can be squeezed.',crit:/nine diameters.*0\.06%.*empty space/},
    {prompt:'A student says heating a gas makes its particles bigger. Explain the error.',frames:['Heated particles keep their ____.','On average they move ____.','Their average ____ rises with the kelvin temperature.'],fill:[['size'],['faster'],['kinetic energy']],
      bank:['size','faster','kinetic energy','slower','bigger'],sample:'Heated particles keep their size. On average they move faster. Their average kinetic energy rises with the kelvin temperature.',crit:/size.*faster.*kinetic energy ∝ kelvin/},
    {prompt:'Nitrogen is squeezed hard and cooled until it starts to condense. Which two postulates fail, and why?',frames:['Postulate ____ fails: the molecules fill a real share of the space.','Postulate ____ fails: slow molecules ____ each other.'],fill:[['2'],['4','attract']],
      bank:['2','4','attract','dispersion forces','space'],sample:'Postulate 2 fails: the molecules fill a real share of the space. Postulate 4 fails: slow molecules attract each other.',crit:/postulate 2.*postulate 4.*dispersion forces/}];
  CPX.forEach((x,i)=>{const c=T.cp[i];ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; the criteria as questions; the read line a question; the sample the frames completed; the think and talk lines`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&c.sample===x.sample&&x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ')===x.sample&&c.crit.every(s=>/\?$/.test(s))&&x.crit.test(c.crit.join(' '))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',c)});
  ok('slide 24 the three predictions: B, C, A with plan section 5\'s reasons; each option slide 4\'s option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['B','Far apart, with mostly empty space between','About nine diameters apart: they fill well under 1% of the space.'],['C','No: some move slowly and some move fast.','A wide spread of speeds. The temperature sets their average kinetic energy.'],
      ['A','At low pressure and high temperature','Then the molecules are far apart and fast.']])&&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  ok('slide 24 the exit ticket: the driving question on screen; the four claim, evidence and reasoning frames (the reading\'s starters); the bank (8, the reading\'s); the self-check as four chips; the two samples the frames completed',
    eq(T.s24f,['The scent crosses the room in minutes because ____.','The numbers show that diffusion alone would take ____.','Air molecules move fast, but each one ____.','Because of these collisions, diffusion through still air ____.'])
    &&eq(T.s24b,['collision','mean free path','zig-zag','diffusion','√(6Dt)','days','air currents','postulate'])&&eq(T.s24c,['air currents carry it','about ten days by diffusion','a zig-zag of collisions','billions of collisions a second'])
    &&T.s24s[0]===[fill(T.s24f[0],['air currents carry it']),fill(T.s24f[1],['about ten days'])].join(' ')&&T.s24s[1]===[fill(T.s24f[2],['collides billions of times a second']),fill(T.s24f[3],['is slow'])].join(' '),[T.s24f,T.s24b,T.s24c,T.s24s]);
  const ICAN=['describe the five postulates and explain what a gas does.','relate temperature to kinetic energy, compare speeds, and explain slow diffusion.','explain when real gases fail the model, and how the theory grew.'];
  ok('slide 5 the three "I can" lines (7.1.1 to 7.1.3) as plan section 5 prints them, and slide 25 the same three targets with the review lines "slides 6 to 9", "slides 10 to 12, 15, 16", "slides 17, 18"',
    eq(T.ican,ICAN)&&eq(T.icanK,['7.1.1','7.1.2','7.1.3'])&&eq(T.t25,ICAN)&&eq(T.t25k,['7.1.1','7.1.2','7.1.3'])&&eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12, 15, 16','Review: slides 17, 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards (Match the postulates, 6 observations; Energy and speed, 4 cases; Diffusion and real gases, 4 cases) and "Next: Lesson 7.2 uses the third postulate to explain gas pressure."',
    eq(T.m26,[['Match the postulates','6 observations'],['Energy and speed','4 cases'],['Diffusion and real gases','4 cases']])&&T.n26==='Next: Lesson 7.2 uses the third postulate to explain gas pressure.',[T.m26,T.n26]);
  const COG=[['kinetic molecular theory','teoría cinética molecular','a model that explains gases by the motion of their particles'],['postulate','postulado','a starting statement of a theory, tested against observations'],
    ['ideal gas','gas ideal','a model gas that behaves exactly as the theory describes'],['average kinetic energy','energía cinética promedio','the energy of motion of the particles, averaged over all of them'],
    ['diffusion','difusión','the spreading of one substance through another by random motion']];
  ok('slide 5 five word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them, each meaning 14 words or fewer',eq(T.wc,COG)&&T.wcIcon&&COG.every(c=>words(c[2])<=14),T.wc);
  const gl={};for(const m2 of READ.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').toLowerCase(),es:m2[3]};
  const KEYW={'kinetic molecular theory':['model','explains','gases','motion of their particles'],postulate:['starting point of a theory','tested against observations'],'ideal gas':['model gas that behaves exactly as the kinetic molecular theory describes'],
    'average kinetic energy':['kinetic energy of the particles','averaged over all of them'],diffusion:['spreading','one substance through another','random motion']};
  ok('slide 5 the cognates match the reading\'s glossary (unit7/reading-7-1.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition',COG.every(([t,es])=>gl[t]&&gl[t].es===es&&KEYW[t].every(w=>gl[t].d.includes(w))),
    COG.map(([t,es])=>({t,es,gloss:gl[t]})));
  const hex=c=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c||'');return m?'#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''):c};
  ok(`slide 5 the Unit 7 legend: four entries word for word, "pressure (P)" (a hit-mark arc in --an on a wall line), "temperature (T)" (--temp), "particles (number, speed, energy)" (--e), "gas particle (color = which gas)" with the nitrogen, helium and ethanol discs in the reading's SP colors (${[SPT.N2.color,SPT.He.color,SPT.EtOH.color].join(', ')}), each with its --ink outline and ethanol's inner ring`,
    eq(T.legend,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas)'])&&eq(T.legFill.map(hex),[SPT.N2.color,SPT.He.color,SPT.EtOH.color])&&T.legStroke.every(c=>hex(c)===T.tokens[0].toLowerCase())
    &&T.legRing===1&&hex(T.legArc)===T.tokens[1].toLowerCase()&&hex(T.legT)===T.tokens[2].toLowerCase()&&hex(T.legN)===T.tokens[3].toLowerCase(),{legend:T.legend,fill:T.legFill.map(hex),stroke:T.legStroke.map(hex),ring:T.legRing,arc:hex(T.legArc),t:hex(T.legT),n:hex(T.legN),tokens:T.tokens});

  /* 8. B6: the captions frame by frame. Every shown particle box carries its caption (the slowdown and drawn factor its own); the room
     its sketch line on every room frame; the syringes their simulation line on every syringes frame and the sketch line on inside; the
     spacing its to-scale line (on the canvas); nothing else, and no caption on a frame without a picture (slide 8's side column excepted) */
  const ROOMC='A sketch, not to scale: the molecules are drawn far larger.',SYRC='A simulation: a drawing, not to scale.',SKC='A sketch, not to scale.',SPC='To scale: each nitrogen molecule\'s average space in air at 25'+NB+'°C and 1'+NB+'atm.';
  const CAPF=FR.map(x=>{const want=[],canvas=[];x.hosts.filter(h=>h.shown).forEach(h=>{const m=h.meta;
      if(['gasBox','path','diffuse','realGas'].includes(h.sim))want.push(m.caption);if(h.sim==='room')want.push(ROOMC);if(h.sim==='syringes'){want.push(SYRC);if(h.stage==='inside')want.push(SKC)}
      if(h.sim==='spacing')canvas.push(SPC)});
    if(x.sid==='s08'&&x.checkShown&&!want.includes(SYRC))want.push(SYRC);
    const got=x.caps.map(c=>c.t),cv=cvs(x).map(nb),cvOK=canvas.every(c=>cv.some(t=>t===nb(c)||t.includes(nb(c))||nb(c).includes(t)&&t.length>20));
    return {k:x.sid+' f'+x.f,want:want.map(nb).sort(),got:got.map(nb).sort(),canvas,cvOK,px:x.caps.map(c=>c.px)}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||!c.cvOK||c.px.some(p=>p<34));
  const nOf=t=>CAPF.filter(c=>c.got.some(g=>g.startsWith(t))).length;
  ok(`B6: every frame's caption lines in the band are exactly its pictures' (particle boxes ${nOf('A model')}, room ${nOf('A sketch, not to scale: the')}, syringes ${nOf('A simulation')}, close-ups ${CAPF.filter(c=>c.got.includes(SKC)).length}; the spacing's on the canvas ${CAPF.filter(c=>c.canvas.length).length}), 34 px or more; none on a frame without a picture but slide 8's check and answer`,
    !capBad.length,capBad);
  const CAPS=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown&&h.meta.caption).map(h=>h.sim+': '+h.meta.caption))))];
  const capS=CAPS.map(c=>({c,w:Math.max(...sents(c.replace(/^\w+: /,'')).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions)`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));
  /* 9. B7: no badge */
  ok('B7: 7.1 runs no lab and shows no reaction: no status badge on any slide or frame',!T.badges&&FR.every(x=>!x.badges),T.badges);
  /* 10. the notes (B7, B11) */
  const N0=nb(notesOf(0)),where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const SAFE='mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations.';
  ok(`B7: the blueprint's 1(C) line in the cover notes; "never heat a sealed container" in the notes of slides 8 and 10 (found on ${where(/never heat a sealed container/i).join(', ')})`,N0.includes(SAFE)&&[8,10].every(i=>where(/never heat a sealed container/i).includes(i)));
  const quotes=(notesOf(6).match(/"[^"]{20,}"/g)||[]).length;
  ok(`B11: slide 7's notes hold the five OpenStax postulates in quotation marks (${quotes} quoted passages) and "For helium, read atoms for molecules."`,/OpenStax/.test(notesOf(6))&&quotes>=5&&/For helium, read atoms for molecules/.test(notesOf(6)),quotes);
  ok(`B11: the Honors box only in slide 12's notes (${where(/√\(3RT\/M\)/).join(', ')}), written out (421 m/s, 475 m/s, Maxwell 1859, the Maxwell–Boltzmann distribution), never on screen`,
    eq(where(/√\(3RT\/M\)/).filter(i=>i!==1),[12])&&['421 m/s','475 m/s','1859','Maxwell–Boltzmann'].every(w=>notesOf(11).includes(w))&&!DT.some(t=>/Honors|3RT\/M/.test(t)),{at:where(/√\(3RT\/M\)/)});
  const BANK={9:'u71-r4',10:'u71-r6',15:'u71-r7',16:'u71-r8',18:'u71-r12',19:'u71-r9'};
  ok(`B11: the bank's other items said on their slides (${Object.entries(BANK).map(([s,b])=>b+' on '+s).join(', ')})`,Object.entries(BANK).every(([s,b])=>notesOf(+s-1).includes(b)),Object.entries(BANK).map(([s,b])=>[s,b,notesOf(+s-1).includes(b)]));
  const CUT=[8,9,11,15,16,18];
  ok(`B11: the bank's full stem and options in the notes wherever a check's stem is cut (plan call 6: r2, s2, s3, r7, s6 and s8 on slides ${CUT.join(', ')}), and the reading's on-your-own lines on slide 9's answer`,
    CUT.every(i=>/bank's full stem/i.test(notesOf(i-1))&&/option/i.test(notesOf(i-1)))&&/0\.0622%/.test(notesOf(8)),CUT.map(i=>[i,/bank's full stem/i.test(notesOf(i-1)),/option/i.test(notesOf(i-1))]));
  const MIS=['The molecules of a gas are packed closely together, as in a liquid.','At one temperature, all the particles of a gas move at the same speed.','Helium atoms are faster, so they carry more energy than nitrogen molecules at the same temperature.',
    'A scent crosses a room by diffusion, because its molecules move at hundreds of meters per second.','Heating a gas makes its particles bigger.'];
  const MW=MIS.map(m=>({m,at:where(new RegExp(esc(m)))}));
  ok(`B11: the blueprint's five misconceptions in its words in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const COV=[/7\.2 pressure from collisions/,/7\.3 and 7\.4/,/7\.5/,/7\.6 mixtures/,/Period 1 ends at slide 13/,/Unit 4/,/dispersion forces/,/Slide 9 shows the real spacing to scale/,/Colors are a code/,/Honors/,/slide 12/,
    /OpenStax Chemistry 2e 9\.5 and 9\.6/,/NIST CODATA 2022/,/Seinfeld and Pandis/,/NIST TN 2279/,/21 CFR 169\.175/,/NIST WebBook/,/PubChem/,/Ismail, Khulbe and Matsuura 2015/,/Matteucci/,/Flamm 1998/,/Stanford Encyclopedia/,/R800/,/If air molecules move at hundreds of meters per second, why does a scent take minutes to cross a room\?/];
  ok('B11: the cover notes hold the blueprint\'s driving question, the order of lessons, the pacing, Unit 4\'s dispersion forces, the models, the safety line, the Honors pointer, the blueprint\'s boundary, the sources and the clicker map',COV.every(r=>r.test(N0))&&/pinhole/.test(N0),
    COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const PLANMIN=[0.5,2.5,3.5,2,2.5,4.5,4.5,4,4.75,5,4.25,5,3.5,2.5,4.5,5.5,5,3.75,7,1,3.25,3.25,3.25,5.5,1.5,0.5];
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json and to the plan's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (46.5 each)`,T.ids.every((id,i)=>Math.abs(TS[id]-BUD[id])<1e-6&&Math.abs(TS[id]-PLANMIN[i])<1e-6)&&Math.abs(P1-46.5)<1e-6&&Math.abs(P2-46.5)<1e-6,TS);
  /* 11. motion on (plan section 10 item 9, B2), reached by PageDown at the walk's conditions (1920 × 1080, F5), each paint's discs logged
     (window.__T71REC, the bench's probe). Every stage that enters a frame or changes on it is one of: an opening (a live stage entered from
     rest, or a host entering fresh at a live stage): at 150 ms no disc 3 px or more from the picture before the press (or its first
     paint), and moving by 3 s; a change (a live stage after a live stage on screen) or a resume (a live stage on a host that was hidden
     after a live stage): no jump, the bench's rule, the fastest disc of a paint in the first 1.5 s (the step across the change included)
     no more than twice the fastest of the 3 s before; a static stage: the same picture at 1.1 s and 3 s, and a tween that keeps its
     discs eases in (3 px or less at 150 ms) */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;
    if(was&&was.shown&&was.stage===h.stage)return;const isLive=st=>F.LIVE[h.sim].includes(st);
    const lastShown=slideFR(x.sid).slice(0,x.f).reverse().map(r=>r.hosts.find(p=>p.id===h.id)).find(q=>q&&q.shown),enter=!was||!was.shown;
    const kind=!isLive(h.stage)?'static':lastShown&&isLive(lastShown.stage)?(enter?'resume':'change'):'open';
    ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,stage:h.stage,from:lastShown?lastShown.stage:null,enter,kind})})});
  const RST=[];{/* under the test's clock, as the bench (60 paints a second exactly) */
    const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const merr=[];
    cp.on('console',m=>{if(m.type()==='error')merr.push(m.text())});cp.on('pageerror',e=>merr.push('pageerror: '+e.message));
    await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
    /* the clock stands still between runs (pauseAt), so a press's own work takes no time on it: every paint is 1/60 s after the last */
    await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
    const run=ms=>cp.clock.runFor(ms);await cp.keyboard.press('F5');await run(500);
    /* the probe's log, each paint tagged with the host's visibility (the engine pauses a hidden host; its layout moves while hidden, unseen) */
    await cp.evaluate(()=>{window.__T71REC=1;window.__hook71=id=>{const h=document.getElementById(id);const hid=()=>{for(let e=h;e&&e.classList;e=e.parentElement){if(e.classList.contains('blk')&&!e.classList.contains('on'))return true;if(e.classList.contains('slide'))break}return false};
      const a=[];a.push=function(e){e.vis=!hid();e.w=performance.now()/1000;return Array.prototype.push.call(this,e)};h.__t71log=a};document.querySelectorAll('.sim[data-sim]').forEach(h=>__hook71(h.id))});
    const snap=id=>cp.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]};return {d:B.shapes.filter(q=>q.disc).map(q=>[(q.x0+q.x1)/2,(q.y0+q.y1)/2]),
      all:JSON.stringify(B.labels.map(l=>[l.text,Math.round(l.x0*2)/2,Math.round(l.y0*2)/2]).concat(B.shapes.map(q=>[q.kind,Math.round(q.x0*2)/2,Math.round(q.y0*2)/2,Math.round(q.x1*2)/2,Math.round(q.y1*2)/2])))}},id);
    const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=[...(h.__t71log||[])];__hook71(id);
      return L.filter(e=>Array.isArray(e.P)&&e.live&&e.vis).map(e=>({w:e.w,s:e.s,P:e.P.map(p=>[p[0],p[1],p.length>6?p[6]:null])}))},id);
    const moved=(a,b)=>a&&b&&a.d.length===b.d.length?Math.max(0,...a.d.map((p,i)=>Math.hypot(p[0]-b.d[i][0],p[1]-b.d[i][1]))):null;
    const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=q[2]==null?a.P[n]:a.P.find(r=>r[2]===q[2]);if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
    const step=L=>L.slice(1).map((p,j)=>disp(L[j],p));
    const CHART=['speedChart','rootChart','spacing'],runs={};
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];let at=await cp.evaluate(()=>Deck.state());
      /* on the same slide the walk's own presses reach the frame before (a hidden host stays paused); elsewhere Deck.go */
      if(at.s===pf[0]&&at.f<pf[1]){while(at.f<pf[1]){await cp.keyboard.press('PageDown');await run(300);at=await cp.evaluate(()=>Deck.state())}}
      else if(at.s!==pf[0]||at.f!==pf[1])await cp.evaluate(([s,f])=>Deck.go(s,f),pf);
      await run(1600);const before=(runs[e.id]||[]).concat(await take(e.id)),pre=e.enter?null:await snap(e.id);
      await cp.keyboard.press('PageDown');await run(34);const first=await snap(e.id);await run(116);const s150=await snap(e.id);await run(950);const s1100=await snap(e.id);
      await run(1900);const s3000=await snap(e.id);const st=await cp.evaluate(()=>Deck.state());
      const after=(await take(e.id)).filter(p=>p.s===e.stage);runs[e.id]=after;
      const reached=st.s===e.s&&st.f===e.f,ref=pre||first;let d150=moved(ref,s150);const d3=moved(s1100,s3000);
      /* a live stage whose discs fade in (the room's scent on its currents): from its first logged paint, disc by disc */
      if(d150==null&&after.length&&after[0].P.some(p=>p[2]!=null)){const a150=after.find(p=>p.w>=after[0].w+.15-1e-6);if(a150)d150=disp(after[0],a150)}
      const R={at:e.sid+' f'+e.f+' '+e.id+' '+(e.from?e.from+' → ':'')+e.stage,kind:e.kind,reached,discs:s150.d.length,d150,moving:d3,static:s1100.all===s3000.all,paints:after.length};
      if(e.kind==='open')R.ok=reached&&d150!=null&&d150<=3&&(s150.d.length?d3>0:true)||reached&&d150==null&&!s150.d.length;
      else if(e.kind==='static'){/* a tween (the flight, the push: about 3 s) settles: the same picture at 4.5 s and 6 s */
        if(!R.static){await run(1500);const s45=await snap(e.id);await run(1500);const s60=await snap(e.id);R.tween=true;R.settled=s45.all===s60.all}
        R.atOnce=d150==null&&!!pre&&pre.d.length!==s150.d.length;
        R.ok=reached&&(R.static||R.settled)&&(CHART.includes(e.sim)||d150==null||d150<=3||!!e.from&&F.LIVE[e.sim].includes(e.from))}
      else{/* the bench's rule: the largest step of a paint in the first 1.5 s (the step across the change, or across the hidden span, included) no
          more than twice the largest of the 3 s before */
        const B0=before.filter(p=>p.s===e.from),tail=B0.length?B0[B0.length-1]:null,B=B0.filter(p=>p.w>=tail.w-3);
        const steady=Math.max(0,...step(B)),head=after.filter(p=>p.w<=(after[0]?after[0].w+1.5:0)),across=tail&&head[0]?disp(tail,head[0]):0;
        const peak=Math.max(across,...step(head));
        Object.assign(R,{steady:+steady.toFixed(2),peak:+peak.toFixed(2),across:+across.toFixed(2),beforePaints:B.length});
        R.gap=tail&&head[0]?+(head[0].w-tail.w).toFixed(4):null;
        R.ok=reached&&B.length>=60&&head.length>=60&&peak<=2*steady&&d3>0}
      RST.push(R)}
    errors.push(...merr);await ctx.close()}
  const rstBad=RST.filter(r=>!r.ok),RK=k=>RST.filter(r=>r.kind===k);
  ok(`every animation that enters a frame or changes its stage, reached by PageDown with motion on (${RST.length} entries): ${RK('open').length} openings at rest (at 150 ms, largest ${Math.max(0,...RK('open').map(r=>r.d150||0)).toFixed(2)} px), `+
    `${RK('change').length} changes and ${RK('resume').length} resumes without a jump (the largest step of a paint in the first 1.5 s at most ${Math.max(0,...RK('change').concat(RK('resume')).map(r=>r.peak/r.steady)).toFixed(2)} times the largest of the 3 s before), `+
    `${RK('static').length} static stages unchanged from 1.1 s to 3 s or, a tween, settled by 4.5 s: ${RST.map(r=>r.at+' ('+r.kind+(r.d150!=null&&r.kind!=='change'&&r.kind!=='resume'?' '+r.d150.toFixed(1)+' px':'')+(r.peak!=null?' '+r.peak+'/'+r.steady+' px a paint':'')+(r.tween?' tween, settled':'')+(r.atOnce?' at once':'')+')').join(', ')}`,
    RST.length>=30&&!rstBad.length,rstBad);
  /* 12. sub- and superscripts clear of the neighbouring lines (6.3's rule, as 6.6): every visible block that wraps and holds a sub or sup
     has a line-height of 1.1 × its font size or more, on every frame */
  const LHB=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,body=S.querySelector('.body')||S,k=S.getBoundingClientRect().width/1600;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==S;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      const blocks=[...new Set(marks.map(m=>{let q=m.parentElement;while(q&&q!==body&&getComputedStyle(q).display==='inline')q=q.parentElement;return q}))].filter(Boolean);
      return blocks.map(b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight),lines=Math.round(b.getBoundingClientRect().height/k/((lh||fs*1.2)));
        return {block:(b.id?'#'+b.id:'')+'<'+b.tagName.toLowerCase()+'.'+String(b.className).trim().split(/\s+/).join('.')+'>',fs,lh,ratio:lh==null?null:lh/fs,lines}}).filter(o=>o.lines>=2)},[x.s,x.f]);
    r.forEach(o=>LHB.push(Object.assign({at:x.sid+' f'+x.f},o)))}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.1-1e-9));
  ok(`every visible block that wraps and holds a sub or sup has a line-height of 1.1 × its font size or more (${LHB.length} block-frames; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio||0)).toFixed(2):'-'})`,!lhBad.length,lhBad.slice(0,20));
  /* 13. ids, titles, templates, references, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['The kinetic molecular theory','An air-hockey table','A scent at the front of the room','Predict now','Targets and words','What a gas does','The five postulates','Room to squeeze','Small particles, wide spaces',
    'Temperature and kinetic energy','Two gases, one temperature','Speeds in a gas sample','One picture: the five postulates','Warm-up','Collisions in a gas','Diffusion through still air','Real gases','Where the theory came from',
    'Diffusion and spacing: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 26 titles of plan section 5 (revision 2; the hook and launch without their role words)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine','t-words','t-concept wide','t-concept','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-concept wide','t-summary tfill','t-turn two',
    't-concept wide','t-concept wide','t-concept wide','t-concept wide','t-example','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  const REFS=['Reading §7.1','Reading §7.1 (an everyday model)','Reading §7.1 opener','Reading §7.1 Before you read','Reading §7.1 Vocabulary','Reading §7.1.1','Reading §7.1.1','Reading §7.1.1','Reading §7.1.1',
    'Reading §7.1.2','Reading §7.1.2','Reading §7.1.2','Reading Review','Reading §7.1.1, §7.1.2','Reading §7.1.2','Reading §7.1.2','Reading §7.1.3','Reading §7.1.3','Reading §7.1.1, §7.1.2',
    'Objectives 7.1.1 to 7.1.3','Objective 7.1.1','Objective 7.1.2','Objective 7.1.3','Objectives 7.1.1 to 7.1.3','All objectives','Missions 7.1'];
  const tplBad=T.cls.map((c,i)=>{const have=c.split(/\s+/);return TPL[i].split(' ').every(k=>have.includes(k))&&(i!==6||!have.includes('wide'))?null:(i+1)+': '+c}).filter(Boolean);
  ok('the templates and footer references of plan section 5 (slide 7 t-concept without wide; slide 19 t-example)',!tplBad.length&&eq(T.refs,REFS),{tplBad,refs:T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean)});
  const HOSTS=['s02-sim:hockey','s03-sim:room','s06-sim:gasBox','s08-sim:syringes','s09-sim:spacing','s10-sim:gasBox','s11-sim:gasBox','s12-sim:speedChart','s13-sim:gasBox','s15-sim:path','s16-sim:diffuse','s16-sim2:room',
    's17-sim:realGas','s19-sim:rootChart'];
  ok(`slides s01 to s26 (data-period 1 on slides 1 to 13, 2 on 14 to 26); the hosts ${HOSTS.join(', ')}`,eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((x,i)=>i<13?1:2))&&eq(T.hosts,HOSTS),{hosts:T.hosts,periods:T.periods});
  ok('eleven checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18',T.checks.join()==='6,7,8,9,10,11,12,15,16,17,18',T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===1);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]]),{checks:reg.checks,periods:reg.periods});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const w13=slideFR('s13').findIndex(r=>r.on.includes('s13-w'));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 13's on its write step, slide 14's on frame 1); every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s13 f'+w13)&&TMR.some(x=>x.at==='s14 f1'),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  ok('no console errors',!errors.length,errors);
  L.save('chem71-deck.json',{res,u2gas:UGV,u2raw:RG,arith:AR,numbers:NV,canvasNumbers:CN,canvasSentences:CSV,captions:CAPF,rest:RST,covers,stages:SQ,lineHeights:LHB,texts:T});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem71 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
