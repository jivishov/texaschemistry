// Chemistry audit of Lesson 7.5 as placed in the deck (brief 01 V2; plan section 10 item 2), in 7.1's pattern (parts/lessons/7-1/chem.js,
// copied in part and adapted). facts.js recomputes every fact from the reading's own data (unit7/reading-7-5.html: N_A and k of its U2.gas,
// the species table SP, the U.S. Standard Atmosphere's constants of its ATM, the worked examples' Given lines) with its own R, kelvin,
// PV = nRT, RT/P, atmosphere, flight, cube-root, reaction, cube-edge and mass arithmetic. Here, on every frame that shows an animation:
// labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room. Every meta() fact
// of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own stages (by slide, host,
// stage and room); all 34 stages placed, in the plan's order on each host. The reading's own U2.gas (ideal, molarVolume, R) and
// U2.balloonSim.at, run in its page, against facts.js; every value the lesson sheet and the plan print, and every number the slides print
// or draw, recomputed. Forbidden words in student text (effusion, Graham, van der Waals, Horstmann, density, Dalton, partial pressure,
// ellipsis; slide 26's Next line excepted), no ellipsis anywhere, "STP" only on slide 11's card and notes, "22.4" only where a slide
// corrects it or beside "0 °C and 1 atm"; every canvas sentence 14 words or fewer. A prediction before every outcome it asks about, its
// outcome on no earlier frame of the deck and not on its own frame, no cue naming it while it is open; the check frames alone with no answer,
// the answer frames with theirs, and no answer picture before its answer frame (plan section 10 item 2's leak list). The letters B, C, A, C,
// B, A and C, A, B, C, A, B, Predict now A, C, B; the checks' wording, feedback and layouts as plan section 5 prints them; the text facts of
// slides 1 to 3, 5, 8, 9, 13, 14, 19 to 26; the cognates and meanings of slide 5 against GLOSS (the two reworded meanings of call 24 as the
// plan's text); the legend of B5; the captions of B6 frame by frame; "Simulation only." on every flight and rxn stage (B7); the notes of B7
// and B11; the contrast of --accent, --warm and --temp text on --card, --card2 and --slide in both themes; every animation that enters a frame
// opens at rest, and a hidden live stage resumes without a jump (motion on); the sub- and superscript line-heights; ids, titles, templates,
// references, hosts, periods, checks and timers against the plan and the registry; every equation on one line (brief 01a: each no-wrap
// span on one line box, no line of an equation block ending with an operator or a single word, the feedback lines included); no burst
// label on the flight's canvas (brief 01a); no console errors. Run by suite.py (DECK and OUT from the
// environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NB,agrees,W,ARITH,TK,SPT,contrast,RU,MM}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√∛(])/).filter(Boolean);
const READ=fs.readFileSync(path.join(ROOT,'unit7/reading-7-5.html'),'utf8');
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL75);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text of the
     slide's body (sub- and superscripts as characters; notes and icons out), the visible text outside the check cards, the caption lines,
     the cue, the checks (a slide may carry two) */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const vtext=(root,skips)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skips&&skips.some(k=>k.contains(p)))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹])/g,'$1').replace(/ ([.,:;?!])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],cks=[...S.el.querySelectorAll('.card.check[id$="-check"]')];
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel75(h.id)}});
        const caps=[...S.el.querySelectorAll('.simcap[data-cap]')].filter(vis).map(e=>({id:e.id,host:e.dataset.cap,k:+e.dataset.k,sens:[...e.querySelectorAll('.sen')].map(x=>x.textContent),t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const rows=[...S.el.querySelectorAll('.caprow')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const CK=cks.map(c=>{const a=document.getElementById(c.id.replace(/-check$/,'-ans'));return {id:c.id,shown:vis(c),ans:vis(a),marked:[...c.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className)}});
        out.push({sid:S.id,s,f,on:[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||''),timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,
          text:vtext(body),outside:vtext(body,cks),caps,rows,cue:document.getElementById('cue').textContent,checks:CK,checkShown:CK.some(c=>c.shown),ans:CK.some(c=>c.ans),
          marked:[].concat(...CK.map(c=>c.marked))})})});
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
  /* the frames of animation slides with every host hidden: the cards and rule cards over the picture, the driving question and its write
     step, the checks and answers that stand alone, the thread and write step of slide 13 */
  const COVERS=['s03 f4','s03 f5','s06 f2','s06 f3','s06 f4','s06 f5','s07 f2','s07 f3','s07 f4','s07 f6','s07 f7','s10 f0','s10 f1','s10 f6','s10 f7','s10 f8',
    's11 f0','s11 f5','s11 f6','s11 f8','s12 f3','s12 f4','s12 f5','s13 f5','s13 f6','s15 f4','s15 f5','s16 f3','s16 f4','s16 f5','s16 f6','s16 f8',
    's17 f1','s17 f3','s17 f4','s18 f1','s18 f2','s18 f3','s18 f7','s18 f8','s18 f9'];
  ok(`frames with an animation: ${frames} host-frames; the frames of animation slides with every host hidden are the cards and rule cards over the picture, the driving question and the checks that stand alone (${covers.length}: ${covers.join(', ')})`,eq(covers,COVERS),{covers,want:COVERS});
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===34,unplaced);
  /* the slide order of the stages (B2's frame orders): each host's stages first appear in the plan's order */
  const SEQ={'s02-sim':['held','go'],'s03-sim':['ground','up'],'s06-sim':['n6/still','add9'],'s07-sim':['pair/still','pair','pair/mass'],'s10-sim':['launch','launch/n'],'s11-sim':['any','c0','c100'],
    's12-sim':['coast','peak'],'s13-sim':['sum/still','sum'],'s15-sim':['ground','rise','vol'],'s16-sim':['vol','size','burst'],'s17-sim':['start','fizz','read'],'s18-sim':['apart','pull','pack'],
    's19-sim':['ido','ido/P','wedo','wedo/T','youdo']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  ok('slides 8 and 9 have no picture (HTML blocks: the equation card, the tables)',!slideFR('s08')[0].hosts.length&&!slideFR('s09')[0].hosts.length);
  /* the two pistons equal on every pair frame (plan section 10 item 2) and the piston 6 → 9 nm in proportion on screen */
  const PP=FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='avo'&&h.stage.startsWith('pair'))).map(x=>{const m=x.hosts.find(h=>h.shown&&h.sim==='avo').meta.cur;return {at:x.sid+' f'+x.f,p:m&&m.pistonNm}});
  ok(`the two pistons equal on every pair frame (${PP.map(p=>p.at+' '+JSON.stringify(p.p)).join('; ')})`,PP.length>=3&&PP.every(p=>p.p&&p.p.length===2&&p.p[0]===p.p[1]),PP);
  const A9=FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='avo'&&(h.stage==='add9'||h.stage==='n6/still'))).map(x=>{const h=x.hosts.find(h=>h.shown&&h.sim==='avo'),c=h.meta.cur||{};return {at:x.sid+' f'+x.f,st:h.stage,nm:c.pistonNm&&c.pistonNm[0],px:c.pistonPx&&c.pistonPx[0]}});
  const n6=A9.find(a=>a.st==='n6/still'),a9=A9.filter(a=>a.st==='add9');
  ok(`slide 6: the piston at 6 nm on n6/still and 9 nm at the end of add9 (reduced motion), drawn ${n6&&n6.px&&n6.px.toFixed(1)} px → ${a9[0]&&a9[0].px&&a9[0].px.toFixed(1)} px, ratio ${n6&&a9[0]?(a9[0].px/n6.px).toFixed(4):'-'} (9 ÷ 6 = 1.5)`,
    n6&&n6.nm===6&&a9.length&&a9.every(a=>Math.abs(a.nm-9)<1e-9&&Math.abs(a.px/n6.px-1.5)<1e-9),A9);

  /* 3. the numbers: the reading's own U2.gas and U2.balloonSim.at in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-5.html'));
  await rp.waitForFunction(()=>window.U2&&U2.gas&&U2.gas.ideal&&U2.gas.molarVolume&&U2.balloonSim&&U2.balloonSim.at,null,{timeout:20000});
  const RG=await rp.evaluate(()=>{const G=U2.gas,val=r=>typeof r==='number'?r:r&&(r.value!=null?r.value:r.v);
    const one=(given,find,opts)=>{try{return val(G.ideal(given,find,opts))}catch(e){return 'error: '+e.message}};
    return {R:{atm:G.R('L·atm'),kPa:G.R('L·kPa'),torr:G.R('L·torr')},R_SI:G.R_SI,NA:G.NA,KB:G.KB,
      we4:one({P:{v:101.325,u:'kPa'},V:{v:1767,u:'L'},T:{v:15,u:'C'}},'n'),we5:one({V:{v:10.0,u:'L'},n:4.00,T:{v:25,u:'C'}},'P',{unit:'atm'}),
      we6:one({P:{v:101.3,u:'kPa'},V:{v:2.00,u:'L'},n:0.0800},'T'),we13:one({n:0.486/24.305,T:{v:24,u:'C'},P:{v:98.9,u:'kPa'}},'V'),we14:one({P:{v:90.0,u:'kPa'},V:{v:0.250,u:'L'},T:{v:22,u:'C'}},'n'),
      vm:{c25:G.molarVolume({v:25,u:'C'},{v:1,u:'atm'}),c0:G.molarVolume({v:0,u:'C'},{v:1,u:'atm'}),c100:G.molarVolume({v:0,u:'C'},{v:100,u:'kPa'}),c10:G.molarVolume({v:10,u:'C'},{v:101.325,u:'kPa'}),
        peak:G.molarVolume({v:10,u:'C'},{v:73.14,u:'kPa'}),hou:G.molarVolume({v:35,u:'C'},{v:101.1,u:'kPa'})},
      at:[10,20,30].map(z=>U2.balloonSim.at(z))}});await rp.close();
  const rel=(a,b,r)=>typeof a==='number'&&Math.abs(a-b)<=(r||1e-9)*Math.max(1e-300,Math.abs(b));
  const UG=[['R(L·atm), L·atm/(mol·K)',RG.R.atm,RU.atm,'0.08206'],['R(L·kPa), L·kPa/(mol·K)',RG.R.kPa,RU.kPa,'8.314'],['R(L·torr), L·torr/(mol·K)',RG.R.torr,RU.torr,'62.36'],
    ['ideal: we4 n, mol',RG.we4,F.n_(101.325,1767,288.15,RU.kPa),'74.7'],['ideal: we5 P, atm',RG.we5,F.P_(4.00,F.K(25),10.0,RU.atm),'9.79'],['ideal: we6 T, K',RG.we6,F.T_(101.3,2.00,0.0800,RU.kPa),'304.6'],
    ['ideal: we13 V of H₂, L',RG.we13,W.V13,'0.4995'],['ideal: we14 n of H₂, mol',RG.we14,F.n_(90.0,0.250,F.K(22),RU.kPa),'0.009169'],
    ['molarVolume(25 °C, 1 atm), L/mol',RG.vm.c25,F.vm(25,F.KPA_ATM),'24.47'],['molarVolume(0 °C, 1 atm)',RG.vm.c0,W.vm0,'22.41'],['molarVolume(0 °C, 100 kPa)',RG.vm.c100,W.vm100,'22.71'],
    ['molarVolume(10 °C, 101.325 kPa)',RG.vm.c10,W.vm10,'23.23'],['molarVolume(10 °C, 73.14 kPa)',RG.vm.peak,W.vmPeak,'32.19'],['molarVolume(35 °C, 101.1 kPa)',RG.vm.hou,F.vm(35,101.1),'25.34'],
    ['balloonSim.at(30).P, kPa',RG.at[2].P,W.a30.P/1000,'1.197'],['balloonSim.at(30).T, K',RG.at[2].T,W.a30.T,'226.5'],['balloonSim.at(30).f, V/V₀',RG.at[2].f,W.f30,'66.54'],['balloonSim.at(30).D, m',RG.at[2].D,1.50*W.w30,'6.08'],
    ['balloonSim.at(20).P, kPa',RG.at[1].P,W.a20.P/1000,'5.529'],['balloonSim.at(20).T, K',RG.at[1].T,W.a20.T,'216.65'],['balloonSim.at(20).f',RG.at[1].f,W.f20,'13.78'],['balloonSim.at(10) width factor',RG.at[0].D/1.5,W.w10,'1.44']];
  const UGV=UG.map(([n,r,f,p])=>({n,reading:r,facts:f,printed:p,same:rel(r,f,1e-9),agrees:typeof r==='number'&&agrees(r,p)}));
  /* facts.js uses the exact R (N_A × k) in its own rearrangements; the deck's workings print the 4-figure R the slide shows, and agree to the
     printed figures either way */
  ok(`the reading's own U2.gas (ideal, molarVolume, R) and U2.balloonSim.at, run in its page, agree with facts.js to 1e-9 and with the printed value on every case they cover (${UGV.length}: ${UGV.map(u=>u.n.split(',')[0]+' '+u.printed).join('; ')})`,UGV.every(u=>u.same&&u.agrees),UGV.filter(u=>!u.same||!u.agrees));
  ok(`the reading's constants N_A, k and R_SI are facts.js's (R = N_A × k = ${F.R})`,RG.NA===F.NA&&RG.KB===F.KB&&rel(RG.R_SI,F.R,1e-15),{RG:{NA:RG.NA,KB:RG.KB,R:RG.R_SI}});
  const AR=ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet and the plan agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const RD=READ.replace(/&nbsp;|\u00a0/g,' ');
  ok('the reading\'s Given lines (facts.js GIVEN) hold the data facts.js uses (we1 2.40 L, 0.100 and 0.150 mol; we4 101.325 kPa, 1,767 L, 15 °C; we10 1.197 kPa, 226.5 K; we13 0.486 g, 98.9 kPa), and its text the other worked examples\' (we5 10.0 L, 4.00 mol; we6 2.00 L, 0.0800 mol, 101.3 kPa; we14 90.0 kPa, 250 mL)',
    [/2\.40\s*L/,/0\.100\s*mol/,/0\.150\s*mol/,/101\.325\s*kPa/,/1,767\s*L/,/1\.197\s*kPa/,/226\.5\s*K/,/0\.486\s*g/,/98\.9\s*kPa/].every(re=>F.GIVEN.some(g=>re.test(g.replace(/\u00a0/g,' '))))
    &&[/10\.0\s*L/,/4\.00\s*mol/,/0\.0800\s*mol/,/101\.3\s*kPa/,/90\.0\s*kPa/,/250\s*mL/].every(re=>re.test(RD)),F.GIVEN);
  /* every number the slides print, recomputed: [slide, the text as printed (DOM or canvas), recomputed value agreeing with it] */
  const NUM=[
    ['s03','It is about 1.5 m across.',true],['s06','The piston moves out. 9 atoms fill 1.5 times the space.',9/6===1.5],
    ['s06','V₂ = V₁ × n₂/n₁ = 2.40 L × 0.150 mol ÷ 0.100 mol',true],['s06','= 3.60 L: 1.5 times the gas fills 1.5 times the space.',agrees(W.we1,'3.60')],
    ['s07','A mole of helium is 4.003 g. A mole of air is about 29 g.',MM.He===4.003&&MM.air===29],['s07','So the helium has about one seventh the mass of the air.',agrees(MM.air/MM.He,'7')],
    ['s07','Argon is about ten times heavier.',agrees(MM.Ar/MM.He,'10')],
    ['s09','0.082057 × 760 = 62.36.',agrees(0.082057*760,'62.36')&&agrees(RU.torr,'62.36')],['s09','One constant in different units: 0.082057 × 101.325 = 8.314.',agrees(0.082057*101.325,'8.314')&&agrees(RU.kPa,'8.314')],
    ['s10','Watch: the launch balloon holds 1,767 L of helium at 101.325 kPa and 15 °C.',agrees(W.Vb,'1,767')],['s10','T = 15 + 273.15 = 288.15 K.',F.K(15)===288.15],
    ['s10','n = PV/RT = (101.325)(1,767) ÷ [(8.314)(288.15)]',true],['s10','n = 74.7 mol: about 24 L per mole.',agrees(W.nL,'74.7')&&agrees(1767/74.7,'24')],
    ['s10','About 101 times too large: this R needs atm.',agrees(RU.kPa/RU.atm,'101')],
    ['s11','V/n = RT/P = (0.08206)(298.15 K) ÷ 1 atm = 24.47 L/mol',agrees(0.08206*298.15,'24.47')&&agrees(W.vm25,'24.47')],['s11','Unit 6\'s table rounds this to 24.5.',agrees(W.vm25,'24.5')],
    ['s11','Smaller: 22.41 L at 0 °C and 1 atm.',agrees(W.vm0,'22.41')],['s11','RT/P = 8.314 × 273.15 ÷ 100 = 22.71 L/mol.',agrees(8.314*273.15/100,'22.71')&&agrees(W.vm100,'22.71')],
    ['s12','At 10 °C on the coast, at 101.325 kPa, a mole fills 23.23 L.',agrees(W.vm10,'23.23')],['s12','32.19 L at the same 10 °C.',agrees(W.vmPeak,'32.19')],
    ['s12','V/n = (8.314)(283.15 K) ÷ 73.14 kPa',true],['s12','= 32.19 L/mol',agrees(8.314*283.15/73.14,'32.19')],['s12','about 40% more',agrees((32.19/23.23-1)*100,'40')],
    ['s14','8.314 × 308.15 ÷ 101.1 = 25.34 L/mol',agrees(8.314*308.15/101.1,'25.34')],
    ['s15','At launch: 1.50 m across, at 101.325 kPa and 288.15 K.',agrees(W.a30.P>0?101.325:0,'101.325')],['s15','At 30 km: 1.197 kPa, 226.5 K.',agrees(W.a30.P/1000,'1.197')&&agrees(W.a30.T,'226.5')],
    ['s15','Pressure alone: 101.325 ÷ 1.197 = 84.6 times',agrees(W.pk,'84.6')],['s15','× (226.5 ÷ 288.15) = 84.6 × 0.786 = 66.5 times',agrees(W.tk,'0.786')&&agrees(84.6*0.786,'66.5')&&agrees(W.f30,'66.5')],
    ['s15','66.5 times its launch volume, in average air.',agrees(W.f30,'66.5')],['s15','Pressure falls to 1/85 by 30 km, but the volume grows only 66 times.',agrees(W.pk,'85')&&Math.floor(W.f30)===66],
    ['s16','∛66.54 = 4.052, so 1.50 m × 4.052 = 6.08 m across.',agrees(Math.cbrt(66.54),'4.052')&&agrees(1.50*4.052,'6.08')],['s16','4 × 4 × 4 = 64.',4*4*4===64],
    ['s16','At about 6.1 m, it is near the 6 to 8 m where such balloons burst.',agrees(1.50*W.w30,'6.1')],
    ['s17','0.486 g ÷ 24.305 g/mol = 0.019996 mol Mg (not yet rounded)',agrees(W.nMg,'0.019996')],['s17','× 1 mol H₂ / 1 mol Mg = 0.019996 mol H₂',agrees(W.nMg,'0.019996')],
    ['s17','V = nRT/P = 0.500 L, about 500 mL.',agrees(W.V13,'0.500')],['s17','The syringe fills to 500 mL: 0.02 mol at about 25 L/mol.',agrees(W.V13*1000,'500')&&agrees(W.V13/W.nMg,'25')],
    ['s17','0.0200 mol × 8.314 × 297.15 K ÷ 98.9 kPa',agrees(0.0200*8.314*297.15/98.9,'0.500')],
    ['s19','T = 25 + 273.15 = 298.15 K',F.K(25)===298.15],['s19','P = nRT/V = (4.00)(0.08206)(298.15) ÷ 10.0',true],['s19','= 9.79 atm',agrees(W.Pi,'9.79')&&agrees(4*0.08206*298.15/10,'9.79')],
    ['s19','T = PV/nR = (101.3)(2.00) ÷ [(0.0800)(8.314)]',true],['s19','= 304.61 K',agrees(101.3*2/(0.08*8.314),'304.61')],['s19','304.61 − 273.15 = 31.46 °C, about 31.5 °C: a hot summer day.',agrees(304.61-273.15,'31.46')],
    ['s19','0.150 mol: three quarters of the volume, three quarters of the helium.',agrees(W.we2,'0.150')&&3.60/4.80===0.75],['s19','13.78 times. ∛13.78 = 2.40, so about 3.6 m across.',agrees(W.f20,'13.78')&&agrees(Math.cbrt(13.78),'2.40')&&agrees(1.5*Math.cbrt(13.78),'3.6')],
    ['s19','0.009169 mol of H₂ needs 0.009169 mol of Mg: 0.223 g.',agrees(W.we14.n,'0.009169')&&agrees(W.we14.g,'0.223')],
    ['s22','At 25 °C and 1 atm, a mole fills 24.47 L.',agrees(W.vm25,'24.47')],['s24','∛66 is about 4.',agrees(Math.cbrt(66),'4')]];
  const NV=NUM.map(([sid,t,v])=>{const c=canvasOfSlide(sid).map(nb);return {sid,t,v:!!v,seen:nb(DT[sidx(sid)]).includes(t.replace(/ ([.,:;?])/g,'$1'))||c.some(x=>x.includes(nb(t)))}});
  ok(`every number the slides print, recomputed by facts.js and found on its slide (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));

  /* 4. forbidden words, STP and 22.4 */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/…|\.\.\.|effusion|Graham|van der Waals|Horstmann|density|Dalton|partial pressure/i;
  const stud=DT.map((t,i)=>i===25?t.replace('Dalton\'s law of partial pressures',''):t);
  ok(`no "effusion", "Graham", "van der Waals", "Horstmann", "density", "Dalton", "partial pressure" or ellipsis in the slides' text and feedback (${DT.length} slides; slide 26's Next line names Dalton's law of partial pressures), or in the canvas texts and zoom units (${canvasT.length})`,
    !stud.some(t=>BADW.test(t))&&!canvasT.some(x=>BADW.test(x.t)),{slides:stud.map((t,i)=>BADW.test(t)?'slide '+(i+1)+': '+t.match(BADW)[0]:null).filter(Boolean),canvas:canvasT.filter(x=>BADW.test(x.t))});
  const noteEll=NT.map((n,i)=>/…|\.\.\./.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  ok('no ellipsis in any note',!noteEll.length,noteEll);
  const stpS=DT.map((t,i)=>/\bSTP\b/.test(t)?i+1:0).filter(Boolean),stpN=NT.map((n,i)=>/\bSTP\b/.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const stpCard=await page.evaluate(()=>[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script,#s11-c1').forEach(x=>x.remove());return /\bSTP\b/.test(c.textContent)}).map(s=>s.id));
  ok(`"STP" only on slide 11's card (#s11-c1) and in slide 11's notes (slides ${stpS.join(', ')}; notes ${stpN.join(', ')}; outside the card ${stpCard.join(', ')||'none'}), never on a canvas`,
    eq(stpS,[11])&&eq(stpN,[11])&&!stpCard.length&&!canvasT.some(x=>/\bSTP\b/.test(x.t)),{stpS,stpN,stpCard});
  /* "22.4": on screen only in a claim the slide corrects (Predict now Q2 and its return, u75-s6's option A and its feedback, checkpoint 2's
     prompt and sample) or beside "0 °C and 1 atm"; in the notes only beside "0 °C and 1 atm" or in a quoted claim */
  const OK224=['Does one mole of any gas always fill 22.4 L?','0.0200 mol × 22.4 L/mol','22.4 L/mol holds only at 0 °C and 1 atm','A student says one mole of any gas always fills 22.4 L.'];
  const s224=[];DT.forEach((t,i)=>{let m;const re=/22\.4(?!\d)/g;while((m=re.exec(t))){const ctx=t.slice(Math.max(0,m.index-60),m.index+60);s224.push({at:i+1,ctx,ok:OK224.some(o=>ctx.includes(o))||/^22\.4 L\/mol (holds )?only at 0 °C and 1 atm/.test(t.slice(m.index))})}});
  const n224=[];NT.forEach((n,i)=>{const t=n.aside+' '+n.frames.join(' ');let m;const re=/22\.4(?!\d)/g;while((m=re.exec(t))){const ctx=t.slice(Math.max(0,m.index-90),m.index+90);
    n224.push({at:i+1,ctx,ok:/0 °C and 1 atm|0 °C and 101\.325 kPa|"[^"]*22\.4[^"]*"/.test(ctx)||/22\.4 is the volume of a mole|22\.4 L and 22\.71 L|Does one mole|22\.4 L\/mol\b/.test(ctx)})}});
  ok(`"22.4" on screen only in a claim the slide corrects or beside "0 °C and 1 atm" (${s224.map(x=>'slide '+x.at).join(', ')}), in the notes only beside its conditions or in a quoted claim (${n224.length} mentions)`,
    s224.every(x=>x.ok)&&n224.every(x=>x.ok)&&!canvasT.some(x=>/22\.4(?!\d)/.test(x.t)),{screen:s224.filter(x=>!x.ok),notes:n224.filter(x=>!x.ok)});
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM): the B6 sentence table */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its answer
     line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside the
     prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the prompt
     may show, cue words] */
  const PR=[['s02','Let go of both. What will each balloon do?','s02-sim','go','The helium balloon rises to the ceiling. The air balloon drifts down.',['rises to the ceiling','drifts down'],/rise|drift|ceiling|floor/i],
    ['s03','The team lets go. How high do you think it will climb?','s03-sim','up','About two hours later, more than 30 km up, it bursts.',['more than 30','two hours later'],/30|burst/i],
    ['s06','Add 3 more atoms at the same temperature. What will the piston do?','s06-sim','add9','The piston moves out. 9 atoms fill 1.5 times the space.',['moves out','1.5 times','9 atoms'],/out|1\.5/i],
    ['s07','Argon is about ten times heavier. What will its piston do?','s07-sim','pair','The piston stays put. Argon hits less often, but each hit is harder.',['stays put','hits less often'],/stay|put|less often/i],
    ['s08','Hold n and T fixed. Which law is left?',null,null,'V = constant',['V = constant'],/boyle|constant/i],
    ['s11','Cool the mole to 0 °C, still at 1 atm. Bigger cube or smaller?','s11-sim','c0','Smaller: 22.41 L at 0 °C and 1 atm.',['Smaller:','22.41'],/smaller|22\.41/i],
    ['s12','How much more space will a mole fill: about 5%, 40% or 4 times?','s12-sim','peak','32.19 L at the same 10 °C.',['32.19','40% more'],/32\.19|40%/],
    ['s15','As it climbs, will it grow at a steady rate, or faster and faster?','s15-sim','rise','It grows faster and faster as the air thins.',['as the air thins','1.197'],/faster|thin/i],
    ['s16','The volume grew 66.5 times. How many times as wide is the balloon?','s16-sim','size','∛66.54 = 4.052, so 1.50 m × 4.052 = 6.08 m across.',['4.052','6.08','4.05 times'],/4\.05|6\.08|4 times/i],
    ['s17','About how much hydrogen will the syringe collect: 50 mL, 250 mL or 500 mL?','s17-sim','fizz','The syringe fills to 500 mL: 0.02 mol at about 25 L/mol.',['fills to 500','0.500'],/fills|500/i],
    ['s18','Squeeze it still harder. Will its pressure end up below or above the ideal value?','s18-sim','pack','Now the particles\' own volume matters. They hit more often: above ideal.',['above ideal','hit more often','more hits'],/above|more often|more hits|own volume/i]];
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
  /* the answer pictures and their marks only from their answer frame on (plan section 10 item 2): no mass chip before pair/mass, no c100
     before slide 11's answer, no vol factor before slide 15's answer, no burst before slide 16's second answer, no fizz before slide 17's
     answer, no pull sketch before slide 18's first answer */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=(sid,ck)=>slideFR(sid).findIndex(r=>r.checks.some(c=>c.ans&&(!ck||c.id===ck)));
  const AP=[['s07','s07-sim','the mass chips',h=>h.stage==='pair/mass','pair/mass'],['s11','s11-sim','the 100 kPa cube',h=>h.stage==='c100','c100'],['s15','s15-sim','the volume factor',h=>h.stage==='vol','vol'],
    ['s16','s16-sim','the burst',h=>h.stage==='burst','burst','s16-s5-check'],['s17','s17-sim','the filled syringe',h=>h.stage==='fizz'||h.stage==='read','fizz'],['s18','s18-sim','the pull sketch',h=>h.stage==='pull','pull','s18-s7-check']];
  const APV=AP.map(([sid,id,what,pred,st,ck])=>{const fx=FIRST(sid,id,pred),af=ansF(sid,ck),stF=FIRST(sid,id,h=>h.stage===st);return {sid,what,first:fx,answer:af,stage:stF,ok:fx>af&&af>=0&&fx===stF}});
  ok(`no answer picture before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));
  const massEarly=FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='avo'&&h.stage!=='pair/mass'&&h.texts.concat(h.labels).some(t=>/\du$/.test(t.replace(NB,'')))));
  ok('no mass chip on any avo frame but pair/mass',!massEarly.length,massEarly.map(x=>x.sid+' f'+x.f));

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:X(c.querySelector('.q')),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line, feedback of the two wrong options] */
  const PLAN={'s06-check':['A balloon is filled to twice as many moles, at one temperature and pressure. What happens to its volume?',['It halves.','It doubles.','It stays the same: the pressure is constant.'],'col','B','Twice the particles fill twice the space.',
      {A:'Adding gas does not shrink a balloon. Volume and moles rise together.',C:'The pressure stays the same because the balloon grows.'}],
    's07-check':['Identical balloons at one T and P hold helium and nitrogen. Which is true?',['Nitrogen holds more particles: they are heavier.','Helium holds more particles: they are smaller.','They hold equal numbers of particles.'],'col','C','Equal volumes at one T and P hold equal numbers, whatever the gas.',
      {A:'Heavier particles move more slowly but hit harder. Equal volumes hold equal numbers.',B:'In a gas the particles are far apart, so their size hardly matters.'}],
    's08-check':['Which quantities does PV = nRT hold constant to give Charles\'s law?',['The amount n and the pressure P','The amount n and the temperature T','The pressure P and the temperature T'],'col','A','With n and P fixed, V/T is fixed: V₁/T₁ = V₂/T₂.',
      {B:'That gives Boyle\'s law, P₁V₁ = P₂V₂.',C:'That gives Avogadro\'s law, V₁/n₁ = V₂/n₂.'}],
    's09-check':['R is 0.08206 L·atm/(mol·K) and also 8.314 L·kPa/(mol·K). How are they related?',['The first is for ideal gases, the second for real gases.','The first is a newer, more accurate value.','One constant in different units: 0.082057 × 101.325 = 8.314.'],'col','C','1 atm = 101.325 kPa, so the two numbers describe one constant.',
      {A:'Both are the one ideal gas constant. Only their units differ.',B:'Both come from the same exact constants. They differ only in the pressure unit.'}],
    's10-check':['A student finds n = PV/RT with P = 101.3 kPa, V = 2.00 L and R = 0.08206. What happens?',['1,000 times too small.','About 101 times too large: this R needs atm.','It is correct: R is a constant.'],'col','B','Use 8.314 with kPa, or change 101.3 kPa to 1.000 atm.',
      {A:'That is the milliliter slip. Here the pressure unit does not match R.',C:'R is one constant, but its number depends on its units.'}],
    's11-check':['What is the molar volume of an ideal gas at 0 °C and 100 kPa?',['22.71 L/mol','24.47 L/mol','22.41 L/mol'],'row','A','RT/P = 8.314 × 273.15 ÷ 100 = 22.71 L/mol.',
      {B:'That is the molar volume at 25 °C and 1 atm.',C:'That is at 0 °C and 1 atm. At 100 kPa a mole fills a little more.'}],
    's15-check':['Pressure falls to 1/85 by 30 km, but the volume grows only 66 times. Why?',['Some gas leaks out.','The rubber squeezes the gas harder.','The air up there is colder: 226.5 K.'],'col','C','The cold shrinks the gas by the ratio of the kelvin temperatures.',
      {A:'The model keeps all the gas. The cold air explains the difference.',B:'The thin balloon pushes back only a little. The difference is the cold air.'}],
    's16-r10-check':['A balloon\'s volume grows 64 times as it rises. By how much does its width grow?',['4 times','64 times','8 times'],'row','A','4 × 4 × 4 = 64.',
      {B:'Volume grows as the cube of the width, so take the cube root of 64.',C:'8 × 8 × 8 = 512. The cube root of 64 is 4.'}],
    's16-s5-check':['Why does a weather balloon burst high up?',['The sun heats the gas until it explodes.','The pressure outside falls, and the gas stretches the rubber too far.','The gas turns liquid in the cold.'],'col','B','At 30 km: about 66 times its launch volume.',
      {A:'The air at 30 km is colder than at the ground. Falling pressure grows the balloon.',C:'Helium and hydrogen stay gases far below 226 K.'}],
    's17-check':['0.0200 mol of hydrogen is made at 24 °C and 98.9 kPa. Which setup gives its volume?',['0.0200 mol × 22.4 L/mol','0.0200 mol × 8.314 × 24 ÷ 98.9 kPa','0.0200 mol × 8.314 × 297.15 K ÷ 98.9 kPa'],'col','C','V = nRT/P = 0.500 L, about 500 mL.',
      {A:'22.4 L/mol holds only at 0 °C and 1 atm. Work out RT/P here.',B:'The temperature must be in kelvins: 24 + 273.15 = 297.15 K.'}],
    's18-s7-check':['At high pressure, carbon dioxide\'s pressure falls below the ideal gas law\'s prediction. Which postulate is failing first?',['The particles do not attract each other.','The particles move in straight lines.','The collisions are elastic.'],'col','A','Attractions pull particles back from the walls, so they hit more gently.',
      {B:'Particles still move in straight lines between collisions. Attractions are what the model leaves out.',C:'The collisions stay elastic. Attractions between the particles lower the pressure.'}],
    's18-s8-check':['At 300 K and 0.250 L per mole, which gas departs more from PV = nRT?',['Nitrogen: its molecules are lighter.','Carbon dioxide: its particles attract more strongly.','Both the same: both are at 300 K.'],'col','B','Gases whose particles attract strongly depart sooner.',
      {A:'Mass does not set the departure. Carbon dioxide\'s stronger attractions do.',C:'Each gas departs by its own amount, set by its particles.'}]};
  const PN={'s04-q1':['Two balloons of one size, at one temperature and pressure, hold helium and argon. How do their masses compare?',['The argon balloon has more mass.','They have equal masses.','The helium balloon has more mass.'],'col'],
    's04-q2':['Does one mole of any gas always fill 22.4 L?',['Yes: every gas, at any conditions.','No: each gas has its own molar volume.','No: only at 0 °C and 1 atm.'],'col'],
    's04-q3':['A weather balloon grows to 66 times its launch volume. How many times as wide is it?',['About 66 times','About 4 times','About 22 times'],'row']};
  const CQbad=[],dot=s=>/[.?!]$/.test(s)?s:s+'.';
  Object.entries(PLAN).forEach(([id,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===id);const want=['A','B','C'].map(k=>k===Rt?'Right. '+dot(a):fb[k]);
    if(!c||c.q!==q||!eq(c.opts,o)||!eq(c.fb,want)||c.ans!==Rt+'. '+a||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({id,got:c,want:{q,o,lay,fb:want,ans:Rt+'. '+a}})});
  Object.entries(PN).forEach(([id,[q,o,lay]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!==lay||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok(`the twelve checks and the three Predict now questions: question, options, feedback lines ("Right." and the plan's reason for the right option, the plan's line for each wrong one, 34 px or more, sentences of 14 words or fewer), answer line and layout as plan section 5 prints them`,
    CQ.length===15&&!CQbad.length&&fbw,CQbad);
  const RIGHT={'s06-check':'B','s07-check':'C','s08-check':'A','s09-check':'C','s10-check':'B','s11-check':'A','s15-check':'C','s16-r10-check':'A','s16-s5-check':'B','s17-check':'C','s18-s7-check':'A','s18-s8-check':'B'};
  const LT=Object.entries(RIGHT).map(([id,Lt])=>{const c=CQ.find(x=>x.id===id)||{right:[],ans:'',fb:[]};return {id,L:Lt,right:c.right,ans:(c.ans||'').slice(0,3),fb:(c.fb||[])['ABCD'.indexOf(Lt)]||''}});
  ok(`the right letters as built: ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 11: B, C, A, C, B, A; slides 15 to 18: C, A, B, C, A, B), data-ok on that option only, its feedback line the "Right." line, the answer line starting with the letter`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, C, B, A, C, A, B, C, A, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L&&x.ans===x.L+'. '&&/^Right\./.test(x.fb)),LT);
  const LAY=CQ.map(c=>c.id+' '+c.lay);
  ok(`the option layouts: one row on slide 4's Q3, slide 11 and slide 16's r10; stacked elsewhere (${LAY.join(', ')})`,CQ.every(c=>c.lay===(['s04-q3','s11-check','s16-r10-check'].includes(c.id)?'row':'col')),LAY);
  /* each check: alone, its answer on no frame before it (plan section 10 item 2's leak list) */
  const CK={'s06-check':/proportional|twice the|doubles/i,'s07-check':/equal numbers|kinetic energy is|whatever the gas/i,'s08-check':/n and P\b/,'s09-check':/different units|one constant/i,'s10-check':/101 times|needs atm/i,
    's11-check':/22\.71/,'s15-check':/colder|T\/T₀|kelvin temperatures/i,'s16-r10-check':/4 × 4 × 4/,'s16-s5-check':/stretch|6 to 8 m/i,'s17-check':/297\.15|0\.500|fills to 500/,
    's18-s7-check':/attract|pulled back/i,'s18-s8-check':/attract more strongly|depart sooner/i};
  for(const [id,pre] of Object.entries(CK)){const sid=id.slice(0,3),R=slideFR(sid),qf=R.findIndex(r=>r.checks.some(c=>c.id===id&&c.shown)),af=R.findIndex(r=>r.checks.some(c=>c.id===id&&c.ans));
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:'',checks:[]},A=R[af]||{hosts:[],checks:[]},q=Q.checks.find(c=>c.id===id)||{},a=A.checks.find(c=>c.id===id)||{marked:[]};
    ok(`slide ${sn(sid)} ${id} frame ${qf}: the check alone (its subject in its stem), no animation shown, the answer line hidden, no option marked, no answer elsewhere on the slide (${pre.source})`,
      qf>=0&&!shownH(Q).length&&!q.ans&&!q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:q.ans,marked:q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} ${id} answer frame ${af}: the answer line shown, option ${RIGHT[id]} marked right and no other, no animation shown`,af===qf+1&&a.ans&&a.marked.length===1&&a.marked[0].startsWith(sid+'-'+(id.split('-').length>2?id.split('-')[1]+'-':'')+RIGHT[id].toLowerCase()+' ')&&/right/.test(a.marked[0])
      &&!shownH(A).length,{af,qf,marked:a.marked});
    const bf=before(sid,qf).filter(b=>b.checks.some(c=>c.id===id&&(c.ans||c.marked.length))||(b.sid===sid&&pre.test(b.text))||(b.sid===sid&&cvs(b).some(l=>pre.test(l))));
    ok(`slide ${sn(sid)} ${id}: no frame before the check shows its answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.sid+' f'+b.f))}
  const CUE=Object.keys(RIGHT).map(id=>{const sid=id.slice(0,3),R=slideFR(sid),qf=R.findIndex(r=>r.checks.some(c=>c.id===id&&c.shown)),af=R.findIndex(r=>r.checks.some(c=>c.id===id&&c.ans));return {id,q:(R[qf-1]||{}).cue,a:(R[af-1]||{}).cue}});
  const leak=Object.keys(RIGHT).map(id=>{const sid=id.slice(0,3),c=CQ.find(x=>x.id===id),rt=c.opts['ABCD'.indexOf(c.right[0])],R=slideFR(sid),af=R.findIndex(r=>r.checks.some(k=>k.id===id&&k.ans));
    return R.slice(0,af).filter(r=>r.cue.toLowerCase().includes(rt.toLowerCase())).map(r=>sid+' f'+r.f+': '+r.cue)}).flat();
  ok('the cues read "Next ▶ check" before every check frame and "Next ▶ answer" before every answer frame, and no cue of a check slide before its answer names the right option',
    CUE.every(c=>/▶\s*check$/.test(c.q||'')&&/▶\s*answer$/.test(c.a||''))&&!leak.length,{CUE,leak});

  /* 7. text facts */
  const T=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=(e,drop)=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('.notes,script,svg'+(drop?','+drop:'')).forEach(x=>x.remove());
      c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    const all=(q,d)=>[...document.querySelectorAll(q)].map(e=>X(e,d)),one=(q,d)=>X(document.querySelector(q),d);
    const col=(q,prop)=>{const e=document.querySelector(q);return e?getComputedStyle(e)[prop]:null};
    return {dq1:one('#s01 .dq p:not(.tag)'),dq3:one('#s03-dq p'),dq3px:parseFloat(getComputedStyle(document.querySelector('#s03-dq p')).fontSize),s03f:all('#s03-st .frames li'),s03bank:all('#s03-st .bank>span'),dq24:one('#s24-B .dq p'),
      s02l:[all('#s02-l0 p'),one('#s02-l1')],s02card:[one('#s02-an .tag'),one('#s02-an .anlt')],s03l:[0,1,2,3].map(i=>one('#s03-l'+i)),
      s08eq:one('#s08-eq .eq'),s08eqPx:parseFloat(col('#s08-eq .eq','fontSize')),s08eqL:one('#s08-eq .eql'),s08col:['P','V','n','R','T'].map(k=>col('#s08-eq .eq .q-'+k,'color')),
      s08t:[1,2,3,4,5].map(i=>all('[data-b="s08-t'+i+'"]')),s08h:all('#s08-tbl th'),s09t:[1,2,3].map(i=>one('[data-b="s09-r'+i+'"]')),s09u:all('[data-b="s09-u"]'),s09h:all('#s09-tbl th'),
      s13r:[1,2,3,4].map(i=>[one('#s13-r'+i+' .ro'),one('#s13-r'+i+' .rx')]),thread:one('#s13-th p'),s13f:all('#s13-w .frames li'),s13b:all('#s13-w .bank>span'),
      s14p:one('#s14-q .card>p:not(.bank)'),s14f:all('#s14-q .frames li'),s14bank:all('#s14-q .bank>span'),s14q:all('#s14-tbl tbody td:first-child'),s14a:all('#s14-tbl tbody td:last-child'),
      s19steps:all('#s19-steps .steps li>span:last-child'),s19i:all('#s19-i .isteps li'),s19w:all('#s19-w .isteps li'),s19yq:one('#s19-yq p'),s19q:all('#s19-ydt .yq'),s19f:all('#s19-ydt .yf'),s19a:all('#s19-ydt .ya'),
      s20:all('#s20 .steprows li'),
      cp:['s21','s22','s23'].map(p=>({prompt:one('#'+p+'-pr p'),read:one('#'+p+'-read p'),frames:all('#'+p+'-write .frames li'),bank:all('#'+p+'-write .bank>span'),crit:all('#'+p+'-check .crit li'),sample:one('#'+p+'-sample p:not(.tag)'),
        phases:[one('#'+p+'-think p'),one('#'+p+'-talk p')]})),
      pred:[1,2,3].map(i=>({letter:one('#s24-p'+i+' .opt.right b'),right:one('#s24-p'+i+' .opt.right span'),reason:one('#s24-p'+i+' .reason')})),hands:one('#s24 .handsup'),
      s24f:all('#s24-fr .frames li'),s24b:all('#s24-bank>span'),s24c:all('#s24-check .chip'),s24s:[one('#s24-sample p:not(.tag)'),one('#s24-sample2 p:not(.tag)')],
      rev:all('#s25 .rev'),t25:all('#s25 .rate li>span:first-child','b'),t25k:all('#s25 .rate li b'),ican:all('#s05-ican li>span'),icanK:all('#s05-ican li>b'),
      wc:[...document.querySelectorAll('#s05 .wcard')].map(w=>[X(w.querySelector('.t')),X(w.querySelector('.es')),X(w.querySelector('.m'))]),wcIcon:[...document.querySelectorAll('#s05 .wcard')].every(w=>!!w.querySelector('svg')),
      legend:all('#s05-leg>span','i'),legFill:['he','ar','co2'].map(k=>col('#s05-leg circle.f-'+k,'fill')),legStroke:['he','ar','co2'].map(k=>col('#s05-leg circle.f-'+k,'stroke')),
      legArc:col('#s05-leg path.k-an','stroke'),legT:col('#s05-leg .i-t','backgroundColor'),legN:col('#s05-leg .i-n','backgroundColor'),legMol:col('#s05-leg .i-mol','backgroundColor'),legG:col('#s05-leg .i-g','backgroundColor'),
      tokens:['--ink','--an','--temp','--e','--accent','--warm','--muted'].map(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
      m26:[...document.querySelectorAll('#s26 .mission')].map(m=>[X(m.querySelector('b')),X(m.querySelector('span'))]),n26:one('#s26 .card:not(.mission) p'),
      puzzle:[...document.querySelectorAll('.slide')].filter(s=>[...s.querySelectorAll('.tag')].some(t=>t.textContent.trim()==='An everyday puzzle')).map(s=>s.id),
      checks:[...document.querySelectorAll('.slide')].filter(s=>s.querySelector('.card.check[id$="-check"]')).map(s=>+s.id.slice(1)),periods:Deck.slides.map(S=>+S.el.dataset.period),n:Deck.slides.length,ids:Deck.slides.map(S=>S.id),
      titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),cls:Deck.slides.map(S=>S.el.className),hosts:[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
      ell:[...document.querySelectorAll('.slide')].filter(s=>{const c=s.cloneNode(true);c.querySelectorAll('.notes,script').forEach(x=>x.remove());return /…/.test(c.textContent)||[...s.querySelectorAll('[data-fb]')].some(e=>/…/.test(e.dataset.fb))}).map(s=>s.id)}});
  const fill=(fr,xs)=>xs.reduce((t,x)=>t.replace('____',x),fr);
  const DQ='A weather balloon leaves Corpus Christi 1.5 m across. How wide is it 30 km up, and why does it burst?';
  ok(`slides 1, 3 and 24: the driving question in two sentences, "${DQ}" (slide 3's at 56 px or more), and slide 3's 60 s starter "I think the balloon bursts because ____." with its bank (air, gas, size, height)`,
    T.dq1===DQ&&T.dq3===DQ&&T.dq24===DQ&&T.dq3px>=56&&eq(T.s03f,['I think the balloon bursts because ____.'])&&eq(T.s03bank,['air','gas','size','height'])&&sents(DQ).every(s=>words(s)<=14),{dq:[T.dq1,T.dq3,T.dq24],px:T.dq3px,f:T.s03f,bank:T.s03bank});
  ok('slide 2: the lines of plan slide 2, the card labeled "An everyday puzzle", "Same size. Same pressure inside. Why does only one float?", on slide 2 only; no chemistry on the slide',
    eq(T.s02l,[['Two party balloons, the same size. One holds helium. One holds air.','Let go of both. What will each balloon do?'],'The helium balloon rises to the ceiling. The air balloon drifts down.'])
    &&eq(T.s02card,['An everyday puzzle','Same size. Same pressure inside. Why does only one float?'])&&eq(T.puzzle,['s02'])&&!/molecule|particle|atom|mole\b|kinetic|PV/i.test(DT[1]),{l:T.s02l,card:T.s02card,puzzle:T.puzzle});
  ok('slide 3: the lines of plan slide 3 (the burst line the reading\'s)',eq(T.s03l,['A weather balloon at Corpus Christi, on the coast. It is about 1.5 m across.','The team lets go. How high do you think it will climb?',
    'It rises. It carries a radiosonde, a small instrument package. It radios the air\'s pressure and temperature every second.','About two hours later, more than 30 km up, it bursts.']),T.s03l);
  const hex=c=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c||'');return m?'#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''):c};
  const tk=T.tokens.map(t=>t.toLowerCase());
  ok(`slide 8: the equation card "PV = nRT" at 96 px, its letters P --an, V --ink, n --accent, R --muted, T --temp (${T.s08col.map(hex).join(' ')}), the label line; the table's header and five rows as plan section 5 prints them`,
    T.s08eq==='PV = nRT'&&T.s08eqPx>=96&&eq(T.s08col.map(hex),[tk[1],tk[0],tk[4],tk[6],tk[2]])&&T.s08eqL==='pressure · volume · moles · R · kelvin temperature'&&eq(T.s08h,['Hold constant','PV = nRT becomes','Law'])
    &&eq(T.s08t,[['n and T','PV = constant','Boyle\'s'],['n and P','V/T = constant','Charles\'s'],['n and V','P/T = constant','Gay-Lussac\'s'],['P and T','V/n = constant','Avogadro\'s'],['n only','PV/T = constant','combined']]),{eq:T.s08eq,px:T.s08eqPx,col:T.s08col.map(hex),l:T.s08eqL,h:T.s08h,t:T.s08t});
  ok('slide 9: the R table, its header (R | Use when the pressure is in), the three values and the three units as plan section 5 prints them',eq(T.s09h,['R','Use when the pressure is in'])
    &&eq(T.s09t,['0.08206 L·atm/(mol·K)','8.314 L·kPa/(mol·K)','62.36 L·torr/(mol·K)'])&&eq(T.s09u,['atmospheres','kilopascals','torr or mm Hg']),{h:T.s09h,t:T.s09t,u:T.s09u});
  const RV=[['Avogadro\'s law','V₁/n₁ = V₂/n₂ at one T and P'],['Ideal gas law','PV = nRT, with absolute P and kelvins'],['R','match its units to the pressure'],['Molar volume','RT/P, always with its conditions']];
  ok('slide 13: the review table\'s four rows as plan section 5 prints them; the thread "Four quantities, one law."; the write frames "Before using PV = nRT, change T to ____." "Choose the R whose ____ match." with the bank kelvins, units, Celsius, grams',
    eq(T.s13r,RV)&&T.thread==='Four quantities, one law.'&&eq(T.s13f,['Before using PV = nRT, change T to ____.','Choose the R whose ____ match.'])&&eq(T.s13b,['kelvins','units','Celsius','grams']),{r:T.s13r,t:T.thread,f:T.s13f,b:T.s13b});
  ok('slide 14 warm-up: "Answer in your notebook." with its three frames and the bank (constant, Boyle, Charles, 8.314, 0.08206, 308.15); the three questions and answers as plan section 5 prints them',
    T.s14p==='Answer in your notebook.'&&eq(T.s14f,['Hold n and T, and PV = ____: ____\'s law.','With the pressure in kPa, use R = ____.','V/n = (____)(____ K) ÷ 101.1 kPa = ____ L/mol'])&&eq(T.s14bank,['constant','Boyle','Charles','8.314','0.08206','308.15'])
    &&eq(T.s14q,['Hold n and T fixed in PV = nRT. Which law is left?','A problem gives the pressure in kPa. Which R matches?','Houston on a summer afternoon: 35 °C and 101.1 kPa. What is the molar volume?'])
    &&eq(T.s14a,['Boyle\'s law: PV = constant, P₁V₁ = P₂V₂.','8.314 L·kPa/(mol·K)','8.314 × 308.15 ÷ 101.1 = 25.34 L/mol'])&&F.K(35)===308.15,[T.s14p,T.s14f,T.s14bank,T.s14q,T.s14a]);
  ok('slide 19: the four steps; the I do (we5, 9.79 atm, "Almost ten times the air\'s pressure.") and the we do (we6, 304.61 K, 31.46 °C) one step per line, as plan section 5 prints them',
    eq(T.s19steps,['Change every temperature to kelvins.','Choose the R whose units match the pressure.','Rearrange PV = nRT for the unknown.','Put in the numbers. Check that the units cancel.'])
    &&eq(T.s19i,['A 10.0 L steel cylinder holds 4.00 mol of helium at 25 °C. What is the pressure in atm?','T = 25 + 273.15 = 298.15 K','The answer is in atm: R = 0.08206 L·atm/(mol·K)','P = nRT/V = (4.00)(0.08206)(298.15) ÷ 10.0','= 9.79 atm','Almost ten times the air\'s pressure.'])
    &&eq(T.s19w,['A sealed 2.00 L flask holds 0.0800 mol of air at 101.3 kPa. What is its temperature in °C?','The pressure is in kPa: R = 8.314','T = PV/nR = (101.3)(2.00) ÷ [(0.0800)(8.314)]','= 304.61 K','304.61 − 273.15 = 31.46 °C, about 31.5 °C: a hot summer day.']),[T.s19steps,T.s19i,T.s19w]);
  const YQ=['1. A balloon holds 0.200 mol of helium in 4.80 L. It shrinks to 3.60 L at one T and P. How many moles are left?','2. At 20 km the U.S. Standard Atmosphere gives 5.529 kPa and 216.65 K. By what factor has the balloon\'s volume grown?',
    '3. A Lubbock lab at 90.0 kPa needs 250 mL of hydrogen at 22 °C. What mass of magnesium reacts? Mg + 2HCl → MgCl₂ + H₂'];
  ok('slide 19 you do: "Show each step with its units."; the three rows, their frames and the three answers as plan section 5 prints them; each frame completed by its answer\'s numbers',
    T.s19yq==='Show each step with its units.'&&eq(T.s19q,YQ)&&eq(T.s19f,['n₂ = 0.200 mol × ____ L ÷ ____ L = ____ mol','(101.325 ÷ ____) × (____ ÷ 288.15) = ____ times','n(H₂) = (90.0)(____ L) ÷ [(8.314)(____ K)] = ____ mol 1 mol Mg per mol H₂: ____ mol Mg × 24.305 g/mol = ____ g'])
    &&eq(T.s19a,['0.150 mol: three quarters of the volume, three quarters of the helium.','13.78 times. ∛13.78 = 2.40, so about 3.6 m across.','0.009169 mol of H₂ needs 0.009169 mol of Mg: 0.223 g.'])
    &&agrees(0.200*3.60/4.80,'0.150')&&agrees((101.325/5.529)*(216.65/288.15),'13.78')&&agrees(90.0*0.250/(8.314*295.15),'0.009169')&&agrees(0.009169*24.305,'0.223'),[T.s19yq,T.s19q,T.s19f,T.s19a]);
  ok('slide 20: the five routine steps (think 30 s, talk 60 s, write 90 s, self-check, compare), the self-check adding "Did you use kelvins, absolute pressure and units that cancel?"',T.s20.length===5&&/Think · 30 s/.test(T.s20[0])&&/Talk · 60 s/.test(T.s20[1])&&/Write · 90 s/.test(T.s20[2])
    &&/^Self-check.*Did you use kelvins, absolute pressure and units that cancel\?/.test(T.s20[3])&&/^Compare/.test(T.s20[4]),T.s20);
  const CPX=[{prompt:'A student says an argon balloon holds more atoms than the same helium balloon. Their reason: argon is heavier. Explain the error.',frames:['At one T and P, equal volumes hold equal ____.','An argon atom has about ____ times the mass of a helium atom.','So the argon balloon has more ____, not more atoms.'],
      fill:[['numbers of atoms'],['ten'],['mass']],bank:['numbers','ten','mass','seven','atoms'],sample:'At one T and P, equal volumes hold equal numbers of atoms. An argon atom has about ten times the mass of a helium atom. So the argon balloon has more mass, not more atoms.'},
    {prompt:'A student says one mole of any gas always fills 22.4 L. Explain the error.',frames:['That value holds only at ____ and ____.','At 25 °C and 1 atm, a mole fills ____ L.','The molar volume is ____, so it changes with T and P.'],fill:[['0 °C','1 atm'],['24.47'],['RT/P']],
      bank:['0 °C','1 atm','24.47','RT/P','22.71'],sample:'22.4 L/mol holds only at 0 °C and 1 atm. At 25 °C and 1 atm, a mole fills 24.47 L. The molar volume is RT/P, so it changes with T and P.'},
    {prompt:'Squeezed hard, carbon dioxide\'s pressure falls below the ideal value. Explain why with particles.',frames:['Crowded together, the particles ____ each other.','A particle about to hit the wall is ____ back.','So it hits more ____, and the pressure falls.'],fill:[['attract'],['pulled'],['gently']],
      bank:['attract','pulled','gently','repel','harder'],sample:'Crowded together, the particles attract each other. A particle about to hit the wall is pulled back. So it hits more gently, and the pressure falls.'}];
  CPX.forEach((x,i)=>{const c=T.cp[i];const filled=x.frames.map((fr,k)=>fill(fr,x.fill[k])).join(' ');
    ok(`slide ${21+i} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; the criteria as questions; the read line a question; the sample the frames completed${i===1?' (its first sentence names the claim: "22.4 L/mol holds")':''}; the think and talk lines`,
    c.prompt===x.prompt&&/^Read the question\. .+\?$/.test(c.read||'')&&eq(c.frames,x.frames)&&eq(c.bank,x.bank)&&c.sample===x.sample&&(i===1?x.sample.endsWith(filled.replace('That value holds','')):filled===x.sample)&&c.crit.length===3&&c.crit.every(s=>/\?$/.test(s))
    &&c.phases[0]==='Think alone. Do not talk yet.'&&c.phases[1]==='Tell your partner your answer. Then listen.',{c,filled})});
  ok('slide 24 the three predictions: A, C, B with plan section 5\'s reasons; each option slide 4\'s option at that letter; "Hands up if you predicted this."',
    eq(T.pred.map(p=>[p.letter,p.right,p.reason]),[['A','The argon balloon has more mass.','Equal numbers of atoms, but an argon atom is about ten times heavier.'],['C','No: only at 0 °C and 1 atm.','At 25 °C and 1 atm a mole fills 24.47 L. The molar volume is RT/P.'],
      ['B','About 4 times','Volume grows as the cube of the width. ∛66 is about 4.']])&&T.pred.every((p,i)=>{const q=CQ.find(c=>c.id==='s04-q'+(i+1));return q&&p.right===q.opts['ABC'.indexOf(p.letter)]})&&T.hands==='Hands up if you predicted this.',T.pred);
  ok('slide 24 the exit ticket: the driving question on screen; the reading\'s four starters as frames; its bank (9 words); the self-check as four chips; the two samples',
    eq(T.s24f,['As the balloon climbs, the air\'s pressure ____.','The balloon keeps the same moles of gas, so PV = nRT shows ____.','At 30 km its volume is about ____ times larger, but its width ____.','The balloon bursts because ____.'])
    &&eq(T.s24b,['ideal gas law','moles','absolute pressure','kelvins','66 times','cube root','6 m','rubber','stretch'])&&eq(T.s24c,['the air\'s pressure falls','same moles, so V grows','66 times the volume, 4 times the width','the rubber can stretch no more'])
    &&eq(T.s24s,['As the balloon climbs, the air\'s pressure falls. It keeps the same moles, so PV = nRT shows its volume grows.','At 30 km the volume is about 66 times larger. The width grows only about 4 times, to about 6 m. The balloon bursts because the rubber can stretch no more.']),[T.s24f,T.s24b,T.s24c,T.s24s]);
  const ICAN=['explain Avogadro\'s law, and how PV = nRT joins four gas laws.','use PV = nRT to find molar volumes and a balloon\'s size.','find a reaction\'s gas volume, and say when gases are not ideal.'];
  ok('slide 5 the three "I can" lines (7.5.1 to 7.5.3) as plan section 5 prints them, and slide 25 the same three targets with the review lines "slides 6 to 9", "slides 10 to 12, 15, 16", "slides 17, 18"',
    eq(T.ican,ICAN)&&eq(T.icanK,['7.5.1','7.5.2','7.5.3'])&&eq(T.t25,ICAN)&&eq(T.t25k,['7.5.1','7.5.2','7.5.3'])&&eq(T.rev,['Review: slides 6 to 9','Review: slides 10 to 12, 15, 16','Review: slides 17, 18']),{ican:T.ican,t25:T.t25,rev:T.rev});
  ok('slide 26: the three mission cards (Launch day, 5 tasks; Find the unknown, 4 cases; Gas from a reaction, 4 cases) and "Next: Lesson 7.6 mixes gases, in Dalton\'s law of partial pressures."',
    eq(T.m26,[['Launch day','5 tasks'],['Find the unknown','4 cases'],['Gas from a reaction','4 cases']])&&T.n26==='Next: Lesson 7.6 mixes gases, in Dalton\'s law of partial pressures.',[T.m26,T.n26]);
  const COG=[['Avogadro\'s law','ley de Avogadro','links a gas\'s volume to its moles, at one temperature and pressure'],['ideal gas law','ley de los gases ideales','PV = nRT: pressure, volume, moles and kelvin temperature, joined by R'],
    ['ideal gas constant','constante de los gases ideales','R: the number that joins P, V, n and T in PV = nRT'],['molar volume','volumen molar','the volume one mole of gas fills, always stated with its temperature and pressure'],
    ['radiosonde','radiosonda','a small instrument package a weather balloon carries up; it radios its readings']];
  ok('slide 5 five word cards, each with its icon: term, Spanish (in .es) and meaning as plan section 5 prints them (two reworded on purpose, call 24), each meaning 14 words or fewer',eq(T.wc,COG)&&T.wcIcon&&COG.every(c=>words(c[2])<=14),T.wc);
  const gl={};for(const m2 of READ.matchAll(/"([^"]+)":\{d:"([^"]*)",es:"([^"]+)"\}/g))gl[m2[1]]={d:m2[2].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').toLowerCase(),es:m2[3]};
  const KEYW={'Avogadro\'s law':['volume','temperature and pressure','moles'],'ideal gas law':['pv = nrt','pressure, volume','kelvin temperature','joined by the ideal gas constant r'],'ideal gas constant':['the constant r in pv = nrt'],
    'molar volume':['the volume that one mole of a gas fills','always stated with those conditions'],radiosonde:['a small instrument package','weather balloon','radios the readings']};
  /* call 24: the glossary's own words that would answer a later prediction or check stay off the cards */
  const AVOID={'Avogadro\'s law':/proportional/i,'ideal gas constant':/different units/i};
  ok('slide 5 the cognates match the reading\'s glossary (unit7/reading-7-5.html, GLOSS) exactly; each meaning\'s key words come from the glossary\'s definition; the two reworded meanings avoid "proportional" and "different units" (call 24)',
    COG.every(([t,es])=>gl[t]&&gl[t].es===es&&KEYW[t].every(w=>gl[t].d.includes(w)))&&COG.every(([t,,m])=>!AVOID[t]||!AVOID[t].test(m))&&/proportional/.test(gl['Avogadro\'s law'].d)&&/different units/.test(gl['ideal gas constant'].d),
    COG.map(([t,es])=>({t,es,gloss:gl[t]})));
  ok(`slide 5 the Unit 7 legend: six entries word for word, "pressure (P)" (a hit-mark arc in --an on a wall line), "temperature (T)" (--temp), "particles (number, speed, energy)" (--e), "gas particle (color = which gas)" with the helium, argon and carbon dioxide discs in the reading's SP colors (${[SPT.He.color,SPT.Ar.color,SPT.CO2.color].join(', ')}) each with its --ink outline, "moles (amount)" (--accent) and "grams (mass)" (--warm)`,
    eq(T.legend,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas)','moles (amount)','grams (mass)'])&&eq(T.legFill.map(hex),[SPT.He.color,SPT.Ar.color,SPT.CO2.color])
    &&T.legStroke.every(c=>hex(c)===tk[0])&&hex(T.legArc)===tk[1]&&hex(T.legT)===tk[2]&&hex(T.legN)===tk[3]&&hex(T.legMol)===tk[4]&&hex(T.legG)===tk[5],
    {legend:T.legend,fill:T.legFill.map(hex),stroke:T.legStroke.map(hex),arc:hex(T.legArc),t:hex(T.legT),n:hex(T.legN),mol:hex(T.legMol),g:hex(T.legG),tokens:tk});

  /* 8. B6: the captions frame by frame: every shown host's caption lines (facts.js CAPS from its own meta) stand in its band or side column,
     34 px, one simcap per line, a sentence never broken; nothing else, and no caption on a frame without a picture */
  const CAPF=FR.map(x=>{const want=[];x.hosts.filter(h=>h.shown).forEach(h=>F.CAPS[h.sim](h.meta).forEach((l,k)=>want.push({host:h.id,k,sens:l})));
    const got=x.caps.map(c=>({host:c.host,k:c.k,sens:c.sens}));const key=o=>o.host+':'+o.k+':'+o.sens.join('|');
    return {k:x.sid+' f'+x.f,want:want.map(key).sort(),got:got.map(key).sort(),px:x.caps.map(c=>c.px)}});
  const capBad=CAPF.filter(c=>!eq(c.want,c.got)||c.px.some(p=>p<34));
  ok(`B6: every frame's caption lines are exactly its shown pictures' (${CAPF.filter(c=>c.got.length).length} frames with a caption, ${CAPF.filter(c=>!c.got.length).length} without), at 34 px or more, each sentence in one unbroken span`,!capBad.length,capBad);
  const CAPS=[...new Set([].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>F.CAPS[h.sim](h.meta).map(l=>h.sim+': '+l.join(' ')))))))];
  const capS=CAPS.map(c=>({c,w:Math.max(...sents(c.replace(/^\w+: /,'')).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions: ${capS.map(c=>c.c).join(' / ')})`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));
  const slowP=FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='avo')).map(x=>{const m=x.hosts.find(h=>h.shown&&h.sim==='avo').meta;return {at:x.sid+' f'+x.f,slow:m.slowText,factor:m.factor,ok:F.slowOK(m)&&m.factor===3.5}});
  ok(`B6: every cylinder frame prints the engine's own slowdown (two figures: ${[...new Set(slowP.map(s=>s.slow))].join(', ')}) and drawn factor (${[...new Set(slowP.map(s=>s.factor))].join(', ')})`,slowP.length&&slowP.every(s=>s.ok),slowP.filter(s=>!s.ok));
  /* 9. B7: "Simulation only." on every flight and rxn frame; no other badge text */
  const SB=FR.map(x=>x.hosts.filter(h=>h.shown&&(h.sim==='flight'||h.sim==='rxn')).map(h=>({at:x.sid+' f'+x.f+' '+h.id,ok:h.texts.concat(h.labels).includes('Simulation only.')}))).flat();
  ok(`B7: "Simulation only." on every flight and rxn frame (${SB.length} host-frames)`,SB.length>0&&SB.every(b=>b.ok),SB.filter(b=>!b.ok));
  /* 10. the notes (B7, B11) */
  const N0=nb(notesOf(0)),where=re=>NT.map((n,i)=>re.test(n.aside+' '+n.frames.join(' '))?i+1:0).filter(Boolean);
  const SAFE='mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations.';
  ok(`B7: the blueprint's 1(C) line in the cover notes; the hydrogen line in slide 17's notes; the steel-cylinder line in slide 19's notes`,N0.includes(SAFE)&&/[Hh]ydrogen is flammable/.test(notesOf(16))&&/steel cylinder is a calculation/.test(notesOf(18)),
    {cover:N0.includes(SAFE),s17:/[Hh]ydrogen is flammable/.test(notesOf(16)),s19:/steel cylinder is a calculation/.test(notesOf(18))});
  ok(`B11: the Honors boxes only in slide 7's notes (density: mass/V = PM/RT, 1.80 g/L and 1.18 g/L) and slide 18's (van der Waals: (P + an²/V²)(V − nb) = nRT, 98.5, 94.5, 61.3, 99.0 and 58.3 atm), written out, never on screen`,
    eq(where(/mass\/V = PM\/RT/),[7])&&eq(where(/\(P \+ an²\/V²\)\(V − nb\) = nRT/),[18])&&['1.80 g/L','1.18 g/L'].every(w=>notesOf(6).includes(w))&&['98.5 atm','94.5 atm','61.3 atm','99.0 atm','58.3 atm','1873'].every(w=>notesOf(17).includes(w))
    &&!DT.some(t=>/Honors|PM\/RT|an²/.test(t)),{d:where(/mass\/V = PM\/RT/),v:where(/\(P \+ an²\/V²\)\(V − nb\) = nRT/)});
  const BANK={7:['u75-r1'],8:['u75-r3'],10:['u75-r5','u75-r6'],11:['u75-r7','u75-r8'],12:['u75-r7'],17:['u75-r11'],18:['u75-r12']};
  ok(`B11: the bank's other items said on their slides (${Object.entries(BANK).map(([s,b])=>b.join(' and ')+' on '+s).join(', ')})`,Object.entries(BANK).every(([s,bs])=>bs.every(b=>notesOf(+s-1).includes(b))),Object.entries(BANK).map(([s,bs])=>[s,bs.map(b=>notesOf(+s-1).includes(b))]));
  const CUT=[6,7,9,10,15,16,18];
  ok(`B11: the bank's full stem and options in the notes wherever a check's stem is cut (call 5: r2, s1, r4, s3, r9, s5 and s8 on slides ${CUT.join(', ')}); we3 on slide 7 and we15 on slide 17; the thought-experiment line on slide 7`,
    CUT.every(i=>/bank's full stem/i.test(notesOf(i-1))&&/options/i.test(notesOf(i-1)))&&/we3/.test(notesOf(6))&&/5\.99 g/.test(notesOf(6))&&/we15/.test(notesOf(16))&&/0\.706 L/.test(notesOf(16))&&/thought experiment/.test(notesOf(6)),
    CUT.map(i=>[i,/bank's full stem/i.test(notesOf(i-1)),/options/i.test(notesOf(i-1))]));
  const MISW=['Equal volumes of helium and argon at one temperature and pressure have equal masses.','0.08206 and 8.314 are two different gas constants.','One mole of any gas always fills 22.4 L.',
    'A balloon holding 66 times its launch volume is about 66 times as wide.','Real gases always behave as ideal gases.'];
  const MW=MISW.map(m=>({m,at:where(new RegExp(esc(m)))}));
  ok(`B11: the blueprint's five misconceptions in its words in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const COV=[/7\.1/,/7\.2 pressure/,/7\.3 and 7\.4/,/7\.6 mixtures/,/Period 1 \(slides 1 to 13\)/,/Period 1 ends at slide 13/,/Unit 6's moles, molar masses and mole ratios/,/combined gas law/,/U\.S\. Standard Atmosphere, a model of average air/,/Colors are a code/,
    /Honors/,/standard temperature and pressure is named once, on slide 11/i,/OpenStax Chemistry 2e 9\.2, 9\.3 and 9\.6/,/NIST CODATA 2022/,/Radiosonde Observation fact sheet/,/U\.S\. Standard Atmosphere, 1976/,/NIST Chemistry WebBook SRD 69/,/Jensen 2003/,/Lesson 6\.6/,/R800/,
    new RegExp(esc('A National Weather Service team at Corpus Christi releases a balloon about 1.5 m across, and two hours later it bursts more than 30 km up.'))];
  ok('B11: the cover notes hold the blueprint\'s lead sentence, the order of lessons, the pacing, the assumptions, the models, the safety line, standard temperature and pressure named in words, the Honors pointer, the sources and the clicker map',COV.every(r=>r.test(N0)),
    COV.filter(r=>!r.test(N0)).map(r=>r.source));
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const PLANMIN=[0.5,2.5,3.5,2,2.5,5,4.75,4.5,3.75,4.5,4.75,3,3.5,2.5,4.5,4.75,4.5,4.75,7.5,1,3.25,3.25,3.25,5.5,1.5,0.5];
  const TS=Object.fromEntries(T.ids.map(id=>[id,+slideFR(id).reduce((a,x)=>a+(x.t||0),0).toFixed(3)]));
  const P1=T.ids.slice(0,13).reduce((a,id)=>a+TS[id],0),P2=T.ids.slice(13).reduce((a,id)=>a+TS[id],0);
  ok(`B11: the minutes per frame add to budget.json and to the plan's minutes per slide; period 1 ${P1.toFixed(2)} (44.75) and period 2 ${P2.toFixed(2)} (46.75) minutes`,T.ids.every((id,i)=>Math.abs(TS[id]-BUD[id])<1e-6&&Math.abs(TS[id]-PLANMIN[i])<1e-6)&&Math.abs(P1-44.75)<1e-6&&Math.abs(P2-46.75)<1e-6,{TS,BUD});
  const ANSN=FR.filter(x=>x.ans&&x.marked.length).map(x=>({at:x.sid+' f'+x.f,ok:(x.note.match(/ \([^)]*\): /g)||[]).length>=2&&/ is right: /.test(x.note)}));
  ok(`B11: every answer frame's note gives the right option's reason and each wrong option's feedback (${ANSN.length} answer frames)`,ANSN.length===12&&ANSN.every(a=>a.ok),ANSN.filter(a=>!a.ok));

  /* 11. motion on (plan section 10 item 9, B2), reached by PageDown at the walk's conditions (1920 × 1080, F5), each paint's discs logged
     (window.__T71REC, the engine's probe, copied with pbox). 7.1's chem.js section 11, copied: an opening (a live stage entered from rest, or
     a host entering fresh at a live stage): at 150 ms no disc 3 px or more from the picture before the press, and moving by 3 s; a change
     or a resume (a live stage on a host that was hidden after a live stage): no jump, the bench's rule; a static stage: the same picture at
     1.1 s and 3 s, or a tween (the plays) settled by 4.5 s */
  const ENT=[];FR.forEach((x,i)=>{const prev=FR[i-1];x.hosts.filter(h=>h.shown).forEach(h=>{const was=prev&&prev.sid===x.sid?prev.hosts.find(p=>p.id===h.id):null;
    if(was&&was.shown&&was.stage===h.stage)return;const isLive=st=>F.LIVE[h.sim].includes(st);
    const lastShown=slideFR(x.sid).slice(0,x.f).reverse().map(r=>r.hosts.find(p=>p.id===h.id)).find(q=>q&&q.shown),enter=!was||!was.shown;
    const kind=!isLive(h.stage)?'static':lastShown&&isLive(lastShown.stage)?(enter?'resume':'change'):'open';
    ENT.push({s:x.s,f:x.f,sid:x.sid,id:h.id,sim:h.sim,stage:h.stage,from:lastShown?lastShown.stage:null,enter,kind})})});
  const RST=[];{
    const ctx=await browser.newContext({viewport:{width:1920,height:1080}});await ctx.clock.install({time:1e6});const cp=await ctx.newPage();const merr=[];
    cp.on('console',m=>{if(m.type()==='error')merr.push(m.text())});cp.on('pageerror',e=>merr.push('pageerror: '+e.message));
    await cp.addInitScript(instrument);await cp.goto('file://'+L.DECK+'?theme='+theme);await cp.clock.runFor(500);await cp.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
    await cp.clock.pauseAt(await cp.evaluate(()=>Date.now())+20);
    const run=ms=>cp.clock.runFor(ms);await cp.keyboard.press('F5');await run(500);
    await cp.evaluate(()=>{window.__T75REC=1;window.__hook71=id=>{const h=document.getElementById(id);const hid=()=>{for(let e=h;e&&e.classList;e=e.parentElement){if(e.classList.contains('blk')&&!e.classList.contains('on'))return true;if(e.classList.contains('slide'))break}return false};
      const a=[];a.push=function(e){e.vis=!hid();e.w=performance.now()/1000;return Array.prototype.push.call(this,e)};h.__t75log=a};document.querySelectorAll('.sim[data-sim]').forEach(h=>__hook71(h.id))});
    const snap=id=>cp.evaluate(id=>{const h=document.getElementById(id),B=h.__boxes||{labels:[],shapes:[]};return {d:B.shapes.filter(q=>q.disc).map(q=>[(q.x0+q.x1)/2,(q.y0+q.y1)/2]),
      all:JSON.stringify(B.labels.map(l=>[l.text,Math.round(l.x0*2)/2,Math.round(l.y0*2)/2]).concat(B.shapes.map(q=>[q.kind,Math.round(q.x0*2)/2,Math.round(q.y0*2)/2,Math.round(q.x1*2)/2,Math.round(q.y1*2)/2])))}},id);
    /* the 7.5 engine's probe (window.__T75REC, host.__t75log): each paint's discs [x, y, r, species, vx, vy, box, entering] in host px;
       discs keep their places in the list, so a step is measured disc by disc by index */
    const take=id=>cp.evaluate(id=>{const h=document.getElementById(id),L=[...(h.__t75log||[])];__hook71(id);
      return L.filter(e=>Array.isArray(e.P)&&e.live&&e.vis).map(e=>({w:e.w,s:e.s,P:e.P.map(p=>[p[0],p[1],null])}))},id);
    const moved=(a,b)=>a&&b&&a.d.length===b.d.length?Math.max(0,...a.d.map((p,i)=>Math.hypot(p[0]-b.d[i][0],p[1]-b.d[i][1]))):null;
    const disp=(a,b)=>{let mx=0;b.P.forEach((q,n)=>{const p=q[2]==null?a.P[n]:a.P.find(r=>r[2]===q[2]);if(p)mx=Math.max(mx,Math.hypot(q[0]-p[0],q[1]-p[1]))});return mx};
    const step=L=>L.slice(1).map((p,j)=>disp(L[j],p));
    const runs={};
    for(const e of ENT){const pf=e.f>0?[e.s,e.f-1]:[e.s-1,FR.filter(x=>x.s===e.s-1).length-1];let at=await cp.evaluate(()=>Deck.state());
      if(at.s===pf[0]&&at.f<pf[1]){while(at.f<pf[1]){await cp.keyboard.press('PageDown');await run(300);at=await cp.evaluate(()=>Deck.state())}}
      else if(at.s!==pf[0]||at.f!==pf[1])await cp.evaluate(([s,f])=>Deck.go(s,f),pf);
      await run(1600);const before=(runs[e.id]||[]).concat(await take(e.id)),pre=e.enter?null:await snap(e.id);
      await cp.keyboard.press('PageDown');await run(34);const first=await snap(e.id);await run(116);const s150=await snap(e.id);await run(950);const s1100=await snap(e.id);
      await run(1900);const s3000=await snap(e.id);const st=await cp.evaluate(()=>Deck.state());
      const after=(await take(e.id)).filter(p=>p.s===e.stage);runs[e.id]=after;
      const reached=st.s===e.s&&st.f===e.f,ref=pre||first;let d150=moved(ref,s150);const d3=moved(s1100,s3000);
      const R={at:e.sid+' f'+e.f+' '+e.id+' '+(e.from?e.from+' → ':'')+e.stage,kind:e.kind,reached,discs:s150.d.length,d150,moving:d3,static:s1100.all===s3000.all,paints:after.length};
      if(e.kind==='open')R.ok=reached&&d150!=null&&d150<=3&&(s150.d.length?d3>0:true)||reached&&d150==null&&!s150.d.length;
      else if(e.kind==='static'){if(!R.static){await run(1500);const s45=await snap(e.id);await run(1500);const s60=await snap(e.id);R.tween=true;R.settled=s45.all===s60.all}
        R.ok=reached&&(R.static||R.settled)&&(d150==null||d150<=3||!!e.from&&F.LIVE[e.sim].includes(e.from))}
      else{const B0=before.filter(p=>p.s===e.from),tail=B0.length?B0[B0.length-1]:null,B=tail?B0.filter(p=>p.w>=tail.w-3):[];
        const steady=Math.max(0,...step(B)),head=after.filter(p=>p.w<=(after[0]?after[0].w+1.5:0)),across=tail&&head[0]?disp(tail,head[0]):0;
        const peak=Math.max(across,...step(head));
        Object.assign(R,{steady:+steady.toFixed(2),peak:+peak.toFixed(2),across:+across.toFixed(2),beforePaints:B.length});
        R.ok=reached&&B.length>=60&&head.length>=60&&peak<=2*steady&&d3>0}
      RST.push(R)}
    errors.push(...merr);await ctx.close()}
  const rstBad=RST.filter(r=>!r.ok),RK=k=>RST.filter(r=>r.kind===k);
  ok(`every animation that enters a frame or changes its stage, reached by PageDown with motion on (${RST.length} entries): ${RK('open').length} openings at rest (at 150 ms, largest ${Math.max(0,...RK('open').map(r=>r.d150||0)).toFixed(2)} px), `+
    `${RK('change').length} changes and ${RK('resume').length} resumes without a jump (the largest step of a paint in the first 1.5 s at most ${Math.max(0,...RK('change').concat(RK('resume')).map(r=>r.peak/r.steady)).toFixed(2)} times the largest of the 3 s before), `+
    `${RK('static').length} static stages unchanged from 1.1 s to 3 s or, a play, settled by 4.5 s: ${RST.map(r=>r.at+' ('+r.kind+(r.d150!=null&&r.kind!=='change'&&r.kind!=='resume'?' '+r.d150.toFixed(1)+' px':'')+(r.peak!=null?' '+r.peak+'/'+r.steady+' px a paint':'')+(r.tween?', a play':'')+')').join('; ')}`,
    RST.length>=30&&!rstBad.length,rstBad);
  /* 12. sub- and superscripts clear of the neighbouring lines (6.3's rule, as 6.6 and 7.1): every visible block that wraps and holds a sub or
     sup has a line-height of 1.1 × its font size or more, on every frame */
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
  /* 13. the contrast of the lesson's text colors (plan section 10 item 8; brief V2): --accent, --warm and --temp on --card, --card2 and --slide in
     both themes, read from the built deck's tokens */
  const TOK=await page.evaluate(()=>{const r=document.documentElement,get=()=>{const c=getComputedStyle(r);return Object.fromEntries(['--accent','--warm','--temp','--an','--e','--ink','--muted','--card','--card2','--slide'].map(v=>[v,c.getPropertyValue(v).trim().toLowerCase()]))};
    const was=r.getAttribute('data-theme');r.setAttribute('data-theme','light');const light=get();r.setAttribute('data-theme','dark');const dark=get();if(was)r.setAttribute('data-theme',was);else r.removeAttribute('data-theme');return {light,dark}});
  const CT=[];for(const th of ['light','dark'])for(const fg of ['--accent','--warm','--temp','--an','--ink','--muted'])for(const bg of ['--card','--card2','--slide'])CT.push({th,fg,bg,r:+contrast(TOK[th][fg],TOK[th][bg]).toFixed(2)});
  const ctBad=CT.filter(c=>c.r<4.5&&!(c.fg==='--temp'&&c.bg==='--card2'&&c.th==='light'&&c.r>=4.5));
  ok(`the text colors 4.5:1 or more in both themes: ${CT.map(c=>c.th+' '+c.fg+' on '+c.bg+' '+c.r).join('; ')}`,!ctBad.length,ctBad);
  /* 14. ids, titles, templates, references, hosts, periods, checks, timers, ellipsis, console */
  const TITLES=['The ideal gas law','Two party balloons','A weather balloon at Corpus Christi','Predict now','Targets and words','Avogadro\'s law','Equal numbers, not equal masses','One law for all four','One constant, three ways',
    'Using PV = nRT','Molar volume','Thin air spreads a mole out','One picture: PV = nRT','Warm-up','The balloon\'s flight','How wide is it, and why does it burst?','Gas from a reaction','When a real gas is not ideal',
    'Find the unknown: I do, we do, you do','Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  ok('the 26 titles of plan section 5 (revision 2; the hook and launch without their role words)',eq(T.titles,TITLES),T.titles.map((t,i)=>t===TITLES[i]?null:(i+1)+': '+t).filter(Boolean));
  const TPL=['t-cover','t-hook','t-launch','t-routine','t-words','t-concept wide','t-concept wide','t-concept','t-concept','t-concept wide','t-concept wide','t-concept wide','t-summary tfill','t-turn two',
    't-concept wide','t-concept wide','t-concept wide','t-concept wide','t-example','t-routine','t-routine','t-routine','t-routine','t-routine t-exit','t-routine','t-summary tnext'];
  const REFS=['Reading §7.5','Reading §7.5.1 (an everyday puzzle)','Reading §7.5 opener','Reading §7.5 Before you read','Reading §7.5 Vocabulary','Reading §7.5.1','Reading §7.5.1','Reading §7.5.1','Reading §7.5.1',
    'Reading §7.5.2','Reading §7.5.2','Reading §7.5.2','Reading Review','Reading §7.5.1, §7.5.2','Reading §7.5.2','Reading §7.5.2','Reading §7.5.3','Reading §7.5.3','Reading §7.5.1 to §7.5.3',
    'Objectives 7.5.1 to 7.5.3','Objective 7.5.1','Objective 7.5.2','Objective 7.5.3','Objectives 7.5.1 to 7.5.3','All objectives','Missions 7.5'];
  const tplBad=T.cls.map((c,i)=>{const have=c.split(/\s+/);return TPL[i].split(' ').every(k=>have.includes(k))&&(![7,8].includes(i)||!have.includes('wide'))?null:(i+1)+': '+c}).filter(Boolean);
  ok('the templates and footer references of plan section 5 (slides 8 and 9 t-concept without wide; slide 19 t-example)',!tplBad.length&&eq(T.refs,REFS),{tplBad,refs:T.refs.map((r,i)=>r===REFS[i]?null:(i+1)+': '+r).filter(Boolean)});
  const HOSTS=['s02-sim:party','s03-sim:launch','s06-sim:avo','s07-sim:avo','s10-sim:tiles','s11-sim:cube','s12-sim:cube','s13-sim:avo','s15-sim:flight','s16-sim:flight','s17-sim:rxn','s18-sim:realWall','s19-sim:tiles'];
  ok(`slides s01 to s26 (data-period 1 on slides 1 to 13, 2 on 14 to 26); the hosts ${HOSTS.join(', ')} (slide 16's flight on its own host)`,eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((x,i)=>i<13?1:2))&&eq(T.hosts,HOSTS),{hosts:T.hosts,periods:T.periods});
  ok('twelve checks on ten slides: 6, 7, 8, 9, 10, 11, 15, 16 (two), 17, 18 (two)',T.checks.join()==='6,7,8,9,10,11,15,16,17,18'&&CQ.filter(c=>/-check$/.test(c.id)).length===12,T.checks);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===5);
  ok(`registry: ${reg.checks} checks (slides with a check) and periods ${JSON.stringify(reg.periods)} match the deck (${T.n} slides)`,T.checks.length===reg.checks&&T.n===26&&eq(reg.periods,[[1,13],[14,26]]),{checks:reg.checks,periods:reg.periods});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s13:[90],s14:[90],s19:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  const slots=await page.evaluate(ids=>ids.map(id=>!!document.querySelector('#'+id+' .timer')),Object.keys(TW));
  const w13=slideFR('s13').findIndex(r=>r.on.includes('s13-w'));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (slide 13's on its write step, slide 14's on frame 1); every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&slots.every(Boolean)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s13 f'+w13)&&TMR.some(x=>x.at==='s14 f1'),TMR);
  ok('no ellipsis character in any student-facing text or feedback line, or on any canvas',!T.ell.length&&!canvasT.some(x=>/…/.test(x.t)),T.ell);
  /* 14. brief 01a fix 1: every equation on one line (the teacher's standing word). On every frame (and every feedback line, each
     option graded in turn on its check's frames, then the marks cleared): each visible no-wrap equation span (.nw, .eqz) lies on one
     line box; every visible text block holding an operator (=, ×, ÷, ∛, a spaced + or −, a "→") has no line box that ends with
     = × ÷ + − → and, if it runs to two lines or more, no line box of a single word. Line boxes from each word's client
     rects (a word: a run between spaces, U+00A0 included, so a number and its unit are two; a blank counts as a word; sub- and
     superscripts ride on their word), grouped by their vertical centres. The notes, scripts and canvases are out.
     Step 02 (R1 of review 01a): the same walk covers every visible text block outside the notes, with or without an operator: none
     that runs to two lines or more has a line box of a single word (so no block ends on a one-word line). */
  const EQ=await page.evaluate(()=>{const vis=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});const OP=/[=×÷∛→]|\s[+−]\s/,END=/(=|×|÷|\+|−|→)$/;
    const blockOf=(e,S)=>{while(e&&e!==S){const d=getComputedStyle(e).display;if(d!=='inline'&&d!=='contents')return e;e=e.parentElement}return S};
    const scan=(S,at,R)=>{const groups=new Map(),w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let x;
      while((x=w.nextNode())){const e=x.nodeType===1?x:x.parentElement;if(e.closest('.notes,script,style,svg,canvas,.timer'))continue;if(!vis(e))continue;
        const gap=x.nodeType===1&&x.classList.contains('gap');if(x.nodeType===1&&!gap)continue;if(!gap&&!x.nodeValue.trim())continue;
        const bl=blockOf(e,S);if(!groups.has(bl))groups.set(bl,[]);groups.get(bl).push(x)}
      for(const [bl,nodes] of groups){const txt=nodes.map(t=>t.nodeType===1?' ____ ':t.nodeValue).join(''),op=OP.test(txt);
        /* the words: a piece touching the one before on the same line (a superscript, a colored letter, a blank's full stop) joins it */
        const W=[],put=(w,rs)=>{const r=rs[0],z=rs[rs.length-1],n=new Set(rs.map(q=>Math.round(q.top))).size,o=W[W.length-1];
          if(o&&Math.abs(r.left-o.x1)<1.5&&r.top<o.b&&r.bottom>o.t){o.w+=w;o.x1=z.right;o.n=Math.max(o.n,n);return}W.push({w,y:r.top+r.height/2,h:r.height,t:r.top,b:r.bottom,x1:z.right,n})};
        for(const t of nodes){if(t.nodeType===1){const rs=[...t.getClientRects()].filter(q=>q.width>0);if(rs.length)put('____',rs);continue}
          const re=/[^\s]+/g;let m;while((m=re.exec(t.nodeValue))){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const rs=[...g.getClientRects()].filter(q=>q.width>0);if(rs.length)put(m[0],rs)}}
        const lines=[];W.forEach(o=>{const l=lines.find(l=>Math.abs(l.y-o.y)<Math.max(l.h,o.h)*.45);if(l)l.w.push(o.w);else lines.push({y:o.y,h:o.h,w:[o.w]})});lines.sort((a,b)=>a.y-b.y);
        const id=(bl.id||(bl.closest('[id]')||{}).id||'')+(bl.classList&&bl.classList.contains('fb')?' (feedback)':''),L=lines.map(l=>l.w.join(' '));
        const one=L.length>1?L.filter(l=>l.split(' ').length<2).map(l=>'one word "'+l+'"'):[],split=W.filter(o=>o.n>1).map(o=>'word split "'+o.w+'"');
        const bad=(op?L.filter(l=>END.test(l)).map(l=>'ends "'+l+'"'):[]).concat(one,split);
        (op?R.blocks:R.prose).push({at,id,eq:/=/.test(txt),lines:L,bad})}
      for(const e of S.querySelectorAll('.nw,.eqz')){if(e.closest('.notes')||!vis(e))continue;const rs=[...e.getClientRects()].filter(q=>q.width>0);if(!rs.length)continue;
        R.spans.push({at,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),lines:new Set(rs.map(q=>Math.round(q.top))).size})}};
    const R={blocks:[],prose:[],spans:[],fbs:0,frames:0};
    Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);R.frames++;const at=S.id+' f'+f;scan(S.el,at,R);
      for(const c of S.el.querySelectorAll('.check,.checkrow')){if(!vis(c))continue;for(const o of c.querySelectorAll('.opt[data-fb]')){if(!vis(o))continue;Deck.grade(o);const fb=c.querySelector('.fb.on');
          if(fb){R.fbs++;scan(fb,at+' '+o.id,R)}
          c.querySelectorAll('.opt.picked,.opt.okmk,.opt.wrong').forEach(x=>x.classList.remove('picked','okmk','wrong'));c.querySelectorAll('.fb').forEach(x=>{x.innerHTML='';x.className='fb'})}}}));
    return R});
  const uniq=(a,k)=>[...new Map(a.map(x=>[k(x),x])).values()];
  const EB=uniq(EQ.blocks,b=>b.id+'|'+b.lines.join(' / ')),ES=uniq(EQ.spans,x=>x.t+'|'+x.lines),EBad=EQ.blocks.filter(b=>b.bad.length),ESBad=EQ.spans.filter(x=>x.lines>1);
  const EQN={frames:EQ.frames,feedbackLines:EQ.fbs,spans:EQ.spans.length,distinctSpans:ES.length,blocks:EQ.blocks.length,distinctBlocks:EB.length,blocksWithEq:EB.filter(b=>b.eq).length,multiLine:EB.filter(b=>b.lines.length>1).length,lines:EB.reduce((a,b)=>a+b.lines.length,0)};
  ok(`brief 01a fix 1: every no-wrap equation span on one line box (${EQN.spans} visible spans on ${EQN.frames} frames and ${EQN.feedbackLines} feedback lines, ${EQN.distinctSpans} distinct; on two lines: ${ESBad.length})`,EQN.spans>0&&!ESBad.length,ESBad);
  ok(`brief 01a fix 1: no line box of an equation block ends with = × ÷ + − →, and none of a block on two lines or more is a single word (${EQN.blocks} visible blocks with an operator, ${EQN.distinctBlocks} distinct: ${EQN.blocksWithEq} with "=", ${EQN.multiLine} on two lines or more, ${EQN.lines} line boxes; failing ${EBad.length})`,EQN.blocks>0&&!EBad.length,EBad.map(b=>b.at+' '+b.id+': '+b.bad.join('; ')));
  /* step 02, R1: every visible text block, the operator blocks above and the rest */
  const AB=EQ.blocks.concat(EQ.prose),AU=uniq(AB,b=>b.id+'|'+b.lines.join(' / ')),ABad=AB.filter(b=>b.bad.length);
  const ALL={blocks:AB.length,distinct:AU.length,multiLine:AU.filter(b=>b.lines.length>1).length,lines:AU.reduce((a,b)=>a+b.lines.length,0),failing:uniq(ABad,b=>b.id+'|'+b.lines.join(' / ')).length};
  ok(`step 02 (R1): no visible text block on two lines or more has a line box of a single word, so none ends on a one-word line (${ALL.blocks} visible blocks on ${EQN.frames} frames and ${EQN.feedbackLines} feedback lines, ${ALL.distinct} distinct; ${ALL.multiLine} on two lines or more, ${ALL.lines} line boxes; failing ${ALL.failing})`,
    ALL.blocks>EQN.blocks&&!ABad.length,uniq(ABad,b=>b.id+'|'+b.lines.join(' / ')).map(b=>b.at+' '+b.id+': '+b.lines.join(' / ')));
  /* step 02: no styled chip (.scale span, .bank span) holds a nested span; fix 1's no-wrap span inside slide 4's finger chips was drawn
     by the shared .scale span rule as a second pill */
  const NEST=await page.evaluate(()=>[...document.querySelectorAll('.scale span span, .bank span span')].map(e=>((e.closest('.slide')||{}).id||'?')+': '+e.textContent.trim()));
  const CHIPS=await page.evaluate(()=>({scale:document.querySelectorAll('.scale > span').length,bank:document.querySelectorAll('.bank span').length}));
  ok(`step 02: no scale or word-bank chip holds a nested span, so each chip is drawn once (${CHIPS.scale} scale chips, ${CHIPS.bank} bank chips)`,!NEST.length&&CHIPS.scale>0&&CHIPS.bank>0,NEST);
  ok('brief 01a fix 3: no burst label on any flight frame\'s canvas (the side card says 6 to 8 m)',!FR.some(x=>x.hosts.some(h=>h.shown&&h.sim==='flight'&&h.texts.concat(h.labels).some(t=>/burst|6 to 8/.test(t)))));
  ok('no console errors',!errors.length,errors);
  L.save('chem75-deck.json',{res,u2gas:UGV,u2raw:RG,arith:AR,numbers:NV,canvasSentences:CSV,captions:CAPF,rest:RST,covers,stages:SQ,lineHeights:LHB,contrast:CT,tokens:TOK,texts:T,s224,n224,equations:{counts:EQN,blocks:EB,spans:ES},textBlocks:{counts:ALL,blocks:AU}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem75 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
