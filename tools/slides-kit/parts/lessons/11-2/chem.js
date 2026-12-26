// Chemistry audit of Lesson 11.2 as placed in the deck (brief 01 B10; plan section 10 item 2), in 11.1's pattern (parts/lessons/11-1/chem.js,
// copied in part and adapted). facts.js recomputes every fact from the page's own data (unit11/lesson-11-2.html: U2.NUCDATA.CHART and its
// date, U2.E3's element table, SERIES, PASS, SHIELDS, RAYS, window.LIVE: items, ag, gloss, we). Here: on every frame that shows an
// animation, labels 36 px, shapes 60 px (the chart's cells a texture), nothing cut at an edge, the 12 px panel margin, a zoom sub-unit
// cutting no label (7.1's crop rule), the layout inside its room; every meta() fact of facts.js STAGES at every placed instance, all 32
// stages placed, in the plan's order. The numbers: every nuclide symbol's A, Z and element, every equation's two sums (the wrong options
// that must not balance), every printed working recomputed, the worked examples against the page's `we`, you-do row 3 against the page's
// SERIES. The forbidden list, the answer leaks and the prediction outcomes of plan section 10 item 2; the nine checks against the page's
// bank, alone on their frames, the letters B, C, A, C, B, A, C, B, C and Predict now's B, A, B; the words slide against the glossary; the
// legend; the captions frame by frame; the timers; the notes; ids, titles, templates, references, periods, hosts and minutes against the
// plan; reduced motion (every stage at its end state on its frame, Back restoring exactly); the colors in the theme of the run. Run by
// suite.py (DECK and OUT from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,LIVE,contrast}=F;
const sidx=sid=>+sid.slice(1)-1,nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim(),pad=n=>'s'+String(n).padStart(2,'0');
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(−])/).filter(Boolean);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text of
     the slide's body, the visible text outside the check card, the caption lines, the cue (11.1's capture, copied) */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=n.textContent+' '}return t.replace(/[\s\u00a0]+/g,' ').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(shown){if(m.resize)m.resize();if(m.redraw)m.redraw()}if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel112(h.id),
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px sans-serif';const y=(l.y0+l.y1)/2;mc.textBaseline='middle';const q2=mc.measureText(l.text);
                return {x0:l.x0,x1:l.x1,y0:y-q2.actualBoundingBoxAscent,y1:y+q2.actualBoundingBoxDescent}};
              const cutB=(l,c)=>!(l.x0>=c.x0-.5&&l.x1<=c.x1+.5&&l.y0>=c.y0-.5&&l.y1<=c.y1+.5)&&!(l.x1<=c.x0+.5||l.x0>=c.x1-.5||l.y1<=c.y0+.5||l.y0>=c.y1-.5);
              U.forEach(u=>{const P=u._P||0,c={x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P};
                LB.forEach(l=>{if(!cutB(l,c)||(u.cut||[]).includes(l.text))return;const gl=glyph(l);(cutB(gl,c)?bad:em).push((u.label||'?')+' cuts "'+l.text+'"')})});
              return {n:U.length,labels:LB.length,bad,em}})()}});
        const caps=[...S.el.querySelectorAll('.simcap')].filter(vis).map(e=>({id:e.id,cap:e.dataset.cap,t:e.textContent.replace(/[\s\u00a0]+/g,' ').trim(),px:parseFloat(getComputedStyle(e).fontSize)}));
        const rows=[...S.el.querySelectorAll('.caprow')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),caps,rows,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines; nuclide symbols as A/Z+symbol) and the notes */
  const DT=await page.evaluate(()=>{const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('.isn').forEach(s=>{const m=/^(\S+), mass number (\S+), atomic number (\S+)$/.exec(s.getAttribute('aria-label'));s.replaceWith(' '+m[2]+'/'+m[3]+m[1]+' ')});
      c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;])/g,'$1').replace(/ \?(?! ?[=+])/g,'?').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&v.sim==='series'))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));if(v.crop.bad.length)bad.push(...v.crop.bad);
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape==null?'cells only, a texture':c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels, inside its room (${c.room} ${c.R?c.R.join(' × '):''})`,!bad.length,bad)}}
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch, a prediction or a check`,frames>=40&&!coverEmpty.length,coverEmpty);
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`7.1's crop rule: no sub-unit crop cuts a label's glyphs on any frame; crop edges through an em box only: ${EMO.length?EMO.join('; '):'none'}`,true,EMO);

  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'?'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===32);
  const SEQ={'s02-sim':['ceiling','open'],'s03-sim':['off','on'],'s06-sim':['on','alpha','beta','gamma','all'],'s07-sim':['alpha','beta','gamma'],'s08-sim':['none','paper','aluminum','lead'],
    's09-sim':['skin','house','lung'],'s10-sim':['alpha/before','alpha/after'],'s11-sim':['alpha'],'s12-sim':['lead'],'s14-sim':['beta/before','beta/after'],'s16-sim':['gamma/before','gamma/after'],
    's17-sim':['start','step1','step2','path','radon','alphaonly'],'s18-sim':['ends']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's (${HOSTS.join(', ')}); slides 1, 4, 5, 13, 15 and 19 to 25 have no picture`,eq(HOSTS,['s02-sim:detector','s03-sim:field','s06-sim:field','s07-sim:kinds','s08-sim:shields','s09-sim:body',
    's10-sim:decay','s11-sim:detector','s12-sim:shields','s14-sim:decay','s16-sim:decay','s17-sim:series','s18-sim:series']),HOSTS);

  /* 3. the numbers: every nuclide symbol and equation; every printed working; the worked examples against the page's we */
  const ISN=await page.evaluate(()=>[...document.querySelectorAll('.slide .isn')].map(s=>({sid:s.closest('.slide').id,l:s.getAttribute('aria-label'),A:s.querySelector('.isn-az>span:first-child').textContent,
    Z:s.querySelector('.isn-az>span:last-child').textContent,sym:s.querySelector('.isn-s').textContent})));
  const num=t=>+String(t).replace('−','-').replace(/m$/,'');
  const badIsn=ISN.filter(q=>{const Z=num(q.Z);if(q.sym==='e')return !(Z===-1&&num(q.A)===0);const e=F.ELEM(Z);return !e||e.s!==q.sym||!(num(q.A)>Z)||q.l!==`${q.sym}, mass number ${q.A}, atomic number ${q.Z.replace("−","-")}`});
  ok(`every nuclide symbol (${ISN.length}) names the element of its atomic number in the page's table, its mass number above it, its spoken label the same (${[...new Set(ISN.map(q=>q.A+'/'+q.Z+q.sym))].join(', ')})`,ISN.length>=40&&!badIsn.length,badIsn);
  const EQ=await page.evaluate(()=>[...document.querySelectorAll('.slide .eqn')].map(e=>{const S=e.closest('.slide'),opt=e.closest('.opt');
    const side=n=>{const T=[];n.childNodes.forEach(c=>{if(c.nodeType===1&&c.classList.contains('isn')){const m=/^(\S+), mass number (\S+), atomic number (\S+)$/.exec(c.getAttribute('aria-label'));T.push({s:m[1],A:m[2],Z:m[3]})}
      else{const t=c.textContent;if(/γ/.test(t))T.push({s:'γ',A:'0',Z:'0'});if(/\?/.test(t))T.push({s:'?'})}});return T};
    const [l,r]=[...e.children];return {sid:S.id,opt:opt?opt.id:null,L:side(l),R:side(r)}}));
  const sum=(T,k)=>T.reduce((a,q)=>a+num(q[k]),0),fmt=T=>T.map(q=>q.s==='?'?'?':q.A+'/'+q.Z+q.s).join(' + ');
  const EQR=EQ.map(e=>{const unk=[...e.L,...e.R].some(q=>q.s==='?'),bal=!unk&&sum(e.L,'A')===sum(e.R,'A')&&sum(e.L,'Z')===sum(e.R,'Z');
    const alpha=e.R.some(q=>q.s==='He'&&num(q.A)===4),beta=e.R.some(q=>q.s==='e');return Object.assign(e,{unk,bal,alpha,beta,txt:fmt(e.L)+' → '+fmt(e.R)})});
  const NOBAL=['s15-a'],eqBad=EQR.filter(e=>!e.unk&&(NOBAL.includes(e.opt)?e.bal:!e.bal));
  const r7b=EQR.find(e=>e.opt==='s15-b');
  ok(`every equation on a slide balances, both sums computed (${EQR.length}: ${EQR.map(e=>e.sid+(e.opt?'/'+e.opt.slice(4):'')+' '+e.txt+(e.unk?' (asks for ?)':e.bal?'':' (does not balance)')).join('; ')}); u112-r7's option A does not; its option B balances and is an alpha decay`,
    EQR.length>=10&&!eqBad.length&&r7b&&r7b.bal&&r7b.alpha&&!r7b.beta,eqBad);
  const AR=[];const ar=(sid,ex,p)=>AR.push({sid,ex,p});
  DT.forEach((t,i)=>{const sid=pad(i+1),T=(t+' '+notesOf(i)).replace(/\u00a0/g,' ');
    for(const m of T.matchAll(/\((\d+) − (\d+)\) ÷ 4 = (?:(\d+) ÷ 4 = )?(\d+)/g)){const d=+m[1]-+m[2];ar(sid,m[0],(m[3]==null||+m[3]===d)&&d/4===+m[4])}
    for(const m of T.matchAll(/(\d+) − (\d+) × 2 = (\d+)/g))ar(sid,m[0],+m[1]-2*+m[2]===+m[3]);
    for(const m of T.matchAll(/(?<![\d(])(\d+) − (\d+) = (\d+)/g))ar(sid,m[0],+m[1]-+m[2]===+m[3]);
    for(const m of T.matchAll(/(?<![\d=] ?)(\d+) \+ (\d+) = (\d+)/g))ar(sid,m[0],+m[1]+ +m[2]===+m[3]);
    for(const m of T.matchAll(/(\d+) = (\d+) \+ (\d+)(?: \+ (\d+))?(?![\d.]\d)/g))ar(sid,m[0],+m[1]===+m[2]+ +m[3]+(m[4]?+m[4]:0));
    for(const m of T.matchAll(/(\d+) = (\d+) \+ \(−1\)/g))ar(sid,m[0],+m[1]===+m[2]-1);
    for(const m of T.matchAll(/(\d+) = \? \+ \(−1\), so \? = (\d+)/g))ar(sid,m[0],+m[2]===+m[1]+1)});
  const arBad=AR.filter(a=>!a.p);
  ok(`every printed working recomputed (${AR.length} in the slides, the feedback and the notes): ${[...new Set(AR.map(a=>a.ex))].join('; ')}`,AR.length>=40&&!arBad.length,arBad);
  const W=LIVE.we,has=(sid,t)=>DT[sidx(sid)].replace(/\u00a0/g,' ').includes(t);
  const WE=[['we1','s10',['Top (mass numbers): 238 = 234 + 4','Bottom (atomic numbers): 92 = 90 + 2'],w=>JSON.stringify(w.steps).includes('234 + 4 = 238')&&JSON.stringify(w.steps).includes('90 + 2 = 92')],
    ['we2','s10',['226 − 4 = 222: radon-222','88 = 86 + 2'],w=>+w.ans===222],['we3','s10',['84 − 2 = 82: lead'],w=>+w.ans===82],
    ['we4','s11',['222 − 4 = 218','86 − 2 = 84: polonium'],w=>JSON.stringify(w.steps).includes('222 − 4 = 218')&&JSON.stringify(w.steps).includes('86 − 2 = 84')],
    ['we5','s11',['241 − 4 = 237'],w=>+w.ans===237],['we6','s11',['Neptunium, Np: 95 − 2 = 93'],w=>w.opts.some(o=>o[0]==='ok'&&/neptunium, Z = 93/.test(o[1]))],
    ['we7','s15',['Top: 14 − 0 = 14','so ? = 7: nitrogen'],w=>JSON.stringify(w.steps).includes('14 − 0 = 14')&&/\? = 7/.test(JSON.stringify(w.steps))],
    ['we8','s15',['38 + 1 = 39: yttrium-90'],w=>+w.ans===39],['we9','s15',['27 + 1 = 28: nickel-60'],w=>+w.ans===28],
    ['we10','s18',['(238 − 206) ÷ 4 = 8','92 − 8 × 2 = 76','82 − 76 = 6'],w=>/= 8 alpha/.test(JSON.stringify(w.steps))&&/76/.test(JSON.stringify(w.steps))&&/6 beta/.test(JSON.stringify(w.steps))],
    ['we11','s18',['(232 − 208) ÷ 4 = 24 ÷ 4 = 6','90 − 12 = 78, and 4 beta'],w=>+w.ans===6],['we12','s18',['(235 − 207) ÷ 4 = 7 alpha','92 − 14 = 78','So 4 beta decays'],w=>+w.ans===4]];
  const WR=WE.map(([id,sid,ts,fn])=>({id,sid,deck:ts.every(t=>has(sid,t)),page:!!W[id]&&fn(W[id])}));
  ok(`the worked examples print the page's numbers (${WR.map(r=>r.id+' slide '+(sidx(r.sid)+1)).join(', ')})`,WR.every(r=>r.deck&&r.page),WR.filter(r=>!r.deck||!r.page));
  const rest=F.SER_STEPS.slice(F.RADON),ra=rest.filter(s=>s.mode==='a').length,rb=rest.filter(s=>s.mode==='b').length,rc=F.count(222,86,206,82);
  ok(`you-do row 3 (radon-222 to lead-206: ${ra} alpha, ${rb} beta read off the page's SERIES from radon-222 on; the counting rule ${rc.alpha} and ${rc.beta}) as printed`,ra===4&&rb===4&&rc.alpha===4&&rc.beta===4&&has('s18','(222 − 206) ÷ 4 = 4 alpha. 86 − 8 = 78. So 4 beta.'));
  ok(`the series' counts in the deck's text agree with the page's SERIES (${F.SER_COUNT.alpha} alpha, ${F.SER_COUNT.beta} beta, ${F.SER_COUNT.steps} steps)`,F.SER_COUNT.alpha===8&&F.SER_COUNT.beta===6&&F.SER_COUNT.steps===14&&has('s17','8 alpha and 6 beta decays')&&has('s22','14 steps')&&has('s18','14 steps in all'));

  /* 4. forbidden (plan section 10 item 2), in student text (every slide's text with its feedback, and the canvas) and where noted the notes */
  const ST=DT.map((t,i)=>t+' '+canvasOfSlide(pad(i+1)).join(' '));
  const ell=ST.map((t,i)=>/…|\.\.\./.test(t+' '+notesOf(i))?i+1:0).filter(Boolean);
  ok(`no ellipsis anywhere, notes included (slides with one: ${ell.join(', ')||'none'})`,!ell.length);
  const hl=ST.map((t,i)=>/half-life/i.test(t)?i+1:0).filter(Boolean);
  ok(`"half-life" in student text only on slide 17 (uranium-238's 4.47 billion years): ${hl.join(', ')||'none'}`,eq(hl,[17]));
  const pos=ST.map((t,i)=>/positron|electron capture/i.test(t)?i+1:0).filter(Boolean),plus=ISN.filter(q=>q.sym==='e'&&num(q.Z)!==-1);
  ok(`"positron" and "electron capture" in student text only in slide 5's cognate strip (${pos.join(', ')||'none'}); no positron or electron-capture equation`,eq(pos,[5])&&!plus.length);
  const FB=['fission','fusion','binding energy','E = mc²','mass defect'],fb=ST.map((t,i)=>FB.filter(w=>t.toLowerCase().includes(w.toLowerCase())).map(w=>i+1+': '+w)).flat();
  ok(`no ${FB.join(', ')} in student text`,!fb.length,fb);
  const HN=NT.map((n,i)=>[n.aside,...n.frames].filter(t=>/positron|electron capture|u112-r9/i.test(t)&&!/Honors/.test(t)).map(t=>i+1)).flat();
  ok('every note that names positron emission, electron capture or u112-r9 is marked Honors',!HN.length,HN);
  const lw=[];FR.forEach(x=>cvs(x).forEach(t=>{if(words(t)>14)lw.push(t)}));
  ok('every canvas text 14 words or fewer',!lw.length,lw);

  /* 5. answer leaks and prediction outcomes: [the frame (slide, frame), what no earlier frame may show: hosts' stages, words (outside the
     target check's own card)] */
  const LEAK=[['s06',2,{stages:{'s06-sim':['alpha','beta','gamma','all'],'s03-sim':['alpha','beta','gamma','all']}}],
    ['s14',2,{words:['made in the nucleus','neutron becomes a proton','neutron in the nucleus becomes']}],['s08',4,{words:['aluminum','thin metal']}],
    ['s09',3,{stages:{'s09-sim':['house','lung']},words:['\\bgas\\b','breathed in']}],['s10',8,{words:['226 88 Ra']}],['s11',1,{words:['two places back']}],
    ['s14',2,{stages:{'s14-sim':['beta/after']},words:['54 protons']}],['s16',2,{stages:{'s16-sim':['gamma/after']},words:['adds 0']}],['s17',4,{stages:{'s17-sim':['step2']}}],
    ['s02',1,{stages:{'s02-sim':['open']}}],['s03',1,{stages:{'s03-sim':['on']}}],['s07',2,{stages:{'s07-sim':['gamma']}}],['s17',7,{stages:{'s17-sim':['path']},words:['\\b8 alpha']}],
    ['s08',1,{stages:{'s08-sim':['paper']}}],['s08',7,{stages:{'s08-sim':['lead']},words:['inches of lead reduce']}],['s10',1,{stages:{'s10-sim':['alpha/after']}}],
    ['s17',1,{stages:{'s17-sim':['step1']}}],['s17',10,{stages:{'s17-sim':['alphaonly']}}]];
  const order=x=>x.s*100+x.f;
  const LK=LEAK.map(([sid,f,w])=>{const tgt=order({s:sidx(sid),f}),hits=[];
    FR.filter(x=>order(x)<tgt).forEach(x=>{x.hosts.filter(h=>h.shown).forEach(h=>{if(((w.stages||{})[h.id]||[]).includes(h.stage))hits.push(x.sid+'f'+x.f+' '+h.id+':'+h.stage)});
      const txt=(x.sid===sid?x.outside:x.text)+' '+cvs(x).join(' ');(w.words||[]).forEach(p=>{if(new RegExp(p,'i').test(txt))hits.push(x.sid+'f'+x.f+' "'+p+'"')})});
    return {at:sid+' f'+f,hits}});
  ok(`no answer before its answer frame and no outcome before its prediction (${LK.length} cases of plan section 10 item 2)`,LK.every(l=>!l.hits.length),LK.filter(l=>l.hits.length));
  const RA=await page.evaluate(()=>{Deck.go(9,7);const e=document.querySelectorAll('#s10 .isn');return [...e].filter(s=>s.getClientRects().length&&!s.closest('#s10-check')).map(s=>s.getAttribute('aria-label'))});
  ok(`slide 10's check frame shows radium-226 only in its own card (${RA.join('; ')||'no other symbol'})`,!RA.some(l=>/^Ra, mass number 226/.test(l)),RA);

  /* 6. the checks: against the page's bank; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
      c.querySelectorAll('.isn').forEach(s=>s.replaceWith(' '+s.querySelector('.isn-az>span:first-child').textContent+'/'+s.querySelector('.isn-az>span:last-child').textContent+s.querySelector('.isn-s').textContent+' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"], .card.check[id^="s23-p"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1'||o.classList.contains('right')).map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,reason:X(c.querySelector('.reason')),
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  const BANKID={s06:'u112-r1',s08:'u112-r2',s09:'u112-r3',s10:'u112-r4',s11:'u112-r5',s14:'u112-r6',s15:'u112-r7',s16:'u112-r8',s17:'u112-r10'};
  const RIGHT={s06:'B',s08:'C',s09:'A',s10:'C',s11:'B',s14:'A',s15:'C',s16:'B',s17:'C'},LAY={s10:'row'};
  const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',SUBD='₀₁₂₃₄₅₆₇₈₉',flat=t=>String(t).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([₋₀₁₂₃₄₅₆₇₈₉]+)/g,(m,a,b)=>a.split('').map(c=>SUPD.indexOf(c)).join('')+'/'+b.replace('₋','−').split('').map(c=>c==='−'?'−':SUBD.indexOf(c)).join(''));
  const isnT=t=>String(t).replace(/<span class="isn"[^>]*aria-label="([^,"]+), mass number ([^,"]+), atomic number ([^"]+)">.*?<span class="isn-s">[^<]*<\/span><\/span>/g,(m,y,a,z)=>' '+a+'/'+z.replace('-','−')+y+' ').replace(/<[^>]+>/g,' ');
  const cw=t=>flat(isnT(t)).toLowerCase().replace(/[^a-z0-9'/ ]/g,' ').split(/\s+/).filter(w=>w.length>3||/\d/.test(w));
  const share=(a,b)=>{const A=cw(a),B=cw(b);return A.length?A.filter(w=>B.includes(w)).length/A.length:1};
  /* which of the bank's options each of the deck's A, B, C is (the bank lists the correct option first; the fourth is the one cut) */
  const MAP={s06:[1,0,2],s08:[1,2,0],s09:[0,1,3],s10:[1,2,0],s11:[1,0,2],s14:[0,1,3],s15:[1,3,0],s16:[1,0,2],s17:[1,2,0]};
  const CB=Object.entries(BANKID).map(([sid,id])=>{const c=CQ.find(x=>x.id===sid+'-check'),it=LIVE.items[id];if(!c||!it)return {sid,id,missing:true};
    const map=c.opts.map((o,k)=>{const i=MAP[sid][k];return {i,s:+share(o,it.opts[i][0]).toFixed(2)}});
    const ri='ABC'.indexOf(RIGHT[sid]),distinct=new Set(map.map(m=>m.i)).size===3,rightOK=it.opts[map[ri].i][1]===1&&map.every((m,k)=>k===ri||it.opts[m.i][1]===0);
    const fbS=c.fb.map((f,k)=>+share(f.replace(/^Right\.\s*/,''),it.opts[map[k].i][2]+' '+(k===ri?it.opts[map[k].i][0]:'')).toFixed(2));
    const stem=+share(c.q,it.q).toFixed(2);
    return {sid,id,stem,map,rightOK,distinct,fbS,lay:c.lay,letters:c.letters,right:c.right,fbPx:c.fbPx,
      ok:stem>=.5&&distinct&&rightOK&&map.every(m=>m.s>=.4)&&fbS.every(s=>s>=.5)&&c.fb[ri].startsWith('Right.')&&c.fb.filter(f=>/^Right/.test(f)).length===1&&c.lay===(LAY[sid]||'col')&&eq(c.letters,['A','B','C'])&&c.fbPx>=34&&eq(c.right,[RIGHT[sid]])}});
  ok(`the nine checks against the page's bank: each stem shares its words with the bank's (${CB.map(c=>c.sid+' '+c.id+' '+c.stem).join(', ')}); each option is a bank option (three distinct), the right one the bank's correct one; each feedback line is the bank's for its option, cut (share ${CB.map(c=>c.fbS&&c.fbS.join('/')).join(', ')}); one "Right." line; 34 px or more; slide 10 in one row, the others stacked`,
    CB.length===9&&CB.every(c=>c.ok),CB.filter(c=>!c.ok));
  ok('every feedback line\'s sentences are 14 words or fewer',CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14))));
  const LET=Object.keys(RIGHT).map(s=>(CQ.find(x=>x.id===s+'-check')||{right:[]}).right.join('')).join('');
  ok(`the right letters as built (B3): ${LET} (slides 6, 8, 9, 10, 11: B, C, A, C, B; slides 14, 15, 16, 17: A, C, B, C); A 2, B 3, C 4; no letter twice in a row`,LET==='BCACBACBC'&&!/(.)\1/.test(LET));
  const WC=Object.keys(BANKID).map(sid=>{const c=CQ.find(x=>x.id===sid+'-check');const o=c.opts.reduce((a,t)=>a+words(t),0);return {sid,check:words(c.q)+o,answer:o+words(c.ans)}});
  ok(`each check frame and answer frame 35 words or fewer (${WC.map(w=>w.sid+' '+w.check+'/'+w.answer).join(', ')})`,WC.every(w=>w.check<=35&&w.answer<=35),WC);
  const ALONE=Object.keys(BANKID).map(sid=>{const X=slideFR(sid),cf=X.find(x=>x.checkShown&&!x.ans),af=X.find(x=>x.ans);
    return {sid,cf:cf&&cf.f,af:af&&af.f,ok:!!cf&&!!af&&af.f===cf.f+1&&cf.hosts.every(h=>!h.shown)&&af.hosts.every(h=>!h.shown)&&!cf.marked.length&&af.marked.some(m=>/right/.test(m))&&!cf.rows.length&&!cf.caps.length,
      cue:{before:(X.find(x=>x.f===cf.f-1)||(sid==='s11'?FR.find(x=>x.s===sidx(sid)-1&&x.f===slideFR(pad(sidx(sid))).length-1):{cue:''})||{cue:''}).cue,at:cf.cue}}});
  ok(`each check stands alone (no picture, no band) and its answer frame follows with the marked option (${ALONE.map(a=>a.sid+' f'+a.cf+'/f'+a.af).join(', ')})`,ALONE.every(a=>a.ok),ALONE.filter(a=>!a.ok));
  ok(`the cue before each check reads "check" and on it "answer" (${ALONE.map(a=>a.sid+': '+a.cue.before+' | '+a.cue.at).join('; ')})`,ALONE.every(a=>(a.cf===0?/^Next ▶ slide \d+:/:/check/i).test(a.cue.before)&&/answer/i.test(a.cue.at)),ALONE.map(a=>a.cue));
  const AG=[0,2,4].map((k,n)=>({k,p:CQ.find(c=>c.id==='s04-q'+(n+1)),r:CQ.find(c=>c.id==='s23-p'+(n+1)),ag:LIVE.ag[k]}));
  ok(`Predict now (slide 4): the page's ag1, ag3 and ag5 word for word, "A Agree" and "B Disagree" in one row, pick mode; slide 23 returns each statement word for word with ${AG.map(a=>a.r&&a.r.right.join('')).join(', ')} (B, A, B) and the page's own feedback, cut`,
    AG.every(a=>a.p&&a.r&&a.p.q===a.ag[0]&&a.r.q===a.ag[0]&&eq(a.p.opts,['Agree','Disagree'])&&a.p.lay==='row'&&a.p.mode==='pick'&&eq(a.r.right,[a.ag[1]===1?'A':'B'])&&share(a.r.reason,a.ag[2])>=.5),AG.map(a=>({p:a.p&&a.p.q,r:a.r&&[a.r.right,a.r.reason],ag:a.ag})));

  /* 7. the words slide (B5): terms, Spanish and meanings; the glossary's Spanish; the legend's eight entries; the cognate strip */
  const WS=await page.evaluate(()=>({cards:[...document.querySelectorAll('#s05 .wcard')].map(c=>({t:c.querySelector('.t').textContent,es:c.querySelector('.es').textContent,m:c.querySelector('.m').textContent})),
    legend:[...document.querySelectorAll('#s05-leg>span')].map(s=>s.textContent.trim()),cog:[...document.querySelectorAll('#s05-cog li')].map(l=>[l.querySelector('b').textContent,l.querySelector('i').textContent]),
    ican:[...document.querySelectorAll('#s05-ican li')].map(l=>l.textContent.replace(/\s+/g,' ').trim())}));
  const PW={'radioactive decay':'An unstable nucleus changes on its own and sends out radiation.','alpha particle':'A particle of 2 protons and 2 neutrons, sent out by a nucleus.','beta particle':'A fast electron given off in a decay. Its symbol is β.',
    'gamma ray':'High-energy radiation sent out by a nucleus. Its symbol is γ.','ionizing radiation':'Radiation that can knock electrons out of atoms.','nuclear equation':'An equation for a nuclear change, written with nuclide symbols.',
    'parent nuclide':'The nuclide that decays.','daughter nuclide':'The nuclide that a decay produces.','decay series':'A chain of decays that ends at a stable nuclide.'};
  WS.cards.forEach(c=>{c.t=nb(c.t);c.es=nb(c.es);c.m=nb(c.m)});WS.legend=WS.legend.map(nb);WS.cog=WS.cog.map(c=>c.map(nb));
  const wbad=WS.cards.filter(c=>PW[c.t]!==c.m||!LIVE.gloss[c.t]||LIVE.gloss[c.t][1]!==c.es||sents(c.m).some(s=>words(s)>14));
  ok(`the nine word cards: the plan's terms and meanings, the glossary's Spanish (${WS.cards.map(c=>c.t+' / '+c.es).join('; ')})`,WS.cards.length===9&&eq(WS.cards.map(c=>c.t),Object.keys(PW))&&!wbad.length,wbad);
  const LEG=['proton (+)','neutron (no charge)','electron (−)','pull arrow','alpha particle','push arrow','gamma ray','stable nucleus'];
  ok(`the legend's eight entries word for word, in two columns of four (left: proton (+), electron (−), alpha particle, gamma ray; right: neutron (no charge), pull arrow, push arrow, stable nucleus)`,eq(WS.legend,LEG),WS.legend);
  ok(`the cognate strip: the glossary's other five terms with its Spanish (${WS.cog.map(c=>c.join(' ')).join(', ')})`,eq(WS.cog.map(c=>c[0]),['photon','electron','X-ray','positron','electron capture'])&&WS.cog.every(([t,es])=>LIVE.gloss[t]&&LIVE.gloss[t][1]===es),WS.cog);
  ok(`the four "I can" lines name 11.2.1 to 11.2.4 (${WS.ican.join(' | ')})`,WS.ican.length===4&&WS.ican.every((t,i)=>t.startsWith('11.2.'+(i+1))));

  /* 8. B6: the captions frame by frame: every shown picture's model caption under it, exactly (none for the hook's ceiling); none
     visible on a frame with no picture */
  const CAPF=[],capBad=[];
  FR.forEach(x=>{const shown=x.hosts.filter(h=>h.shown);
    shown.forEach(h=>{const want=F.CAPTIONS[h.sim](h.stage)||'',got=x.caps.filter(c=>c.cap===h.id).map(c=>c.t);CAPF.push(x.sid+'f'+x.f+' '+h.stage+': '+(want||'(none)'));
      if(!(want?eq(got,[want]):got.every(t=>!t)))capBad.push({at:x.sid+'f'+x.f,want,got});if(x.caps.some(c=>c.px<34))capBad.push({at:x.sid+'f'+x.f,px:x.caps.map(c=>c.px)})});
    if(!shown.length&&x.caps.some(c=>c.t))capBad.push({at:x.sid+'f'+x.f,stray:x.caps})});
  ok(`every shown picture carries its model caption (34 px) on every frame, none without a picture (${CAPF.length} host-frames)`,!capBad.length,capBad);

  /* 9. B7 timers; B8 notes */
  const TM=FR.filter(x=>x.timer).map(x=>({at:x.sid+'f'+x.f,s:x.timer,t:x.t}));
  const TW={'s03f5':60,'s12f6':90,'s13f1':90,'s18f8':240,'s20f1':30,'s20f2':60,'s20f3':90,'s21f1':30,'s21f2':60,'s21f3':90,'s22f1':30,'s22f2':60,'s22f3':90,'s23f4':180};
  ok(`the timers (${TM.map(t=>t.at+' '+t.s+' s').join(', ')}) as B7, each at most its frame's minutes`,eq(Object.fromEntries(TM.map(t=>[t.at,t.s])),TW)&&TM.every(t=>t.s<=t.t*60+1e-9),TM);
  const noNote=FR.filter(x=>!nb(x.note)).map(x=>x.sid+'f'+x.f);
  ok(`every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  ok('every slide has its notes aside',NT.every(n=>n.aside.length>40));

  /* 10. ids, titles, templates, references, periods and minutes against plan section 5 */
  const PLAN=[['Alpha, beta and gamma decay','t-cover','Reading §11.2'],['A smoke detector','t-hook','Reading §11.2 (a smoke detector at home)'],['Three beams','t-launch','Reading §11.2 opener'],
    ['Predict now','t-routine','Reading §11.2 Before you read'],['Targets and words','t-words','Reading §11.2 Vocabulary'],['Three beams','t-concept wide','Reading §11.2.1'],['What each one is','t-concept wide','Reading §11.2.1'],
    ['What stops each kind','t-concept wide','Reading §11.2.1'],['Danger inside the body','t-concept wide','Reading §11.2.1'],['Balancing a nuclear equation','t-concept wide','Reading §11.2.2'],
    ['Alpha decay at home','t-concept wide','Reading §11.2.2'],['One picture: three kinds of radiation','t-summary tfill','Reading §11.2 Review'],['Warm-up','t-turn two','Reading §11.2.1 to §11.2.2'],
    ['Beta decay','t-concept wide','Reading §11.2.3'],['Writing beta equations','t-concept wide','Reading §11.2.3'],['Gamma emission','t-concept wide','Reading §11.2.3'],['A chain of decays','t-concept wide','Reading §11.2.4'],
    ['Counting the steps: I do, we do, you do','t-example','Reading §11.2.4'],['Checkpoint routine','t-routine','Objectives 11.2.1 to 11.2.4'],['Checkpoint 1','t-routine','Objective 11.2.1'],
    ['Checkpoint 2','t-routine','Objective 11.2.2'],['Checkpoint 3','t-routine','Objective 11.2.4'],['Predictions and exit ticket','t-routine','Objectives 11.2.1 to 11.2.4'],['Rate your learning','t-routine','All objectives'],
    ['Next','t-summary','Missions 11.2']];
  const SL=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.el.dataset.title,cls:S.el.className,ref:S.el.dataset.ref,per:S.el.dataset.period,t:S.frames.map(f=>f.t)})));
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const slBad=SL.map((s,i)=>({s,p:PLAN[i]})).filter(({s,p},i)=>!p||s.id!==pad(i+1)||s.title!==p[0]||!p[1].split(' ').every(c=>s.cls.split(' ').includes(c))||s.ref!==p[2]||s.per!==(i<12?'1':'2')||Math.abs(s.t.reduce((a,b)=>a+b,0)-BUD[s.id])>1e-9);
  const P1=SL.slice(0,12).reduce((a,s)=>a+BUD[s.id],0),P2=SL.slice(12).reduce((a,s)=>a+BUD[s.id],0);
  ok(`25 slides s01 to s25 with the plan's titles, templates, footer references and periods; frame minutes summing to budget.json (period 1 ${P1}, period 2 ${P2})`,SL.length===25&&!slBad.length&&P1===43.25&&P2===45.75,slBad);

  /* 11. reduced motion: every stage at its end state on its frame (its meta k 1); Next then Back restores every animation exactly */
  const RM=await page.evaluate(async()=>{const bad=[];let n=0;const D=Deck,shot=s=>[...D.slides[s].el.querySelectorAll('.sim[data-sim] canvas')].map(c=>c.getClientRects().length?c.toDataURL():'');
    for(let s=0;s<D.slides.length;s++){const S=D.slides[s];if(!S.sims||!S.sims.length)continue;
      for(let f=0;f<S.frames.length;f++){D.go(s,f);await new Promise(r=>setTimeout(r,30));const a=shot(s);if(!a.some(Boolean))continue;n++;
        const k=S.sims.map(x=>{const c=(x.meta().cur)||{};return c.k==null?1:c.k});if(k.some(v=>v<1))bad.push('s'+(s+1)+'f'+f+' k '+k.join(','));
        const nx=f+1<S.frames.length?[s,f+1]:s+1<D.slides.length?[s+1,0]:null;if(!nx)continue;D.go(nx[0],nx[1]);await new Promise(r=>setTimeout(r,30));D.go(s,f);await new Promise(r=>setTimeout(r,30));
        const b=shot(s);if(a.join('|')!==b.join('|'))bad.push('s'+(s+1)+'f'+f+' Back differs')}}return {n,bad}});
  ok(`reduced motion: ${RM.n} frames with a picture at their end state; Next then Back restores each picture exactly`,RM.n>=40&&!RM.bad.length,RM.bad);

  /* 12. color (plan section 10 item 8), measured in this run's theme: the code's tokens against the panel and the cards; the marks; --gam text */
  const C=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
    const T={};['ink','muted','prot','neut','beta','alpha','gam','pull','fis','card2','card','line','acc','accent'].forEach(n=>T[n]=hex(v(n)||'#000'));
    const st=sel=>{const e=document.querySelector(sel);return e?hex(getComputedStyle(e).stroke):null};
    return {panel,card,slide,T,chips:{ink:hex(Deck.mix(T.ink,card,.93)),prot:hex(Deck.mix(T.prot,card,.93)),neut:hex(Deck.mix(T.neut,card,.93))},onprot:st('#s05 .legend .k-onprot'),onbeta:st('#s05 .legend .k-onbeta')}});
  const Tk=C.T,P=C.panel,mk=fill=>{const lum=h=>{const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]};return lum(fill)>.3?'#10201c':'#ffffff'};
  const TXT={'labels and text --ink on the panel':contrast(Tk.ink,P),'--muted on the panel':contrast(Tk.muted,P),'--ink on the cards':contrast(Tk.ink,C.card),'--muted on the cards (Spanish, the question line)':contrast(Tk.muted,C.card),
    '"beta (β)" --beta on the panel':contrast(Tk.beta,P),'"gamma (γ)", "extra energy", "some get through" --gam on the panel':contrast(Tk.gam,P),'--ink chip':contrast(Tk.ink,C.chips.ink),'--prot chip':contrast(Tk.prot,C.chips.prot),'--neut chip':contrast(Tk.neut,C.chips.neut)};
  const SH={'proton --prot on the panel':contrast(Tk.prot,P),'neutron --neut on the panel':contrast(Tk.neut,P),'electron --beta on the panel':contrast(Tk.beta,P),'outlines --ink on the panel':contrast(Tk.ink,P),
    'the alpha ring and tracks --alpha on the panel':contrast(Tk.alpha,P),'the alpha tracks on --card and --card2':Math.min(contrast(Tk.alpha,Tk.card),contrast(Tk.alpha,Tk.card2)),'the gamma wave --gam on the panel':contrast(Tk.gam,P),
    'icons and swatches on the cards: --prot, --neut, --beta, --alpha, --gam, --pull':Math.min(...['prot','neut','beta','alpha','gam','pull'].map(n=>contrast(Tk[n],C.card))),
    '"+" on a proton and the positive plate (canvas)':contrast(mk(Tk.prot),Tk.prot),'"−" on the electron and the negative plate (canvas)':contrast(mk(Tk.beta),Tk.beta),
    'the legend\'s "+" on its proton':contrast(C.onprot,Tk.prot),'the legend\'s "−" on its electron':contrast(C.onbeta,Tk.beta),'the series cells on the panel':Math.min(contrast(Tk.alpha,P),contrast(Tk.beta,P),contrast(Tk.ink,P))};
  const lt=Object.entries(TXT).sort((a,b)=>a[1]-b[1])[0],ls=Object.entries(SH).sort((a,b)=>a[1]-b[1])[0];
  ok(`${theme} theme: text and chips 4.5 : 1 or more (lowest ${lt[0]} ${lt[1].toFixed(2)})`,lt[1]>=4.5,TXT);
  ok(`${theme} theme: discs, rings, tracks, waves, cells, swatches and marks 3 : 1 or more (lowest ${ls[0]} ${ls[1].toFixed(2)})`,ls[1]>=3,SH);
  const REP={'--alpha as text (never drawn as text)':contrast(Tk.alpha,P),'--card2 objects on the panel (their --ink outline carries them)':contrast(Tk.card2,P),'--fis (reserved for 11.4, not drawn)':contrast(Tk.fis,P)};
  const alphaText=await page.evaluate(()=>{const pr=document.createElement('span');pr.style.color='var(--alpha)';document.body.appendChild(pr);const ac=getComputedStyle(pr).color;pr.remove();
    return [...document.querySelectorAll('.slide *')].filter(e=>!e.closest('svg,.notes')&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&getComputedStyle(e).color===ac).map(e=>e.id||e.className)});
  ok('--alpha never colors DOM text',!alphaText.length,alphaText);

  ok('no console errors',!errors.length,errors);
  L.save('chem-'+theme+'.json',{res,contrast:{text:TXT,shapes:SH,reported:REP},captions:CAPF,timers:TM,checks:CB,words:WC,equations:EQR.map(e=>e.sid+' '+e.txt+' '+e.bal),workings:AR.length});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  console.log(`  contrast ${theme}: `+Object.entries(Object.assign({},TXT,SH,REP)).map(([a,b])=>a+' '+b.toFixed(2)).join('; '));
  const n=res.filter(r=>!r.pass).length;console.log(`chem 11.2 (${theme}): ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
