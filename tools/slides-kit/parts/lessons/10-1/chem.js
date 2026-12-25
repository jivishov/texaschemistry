// Chemistry audit of Lesson 10.1 as placed in the deck (brief 01 V2; plan section 10 items 1 to 7), in 7.4's pattern. facts.js
// recomputes every fact from the lesson page's own data (unit10/lesson-10-1.html: window.LIVE's item bank, anticipation guide, glossary
// and worked examples; U2.U10's SPEC.iron, AC, CAR, RECORDS, LADDER and U2.u10Blocks.PAIRS) with its own unit, block, account and kelvin
// arithmetic. Here: on every frame that shows an animation, labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel margin,
// a zoom sub-unit, the layout inside its room, 6.6's crop rule, and the color code in the painter's record (plan section 10 item 3: every
// heat arrow --heat, every temperature chip and thermometer --temp, every thermal-energy bar, dot and trail --e, every electrical arrow
// --elec, every chemical bar --chem; no object filled in --heat or --temp). Every meta() fact of facts.js STAGES on every placed instance;
// all 49 stages placed, in the plan's order, on the plan's 15 hosts. The page's U2.U10 data run in its page; every value the lesson
// sheet prints and every number the slides print or draw, recomputed. The checks (item 4): wording as built, the letters B, C, A, C, A,
// B, C, A, B, A, C and Predict now B, C, A, the layouts, each option's feedback; the check frames alone with no answer, the answer frames
// with theirs; no answer picture before its answer frame, no card that answers a check before it; a prediction before every outcome it
// asks about. The rate slide's four review lines (item 5, plan call 4). The forbidden phrases in student text and notes (item 6), the
// ellipsis, every canvas sentence 14 words or fewer, the Honors (entropy) lines only in the notes of slides 15 and 19. Slide 5's
// cognates and meanings against the glossary and the legend's five entries. The captions of B6 stage by stage. The notes of B10. Ids,
// titles, templates, references, hosts, periods, checks, minutes and timers against the plan and the registry (item 7); reduced motion:
// Back restoring exactly; motion on: slide 7's flow plays from rest to its end; no console errors. Run by suite.py (DECK and OUT from the
// environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,near,agrees,NB}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>nb(s).split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9"(−])/).filter(Boolean);
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL101);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts, the color code of
     its record, the panel margin, the crop rule), the visible text of the body, the visible text outside the check card, the caption
     rows and band lines, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=n.textContent+' '}return t.replace(/[\s\u00a0]+/g,' ').trim()};
    const cs=getComputedStyle(document.documentElement),cx=document.createElement('canvas').getContext('2d'),nm=s=>{cx.fillStyle='#000';cx.fillStyle=s;return cx.fillStyle},T={};
    ['heat','temp','e','elec','chem','card2'].forEach(k=>T[k]=nm(cs.getPropertyValue('--'+k).trim()));
    /* the color code (scratch-check.js's colors()): every recorded fill and stroke in a token's color belongs to that token's role, every
       role draws in its token (a chip's or a tube's --card2 inside aside), no object filled in --heat or --temp */
    const colors=c=>{const bad=[],want={heat:T.heat,temp:T.temp,e:T.e,elec:T.elec,chem:T.chem};
      for(const o of c.ops||[]){const s=o.style;for(const [k,v] of Object.entries(want))if(s===v&&o.role!==k)bad.push(`a ${o.op} in --${k} drawn for ${o.role}`);
        if(want[o.role]&&s!=='gradient'&&s!==want[o.role]&&s!==T.card2)bad.push(`a ${o.role} ${o.op} in ${s}`);
        if(o.role==='object'&&o.op.startsWith('fill')&&(s===T.heat||s===T.temp))bad.push('an object filled in '+s)}
      return {bad:[...new Set(bad)],roles:[...new Set((c.items||[]).filter(x=>want[x.role]).map(x=>x.k+' '+x.role))],ops:(c.ops||[]).length}};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{ops:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel101(h.id),colors:colors(cur),
            /* 7.1's crop rule (6.6's fitCrops): every label of the picture lies wholly inside or wholly outside each sub-unit's crop (its
               rect and pad); a crop edge through an em box that clears the glyphs is listed as em-box only, the brief's open question */
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px '+(typeof SANS!=='undefined'?SANS:'sans-serif');const y=(l.y0+l.y1)/2;mc.textBaseline='middle';const q2=mc.measureText(l.text);
                return {x0:l.x0,x1:l.x1,y0:y-q2.actualBoundingBoxAscent,y1:y+q2.actualBoundingBoxDescent}};
              const cutB=(l,c)=>!(l.x0>=c.x0-.5&&l.x1<=c.x1+.5&&l.y0>=c.y0-.5&&l.y1<=c.y1+.5)&&!(l.x1<=c.x0+.5||l.x0>=c.x1-.5||l.y1<=c.y0+.5||l.y0>=c.y1-.5);
              U.forEach(u=>{const P=u._P||0,c={x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P};
              LB.forEach(l=>{if(!cutB(l,c)||(u.cut||[]).includes(l.text))return;const gl=glyph(l);(cutB(gl,c)?bad:em).push((u.label||'?')+' cuts "'+l.text+'"')})});
              return {n:U.length,labels:LB.length,bad,em}})()}});
        const rows=[...S.el.querySelectorAll('.caprow, .band .line')].filter(vis).map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim());
        const ans=document.getElementById(S.id+'-ans'),on=[...S.el.querySelectorAll('.blk')].filter(e=>e.classList.contains('on')&&vis(e)).map(e=>e.id||e.dataset.b||'');
        out.push({sid:S.id,s,f,on,timer:fr.timer||0,t:fr.t,note:fr.note||'',hosts:H,text:vtext(body),outside:ck?vtext(body,ck):vtext(body),rows,cue:document.getElementById('cue').textContent,
          ans:vis(ans),checkShown:vis(ck),optTops:vis(ck)?[...new Set([...ck.querySelectorAll('.opt')].map(o=>Math.round(o.getBoundingClientRect().top)))].length:0,marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/right|wrong/.test(o.className)).map(o=>o.id+' '+o.className):[]})})});
    return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const cvs=x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels)));
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines) and the notes */
  const DT=await page.evaluate(()=>{const T=e=>{const c=e.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('br').forEach(b=>b.replaceWith(' '));
      c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));c.querySelectorAll('p,li,div,td,th,h2,.opt>b').forEach(e=>e.append(' '));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];
  const has=(sid,t)=>DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||canvasOfSlide(sid).map(nb).some(x=>x.includes(nb(t)));

  /* 1. every frame that shows an animation: the floors, the margin, the crop rule, the room, the color code */
  let frames=0;const covers=[],AT={},roles={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&c.shapes===0))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));if(v.crop.bad.length)bad.push(...v.crop.bad);if(v.colors.bad.length||!v.colors.ops)bad.push(...v.colors.bad,'ops '+v.colors.ops);
      roles[v.sim]=[...new Set((roles[v.sim]||[]).concat(v.colors.roles))];
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels, inside its room (${c.room||'-'}), the color code in its ${v.colors.ops} fills and strokes (${v.colors.roles.join(', ')||'neutral only'})`,!bad.length,bad)}}
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`7.1's crop rule: no sub-unit crop cuts a label's glyphs on any frame; crop edges through an em box only, the glyphs clear (the brief's open question, not redrawn): ${EMO.length?EMO.join('; '):'none'}`,true,EMO);
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch or a check (${covers.join(', ')})`,frames>60&&!coverEmpty.length,coverEmpty);
  ok(`the color code by animation (plan section 3): ${Object.entries(roles).map(([k,v])=>k+': '+v.join(', ')).join('; ')}`,['heat','temp','e','elec','chem'].every(r=>Object.values(roles).some(v=>v.some(x=>x.endsWith(' '+r)))),roles);
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  const nst=new Set(F.STAGES.map(([sim,st])=>sim+' '+st)).size;
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${nst} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&nst===49,unplaced);
  const SEQ={'s02-sim':['still','later','never'],'s03-sim':['day','open','on'],'s06-sim':['still','inside','count','energy'],'s07-sim':['apart','touch','flow'],
    's08-sim':['still','system','surr','heat'],'s09-sim':['label','kJ','drink'],'s10-sim':['equal','both','probe/still','probe','probeA'],'s11-sim':['car/still','car/split','car/sum'],
    's12-sim':['hw/still','hw/hands','hw/rest'],'s13-sim':['sum/still','sum'],'s15-sim':['off/still','off'],'s16-sim':['still','run','better'],'s17-sim':['on','acct'],
    's18-sim':['ido','ido/ans','wedo','wedo/ans','youdo','youdo/ans'],'s19-sim':['top','cold','record','never']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's 15 (${HOSTS.join(', ')}); slides 1, 4, 5, 14 and 20 to 26 have no picture`,eq(HOSTS,['s02-sim:counter','s03-sim:house','s06-sim:tubmug','s07-sim:blocks','s08-sim:cup','s09-sim:wrapper',
    's10-sim:blocks','s11-sim:account','s12-sim:account','s13-sim:blocks','s15-sim:house','s16-sim:engine','s17-sim:house','s18-sim:house','s19-sim:ladder']),HOSTS);

  /* 3. the numbers: the page's own data in its page, against facts.js; the lesson sheet's printed values; every number on the slides */
  const rp=await browser.newPage();await rp.goto('file://'+F.PAGE);await rp.waitForFunction(()=>window.U2&&U2.U10&&U2.u10Blocks&&U2.u10Blocks.PAIRS,null,{timeout:20000});
  const PD=await rp.evaluate(()=>({iron:U2.U10.SPEC.iron.c,AC:U2.U10.AC,CAR:U2.U10.CAR,REC:U2.U10.RECORDS,LAD:U2.U10.LADDER.map(r=>({k:r.k,name:r.name,K:r.K})),PAIRS:U2.u10Blocks.PAIRS}));await rp.close();
  const lk=k=>(PD.LAD.find(r=>r.k===k)||{}).K;
  ok(`the page's U2.U10 data, run in its page, agree with facts.js: iron c ${PD.iron} J/(g·°C); the AC model ${PD.AC.removed} : ${PD.AC.elec} (released ${PD.AC.out}); CAR moving ${PD.CAR.move.join(' to ')}%, engine losses ${PD.CAR.engineLoss.join(' to ')}%; records ${PD.REC.high.F} °F and ${PD.REC.low.F} °F; the ladder's kelvins (${F.LADDER.map(r=>r.k+' '+r.K.toPrecision(6)).join(', ')}; the page's "A room" rung left out); the equal blocks ${PD.PAIRS[0].A.m} g at ${PD.PAIRS[0].A.T} °C and ${PD.PAIRS[0].B.m} g at ${PD.PAIRS[0].B.T} °C`,
    PD.iron===F.IRON&&PD.AC.removed===F.PAGE_AC.removed&&PD.AC.elec===F.PAGE_AC.elec&&PD.AC.out===4&&eq(PD.CAR.engineLoss,F.PAGE_CAR.engineLoss)&&eq(PD.CAR.move,F.PAGE_CAR.move)&&
    PD.REC.high.F===F.PAGE_REC.high&&PD.REC.low.F===F.PAGE_REC.low&&F.LADDER.every(r=>near(r.K,lk(r.k),1e-12*Math.max(1,r.K)))&&PD.LAD.length===9&&
    eq(PD.PAIRS[0],{name:'Equal blocks',A:{m:F.PAIR.A.m,T:F.PAIR.A.T},B:{m:F.PAIR.B.m,T:F.PAIR.B.T}})&&near(F.BL.lost,PD.PAIRS[0].A.m*PD.iron*(PD.PAIRS[0].A.T-50),1e-9),PD);
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every value the lesson sheet prints agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const W=F.LIVE.we;
  const NUM=[
    ['s03','A Texas afternoon: 100 °F outside, 75 °F inside.',F.HOUSE.out===100&&F.HOUSE.in===75],['s03','75 °F inside',F.HOUSE.in===75],['s03','100 °F outside',F.HOUSE.out===100],
    ['s06','A mug of coffee at 80 °C. A bathtub of water at 40 °C.',/40 °C/.test(F.LIVE.items['u101-r1'].q)&&/80 °C/.test(F.LIVE.items['u101-r1'].q)],
    ['s07','Two iron blocks: A at 80 °C, B at 20 °C.',F.PAIR.A.T===80&&F.PAIR.B.T===20],['s07','100 g iron',F.PAIR.A.m===100&&F.PAIR.B.m===100],['s07','50 °C',F.BL.tf===50],
    ['s09','1 kJ = 1,000 J.',F.KJ===1000],['s09','1 calorie (cal) = 4.184 J, exactly.',F.CAL===4.184],['s09','A food Calorie: 1 Cal = 1,000 cal = 4.184 kJ.',agrees(F.calToKJ(1),'4.184')],
    ['s09',"A granola bar's label lists 190 Calories.",/190 Calories/.test(W.we1.q)],['s09','190 Calories is about 795 kJ of food energy.',agrees(F.calToKJ(190),'795')],
    ['s09','190 Cal × 1,000 cal per Cal × 4.184 J per cal',true],['s09','× 1 kJ per 1,000 J = 795 kJ',agrees(F.calToKJ(190),'795')],['s09','Check: the two 1,000s cancel, so 1 Cal = 4.184 kJ.',agrees(F.calToKJ(1),'4.184')],
    ['s09','A sports drink label lists 80 Calories.',/80 Calories/.test(F.LIVE.items['u101-r3'].q)],['s09','80 × 4.184 = 334.7 kJ, about 335 kJ.',agrees(F.calToKJ(80),'334.7')&&agrees(F.calToKJ(80),'335')],
    ['s09','About 335 J',agrees(80*F.CAL,'335')],['s09','About 19 kJ',agrees(80/F.CAL,'19')],['s09','190 Cal ≈ 795 kJ',agrees(F.calToKJ(190),'795')],
    ['s10','A and B reach one temperature: 50 °C.',F.BL.tf===50],['s10','25 °C',F.ROOM===25],['s10','Its reading climbs, then holds at 50 °C.',F.BL.tf===50],
    ['s11',"On a short drive, a car's fuel releases 500 kJ.",F.CAR.fuel===500],['s11','20% reaches the wheels.',F.CAR.pct===20],
    ['s11','100 kJ reaches the wheels. 400 kJ warms the engine, exhaust and air.',F.CAR.wheels===100&&F.CAR.heat===400],['s11','100 kJ + 400 kJ = 500 kJ: nothing lost, nothing made.',F.CAR.wheels+F.CAR.heat===F.CAR.fuel],
    ['s11',"Only about 12 to 30% of a car's fuel energy moves it.",eq(F.PAGE_CAR.move,[12,30])],["s11","A car's fuel releases 800 kJ; 25% moves the car.",F.R6.fuel===800&&F.R6.pct===25],
    ['s11','600 kJ warms the engine, exhaust and air.',F.R6.rest===600],['s11','0.25 × 800 = 200 kJ moves the car. 600 kJ warms the surroundings.',F.R6.moves===200&&F.R6.rest===600],
    ['s12','A hand warmer in a pocket releases 6.0 kJ.',F.HW.released===6],['s12','Your hands take in 3.8 kJ.',F.HW.hands===3.8],['s12','2.2 kJ went into the pocket and the air.',agrees(F.HW.rest,'2.2')],
    ['s12','An energy account must balance: 6.0 kJ = 3.8 kJ + 2.2 kJ.',near(F.HW.hands+F.HW.rest,F.HW.released,1e-9)],
    ['s13','A lost 1,347 J',agrees(F.BL.lost,'1347')],['s13','B gained 1,347 J',agrees(F.BL.gained,'1347')],['s13','1 cal = 4.184 J. 1 Cal = 1,000 cal.',F.CAL===4.184&&F.KCAL===1000],
    ['s14','4.184 kJ: 1,000 cal × 4.184 J per cal = 4,184 J.',agrees(1000*F.CAL,'4184')],
    ['s15','The air conditioner is off. 100 °F outside, 75 °F inside.',F.HOUSE.out===100&&F.HOUSE.in===75],
    ['s16',"In a car, the engine's own losses are about 68 to 72%.",eq(F.PAGE_CAR.engineLoss,[68,72])],["s16","engine's own losses: about 68 to 72%",eq(F.PAGE_CAR.engineLoss,[68,72])],
    ['s17','A model unit: 3 J removed for each 1 J of electrical energy.',F.PAGE_AC.removed===3&&F.PAGE_AC.elec===1],['s17','4 J',F.PAGE_AC.removed+F.PAGE_AC.elec===4],
    ['s18','The model unit removes 9.0 kJ and uses 3.0 kJ.',/9\.0\s*kJ/.test(W.we7.q)&&/3\.0\s*kJ/.test(W.we7.q)],['s18','Released = 9.0 kJ + 3.0 kJ',true],['s18','= 12.0 kJ released outdoors',agrees(9+3,'12.0')],
    ['s18','In one hour, a unit removes 36,000 kJ and uses 12,000 kJ.',/36,000\s*kJ/.test(W.we8.q)&&/12,000\s*kJ/.test(W.we8.q)],['s18','= 48,000 kJ released outdoors',agrees(36000+12000,'48000')],
    ['s18','A unit releases 20.0 kJ outdoors and uses 5.0 kJ.',/20\.0\s*kJ/.test(W.we9.q)&&/5\.0\s*kJ/.test(W.we9.q)],['s18','Removed = 20.0 kJ − 5.0 kJ = 15.0 kJ.',agrees(F.YOUDO.removed,'15.0')],
    ['s18','Check: 15.0 kJ + 5.0 kJ = 20.0 kJ.',agrees(F.YOUDO.removed+F.YOUDO.elec,'20.0')],['s18','48,000 kJ',true],['s18','15.0 kJ',true],
    ['s19','5,772 K',F.LADDER[0].K===5772],['s19','322 K',agrees(F.FtoK(120),'322')],['s19','243 K',agrees(F.FtoK(-23),'243')],['s19','194.65 K',agrees(F.TK-78.5,'194.65')],
    ['s19','about 77 K',agrees(77.34,'77')],['s19','An effective 38 pK: 38 trillionths of a kelvin.',F.LADDER[7].K===38e-12],['s19','Atoms are cooled to an effective 38 pK.',F.LADDER[7].K===38e-12],
    ['s22','About 12 to 30% of the fuel energy moves the car.',eq(F.PAGE_CAR.move,[12,30])]];
  const NV=NUM.map(([sid,t,v])=>({sid,t,v:!!v,seen:has(sid,t)}));
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));

  /* 4. the checks (item 4): wording as built (plan section 5, cut to the 35-word budget where the report says), letters, layouts */
  const CQ=await page.evaluate(()=>{const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* as built: [stem, options, layout, right letter, answer line, feedback] */
  const BUILT={s06:['A bathtub at 40 °C, a mug of coffee at 80 °C. Which holds more thermal energy?',['The mug, because it is hotter.','The bathtub, though it is cooler.','Both hold the same heat: both are water.'],'col','B','Thermal energy also counts how many particles there are.',
      ["The mug's particles move faster, but there are far fewer of them.",'Correct. Thermal energy counts every particle, and the tub holds far more water.','Objects do not hold heat. Heat is energy moving between objects.']],
    s07:['Block A is at 80 °C and block B at 20 °C. They touch. What moves, and which way?',['Cold moves from B into A.','Heat moves from B into A.','Heat moves from A into B.'],'col','C','Heat flows on its own from hot to cold.',
      ['Nothing called cold ever flows. Only energy moves, as heat.','On its own, heat flows from hotter to cooler. A is hotter.','Correct. Heat flows on its own from the hotter block to the cooler one.']],
    s08:['Salt dissolves in a cup of water. The water gets slightly colder. What is the system?',['The dissolving salt','The water in the cup','The cup and the air around it'],'col','A','The system is the part being studied.',
      ['Correct. The system is the part being studied: the substance that changes.','The water is part of the surroundings. Its temperature change is the evidence.','Those are part of the surroundings, with the water.']],
    s09:['A sports drink label lists 80 Calories. About how much energy is that?',['About 335 J','About 19 kJ','About 335 kJ'],'row','C','80 × 4.184 = 334.7 kJ, about 335 kJ.',
      ['That treats a food Calorie as a calorie. 1 Cal is 1,000 cal.','That divides by 4.184. Joules outnumber calories, so multiply.','Correct. 1 Cal = 4.184 kJ, so 80 × 4.184 = 334.7 kJ.']],
    s10:['A thermometer touches B. Its reading climbs, then holds at 50 °C. What does that show?',['It and B are at one temperature.','B stopped giving heat and cooled to match.','It is hotter than B.'],'col','A','A thermometer reads its own temperature. Steady means it matches B.',
      ["Correct. Once no net heat flows, it reads B's temperature.",'B did not cool to match. The small thermometer warmed to match B.','If it were hotter, heat would flow out and its reading would fall.']],
    s11:["A car's fuel releases 800 kJ; 25% moves the car. Which agrees with the first law?",['Friction destroys the other 600 kJ.','600 kJ warms the engine, exhaust and air.','Only 200 kJ was released; the fuel kept the rest.'],'col','B','0.25 × 800 = 200 kJ moves the car. 600 kJ warms the surroundings.',
      ['Friction turns energy into thermal energy. It does not destroy it.','Correct. 200 kJ moves the car; 600 kJ warms the surroundings.','The fuel released 800 kJ. The first law tracks where all of it went.']],
    s12:['"A hand warmer makes heat from nothing." Which reply uses the first law?',["It trades your hands' cold for heat.",'It makes new energy from air.','Iron reacting with oxygen releases chemical energy as heat.'],'col','C','Energy changes form. Chemical energy becomes thermal energy.',
      ['Cold does not flow. Heat flows from the warmer into your cooler hands.','Air supplies oxygen for the reaction, not new energy.','Correct. Stored chemical energy becomes thermal energy. None is made.']],
    s15:['A hot afternoon: the air conditioner is off. Which way does heat flow through the walls?',['From outdoors into the cooler house','From the cool house to the outdoors','Cold flows out of the house'],'col','A','On its own, heat flows only from hotter to cooler.',
      ['Correct. On its own, heat flows only from hotter to cooler.','The unit does that while it uses electricity. Never on its own.','Nothing called cold flows. Heat flows in from the hotter air.']],
    s16:["An inventor's engine turns all its fuel's heat into motion. It releases no heat at all. Which law rules it out?",['The first law','The second law','The third law'],'row','B','Some heat must always flow out of any engine.',
      ['The claim conserves energy. It breaks the second law: some heat must leave.','Correct. An engine turns heat into work only by letting some flow on.','The third law is about absolute zero, not engines.']],
    s17:['The unit removes heat, using electrical energy. Why does more heat leave outdoors than it removes?',['The electrical energy ends as heat too.',"It makes heat from the house's cold.",'Hot outdoor air adds heat.'],'col','A','Every joule of electrical energy also ends up as heat.',
      ['Correct. Released outdoors = removed indoors + electrical energy.','Energy is never made, and cold never flows.','The extra heat is the electrical energy. The first law sets the bill.']],
    s19:['Atoms are cooled to an effective 38 pK. What does the third law say?',['A strong enough method can reach 0 K.','They are already at 0 K.','They can get closer, but never reach 0 K.'],'col','C','Absolute zero can be approached, never reached.',
      ['No method of cooling reaches 0 K, however good.','38 pK is close to zero, but it is not zero.','Correct. Absolute zero can be approached, ever more closely, but not reached.']]};
  const PN={'s04-q1':['Heat and temperature: are they two words for the same thing?',['Yes, they mean the same.','No: temperature is how hot; heat is energy moving.','No: heat is how hot; temperature is energy.'],'col'],
    's04-q2':["A car burns fuel. Where does most of the fuel's energy end up?",['It is used up.','It moves the car.','It warms the engine, exhaust and air.'],'col'],
    's04-q3':['Could good enough equipment cool matter to exactly 0 K?',['No: only closer and closer.','Yes, with good enough equipment.','It already has, in a lab.'],'col']};
  const CQbad=[];CQ.forEach(c=>{const x=FR.find(r=>r.sid===c.id.slice(0,3)&&r.checkShown);c.rowLines=x?x.optTops:0});
  Object.entries(BUILT).forEach(([sid,[q,o,lay,Rt,a,fb]])=>{const c=CQ.find(x=>x.id===sid+'-check');const ri='ABC'.indexOf(Rt);
    if(!c||nb(c.q)!==nb(q)||!eq(c.opts.map(nb),o.map(nb))||!eq(c.fb.map(nb),fb.map(nb))||!/^Correct\./.test(c.fb[ri])||c.fb.some((f,i)=>i!==ri&&/^Correct/.test(f))||nb(c.ans)!==nb(Rt+'. '+a)||c.lay!==lay||
      (lay==='row'?c.rowLines!==1:c.rowLines!==3)||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,ans:Rt+'. '+a,fb}})});
  Object.entries(PN).forEach(([id,[q,o,lay]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!==lay||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14))&&sents(c.q).every(s=>words(s)<=14)&&c.opts.every(o=>words(o)<=14));
  const W35=CQ.filter(c=>/-check$/.test(c.id)).map(c=>({id:c.id,check:words(c.q)+c.opts.reduce((a,o)=>a+words(o),0),answer:c.opts.reduce((a,o)=>a+words(o),0)+words(c.ans)}));
  ok(`the eleven checks and the three Predict now questions as built (plan section 5; seven checks cut to the 35-word budget, as the report lists): stem, options, answer line, one feedback line per option ("Correct." on the right one, 34 px or more, sentences of 14 words or fewer), layouts (one row: slides 9 and 16, each on one line; stacked elsewhere, never 2 + 1); Predict now in pick mode with no right option; words on the check and answer frames ${W35.map(w=>w.id.slice(0,3)+' '+w.check+'/'+w.answer).join(', ')}`,
    CQ.length===14&&!CQbad.length&&fbw&&W35.every(w=>w.check<=35&&w.answer<=35),CQbad);
  const RIGHT={s06:'B',s07:'C',s08:'A',s09:'C',s10:'A',s11:'B',s12:'C',s15:'A',s16:'B',s17:'A',s19:'C'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[]};return {sid,L:Lt,right:c.right}});
  const seqL=LT.map(x=>x.right.join(''));
  ok(`the right letters as built (B3): ${seqL.join(', ')} (slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 19: B, C, A, C, A, B, C, A, B, A, C), data-ok on that option only; no letter twice in a row`,
    seqL.join(', ')==='B, C, A, C, A, B, C, A, B, A, C'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L)&&seqL.every((l,i)=>!i||l!==seqL[i-1]),LT);
  /* Predict now's answers B, C, A: given on slide 24 only (B4) */
  const PA=[['B','No: temperature is how hot; heat is energy moving.','Heat is energy that moves because two temperatures differ.'],['C','It warms the engine, exhaust and air.','Energy is never used up. Most ends as thermal energy.'],
    ['A','No: only closer and closer.','Absolute zero can be approached, but no method reaches it.']];
  const s24=slideFR('s24'),paF=PA.map(([l,o,r])=>s24.findIndex(x=>x.text.includes(r)&&x.text.includes(o)));
  ok(`Predict now's answers B, C, A return on slide 24 one per frame (frames ${paF.join(', ')}), each with its option, its reason line and "Hands up if you predicted this."; slide 4 gives no answer`,
    paF.every((f,i)=>f===i)&&PA.every((p,i)=>s24[paF[i]].text.includes('Hands up if you predicted this.')&&!PA.some((q,j)=>j!==i&&s24[paF[i]].text.includes(q[2])))&&!PA.some(([,,r])=>DT[3].includes(r)),{paF});
  /* each check alone; no answer before its answer frame; the answer frame next */
  const CK={s06:/far more thermal energy|counts how many particles|Thermal energy: the energy|holds far more/i,s07:/flows only from hotter|Heat flows from A to B|Nothing called cold|from hot to cold/,
    s08:/The system: the dissolving salt|System: the part|system: the dissolving salt/,s09:/335|334\.7/,s10:/reads its own temperature|Zeroth law|same reading on A and B|matches B/,
    s11:/600 kJ/,s12:/chemical energy|Chemical energy/,s15:/flows only from hotter|Second law|leaks in|house warms/,s16:/second law/i,s17:/ends as heat too|ends up as heat|indoors \+ electrical/,
    s19:/never reached|approached|Third law:/};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation shown, the answer line hidden, no option marked, no answer outside the card`,
      Q.checkShown&&!shownH(Q).length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, no animation shown; the cue reads "answer" before it`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].includes('right')
      &&!shownH(A).length&&/answer/.test(Q.cue),{af,qf,marked:A.marked,cue:Q.cue});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  /* the answer pictures and cards only from their answer frame on (plan section 10 item 4; revision 2 items 1 and 2) */
  const FIRST=(sid,id,st)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&h.stage===st});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans),firstOn=(sid,id)=>slideFR(sid).findIndex(x=>x.on.includes(id));
  const AP=[['s06','the rule card',firstOn('s06','s06-rule')],['s06','energy',FIRST('s06','s06-sim','energy')],['s07','the rule card',firstOn('s07','s07-rule')],['s07','flow',FIRST('s07','s07-sim','flow')],
    ['s07','the ice-cube card',firstOn('s07','s07-c1')],['s08','the rule card',firstOn('s08','s08-rule')],['s08','system',FIRST('s08','s08-sim','system')],['s10','the zeroth-law card',firstOn('s10','s10-rule2')],
    ['s10','probeA',FIRST('s10','s10-sim','probeA')],['s12','the used-up card',firstOn('s12','s12-c2')],['s15','the rule card',firstOn('s15','s15-rule')],['s15','off',FIRST('s15','s15-sim','off')],
    ['s17','the rule card',firstOn('s17','s17-rule')],['s17','acct',FIRST('s17','s17-sim','acct')],['s19','the rule card',firstOn('s19','s19-rule')],['s19','never',FIRST('s19','s19-sim','never')]];
  const APV=AP.map(([sid,what,f])=>({sid,what,first:f,answer:ansF(sid),ok:f>ansF(sid)&&ansF(sid)>=0}));
  ok(`no answer picture or card before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its answer
     line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside the
     prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the prompt
     may show, cue words] */
  const PR=[['s02','Wait an hour. What happens to each one?','s02-sim','later','Both end at the temperature of the air around them.',['air temperature','Both end'],/air temperature|both end/i],
    ['s02','Will the tea ever turn icy again on its own?','s02-sim','never','No one has ever seen that happen.',['Never seen','No one has ever seen'],/never|no one/i],
    ['s03','Open a window. Which way will heat flow?','s03-sim','open','Leave a window open: heat flows in on its own. The room warms.',['heat flows in','flows in on its own'],/flows in|warms/i],
    ['s03','Close it and switch the air conditioner on. Where does the heat go?','s03-sim','on','It moves heat out of the cool house, into hotter air.',['heat released','heat removed'],/released|removed|out of/i],
    ['s10','Particles still collide where the blocks touch. Does energy still pass?','s10-sim','both','Yes, both ways, equally. No net heat flows.',['both ways','energy passes'],/both ways|equally/i],
    ['s10','What will it read once its reading stops changing? On B, then on A?','s10-sim','probe','Its reading climbs, then holds at 50 °C.',['holds at 50','same reading'],/50|holds|climbs|same/i],
    ['s11','20% reaches the wheels. Where does the rest go?','s11-sim','car/split','100 kJ reaches the wheels. 400 kJ warms the engine, exhaust and air.',['400 kJ','to the wheels'],/400|exhaust|engine/i],
    ['s12','Where did the rest go? How much?','s12-sim','hw/rest','2.2 kJ went into the pocket and the air.',['2.2','pocket and air'],/2\.2|pocket/i],
    ['s16',"Could a perfect engine turn all the fuel's energy into motion?",'s16-sim','run','Some heat becomes work. The rest must flow on to the cooler air.',['must leave','must flow on'],/must|leave|no\b/i],
    ['s19','In 2021, a lab set a cooling record. How close to 0 K?','s19-sim','record','An effective 38 pK: 38 trillionths of a kelvin.',['38 pK','trillionths'],/38|pK|trillionth/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),af=R.findIndex(r=>r.text.includes(a)),hs=r=>(r.hosts.find(h=>h.id===host)||{}),
      sf=R.findIndex(r=>hs(r).shown&&hs(r).stage===st);
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host} ${st} (frame ${sf}) and its answer "${a}" (frame ${af}); its frame shows ${hs(v).shown?hs(v).stage:'no '+host}, none of ${JSON.stringify(forb)}, and no earlier frame shows them`,
      pf>=0&&sf>pf&&af>pf&&!(hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length,{hit,earlier,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': '+x.c))}
  /* the checks asked as the prediction: their outcome pictures come after them (above); their cues */
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);

  /* 6. forbidden in student text and notes (item 6): "cold flows" unless negated or a quoted wrong idea (a check's wrong option or a
     checkpoint stem); "contains heat"; "used up" unless negated or a quoted wrong idea (slide 4's option A, slide 22's stem and its
     bank's distractor); "°K"; the ellipsis; the Honors term entropy only in the notes of slides 15 and 19 */
  const wrongOpts=CQ.flatMap(c=>c.opts.filter((o,i)=>!/-check$/.test(c.id)||c.letters[i]!==c.right[0]));
  const allText=DT.map((t,i)=>({i,w:'text',t})).concat(NT.map((n,i)=>({i,w:'notes',t:n.aside+' '+n.frames.join(' ')})));
  const NEG=/\b(no|not|never|nothing|none|n't|does not|is not)\b/i;
  const offend=(rx,extra)=>{const bad=[];for(const x of allText){for(const s of sents(x.t)){if(!rx.test(s))continue;if(NEG.test(s)||/\?$/.test(s))continue;if(/"[^"]*$|^[^"]*"/.test(s)||/"[^"]+"/.test(s)&&rx.test((s.match(/"[^"]+"/g)||[]).join(' ')))continue;
    if(wrongOpts.some(o=>s.includes(o)||o.includes(s.replace(/[.?!]$/,''))))continue;if(extra&&extra(x,s))continue;bad.push('slide '+(x.i+1)+' '+x.w+': '+s.slice(0,160))}}return [...new Set(bad)]};
  const cold=offend(/\bcold (flows?|moves|goes|pours)\b/i,(x,s)=>/Cold flows out of the house/.test(s));
  const contains=allText.filter(x=>/\bcontains? heat\b/i.test(x.t.replace(/does not contain heat/gi,''))).map(x=>'slide '+(x.i+1)+' '+x.w);
  const used=offend(/\bused up\b/i,(x,s)=>x.i===21&&/Word bank|used up electrical|created moves thermal used up/i.test(s)||x.i===3&&/It is used up/.test(s));
  const degK=allText.filter(x=>/°\s*K\b/.test(x.t)).map(x=>'slide '+(x.i+1)+' '+x.w);
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const cBad=canvasT.filter(x=>/contains heat|cold flows|used up|°K/i.test(x.t));
  ok(`no "cold flows" except negated or as a quoted wrong idea (${cold.length}), no "contains heat" (${contains.length}), no "used up" except negated or as a quoted wrong idea (${used.length}), no "°K" (${degK.length}), in the slides' text, feedback and notes or on any canvas (${canvasT.length} texts)`,
    !cold.length&&!contains.length&&!used.length&&!degK.length&&!cBad.length,{cold,contains,used,degK,cBad});
  const ELL=/…|\.\.\./;const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean);
  ok('no ellipsis in any slide text, feedback line, canvas text, zoom unit or note',!DT.some(t=>ELL.test(t))&&!canvasT.some(x=>ELL.test(x.t))&&!noteEll.length,{noteEll});
  const ent=allText.filter(x=>/entrop/i.test(x.t)).map(x=>(x.i+1)+' '+x.w);
  ok(`the Honors term entropy only in the notes of slides 15 and 19 (found: ${ent.join(', ')}); never on a slide or a canvas`,eq(ent.sort(),['15 notes','19 notes'])&&!canvasT.some(x=>/entrop/i.test(x.t)),ent);
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));
  /* no q = mcΔT and no exothermic or endothermic on a slide (Lessons 10.2 and 10.4) */
  const OUT=/mcΔT|ΔT|exotherm|endotherm|specific heat|calorimet/i,oBad=DT.map((t,i)=>OUT.test(t)?i+1:null).filter(Boolean);
  ok('no q = mcΔT, specific heat, calorimetry, exothermic or endothermic on any slide (Lessons 10.2 to 10.4; the notes may name them)',!oBad.length&&!canvasT.some(x=>OUT.test(x.t)),oBad);

  /* 7. text facts */
  const DQ=['Heat flows on its own from hot to cold.','How does an air conditioner push heat from a cool house into hotter air?','And what does it cost?'];
  const dq3=await page.evaluate(()=>{const e=document.querySelector('#s03-dq p');return e?parseFloat(getComputedStyle(e).fontSize):null});
  ok(`slides 1, 3 and 24: the driving question in three sentences ("${DQ.join(' ')}"; slide 3's at 56 px, ${dq3}); slide 3's 60 s starter "I think the air conditioner can push heat out because ____." with its bank (electricity, heat, hot, cool, outside) and the hold line "Keep your idea: we answer it on slide 18."`,
    [0,2,23].every(i=>DQ.every(q=>DT[i].includes(q)))&&dq3>=56&&has('s03','I think the air conditioner can push heat out because ____.')&&['electricity','heat','hot','cool','outside'].every(b=>DT[2].includes(b))&&has('s03','Keep your idea: we answer it on slide 18.'),{dq3});
  ok('slide 2: the five band lines and the card "A kitchen puzzle" with "Something moves between them, one way only." "What moves? And why only one way?"; no number on the slide or its canvas',
    ['A hot pan cools on the counter. Iced tea sits out in August.','Wait an hour. What happens to each one?','Both end at the temperature of the air around them.','Will the tea ever turn icy again on its own?','No one has ever seen that happen.',
      'A kitchen puzzle','Something moves between them, one way only. What moves? And why only one way?'].every(t=>has('s02',t))&&!/\d/.test(DT[1].replace(/§10\.1\.4/,''))&&!canvasOfSlide('s02').some(t=>/\d/.test(t)));
  ok('slide 3: the band lines as plan section 5, and the card "It does this only while it runs on electricity."',['A Texas afternoon: 100 °F outside, 75 °F inside.','Open a window. Which way will heat flow?','Leave a window open: heat flows in on its own. The room warms.',
    'Close it and switch the air conditioner on. Where does the heat go?','It moves heat out of the cool house, into hotter air.','It does this only while it runs on electricity.'].every(t=>has('s03',t)));
  const RV13=[['Thermal energy','The energy of particle motion. Temperature tracks its average.'],['Heat','Thermal energy on the move, because temperatures differ.'],['Units','1 cal = 4.184 J. 1 Cal = 1,000 cal.'],
    ['Equilibrium','Heat flows until temperatures are equal.'],['First law','What a system loses, its surroundings gain.']];
  const s13=slideFR('s13');
  ok(`slide 13: the review table's five rows, one per press from frame 2, beside the blocks (${RV13.map(r=>r[0]).join(', ')}), then the thread "Heat flows on its own from hot to cold." in the picture's place`,
    RV13.every(([a,b],i)=>s13.findIndex(x=>x.text.includes(a+' '+b))===i+2)&&s13[7].text.includes('Heat flows on its own from hot to cold.')&&!s13[7].hosts.some(h=>h.shown)&&s13[6].hosts.some(h=>h.shown),s13.map(x=>x.text.slice(0,200)));
  const W14=[['Heat or temperature: which is energy on the move?','Heat: energy moving because two temperatures differ.'],["A thermometer's reading holds steady. What does that tell you?",'It is at the temperature of what it touches.'],
    ['1 Cal = how many kJ?','4.184 kJ: 1,000 cal × 4.184 J per cal = 4,184 J.']];
  const s14=slideFR('s14');
  ok('slide 14: the three questions on frame 0, the 90 s timer with "Answer in your notebook.", its three frames and bank on frame 1, then one answer per press',
    W14.every(([q])=>s14[0].text.includes(q))&&s14[1].timer===90&&s14[1].text.includes('Answer in your notebook.')&&['____ is energy on the move.','A steady reading means the two are at one ____.','1 Cal = ____ kJ.'].every(t=>has('s14',t))
    &&['heat','temperature','4.184','1,000','thermal energy'].every(b=>DT[13].includes(b))&&W14.every(([,a],i)=>s14[i+2]&&s14[i+2].text.includes(a)&&!s14[i+1].text.includes(a)),s14.map(x=>x.text.slice(0,300)));
  const S18=['Find the heat removed and the electrical energy.','Released outdoors = removed indoors + electrical energy.','Check: more heat leaves than was removed.',
    'The model unit removes 9.0 kJ and uses 3.0 kJ. How much heat leaves outdoors?','Released = 9.0 kJ + 3.0 kJ','= 12.0 kJ released outdoors','Check: more leaves than was removed: the electrical energy too.',
    'In one hour, a unit removes 36,000 kJ and uses 12,000 kJ. How much heat does it release outdoors?','Released = 36,000 kJ + 12,000 kJ','= 48,000 kJ released outdoors',
    'A unit releases 20.0 kJ outdoors and uses 5.0 kJ. How much heat did it remove from the house?','Removed = released − ____.','Removed = 20.0 kJ − ____ = ____ kJ.','Removed = 20.0 kJ − 5.0 kJ = 15.0 kJ.','Check: 15.0 kJ + 5.0 kJ = 20.0 kJ.'];
  const s18=slideFR('s18'),yd=s18.findIndex(x=>x.timer===240),st18=s18.map(x=>(x.hosts.find(h=>h.id==='s18-sim')||{}).stage);
  ok(`slide 18: the steps card, the I do (we7), the we do (we8) and the you do (we9) as plan section 5, the 240 s timer on frame ${yd} with its two frames, then the answer; the picture's stages ${st18.join(', ')}; the released bar fills on the step that says it`,
    S18.every(t=>has('s18',t))&&yd===9&&eq(st18,['ido','ido','ido','ido/ans','ido/ans','wedo','wedo','wedo/ans','youdo','youdo','youdo/ans'])&&s18[3].text.includes('= 12.0 kJ released outdoors')&&!s18[2].text.includes('12.0 kJ released')
    &&s18[7].text.includes('48,000 kJ released')&&s18[10].text.includes('15.0 kJ.')&&!s18[9].text.includes('= 15.0'),S18.filter(t=>!has('s18',t)));
  const s20=DT[19];
  ok('slide 20: the routine, Think 30 s, Talk 60 s, Write 90 s, Self-check, Compare, as 7.1, the self-check line the plan\'s "Did you say which way energy moves, and where it ends?" (its "the" cut for the 35-word budget)',
    ['Each checkpoint uses five steps.','Think · 30 s','alone, no talking','Talk · 60 s','tell your partner, then listen','Write · 90 s','use the sentence frames','Self-check','Did you say which way energy moves, and where it ends?','Compare','read the sample and fix one line'].every(t=>s20.includes(t)),s20);
  const CPX=[['s21','A cook reads a thermometer the moment it touches the soup. Explain the error.',['A thermometer reads its own ____.','Heat flows into it until the two reach ____.','So the cook waits until the reading is ____.'],
      ['temperature','thermal equilibrium','steady','cold','hotter'],'A thermometer reads its own temperature. Heat flows into it until the two reach thermal equilibrium. So the cook waits until the reading is steady.'],
    ['s22',"A student says a car engine uses up most of its fuel's energy. Explain the error.",['Energy is never ____ or destroyed.','About 12 to 30% of the fuel energy ____ the car.','The rest becomes ____ energy in the engine, exhaust and air.'],
      ['created','moves','thermal','used up','electrical'],'Energy is never created or destroyed. About 12 to 30% of the fuel energy moves the car. The rest becomes thermal energy in the engine, exhaust and air.'],
    ['s23','A student leaves the fridge door open to cool the kitchen. Explain the error.',['The fridge removes heat from the kitchen air in ____.','Its coils release that heat into the same ____.','They add the ____ energy too, so the kitchen warms.'],
      ['front','kitchen','electrical','outdoors','cold'],'The fridge removes heat from the kitchen air in front. Its coils release that heat into the same kitchen. They add the electrical energy too, so the kitchen warms.']];
  CPX.forEach(([sid,pr,frs,bank,sample],i)=>{const R=slideFR(sid),tm=R.map(x=>x.timer).filter(Boolean);
    ok(`slide ${sn(sid)} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; timers ${tm.join(', ')} s (30, 60, 90); the sample only on the last frame; the full criteria in the notes`,
      has(sid,pr)&&frs.every(t=>has(sid,t))&&bank.every(b=>DT[sidx(sid)].includes(b))&&has(sid,sample)&&eq(tm,[30,60,90])&&R.findIndex(x=>x.text.includes(sents(sample).slice(-1)[0]))===R.length-1&&/criteria in full/.test(notesOf(sidx(sid))),
      {missing:frs.concat([pr,sample]).filter(t=>!has(sid,t)),tm})});
  const ST24=['On its own, heat flows ____.','An air conditioner can move heat out of a cool house because ____.','The heat its outdoor unit releases is more than the heat it removes, because ____.','No air conditioner or engine can ____.'];
  const SA24=['On its own, heat flows from hot to cold.','An air conditioner moves heat out because it uses electrical energy.','Its outdoor unit releases more heat, because the electrical energy ends as heat too.','No air conditioner or engine can work without releasing heat.'];
  const BANK24=['heat','temperature','thermal energy','system','surroundings','electrical energy','first law','second law','conserved','joule'];
  const t24=s24.map(x=>x.timer).filter(Boolean),sa1=s24.findIndex(x=>x.text.includes(SA24[0])),sa2=s24.findIndex(x=>x.text.includes(SA24[2]));
  ok(`slide 24: the four CER starters ending in "____" and the reading's ten-word bank, the driving question on screen throughout the ticket, a 180 s timer (${t24.join(', ')}), then the plan's four-sentence sample in two presses (frames ${sa1}, ${sa2}; the 35-word budget)`,
    ST24.every(t=>has('s24',t))&&BANK24.every(b=>DT[23].includes(b))&&eq(t24,[180])&&sa1===4&&sa2===5&&s24[4].text.includes(SA24[1])&&s24[5].text.includes(SA24[3])&&!s24[5].text.includes(SA24[0])
    &&s24.slice(3).every(x=>DQ.every(q=>x.text.includes(q))),{missing:ST24.concat(SA24).filter(t=>!has('s24',t))});
  /* item 5 (plan call 4): the rate slide's four review lines: each listed slide exists, carries the objective in its footer reference,
     and lies in that objective's list of plan section 5's alignment paragraph (10.1.1 6 to 9; 10.1.2 10; 10.1.3 11, 12; 10.1.4 15 to 19) */
  const T=await page.evaluate(()=>({ids:Deck.slides.map(S=>S.id),periods:Deck.slides.map(S=>+S.el.dataset.period),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),
    cls:Deck.slides.map(S=>[...S.el.classList].filter(c=>c!=='slide'&&c!=='current').join(' ')),mins:Deck.slides.map(S=>S.frames.map(f=>f.t||0)),checks:Deck.slides.filter(S=>S.el.querySelector('.card.check[id$="-check"]')).map(S=>S.id),
    slots:Deck.slides.map(S=>!!S.el.querySelector('.timer')),ell:Deck.slides.filter(S=>/…/.test(S.el.textContent)).map(S=>S.id)}));
  const ALIGN={'10.1.1':[6,7,8,9],'10.1.2':[10],'10.1.3':[11,12],'10.1.4':[15,16,17,18,19]};
  const rng=t=>{const out=[];t.replace(/ and /g,', ').split(/\s*,\s*/).forEach(x=>{const m=x.match(/^(\d+) to (\d+)$/);if(m){for(let k=+m[1];k<=+m[2];k++)out.push(k)}else if(/^\d+$/.test(x))out.push(+x)});return out};
  const RL=[...DT[24].matchAll(/(10\.1\.\d)[^R]*?Review: slides? ([0-9 ,andto]+?)(?= 10\.1\.\d|\s*$|\s+Review)/g)].map(m=>({ob:m[1],nums:rng(m[2].trim())}));
  const RLV=RL.map(r=>({...r,ok:r.nums.length>0&&r.nums.every(k=>T.refs[k-1]&&T.refs[k-1].includes('§'+r.ob))&&eq(r.nums,ALIGN[r.ob])}));
  ok(`the rate slide's four review lines (plan call 4; xcheck reads only the last for a two-digit unit): ${RLV.map(r=>r.ob+' slides '+r.nums.join(', ')+(r.ok?'':' (NOT OK)')).join('; ')}; each slide exists, carries the objective in its footer reference, and lies in that objective's list`,
    RLV.length===4&&RLV.every(r=>r.ok)&&eq(RLV.map(r=>r.ob),['10.1.1','10.1.2','10.1.3','10.1.4']),RLV);
  const ICAN=[['10.1.1','tell heat, temperature and thermal energy apart. Name the system; change units.'],['10.1.2','explain thermal equilibrium and why thermometers work.'],
    ['10.1.3','account for every joule a system releases.'],['10.1.4','explain the second and third laws: heat, engines, 0 K.']];
  ok('slides 5 and 25: the four "I can" lines (cut to the 35-word budget, as the report lists); slide 25\'s fingers 1 to 3 and its review lines',
    ICAN.every(([o,t])=>DT[4].includes(o)&&DT[4].includes(t)&&DT[24].includes(o)&&DT[24].includes(t))&&['1 finger: not yet','2 fingers: almost','3 fingers: I can teach it'].every(t=>DT[24].includes(t)),{s5:DT[4].slice(0,400),s25:DT[24]});
  ok('slide 26: three mission cards, Heat or temperature? (5 cases), Which law? (5 cases), Follow the energy (5 cases), each the page\'s mission title; the line "Next: Lesson 10.2 asks why the same heat warms some substances more than others."',
    ['Heat or temperature?','Which law?','Follow the energy','5 cases','Next: Lesson 10.2 asks why the same heat warms some substances more than others.'].every(t=>DT[25].includes(t))&&
    Object.values(F.LIVE.missions.tabs).every(m=>DT[25].includes(m.title)),DT[25]);
  /* slide 5: the cognates and meanings against the page's glossary (the meaning cut: most of its content words the glossary's), the four
     laws' Spanish names, the legend's five entries word for word (B5) */
  const GL={};Object.entries(F.LIVE.gloss).forEach(([k,v])=>GL[k.toLowerCase()]={d:v[0],es:v[1]});
  const WC=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(c=>({term:(c.querySelector('.t')||{textContent:''}).textContent.trim(),es:(c.querySelector('.es')||{textContent:''}).textContent.trim(),
    mean:(c.querySelector('.m')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim()})));
  const WP=[['heat','calor','Energy that moves because two temperatures differ.'],['temperature','temperatura','How hot or cold a sample is.'],['thermal energy','energía térmica',"The energy of the particles' random motion."],
    ['system','sistema','The part being studied.'],['surroundings','alrededores','Everything else that can exchange energy with the system.'],['thermal equilibrium','equilibrio térmico','One temperature, so no net heat flows.'],
    ['joule','julio','The SI unit of energy, J.'],['calorie','caloría','Exactly 4.184 J. A food Calorie is 1,000 calories.']];
  const cw=t=>t.toLowerCase().replace(/[^a-z0-9.' ]/g,' ').split(/\s+/).filter(w=>w.length>3);
  const WCV=WP.map(([t,es,m],i)=>{const c=WC[i]||{},g=GL[t],gw=g?cw(g.d):[],mw=cw(m),share=mw.length?mw.filter(w=>gw.some(x=>x.startsWith(w.slice(0,5)))).length/mw.length:0;
    return {t,card:c,ok:c.term===t&&c.es===es&&c.mean===m&&!!g&&g.es===es&&share>=.5&&sents(m).every(s=>words(s)<=14),glossEs:g&&g.es,share:+share.toFixed(2)}});
  ok(`slide 5: eight word cards, term, Spanish and meaning as plan section 5 prints them, each Spanish term the page's glossary's, each meaning cut from the glossary's (shared content words: ${WCV.map(w=>w.t+' '+w.share).join(', ')})`,
    WC.length===8&&WCV.every(w=>w.ok),WCV.filter(w=>!w.ok));
  const LW=await page.evaluate(()=>[...document.querySelectorAll('#s05 .lawl li')].map(li=>[li.querySelector('.ln').textContent.trim(),li.querySelector('.es').textContent.trim()]));
  const LF=await page.evaluate(()=>(document.querySelector('#s05 .lawf')||{textContent:''}).textContent.trim());
  ok(`slide 5: the four laws and their Spanish names, the glossary's with "${LF}" once under them, as plan section 5's band (${LW.map(l=>l.join(' = ')).join('; ')})`,LW.length===4&&LF==='de la termodinámica'&&LW.every(([en,es])=>GL[en+' of thermodynamics']&&GL[en+' of thermodynamics'].es===es+' '+LF),LW);
  const LG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()}));
  const LGS=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span svg')].map(s=>[...s.querySelectorAll('[class]')].map(e=>e.getAttribute('class')).join(' ')));
  ok(`slide 5 the Unit 10 legend: five entries word for word ("${LG.join('", "')}"), their swatches a --heat arrow, a --temp thermometer chip, an --e bar with three dots, an --elec arrow, a --chem bar`,
    eq(LG,['heat (q): energy on the move','temperature (T)','thermal energy (particle motion)','electrical energy','chemical energy (fuel, food)'])&&/f-heat/.test(LGS[0])&&/k-temp/.test(LGS[1])&&/f-temp/.test(LGS[1])
    &&(LGS[2].match(/f-e\b/g)||[]).length===4&&/f-elec/.test(LGS[3])&&/f-chem/.test(LGS[4]),{LG,LGS});

  /* 8. B6: the captions stage by stage: the frame's caption row (or the hook's and launch's band line) is the plan section 5 line quoted
     beside the stage; the canvas captions are section 4's (facts.js STAGES, capOK, above) */
  const STAGECAP={'s02:still':'A hot pan cools on the counter. Iced tea sits out in August.','s02:later':'Both end at the temperature of the air around them.','s02:never':'No one has ever seen that happen.',
    's03:day':'A Texas afternoon: 100 °F outside, 75 °F inside.','s03:open':'Leave a window open: heat flows in on its own. The room warms.','s03:on':'It moves heat out of the cool house, into hotter air.',
    's06:still':'A mug of coffee at 80 °C. A bathtub of water at 40 °C.','s06:inside':"Close up: the coffee's particles move a little faster on average.",'s06:count':'But the tub holds hundreds of times as much water.','s06:energy':'So the cooler tub holds far more thermal energy.',
    's07:apart':'Two iron blocks: A at 80 °C, B at 20 °C.','s07:touch':'Now they touch. Nothing else is added.','s07:flow':'Heat flows from A to B. The arrow thins as the temperatures draw together.',
    's08:still':'Salt dissolves in a cup of water. The water gets slightly colder.','s08:system':'The system: the dissolving salt.','s08:surr':'The surroundings: the water, the cup and the air.','s08:heat':"Heat flows from the water into the system. The water's drop shows it.",
    's09:label':"A granola bar's label lists 190 Calories.",'s09:kJ':'190 Calories is about 795 kJ of food energy.','s09:drink':'A sports drink label lists 80 Calories.',
    's10:equal':'A and B reach one temperature: 50 °C.','s10:both':'Yes, both ways, equally. No net heat flows.','s10:probe/still':'A small thermometer at room temperature touches B.','s10:probe':'Its reading climbs, then holds at 50 °C.','s10:probeA':'Moved to A, it reads 50 °C too: A and B are in equilibrium.',
    's11:car/still':"On a short drive, a car's fuel releases 500 kJ.",'s11:car/split':'100 kJ reaches the wheels. 400 kJ warms the engine, exhaust and air.','s11:car/sum':'100 kJ + 400 kJ = 500 kJ: nothing lost, nothing made.',
    's12:hw/still':'A hand warmer in a pocket releases 6.0 kJ.','s12:hw/hands':'Your hands take in 3.8 kJ.','s12:hw/rest':'2.2 kJ went into the pocket and the air.',
    's15:off/still':'The air conditioner is off. 100 °F outside, 75 °F inside.','s15:off':'Heat leaks in through the walls and windows. The house warms.',
    's16:still':'An engine burns fuel to move a car.','s16:run':'Some heat becomes work. The rest must flow on to the cooler air.','s16:better':'Better design cuts friction and waste. Some heat must still leave.',
    's17:on':'The unit moves heat from the cool house to the hot outdoors.','s17:acct':'A model unit: 3 J removed for each 1 J of electrical energy.',
    's19:top':'Temperatures in kelvins. Each gridline is one tenth of the one above.','s19:cold':'Dry ice and liquid nitrogen: colder, and still far from zero.','s19:record':'An effective 38 pK: 38 trillionths of a kelvin.','s19:never':'0 K would lie infinitely far down this scale.'};
  const CAPF=Object.entries(STAGECAP).map(([k,want])=>{const [sid,st]=k.split(':'),x=slideFR(sid).find(r=>r.hosts.some(h=>h.shown&&h.stage===st));return {k,want,got:x?x.rows.join(' | '):null,f:x&&x.f,ok:!!x&&x.rows.length===1&&nb(x.rows[0])===nb(want)}});
  const noRow=FR.filter(x=>x.rows.length&&!x.hosts.some(h=>h.shown)).map(x=>x.sid+' f'+x.f);
  ok(`B6: every stage's caption line under the picture is plan section 5's, on the stage's first frame (${CAPF.length} stage placements with a band; slides 13 and 18 have none: the picture's own canvas captions); no caption row on a frame with no picture`,CAPF.every(c=>c.ok)&&!noRow.length,{bad:CAPF.filter(c=>!c.ok),noRow});
  const capS=[...new Set(FR.flatMap(x=>x.rows))].map(t=>({t,w:Math.max(...sents(t).map(words))}));
  ok(`B6: the caption rows and band lines, 14 words or fewer a sentence (${capS.length} lines; longest ${Math.max(...capS.map(c=>c.w))})`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));

  /* 9. B10 notes */
  const where=rx=>NT.map((n,i)=>rx.test(notesOf(i))?i+1:null).filter(Boolean);
  const MW=[1,2,3,4,5,6].map(n=>({n,at:where(new RegExp('Misconception '+n+' \\(the lesson sheet\\)|misconception '+n+'\\b','i'))}));
  ok(`B10: the six misconceptions by their lesson-sheet numbers in the notes (${MW.map(x=>x.n+' on '+x.at.join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B10: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const SEC={s06:'§10.1.1, Heat, temperature and thermal energy',s07:'§10.1.1',s08:'§10.1.1, System, surroundings and units',s09:'§10.1.1, System, surroundings and units',s10:'§10.1.2, Thermal equilibrium: the zeroth law',
    s11:'§10.1.3, Energy is conserved: the first law',s12:'§10.1.3',s15:'§10.1.4, Heat flows downhill: the second law',s16:'§10.1.4',s17:'§10.1.4, The air conditioner',s19:'§10.1.4, No one reaches absolute zero: the third law'};
  ok(`B10: each concept slide's first note names its reading section (${Object.entries(SEC).map(([s,t])=>s+' "'+t+'"').join(', ')})`,Object.entries(SEC).every(([sid,t])=>NT[sidx(sid)].frames[0].startsWith(t)||NT[sidx(sid)].aside.startsWith(t)),
    Object.keys(SEC).map(s=>NT[sidx(s)].frames[0].slice(0,80)));
  const N0=notesOf(0);
  ok('B10: slide 1\'s notes hold the driving question in full, the pacing (period 1 slides 1 to 13, period 2 slides 14 to 26, then the missions), the unit\'s order and what 10.1 leaves out; slide 13\'s the period end; slide 26\'s the missions',
    N0.includes('How does an air conditioner push heat out of a cool house into the hotter air outside, and what does it cost?')&&/Period 1 is slides 1 to 13/.test(N0)&&/Period 2 is slides 14 to 26/.test(N0)&&/10\.5 thermochemical equations/.test(N0)&&/q = mcΔT is Lesson 10\.2/.test(N0)
    &&/Period 1 ends here|End of period 1/.test(notesOf(12))&&/missions fill the rest of period 2/.test(notesOf(25)));
  const CUT={s06:'A bathtub of water at 40 °C and a mug of coffee at 80 °C sit in the same room. Which statement is correct?',s08:'A spoonful of salt dissolves in a cup of water, and the water gets slightly colder. What is the system?',
    s11:"A car's fuel releases 800 kJ, and 25% of it moves the car. Which statement agrees with the first law?",s12:'Which reply uses the first law correctly?',s15:'Which way does heat flow through the walls of the house?',
    s16:'An inventor claims an engine that turns all the heat from its fuel into motion, releasing no heat at all. Which law rules it out?',s19:'What does the third law say about cooling it further?',s10:'What does the steady reading tell you?',s17:'Why does more heat leave outdoors than it removes?'};
  ok(`B10: the bank's (or the plan's) full stem in the notes wherever a check is cut (${Object.keys(CUT).join(', ')}); each wrong option's feedback in its answer frame's note`,Object.entries(CUT).every(([sid,t])=>notesOf(sidx(sid)).includes(t))&&
    Object.keys(RIGHT).every(sid=>{const R=slideFR(sid),af=R.findIndex(r=>r.ans);return af>=0&&/ is right: /.test(R[af].note)&&(R[af].note.match(/\b[ABC] \(/g)||[]).length===2}));
  /* minutes and budget */
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const per=T.mins.map(m=>m.reduce((a,b)=>a+b,0)),P1=per.slice(0,13).reduce((a,b)=>a+b,0),P2=per.slice(13).reduce((a,b)=>a+b,0);
  const PLM=[0.5,2.25,3.5,2.0,2.75,3.5,4.0,3.5,4.25,6.0,4.0,3.25,2.5,2.5,3.5,4.0,3.25,7.25,4.0,1.0,3.25,3.25,3.25,5.5,1.0,0.5];
  ok(`B8: the minutes per frame add to budget.json and to plan section 5's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (42.0 and 42.25, each 47 or less)`,
    per.every((m,i)=>Math.abs(m-PLM[i])<1e-9)&&Math.abs(P1-42)<1e-9&&Math.abs(P2-42.25)<1e-9&&T.ids.every((id,i)=>Math.abs(BUD[id]-per[i])<1e-9),{per,BUD});

  /* 10. reduced motion: Back restores exactly (every frame of an animation slide: Next then Back gives the same meta) */
  const BK=[];
  for(const x of FR){if(!x.hosts.some(h=>h.shown))continue;const nf=slideFR(x.sid).length;if(x.f>=nf-1)continue;
    const r=await page.evaluate(([s,f])=>{const pick=()=>[...Deck.slides[s].el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id].meta(),c=m.cur||{};return h.id+':'+Deck.sims[h.id].get()+':'+JSON.stringify(Object.assign({},c,{ops:undefined,items:undefined}))});
      Deck.go(s,f);const a=pick();Deck.go(s,f+1);Deck.go(s,f);const b=pick();return {same:JSON.stringify(a)===JSON.stringify(b)}},[x.s,x.f]);
    BK.push({at:x.sid+' f'+x.f,same:r.same})}
  ok(`reduced motion: Next then Back restores every animation's stage and drawn state exactly (${BK.length} frames)`,BK.every(b=>b.same),BK.filter(b=>!b.same));

  /* 11. ids, titles, templates, references, periods, checks, timers (item 7) */
  const PT_=[['t-cover','Energy, heat and the four laws','Reading §10.1'],['t-hook','A hot pan and iced tea','Reading §10.1.4 (everyday examples)'],['t-launch','A cool house on a 100 °F day','Reading §10.1 opener'],
    ['t-routine','Predict now','Reading §10.1 Before you read'],['t-words','Targets and words','Reading §10.1 Vocabulary'],['t-concept wide','A mug and a bathtub','Reading §10.1.1'],['t-concept wide','Two blocks in contact','Reading §10.1.1'],
    ['t-concept wide','System and surroundings','Reading §10.1.1'],['t-concept wide','Joules and Calories','Reading §10.1.1'],['t-concept wide','Thermal equilibrium: the zeroth law','Reading §10.1.2'],
    ['t-concept wide',"The first law: a car's fuel",'Reading §10.1.3'],['t-concept wide','Every joule accounted for','Reading §10.1.3'],['t-summary tfill','One picture: heat flows from hot to cold, and energy is kept','Reading §10.1 Review'],
    ['t-turn two','Warm-up','Reading §10.1.1 to §10.1.3'],['t-concept wide','Heat flows downhill: the second law','Reading §10.1.4'],['t-concept wide','No engine turns all its heat into work','Reading §10.1.4'],
    ['t-concept wide',"The air conditioner's account",'Reading §10.1.4'],['t-example',"The air conditioner's account: I do, we do, you do",'Reading §10.1.4'],['t-concept wide','No one reaches absolute zero: the third law','Reading §10.1.4'],
    ['t-routine','Checkpoint routine','Objectives 10.1.2 to 10.1.4'],['t-routine','Checkpoint 1','Objective 10.1.2'],['t-routine','Checkpoint 2','Objective 10.1.3'],['t-routine','Checkpoint 3','Objective 10.1.4'],
    ['t-routine t-exit','Predictions and exit ticket','Objectives 10.1.1 to 10.1.4'],['t-routine','Rate your learning','All objectives'],['t-summary tnext','Next','Missions 10.1']];
  const tplBad=PT_.map(([c,t,r],i)=>({i:i+1,c,t,r,got:{c:T.cls[i],t:T.titles[i],r:T.refs[i]}})).filter(x=>!x.c.split(' ').every(k=>x.got.c.split(' ').includes(k))||x.got.t!==x.t||x.got.r!==x.r);
  ok(`slides s01 to s26: templates, titles and references as plan section 5 (data-period 1 on slides 1 to 13, 2 on 14 to 26)`,!tplBad.length&&eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((_,i)=>i<13?1:2)),tplBad);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===10&&d.lesson===1);
  ok(`registry: built ${reg.built}, ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides; checks on ${T.checks.join(', ')}); markers and css as plan section 9`,
    reg.built===true&&T.checks.length===reg.checks&&reg.checks===11&&eq(T.checks,['s06','s07','s08','s09','s10','s11','s12','s15','s16','s17','s19'])&&eq(reg.periods,[[1,13],[14,26]])&&
    eq(reg.markers,['01-head-101','02-runtime','02b-shared','sims-101','slides-101'])&&reg.css==='css-101'&&reg.title==='Energy, Heat and the Four Laws Slides',{checks:T.checks});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s14:[90],s18:[240],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any slide',!T.ell.length,T.ell);
  ok('no console errors (reduced motion)',!errors.length,errors);
  await browser.close();

  /* 12. motion on: slide 7 pressed at the walk's pace; the flow play starts from rest when the rule card leaves and ends at 50 and 50 °C */
  const M=await L.open({theme});const mp=M.page;
  await mp.evaluate(()=>Deck.go(6,4));await new Promise(r=>setTimeout(r,600));
  const mt=()=>mp.evaluate(()=>{const c=(Deck.sims['s07-sim'].meta().cur)||{};return {stage:Deck.sims['s07-sim'].get(),chips:c.chips,arrowW:c.arrowW,blocks:c.blocks}});
  await mp.keyboard.press('PageDown');await new Promise(r=>setTimeout(r,150));const m1=await mt();await new Promise(r=>setTimeout(r,1000));const m2=await mt();await new Promise(r=>setTimeout(r,2600));const m3=await mt();
  ok(`motion on: slide 7's flow, entered from the rule card: at 150 ms the chips still read ${m1.chips&&m1.chips.join(', ')}, at 1.15 s ${m2.chips&&m2.chips.join(', ')} (the arrow ${m2.arrowW} px), at 3.75 s ${m3.chips&&m3.chips.join(', ')} with no arrow`,
    m1.stage==='flow'&&eq(m1.chips,['80'+NB+'°C','20'+NB+'°C'])&&!eq(m2.chips,m1.chips)&&eq(m3.chips,['50'+NB+'°C','50'+NB+'°C'])&&m3.arrowW==null,{m1,m2,m3});
  ok('no console errors (motion on)',!M.errors.length,M.errors);
  await M.browser.close();

  L.save('chem101-deck.json',{res,page:PD,arith:AR,numbers:NV,canvasSentences:CSV,captions:CAPF,covers,stages:SQ,back:BK,roles,checks:CQ,words35:W35,texts:{titles:T.titles,refs:T.refs}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem101 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);process.exitCode=n?1:0;
})();
