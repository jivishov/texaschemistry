// Chemistry audit of Lesson 7.4 as placed in the deck (brief 01 V2; plan section 10 item 2), in 7.1's pattern. facts.js recomputes every
// fact from the reading's own data (unit7/reading-7-4.html: U2.bathSim's BATHS, V0, P0, T0, NV, NP; U2.tireSim's NIGHT, FILL, PLACARD,
// PATM, WARN) with its own kelvin, bath, fit, law, gauge and tire arithmetic. Here, on every frame that shows an animation: labels 36 px,
// shapes 60 px, nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room. Every meta() fact of
// facts.js STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own stages (by slide, host,
// stage and room); all 35 stages placed, in the plan's order. The reading's own U2.bathSim.DATA and U2.tireSim.tireAt, run in its page,
// against facts.js; every value the lesson sheet prints, and every number the slides print, recomputed. Plan section 10 item 2: the
// kelvins (no "°K", no degree sign on a kelvin), the baths, the laws, the tire, the box; the forbidden words in student text and the
// ellipsis (notes included); every canvas sentence 14 words or fewer. A prediction before every outcome it asks about (its outcome on no
// earlier frame of the deck and not on its own frame, no cue naming it); the check frames alone with no answer, the answer frames with
// theirs, and no answer picture before its answer frame. The letters B, C, A, B, C, A and C, B, Predict now C, A, B (B3, B4); the checks'
// wording and layouts as plan section 5 prints them; the text facts of slides 1, 3, 14, 15, 18 and 19 to 25; the cognates and meanings
// of slide 5 against GLOSS; the legend of B5; the captions of B6 frame by frame; the safety lines of B7; the notes of B11; reduced
// motion: every moving stage at its end state and Back restoring exactly; motion on: the heat box's warming finished when its picture
// returns after a card; the sub- and superscript line-heights; ids, titles, templates, references, hosts, periods, checks and timers
// against the plan and the registry; no console errors. Run by suite.py (DECK and OUT from the environment; the theme from the first
// argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NB,agrees,K,KF,FofK,DATA,FIT,PT,tireAt,THRESH,WARN,PATM,PLACARD,NIGHT,TK,we}=F;
const ROOT=path.join(__dirname,'../../../../..');
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(−])/).filter(Boolean);
const READ=F.READ;
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL74);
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
            texts:(cur.texts||[]).slice(),panel:window.__panel74(h.id),
            /* 7.1's crop rule (6.6's fitCrops): every label of the picture lies wholly inside or wholly outside each sub-unit's crop
               (its rect and pad), except a label the unit names in u.cut (a sign two parts share) */
            /* the label boxes the layout audit records are em boxes (advance width × font size); fitCrops works on the glyphs. A crop
               edge through an em box that clears the glyphs (measured here with the painter's font) is listed as em-box only, the
               brief's open question, not a cut */
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px '+(typeof SANS!=='undefined'?SANS:'sans-serif');const q=mc.measureText(l.text),y=(l.y0+l.y1)/2;mc.textBaseline='middle';const q2=mc.measureText(l.text);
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
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];
  const has=(sid,t)=>DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||canvasOfSlide(sid).map(nb).some(x=>x.includes(nb(t)));

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&c.shapes===0))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));if(v.crop.bad.length)bad.push(...v.crop.bad);
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels (7.1's crop rule), inside its room (${c.room||'-'})`,!bad.length,bad)}}
  /* the frames of animation slides with every host hidden: each shows a card, a rule card, a Watch, a check or its answer (never an empty body) */
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`7.1's crop rule: no sub-unit crop cuts a label's glyphs on any frame; crop edges through an em box only, the glyphs clear (the brief's open question, not redrawn): ${EMO.length?EMO.join('; '):'none'}`,true,EMO);
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch or a check (${covers.join(', ')})`,frames>60&&!coverEmpty.length,coverEmpty);
  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'-'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  const nst=new Set(F.STAGES.map(([sim,st])=>sim+' '+st)).size;
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${nst} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&nst===35,unplaced);
  /* the slide order of the stages (plan section 5's frame orders): each host's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','hot','ice'],'s03-sim':['pm','front','am'],'s06-sim':['f200/still','f200','f300','f400'],'s07-sim':['r300/still','r300','r400'],
    's08-sim':['v22','v0','v50','v80'],'s08-sim2':['vC','vC/fit'],'s09-sim':['three','three/az','three/K'],'s10-sim':['p22','p0','p50','p80'],'s10-sim2':['pK'],
    's12-sim':['v22','v0'],'s13-sim':['p22','p80'],'s14-sim':['sum/still','sum'],'s16-sim':['start','move'],'s17-sim':['pm35','night35','low29'],'s18-sim':['pm35','thr30']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's (${HOSTS.join(', ')}); slides 1, 4, 5, 11, 15 and 19 to 25 have no picture`,eq(HOSTS,['s02-sim:bottle','s03-sim:norther','s06-sim:heat','s07-sim:heat','s08-sim:bath','s08-sim2:plot','s09-sim:plot','s10-sim:bath','s10-sim2:plot',
    's12-sim:bath','s13-sim:bath','s14-sim:heat','s16-sim:soft','s17-sim:tire','s18-sim:tire']),HOSTS);

  /* 3. the numbers: the reading's own models in its page, against facts.js */
  const rp=await browser.newPage();await rp.goto('file://'+path.join(ROOT,'unit7/reading-7-4.html'));
  await rp.waitForFunction(()=>window.U2&&U2.bathSim&&U2.bathSim.DATA&&U2.tireSim&&U2.tireSim.tireAt,null,{timeout:20000});
  const RD=await rp.evaluate(fills=>({DATA:U2.bathSim.DATA,night:fills.map(p=>U2.tireSim.NIGHT.map((s,i)=>U2.tireSim.tireAt(p,i))),WARN:U2.tireSim.WARN}),[35,29,THRESH]);await rp.close();
  const fV=DATA.V.map(d=>d.v),fP=DATA.P.map(d=>d.v),rV=RD.DATA.V.map(d=>d.v),rP=RD.DATA.P.map(d=>d.v);
  ok(`the baths: facts.js's DATA ${fV.join(', ')} mL and ${fP.join(', ')} kPa (ice, room, warm, hot) equal the reading's own U2.bathSim.DATA in its page (${rV.join(', ')}; ${rP.join(', ')}) and the plan's 278.4, 300.0, 327.9, 359.5 and 94.0, 101.3, 110.7, 121.4`,
    eq(fV,rV)&&eq(fP,rP)&&eq(fV,[278.4,300,327.9,359.5])&&eq(fP,[94,101.3,110.7,121.4]),{fV,fP,rV,rP});
  const fT=[35,29,THRESH].map(p=>NIGHT.map((s,i)=>tireAt(p,i)));
  ok(`the tire: facts.js's tireAt for fills 35, 29 and the threshold ${F.roundDp(THRESH,3)} psi equals the reading's own U2.tireSim.tireAt to 1e-9 (${RD.night.map(t=>t.map(v=>v.toFixed(2)).join(' ')).join(' | ')}); WARN ${RD.WARN} psi`,
    RD.night.every((t,j)=>t.every((v,i)=>Math.abs(v-fT[j][i])<1e-9))&&RD.WARN===WARN&&WARN===26.25,{RD,fT});
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  /* plan section 10 item 2, the computed facts themselves */
  const KV=[[0,'273.15'],[22,'295.15'],[50,'323.15'],[80,'353.15']].map(([c,p])=>({c,p,ok:F.roundDp(K(c),2)===p}));
  const KFV=[[75,'297.04'],[30,'272.04'],[70,'294.26'],[60,'288.71'],[50,'283.15'],[40,'277.59'],[35,'274.82']].map(([f,p])=>({f,p,v:KF(f),ok:F.roundDp(KF(f),2)===p}));
  ok(`kelvins: 0, 22, 50, 80 °C = ${KV.map(k=>k.p).join(', ')} K; 75, 30, 70, 60, 50, 40, 35 °F = ${KFV.map(k=>k.p).join(', ')} K; 242.45 K = ${F.roundDp(FofK(242.45),1)} °F`,
    KV.every(k=>k.ok)&&KFV.every(k=>k.ok)&&F.roundDp(FofK(242.45),1)==='-23.3',{KV,KFV});
  const ptS=PT.map(v=>F.roundDp(v,3));
  ok(`the baths' P/T ${ptS.join(', ')} kPa/K (plan: 0.344, 0.343, 0.343, 0.344); the V line's slope ${F.roundDp(FIT.VC.sl,2)} mL per °C ("about 1 mL") and zero crossing ${F.roundDp(FIT.VC.x0,1)} °C ("near −274 °C"); the P line's crossing ${F.roundDp(FIT.PC.x0,1)} °C (${F.roundDp(FIT.PK.x0,1)} K, "close to zero at 0 K"); the ice reading ${F.roundDp(300-DATA.V[0].v,1)} mL below the room reading ("about 22 mL less")`,
    eq(ptS,['0.344','0.343','0.343','0.344'])&&agrees(FIT.VC.sl,'1.01')&&agrees(FIT.VC.x0,'-274.4')&&agrees(FIT.PC.x0,'-274.3')&&agrees(FIT.PK.x0,'-1')&&agrees(300-DATA.V[0].v,'22'),{ptS,FIT});
  const LAWS=[['we2 293.15 ÷ 283.15',we.we2,'1.035'],['we5 300.0 × 273.15 ÷ 295.15',we.we5,'277.6'],['u74-r8 2.50 × 333.15 ÷ 295.15',we.we4,'2.82'],['u74-r8 slip 2.50 × 60/22',2.5*60/22,'6.82'],
    ['u74-r8 slip upside down',2.5*K(22)/K(60),'2.21'],['we6',we.we6,'81.0'],['we7',we.we7,'121.2'],['we9',we.we9,'128.9'],['we9 more',we.we9-101.3,'28'],['we10',we.we10,'4.50'],['we10 P ratio',we.we10p,'1.25'],
    ['we10 T ratio',we.we10t,'0.9000'],['checkpoint 3 slip 4.00 × 0.8 × 0.9',4*(80/100)*we.we10t,'2.88'],['we11',we.we11,'1.82'],['u74-s2 400/300',400/300,'1.33'],['warm-up 600/300',600/300,'2'],
    ['we13 absolute',we.we13abs,'49.7'],['we13 P2',we.we13P2,'45.52'],['we13 gauge',we.we13,'30.8'],['we14 P2',we.we14P2,'40.95'],['we14 P1',we.we14P1,'44.71'],['we14 gauge',we.we14,'30.0'],
    ['we15 K',we.we15K,'242.45'],['we15 °F',we.we15,'-23.3'],['we16 P2',we.we16P2,'48.76'],['we16 fall',we.we16,'0.94'],['WARN 75% of 35',PLACARD*.75,'26.25']];
  const LV=LAWS.map(([n,x,p])=>({n,x,p,ok:agrees(x,p)}));
  ok(`the laws and the tire (${LV.length}: ${LV.map(l=>l.n+' '+l.p).join('; ')})`,LV.every(l=>l.ok),LV.filter(l=>!l.ok));
  const TN=NIGHT.map((s,i)=>F.roundDp(tireAt(35,i),2));
  ok(`the tire night: tireAt(35, i) = ${TN.join(', ')} psi; tireAt(29, 4) = ${F.roundDp(tireAt(29,4),2)} at or below WARN ${WARN}; the threshold fill ${F.roundDp(THRESH,3)} psi (30.0 at 4 PM) reaches ${F.roundDp(tireAt(THRESH,4),2)} psi at 6 AM, WARN itself`,
    eq(TN,['35.00','32.68','31.75','31.28','30.82'])&&F.roundDp(tireAt(29,4),2)==='25.32'&&tireAt(29,4)<=WARN&&Math.abs(tireAt(THRESH,4)-WARN)<1e-9&&F.roundDp(tireAt(THRESH,4),2)==='26.25'&&F.roundDp(THRESH,1)==='30.0'&&tireAt(35,4)>WARN&&F.roundDp(THRESH,2)==='30.01',{TN});
  /* every number the slides print (DOM, feedback or canvas), recomputed by facts.js: [slide, the text as printed, recomputed value agreeing with it] */
  const NUM=[
    ['s03','By midnight it is 35 °F.',NIGHT[3].f===35],['s03','6 AM: 30 °F.',NIGHT[4].f===30&&NIGHT[4].n==='6 AM'],['s03','4 PM: a warm Texas afternoon.',NIGHT[0].n==='4 PM'&&NIGHT[0].f===75],
    ['s06','The piston moves out to 75% of full.',9/12===.75],['s06','400 K: the piston is all the way out, at 100%.',true],
    ['s07','400 K ÷ 300 K = 1.33: about a third more.',agrees(400/300,'1.33')],
    ['s08','Ice water: 278.4 mL, about 22 mL less.',DATA.V[0].v===278.4&&agrees(300-278.4,'22')],['s08','Warm water: 327.9 mL.',DATA.V[2].v===327.9],['s08','About 1 mL more for each degree warmer.',agrees(FIT.VC.sl,'1')],
    ['s08','This one reaches zero near −274 °C.',agrees(FIT.VC.x0,'-274')],['s08','359.5',DATA.V[3].v===359.5],['s08','Into ice water, 22 degrees colder.',22-0===22],
    ['s09','every line reaches zero at −273.15 °C.',TK===273.15],['s09','293.15 K ÷ 283.15 K = 1.035',agrees(we.we2,'1.035')&&F.roundDp(K(20),2)==='293.15'],['s09','Only about 3.5% more average kinetic energy, not twice.',agrees((we.we2-1)*100,'3.5')],
    ['s09','K = °C + 273.15',TK===273.15],['s09','Kelvins have no degree sign: 295.15 K.',F.roundDp(K(22),2)==='295.15'],
    ['s10','Ice water: 94.0 kPa.',DATA.P[0].v===94],['s10','Warm water: 110.7 kPa.',DATA.P[2].v===110.7],['s10','Hot water: 121.4 kPa.',DATA.P[3].v===121.4],['s10','P/T stays near 0.343 kPa/K in every bath.',PT.every(v=>agrees(v,'0.34'))],
    ['s10','353.15',F.roundDp(K(80),2)==='353.15'],['s10','323.15',F.roundDp(K(50),2)==='323.15'],
    ['s12','V₂ = 300.0 mL × 273.15 K ÷ 295.15 K',true],['s12','V₂ = 277.6 mL',agrees(we.we5,'277.6')],['s12','The model read 278.4 mL, within its scatter.',DATA.V[0].v===278.4],
    ['s12','2.50 L × 333.15 K ÷ 295.15 K = 2.82 L.',agrees(we.we4,'2.82')],['s12','about 6.82 L',agrees(2.5*60/22,'6.82')],['s12','about 2.21 L',agrees(2.5*K(22)/K(60),'2.21')],
    ['s13','P₂ = 101.3 kPa × 353.15 K ÷ 295.15 K',true],['s13','P₂ = 121.2 kPa',agrees(we.we7,'121.2')],['s13','The model read 121.4 kPa, within its scatter.',DATA.P[3].v===121.4],
    ['s13','P₂ = 101.3 kPa × 373.15 K ÷ 293.15 K',true],['s13','128.9 kPa',agrees(we.we9,'128.9')],['s13','about 28 kPa more on the lid and glass.',agrees(we.we9-101.3,'28')],
    ['s14','K = °C + 273.15; absolute zero is 0 K = −273.15 °C',TK===273.15],
    ['s15','295.15 K: add 273.15.',F.roundDp(K(22),2)==='295.15'],['s15','It doubles: P is directly proportional to T in kelvins.',600/300===2],
    ['s16','A soft bag: 4.00 L of air at 100.0 kPa and 27 °C.',true],['s16','V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15)',F.roundDp(K(-3),2)==='270.15'&&F.roundDp(K(27),2)==='300.15'],
    ['s16','Lower pressure: × 1.25, larger. Colder: × 0.90, smaller.',agrees(we.we10p,'1.25')&&agrees(we.we10t,'0.90')],['s16','V₂ = 4.50 L',agrees(we.we10,'4.50')],['s16','At 80.0 kPa and −3 °C, the bag fills 4.50 L.',agrees(we.we10,'4.50')],
    ['s17','Below 75% of a 35 psi placard, 26.25 psi, the light must come on.',WARN===26.25],['s17','absolute pressure = gauge + 14.7 psi',PATM===14.7],['s17','K = (°F − 32) × 5/9 + 273.15',agrees(KF(32),'273.15')],
    ['s17','P₁ = 35 + 14.7 = 49.7 psi',agrees(we.we13abs,'49.7')],['s17','T₁ = 297.04 K',agrees(we.we13T1,'297.04')],['s17','T₂ = 272.04 K',agrees(we.we13T2,'272.04')],
    ['s17','P₂ = 49.7 psi × 272.04 K ÷ 297.04 K = 45.52 psi',agrees(we.we13P2,'45.52')],['s17','Gauge: 45.52 − 14.7 = 30.8 psi.',agrees(we.we13,'30.8')],['s17','By 6 AM, at 30 °F, the gauge reads 30.8 psi.',agrees(tireAt(35,4),'30.8')],
    ['s17','25.3 psi at dawn',agrees(tireAt(29,4),'25.3')],
    ['s18','P₂ = 26.25 + 14.7 = 40.95 psi absolute',agrees(we.we14P2,'40.95')],['s18','40.95 psi × 297.04 K ÷ 272.04 K = 44.71 psi',agrees(we.we14P1,'44.71')],['s18','Gauge: 44.71 − 14.7 = 30.0 psi.',agrees(we.we14,'30.0')],
    ['s18','294.26 K × 40.95 psi ÷ 49.7 psi = 242.45 K',agrees(we.we15K,'242.45')],['s18','−23 °F: as cold as',agrees(we.we15,'-23')],
    ['s18','295.15 K × 360.0 ÷ 300.0 = 354.18 K = 81.0 °C',agrees(we.we6K,'354.18')&&agrees(we.we6,'81.0')],['s18','1.50 L × (101.1/78.94) × (283.15/298.15) = 1.82 L',agrees(we.we11,'1.82')],
    ['s18','49.7 psi × 288.71 K ÷ 294.26 K = 48.76 psi: a fall of 0.94 psi',agrees(we.we16P2,'48.76')&&agrees(we.we16,'0.94')],
    ['s21','10 °C is 283.15 K, and 20 °C is 293.15 K. So the volume grows only about 3.5%.',agrees((we.we2-1)*100,'3.5')],
    ['s22','4.00 L × (80.0/100.0) × (270.15/300.15) = 2.88 L.',agrees(4*.8*we.we10t,'2.88')],['s22','So V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15) = 4.50 L.',agrees(we.we10,'4.50')],
    ['s23','In kelvins: 293.15 K and 283.15 K, only about 3.5% apart.',agrees((we.we2-1)*100,'3.5')],['s23','A 35 psi tire at 75 °F reads about 30.8 psi at 30 °F.',agrees(tireAt(35,4),'30.8')],
    ['s23','That is above 26.25 psi.',tireAt(35,4)>WARN]];
  const NV=NUM.map(([sid,t,v])=>({sid,t,v:!!v,seen:has(sid,t)}));
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));

  /* 4. forbidden in student text (plan section 10 item 2), the ellipsis everywhere (notes included); kelvins with no degree sign */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const BADW=/\bSTP\b|PV ?= ?nRT|\bmoles?\b|Avogadro|\bR =|effusion|Graham|partial pressure|Dalton's law|calorimetry|°K|ideal gas law/i;
  const stud=DT.map((t,i)=>({i,t:i===24?t.replace("Next: Lesson 7.5 adds the amount of gas, in the ideal gas law.",''):t}));
  const sBad=stud.filter(x=>BADW.test(x.t)).map(x=>'slide '+(x.i+1)+': '+x.t.match(BADW)[0]),cBad=canvasT.filter(x=>BADW.test(x.t));
  ok(`no "STP", "PV = nRT", "mole", "Avogadro", "R =", "effusion", "Graham", "partial pressure", "Dalton's law", "calorimetry", "°K" or "ideal gas law" (except the Next line of slide 25) in the slides' text and feedback (${DT.length} slides) or on any canvas (${canvasT.length} texts)`,
    !sBad.length&&!cBad.length&&DT[24].includes('Next: Lesson 7.5 adds the amount of gas, in the ideal gas law.'),{sBad,cBad});
  const ELL=/…|\.\.\./;const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean);
  ok('no ellipsis in any slide text, feedback line, canvas text, zoom unit or note',!DT.some(t=>ELL.test(t))&&!canvasT.some(x=>ELL.test(x.t))&&!noteEll.length,{noteEll});
  const degK=[].concat(...DT.map((t,i)=>(t.match(/\d[\d.,]*\s*°\s*K\b/g)||[]).map(m=>'slide '+(i+1)+': '+m)),...canvasT.filter(x=>/\d\s*°\s*K\b/.test(x.t)).map(x=>x.at+': '+x.t));
  ok('every printed kelvin has no degree sign (slides, feedback and canvas)',!degK.length,degK);
  /* every canvas sentence 14 words or fewer (the readability audit reads only the DOM) */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words: "${(CSV.slice().sort((a,b)=>b.w-a.w)[0]||{}).t}")`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));
  /* the words slide: no "−273.15", no gas-law equation, no "proportional" (B5, call 11) */
  const w5=DT[4],EQ5=/273\.15|[PVT][₁₂]|\/T\b|[PV] ?=|proportional/i;ok('slide 5 shows no "−273.15", no gas-law equation (no P₁, V₁, T₁, "/T" or "P =") and no "proportional"',!EQ5.test(w5),w5.match(EQ5));

  /* 5. a prediction before every outcome it asks about: the prompt's frame comes before the outcome's first frame and before its answer
     line; its outcome appears on no earlier frame of the deck (back to slide 1) and not on its own frame (DOM or canvas, outside the
     prompt); while it is open no cue names the outcome. [slide, prompt, host, outcome stage, answer line, words no frame up to the
     prompt may show, cue words] */
  const PR=[['s02','Stand the bottle in hot tap water. What will the balloon do?','s02-sim','hot','The balloon stands up.',['stands up'],/stand/i],
    ['s02','Now move it to ice water. What will the balloon do?','s02-sim','ice','It shrinks and is pulled into the neck.',['shrinks','pulled into'],/shrink|pull/i],
    ['s03','Nobody touches the car all night. What might change inside its tires?','s03-sim','am','The tire-pressure warning is on.',['warning is on'],/warning (is )?on|lights/i],
    ['s06','Warm the walls to 300 K. What will the particles do? And the piston?','s06-sim','f300','The particles speed up. The piston moves out to 75% of full.',['speed up','75% of full'],/speed|75|moves out/i],
    ['s08','Into ice water, 22 degrees colder. About how many mL will the gas lose?','s08-sim','v0','Ice water: 278.4 mL, about 22 mL less.',['278.4','22 mL less'],/278|less/i],
    ['s08','Follow the line back to the left. Where will it reach zero volume?','s08-sim2','vC/fit','This one reaches zero near −274 °C.',['−274','zero near'],/274|zero near/i],
    ['s09','Start with 200 mL or 100 mL instead. Where will those lines reach zero?','s09-sim','three','More gas or less: every line reaches zero at −273.15 °C.',['−273.15','every line reaches'],/273|every line/i],
    ['s10','Into ice water. About what will the sensor read?','s10-sim','p0','Ice water: 94.0 kPa.',['94.0'],/94/],
    ['s13','A jar is sealed with air at 101.3 kPa and 20 °C. Heated to 100 °C, about how many kPa more?',null,null,'about 28 kPa more on the lid and glass.',['128.9','28 kPa more'],/128|28/],
    ['s16','The bag goes to 80.0 kPa and −3 °C. Larger or smaller overall?','s16-sim','move','At 80.0 kPa and −3 °C, the bag fills 4.50 L.',['4.50'],/4\.50|larger|smaller/i],
    ['s17','Will this full tire reach the dashed line by 6 AM?','s17-sim','night35','By 6 AM, at 30 °F, the gauge reads 30.8 psi.',['30.8'],/30\.8|reach|stays/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),af=R.findIndex(r=>r.text.includes(a)||cvs(r).some(t=>t.includes(a))),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},
      sf=host?R.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host?host+' '+st+' (frame '+sf+') and ':''}its answer "${a}" (frame ${af}); its frame shows ${host?(hs(v).shown?hs(v).stage:'no '+host):'no answer'}, none of ${JSON.stringify(forb)}, and no earlier frame shows them`,
      pf>=0&&sf>pf&&af>pf&&!(host&&hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length,{hit,earlier,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': '+x.c))}
  ok(`the footer cue names no outcome while a prediction is open (RULES 2; ${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);

  /* 6. the checks: wording as plan section 5 prints them; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d])));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1').map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  /* plan section 5 (revision 2): [question, options, layout, right letter, answer line] */
  const PLAN={s06:['The gas under a free piston is warmed. Why does the piston move out?',['The particles get bigger.','Faster particles hit it harder and more often.','Warm gas is lighter, so it rises.'],'col','B','It moves out until the pressure is back where it started.'],
    s07:['A rigid bulb warms from 300 K to 400 K. What does its pressure do?',['It stays the same: fixed volume.','It falls: the particles spread out.','It rises about a third: harder hits, more often.'],'col','C','400 K ÷ 300 K = 1.33: about a third more.'],
    s09:['Followed back, the volume line meets zero near −273 °C. What does that temperature mark?',['Absolute zero, 0 K: the zero of the Kelvin scale.','The freezing point of air.',"Texas's coldest day on record."],'col','A','−273.15 °C = 0 K. Real gases turn liquid before they get there.'],
    s10:["The bulb's pressure is graphed against T in kelvins. What does the line do?",['It meets zero at 0 °C.','It runs back close to zero at 0 K.','It curves, like P against V.'],'col','B','P doubles when T in kelvins doubles: directly proportional.'],
    s11:['Charles did not publish. Whose 1802 paper showed gases expand by the same fraction when heated?',['Amontons','Lord Kelvin',"Gay-Lussac, crediting Charles's unpublished work"],'col','C',"That is why the volume law carries Charles's name."],
    s12:['A balloon holds 2.50 L of air at 22 °C. A San Antonio car warms it to 60 °C, at one pressure. What volume does it fill?',['about 2.82 L','about 6.82 L','about 2.21 L'],'row','A','2.50 L × 333.15 K ÷ 295.15 K = 2.82 L.'],
    s16:['A gas changes pressure, volume and temperature at once. Which equation describes it?',['P₁V₁ = P₂V₂','V₁/T₁ = V₂/T₂','P₁V₁/T₁ = P₂V₂/T₂, with absolute pressures and kelvins'],'col','C','The combined gas law, for a fixed amount of gas.'],
    s17:['A warning light set at 26.25 psi is on after a norther. What does it show?',['The cold alone always lights the warning.','The tire was already low before the cold.','The sensor freezes.'],'col','B','A full tire stays above it, so this tire started low.']};
  const PN={'s04-q1':['Heat a gas. What happens to its particles?',['They get bigger.','They get heavier.','They move faster.'],'row'],
    's04-q2':['Compare the same gas at 20 °C and at 10 °C. How much more average kinetic energy do its particles have at 20 °C?',['About 3.5% more','Twice as much','The same'],'row'],
    's04-q3':['A full tire cools from 75 °F to 30 °F. Does the warning come on?',['Yes, the cold turns it on.','No, it stays above the warning point.','Only if the tire is new.'],'col']};
  const CQbad=[],dot=s=>/[.?!]$/.test(s)?s:s+'.';
  Object.entries(PLAN).forEach(([sid,[q,o,lay,Rt,a]])=>{const c=CQ.find(x=>x.id===sid+'-check');const ri='ABC'.indexOf(Rt);
    if(!c||c.q!==q||!eq(c.opts,o)||c.fb[ri]!=='Right. '+dot(a)||c.fb.some((f,i)=>i!==ri&&(!f||/^Right/.test(f)))||c.ans!==Rt+'. '+a||c.lay!==lay||!eq(c.letters,['A','B','C'])||c.mode==='pick'||c.fbPx<34)CQbad.push({sid,got:c,want:{q,o,lay,ans:Rt+'. '+a}})});
  Object.entries(PN).forEach(([id,[q,o,lay]])=>{const c=CQ.find(x=>x.id===id);if(!c||c.q!==q||!eq(c.opts,o)||c.lay!==lay||c.mode!=='pick'||!eq(c.letters,['A','B','C'])||c.right.length)CQbad.push({id,got:c})});
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok(`the eight checks and the three Predict now questions: question, options and answer line as plan section 5 prints them; a "Right." line on the right option and a feedback line from the bank on each wrong one (34 px or more, sentences of 14 words or fewer); Predict now in pick mode with no right option`,
    CQ.length===11&&!CQbad.length&&fbw,CQbad);
  const RIGHT={s06:'B',s07:'C',s09:'A',s10:'B',s11:'C',s12:'A',s16:'C',s17:'B'};
  const LT=Object.entries(RIGHT).map(([sid,Lt])=>{const c=CQ.find(x=>x.id===sid+'-check')||{right:[]};return {sid,L:Lt,right:c.right}});
  ok(`the right letters as built (B3): ${LT.map(x=>x.right.join('')).join(', ')} (slides 6, 7, 9, 10, 11, 12: B, C, A, B, C, A; slides 16, 17: C, B), data-ok on that option only; no letter three times in a row`,
    LT.map(x=>x.right.join('')).join(', ')==='B, C, A, B, C, A, C, B'&&LT.every(x=>x.right.length===1&&x.right[0]===x.L),LT);
  /* Predict now's answers C, A, B: given on slide 23 only (B4) */
  const PA=[['Q1','C','They move faster.','The particles stay the same size. They hit harder and more often.'],['Q2','A','About 3.5% more','In kelvins: 293.15 K and 283.15 K, only about 3.5% apart.'],
    ['Q3','B','No, it stays above the warning point.','A 35 psi tire at 75 °F reads about 30.8 psi at 30 °F.']];
  const s23=slideFR('s23'),paF=PA.map(([q,l,o,r])=>s23.findIndex(x=>x.text.includes(r)&&x.text.includes(o)));
  ok(`Predict now's answers C, A, B return on slide 23 one per frame (frames ${paF.join(', ')}), each with its option, its reason line and "Hands up if you predicted this."; slide 4 gives no answer`,
    paF.every((f,i)=>f===i)&&PA.every((p,i)=>s23[paF[i]].text.includes('Hands up if you predicted this.'))&&!PA.some(([,,,r])=>DT[3].includes(r)),{paF});
  /* each check: alone, no answer before its answer frame; the answer frame next */
  const CK={s06:/until the pressure is back|Warm a gas, and its particles move faster/i,s07:/1\.33|cannot move/i,s09:/0 K\b|absolute zero|Absolute zero/,s10:/P\/T|0\.343|close to zero at 0 K/,
    s11:/1802\b[^.]*Joseph Louis Gay-Lussac|carries Charles's name/,s12:/2\.82/,s16:/Cross out|combined gas law, for/i,s17:/started low|already low/i};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:''},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation shown, the answer line hidden, no option marked, no answer outside the card`,
      Q.checkShown&&!shownH(Q).length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, no animation shown; the cues read "answer" before it`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].includes('right')
      &&!shownH(A).length&&/answer/.test(Q.cue),{af,qf,marked:A.marked,cue:Q.cue});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  /* the answer pictures only from their answer frame on (plan section 10 item 2) */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans);
  const firstOn=(sid,id)=>slideFR(sid).findIndex(x=>x.on.includes(id));
  const AP=[['s06','the rule card',firstOn('s06','s06-rule')],['s07','r400',FIRST('s07','s07-sim',h=>h.stage==='r400')],['s07','the rule card',firstOn('s07','s07-rule')],
    ['s09','three/az',FIRST('s09','s09-sim',h=>h.stage==='three/az')],['s09','the Kelvin rule card',firstOn('s09','s09-rule')],['s10','the P/T column',slideFR('s10').findIndex(x=>/P\/T/.test(x.text))],
    ['s10','pK',FIRST('s10','s10-sim2',h=>h.stage==='pK')],['s11','the 1802 row',slideFR('s11').findIndex(x=>/1802\b[^.]*Joseph Louis Gay-Lussac/.test(x.text))],['s12','2.82 L (the working)',slideFR('s12').findIndex(x=>x.text.includes('÷ 295.15 K = 2.82 L'))],
    ['s16','the cross-out card',firstOn('s16','s16-rule')],['s17','low29',FIRST('s17','s17-sim',h=>h.stage==='low29')]];
  const APV=AP.map(([sid,what,f])=>({sid,what,first:f,answer:ansF(sid),ok:f>=ansF(sid)&&ansF(sid)>=0}));
  ok(`no answer picture before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok),APV.filter(a=>!a.ok));
  /* slide 9 shows no "absolute zero" or "0 K" before its answer; the words slide's "absolute zero" card is the term, not the value */
  const s9=slideFR('s09'),a9=ansF('s09'),pre9=s9.slice(0,a9).filter(x=>/absolute zero|0 K\b/i.test(x.text.replace(/Absolute zero, 0 K: the zero of the Kelvin scale\./,'')+' '+cvs(x).join(' ')));
  ok(`slide 9: no "absolute zero" label, title or "0 K" before its answer frame ${a9} (the check's own option aside)`,a9>0&&!pre9.length,pre9.map(x=>x.f));

  /* 7. text facts */
  const DQ="Why do tire-pressure warnings come on the morning after a blue norther? And what does the light tell the driver?";
  const dq3=await page.evaluate(()=>{const e=document.querySelector('#s03 .dq p:not(.tag)')||document.querySelector('#s03-dq p:not(.tag)');return e?parseFloat(getComputedStyle(e).fontSize):null});
  ok(`slides 1, 3 and 23: the driving question "${DQ}" (slide 3's at 56 px, ${dq3}); slide 3's 60 s starter "I think the warning comes on because ____." with its bank (cold, air inside, pressure, slower)`,
    [0,2,22].every(i=>DT[i].includes(DQ))&&dq3>=56&&has('s03','I think the warning comes on because ____.')&&['cold','air inside','pressure','slower'].every(b=>DT[2].includes(b)),{dq3});
  const T14=[['Particles','Warmer particles hit harder and more often. A free wall moves out; a rigid one feels more pressure.'],['Kelvins','K = °C + 273.15; absolute zero is 0 K = −273.15 °C'],
    ["Charles's law",'V₁/T₁ = V₂/T₂ at one pressure'],["Gay-Lussac's law",'P₁/T₁ = P₂/T₂ in one volume; absolute pressures']];
  const s14=slideFR('s14');
  ok(`slide 14: the review table's four rows, one per press, beside the model (${T14.map(r=>r[0]).join(', ')}), then the thread "Warmer particles hit harder and more often."`,
    T14.every(([a,b])=>s14.some(x=>x.text.includes(a+' '+b)))&&T14.every(([a,b],i)=>s14.findIndex(x=>x.text.includes(b))>s14.findIndex(x=>i?x.text.includes(T14[i-1][1]):true))&&has('s14','Warmer particles hit harder and more often.'),
    {has:T14.map(([a,b])=>s14.some(x=>x.text.includes(a+' '+b))),first:T14.map(([a,b])=>s14.findIndex(x=>x.text.includes(b))),dt:DT[13].slice(0,900)});
  const W15=[['What is 22 °C in kelvins?','295.15 K: add 273.15.'],["A rigid tank's gas warms from 300 K to 600 K. What happens to its pressure?",'It doubles: P is directly proportional to T in kelvins.'],
    ['Which law fits a fixed amount of gas in one volume?',"Gay-Lussac's law: P₁/T₁ = P₂/T₂."]];
  const s15=slideFR('s15');
  ok('slide 15: the three questions on frame 0, the 90 s timer with "Answer in your notebook.", its three frames and bank on frame 1, then one answer per press',
    W15.every(([q])=>s15[0].text.includes(q))&&s15[1].timer===90&&s15[1].text.includes('Answer in your notebook.')&&['22 °C = ____ K.','From 300 K to 600 K, the pressure ____.','A fixed volume uses ____ law.'].every(t=>has('s15',t))
    &&['295.15','doubles',"Gay-Lussac's","Charles's",'halves'].every(b=>DT[14].includes(b))&&W15.every(([,a],i)=>s15[i+2]&&s15[i+2].text.includes(a)&&!s15[i+1].text.includes(a)),s15.map(x=>x.text.slice(0,300)));
  const S18=['Change every temperature to kelvins.','Make every pressure absolute.','Decide: should the answer be larger or smaller?','Use the law. Check that the answer moves that way.',
    'How low must the gauge read at 4 PM to reach 26.25 psi by 6 AM?','A tire at 35 psi and 70 °F: how cold must it get to read 26.25 psi?','Ask first: a lower pressure needs a colder tire.',
    '1. Gas fills 300.0 mL at 22.0 °C. At what °C does it fill 360.0 mL?',"2. Lesson 7.3's chip bag: 1.50 L at 101.1 kPa and 25 °C. If its film could stretch freely, what volume at 78.94 kPa and 10 °C?",
    '3. A 35 psi tire cools from 70 °F to 60 °F. How far does its gauge fall?','T₂ = ____ K × ____ ÷ ____ = ____ K = ____ °C','V₂ = ____ L × (____/____) × (____/____)','Fall = 49.7 psi − ____','Show each step with its units.'];
  const s18=slideFR('s18'),yd=s18.findIndex(x=>x.timer===240);
  ok(`slide 18: the steps card, the I do, the we do and the you do's three rows with their frames as plan section 5 (the third frame capitalized: "Fall ="), the 240 s timer on the you-do frame (${yd}) with no picture, then one answer per press`,
    S18.every(t=>has('s18',t))&&yd>0&&!s18[yd].hosts.some(h=>h.shown)&&[1,2,3].every(k=>s18[yd+k]&&s18[yd+k].on.includes('s18-a'+k)&&!s18[yd+k-1].on.includes('s18-a'+k)),S18.filter(t=>!has('s18',t)));
  const s19=DT[18];
  ok('slide 19: the routine, Think 30 s, Talk 60 s, Write 90 s, Self-check, Compare, as 7.1, the self-check line the plan\'s "Did you say what the particles do: harder, more frequent hits?"',
    ['Each checkpoint uses five steps.','Think · 30 s','alone, no talking','Talk · 60 s','tell your partner, then listen','Write · 90 s','use the sentence frames','Self-check','Did you say what the particles do: harder, more frequent hits?','Compare','read the sample and fix one line'].every(t=>s19.includes(t)),s19);
  const CPX=[['s20','A student says a warmed gas expands because its particles get bigger. Explain the error.',['Heated, the particles keep their ____.','They move ____, so they hit harder and more often.','A free piston moves out until the pressure is ____.'],
      ['size','faster','back where it started','bigger','heavier'],'Heated, the particles keep their size. They move faster, so they hit harder and more often. A free piston moves out until the pressure is back where it started.'],
    ['s21','A student says gas at 20 °C fills twice the volume it filled at 10 °C. Explain the error.',['Gas laws need the ____ scale, which starts at absolute zero.','10 °C is ____ K, and 20 °C is ____ K.','So the volume grows only about ____.'],
      ['Kelvin','283.15','293.15','3.5%','Celsius','twice'],'Gas laws need the Kelvin scale, which starts at absolute zero. 10 °C is 283.15 K, and 20 °C is 293.15 K. So the volume grows only about 3.5%.'],
    ['s22',"A student finds the soft bag's volume: 4.00 L × (80.0/100.0) × (270.15/300.15) = 2.88 L. Explain the error.",['A lower pressure outside lets the gas ____, so that ratio is more than 1.','Cooling ____ the gas, so the temperature ratio is less than 1.','So V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15) = ____.'],
      ['grow','shrinks','4.50 L','2.88 L','kelvins'],'A lower pressure outside lets the gas grow, so that ratio is more than 1. Cooling shrinks the gas, so the temperature ratio is less than 1. So V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15) = 4.50 L.']];
  CPX.forEach(([sid,pr,frs,bank,sample],i)=>{const R=slideFR(sid),tm=R.map(x=>x.timer).filter(Boolean);
    ok(`slide ${sn(sid)} checkpoint ${i+1}: prompt, frames, bank and sample as plan section 5 prints them; timers ${tm.join(', ')} s (30, 60, 90); the sample only on the last frame; the full criteria in the notes`,
      has(sid,pr)&&frs.every(t=>has(sid,t))&&bank.every(b=>DT[sidx(sid)].includes(b))&&has(sid,sample)&&eq(tm,[30,60,90])&&R.findIndex(x=>x.text.includes(sample.slice(0,40)))===R.length-1&&/criteria|Criteria/.test(notesOf(sidx(sid))),
      {missing:frs.concat([pr,sample]).filter(t=>!has(sid,t)),tm})});
  const ST23=['When the norther cools a tire, its particles ____.',"The tire's volume hardly changes, so its pressure ____.","Gay-Lussac's law with kelvins and absolute pressure shows ____.",'A warning light at dawn means ____.'];
  const SA23=['When the norther cools a tire, its particles slow down. They hit the walls less hard and less often.',"The tire's volume hardly changes, so its pressure falls with the kelvin temperature. Gay-Lussac's law shows a full 35 psi tire still reads 30.8 psi at 30 °F.",
    'That is above 26.25 psi. With the light set there, a warning means the tire was already low.'];
  const t23=s23.map(x=>x.timer).filter(Boolean),saF=SA23.map(t=>s23.findIndex(x=>x.text.includes(t)));
  ok(`slide 23: the four CER starters and the bank (${['kelvins','absolute pressure',"Gay-Lussac's law",'average kinetic energy','collisions','placard','26.25 psi','already low'].length} items), a 180 s timer (${t23.join(', ')}), then the sample in three parts, each replacing the last (frames ${saF.join(', ')})`,
    ST23.every(t=>has('s23',t))&&['kelvins','absolute pressure',"Gay-Lussac's law",'average kinetic energy','collisions','placard','26.25 psi','already low'].every(b=>DT[22].includes(b))&&eq(t23,[180])&&
    saF.every((f,i)=>f>0&&(!i||f>saF[i-1])&&SA23.every((o,j)=>j===i||!s23[f].text.includes(o))),{saF,missing:ST23.concat(SA23).filter(t=>!has('s23',t))});
  const RV=[['7.4.1','explain with particle hits why warmed gas expands or pushes harder.','slides 6, 7'],['7.4.2','find absolute zero from data, use kelvins, and tell who found what.','slides 8 to 11'],['7.4.3','use the gas laws to explain a tire warning after a norther.','slides 12, 13, 16, 17']];
  ok('slides 5 and 24: the three "I can" lines (7.4.1 without the plan\'s "a", the readability cut); slide 24\'s fingers 1 to 3 and review lines 7.4.1 slides 6, 7; 7.4.2 slides 8 to 11; 7.4.3 slides 12, 13, 16, 17',
    RV.every(([o,t])=>DT[4].includes(o)&&DT[4].includes(t)&&DT[23].includes(o)&&DT[23].includes(t))&&RV.every(([,,r])=>DT[23].includes('Review: '+r))&&['1 finger: not yet','2 fingers: almost','3 fingers: I can teach it'].every(t=>DT[23].includes(t)),{s5:DT[4].slice(0,400),s24:DT[23]});
  ok('slide 25: three mission cards, Four baths (4 tasks), Charles and Gay-Lussac (4 cases), A night in a norther (4 tasks), and the line "Next: Lesson 7.5 adds the amount of gas, in the ideal gas law."',
    ['Four baths','4 tasks','Charles and Gay-Lussac','4 cases','A night in a norther','Next: Lesson 7.5 adds the amount of gas, in the ideal gas law.'].every(t=>DT[24].includes(t)),DT[24]);
  /* slide 5: the cognates and meanings against the reading's GLOSS (the meaning cut, as plan section 5 prints it) */
  const GL={};for(const m of READ.matchAll(/"([^"]+)":\{d:"((?:[^"\\]|\\.)*)",es:"([^"]*)"\}/g))GL[m[1].toLowerCase()]={d:m[2],es:m[3]};
  const WC=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(c=>({term:(c.querySelector('.t')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),es:(c.querySelector('.es')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),
    mean:(c.querySelector('.m')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim()})));
  const WP=[['absolute zero','cero absoluto','The lowest possible temperature. Nothing can be colder.'],['Kelvin scale','escala Kelvin','A temperature scale that starts at absolute zero. Its steps match Celsius degrees.'],
    ["Charles's law",'ley de Charles',"The law for a gas's volume and temperature, at one pressure."],["Gay-Lussac's law",'ley de Gay-Lussac',"The law for a gas's pressure and temperature, in one volume."],
    ['combined gas law','ley combinada de los gases','One law for a gas whose pressure, volume and temperature all change.'],['extrapolation','extrapolación',"Following a graph's line past the measured data, to estimate a value."]];
  const glossOf=term=>GL[term.toLowerCase()]||null;
  /* the meaning cut from GLOSS's: most of its content words are GLOSS's */
  const cw=t=>t.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(w=>w.length>3);
  const WCV=WP.map(([t,es,m],i)=>{const c=WC[i]||{},g=glossOf(t),gw=g?cw(g.d):[],mw=cw(m),share=mw.length?mw.filter(w=>gw.includes(w)).length/mw.length:0;
    return {t,card:c,es:c.es===es,mean:c.mean===m,term:c.term===t,gloss:!!g&&g.es===es,glossEs:g&&g.es,share:+share.toFixed(2)}});
  ok(`slide 5: six word cards, term, Spanish and meaning as plan section 5 prints them, each Spanish term the reading's GLOSS's (${WCV.map(w=>w.t+(w.gloss?'':' (GLOSS: not found)')).join(', ')}); meanings 14 words or fewer`,
    WC.length===6&&WCV.every(w=>w.es&&w.mean&&w.term&&w.gloss)&&WC.every(c=>sents(c.mean).every(s=>words(s)<=14)),WCV.filter(w=>!(w.es&&w.mean&&w.term&&w.gloss)));
  /* B5: the Unit 7 legend, 7.1's four entries word for word */
  const LG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('svg,i').forEach(x=>x.remove());return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()}));
  ok(`slide 5 the Unit 7 legend: four entries word for word ("${LG.join('", "')}")`,eq(LG,['pressure (P)','temperature (T)','particles (number, speed, energy)','gas particle (color = which gas)']),LG);

  /* 8. B6: the captions frame by frame: every shown picture's caption in the band, exactly; no caption on a frame with no picture */
  const capOf=h=>{const m=h.meta;if(h.sim==='heat')return F.heatSents(m).join(' ');if(h.sim==='bottle')return '';if(h.sim==='plot')return m.caption+(m.badge?' '+m.badge:'');
    return (F.CAPTIONS[h.sim]||'')+(m.badge?' '+m.badge:'')};
  const CAPF=[];
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);const got=nb(x.caps.map(c=>c.t).join(' '));const want=nb(shown.map(capOf).filter(Boolean).join(' '));
    const ok_=shown.length?got===want:!x.caps.length;CAPF.push({at:x.sid+' f'+x.f,got,want,ok:ok_,px:Math.min(...x.caps.map(c=>c.px).concat([99]))})}
  const capBad=CAPF.filter(c=>!c.ok);
  ok(`B6: every frame's caption lines are exactly its pictures' (heat's three lines with the engine's slowdown, the baths' and tire's with "Simulation only.", the plots' "The readings of the bath model." with the badge or "The reading's three samples.", the launch's, the soft bag's; the hook none; ${CAPF.filter(c=>c.got).length} captioned frames)`,!capBad.length,capBad.slice(0,12));
  const capS=[...new Set(CAPF.map(c=>c.got).filter(Boolean))].map(t=>({t,w:Math.max(...sents(t).map(words))}));
  ok(`B6: the caption sentences, 14 words or fewer each (${capS.length} captions)`,capS.every(c=>c.w<=14),capS.filter(c=>c.w>14));
  ok(`B6: the heat caption's slowdown is the engine's (${F.SLOW.text} times)`,FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='heat')).every(x=>x.caps.some(c=>c.t.includes('slowed about '+F.SLOW.text+' times'))));

  /* 9. B7 safety; B11 notes */
  const N0=notesOf(0),where=rx=>NT.map((n,i)=>rx.test(notesOf(i))?i+1:null).filter(Boolean);
  ok(`B7: the cover notes hold "sealed containers are never heated" and "hot water is handled by the teacher"; slide 2's notes "hot tap water, never boiling"; "never heat a sealed jar or can" in the notes of slides 10 and 13 (found on ${where(/never heat a sealed jar or can/i).join(', ')}); slide 13's safety card; slide 10's "A lab bulb is made for this."; the hot-bath label on v80 and p80`,
    /sealed containers are never heated/i.test(N0)&&/hot water is handled by the teacher/i.test(N0)&&/hot tap water, never boiling/i.test(notesOf(1))&&[10,13].every(n=>where(/never heat a sealed jar or can/i).includes(n))&&
    has('s13','This is why a sealed container must never be heated.')&&has('s10','A lab bulb is made for this.')&&
    FR.filter(x=>x.hosts.some(h=>h.shown&&(h.stage==='v80'||h.stage==='p80'))).every(x=>cvs(x).some(t=>/teacher handles/i.test(t))),{N0:N0.slice(0,300)});
  const MIS=[/particles bigger|particles get bigger/i,/twice the average kinetic energy|twice as hot/i,/Celsius/i,/1802/i,/cold always turns|cold alone/i];
  const MW=MIS.map(rx=>({rx:rx.source,at:where(rx)}));
  ok(`B11: the five misconceptions in the notes (${MW.map((x,i)=>(i+1)+' on '+x.at.slice(0,6).join('/')).join('; ')})`,MW.every(x=>x.at.length),MW);
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B11: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  ok(`B11: slide 7's notes credit 7.1's warming box; slide 17's notes hold "within 20 minutes of driving", the table minimum (20 psi), the rule of thumb and the launch car's low tire`,
    /7\.1/.test(notesOf(6))&&/within 20 minutes of driving/i.test(notesOf(16))&&/20 psi/.test(notesOf(16))&&/1 psi for each 10 °F|one psi per ten degrees/i.test(notesOf(16))&&/slide 3/i.test(notesOf(16)),
    {n7:notesOf(6).slice(0,200),n17:notesOf(16).slice(0,300)});
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const T=await page.evaluate(()=>({ids:Deck.slides.map(S=>S.id),periods:Deck.slides.map(S=>+S.el.dataset.period),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),
    cls:Deck.slides.map(S=>[...S.el.classList].filter(c=>c!=='slide'&&c!=='current').join(' ')),mins:Deck.slides.map(S=>S.frames.map(f=>f.t||0)),checks:Deck.slides.filter(S=>S.el.querySelector('.card.check[id$="-check"]')).map(S=>S.id),
    slots:Deck.slides.map(S=>!!S.el.querySelector('.timer')),ell:Deck.slides.filter(S=>/…/.test(S.el.textContent)).map(S=>S.id)}));
  const per=T.mins.map(m=>m.reduce((a,b)=>a+b,0)),P1=per.slice(0,14).reduce((a,b)=>a+b,0),P2=per.slice(14).reduce((a,b)=>a+b,0);
  const PLM=[0.5,2.25,3.25,2,2.5,4.25,3.5,3.25,4.75,3.5,3.5,4,4,2.5,2.5,4.5,5.5,7.25,1,3.25,3.25,3.25,5.5,1,0.5];
  const budOf=id=>{const b=BUD[id]!=null?BUD[id]:(BUD.slides||{})[id];return typeof b==='object'&&b?b.minutes||b.t||b.total:b};
  ok(`B11: the minutes per frame add to budget.json and to plan section 5's minutes per slide; period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (43.75 and 37.5, each 47 or less)`,
    per.every((m,i)=>Math.abs(m-PLM[i])<1e-9)&&Math.abs(P1-43.75)<1e-9&&Math.abs(P2-37.5)<1e-9&&T.ids.every((id,i)=>budOf(id)==null||Math.abs(budOf(id)-per[i])<1e-9),{per,BUD});

  /* 10. reduced motion: Back restores exactly (every frame of an animation slide: Next then Back gives the same meta) */
  const BK=[];
  for(const x of FR){if(!x.hosts.some(h=>h.shown))continue;const nf=slideFR(x.sid).length;if(x.f>=nf-1)continue;
    const r=await page.evaluate(([s,f])=>{const pick=()=>[...Deck.slides[s].el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id].meta(),c=m.cur||{};return h.id+':'+Deck.sims[h.id].get()+':'+JSON.stringify(Object.assign({},c,{P:undefined,B:undefined,hits:undefined,marks:undefined,marksVisible:undefined,faceMarks:undefined,markGap:undefined,markFace:undefined,markWall:undefined,markPanel:undefined,gap:undefined,Tmeas:undefined}))});
      Deck.go(s,f);const a=pick();Deck.go(s,f+1);Deck.go(s,f);const b=pick();return {same:JSON.stringify(a)===JSON.stringify(b)}},[x.s,x.f]);
    BK.push({at:x.sid+' f'+x.f,same:r.same})}
  ok(`reduced motion: Next then Back restores every animation's stage and drawn state exactly (${BK.length} frames)`,BK.every(b=>b.same),BK.filter(b=>!b.same));

  /* 11. sub- and superscripts clear of the neighbouring lines (6.3's rule): every visible block that wraps and holds a sub or sup has a
     line-height of 1.1 × its font size or more, on every frame */
  const LHB=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,body=S.querySelector('.body')||S,k=S.getBoundingClientRect().width/1600;
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==S;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05)return false}return true};
      const marks=[...body.querySelectorAll('sub,sup')].filter(e=>!e.closest('svg,.notes')&&vis(e)&&e.textContent.trim());
      /* the deck writes its subscripts as characters (V₁, T₂): the element holding such a character counts as a mark too */
      const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let tn;while((tn=tw.nextNode())){const p=tn.parentElement;if(/[₀-₉⁰-⁹]/.test(tn.textContent)&&!p.closest('svg,.notes,script')&&vis(p))marks.push(p)}
      const blocks=[...new Set(marks.map(m=>{let q=/^SU[BP]$/.test(m.tagName)?m.parentElement:m;while(q&&q!==body&&getComputedStyle(q).display==='inline')q=q.parentElement;return q}))].filter(Boolean);
      return blocks.map(b=>{const c=getComputedStyle(b),fs=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?null:parseFloat(c.lineHeight),lines=Math.round(b.getBoundingClientRect().height/k/((lh||fs*1.2)));
        return {block:(b.id?'#'+b.id:'')+'<'+b.tagName.toLowerCase()+'.'+String(b.className).trim().split(/\s+/).join('.')+'>',fs,lh,ratio:lh==null?null:lh/fs,lines}}).filter(o=>o.lines>=2)},[x.s,x.f]);
    r.forEach(o=>LHB.push(Object.assign({at:x.sid+' f'+x.f},o)))}
  const lhBad=LHB.filter(x=>!(x.ratio>=1.1-1e-9));
  ok(`every visible block that wraps and holds a sub or sup (a sub or sup element, or a subscript character such as ₁) has a line-height of 1.1 × its font size or more (${LHB.length} block-frames; lowest ${LHB.length?Math.min(...LHB.map(x=>x.ratio||0)).toFixed(2):'-'})`,!lhBad.length,lhBad.slice(0,20));

  /* 11b. brief 01a fix 1: no line breaks inside "Gay-Lussac" on any frame (every visible text node of the slide, its title, cards, rows,
     options, banks, the footer and the cue; the notes are not shown): the name's characters lie on one line box; every on-screen
     occurrence in the slides' markup is in a no-wrap span (span.gl) */
  const GLB=[];let glN=0;
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const S=Deck.slides[s].el,roots=[S,document.querySelector('footer')||document.body].filter(Boolean);
      const vis=e=>{if(!e.getClientRects().length)return false;for(let q=e;q&&q!==document.body;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||+c.opacity<.05||c.display==='none')return false}return true};
      const out=[];const seen=new Set();roots.forEach(root=>{const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let tn;while((tn=tw.nextNode())){if(seen.has(tn))continue;seen.add(tn);const p=tn.parentElement;
        if(!p||p.closest('svg,.notes,script,aside,#notes')||!vis(p))continue;
        /* the name may be split over text nodes (the span): test each run of "Gay-Lussac" within the element's whole text */
        const t=tn.textContent;let i=-1;while((i=t.indexOf('Gay-',i+1))>=0){const rg=document.createRange();rg.setStart(tn,i);
          const rest=t.slice(i);let endNode=tn,endOff=Math.min(t.length,i+10);if(rest.length<10){/* runs into the next text node */let n2=tw.nextNode();if(n2){endNode=n2;endOff=Math.min(n2.textContent.length,10-rest.length);tw.previousNode()}}
          rg.setEnd(endNode,endOff);const tops=[...new Set([...rg.getClientRects()].filter(q=>q.width>0).map(q=>Math.round(q.top)))];
          out.push({el:(p.id?'#'+p.id:'')+'<'+p.tagName.toLowerCase()+(p.className?'.'+String(p.className).trim().split(/\s+/).join('.'):'')+'>',lines:tops.length,inGl:!!p.closest('span.gl')||String(p.className).includes('gl')})}}});
      return out},[x.s,x.f]);
    glN+=r.length;r.forEach(o=>{if(o.lines>1)GLB.push(Object.assign({at:x.sid+' f'+x.f},o))})}
  const glMark=await page.evaluate(()=>{let all=0,wrapped=0;document.querySelectorAll('.slide').forEach(S=>{const tw=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let tn;
    while((tn=tw.nextNode())){const p=tn.parentElement;if(!p||p.closest('svg,.notes,script,aside'))continue;const n=(tn.textContent.match(/Gay-Lussac/g)||[]).length;all+=n;if(n&&p.closest('span.gl'))wrapped+=n}});
    /* every span.gl adds no box: inline, no margin, padding or border, no-wrap */
    const G=[...document.querySelectorAll('span.gl')].map(g=>{const c=getComputedStyle(g);return {s:g.closest('.slide').id,ws:c.whiteSpace,display:c.display,box:[c.marginLeft,c.marginRight,c.paddingLeft,c.paddingRight,c.paddingTop,c.borderLeftWidth,c.borderRightWidth,c.borderTopWidth].join(' ')}});
    const bad=G.filter(x=>x.ws!=='nowrap'||x.display!=='inline'||x.box!=='0px 0px 0px 0px 0px 0px 0px 0px');
    return {all,wrapped,n:G.length,ws:bad.length?bad[0].ws:'nowrap',display:bad.length?bad[0].display:'inline',pad:bad.length?bad[0].box:'0px',border:bad.length?'see pad':'0px',bad}});
  ok(`brief 01a fix 1: no line breaks inside "Gay-Lussac" on any frame (${glN} visible occurrences over ${FR.length} frames); every on-screen occurrence in the markup is in span.gl (${glMark.wrapped} of ${glMark.all}); each of the ${glMark.n} spans inline, no-wrap, with no margin, padding or border (${glMark.bad.length} not)`,
    !GLB.length&&glMark.all>0&&glMark.wrapped===glMark.all&&!glMark.bad.length,GLB.slice(0,20).concat(glMark.bad));

  /* 11c. brief 01a fix 5: on every frame that shows a flask in its bath (slides 8 and 12), the readout chip "V = … mL" (its outline
     included) stands 8 px or more clear of the bath chip, and 8 px or more clear of the tub's zoom crop; where the balloon rises level
     with the chip (v50, v80) the tub's crop holds the chip whole, so no zoom shows part of its outline */
  const RDB=[],RDL=[];
  for(const x of FR){const r=await page.evaluate(([s,f])=>{Deck.go(s,f);const out=[];Deck.slides[s].el.querySelectorAll('.sim[data-sim="bath"]').forEach(h=>{let e=h,hid=false;
      for(;e&&e.classList;e=e.parentElement){if(e.classList.contains('blk')&&!e.classList.contains('on')){hid=true;break}if(e.classList.contains('slide'))break}if(hid||!h.getClientRects().length)return;
      const m=Deck.sims[h.id],mt=m.meta(),c=mt.cur||{};if(mt.mode!=='V')return;const t=(m.units()||[]).find(u=>!u.el&&/tub/.test(u.label));
      out.push({host:h.id,stage:mt.stage,rc:c.readChip,bc:c.bathChip,tub:t&&[t.x,t.y,t.x+t.w,t.y+t.h],readIn:c.readInTub,balloonTop:c.balloonTop})});return out},[x.s,x.f]);
    r.forEach(o=>{const rc=o.rc,bc=o.bc,t=o.tub;if(!rc||!bc||!t){RDB.push(Object.assign({at:x.sid+' f'+x.f,why:'no boxes'},o));return}
      const gapB=Math.max(bc[0]-rc[2],rc[0]-bc[2],bc[1]-rc[3],rc[1]-bc[3]),inside=rc[0]>=t[0]&&rc[1]>=t[1]&&rc[2]<=t[2]&&rc[3]<=t[3],clear=Math.max(t[0]-rc[2],rc[0]-t[2],t[1]-rc[3],rc[1]-t[3]);
      const line=`${x.sid} f${x.f} ${o.stage}: ${inside?'inside the tub crop':'clear of the tub crop by '+Math.round(clear*10)/10+' px'}, ${Math.round(gapB*10)/10} px from the bath chip`;
      if(!RDL.includes(line.replace(/^s\d+ f\d+ /,'')))RDL.push(line.replace(/^s\d+ f\d+ /,''));
      if(gapB<8||!(inside||clear>=8))RDB.push(Object.assign({at:x.sid+' f'+x.f,gapB,clear,inside},o))})}
  ok(`brief 01a fix 5: the readout chip 8 px or more from the bath chip and 8 px or more clear of the tub's crop, or whole inside it where the balloon rises level with the chip (${RDL.join('; ')})`,
    RDL.length>0&&!RDB.length,RDB.slice(0,12));

  /* 12. ids, titles, templates, references, periods, checks, timers, ellipsis */
  const PT_=[['t-cover',"Temperature: Charles's and Gay-Lussac's laws",'Reading §7.4'],['t-hook','A balloon on a bottle','Reading §7.4.2 (a kitchen test)'],['t-launch','A night in a blue norther','Reading §7.4 opener'],
    ['t-routine','Predict now','Reading §7.4 Before you read'],['t-words','Targets and words','Reading §7.4 Vocabulary'],['t-concept wide','Heated under a free piston','Reading §7.4.1'],['t-concept wide','Heated in a rigid box','Reading §7.4.1'],
    ['t-concept wide','A flask in four baths','Reading §7.4.2'],['t-concept wide','Where the lines meet zero','Reading §7.4.2'],['t-concept wide','A rigid bulb in four baths','Reading §7.4.2'],['t-concept wide','Who found what','Reading §7.4.2'],
    ['t-concept wide',"Charles's law",'Reading §7.4.3'],['t-concept wide',"Gay-Lussac's law",'Reading §7.4.3'],['t-summary tfill','One picture: warmer particles hit harder and more often','Reading §7.4 Review'],
    ['t-turn two','Warm-up','Reading §7.4.1 to §7.4.3'],['t-concept wide','Everything changes at once','Reading §7.4.3'],['t-concept wide','Tires in a blue norther','Reading §7.4.3'],
    ['t-example','Gas laws in the norther: I do, we do, you do','Reading §7.4.2, §7.4.3'],['t-routine','Checkpoint routine','Objectives 7.4.1 to 7.4.3'],['t-routine','Checkpoint 1','Objective 7.4.1'],
    ['t-routine','Checkpoint 2','Objective 7.4.2'],['t-routine','Checkpoint 3','Objective 7.4.3'],['t-routine t-exit','Predictions and exit ticket','Objectives 7.4.1 to 7.4.3'],['t-routine','Rate your learning','All objectives'],
    ['t-summary tnext','Next','Missions 7.4']];
  const tplBad=PT_.map(([c,t,r],i)=>({i:i+1,c,t,r,got:{c:T.cls[i],t:T.titles[i],r:T.refs[i]}})).filter(x=>!x.c.split(' ').every(k=>x.got.c.split(' ').includes(k))||x.got.t!==x.t||x.got.r!==x.r);
  ok(`slides s01 to s25: templates, titles and references as plan section 5 (data-period 1 on slides 1 to 14, 2 on 15 to 25)`,!tplBad.length&&eq(T.ids,Array.from({length:25},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((_,i)=>i<14?1:2)),tplBad);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===7&&d.lesson===4);
  ok(`registry: ${reg.checks} checks and periods ${JSON.stringify(reg.periods)} match the deck (${T.ids.length} slides; checks on ${T.checks.join(', ')})`,T.checks.length===reg.checks&&reg.checks===8&&eq(reg.periods,[[1,14],[15,25]]),{checks:T.checks});
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  const TW={s03:[60],s15:[90],s18:[240],s20:[30,60,90],s21:[30,60,90],s22:[30,60,90],s23:[180]};
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least its timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>T.slots[sidx(sid)])&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);
  ok('no ellipsis character in any slide',!T.ell.length,T.ell);
  ok('no console errors (reduced motion)',!errors.length,errors);
  await browser.close();

  /* 13. motion on (plan section 10 item 9; the deck's own case): slide 6 pressed through at the walk's pace (1.1 s a press): the warming
     that a card covered is finished when the picture returns (frame 8: 400 K, the piston all the way out, within 0.3 s) */
  const M=await L.open({theme});const mp=M.page;
  await mp.evaluate(()=>Deck.go(5,0));await new Promise(r=>setTimeout(r,500));const MS=[];
  for(let i=1;i<=8;i++){await mp.keyboard.press('PageDown');await new Promise(r=>setTimeout(r,i===8?300:1100));
    MS.push(await mp.evaluate(()=>{const c=(Deck.sims['s06-sim'].meta().cur)||{};return {f:Deck.state?Deck.state().f:null,stage:Deck.sims['s06-sim'].get(),chipT:c.chipT,chipV:c.chipV,xR:c.xR}}))}
  const m8=MS[7];
  ok(`motion on: slide 6 at the walk's pace; on frame 8, 0.3 s after the press that removes the rule card, the box is at its end state (${m8.chipT}, ${m8.chipV}, the piston at ${m8.xR} nm)`,m8.stage==='f400'&&m8.xR===12&&m8.chipT==='walls: 400'+NB+'K'&&/100%/.test(m8.chipV),MS);
  ok('no console errors (motion on)',!M.errors.length,M.errors);
  await M.browser.close();

  L.save('chem74-deck.json',{res,reading:RD,arith:AR,laws:LV,numbers:NV,canvasSentences:CSV,captions:CAPF,covers,stages:SQ,lineHeights:LHB,back:BK,motion:MS,texts:{titles:T.titles,refs:T.refs}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem74 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);process.exitCode=n?1:0;
})();
