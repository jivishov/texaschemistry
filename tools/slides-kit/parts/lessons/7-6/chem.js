// Chemistry audit of Lesson 7.6 as placed in the deck (brief 01 V2; plan section 10 item 2), in 7.1's and 7.4's pattern. facts.js
// recomputes every fact from the reading's own data (unit7/reading-7-6.html: SP, ATM, VP, AIR, SEA) with its own arithmetic. Here, on
// every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit
// cutting no label (7.1's crop rule), no label where particles are, the tube's wide layout within 1,472 px and its narrow one within
// 760 px. Every meta() fact of facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's
// own stages (by slide, host, stage and room), and the bench's facts across stages; all 33 stages placed, in the plan's order. The
// reading's own models run in its page (U2.overWaterSim.at, U2.gas.vaporAt, its ATM(2667) as U2.U7.atm, PLACES), its bank (ITEMS), its anticipation guide
// (LESSON.ag), its glossary (GLOSS) and its worked examples' answers against facts.js; every value the lesson sheet prints and every
// number the slides print, recomputed. Plan section 10 item 2: the kelvins (no degree sign on a kelvin), the mixtures, the air, the
// vapor and the tube, the box, the forbidden words in student text and the ellipsis (notes included), every canvas sentence 14 words or
// fewer, no check frame showing its answer and no prediction frame showing its outcome (each case of the plan's list). The letters
// B, C, A, C, B, A and C, A, B, Predict now A, C, B (B3, B4); the checks' wording and layouts as plan section 5 prints them (the recorded
// cuts named); the feedback lines the bank's; the text facts of slides 1, 3, 12, 13, 17 and 18 to 24; the cognates and meanings of slide
// 5 against GLOSS; the legend of B5; the captions of B6 frame by frame; the safety lines of B7; the notes and minutes of B11; reduced
// motion: Back restoring exactly; motion on: slide 6's live box resumes where it was after the cards and the check (no jump); the sub-
// and superscript line-heights; ids, titles, templates, references, hosts, periods, checks and timers against the plan and the registry;
// no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the first argument).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,near,NB,agrees,roundDp,K,vpAt,we1,we2,we6,o2,air,tube,P_PEAK,P_REEF,P_SEA,PB,MM,R,SLOW,vaN,xAir,READ}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(−])/).filter(Boolean);
const cw=t=>t.toLowerCase().replace(/<[^>]+>/g,' ').replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(w=>w.length>3);
const share=(a,b)=>{const A=cw(a),B=cw(b);return A.length?A.filter(w=>B.includes(w)).length/A.length:0};
const tok=t=>t.toLowerCase().replace(/<[^>]+>/g,' ').replace(/_/g,'').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).replace(/[^a-z0-9.' ]/g,' ').split(/\s+/).map(w=>w.replace(/\.$/,'')).filter(Boolean);
const tshare=(a,b)=>{const A=tok(a),B=new Set(tok(b));return A.length?A.filter(w=>B.has(w)).length/A.length:0};
const jac=(a,b)=>{const A=new Set(tok(a)),B=new Set(tok(b));let n=0;A.forEach(w=>{if(B.has(w))n++});return n/Math.max(1,new Set([...A,...B]).size)};
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL76);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts, its bounds and
     the label boxes), the visible text of the slide's body (sub- and superscripts as characters; notes and icons out), the visible
     text outside the check card, the caption lines in the band, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      if(/^SU[BP]$/.test(p.tagName))t=t.replace(/ $/,'');t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹])/g,'$1').replace(/ ([.,:;?])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{},b=m.bounds&&m.bounds();const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined,labelBoxes:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            lbox:B.labels.map(l=>({t:l.text,x0:l.x0,y0:l.y0,x1:l.x1,y1:l.y1})),texts:(cur.texts||[]).slice(),panel:window.__panel76(h.id),bounds:b?[Math.round(b.w),Math.round(b.h)]:null,hostW:h.clientWidth,
            /* 7.1's crop rule (6.6's fitCrops): every label of the picture lies wholly inside or wholly outside each sub-unit's crop
               (its rect and pad), except a label the unit names in u.cut; a crop edge through an em box that clears the glyphs
               (measured with the painter's font) is listed as em-box only, the brief's open question, not a cut */
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px '+(typeof SANS!=='undefined'?SANS:'sans-serif');mc.textBaseline='middle';const q2=mc.measureText(l.text),y=(l.y0+l.y1)/2;
                return {x0:l.x0,x1:l.x1,y0:y-q2.actualBoundingBoxAscent,y1:y+q2.actualBoundingBoxDescent}};
              const cutB=(l,c)=>!(l.x0>=c.x0-.5&&l.x1<=c.x1+.5&&l.y0>=c.y0-.5&&l.y1<=c.y1+.5)&&!(l.x1<=c.x0+.5||l.x0>=c.x1-.5||l.y1<=c.y0+.5||l.y0>=c.y1-.5);
              U.forEach(u=>{const P=u._P||0,c={x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P};
              LB.forEach(l=>{if(!cutB(l,c)||(u.cut||[]).includes(l.text))return;const gl=glyph(l);(cutB(gl,c)?bad:em).push((u.label||'?')+' cuts "'+l.text+'"'+(cutB(gl,c)?'':' (em box '+l.y0.toFixed(0)+' to '+l.y1.toFixed(0)+', glyphs '+gl.y0.toFixed(0)+' to '+gl.y1.toFixed(0)+', edge '+c.y0.toFixed(0)+' / '+c.y1.toFixed(0)+')'))})});
              return {n:U.length,labels:LB.length,bad,em}})()}});
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const rows=[...S.el.querySelectorAll('.caprow')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),caps,rows,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb.replace(/<[^>]+>/g,'')).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];
  const has=(sid,t)=>DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||canvasOfSlide(sid).map(nb).some(x=>x.includes(nb(t)));

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  const meets=(l,b,pad)=>l.x1>b[0]-pad&&l.x0<b[0]+b[2]+pad&&l.y1>b[1]-pad&&l.y0<b[1]+b[3]+pad;
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(v.crop.bad.length)bad.push(...v.crop.bad);
      if(v.sim==='tube'){const lim=m.layout==='wide'?1472:760;if(!(v.bounds&&v.bounds[0]<=lim+1))bad.push(m.layout+' layout '+(v.bounds&&v.bounds[0])+' px (limit '+lim+')')}
      if(v.sim==='air'&&c.fits!==true)bad.push('air outside its room');
      const regs=v.sim==='mix'?[c.box]:v.sim==='vapor'?[c.gas]:['alone','share','mass'].includes(v.sim)?(c.regions||[]):[];
      const inR=regs.length?v.lbox.filter(l=>regs.some(b=>b&&meets(l,b,0))):[];if(regs.length&&(!regs.every(Boolean)||inR.length))bad.push('labels where particles are: '+inR.map(l=>l.t).join(', '));
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels (7.1's crop rule), no label where particles are${v.sim==='tube'?', the '+m.layout+' layout '+(v.bounds&&v.bounds[0])+' px':''}`,!bad.length,bad)}}
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`7.1's crop rule: no sub-unit crop cuts a label's glyphs on any frame; crop edges through an em box only, the glyphs clear (the brief's open question, not redrawn): ${EMO.length?EMO.join('; '):'none'}`,true,EMO);
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch or a check (${covers.join(', ')})`,frames>=50&&!coverEmpty.length,coverEmpty);
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  const nst=new Set(F.STAGES.map(([sim,st])=>sim+' '+st)).size;
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${nst} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&nst===33,unplaced);
  /* the bench's facts across stages, on the deck's own instances */
  const PM=(sim,st)=>{const p=placed.find(p=>p.v.sim===sim&&p.v.stage===st);return p?p.v.meta:{cur:{}}},PC=(sim,st)=>PM(sim,st).cur||{};
  const bar=(st,sp)=>(PC('mix',st).bars||[]).find(b=>b.k===sp)||{};
  ok(`throw: the first friend's throw times equal in one and two (${(PM('throw','one').times||{f1:[]}).f1.join(', ')} s and ${(PM('throw','two').times||{f1:[]}).f1.join(', ')} s)`,eq(PM('throw','one').times.f1,PM('throw','two').times.f1));
  ok(`mix: nitrogen's and oxygen's bars the same on mix/bar, ar/still and ar (N2 ${bar('mix/bar','N2').h}, ${bar('ar/still','N2').h}, ${bar('ar','N2').h} px; O2 ${bar('mix/bar','O2').h}, ${bar('ar/still','O2').h}, ${bar('ar','O2').h} px), side by side; argon's only on ar/still and ar; no bar on sum (slide 12)`,
    ['N2','O2'].every(sp=>bar('mix/bar',sp).h===bar('ar/still',sp).h&&bar('ar/still',sp).h===bar('ar',sp).h&&bar('mix/bar',sp).h>0)&&
    ['mix/still','mix','mix/bar','sum/still','sum'].every(st=>!(PC('mix',st).bars||[]).some(b=>b.k==='Ar'))&&['ar/still','ar'].every(st=>(PC('mix',st).bars||[]).some(b=>b.k==='Ar'))&&!PC('mix','sum/still').bars&&!PC('mix','sum').bars&&
    (PC('mix','ar').bars||[]).every((b,i,A)=>!i||b.x>A[i-1].x));
  ok(`tube: the inside level above the outside one on full (${PC('tube','full').gapPx} px, a schematic gap), equal on level and matched`,PC('tube','full').gapPx>0&&PC('tube','full').levels==='inside higher'&&PC('tube','level').levels==='matched'&&PC('tube','matched').levels==='matched');
  /* the slide order of the stages (plan section 5's frame orders): each host's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','one','two'],'s03-sim':['start','fizz','level'],'s06-sim':['mix/still','mix','mix/bar','ar/still','ar'],'s07-sim':['n2','o2','both'],'s08-sim':['we1'],
    's09-sim':['n','x','p'],'s10-sim':['grams','moles','x'],'s12-sim':['sum/still','sum'],'s14-sim':['sea','peak','reef'],'s15-sim':['v22','v30'],'s16-sim':['full','matched','bar'],'s17-sim':['matched','w30','y18']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's (${HOSTS.join(', ')}); slides 1, 4, 5, 11, 13 and 18 to 24 have no picture`,eq(HOSTS,['s02-sim:throw','s03-sim:tube','s06-sim:mix','s07-sim:alone','s08-sim:alone','s09-sim:share','s10-sim:mass',
    's12-sim:mix','s14-sim:air','s15-sim:vapor','s16-sim:tube','s17-sim:tube']),HOSTS);

  /* 3. the numbers: the reading's own models, bank, guide, glossary and worked examples in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-6.html'));
  await rp.waitForFunction(()=>window.U2&&U2.overWaterSim&&U2.overWaterSim.at&&U2.gas&&U2.gas.vaporAt&&window.ITEMS&&window.LESSON,null,{timeout:20000});
  const RD=await rp.evaluate(()=>({tube:[18,22,26,30].map(t=>U2.overWaterSim.at(t,false,99.2)),vapor:[18,22,26,30].map(t=>U2.gas.vaporAt(U2.U7.VP,{v:t,u:'C'}).v),atm:U2.U7.atm(2667),peak:U2.U7.PLACES.guadalupe,
    items:window.ITEMS.filter(i=>/^u76-/.test(i.id)).map(i=>({id:i.id,q:i.q,opts:i.opts})),ag:window.LESSON.ag,
    gloss:Object.fromEntries(Object.entries(window.GLOSS||{}).map(([k,v])=>[k.toLowerCase(),{d:v.d,es:v.es}])),
    we:[...document.querySelectorAll('.we')].map(w=>({id:w.id,ans:[...w.querySelectorAll('[data-ans]')].map(e=>e.dataset.ans)}))}));await rp.close();
  const atmP=RD.atm&&(RD.atm.P!=null?RD.atm.P/1000:RD.atm);
  ok(`the tube: facts.js's tube(t) for 18, 22, 26 and 30 °C equals the reading's own U2.overWaterSim.at in its page to 1e-9 (${RD.tube.map(d=>d.mL+' mL at '+d.t+' °C').join(', ')}); TUBE.at on the deck's placed instances (y18, matched, w30)`,
    [18,22,26,30].every((t,i)=>{const d=RD.tube[i],T=tube(t);return +d.mL===T.mL&&Math.abs(d.pH2-T.pH2)<1e-9&&Math.abs(d.pw-T.pw)<1e-9})&&[['y18',18],['matched',22],['w30',30]].every(([st,t])=>PM('tube',st).mL===tube(t).mL&&Math.abs(PM('tube',st).pH2-tube(t).pH2)<1e-9),RD.tube);
  ok(`the vapor rows: VP to four figures 2.065, 2.645, 3.364, 4.247 kPa; the reading's own U2.gas.vaporAt gives the same (${RD.vapor.join(', ')})`,
    eq([18,22,26,30].map(t=>roundDp(vpAt(t),3)),['2.065','2.645','3.364','4.247'])&&RD.vapor.every((v,i)=>Math.abs(v-vpAt([18,22,26,30][i]))<1e-9),RD.vapor);
  ok(`Guadalupe Peak: the reading's PLACES.guadalupe ${RD.peak&&RD.peak.m} m and its ATM(2667) in its page (U2.U7.atm) give ${atmP&&atmP.toFixed(3)} kPa (73.139), facts.js ${P_PEAK.toFixed(3)} kPa, printed 73.14 kPa`,atmP!=null&&Math.abs(atmP-P_PEAK)<1e-9&&roundDp(atmP,3)==='73.139'&&agrees(P_PEAK,'73.14')&&RD.peak&&RD.peak.m===F.PEAK_M,{atm:RD.atm,peak:RD.peak});
  const WEA={we2:['49.58'],we3:['37.18'],we5:['12.39'],we6:['0.9089'],we8:['15.32'],we9:['59.13'],we11:['0.002058'],we12:['0.05002']};
  const WEV={we2:we2.pt,we3:we2.pHe,we5:we2.pAr,we6:we6.X,we8:o2.peak,we9:o2.reef,we11:96.56*.0523/(R*K(22)),we12:96.56*.0523/(R*K(22))*MM.Mg};
  const WEX=Object.entries(WEA).map(([id,a])=>{const w=RD.we.find(w=>w.id===id)||{ans:[]};return {id,ans:w.ans,want:a,ok:eq(w.ans,a)&&agrees(WEV[id],a[0])}});
  ok(`the reading's worked examples' answers (data-ans) equal facts.js (${WEX.map(w=>w.id+' '+w.ans.join(' ')).join(', ')})`,WEX.every(w=>w.ok),WEX.filter(w=>!w.ok));
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* plan section 10 item 2, the computed facts themselves */
  const KV=[[25,'298.15'],[22,'295.15'],[18,'291.15'],[26,'299.15'],[30,'303.15']].map(([c,p])=>({c,p,ok:roundDp(K(c),2)===p}));
  ok(`kelvins: 25, 22, 18, 26, 30 °C = ${KV.map(k=>k.p).join(', ')} K`,KV.every(k=>k.ok),KV);
  const nWD=94.95*.0546/(R*K(30)),nYD=97.14*.0513/(R*K(18));
  const MX=[['we1 N2 74.36 → 74.4',we1.pN,['74.36','74.4']],['we1 O2 24.79 → 24.8',we1.pO,['24.79','24.8']],['we1 total 99.15 → 99.2',we1.pt,['99.15','99.2']],['we2 total',we2.pt,['49.58']],
    ['we4 X He',we2.XHe,['0.750']],['we4 P He',we2.pHe,['37.18']],['we5 X Ar',we2.XAr,['0.250']],['we5 P Ar',we2.pAr,['12.39']],['warm-up sum of the rounded',37.18+12.39,['49.57']],['warm-up u76-s4 0.25 × 400',.25*400,['100']],
    ['warm-up N2 0.7808 × 101.325',.7808*101.325,['79.11']],['we6 n He',we6.nHe,['0.99925']],['we6 n Ar',we6.nAr,['0.10013']],['we6 X He',we6.X,['0.9089']],['we6 X He (%)',we6.X*100,['90.9','91']],
    ['u76-r2 80 − 60',80-60,['20']],['u76-s3 30 ÷ 120',30/120,['0.25']],['u76-s2 101.3 − 79.1 − 21.2',101.3-79.1-21.2,['1.0']],['u76-s2 the two gases',79.1+21.2,['100.3']],['u76-s2 a third',101.3/3,['33.8']],['u76-r9 100.2 − 3.364',100.2-3.364,['96.8']],['u76-r9 wrong 100.2 + 3.364',100.2+3.364,['103.6']],
    ['air N2',xAir('N2')*P_SEA,['79.11']],['air O2',o2.sea,['21.23']],['air Ar',xAir('Ar')*P_SEA,['0.946']],['air CO2',xAir('CO2')*P_SEA,['0.043']],['mole fractions',[xAir('N2'),xAir('O2'),xAir('Ar'),xAir('CO2')].map(v=>+v.toPrecision(6)).join(' '),null],
    ['Guadalupe',P_PEAK,['73.14']],['Guadalupe O2',o2.peak,['15.32']],['Guadalupe against sea level (%)',o2.peak/o2.sea*100,['72']],['the reef cap 101.325 + ρgh',P_REEF,['282.26','282']],['the reef O2',o2.reef,['59.13','59']],['the reef against sea level',o2.reef/o2.sea,['2.8']],
    ['Galveston (2 m) in the Standard Atmosphere',F.ATM(2).P/1000,['101.30']],['Galveston O2',xAir('O2')*F.ATM(2).P/1000,['21.22']],['10 m of seawater',F.SEA.rho*F.SEA.g*10/1000,['100.5']],
    ['we10 with the printed 2.645',PB-2.645,['96.56','96.6']],['we10 unrounded',PB-vpAt(22),['96.55','96.6']],['we10 vapor share (%)',vpAt(22)/PB*100,['2.7']],['we11',96.56*.0523/(R*K(22)),['0.002058']],['we11 with 99.2 kPa',PB*.0523/(R*K(22)),['0.002114']],['we11 too much (%)',(PB/96.56-1)*100,['2.7']],
    ['we12',96.56*.0523/(R*K(22))*MM.Mg,['0.0500']],['we do P H2',PB-vpAt(30),['94.95']],['we do n',nWD,['0.002057']],['we do mass',nWD*MM.Mg,['0.0500']],['you do P H2',PB-vpAt(18),['97.14']],['you do n',nYD,['0.002059']],['you do mass',nYD*MM.Mg,['0.0500']],
    ['the tube 18, 22, 30 °C',[tube(18).mL,tube(22).mL,tube(30).mL].join(' '),null],['the vapor discs at 22 and 30 °C',vaN(22)+' '+vaN(30),null]];
  const MXV=MX.map(([n,x,ps])=>({n,x,ps,ok:ps?ps.every(p=>agrees(x,p)):n==='mole fractions'?x==='0.7808 0.2095 0.00934 0.00042':n.startsWith('the tube')?x==='51.3 52.3 54.6':x==='5 8'}));
  ok(`plan section 10 item 2, the mixtures, the air, the vapor and the tube (${MXV.length}: ${MXV.map(m=>m.n+' '+(m.ps?m.ps.join('/'):m.x)).join('; ')})`,MXV.every(m=>m.ok),MXV.filter(m=>!m.ok));
  const BX=PM('mix','ar');
  ok(`the box: 9 + 3 and 9 + 3 + 5 discs; area shares ${roundDp(F.areaOf('mix')*100,1)}% and ${roundDp(F.areaOf('ar')*100,1)}% (12.4 and 17.0); the caption's slowdown ${SLOW.text} and drawn factor 2.75 the engine's (${BX.slowText}, ${BX.factor}); no kPa and no hit count drawn`,
    eq(PM('mix','mix').counts,{N2:9,O2:3})&&eq(BX.counts,{N2:9,O2:3,Ar:5})&&roundDp(F.areaOf('mix')*100,1)==='12.4'&&roundDp(F.areaOf('ar')*100,1)==='17.0'&&BX.slowText===SLOW.text&&BX.factor===2.75&&
    BX.caption.includes('slowed about '+SLOW.text+' times')&&BX.caption.includes('drawn 2.75 times')&&!BX.kPa&&!BX.hitCount,{counts:BX.counts,slow:BX.slowText});
  ok(`air: the bars proportional to 101.325, 73.14 and 282.26 kPa on one axis and their oxygen bands to 21.23, 15.32 and 59.13 kPa (the reef stage, slide 14 frame ${FR.findIndex(x=>x.sid==='s14'&&x.hosts.some(h=>h.shown&&h.stage==='reef'))-FR.findIndex(x=>x.sid==='s14')})`,
    (()=>{const c=PC('air','reef'),B=c.bars||[];return B.length===3&&B.every(b=>near(b.len,air[b.id]*c.kx,2e-4)&&near(b.bands.O2,o2[b.id]*c.kx,3e-4))})(),PC('air','reef').bars);
  /* every number the slides print (DOM, feedback or canvas), recomputed by facts.js: [slide, the text as printed, recomputed value agreeing with it] */
  const NUM=[
    ['s01','Gas from 0.0500 g of magnesium fills 52.3 mL of a tube over water.',tube(22).mL===52.3&&F.MG===.05],
    ['s03','They read 52.3 mL.',tube(22).mL===52.3],
    ['s06','A model: nitrogen and oxygen in one box, at 300 K.',F.BOX.T===300],['s06','A model, slowed about '+SLOW.text+' times, in a box 12 nm long.',F.BOX.W===12&&SLOW.text==='110 billion'],['s06','Five argon atoms added.',F.BOX.counts.ar.Ar===5],
    ['s08','T = 25 + 273.15 = 298.15 K',roundDp(K(25),2)==='298.15'],['s08','PN₂ = (0.150)(8.314)(298.15) ÷ 5.00 = 74.4 kPa',agrees(we1.pN,'74.4')],['s08','PO₂ = (0.0500)(8.314)(298.15) ÷ 5.00 = 24.8 kPa',agrees(we1.pO,'24.8')],
    ['s08','Ptotal = 74.4 + 24.8 = 99.2 kPa',agrees(74.4+24.8,'99.2')&&agrees(we1.pt,'99.2')],['s08','Check: 0.200 mol of any gas gives 99.2 kPa.',agrees(.2*R*K(25)/5,'99.2')],
    ['s08','Ptotal = (0.0400)(8.314)(298.15) ÷ 2.00 = 49.58 kPa',agrees(we2.pt,'49.58')],['s08','A. PO₂ = 80 − 60 = 20 kPa.',80-60===20],
    ['s09','XHe = 0.0300 ÷ 0.0400 = 0.750',agrees(we2.XHe,'0.750')],['s09','PHe = 0.750 × 49.576 kPa = 37.18 kPa',agrees(we2.pt,'49.576')&&agrees(.75*we2.pt,'37.18')],['s09','PAr = 0.250 × 49.576 kPa = 12.39 kPa',agrees(.25*we2.pt,'12.39')],
    ['s09','The total is 49.58 kPa.',agrees(we2.pt,'49.58')],['s09','C. XO₂ = PO₂ ÷ Ptotal = 30 ÷ 120 = 0.25.',30/120===.25],['s09','3 helium atoms for every 1 argon atom, at 25 °C.',F.WE2.n.He/F.WE2.n.Ar===3],
    ['s10','Helium: 4.00 g ÷ 4.003 g/mol = 0.99925 mol',agrees(we6.nHe,'0.99925')],['s10','Argon: 4.00 g ÷ 39.95 g/mol = 0.10013 mol',agrees(we6.nAr,'0.10013')],['s10','XHe = 0.99925 ÷ 1.09938 = 0.9089',agrees(we6.nHe+we6.nAr,'1.09938')&&agrees(we6.X,'0.9089')],
    ['s10','about 91% of the particles and of the pressure.',agrees(we6.X*100,'91')],['s10','Dry air is 20.95% oxygen by volume',near(xAir('O2'),.2095,1e-12)],['s10','Each disc stands for about 0.1 mol.',Math.abs(we6.nHe/10-.1)<.001],
    ['s11','nitrogen, N₂ 78.08% 0.7808 79.11 kPa',near(xAir('N2'),.7808,1e-12)&&agrees(xAir('N2')*P_SEA,'79.11')],['s11','oxygen, O₂ 20.95% 0.2095 21.23 kPa',agrees(o2.sea,'21.23')],['s11','argon, Ar 0.934% 0.00934 0.946 kPa',near(xAir('Ar'),.00934,1e-12)&&agrees(xAir('Ar')*P_SEA,'0.946')],
    ['s11','carbon dioxide, CO₂ 0.042% 0.00042 0.043 kPa',near(xAir('CO2'),.00042,1e-12)&&agrees(xAir('CO2')*P_SEA,'0.043')],['s11','0.2095 × 101.325 kPa = 21.23 kPa, about a fifth of the total.',agrees(o2.sea,'21.23')&&Math.abs(xAir('O2')-.2)<.01],
    ['s11','A. 101.3 − 79.1 − 21.2 = 1.0 kPa, mostly argon.',agrees(101.3-79.1-21.2,'1.0')],['s11','33.8 kPa, a third of the total',agrees(101.3/3,'33.8')],['s11','add to 100.3 kPa, not 101.3 kPa',agrees(79.1+21.2,'100.3')],
    ['s12','XO₂ = 0.2095: 21.23 kPa at sea level',agrees(o2.sea,'21.23')],
    ['s13','37.18 + 12.39 = 49.57 kPa, the flask\'s 49.58 kPa within rounding.',agrees(37.18+12.39,'49.57')&&agrees(we2.pt,'49.58')],['s13','XO₂ = 1 ÷ 4 = 0.25, so PO₂ = 0.25 × 400 kPa = 100 kPa.',1/4===.25&&.25*400===100],
    ['s13','PN₂ = 0.7808 × 101.325 kPa = 79.11 kPa.',agrees(.7808*101.325,'79.11')],
    ['s14','The coast, at sea level: 101.325 kPa in all. Oxygen gives 21.23 kPa.',agrees(o2.sea,'21.23')],['s14','Guadalupe Peak is 2,667 m up. Its air is at 73.14 kPa.',F.PEAK_M===2667&&agrees(P_PEAK,'73.14')],
    ['s14','PO₂ = 0.2095 × 73.14 kPa = 15.32 kPa',agrees(o2.peak,'15.32')&&agrees(.2095*73.14,'15.32')],['s14','72% of the sea-level value',agrees(o2.peak/o2.sea*100,'72')],['s14','18 m down: 282.26 kPa.',F.REEF_M===18&&agrees(P_REEF,'282.26')],
    ['s14','0.2095 × 282.26 kPa = 59.13 kPa, 2.8 times the sea-level value.',agrees(o2.reef,'59.13')&&agrees(o2.reef/o2.sea,'2.8')],['s14','There the total is about 282 kPa, so PO₂ is about 59 kPa.',agrees(P_REEF,'282')&&agrees(o2.reef,'59')],
    ['s14','Each 10 m of seawater adds about 1 atm.',Math.abs(F.SEA.rho*F.SEA.g*10/1000/101.325-1)<.01],['s14','the air is at 73.14 kPa.',agrees(P_PEAK,'73.14')],
    ['s15','18 °C 2.065 kPa',agrees(vpAt(18),'2.065')],['s15','22 °C 2.645 kPa',agrees(vpAt(22),'2.645')],['s15','26 °C 3.364 kPa',agrees(vpAt(26),'3.364')],['s15','30 °C 4.247 kPa',agrees(vpAt(30),'4.247')],['s15','From NIST\'s table, 15 to 30 °C',F.VP.rows[0][0]===15&&F.VP.rows[15][0]===30],
    ['s16','52.3 mL at 22 °C. The barometer reads 99.2 kPa.',tube(22).mL===52.3&&PB===99.2],['s16','The table gives 2.645 kPa at 22 °C.',agrees(vpAt(22),'2.645')],['s16','PH₂ = 99.2 kPa − 2.645 kPa = 96.56 kPa, about 96.6 kPa',agrees(PB-2.645,'96.56')&&agrees(PB-vpAt(22),'96.6')],
    ['s16','The vapor is only 2.7% of the gas, but it counts.',agrees(vpAt(22)/PB*100,'2.7')],['s16','B. PH₂ = 100.2 − 3.364 = 96.8 kPa.',agrees(100.2-vpAt(26),'96.8')&&agrees(vpAt(26),'3.364')],['s16','103.6 kPa',agrees(100.2+3.364,'103.6')],
    ['s17','52.3 mL at 22 °C, so PH₂ = 96.56 kPa.',tube(22).mL===52.3&&agrees(PB-2.645,'96.56')],['s17','n = (96.56)(0.0523) ÷ [(8.314)(295.15)] = 0.002058 mol H₂',agrees(96.56*.0523/(R*K(22)),'0.002058')],
    ['s17','0.002058 mol × 24.305 g/mol = 0.0500 g Mg, the mass the class weighed.',agrees(.002058*MM.Mg,'0.0500')],['s17','With 99.2 kPa instead: 0.002114 mol, 2.7% too much.',agrees(PB*.0523/(R*K(22)),'0.002114')&&agrees((PB/96.56-1)*100,'2.7')],
    ['s17','The same reaction over water at 30 °C fills 54.6 mL.',tube(30).mL===54.6],['s17','The table gives 4.247 kPa. PH₂ = 99.2 − 4.247 = 94.95 kPa',agrees(vpAt(30),'4.247')&&agrees(PB-vpAt(30),'94.95')],
    ['s17','n = (94.95)(0.0546) ÷ [(8.314)(303.15)] = ____ mol',roundDp(K(30),2)==='303.15'],['s17','0.002057 mol H₂, so 0.0500 g Mg again.',agrees(nWD,'0.002057')&&agrees(nWD*MM.Mg,'0.0500')],
    ['s17','At 18 °C the gas fills 51.3 mL. The table gives 2.065 kPa.',tube(18).mL===51.3&&agrees(vpAt(18),'2.065')],['s17','PH₂ = 97.14 kPa; n = 0.002059 mol H₂; 0.0500 g Mg',agrees(PB-vpAt(18),'97.14')&&agrees(nYD,'0.002059')&&agrees(nYD*MM.Mg,'0.0500')],
    ['s20','So PO₂ = 0.2095 × 73.14 kPa = 15.32 kPa, less than at sea level.',agrees(o2.peak,'15.32')],['s21','By Dalton\'s law, PH₂ = 99.2 kPa − 2.645 kPa = 96.6 kPa. Using 99.2 kPa gives 2.7% too much hydrogen.',agrees(PB-vpAt(22),'96.6')&&agrees((PB/96.56-1)*100,'2.7')],
    ['s22','Nitrogen is 78.08% of dry air and gives 78.08% of the pressure.',near(xAir('N2'),.7808,1e-12)],['s22','2.065 kPa at 18 °C, 4.247 kPa at 30 °C.',agrees(vpAt(18),'2.065')&&agrees(vpAt(30),'4.247')],
    ['s22','The hydrogen\'s partial pressure is then 99.2 − 2.645 = 96.6 kPa, and n = PV/RT gives 0.002058 mol.',agrees(PB-vpAt(22),'96.6')&&agrees(96.56*.0523/(R*K(22)),'0.002058')],
    ['s22','0.002058 mol × 24.305 g/mol = 0.0500 g.',agrees(.002058*MM.Mg,'0.0500')]];
  const NV=NUM.map(([sid,t,v])=>({sid,t,v:!!v,seen:has(sid,t)}));
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));
  /* the canvas numbers: the placed instances' texts (the mixtures, the share, the balance, the air, the tube's readouts and the bar) */
  const CN=[['s08-sim','we1',['74.4'+NB+'kPa','24.8'+NB+'kPa','99.2'+NB+'kPa','0.150'+NB+'mol','0.0500'+NB+'mol','0.200'+NB+'mol']],['s09-sim','p',['37.18'+NB+'kPa','12.39'+NB+'kPa','49.58'+NB+'kPa in all']],
    ['s10-sim','moles',['0.99925'+NB+'mol','0.10013'+NB+'mol']],['s14-sim','reef',['21.23'+NB+'kPa','15.32'+NB+'kPa','59.13'+NB+'kPa','73.14'+NB+'kPa','282.26'+NB+'kPa']],
    ['s16-sim','bar',['96.6'+NB+'kPa','2.645'+NB+'kPa']],['s17-sim','y18',['V = 51.3'+NB+'mL','water: 18'+NB+'°C']],['s17-sim','w30',['V = 54.6'+NB+'mL','water: 30'+NB+'°C']],['s16-sim','matched',['V = 52.3'+NB+'mL','water: 22'+NB+'°C']]];
  const CNV=CN.map(([id,st,want])=>{const p=placed.find(p=>p.v.id===id&&p.v.stage===st),T=p?p.v.texts.concat(p.v.labels):[];return {id,st,miss:want.filter(w=>!T.some(t=>t.includes(w)))}});
  ok(`the canvas prints the reading's numbers (${CN.map(c=>c[0]+' '+c[1]).join(', ')})`,CNV.every(c=>!c.miss.length),CNV.filter(c=>c.miss.length));

  /* 4. forbidden in student text (plan section 10 item 2), the ellipsis everywhere (notes included); kelvins with no degree sign */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/\bSTP\b|effusion|Graham|van der Waals|Henry|\bboil|molarity|°K|\bppm\b/i;
  const sBad=DT.map((t,i)=>({i,t})).filter(x=>BADW.test(x.t)).map(x=>'slide '+(x.i+1)+': '+x.t.match(BADW)[0]),cBad=canvasT.filter(x=>BADW.test(x.t));
  ok(`no "STP", "effusion", "Graham", "van der Waals", "Henry", "boil", "molarity", "°K" or "ppm" in the slides' text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts)`,!sBad.length&&!cBad.length,{sBad,cBad});
  const dis=DT.map((t,i)=>({i,n:(t.match(/dissolv/gi)||[]).length})).filter(x=>x.n);
  const disOK=dis.length===1&&dis[0].i===14&&DT[14].includes('Some hydrogen dissolves in the water.')&&(DT[14].match(/dissolv/gi)||[]).length===2&&DT[14].includes('Very little hydrogen dissolves.');
  ok(`"dissolve" only in u76-s6's option (slide 15's option C and its feedback line) and the notes (${dis.map(x=>'slide '+(x.i+1)+' ×'+x.n).join(', ')}); none on any canvas`,disOK&&!canvasT.some(x=>/dissolv/i.test(x.t)),dis);
  const ELL=/\u2026|\.\.\./;const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean);
  ok('no ellipsis in any slide text, feedback line, canvas text, zoom unit or note',!DT.some(t=>ELL.test(t))&&!canvasT.some(x=>ELL.test(x.t))&&!noteEll.length,{noteEll});
  const degK=[].concat(...DT.map((t,i)=>(t.match(/\d[\d.,]*\s*°\s*K\b/g)||[]).map(m=>'slide '+(i+1)+': '+m)),...canvasT.filter(x=>/\d\s*°\s*K\b/.test(x.t)).map(x=>x.at+': '+x.t));
  ok('every printed kelvin has no degree sign (slides, feedback and canvas)',!degK.length,degK);
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM) */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));
  /* the words slide: no "sum", no "temperature" in the vapor-pressure card, no mole-fraction equation (B5, plan section 10 item 2) */
  const W5=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(c=>c.textContent.replace(/[\s\u00a0]+/g,' ').trim()));
  const vpCard=W5.find(t=>/vapor pressure/i.test(t))||'';
  ok('slide 5 shows no "sum", no "temperature" in the vapor-pressure card and no mole-fraction equation (no "X_A", "n_A/" or "=" in any card)',!/\bsum\b/i.test(DT[4])&&!/temperature/i.test(vpCard)&&!/=|X[A-Z₀-₉]|n[A-Z]\//.test(W5.join(' ')),{vpCard});

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its answer
     line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside the
     prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the
     prompt may show, cue words] */
  const PR=[['s02',"The second friend starts throwing too. Will the first friend's balls hit less often?",'s02-sim','two',"No. Each friend's balls hit as often as before. The door takes every hit.",['as often as before','takes every hit'],/as often|every hit|no\b/i],
    ['s03','What will the hydrogen do to the water in the tube?','s03-sim','fizz','The gas gathers at the top and pushes the water down.',['gathers at the top','pushes the water down'],/gather|push/i],
    ['s07','Now put both gases in box 3, at the same temperature. How tall will its bar be?','s07-sim','both','Box 3: both together. Its bar is the two bars stacked.',['two bars stacked','sum of its partial pressures','PA + PB'],/stack|sum|both together/i],
    ['s09',"The total is 49.58 kPa. How much of it is the helium's?",'s09-sim','x','PHe = 0.750 × 49.576 kPa = 37.18 kPa',['37.18','0.750','three quarters'],/37|0\.75|quarter/i],
    ['s10',"Both go into one balloon. What share of the pressure is helium's: half, more, or less?",'s10-sim','moles','XHe = 0.99925 ÷ 1.09938 = 0.9089',['0.9089','91%','0.99925','0.10013'],/0\.9|91|more|half/i],
    ['s14',"Guadalupe Peak is 2,667 m up. Its air is at 73.14 kPa. What happens to oxygen's partial pressure?",'s14-sim','peak','PO₂ = 0.2095 × 73.14 kPa = 15.32 kPa',['15.32','72%','lower total'],/15\.32|72|lower|falls/i],
    ['s15',"What sets how much water vapor is in the tube? The water's temperature, the barometer, or the hydrogen?",'s15-sim','v30',"It depends only on the water's temperature.",['depends only on the water','Warmer water has more particles'],/depends|warm|temperature/i],
    ['s16','Why do the students move the tube until the levels match?','s16-sim','matched',"Levels matched: the gas is at the air's pressure, which the barometer reads.",["at the air's pressure",'which the barometer reads'],/air's pressure|barometer reads/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R_=slideFR(sid),pf=R_.findIndex(r=>r.text.includes(p)),af=R_.findIndex(r=>r.text.includes(a)||cvs(r).some(t=>nb(t).includes(a))),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},
      sf=host?R_.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R_[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    const stEarlier=pf<0?[]:before(sid,pf).filter(x=>x.hosts.some(h=>h.shown&&h.id===host&&h.stage===st)).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host} ${st} (frame ${sf}) and its answer "${a}" (frame ${af}); its frame shows ${hs(v).shown?hs(v).stage:'no '+host}, none of ${JSON.stringify(forb)}, and no earlier frame shows them or ${st}`,
      pf>=0&&sf>pf&&af>pf&&!(hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length&&!stEarlier.length,{hit,earlier,stEarlier,frames:R_.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R_.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': '+x.c))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);
  /* the other no-outcome cases of plan section 10 item 2 */
  const firstOn=(sid,id)=>slideFR(sid).findIndex(x=>x.on.includes(id));
  const promptF=sid=>{const p=PR.find(q=>q[0]===sid);return slideFR(sid).findIndex(r=>r.text.includes(p[1]))};
  const NO=[['slide 7: no rule card before its prediction',firstOn('s07','s07-rule')>promptF('s07')],
    ['slide 3: the level stage shows the move, not the reason (no "air\'s pressure" or "barometer" on slide 3)',!/air's pressure|barometer/i.test(DT[2])],
    ['no slide title states its check\'s answer (slide 6 "Two gases in one box", slide 10 "Equal masses of two gases")',FR.find(x=>x.sid==='s06')&&true]];
  const TT=await page.evaluate(()=>Deck.slides.map(S=>S.el.dataset.title));
  NO[2][1]=TT[5]==='Two gases in one box'&&TT[9]==='Equal masses of two gases'&&!/same|stays|moles|volume/i.test(TT[5]+' '+TT[9]);
  NO.forEach(([n,p])=>ok(n,p));

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line as the plan prints it, the line as built where a
     35-word cut was made (reported)] */
  const PLAN={s06:["Five argon atoms join a box of nitrogen and oxygen at the same temperature. What happens to the nitrogen's partial pressure?",['It falls.','It stays the same.','It rises.'],'row','B',"The nitrogen's push depends only on its own particles, the volume and the temperature."],
    s07:["Why do ideal gases' partial pressures simply add up?",['Heavier particles push harder and make up the difference.','The gases react and make more pressure.','Ideal particles neither attract nor repel, so each acts alone.'],'col','C','The wall feels every hit, whichever gas makes it. So the pushes add.','The wall feels every hit: the pushes add.'],
    s08:['A flask holds nitrogen at 60 kPa. Oxygen is added at the same temperature until the total is 80 kPa. What is the oxygen\'s partial pressure?',['20 kPa','80 kPa','140 kPa'],'row','A','PO₂ = 80 − 60 = 20 kPa. The nitrogen still pushes with its own 60 kPa.'],
    s09:["In a mixture at 120 kPa, oxygen's partial pressure is 30 kPa. What is its mole fraction?",['4.0','0.30','0.25'],'row','C','XO₂ = PO₂ ÷ Ptotal = 30 ÷ 120 = 0.25.'],
    s10:["Dry air is 20.95% oxygen by volume and about 23% by mass. Which gives oxygen's mole fraction?",['About 23% by mass: X = 0.23','20.95% by volume: X = 0.2095','Neither: it cannot be found'],'col','B','At one temperature and pressure, equal gas volumes hold equal numbers of particles. So percent by volume is mole percent.'],
    s11:['Dry air at sea level: 101.3 kPa. Nitrogen gives 79.1 kPa and oxygen 21.2 kPa. What do the other gases give?',['About 1.0 kPa','33.8 kPa, a third of the total','Nothing: those two are all of it'],'col','A','101.3 − 79.1 − 21.2 = 1.0 kPa, mostly argon.'],
    s14:['Where does a person breathe air with the highest oxygen partial pressure?',['On Guadalupe Peak, where the air is cleaner','At Galveston, at sea level',"In a diver's air at 18 m under the Gulf"],'col','C','There the total is about 282 kPa, so PO₂ is about 59 kPa.'],
    s15:["Hydrogen is collected over water at the barometer's pressure. Why is the hydrogen's own pressure lower?",['Water vapor supplies part of the total.','The water pulls on the gas.','Some hydrogen dissolves in the water.'],'col','A','Ptotal = PH₂ + PH₂O. The vapor supplies part of the total.'],
    s16:["Hydrogen is collected over water at 26 °C, where water's vapor pressure is 3.364 kPa. The barometer reads 100.2 kPa, with the levels matched. What is the hydrogen's partial pressure?",['103.6 kPa','96.8 kPa','100.2 kPa'],'row','B','PH₂ = 100.2 − 3.364 = 96.8 kPa.']};
  const PN={'s04-q1':['Air is mostly nitrogen, oxygen and argon. How do they share its pressure?',["Each gas's share matches its share of particles.",'Each gives one third.','The heaviest gas gives the most.'],'col'],
    's04-q2':['On top of Guadalupe Peak, what share of the air is oxygen?',['Less than at the coast','More than at the coast','The same as at the coast'],'col'],
    's04-q3':['Hydrogen is collected over cool water and over warm water. Over which is there more water vapor in the tube?',['Over the cool water','Over the warm water','The same over both'],'col']};
  const CQbad=[],CUTS=[];
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a,cut]])=>{const c=CQ.find(x=>x.id===sid+'-check');const ri='ABC'.indexOf(Rt),built=cut||a;if(cut)CUTS.push(`slide ${sn(sid)}'s answer line "${a}" → "${cut}"`);
    if(!c||c.q!==q||!eq(c.opts,o)||!/^Right\. /.test(c.fb[ri])||c.fb.some((f,i)=>i!==ri&&(!f||/^Right/.test(f)))||c.ans!==Rt+'. '+built||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,ans:Rt+'. '+built}})});
  Object.entries(PN).forEach(([id,[q,o,lay]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!==lay||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok(`the nine checks and the three Predict now questions: question, options and answer line as plan section 5 prints them (35-word cuts: ${CUTS.join('; ')||'none'}); a "Right." line on the right option and a feedback line on each wrong one (34 px or more, sentences of 14 words or fewer); Predict now in pick mode with no right option; layouts one row on slides 6, 8, 9, 16 and stacked on 4, 7, 10, 11, 14, 15`,
    CQ.length===12&&!CQbad.length&&fbw,CQbad);
  /* the feedback lines are the bank's, cut: each line's content words mostly the bank's feedback for that option (the option matched by its words) */
  const BANK={s06:'u76-s1',s07:'u76-r3',s08:'u76-r2',s09:'u76-s3',s10:'u76-r5',s11:'u76-s2',s14:'u76-s5',s15:'u76-s6',s16:'u76-r9'};
  const FBV=[];Object.entries(BANK).forEach(([sid,bid])=>{const c=CQ.find(x=>x.id===sid+'-check'),it=RD.items.find(i=>i.id===bid);if(!c||!it){FBV.push({sid,bid,missing:true});return}
    c.opts.forEach((o,i)=>{const bo=it.opts.map(b=>({b,s:jac(o,b[0])})).sort((x,y)=>y.s-x.s)[0].b,fbT=c.fb[i].replace(/^Right\. /,''),s=cw(fbT).length>=3?share(fbT,bo[2]+' '+bo[0]+' '+it.q):tshare(fbT,bo[2]+' '+bo[0]+' '+it.q),right=!!bo[1]===(c.right[0]==='ABC'[i]);
      FBV.push({sid,bid,opt:'ABC'[i],share:+s.toFixed(2),right,fb:c.fb[i],bank:bo[2]})})});
  ok(`the feedback lines are the bank's, cut (${Object.values(BANK).join(', ')}): each option matched to its bank option (the right one to the bank's correct one) and its line sharing most of its content words with the bank's feedback (lowest ${Math.min(...FBV.map(f=>f.share==null?1:f.share)).toFixed(2)}; 0.5 or more)`,
    FBV.every(f=>!f.missing&&f.right&&f.share>=.5),FBV.filter(f=>f.missing||!f.right||f.share<.5));
  /* the checks' stems against the bank's: each a cut of its item (most of its content words the bank's) */
  const STV=Object.entries(BANK).map(([sid,bid])=>{const c=CQ.find(x=>x.id===sid+'-check'),it=RD.items.find(i=>i.id===bid);return {sid,bid,s:c&&it?+share(c.q,it.q).toFixed(2):0}});
  ok(`each check is its bank item, cut (stems sharing ${STV.map(s=>s.bid+' '+s.s).join(', ')} of their content words with the bank's; 0.5 or more)`,STV.every(s=>s.s>=.5),STV);
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'C',s10:'B',s11:'A',s14:'C',s15:'A',s16:'B'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[]};return {sid,L:Lt,right:c.right}});
  ok(`the right letters as built (B3): ${LT.map(x=>x.right.join('')).join(', ')} (slides 6 to 11: B, C, A, C, B, A; slides 14 to 16: C, A, B), data-ok on that option only; never twice in a row`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, C, B, A, C, A, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L)&&LT.every((x,i)=>!i||x.L!==LT[i-1].L),LT);
  /* Predict now's answers A, C, B: given on slide 22 only (B4), one per frame, each replacing the last, with the guide's feedback cut */
  const PA=[['Q1','A',"Each gas's share matches its share of particles.",'Nitrogen is 78.08% of dry air and gives 78.08% of the pressure.',1],['Q2','C','The same as at the coast','The air is still 20.95% oxygen. The total pressure falls, so oxygen\'s partial pressure falls.',2],
    ['Q3','B','Over the warm water','Warmer water has more particles fast enough to escape. 2.065 kPa at 18 °C, 4.247 kPa at 30 °C.',4]];
  const s22=slideFR('s22'),paF=PA.map(([q,l,o,r])=>s22.findIndex(x=>x.text.includes(r)&&x.text.includes(o)));
  const agS=PA.map(([,,,r,k])=>+share(r,RD.ag[k][2]).toFixed(2)),agRight=PA.map(([,l,,,k],i)=>RD.ag[k]&&((l==='A')===(i===0)));
  ok(`Predict now's answers A, C, B return on slide 22 one per frame (frames ${paF.join(', ')}), each with its option, its reason line (the anticipation guide's ag2, ag3, ag5 feedback, cut: shares ${agS.join(', ')}) and "Hands up if you predicted this.", each replacing the last; slide 4 gives no answer`,
    eq(paF,[0,1,2])&&PA.every((p,i)=>s22[paF[i]].text.includes('Hands up if you predicted this.')&&PA.every((q,j)=>j===i||!s22[paF[i]].text.includes(q[3])))&&!PA.some(([,,,r])=>DT[3].includes(r))&&agS.every(s=>s>=.5)&&
    RD.ag[1][1]===0&&RD.ag[2][1]===0&&RD.ag[4][1]===1,{paF,agS});
  /* each check: alone, no answer before its answer frame; the answer frame next */
  const CK={s06:/stays the same|depends only on its own|keeps its height|bar of its own/i,s07:/every hit|neither attract nor repel|acts alone/i,s08:/20 kPa|80 − 60/,s09:/0\.25\b|30 ÷ 120/,s10:/equal numbers of particles|percent by volume is mole|volume percent is mole/i,
    s11:/1\.0 kPa|mostly argon|argon, Ar|0\.946|carbon dioxide, CO₂/i,s14:/282|59\.13|59 kPa|Under water the total/i,s15:/supplies part|PH₂O|minus the vapor/i,s16:/96\.8|100\.2 − 3\.364/};
  for(const [sid,pre] of Object.entries(CK)){const R_=slideFR(sid),qf=R_.findIndex(r=>r.checkShown),af=R_.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R_[qf]||{hosts:[],outside:''},A=R_[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation shown, no caption, the answer line hidden, no option marked, no answer outside the card`,
      Q.checkShown&&!shownH(Q).length&&!Q.caps.length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, no animation shown; the cues read "check" then "answer"`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].includes('right')
      &&!shownH(A).length&&/answer/.test(Q.cue)&&/check/.test((R_[qf-1]||{cue:''}).cue),{af,qf,marked:A.marked,cue:Q.cue,cue0:(R_[qf-1]||{}).cue});
    const bf=R_.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  /* the answer pictures only from their answer frame on (plan section 10 item 2) */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans);
  const AP=[['s06','argon in the box (ar/still)',FIRST('s06','s06-sim',h=>/^ar/.test(h.stage))],['s06','any bar (mix/bar)',FIRST('s06','s06-sim',h=>(h.meta.cur.bars||[]).length>0)],
    ['s07','the history card',firstOn('s07','s07-c1')],['s08','20 kPa (the working)',slideFR('s08').findIndex(x=>/80 − 60 = 20 kPa/.test(x.text))],['s11','the argon row',firstOn('s11','s11-t3')],['s11','the carbon dioxide row',firstOn('s11','s11-t4')],
    ['s14','the depth card',slideFR('s14').findIndex(x=>/Under water the total goes up/.test(x.text))],['s14','reef',FIRST('s14','s14-sim',h=>h.stage==='reef')]];
  const APV=AP.map(([sid,what,f])=>({sid,what,first:f,answer:ansF(sid),ok:f>=ansF(sid)&&ansF(sid)>=0}));
  ok(`no answer picture before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));
  /* slide 6: no stacked bar or sum (no sum stage, the bars side by side); slide 15: no subtraction card and no bar before its answer */
  const s6st=[...new Set(slideFR('s06').map(x=>(x.hosts.find(h=>h.id==='s06-sim')||{}).stage))];
  const s15pre=slideFR('s15').slice(0,ansF('s15')).filter(x=>/PH₂ = Ptotal − PH₂O|Ptotal − PH₂O/.test(x.text));
  ok(`slide 6 has no stacked bar and no sum (stages ${s6st.join(', ')}; no "Ptotal" on the slide); slide 15 shows no subtraction card and no bar before its answer`,!s6st.some(s=>/^sum/.test(s))&&!/Ptotal|P_total/.test(DT[5].replace(/Ptotal/g,m=>m))&&!s15pre.length&&!HOSTS.includes('s15-sim:tube'),{s6st,s15pre:s15pre.map(x=>x.f)});

  /* 7. text facts */
  const DQ='Gas from 0.0500 g of magnesium fills 52.3 mL of a tube over water. How much of that gas is hydrogen?';
  const dq3=await page.evaluate(()=>{const e=document.querySelector('#s03 .dq p:not(.tag)')||document.querySelector('#s03-dq p:not(.tag)');return e?parseFloat(getComputedStyle(e).fontSize):null});
  ok(`slides 1, 3 and 22: the driving question "${DQ}" (slide 3's at 56 px, ${dq3}); slide 3's 60 s starter "I think ____ of the gas is hydrogen, because ____." with its bank (all, most, water vapor, mixture); the equation and the reading's cards`,
    [0,2,21].every(i=>DT[i].includes(DQ))&&dq3>=56&&has('s03','I think ____ of the gas is hydrogen, because ____.')&&['all','most','water vapor','mixture'].every(b=>DT[2].includes(b))&&
    ['Mg + 2HCl → MgCl₂ + H₂.','The hydrogen runs into a tube of water, turned upside down in a trough.','But water evaporates into the tube. So the gas there is a mixture.','A class in San Antonio repeats a reaction from Unit 6. Magnesium ribbon goes into hydrochloric acid.'].every(t=>has('s03',t)),{dq3});
  const T12=[['Partial pressure',"one gas's pressure alone, at the same volume and temperature"],["Dalton's law",'Ptotal = PA + PB + PC'],['Mole fraction','XA = nA/ntotal = PA/Ptotal. Moles, not mass.'],['Air','XO₂ = 0.2095: 21.23 kPa at sea level']];
  const s12=slideFR('s12'),s12w=s12.findIndex(x=>x.timer===90);
  ok(`slide 12: the box (sum) beside the review table's four rows, one per press (${T12.map(r=>r[0]).join(', ')}; row 3 cut into two sentences, the readability audit's 14 words), then the thread "Each gas pushes as if alone.", then the 90 s write (frame ${s12w}) with its frame and bank`,
    T12.every(([a,b])=>s12.some(x=>x.text.includes(a+' '+b)))&&T12.every(([a,b],i)=>{const f=s12.findIndex(x=>x.text.includes(b));return f>0&&(!i||f>s12.findIndex(x=>x.text.includes(T12[i-1][1])))})&&has('s12','Each gas pushes as if alone.')&&
    s12w>0&&s12[s12w].text.includes("A gas's share of the pressure is its")&&has('s12',"A gas's share of the pressure is its ____. Change grams to ____ first.")&&['mole fraction','moles','mass','one third'].every(b=>DT[11].includes(b))&&s12.slice(0,6).every(x=>x.hosts.some(h=>h.shown&&/sum/.test(h.stage))),
    {first:T12.map(([a,b])=>s12.findIndex(x=>x.text.includes(b)))});
  const W13=[['Helium gives 37.18 kPa and argon 12.39 kPa. What is the total?',"37.18 + 12.39 = 49.57 kPa, the flask's 49.58 kPa within rounding."],['1 mol of oxygen and 3 mol of helium are at 400 kPa. Find PO₂.','XO₂ = 1 ÷ 4 = 0.25, so PO₂ = 0.25 × 400 kPa = 100 kPa.'],
    ['Dry air is 78.08% nitrogen. Find PN₂ at 101.325 kPa.','PN₂ = 0.7808 × 101.325 kPa = 79.11 kPa.']];
  const s13=slideFR('s13');
  ok('slide 13: the three questions on frame 0, the 90 s timer with "Answer in your notebook.", its three frames and bank on frame 1, then one answer per press',
    W13.every(([q])=>s13[0].text.includes(q))&&s13[1].timer===90&&s13[1].text.includes('Answer in your notebook.')&&['Ptotal = ____ + ____ = ____ kPa','XO₂ = 1 ÷ ____ = ____, so PO₂ = ____ × 400 kPa','PN₂ = ____ × 101.325 kPa = ____ kPa'].every(t=>has('s13',t))
    &&['4','0.25','0.7808','add','multiply'].every(b=>DT[12].includes(b))&&W13.every(([,a],i)=>s13[i+2]&&s13[i+2].text.includes(a)&&!s13[i+1].text.includes(a)),s13.map(x=>x.text.slice(0,300)));
  const S17=['1.Read the water\'s vapor pressure at its temperature.','2.PH₂ = Pbarometer − PH₂O','3.n = PV/RT, with V in liters and T in kelvins.','4.Use the mole ratio: 1 mol Mg for each 1 mol H₂.',
    'I do 52.3 mL at 22 °C, so PH₂ = 96.56 kPa.','We do The same reaction over water at 30 °C fills 54.6 mL.','You do At 18 °C the gas fills 51.3 mL. The table gives 2.065 kPa.','Find PH₂, n and the mass of magnesium.','R = 8.314 L·kPa/(mol·K); Mg: 24.305 g/mol','Show each step with its units.',
    'PH₂ = ____ kPa − ____ kPa = ____ kPa','n = (____)(____) ÷ [(8.314)(____)] = ____ mol','m = ____ mol × 24.305 g/mol = ____ g'];
  const s17=slideFR('s17'),yd=s17.findIndex(x=>x.timer===180),st0=s17.findIndex(x=>x.on.includes('s17-steps')),id0=s17.findIndex(x=>/I do 52\.3 mL/.test(x.text));
  const s17bank=['kPa','L','K','mol','g'];
  ok(`slide 17: the steps card first (frame ${st0}), then the I do (frame ${id0}), the we do and the you do as plan section 5, one phase at a time; the you do's frames and its units bank (${s17bank.join(', ')}) on its 180 s work frame (${yd}) with no picture; then the answers`,
    S17.every(t=>has('s17',t))&&st0===0&&id0>st0&&yd>0&&!s17[yd].hosts.some(h=>h.shown)&&s17[yd+1]&&s17[yd+1].text.includes('PH₂ = 97.14 kPa; n = 0.002059 mol H₂; 0.0500 g Mg')&&!s17[yd].text.includes('97.14')&&
    !s17.some(x=>/I do 52\.3/.test(x.text)&&/We do The same/.test(x.text))&&!s17.some(x=>/We do The same/.test(x.text)&&/You do At 18/.test(x.text)),{missing:S17.filter(t=>!has('s17',t)),st0,id0,yd});
  const s18=DT[17];
  ok('slide 18: the routine, Think 30 s, Talk 60 s, Write 90 s, Self-check, Compare, as 7.1, the self-check line the plan\'s "Did you use moles, kelvins and the hydrogen\'s own pressure?"',
    ['Each checkpoint uses five steps.','Think · 30 s','alone, no talking','Talk · 60 s','tell your partner, then listen','Write · 90 s','use the sentence frames','Self-check',"Did you use moles, kelvins and the hydrogen's own pressure?",'Compare','read the sample and fix one line'].every(t=>s18.includes(t)),s18);
  const CPX=[['s19',"A student says gases in one box get in each other's way. So their pressures cannot simply add. Explain the error with particles.",['Ideal gas particles do not ____ or ____ each other.','So each gas hits the walls as if it were ____.','The wall feels every hit, so the pushes ____.'],
      ['attract','repel','alone','add','cancel'],'Ideal gas particles do not attract or repel each other. So each gas hits the walls as if it were alone. The wall feels every hit, so the pushes add.'],
    ['s20','A hiker says the air on Guadalupe Peak has less oxygen in it. Explain what is right and what is wrong.',['The air is still ____% oxygen, so its mole fraction is the same.','The total pressure is lower: ____ kPa.','So PO₂ = 0.2095 × 73.14 kPa = ____ kPa, less than at sea level.'],
      ['20.95','73.14','15.32','21.23','78.08'],'The air is still 20.95% oxygen, so its mole fraction is the same. The total pressure is lower: 73.14 kPa. So PO₂ = 0.2095 × 73.14 kPa = 15.32 kPa, less than at sea level.'],
    ['s21',"A student uses the barometer's 99.2 kPa as the hydrogen's pressure. Explain the error, and give the right pressure at 22 °C.",['The gas in the tube is hydrogen plus ____.',"By Dalton's law, PH₂ = 99.2 kPa − ____ kPa = ____ kPa.",'Using 99.2 kPa gives ____% too much hydrogen.'],
      ['water vapor','2.645','96.6','2.7','air'],"The gas in the tube is hydrogen plus water vapor. By Dalton's law, PH₂ = 99.2 kPa − 2.645 kPa = 96.6 kPa. Using 99.2 kPa gives 2.7% too much hydrogen."]];
  CPX.forEach(([sid,pr,frs,bank,sample],i)=>{const R_=slideFR(sid),tm=R_.map(x=>x.timer).filter(Boolean);
    ok(`slide ${sn(sid)} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; timers ${tm.join(', ')} s (30, 60, 90); the prompt until the sample; the sample only on the last frame; the full criteria in the notes`,
      has(sid,pr)&&frs.every(t=>has(sid,t))&&bank.every(b=>DT[sidx(sid)].includes(b))&&has(sid,sample)&&eq(tm,[30,60,90])&&R_.findIndex(x=>x.text.includes(sample.slice(0,40)))===R_.length-1&&R_.slice(0,-1).every(x=>x.text.includes(pr.slice(0,30)))&&/criteria in full/i.test(notesOf(sidx(sid))),
      {missing:frs.concat([pr,sample]).filter(t=>!has(sid,t)),tm})});
  const ST22=['The gas in the tube is a mixture of ____.',"By Dalton's law, the barometer's 99.2 kPa is ____.",'The hydrogen\'s partial pressure is then ____, and n = PV/RT gives ____.','That matches the magnesium because ____.'];
  const SA22=["The gas in the tube is a mixture of hydrogen and water vapor. By Dalton's law, the barometer's 99.2 kPa is the sum of their partial pressures.",
    "The hydrogen's partial pressure is then 99.2 − 2.645 = 96.6 kPa, and n = PV/RT gives 0.002058 mol. That matches the magnesium because the mole ratio is 1 to 1: 0.002058 mol × 24.305 g/mol = 0.0500 g."];
  const B22=['partial pressure','vapor pressure','water vapor','mole fraction','levels matched','2.645 kPa','96.6 kPa','mole ratio'];
  const t22=s22.map(x=>x.timer).filter(Boolean),saF=SA22.map(t=>s22.findIndex(x=>x.text.includes(t)));
  ok(`slide 22: the four CER starters and the bank (${B22.length} items), a 180 s timer (${t22.join(', ')}), then the sample in two parts, each replacing the last, the driving question and the starters stepping back (frames ${saF.join(', ')})`,
    ST22.every(t=>has('s22',t))&&B22.every(b=>DT[21].includes(b))&&eq(t22,[180])&&saF.every((f,i)=>f>0&&(!i||f>saF[i-1])&&SA22.every((o,j)=>j===i||!s22[f].text.includes(o))&&!s22[f].text.includes(DQ)&&!ST22.some(t=>s22[f].text.includes(t))),{saF,missing:ST22.concat(SA22).filter(t=>!has('s22',t))});
  const RV=[['7.6.1','explain with particles why partial pressures add up.','slides 6 to 8, 11'],['7.6.2','find partial pressures and mole fractions, from the coast to the Gulf.','slides 9 to 11, 14'],['7.6.3','correct a gas collected over water, then find how much formed.','slides 15 to 17']];
  ok('slides 5 and 23: the three "I can" lines; slide 23\'s fingers 1 to 3 and review lines 7.6.1 slides 6 to 8, 11; 7.6.2 slides 9 to 11, 14; 7.6.3 slides 15 to 17',
    RV.every(([o,t])=>DT[4].includes(o)&&DT[4].includes(t)&&DT[22].includes(o)&&DT[22].includes(t))&&RV.every(([,,r])=>DT[22].includes('Review: '+r))&&['1 finger: not yet','2 fingers: almost','3 fingers: I can teach it'].every(t=>DT[22].includes(t)),{s5:DT[4].slice(0,400),s23:DT[22]});
  ok('slide 24: three mission cards, Gas in the tube (4 tasks), Mixtures (4 cases), Up a mountain and under the Gulf (3 cases), and the lines "Then the case file: Gas for the reef survey." and "Next unit: Unit 8, Solutions and Solubility."',
    ['Gas in the tube','4 tasks','Mixtures','4 cases','Up a mountain and under the Gulf','3 cases','Then the case file: Gas for the reef survey.','Next unit: Unit 8, Solutions and Solubility.'].every(t=>DT[23].includes(t)),DT[23]);
  /* slide 5: the cognates and meanings against the reading's GLOSS (the meaning cut, as plan section 5 prints it) */
  const WC=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(c=>({term:(c.querySelector('.t')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),es:(c.querySelector('.es')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),
    mean:(c.querySelector('.m')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),icon:!!c.querySelector('svg use,svg')})));
  const WP=[['partial pressure','presión parcial',"One gas's pressure alone, in the same volume, at the same temperature."],["Dalton's law of partial pressures",'ley de Dalton de las presiones parciales','The law for the total pressure of a mixture of gases.'],
    ['mole fraction','fracción molar',"One gas's moles divided by all the moles of gas in the mixture."],['vapor pressure','presión de vapor','The pressure of the vapor a liquid forms in a closed space.'],['mixture','mezcla','Two or more substances mixed together but not chemically combined.']];
  const GL=Object.assign({},RD.gloss);for(const m of READ.matchAll(/"([^"]+)":\{d:"((?:[^"\\]|\\.)*)",es:"([^"]*)"\}/g))if(!GL[m[1].toLowerCase()])GL[m[1].toLowerCase()]={d:m[2],es:m[3]};
  const glossOf=term=>GL[term.toLowerCase()]||GL[term.toLowerCase().replace(/'/g,'’')]||null;
  const WCV=WP.map(([t,es,m],i)=>{const c=WC[i]||{},g=glossOf(t),sh=g?share(m,g.d):0;return {t,card:c,es:c.es===es,mean:c.mean===m,term:c.term===t,icon:c.icon,gloss:!!g&&g.es===es,glossEs:g&&g.es,share:+sh.toFixed(2)}});
  ok(`slide 5: five word cards with icons, term, Spanish and meaning as plan section 5 prints them, each Spanish term the reading's GLOSS's (${WCV.map(w=>w.t+' '+w.glossEs).join(', ')}); meanings 14 words or fewer, cut from GLOSS's (content-word shares ${WCV.map(w=>w.share).join(', ')})`,
    WC.length===5&&WCV.every(w=>w.es&&w.mean&&w.term&&w.gloss&&w.icon&&w.share>=.4)&&WC.every(c=>sents(c.mean).every(s=>words(s)<=14)),WCV.filter(w=>!(w.es&&w.mean&&w.term&&w.gloss&&w.icon&&w.share>=.4)));
  const W5F=slideFR('s05').map(x=>WC.map((c,i)=>x.text.includes(c.mean)?i+1:0).filter(Boolean));
  ok(`slide 5's frames: the targets; cards 1 to 3 (the targets step back); cards 4 and 5; the legend (${W5F.map(a=>'['+a.join(',')+']').join(' ')})`,eq(W5F.slice(1,3),[[1,2,3],[4,5]])&&!W5F[0].length&&slideFR('s05')[0].text.includes('I can')&&!slideFR('s05')[1].text.includes('I can'),W5F);
  /* B5: the Unit 7 legend, 7.1's four entries word for word with 7.1's swatches, then moles and grams */
  const LG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('svg,i').forEach(x=>x.remove());return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()}));
  const sw=f=>{const t=fs.readFileSync(path.join(__dirname,f),'utf8'),m=/class="legend"[^>]*>([\s\S]*?)<\/div>/.exec(t);return m?[...m[1].matchAll(/<span>([\s\S]*?)<\/span>/g)].slice(0,4).map(x=>x[1]):[]};
  const sw71=sw('../7-1/slides.html'),sw76=sw('slides.html');
  const LGB=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span i')].map(i=>({c:i.className,t:i.textContent,col:getComputedStyle(i).color,bg:getComputedStyle(i).backgroundColor})));
  ok(`slide 5 the Unit 7 legend: six entries ("${LG.join('", "')}"), 7.1's four word for word with 7.1's swatches (the markup identical), then moles (--accent badge) and grams (--warm badge)`,
    eq(LG,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas)','moles (amount)','grams (mass)'])&&sw71.length===4&&eq(sw76,sw71)&&LGB.some(b=>b.c==='i-mol'&&b.t==='mol')&&LGB.some(b=>b.c==='i-g'&&b.t==='g'),{LG,LGB,same:eq(sw76,sw71)});

  /* step 02: the water vapor's inner ring and the tube bar's edges in the lesson token --vring: --ink in light, the dark --slide in dark;
     3:1 or more against the cyan and the hydrogen band in this theme; slide 5's vapor-pressure icon draws its two rings with it */
  const VR=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim(),hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const sym=document.getElementById('ic-vp'),rings=sym?[...sym.querySelectorAll('circle.k-vring')]:[];
    const use=document.querySelector('#s05-w4 use'),st=rings.map(c=>getComputedStyle(c).stroke);
    return {theme:document.documentElement.dataset.theme||'light',vring:hex(v('vring')),ink:hex(v('ink')),slide:hex(v('slide')),rings:rings.length,stroke:st.map(hex),icon:!!use}});
  const vrWant=VR.theme==='dark'?VR.slide:VR.ink;
  ok(`${VR.theme} theme: --vring ${VR.vring} (${VR.theme==='dark'?'the dark --slide':'--ink'}): ${F.contrast(VR.vring,'#4fc3dc').toFixed(2)}:1 on the water vapor's cyan, ${F.contrast(VR.vring,'#e8e8e8').toFixed(2)}:1 on the hydrogen band; slide 5's vapor-pressure icon draws its ${VR.rings} rings in it`,
    VR.vring===vrWant&&F.contrast(VR.vring,'#4fc3dc')>=3&&F.contrast(VR.vring,'#e8e8e8')>=3&&VR.rings===2&&VR.icon&&VR.stroke.every(c=>c===VR.vring),VR);

  /* 8. B6: the captions frame by frame: every shown picture's caption in the band, exactly; no caption on a frame with no picture */
  const CAPW={mix:'A model, slowed about '+SLOW.text+' times, in a box 12 nm long. Particles drawn 2.75 times their real size, and closer than in air. Colors are a code.',
    alone:'Three boxes: the same size and temperature. Particles drawn 3.5 times their real size. Colors are a code.',share:'A sketch: 3 helium atoms for every 1 argon atom, at 25 °C. Not to scale.',
    mass:'A sketch, not to scale. Each disc stands for about 0.1 mol.',air:'Dry air: NASA. Heights: U.S. Standard Atmosphere (1976). Depth: 101.325 kPa plus the seawater above. Argon and carbon dioxide are too thin to see.',
    vapor:'A sketch, not to scale. Only the water vapor is drawn, not the hydrogen. As many return as leave.',tube:'Simulation only.',throw:''};
  const capOf=h=>{const m=h.meta;return nb((m.caption||'')+(m.badge?(m.caption?' ':'')+m.badge:''))};
  const CAPF=[];
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);const got=nb(x.caps.map(c=>c.t).join(' '));const want=nb(shown.map(capOf).filter(Boolean).join(' ')),plan=nb(shown.map(h=>CAPW[h.sim]).filter(Boolean).join(' '));
    const ok_=shown.length?got===want&&want===plan:!x.caps.length;CAPF.push({at:x.sid+' f'+x.f,got,want,plan,ok:ok_,px:Math.min(...x.caps.map(c=>c.px).concat([99]))})}
  const capBad=CAPF.filter(c=>!c.ok);
  ok(`B6: every frame's caption lines are exactly its pictures' (the box's three sentences with the engine's slowdown and drawn factor, the three boxes', the share's, the balance's, the air's source lines, the vapor's, the tube's "Simulation only."; the hook none; ${CAPF.filter(c=>c.got).length} captioned frames; no caption on a frame with no picture)`,!capBad.length,capBad.slice(0,12));
  const capS=[...new Set(CAPF.map(c=>c.got).filter(Boolean))].map(t=>({t,w:Math.max(...sents(t).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions)`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));

  /* 9. B7 safety; B11 notes */
  const N0=notesOf(0),where=rx=>NT.map((n,i)=>rx.test(notesOf(i))?i+1:null).filter(Boolean);
  ok(`B7: the cover notes hold "pressurized cylinders appear only as simulations" and the acid and eye-protection rules; slide 3's notes the acid line again; hydrogen is flammable (on ${where(/flammable/i).join(', ')})`,
    /pressurized cylinders appear only as simulations/i.test(N0)&&/acid and eye-protection rules/i.test(N0)&&/acid and eye-protection rules/i.test(notesOf(2))&&/flammable/i.test(N0),{N0:N0.slice(0,400)});
  const MIS=[/get in each other's way/i,/each give one third|one third of the pressure/i,/less oxygen in it/i,/pure hydrogen/i,/depends on the barometer/i];
  const MW=MIS.map(rx=>({rx:rx.source,at:where(rx)}));
  ok(`B11: the five misconceptions in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.slice(0,6).join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  /* the bank's other items said aloud where plan section 5 places them; the cut checks' full stems in the notes; the Honors box on slide 16 only */
  const ALOUD=[['u76-r1',7],['u76-r4',9],['u76-r6',14],['u76-r7',14],['u76-r10',16],['u76-s4',13],['u76-s7',16],['u76-s8',16]];
  const AL=ALOUD.map(([id,s])=>({id,s,ok:notesOf(s-1).includes(id)}));
  const honors=where(/98\.415|95\.77|8\.0 cm/);
  ok(`B11: the bank's other items named in the notes where the plan places them (${AL.map(a=>a.id+' slide '+a.s).join(', ')}); the Honors box's numbers (8.0 cm, 98.415, 95.77 kPa) in slide 16's notes only (${honors.join(', ')})`,AL.every(a=>a.ok)&&eq(honors,[16]),AL.filter(a=>!a.ok));
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const T=await page.evaluate(()=>({ids:Deck.slides.map(S=>S.id),periods:Deck.slides.map(S=>+S.el.dataset.period),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),
    cls:Deck.slides.map(S=>[...S.el.classList].filter(c=>c!=='slide'&&c!=='current').join(' ')),mins:Deck.slides.map(S=>S.frames.map(f=>f.t||0)),checks:Deck.slides.filter(S=>S.el.querySelector('.card.check[id$="-check"]')).map(S=>S.id),
    slots:Deck.slides.map(S=>!!S.el.querySelector('.timer')),ell:Deck.slides.filter(S=>/\u2026/.test(S.el.textContent)).map(S=>S.id)}));
  const per=T.mins.map(m=>m.reduce((a,b)=>a+b,0)),P1=per.slice(0,12).reduce((a,b)=>a+b,0),P2=per.slice(12).reduce((a,b)=>a+b,0);
  const PLM=[0.5,2.5,3.5,2,2.5,4,4.25,4.75,4.25,5,3.75,3.5,2.5,5,4.5,4.5,7.5,1,3.25,3.25,3.25,5.5,1,0.5];
  const FM={s02:[0.25,0.5,0.5,0.5,0.75],s03:[0.25,0.5,0.5,0.25,0.5,0.25,0.25,1],s04:[0.5,0.75,0.75],s05:[0.5,0.75,0.75,0.5],s06:[0.25,0.5,1,1,0.5,0.25,0.25,0.25],s07:[0.25,0.25,0.5,1,0.25,1,0.5,0.5],
    s08:[1,0.25,0.5,0.5,0.25,0.5,0.25,1,0.5],s09:[0.25,0.5,1,0.25,0.5,0.25,1,0.5],s10:[0.25,0.5,0.5,1,0.75,0.5,1,0.5],s11:[0.5,0.25,0.5,1,0.5,0.25,0.25,0.5],s12:[0.25,0.25,0.25,0.25,0.25,0.25,0.5,1.5],
    s13:[0.25,1.5,0.25,0.25,0.25],s14:[0.25,0.5,1,0.5,0.25,1,0.5,0.5,0.5],s15:[0.5,0.25,0.5,1,0.25,0.5,1,0.5],s16:[0.25,0.5,0.5,1,0.5,0.25,1,0.5],s17:[1,0.25,0.5,0.5,0.25,0.25,0.5,0.5,0.25,0.25,3,0.25],
    s18:[0.5,0.1,0.1,0.1,0.1,0.1],s19:[0.2,0.5,1,1.5,0.025,0.025],s20:[0.2,0.5,1,1.5,0.025,0.025],s21:[0.2,0.5,1,1.5,0.025,0.025],s22:[0.5,0.25,0.25,0.5,3,0.5,0.5],s23:[0.25,0.25,0.25,0.25]};
  const fmBad=Object.entries(FM).filter(([sid,m])=>!(T.mins[sidx(sid)].length===m.length&&T.mins[sidx(sid)].every((v,i)=>Math.abs(v-m[i])<1e-9))).map(([sid])=>sid+' '+T.mins[sidx(sid)].join(','));
  const budOf=id=>{const b=BUD[id]!=null?BUD[id]:(BUD.slides||{})[id];return typeof b==='object'&&b?b.minutes||b.t||b.total:b};
  ok(`B11: the frame minutes as plan section 5 lists them, adding to budget.json and to the plan's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (40.5 and 41.75, each 47 or less)`,
    !fmBad.length&&per.every((m,i)=>Math.abs(m-PLM[i])<1e-9)&&Math.abs(P1-40.5)<1e-9&&Math.abs(P2-41.75)<1e-9&&T.ids.every((id,i)=>budOf(id)==null||Math.abs(budOf(id)-per[i])<1e-9),{fmBad,per,BUD});

  /* 10. reduced motion: Back restores exactly (every frame of an animation slide: Next then Back gives the same meta) */
  const BK=[];
  for(const x of FR){if(!x.hosts.some(h=>h.shown))continue;const nf=slideFR(x.sid).length;if(x.f>=nf-1)continue;
    const r=await page.evaluate(([s,f])=>{const pick=()=>[...Deck.slides[s].el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id].meta(),c=m.cur||{};return h.id+':'+Deck.sims[h.id].get()+':'+JSON.stringify(Object.assign({},c,{P:undefined,B:undefined,marks:undefined,marksVisible:undefined,markGap:undefined,markWall:undefined,markPanel:undefined,gap:undefined,T:undefined,rmsPx:undefined,labelBoxes:undefined}))});
      Deck.go(s,f);const a=pick();Deck.go(s,f+1);Deck.go(s,f);const b=pick();return {same:JSON.stringify(a)===JSON.stringify(b)}},[x.s,x.f]);
    BK.push({at:x.sid+' f'+x.f,same:r.same})}
  ok(`reduced motion: Next then Back restores every animation's stage and drawn state exactly (${BK.length} frames)`,BK.every(b=>b.same),BK.filter(b=>!b.same));
  /* reduced motion: the moving stages at their end states (the throws, the fizz, the level moves, the glide into the balloon, the vapor) */
  const END=[['s02-sim','two',c=>true],['s03-sim','fizz',c=>c.moving!==true],['s16-sim','matched',c=>c.levels==='matched'&&c.moving!==true],['s10-sim','x',c=>c.inBalloon===true&&c.discs===11],['s15-sim','v30',c=>c.discs===vaN(30)]];
  const ENDV=END.map(([id,st,fn])=>{const p=placed.find(p=>p.v.id===id&&p.v.stage===st);return {id,st,ok:!!p&&fn(p.v.meta.cur||{})}});
  ok(`reduced motion: the moving stages show their end states (${ENDV.map(e=>e.id+' '+e.st).join(', ')})`,ENDV.every(e=>e.ok),ENDV.filter(e=>!e.ok));

  /* 11. sub- and superscripts clear of the neighbouring lines (6.3's rule, B12's 1.15): every visible block that wraps and holds a sub or
     sup has a line-height of 1.15 × its font size or more, on every frame */
  const LHB=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,body=S.querySelector('.body')||S,k=S.getBoundingClientRect().width/1600;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==S;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let tn;while((tn=tw.nextNode())){const p=tn.parentElement;if(/[₀-₉⁰-⁹]/.test(tn.textContent)&&!p.closest('svg,.notes,script')&&vis(p))marks.push(p)}
      const blocks=[...new Set(marks.map(m=>{let q=/^SU[BP]$/.test(m.tagName)?m.parentElement:m;while(q&&q!==body&&getComputedStyle(q).display==='inline')q=q.parentElement;return q}))].filter(Boolean);
      return blocks.map(b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight),lines=Math.round(b.getBoundingClientRect().height/k/((lh||fs*1.2)));
        return {block:(b.id?'#'+b.id:'')+'<'+b.tagName.toLowerCase()+'.'+String(b.className).trim().split(/\s+/).join('.')+'>',fs,lh,ratio:lh==null?null:lh/fs,lines}}).filter(o=>o.lines>=2)},[x.s,x.f]);
    r.forEach(o=>LHB.push(Object.assign({at:x.sid+' f'+x.f},o)))}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.15-1e-9));
  ok(`every visible block that wraps and holds a sub or sup (a sub or sup element, or a subscript character such as ₂) has a line-height of 1.15 × its font size or more (${LHB.length} block-frames; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio||0)).toFixed(2):'-'})`,!lhBad.length,lhBad.slice(0,20));

  /* 12. ids, titles, templates, references, periods, checks, timers, ellipsis */
  const PT_=[['t-cover',"Dalton's law of partial pressures",'Reading §7.6'],['t-hook','Two throwers, one door','Reading §7.6.1'],['t-launch','Hydrogen over water in San Antonio','Reading §7.6 opener'],
    ['t-routine','Predict now','Reading §7.6 Before you read'],['t-words','Targets and words','Reading §7.6 Vocabulary'],['t-concept wide','Two gases in one box','Reading §7.6.1'],['t-concept wide',"Dalton's law",'Reading §7.6.1'],
    ['t-concept wide',"Each gas's own pressure",'Reading §7.6.1'],['t-concept wide','Mole fraction','Reading §7.6.2'],['t-concept wide','Equal masses of two gases','Reading §7.6.2'],['t-concept','The partial pressures of air','Reading §7.6.1, §7.6.2'],
    ['t-summary tfill','One picture: each gas pushes as if alone','Reading Review'],['t-turn two','Warm-up','Reading §7.6.1, §7.6.2'],['t-concept wide','Up a mountain and under the Gulf','Reading §7.6.2'],['t-concept wide','Water vapor in the tube','Reading §7.6.3'],
    ['t-concept wide','Correcting for water vapor','Reading §7.6.3'],['t-example','Gas in the tube: I do, we do, you do','Reading §7.6.3'],['t-routine','Checkpoint routine','Objectives 7.6.1 to 7.6.3'],['t-routine','Checkpoint 1','Objective 7.6.1'],
    ['t-routine','Checkpoint 2','Objective 7.6.2'],['t-routine','Checkpoint 3','Objective 7.6.3'],['t-routine t-exit','Predictions and exit ticket','Objectives 7.6.1 to 7.6.3'],['t-routine','Rate your learning','All objectives'],['t-summary tnext','Next','Missions 7.6']];
  const tplBad=PT_.map(([c,t,r],i)=>({i:i+1,c,t,r,got:{c:T.cls[i],t:T.titles[i],r:T.refs[i]}})).filter(x=>!x.c.split(' ').every(k=>x.got.c.split(' ').includes(k))||x.got.t!==x.t||x.got.r!==x.r);
  const wideless=T.cls[10].split(' ').includes('wide');
  ok(`slides s01 to s24: templates, titles and references as plan section 5 (slide 11 t-concept, not wide; data-period 1 on slides 1 to 12, 2 on 13 to 24)`,!tplBad.length&&!wideless&&eq(T.ids,Array.from({length:24},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((_,i)=>i<12?1:2)),tplBad);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===6);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides; checks on ${T.checks.join(', ')})`,T.checks.length===reg.checks&&reg.checks===9&&eq(reg.periods,[[1,12],[13,24]]),{checks:T.checks});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s10:[45],s12:[90],s13:[90],s17:[180],s19:[30,60,90],s20:[30,60,90],s21:[30,60,90],s22:[180]};
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any slide',!T.ell.length,T.ell);
  ok('no console errors (reduced motion)',!errors.length,errors);
  await browser.close();

  /* 13. motion on (brief B2: a live stage hidden by a card or a check and shown again on a later frame of the same slide resumes where it
     was, with no jump): slide 6 pressed through at the walk's pace (1.1 s a press) from mix to mix/bar, past the rule card, the check
     and its answer; the discs' places at the last paint before the picture is hidden and at the first paint after it returns, against
     the largest step of a frame in steady motion (2 times or less, 7.1's rule) */
  const M=await L.open({theme});const mp=M.page;
  await mp.evaluate(()=>{window.__T76REC=1;Deck.go(5,0)});await new Promise(r=>setTimeout(r,600));
  const take=()=>mp.evaluate(()=>{const h=document.getElementById('s06-sim'),Lg=(h.__t76log||[]).filter(e=>Array.isArray(e.P)&&e.live);h.__t76log=[];return Lg.map(e=>({s:e.s,c:e.c,P:e.P.map(p=>[p[0],p[1]])}))});
  await take();await mp.keyboard.press('PageDown');await new Promise(r=>setTimeout(r,1600));const run1=await take();
  for(let i=0;i<4;i++){await mp.keyboard.press('PageDown');await new Promise(r=>setTimeout(r,1100))}
  const f5=await mp.evaluate(()=>Deck.state?Deck.state():null);await new Promise(r=>setTimeout(r,500));const run2=await take();
  const dmax=(a,b)=>Math.max(...b.P.map((q,n)=>a.P[n]?Math.hypot(q[0]-a.P[n][0],q[1]-a.P[n][1]):0));
  const steps=run1.slice(1).map((e,j)=>dmax(run1[j],e)),steady=steps.length?Math.max(...steps.slice(-30)):0;
  const all=run1.concat(run2),ci=all.findIndex((e,j)=>j&&e.s==='mix/bar'&&all[j-1].s==='mix'),last=all[ci-1],first=all[ci],jump=last&&first?dmax(last,first):Infinity;
  ok(`motion on: slide 6's live box resumes where it was after the rule card, the check and its answer (mix → mix/bar): ${jump.toFixed(2)} px between the last paint before the cover and the first after (the steady largest step ${steady.toFixed(2)} px; 2 times or less); ${run1.length} and ${run2.length} paints`,
    run1.length>30&&run2.length>10&&first&&first.s==='mix/bar'&&jump<=2*steady+1e-9,{jump,steady,f5,stages:[...new Set(run2.map(e=>e.s))]});
  ok('no console errors (motion on)',!M.errors.length,M.errors);
  await M.browser.close();

  L.save('chem76-deck.json',{res,reading:{tube:RD.tube,vapor:RD.vapor,atm:RD.atm,we:RD.we},arith:AR,mixtures:MXV,numbers:NV,canvasSentences:CSV,captions:CAPF,covers,stages:SQ,lineHeights:LHB,back:BK,feedback:FBV,stems:STV,cuts:CUTS,
    texts:{titles:T.titles,refs:T.refs}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem76 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);process.exitCode=n?1:0;
})();
