// Chemistry audit of Lesson 11.1 as placed in the deck (brief 01 B10; plan section 10 item 2), in 7.4's pattern (parts/lessons/7-4/chem.js,
// copied in part and adapted). facts.js recomputes every fact from the page's own data (unit11/lesson-11-1.html: U2.NUCDATA.CHART and its
// date, U2.E3's element table, U2.nuc's constants, chemNuc's I131_MEV, forceTug's PAIRS and strong rule, window.LIVE: items, ag, gloss,
// we). Here, on every frame that shows an animation: labels 36 px, shapes 60 px (the chart's cells a texture), nothing cut at an edge, the
// 12 px panel margin, a zoom sub-unit cutting no label (7.1's crop rule), the layout inside its room. Every meta() fact of facts.js STAGES
// on every placed instance at the deck's own stages; all 40 stages placed, in the plan's order. The numbers: every printed value of the
// lesson sheet and every number the slides print, recomputed; the worked examples' printed numbers against the page's own `we`. Plan
// section 10 item 2: the forbidden list (the ellipsis, notes included; "half-life" only where the page prints it as a fact; no nuclear
// equation; no binding energy, E = mc², mass defect, fission or fusion but the cover notes' unit order; "magic number" only in Honors
// notes); every canvas sentence 14 words or fewer; every answer-leak and prediction-outcome assertion; the nine checks against the page's
// bank (stems, options, the right option, feedback), alone on their frames, the letters B, C, A, C, B, A, C, B, A and Predict now's B, A,
// B; the words slide against the glossary; the legend; the captions frame by frame; the timers; the notes; ids, titles, templates,
// references, periods, hosts and minutes against the plan and the registry; reduced motion (every moving stage at its end state, Back
// restoring exactly); the colors measured in the theme of the run (7.1's contrast form); no console errors. Run by suite.py (DECK and OUT
// from the environment; the theme from the first argument, as the shared audits take it).
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,NUC,LIVE,COUNTS,contrast,agrees}=F;
const sidx=sid=>+sid.slice(1)-1,sn=sid=>+sid.slice(1),nb=s=>String(s).replace(/[\s\u00a0]+/g,' ').trim();
const words=s=>s.split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length; // as the readability audit counts: tokens with a letter
const sents=t=>nb(t).split(/(?<=[.?!])\s+(?=[A-Z0-9√(−])/).filter(Boolean);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',htmlText=h=>String(h).replace(/<sup>([^<]*)<\/sup>/g,(m,x)=>x.replace(/\d/g,d=>SUP[d]).replace(/[-−]/g,'⁻')).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/[\s\u00a0]+/g,' ').trim();
(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i).slice(0,4000)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host, its drawn labels and canvas texts), the visible text of
     the slide's body (sub- and superscripts as characters; notes and icons out), the visible text outside the check card, the caption
     lines in the band, the cue (7.4's capture, copied) */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
    const ch=(p,t)=>p.tagName==='SUB'?t.replace(/\d/g,d=>sub[d]):p.tagName==='SUP'?t.replace(/\d/g,d=>sup[d]).replace(/−/g,'⁻'):t;
    const vtext=(root,skip)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,.notes'))continue;if(skip&&skip.contains(p))continue;if(!vis(p))continue;
      t+=ch(p,n.textContent)+(/^SU[BP]$/.test(p.tagName)?'':' ')}return t.replace(/[\s\u00a0]+/g,' ').replace(/ ([₀-₉⁰-⁹⁻])/g,'$1').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);const body=S.el.querySelector('.body')||S.el;
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get();if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};
          const B=h.__boxes||{labels:[],shapes:[]},me=m.meta(),cur=me.cur||{};const meta=Object.assign({},me,{cur:Object.assign({},cur,{P:undefined,B:undefined})});
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).map(u=>u.label||''),labels:B.labels.map(l=>l.text),
            texts:(cur.texts||[]).slice(),panel:window.__panel111(h.id),
            crop:(()=>{const U=(m.units&&m.units()||[]).filter(u=>!u.el&&u.w>8&&u.h>8),LB=B.labels||[],bad=[],em=[];const mc=document.createElement('canvas').getContext('2d');
              const glyph=l=>{const px=l.y1-l.y0;mc.font='700 '+px+'px sans-serif';const y=(l.y0+l.y1)/2;mc.textBaseline='middle';const q2=mc.measureText(l.text);
                return {x0:l.x0,x1:l.x1,y0:y-q2.actualBoundingBoxAscent,y1:y+q2.actualBoundingBoxDescent}};
              const cutB=(l,c)=>!(l.x0>=c.x0-.5&&l.x1<=c.x1+.5&&l.y0>=c.y0-.5&&l.y1<=c.y1+.5)&&!(l.x1<=c.x0+.5||l.x0>=c.x1-.5||l.y1<=c.y0+.5||l.y0>=c.y1-.5);
              U.forEach(u=>{const P=u._P||0,c={x0:u.x-P,y0:u.y-P,x1:u.x+u.w+P,y1:u.y+u.h+P};
                LB.forEach(l=>{if(!cutB(l,c)||(u.cut||[]).includes(l.text))return;const gl=glyph(l);(cutB(gl,c)?bad:em).push((u.label||'?')+' cuts "'+l.text+'"')})});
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
      c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace(/−/g,'⁻')));return c.textContent.replace(/[\s\u00a0]+/g,' ').replace(/ ([.,:;?])/g,'$1').trim()};
    return Deck.slides.map(S=>T(S.el)+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ').replace(/[\s\u00a0]+/g,' '))});
  const NT=await page.evaluate(()=>Deck.slides.map(S=>({aside:(S.el.querySelector('.notes')||{textContent:''}).textContent.replace(/[\s\u00a0]+/g,' ').trim(),frames:S.frames.map(fr=>(fr.note||'').replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' '))})));
  const notesOf=i=>NT[i].aside+' '+NT[i].frames.join(' ');
  const canvasOfSlide=sid=>[...new Set([].concat(...slideFR(sid).map(cvs)))];
  const has=(sid,t)=>DT[sidx(sid)].includes(nb(t).replace(/ ([.,:;?])/g,'$1'))||canvasOfSlide(sid).map(nb).some(x=>x.includes(nb(t)));

  /* 1. every frame that shows an animation */
  let frames=0;const covers=[],AT={};
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);if(!shown.length){if(x.hosts.length)covers.push(x.sid+' f'+x.f);continue}
    for(const v of shown){const m=v.meta,c=m.cur||{},key=`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage})`,bad=[];frames++;
      if(!(v.minFont>=36||v.minFont==null&&!v.texts.length&&!v.labels.length))bad.push('label '+v.minFont+' px');
      if(!(c.minShape>=60||c.minShape==null&&v.sim==='chart'))bad.push('shape '+c.minShape+' px');
      if(v.out)bad.push(v.out+' texts cut');if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units.length>=1))bad.push('no sub-unit');
      if(c.fits!==true)bad.push('outside its room '+JSON.stringify(c.room));if(v.crop.bad.length)bad.push(...v.crop.bad);
      const ak=x.sid+':'+v.id+':'+v.stage+':'+(c.room||'');if(!AT[ak])AT[ak]={x,v};
      ok(`${key}: labels 36 px or more (${v.minFont}), shapes 60 px or more (${c.minShape==null?'cells only, a texture':c.minShape}), nothing cut, 12 px inside the panel (${v.panel.min}), ${v.units.length} zoom sub-unit(s) cutting none of its ${v.crop.labels} labels (7.1's crop rule), inside its room (${c.room} ${c.R?c.R.join(' × '):''})`,!bad.length,bad)}}
  const coverEmpty=covers.filter(k=>{const [sid,f]=k.split(' f'),x=slideFR(sid)[+f];return !x.on.length||!x.text});
  const EMO=[...new Set([].concat(...FR.map(x=>x.hosts.filter(h=>h.shown).map(h=>h.crop.em.map(e=>'slide '+(x.s+1)+' '+h.id+' '+h.stage+': '+e))).flat()))];
  ok(`7.1's crop rule: no sub-unit crop cuts a label's glyphs on any frame; crop edges through an em box only: ${EMO.length?EMO.join('; '):'none'}`,true,EMO);
  ok(`frames with an animation: ${frames} host-frames; the ${covers.length} frames of animation slides with every host hidden each show a card, a rule, a Watch, a prediction or a check`,frames>=60&&!coverEmpty.length,coverEmpty);

  /* 2. the facts of plan section 4 at every placed instance (the first frame of each slide, host, stage and room) */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${(v.meta.cur||{}).room||'?'}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances (slide, host, stage, room) of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length&&F.STAGES.length===40);
  /* the slide order of the stages (plan section 5's frame orders): each host's stages first appear in the plan's order */
  const SEQ={'s02-sim':['still','spin','open'],'s03-sim':['salt','nuclei','fate'],'s06-sim':['chem/before','chem/after'],'s07-sim':['nuc/before','nuc/after'],'s09-sim':['i131','i131/AZ','u238','tc99m'],
    's10-sim':['push','pull','far'],'s11-sim':['c12/still','c12','bars','neutrons'],'s11-sim2':['pn'],'s12-sim':['sum'],'s14-sim':['light/all','light/stable','light/line','all/stable'],
    's15-sim':['carbon','carbon/14'],'s16-sim':['regions','arrows'],'s17-sim':['lead','gaps'],'s18-sim':['all','split','oo'],'s19-sim':['na24','na24/mode','f18','f18/mode']};
  const SQ=Object.entries(SEQ).map(([id,want])=>{const sid=id.slice(0,3),got=[];slideFR(sid).forEach(x=>{const h=x.hosts.find(h=>h.id===id);if(h&&h.shown&&!got.includes(h.stage))got.push(h.stage)});return {id,got,want,ok:eq(got,want)}});
  ok(`every animation's stages appear in the plan's order (${SQ.map(q=>q.id+' '+q.got.join(' → ')).join('; ')})`,SQ.every(q=>q.ok),SQ.filter(q=>!q.ok));
  const HOSTS=await page.evaluate(()=>[...document.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim));
  ok(`the hosts are the plan's (${HOSTS.join(', ')}); slides 1, 4, 5, 8, 13 and 20 to 26 have no picture`,eq(HOSTS,['s02-sim:eggs','s03-sim:iodine','s06-sim:change','s07-sim:change','s09-sim:nucleus','s10-sim:tug',
    's11-sim:pairs','s11-sim2:tug','s12-sim:tug','s14-sim:chart','s15-sim:chart','s16-sim:chart','s17-sim:chart','s18-sim:evens','s19-sim:chart']),HOSTS);

  /* 3. the numbers: the lesson sheet's printed values, the page's worked examples, and every number the slides print, recomputed */
  const AR=F.ARITH.map(([n,x,v])=>({n,x,v,ok:agrees(x,v)}));
  ok(`every printed value of the lesson sheet agrees with facts.js (${AR.length}: ${AR.map(a=>a.v).join(', ')})`,AR.every(a=>a.ok),AR.filter(a=>!a.ok));
  const WE=LIVE.we,weText=id=>htmlText(JSON.stringify(WE[id]).replace(/\\"/g,'"'));
  const WEN=[['we1','s08',['9.37 × 10⁷','890.8','1.05 × 10⁵','105,000']],['we2','s08',['4.12 × 10⁸','890.8','4.63 × 10⁵','460,000']],['we3','s19',['1.51 × 10⁷','890.8','1.70 × 10⁴','17,000']],
    ['we4','s09',['131','53','78']],['we5','s09',['238','92','146']],['we6','s09',['99','43','56']],['we7','s15',['56','26','30','1.15']],['we8','s15',['208','82','126','1.54']],['we9','s15',['14','6','1.33','1.00','1.17']],
    ['we10','s19',['13','11','1.18','1.09','12']],['we11','s19',['oxygen-18','10']],['we12','s19',['88','138','1,600']]];
  const WEV=WEN.map(([id,sid,ns])=>{const t=weText(id),miss=ns.filter(n=>!t.includes(n)),notOn=ns.filter(n=>!has(sid,n));return {id,sid,miss,notOn}});
  ok(`the worked examples' printed numbers (${WEN.map(w=>w[0]+' on slide '+sn(w[1])).join(', ')}) are the page's own (window.LIVE.we) and are printed on their slides`,WEV.every(w=>!w.miss.length&&!w.notOn.length),WEV.filter(w=>w.miss.length||w.notOn.length));
  const N_=NUC,r2=v=>F.roundDp(v,2),KJ=F.KJ;
  const NUM=[
    ['s03','53 protons',N_.i127.Z===53&&N_.i131.Z===53],['s03','74 neutrons',N_.i127.N===74],['s03','78 neutrons',N_.i131.N===78],['s03','+ 4 neutrons',N_.i131.N-N_.i127.N===4],['s03','decays in 8.02 days',/Half of any sample decays in 8\.02 days/.test(F.READ)],
    ['s07','54 protons',N_.xe131.Z===54],['s07','77 neutrons',N_.xe131.N===77],['s07','53 protons, 78 neutrons',N_.i131.Z===53&&N_.i131.N===78],
    ['s08','890.8 kJ',true],['s08','93,700,000 kJ (9.37 × 10⁷ kJ)',F.sigRound(KJ,3)==='93700000'&&agrees(KJ/1e7,'9.37')],['s08','1.05 × 10⁵: about 105,000 times as much',agrees(9.37e7/890.8/1e5,'1.05')&&F.sigRound(9.37e7/890.8,3)==='105000'],
    ['s08','4.12 × 10⁸ ÷ 890.8 = 4.63 × 10⁵',agrees(4.12e8/890.8/1e5,'4.63')],['s08','about 460,000 times',F.sigRound(4.12e8/890.8,2)==='460000'],
    ['s09','N = 131 − 53 = 78',N_.i131.N===78],['s09','N = 238 − 92 = 146',N_.u238.N===146],['s09','99 − 43 = 56',N_.tc99m.N===56],['s09','N = A − Z = 40 − 19 = 21',N_.k40.N===21],['s09','Check: 53 + 78 = 131',53+78===131],
    ['s11','15 pairs push apart',F.pairs(6)===15],['s11','325',F.pairs(26)===325],['s11','1,225',F.pairs(50)===1225],['s11','3,321',F.pairs(82)===3321],['s11','126 neutrons',N_.pb208.N===126],
    ['s11','44 more neutrons than protons',N_.pb208.N-N_.pb208.Z===44],['s11','30 neutrons',N_.fe56.N===30],['s11','70 neutrons',N_.sn120.N===70],
    ['s13','8: N = 14 − 6.',N_.c14.N===8],['s14','Calcium-40: 1.00 neutron per proton. Lead-208: 1.54.',r2(F.ratio(N_.ca40))==='1.00'&&r2(F.ratio(N_.pb208))==='1.54'],
    ['s14','More than 3,000 nuclides are known. Only about 250 are stable.',COUNTS.known>3000&&Math.abs(COUNTS.stable-250)<10],['s14','calcium-40: 20 p, 20 n',N_.ca40.N===20],
    ['s15','Iron-56: N = 56 − 26 = 30',N_.fe56.N===30],['s15','N/Z = 30 ÷ 26 = 1.15',r2(F.ratio(N_.fe56))==='1.15'],['s15','126 ÷ 82 = 1.54',r2(F.ratio(N_.pb208))==='1.54'],
    ['s15','8 ÷ 6 = 1.33',r2(F.ratio(N_.c14))==='1.33'],['s15',"carbon's stable 1.00 and 1.17",r2(F.ratio(N_.c12))==='1.00'&&r2(F.ratio(N_.c13))==='1.17'],
    ['s15','carbon-14 · N/Z 1.33',true],['s16','Phosphorus-32 has 17 neutrons',N_.p32.N===17],['s16','phosphorus-31, has 16 neutrons',N_.p31.N===16],
    ['s17','Technetium (43) and promethium (61) have none either.',eq(COUNTS.noStable,[43,61])],['s17','lead, Z = 82',COUNTS.lastStableZ===82],['s17','about 2 × 10¹⁹ years',/about 2 × 10<sup>19<\/sup> years|about 2 × 10¹⁹ years/.test(F.READ)],
    ['s17','4.47 billion years',/4\.47 billion years/.test(F.READ)],
    ['s18','The IAEA lists 244 stable nuclides.',COUNTS.stable===244],['s18','140 are even-even. Only 4 are odd-odd.',COUNTS.ee===140&&COUNTS.oo===4],['s18','one even, one odd: 100',COUNTS.one===100],
    ['s18',"so are 51 other nuclides with odd numbers of protons",COUNTS.oddZ-1===51],
    ['s19','N/Z = 13 ÷ 11 = 1.18',r2(F.ratio(N_.na24))==='1.18'],['s19','12 ÷ 11 = 1.09',r2(F.ratio(N_.na23))==='1.09'],['s19','Radium-226: 88 protons, 138 neutrons',N_.ra226.N===138],
    ['s19','Nitrogen-13: 7 protons, 6 neutrons',N_.n13.N===6],['s19','1.51 × 10⁷ ÷ 890.8 = 1.70 × 10⁴',agrees(1.51e7/890.8/1e4,'1.70')],['s19','about 17,000 times',F.sigRound(1.51e7/890.8,2)==='17000'],
    ['s19','Fluorine-18: 9 protons, 9 neutrons',N_.f18.N===9],['s19','Stable fluorine-19 has 10 neutrons',N_.f19.N===10],
    ['s21','The atom now has 54 protons.',N_.xe131.Z===54],['s24','it now has 54 protons',N_.xe131.Z===54]].filter(Boolean);
  const NV=NUM.map(([sid,t,v])=>({sid,t,v:!!v,seen:has(sid,t)}));
  ok(`every number the slides print or draw, recomputed by facts.js and found on its slide or canvas (${NV.length} lines)`,NV.every(a=>a.v&&a.seen),NV.filter(a=>!a.v||!a.seen));

  /* 4. forbidden (plan section 10 item 2) */
  const canvasT=[].concat(...FR.map(x=>[].concat(...x.hosts.filter(h=>h.shown).map(h=>h.texts.concat(h.labels,h.units).map(t=>({at:x.sid+' f'+x.f,t}))))));
  const ELL=/…|\.\.\./;const noteEll=NT.map((n,i)=>ELL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean);
  ok('no ellipsis in any slide text, feedback line, canvas text, zoom unit or note',!DT.some(t=>ELL.test(t))&&!canvasT.some(x=>ELL.test(x.t))&&!noteEll.length,{noteEll});
  const HL=/half-life/i,hlS=DT.map((t,i)=>HL.test(t)?i+1:null).filter(Boolean),hlN=NT.map((n,i)=>HL.test(n.aside+' '+n.frames.join(' '))?i+1:null).filter(Boolean),hlC=canvasT.filter(x=>HL.test(x.t));
  ok(`"half-life" in student text only on slides 17 and 19 (found on ${hlS.join(', ')}), in notes only on slides 3, 16, 17 and 19 (found on ${hlN.join(', ')}), never on a canvas`,hlS.every(n=>[17,19].includes(n))&&hlN.every(n=>[3,16,17,19].includes(n))&&!hlC.length,{hlS,hlN,hlC});
  /* no nuclear equation: every arrow in student text is slide 6's chemical equation, or the page's review arrows "n → p" and "p → n" on the chart */
  const ARW=[].concat(...DT.map((t,i)=>(t.match(/\S+\s*→\s*\S+/g)||[]).map(m=>({s:i+1,m})))),arrC=canvasT.filter(x=>/→/.test(x.t)).map(x=>x.t);
  ok(`no nuclear equation with symbols on both sides: the arrows in student text are slide 6's chemical equation only (${ARW.map(a=>'slide '+a.s+' "'+a.m+'"').join(', ')}); on the canvas only "n → p" and "p → n" (${[...new Set(arrC)].join(', ')})`,
    ARW.every(a=>a.s===6&&/2O₂ → CO₂/.test(a.m))&&arrC.every(t=>/^(beta: )?n → p$|^p → n$/.test(t))&&!DT.some(t=>/\b\d+\s*[A-Z][a-z]?\s*\+\s*[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(t)),{ARW,arrC:[...new Set(arrC)]});
  const BADW=/binding energy|E ?= ?mc²|mass defect|fission|fusion/i,bS=DT.map((t,i)=>BADW.test(t)?i+1:null).filter(Boolean),bC=canvasT.filter(x=>BADW.test(x.t));
  const bN=NT.map((n,i)=>{const t=(n.aside+' '+n.frames.join(' ')).replace('11.4 fission, fusion and nuclear power','');return BADW.test(t)?i+1:null}).filter(Boolean);
  ok(`no "binding energy", "E = mc²", "mass defect", "fission" or "fusion" in student text, feedback, canvas or notes, but the cover notes' unit order ("11.4 fission, fusion and nuclear power")`,!bS.length&&!bC.length&&!bN.length&&/11\.4 fission, fusion and nuclear power/.test(notesOf(0)),{bS,bN,bC});
  const MG=/magic number/i,mgS=DT.some(t=>MG.test(t)),mgN=NT.map((n,i)=>{const t=n.aside+' '+n.frames.join(' ');return MG.test(t)?{i:i+1,honors:/Honors[^.]*magic numbers/i.test(t)}:null}).filter(Boolean);
  ok(`"magic number" only in notes, marked Honors (${mgN.map(m=>'slide '+m.i).join(', ')}); never on a slide`,!mgS&&mgN.length===1&&mgN.every(m=>m.honors),mgN);
  ['stripped of all its electrons','positron emission and electron capture'].forEach(t=>{const at=NT.map((n,i)=>(n.aside+' '+n.frames.join(' ')).includes(t)?i+1:null).filter(Boolean);
    ok(`Honors content "${t}" only in notes, marked Honors (slides ${at.join(', ')})`,at.length&&at.every(i=>new RegExp('Honors[^.]*'+t.split(' ')[0]).test(notesOf(i-1)))&&!DT.some(x=>x.includes(t)),at)});
  /* every canvas sentence 14 words or fewer */
  const CS=new Map();canvasT.forEach(x=>{if(/[A-Za-z]{2}/.test(x.t)&&!CS.has(x.t))CS.set(x.t,x.at)});
  const CSV=[...CS.entries()].map(([t,at])=>({t,at,w:Math.max(...sents(t).map(words))}));
  ok(`every canvas text is 14 words or fewer a sentence (${CSV.length} distinct texts; longest ${Math.max(...CSV.map(c=>c.w))} words)`,CSV.every(c=>c.w<=14),CSV.filter(c=>c.w>14));

  /* 5. a prediction before every outcome it asks about: [slide, prompt, host, outcome stage, the outcome's text, words no frame up to the
     prompt may show (DOM or canvas, outside the prompt), cue words] */
  const PR=[['s02','Spin both. Will they spin the same way?','s02-sim','spin','Egg 1 spins smoothly.',['spins smoothly','wobbles'],/smooth|wobble/i],
    ['s02','The shells match. What could be different inside?','s02-sim','open','Egg 1 is hard-boiled',['hard-boiled','raw'],/hard|raw|liquid/i],
    ['s03','Four extra neutrons. Which iodine do you think falls apart?','s03-sim','fate','Half of any iodine-131 sample decays in 8.02 days.',['8.02','lasts indefinitely'],/8\.02|lasts/i],
    ['s08','Which gives more energy per mole? Burning methane, or iodine-131 decaying?',null,null,'93,700,000',['93,700,000','890.8','105,000'],/93|890|times/i],
    ['s08','Heat a sample of iodine-131. Will its nuclei decay much faster?',null,null,'A decay rate barely changes',['barely changes','1% at most'],/barely|1%/i],
    ['s10','Something pulls them together. Up close, is it stronger or weaker than the push?','s10-sim','pull','Up close, it is stronger.',['it is stronger'],/stronger|weaker/i],
    ['s11','Lead-208 has 82 protons. About how many pairs push apart?','s11-sim','bars','Lead-208: 3,321 pairs.',['3,321','3321'],/3,?321/],
    ['s14','Keep only the stable ones. Where on the graph will they be?','s14-sim','light/stable','one narrow strip',['narrow strip','band of stability: ','stable only'],/strip|band/i],
    ['s16','Carbon-14 has too many neutrons. How could its nucleus fix that?',null,null,'A neutron becomes a proton (beta decay).',['becomes a proton','beta decay'],/proton|beta/i],
    ['s18',"Count each one's protons and neutrons. Mostly even, or mostly odd?",'s18-sim','split','140 are even-even.',['140','even-even'],/140|even-even|odd-odd/i]];
  const before=(sid,f)=>FR.filter(x=>x.s<sidx(sid)||x.sid===sid&&x.f<f);
  const cueLeak=[],PRS=[];
  for(const [sid,p,host,st,a,forb,rx] of PR){const R=slideFR(sid),pf=R.findIndex(r=>r.text.includes(p)),af=R.findIndex(r=>r.text.includes(a)||cvs(r).some(t=>t.includes(a))),hs=r=>host?(r.hosts.find(h=>h.id===host)||{}):{},
      sf=host?R.findIndex(r=>hs(r).shown&&hs(r).stage===st):af;
    const v=R[pf]||{text:'',hosts:[]},hay=[v.text.replace(p,'')].concat(cvs(v)).join(' | '),hit=forb.filter(w=>hay.includes(w));
    const earlier=pf<0?[]:before(sid,pf).filter(x=>x.sid===sid&&forb.some(w=>(x.text+' '+cvs(x).join(' ')).includes(w))).map(x=>x.sid+' f'+x.f);
    ok(`slide ${sn(sid)}: the prediction "${p}" (frame ${pf}) comes before ${host?host+' '+st+' (frame '+sf+') and ':''}its outcome "${a}" (frame ${af}); its frame shows ${host?(hs(v).shown?hs(v).stage:'no '+host):'no outcome'}, none of ${JSON.stringify(forb)}, and no earlier frame of the slide shows them`,
      pf>=0&&sf>pf&&af>pf&&!(host&&hs(v).shown&&hs(v).stage===st)&&/\?/.test(p)&&!hit.length&&!earlier.length,{hit,earlier,frames:R.map(r=>r.f+':'+(hs(r).shown?hs(r).stage:'-'))});
    const cs=R.slice(pf,Math.min(af,sf<0?af:sf)).map(r=>({f:r.f,c:r.cue.replace(/^Next\s*▶\s*/,'')}));PRS.push(sid+' f'+pf+': "'+cs.map(x=>x.c).join('", "')+'"');cs.filter(x=>rx.test(x.c)).forEach(x=>cueLeak.push(sid+' f'+x.f+': '+x.c))}
  ok(`the footer cue names no outcome while a prediction is open (${PR.length} predictions, from the prompt's frame to the frame before its outcome): ${PRS.join('; ')}`,!cueLeak.length,cueLeak);

  /* 6. the checks: against the page's bank; letters; layouts; alone; answers; cues */
  const CQ=await page.evaluate(()=>{const sub='₀₁₂₃₄₅₆₇₈₉',sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const X=e=>{if(!e)return null;const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
      c.querySelectorAll('.isn').forEach(s=>s.replaceWith(s.getAttribute('aria-label').split(',')[0]));
      c.querySelectorAll('sub').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sub[d])));c.querySelectorAll('sup').forEach(s=>s.replaceWith(s.textContent.replace(/\d/g,d=>sup[d]).replace(/−/g,'⁻')));return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()};
    return [...document.querySelectorAll('.card.check[id$="-check"], .card.check[id^="s04-q"], .card.check[id^="s24-p"]')].map(c=>({id:c.id,q:[...c.querySelectorAll('.q')].map(X).join(' '),opts:[...c.querySelectorAll('.opt')].map(o=>X(o.querySelector('span'))),
      right:[...c.querySelectorAll('.opt')].filter(o=>o.dataset.ok==='1'||o.classList.contains('right')).map(o=>o.querySelector('b').textContent),letters:[...c.querySelectorAll('.opt b')].map(b=>b.textContent),ans:X(c.querySelector('.ans')),
      fb:[...c.querySelectorAll('.opt')].map(o=>(o.dataset.fb||'').replace(/[\s\u00a0]+/g,' ')),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,mode:c.dataset.mode||null,reason:X(c.querySelector('.reason')),kids:[...c.children].map(e=>e.classList[0]||e.tagName.toLowerCase()),
      fbPx:Math.min(...[...c.querySelectorAll('.fb')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}))});
  const BANKID={s06:'u111-r1',s07:'u111-r2',s09:'u111-r3',s10:'u111-r4',s11:'u111-r5',s14:'u111-r6',s16:'u111-r7',s17:'u111-r11',s18:'u111-r10'};
  const RIGHT={s06:'B',s07:'C',s09:'A',s10:'C',s11:'B',s14:'A',s16:'C',s17:'B',s18:'A'};
  const LAY={s09:'row'};
  const cw=t=>htmlText(t).toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(w=>w.length>3||/^\d+$/.test(w));
  const share=(a,b)=>{const A=cw(a),B=cw(b);return A.length?A.filter(w=>B.includes(w)).length/A.length:1};
  /* which of the bank's options each of the deck's A, B, C is (the bank lists the correct option first; the fourth is the one cut) */
  const MAP={s06:[1,0,2],s07:[1,2,0],s09:[0,1,2],s10:[1,3,0],s11:[1,0,2],s14:[0,1,2],s16:[2,1,0],s17:[1,0,2],s18:[0,1,3]};
  const CB=Object.entries(BANKID).map(([sid,id])=>{const c=CQ.find(x=>x.id===sid+'-check'),it=LIVE.items[id];if(!c||!it)return {sid,id,missing:true};
    const map=c.opts.map((o,k)=>{const i=MAP[sid][k];return {i,s:+share(o,it.opts[i][0]).toFixed(2)}});
    const ri='ABC'.indexOf(RIGHT[sid]),distinct=new Set(map.map(m=>m.i)).size===3,rightOK=it.opts[map[ri].i][1]===1&&map.every((m,k)=>k===ri||it.opts[m.i][1]===0);
    const fbS=c.fb.map((f,k)=>+share(f.replace(/^Right\.\s*/,''),it.opts[map[k].i][2]+' '+(k===ri?it.opts[map[k].i][0]:'')).toFixed(2));
    const stem=+share(c.q,it.q).toFixed(2);
    return {sid,id,stem,map,rightOK,distinct,fbS,lay:c.lay,letters:c.letters,right:c.right,fbPx:c.fbPx,
      ok:stem>=.5&&distinct&&rightOK&&map.every(m=>m.s>=.4)&&fbS.every(s=>s>=.5)&&c.fb[ri].startsWith('Right.')&&c.fb.filter(f=>/^Right/.test(f)).length===1&&c.lay===(LAY[sid]||'col')&&eq(c.letters,['A','B','C'])&&c.fbPx>=34&&eq(c.right,[RIGHT[sid]])}});
  ok(`the nine checks against the page's bank: each stem shares its words with the bank's (${CB.map(c=>c.sid+' '+c.id+' '+c.stem).join(', ')}); each option is a bank option (three distinct), the right one the bank's correct one; each feedback line is the bank's for its option, cut (share ${CB.map(c=>c.fbS.join('/')).join(', ')}); one "Right." line; 34 px or more; slide 9 in one row, the others stacked`,
    CB.length===9&&CB.every(c=>c.ok),CB.filter(c=>!c.ok));
  const fbw=CQ.filter(c=>/-check$/.test(c.id)).every(c=>c.fb.every(f=>sents(f).every(s=>words(s)<=14)));
  ok('every feedback line\'s sentences are 14 words or fewer',fbw);
  ok(`the right letters as built (B3): ${Object.keys(RIGHT).map(s=>(CQ.find(x=>x.id===s+'-check')||{right:[]}).right.join('')).join(', ')} (slides 6, 7, 9, 10, 11: B, C, A, C, B; slides 14, 16, 17, 18: A, C, B, A); A 3, B 3, C 3; no letter twice in a row`,
    Object.keys(RIGHT).map(s=>(CQ.find(x=>x.id===s+'-check')||{right:[]}).right.join('')).join('')==='BCACBACBA');
  /* Predict now (B4): the page's ag1, ag3, ag5 with "Agree" and "Disagree" in one row, pick mode, no right option; the answers B, A, B on slide 24 */
  const AG=LIVE.ag,PNQ=[['s04-q1',0],['s04-q2',2],['s04-q3',4]];
  const pnBad=PNQ.filter(([id,k])=>{const c=CQ.find(x=>x.id===id);return !c||share(c.q,AG[k][0])<.8||!eq(c.opts,['Agree','Disagree'])||c.lay!=='row'||c.mode!=='pick'||c.right.length});
  ok('slide 4: the page\'s anticipation guide ag1, ag3 and ag5, each with "A Agree" and "B Disagree" in one row, pick mode, no answer',!pnBad.length,pnBad);
  const PA=[['s24-p1',0,'B','Disagree.'],['s24-p2',2,'A','Agree.'],['s24-p3',4,'B','Disagree.']];
  const paBad=PA.filter(([id,k,l,o])=>{const c=CQ.find(x=>x.id===id);const agree=AG[k][1]===1;return !c||!eq(c.right,[l])||c.opts[0]!==o||(l==='A')!==agree||share(c.reason,AG[k][2])<.5});
  const s24=slideFR('s24'),paF=PA.map(([id])=>s24.findIndex(x=>x.on.includes(id)));
  ok(`Predict now's answers B, A, B (the page's: ${PNQ.map(([,k])=>AG[k][1]?'agree':'disagree').join(', ')}) return on slide 24 one per frame (frames ${paF.join(', ')}), each with "Hands up if you predicted this." and the page's own feedback, cut; slide 4 gives none`,
    !paBad.length&&eq(paF,[0,1,2])&&paF.every(f=>s24[f].text.includes('Hands up if you predicted this.'))&&!PA.some(([id])=>DT[3].includes((CQ.find(x=>x.id===id)||{}).reason||'@@')),{paBad,paF});
  /* review 01, F1 (plan slide 24 as amended): each answer frame shows its slide-4 statement word for word under "Question k", above the
     picked chip (7.1 slide 24's form), and stays within 35 words */
  const stBad=PA.map(([id],j)=>{const c=CQ.find(x=>x.id===id)||{},q4=(CQ.find(x=>x.id==='s04-q'+(j+1))||{}).q,f=paF[j],w=f>=0?words(s24[f].text.replace(/^Question \d\s*/,'').replace(/Question \d/,'')):99;
    const k=c.kids||[],qi=k.indexOf('q'),oi=k.indexOf('opts');
    return {id,q:c.q,q4,w,order:k.join(' '),ok:!!q4&&c.q===q4&&k[0]==='tag'&&qi===1&&oi>qi&&k.slice(qi,oi).every(x=>x==='q')&&w<=35}}).filter(x=>!x.ok);
  ok(`F1: slide 24's answers each show the slide-4 statement word for word under "Question k", above the picked chip (${PA.map(([id],j)=>(CQ.find(x=>x.id===id)||{}).q).map(q=>'"'+q+'"').join(', ')}); each answer frame within 35 words`,!stBad.length,stBad);
  /* each check: alone, no answer before its answer frame; the answer frame next */
  const CK={s06:/comes through unchanged|stays the same|only the bonds/i,s07:/54 protons|xenon-131\. A fast|became a proton|proton count/i,s09:/= 21\b|\b21\./,s10:/very short reach|pull is gone|beyond its reach|it wins/i,
    s11:/adds pull|no charge|without push/i,s14:/bends toward more neutrons\.|1\.54/,s16:/phosphorus-32[^.]*beta|above the band\./i,s17:/no element beyond lead|bismuth too|decays very slowly/i,s18:/paired nucleons|held more tightly/i};
  for(const [sid,pre] of Object.entries(CK)){const R=slideFR(sid),qf=R.findIndex(r=>r.checkShown),af=R.findIndex(r=>r.ans);
    const shownH=r=>r.hosts.filter(h=>h.shown),Q=R[qf]||{hosts:[],outside:'',caps:[]},A=R[af]||{hosts:[]};
    ok(`slide ${sn(sid)} check frame ${qf}: the check alone (its subject in its stem), no animation and no caption shown, the answer line hidden, no option marked, no answer outside the card`,
      Q.checkShown&&!shownH(Q).length&&!Q.caps.length&&!Q.ans&&!Q.marked.length&&!pre.test(Q.outside),{shown:shownH(Q).map(h=>h.id+' '+h.stage),ans:Q.ans,marked:Q.marked,text:(Q.outside||'').match(pre)});
    ok(`slide ${sn(sid)} answer frame ${af}: the answer line shown, option ${RIGHT[sid]} marked right and no other, the question stepped back, no animation shown; the cue reads "answer" before it`,af===qf+1&&A.ans&&A.marked.length===1&&A.marked[0].includes('right')
      &&!shownH(A).length&&/answer/.test(Q.cue)&&!A.text.includes(CB.find(c=>c.sid===sid)?(CQ.find(x=>x.id===sid+'-check')||{}).q:'@@'),{af,qf,marked:A.marked,cue:Q.cue});
    const bf=R.slice(0,qf).filter(b=>b.ans||b.marked.length||pre.test(b.text)||cvs(b).some(l=>pre.test(l)));
    ok(`slide ${sn(sid)}: no frame before the check shows the answer line, a marked option or the answer, on the slide or its canvas (${pre.source})`,qf>=0&&!bf.length,bf.map(b=>b.f))}
  /* the answer pictures and cards only from their answer frame on (plan section 10 item 2's list) */
  const FIRST=(sid,id,pred)=>slideFR(sid).findIndex(x=>{const h=x.hosts.find(h=>h.id===id);return h&&h.shown&&pred(h)});
  const ansF=sid=>slideFR(sid).findIndex(r=>r.ans);
  const firstOn=(sid,id)=>slideFR(sid).findIndex(x=>x.on.includes(id));
  const firstT=(sid,rx)=>slideFR(sid).findIndex(x=>rx.test(x.text+' '+cvs(x).join(' ')));
  const AP=[['s06','chem/after',FIRST('s06','s06-sim',h=>h.stage==='chem/after')],['s07','nuc/after',FIRST('s07','s07-sim',h=>h.stage==='nuc/after')],['s07','"54 protons"',firstT('s07',/54 protons/)],
    ['s10','far',FIRST('s10','s10-sim',h=>h.stage==='far')],['s10','"pull is gone"',firstT('s10',/pull is gone/)],['s11','tug pn',FIRST('s11','s11-sim2',h=>h.stage==='pn')],['s11','lead-208\'s neutron chip',firstT('s11',/126 neutrons/)],
    ['s14','all/stable',FIRST('s14','s14-sim',h=>h.stage==='all/stable')],['s16','arrows',FIRST('s16','s16-sim',h=>h.stage==='arrows')],['s17','lead',FIRST('s17','s17-sim',h=>h.stage==='lead')],
    ['s17','"beyond lead" outside the check',slideFR('s17').findIndex(x=>/beyond lead/i.test(x.outside+' '+cvs(x).join(' ')))],['s18','the pairing card',firstOn('s18','s18-rule')]];
  const APV=AP.map(([sid,what,f])=>({sid,what,first:f,answer:ansF(sid),ok:ansF(sid)>=0&&(f<0||f>=ansF(sid))}));
  ok(`no answer picture or card before its answer frame: ${APV.map(a=>'slide '+sn(a.sid)+' '+a.what+' first on frame '+a.first+' (answer frame '+a.answer+')').join('; ')}`,APV.every(a=>a.ok)&&APV.filter(a=>a.first<0).length<=1,APV.filter(a=>!a.ok));
  const s9=slideFR('s09'),c9=canvasOfSlide('s09'),f78=firstT('s09',/= 78\b/),f146=firstT('s09',/146/),f56=firstT('s09',/= 56\b/);
  ok(`slide 9: no count chip on the canvas (no "78 neutrons", "146", "56" drawn); the counts first on the Watch, Finish-it and On-your-own frames (78 on frame ${f78}, 146 on ${f146}, 56 on ${f56})`,
    !c9.some(t=>/\b(78|146|56|53) (neutrons|protons)\b|^\d+ neutrons$/.test(t))&&f78===4&&f146===7&&f56===12,{c9});
  const f154=firstT('s15',/1\.54/),fcarb=FIRST('s15','s15-sim',h=>h.stage==='carbon'),we9a=firstT('s15',/8 ÷ 6 = 1\.33/);
  ok(`slide 15: no "1.54" before the Finish-it's answer (first on frame ${f154}); no carbon picture before we9's answer (picture first on frame ${fcarb}, the answer on ${we9a})`,f154===5&&we9a===7&&fcarb>we9a);
  /* decay colors: none on the chart before slide 16's rule card; on slide 19 only on na24/mode and f18/mode */
  const DC=[];FR.forEach(x=>x.hosts.filter(h=>h.shown&&h.sim==='chart').forEach(h=>{const dc=h.meta.decayColors||[];if(dc.length)DC.push({at:x.sid+' f'+x.f,stage:h.stage,dc})}));
  const rule16=firstOn('s16','s16-rule');
  ok(`decay colors on the chart only from slide 16's rule card (frame ${rule16}) on, and on slide 19 only on na24/mode and f18/mode (${DC.map(d=>d.at+' '+d.stage).join(', ')})`,
    DC.every(d=>d.at.startsWith('s16')&&+d.at.split(' f')[1]>rule16||d.at.startsWith('s17')||d.at.startsWith('s19')&&/mode$/.test(d.stage)),DC);
  /* the titles and the word cards that must not answer (plan call 11) */
  const TT=await page.evaluate(()=>Deck.slides.map(S=>S.el.dataset.title));
  ok(`the titles name the topic, not the answer: "${[5,6,13,16,17].map(i=>TT[i]).join('", "')}"`,eq([5,6,13,16,17].map(i=>TT[i]),['Methane burns','A nuclear change','Which nuclei are stable?','Past lead','Even or odd?']));

  /* 7. the words slide (B5): terms, Spanish and meanings; the glossary's Spanish; the legend six entries; the cognate strip */
  const WC=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(w=>({term:w.querySelector('.t').textContent.trim(),es:w.querySelector('.es').textContent.trim(),mean:w.querySelector('.m').textContent.replace(/[\s\u00a0]+/g,' ').trim()})));
  const WP=[['nuclear reaction','reacción nuclear','A change in the nucleus of an atom.'],['nucleon','nucleón','A proton or a neutron: either particle in a nucleus.'],['mass number','número másico','The number of protons plus neutrons in a nucleus (A).'],
    ['atomic number','número atómico','The number of protons in a nucleus (Z). It names the element.'],['isotope','isótopo','Atoms of one element with different numbers of neutrons.'],['nuclide','nucleido','One kind of nucleus, set by its protons and its neutrons.'],
    ['strong nuclear force','fuerza nuclear fuerte','The pull that holds a nucleus together.'],['band of stability','banda de estabilidad','The part of a graph of neutrons against protons where stable nuclei lie.'],['radioactive','radiactivo','Unstable: the nucleus gives off radiation on its own.']];
  const GL=LIVE.gloss,WCV=WP.map(([t,es,m],i)=>{const c=WC[i]||{},g=GL[t];return {t,ok:c.term===t&&c.es===es&&c.mean===m&&!!g&&g[1]===es&&sents(m).every(s=>words(s)<=14)}});
  ok(`slide 5: nine word cards, three per frame, term, Spanish and meaning as plan section 5 prints them, each Spanish the page's glossary's (${WP.map(w=>w[0]).join(', ')}); the band card says no "strip", the strong force card no reach, the reaction card no element change`,
    WC.length===9&&WCV.every(w=>w.ok)&&!/strip/i.test(WC[7].mean)&&!/reach|10⁻|close/i.test(WC[6].mean)&&!/element/i.test(WC[0].mean),WCV.filter(w=>!w.ok));
  const LG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .legend>span')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.remove());return c.textContent.replace(/[\s\u00a0]+/g,' ').trim()}));
  ok(`slide 5: the Unit 11 legend, six entries word for word ("${LG.join('", "')}"), on its own frame`,eq(LG,['proton (+)','neutron (no charge)','electron (−)','pull arrow','push arrow','stable nucleus']));
  const CG=await page.evaluate(()=>[...document.querySelectorAll('#s05 .cogs li')].map(e=>[e.querySelector('b').textContent.trim(),e.querySelector('i').textContent.trim()]));
  const cgWant=['chemical reaction','isotope notation','nucleus','proton','neutron','positron'];
  ok(`slide 5: the cognate strip, the glossary's other six terms with their Spanish (${CG.map(c=>c.join(' / ')).join(', ')})`,eq(CG.map(c=>c[0]),cgWant)&&CG.every(([t,es])=>GL[t]&&GL[t][1]===es));
  const ICANS=await page.evaluate(()=>[...document.querySelectorAll('#s05 .ican li')].map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim()));
  ok(`slide 5: the four "I can" lines, one per objective (${ICANS.map(t=>t.slice(0,6)).join(', ')})`,ICANS.length===4&&ICANS.every((t,i)=>t.startsWith('11.1.'+(i+1))));

  /* 8. B6: the captions frame by frame: every shown picture's model caption in its band, exactly; none on a frame with no picture */
  const CAPF=[];
  for(const x of FR){const shown=x.hosts.filter(h=>h.shown);const got=nb(x.caps.map(c=>c.t).filter(Boolean).join(' '));const want=nb(shown.map(h=>F.CAPTIONS[h.sim](h.stage)||'').filter(Boolean).join(' '));
    CAPF.push({at:x.sid+' f'+x.f,got,want,ok:shown.length?got===want:!got,px:Math.min(...x.caps.map(c=>c.px).concat([99]))})}
  const capBad=CAPF.filter(c=>!c.ok);
  ok(`B6: every frame's model captions are exactly its pictures' ("A sketch" on every nucleus and force sketch, the chart's IAEA line, slide 6's atom colors, none on the hook); none on a frame with no picture; 34 px or more (${CAPF.length} frames)`,!capBad.length&&CAPF.every(c=>c.px>=34),capBad.slice(0,12));
  ok('B6: the hook has no caption; the chart frames say "Data: IAEA chart of nuclides (2023). Each square is one nuclide."; slide 6 "Atom colors show the element. Electrons are not drawn."',
    slideFR('s02').every(x=>!x.caps.some(c=>c.t))&&FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='chart')).every(x=>x.caps.some(c=>c.t==='Data: IAEA chart of nuclides (2023). Each square is one nuclide.'))
    &&FR.filter(x=>x.hosts.some(h=>h.shown&&h.sim==='change'&&h.stage[0]==='c')).every(x=>x.caps.some(c=>c.t==='Atom colors show the element. Electrons are not drawn.')));

  /* review 01, F2: "N = A − Z" never breaks: in student text (the slides; the print run-sheet is the notes') inside a no-wrap span on one line, in a feedback line joined by no-break spaces */
  const NAZ=await page.evaluate(()=>{const out=[],fb=[];const tw=document.createTreeWalker(document.querySelector('#deck')||document.body,NodeFilter.SHOW_TEXT);let n;
    while(n=tw.nextNode()){const e=n.parentElement;if(!e.closest('.slide')||e.closest('script,style,.notes'))continue;const t=n.nodeValue;if(!/N[\s\u00a0]=[\s\u00a0]A[\s\u00a0]−[\s\u00a0]Z/.test(t))continue;
      const nw=e.closest('.nw');out.push({at:(e.closest('.slide')||{}).id+' '+((e.closest('[id]')||{}).id||''),nw:!!nw&&getComputedStyle(nw).whiteSpace==='nowrap',nb:/N\u00a0=\u00a0A\u00a0−\u00a0Z/.test(t)})}
    document.querySelectorAll('[data-fb]').forEach(o=>{if(/N[\s\u00a0]=[\s\u00a0]A[\s\u00a0]−[\s\u00a0]Z/.test(o.dataset.fb))fb.push({at:o.id,nb:/N\u00a0=\u00a0A\u00a0−\u00a0Z/.test(o.dataset.fb)})});return {out,fb}});
  const nazBad=NAZ.out.filter(x=>!x.nw||!x.nb).concat(NAZ.fb.filter(x=>!x.nb));
  ok(`F2: "N = A − Z" kept on one line: ${NAZ.out.length} places in student text, each in a no-wrap span (${[...new Set(NAZ.out.map(x=>x.at))].join(', ')}), and ${NAZ.fb.length} feedback line(s) with no-break spaces (${NAZ.fb.map(x=>x.at).join(', ')})`,
    !nazBad.length&&NAZ.out.length>=4&&['s09 s09-rule','s09 s09-ans','s12 s12-r3','s19 s19-steps'].every(a=>NAZ.out.some(x=>x.at.startsWith(a.split(' ')[0])&&x.at.includes(a.split(' ')[1]))),nazBad);
  /* review 01, F3: slide 19's data line runs under both columns, on one line, at 34 px; on the you do the picture and its line step out */
  const D19=[];for(const f of [0,9]){await page.evaluate(f=>Deck.go(18,f),f);await L.wait(page,300);
    D19.push(await page.evaluate(()=>{const e=document.getElementById('s19-cap-m0'),b=document.querySelector('#s19>.body'),cs=getComputedStyle(e),r=e.getBoundingClientRect(),br=b.getBoundingClientRect(),k=br.width/b.offsetWidth;
      return {parentIsBody:e.parentElement===b,disp:cs.display,px:parseFloat(cs.fontSize),lines:Math.round(r.height/k/parseFloat(cs.lineHeight)),spans:Math.abs(r.width-br.width)<2,lc:getComputedStyle(document.getElementById('s19-lc')).display,
        colTop:Math.abs(document.getElementById('s19-col').getBoundingClientRect().top-br.top)<2}}))}
  ok(`F3: slide 19's data line runs under both columns on one line at ${D19[0].px} px (frame 0: ${D19[0].lines} line); on the you do (frame 9) the picture and the line step out and the table has the whole body`,
    D19[0].parentIsBody&&D19[0].spans&&D19[0].lines===1&&D19[0].px>=34&&D19[1].disp==='none'&&D19[1].lc==='none'&&D19[1].colTop,D19);
  /* review 01, F4: slide 5's legend zoomed (re-flow) fits: every entry's text inside the card and the slide, with the card's margin */
  await page.evaluate(()=>Deck.go(4,4));await L.wait(page,300);
  const zu=await page.evaluate(()=>Deck.zoomUnits().map(u=>u.id||''));const zi=zu.indexOf('s05-leg');
  for(let i=0;i<=zi;i++){await page.keyboard.press('.');await L.wait(page,600)}
  const ZL=await page.evaluate(()=>{const ov=document.querySelector('.zflow'),card=ov&&ov.querySelector('.legend.card');if(!card)return null;const c=card.getBoundingClientRect(),sl=card.closest('.slide').getBoundingClientRect();
    return {z:+getComputedStyle(ov.firstElementChild).zoom,e:[...card.querySelectorAll(':scope>span')].map(sp=>{const r=document.createRange();r.selectNodeContents(sp);const q=r.getBoundingClientRect();
      return {t:sp.textContent.trim(),inCard:q.left>=c.left+20&&q.right<=c.right-20,inSlide:q.left>=sl.left&&q.right<=sl.right}})}});
  await page.keyboard.press('Escape');await L.wait(page,300);
  ok(`F4: slide 5's legend zoomed (unit ${zi+1} of frame 4, re-flow at ${ZL&&ZL.z.toFixed(2)} times): all six entries inside the card, 20 px or more from its edges, and on the slide`,
    !!ZL&&ZL.z>1&&ZL.e.length===6&&ZL.e.every(x=>x.inCard&&x.inSlide),ZL);

  /* 9. B7 timers; B8 notes */
  const TM=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,timer:x.timer,t:x.t}));
  const TMW=[['s03',60],['s12',90],['s13',90],['s19',240],['s21',30],['s21',60],['s21',90],['s22',30],['s22',60],['s22',90],['s23',30],['s23',60],['s23',90],['s24',180]];
  ok(`B7: the timers (${TM.map(t=>t.at+' '+t.timer+' s').join(', ')}): slide 3 60 s, 12 90 s, 13 90 s, 19 240 s, 21 to 23 30, 60 and 90 s, 24 180 s; each at most its frame's minutes`,
    eq(TM.map(t=>t.at.split(' ')[0]+':'+t.timer),TMW.map(([s,v])=>s+':'+v))&&TM.every(t=>t.timer<=t.t*60+1e-9),TM);
  const noNote=FR.filter(x=>!x.note.trim()).map(x=>x.sid+' f'+x.f);
  ok(`B8: every frame has a note (${FR.length} frames)`,!noNote.length,noNote);
  const ansNotes=Object.keys(RIGHT).map(sid=>{const x=slideFR(sid).find(r=>r.ans);return {sid,ok:!!x&&/the cut option D/.test(x.note)&&['A','B','C'].filter(l=>l!==RIGHT[sid]).every(l=>new RegExp('\\b'+l+' \\(').test(x.note))}});
  ok('B8: every answer frame\'s note gives the right option\'s reason and each wrong option\'s feedback, the cut fourth option included',ansNotes.every(a=>a.ok),ansNotes.filter(a=>!a.ok));
  const where=rx=>NT.map((n,i)=>rx.test(notesOf(i))?i+1:null).filter(Boolean);
  const MW=[1,2,3,4,5,6].map(n=>({n,at:where(new RegExp('Misconception '+n+' \\(the lesson sheet\\)'))}));
  ok(`B8: the six misconceptions in the notes (${MW.map(m=>m.n+' on '+m.at.join('/')).join('; ')})`,MW.every(m=>m.at.length));
  const BUD=JSON.parse(fs.readFileSync(path.join(__dirname,'budget.json'),'utf8'));
  const T=await page.evaluate(()=>({ids:Deck.slides.map(S=>S.id),periods:Deck.slides.map(S=>+S.el.dataset.period),titles:Deck.slides.map(S=>S.el.dataset.title),refs:Deck.slides.map(S=>S.el.dataset.ref),
    cls:Deck.slides.map(S=>[...S.el.classList].filter(c=>c!=='slide'&&c!=='current').join(' ')),mins:Deck.slides.map(S=>S.frames.map(f=>f.t||0)),checks:Deck.slides.filter(S=>S.el.querySelector('.card.check[id$="-check"]')).map(S=>S.id)}));
  const per=T.mins.map(m=>m.reduce((a,b)=>a+b,0)),P1=per.slice(0,12).reduce((a,b)=>a+b,0),P2=per.slice(12).reduce((a,b)=>a+b,0);
  const PLM=[0.5,2.25,3.25,2,3.25,3.25,3.25,4.25,5.75,3.75,4.75,3.75,2.5,4,3.75,4,3,3.75,7.25,1,3.25,3.25,3.25,5.5,1,0.5];
  const FMIN={s11:[0.25,0.25,0.5,0.25,1.0,0.5,1.0,0.25,0.25,0.5],s09:[0.25,1.0,0.25,0.25,0.25,0.25,0.5,0.25,1.0,0.5,0.5,0.5,0.25],s19:[0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,4.0,0.25,0.25,0.25]};
  ok(`B8: the minutes per frame add to budget.json and to plan section 5's minutes per slide (slide 11 ${FMIN.s11.join(', ')}, as amended at review 01); period 1 ${P1.toFixed(2)} and period 2 ${P2.toFixed(2)} minutes (40 and 46, each 47 or less)`,
    per.every((m,i)=>Math.abs(m-PLM[i])<1e-9)&&Math.abs(P1-40)<1e-9&&Math.abs(P2-46)<1e-9&&T.ids.every((id,i)=>Math.abs(BUD[id]-per[i])<1e-9)&&Object.entries(FMIN).every(([s,v])=>eq(T.mins[sidx(s)],v)),{per,BUD});
  const PT_=[['t-cover','The nucleus and its stability','Reading §11.1'],['t-hook','Two eggs','Reading §11.1 opener (a kitchen test)'],['t-launch','Two iodines','Reading §11.1 opener'],
    ['t-routine','Predict now','Reading §11.1 Before you read'],['t-words','Targets and words','Reading §11.1 Vocabulary'],['t-concept wide','Methane burns','Reading §11.1.1'],['t-concept wide','A nuclear change','Reading §11.1.1'],
    ['t-concept wide','Energy on two scales','Reading §11.1.1'],['t-concept wide','Counting nucleons','Reading §11.1.2'],['t-concept wide','What holds a nucleus together','Reading §11.1.2'],['t-concept wide','Every proton pushes','Reading §11.1.2'],
    ['t-summary tfill','One picture: a short pull against a long push','Reading §11.1 Review'],['t-turn two','Warm-up','Reading §11.1.1 to §11.1.2'],['t-concept wide','Which nuclei are stable?','Reading §11.1.3'],
    ['t-concept wide','Neutrons per proton','Reading §11.1.3'],['t-concept wide','Off the band: which way to decay','Reading §11.1.3'],['t-concept wide','Past lead','Reading §11.1.4'],['t-concept wide','Even or odd?','Reading §11.1.4'],
    ['t-example','Predict a decay: I do, we do, you do','Reading §11.1.3'],['t-routine','Checkpoint routine','Objectives 11.1.1 to 11.1.3'],['t-routine','Checkpoint 1','Objective 11.1.1'],
    ['t-routine','Checkpoint 2','Objective 11.1.2'],['t-routine','Checkpoint 3','Objective 11.1.3'],['t-routine t-exit','Predictions and exit ticket','Objectives 11.1.1 to 11.1.4'],['t-routine','Rate your learning','All objectives'],
    ['t-summary tnext','Next','Missions 11.1']];
  const tplBad=PT_.map(([c,t,r],i)=>({i:i+1,c,t,r,got:{c:T.cls[i],t:T.titles[i],r:T.refs[i]}})).filter(x=>!x.c.split(' ').every(k=>x.got.c.split(' ').includes(k))||x.got.t!==x.t||x.got.r!==x.r);
  ok(`slides s01 to s26: templates, titles and footer references as plan section 5 (data-period 1 on slides 1 to 12, 2 on 13 to 26)`,!tplBad.length&&eq(T.ids,Array.from({length:26},(_,i)=>'s'+String(i+1).padStart(2,'0')))&&eq(T.periods,T.ids.map((_,i)=>i<12?1:2)),tplBad);
  const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===11&&d.lesson===1);
  const MB=Object.entries(reg.mentions).filter(([k,v])=>T.titles[+k.split(':')[1]-1]!==v);
  ok(`the registry: checks ${reg.checks} = the slides with a graded check (${T.checks.join(', ')}); periods ${JSON.stringify(reg.periods)}; ${Object.keys(reg.mentions).length} mentions, each the title of the slide meant; built true`,
    reg.checks===9&&eq(T.checks,['s06','s07','s09','s10','s11','s14','s16','s17','s18'])&&eq(reg.periods,[[1,12],[13,26]])&&!MB.length&&reg.built===true,MB);

  /* 10. reduced motion: every moving stage at its end state on its frame; Next then Back restores every animation exactly */
  const MV={spin:1,nuclei:1,'chem/after':1,'nuc/after':1,far:1,c12:1,bars:1,'light/stable':1,'all/stable':1,split:1};
  const EN=[];FR.forEach(x=>x.hosts.filter(h=>h.shown&&MV[h.stage]).forEach(h=>EN.push({at:x.sid+' f'+x.f+' '+h.stage,k:(h.meta.cur||{}).k})));
  ok(`reduced motion: every moving stage shows its end state on its frame (${EN.length} host-frames)`,EN.length>=10&&EN.every(e=>e.k===1),EN.filter(e=>e.k!==1));
  const BK=[];
  for(const x of FR){if(!x.hosts.some(h=>h.shown))continue;const nf=slideFR(x.sid).length;if(x.f>=nf-1)continue;
    const r=await page.evaluate(([s,f])=>{const pick=()=>[...Deck.slides[s].el.querySelectorAll('.sim[data-sim]')].map(h=>{const m=Deck.sims[h.id].meta(),c=m.cur||{};return h.id+':'+Deck.sims[h.id].get()+':'+JSON.stringify(Object.assign({},c,{P:undefined,B:undefined,k:undefined}))});
      Deck.go(s,f);const a=pick();Deck.go(s,f+1);Deck.go(s,f);const b=pick();return {same:JSON.stringify(a)===JSON.stringify(b)}},[x.s,x.f]);
    BK.push({at:x.sid+' f'+x.f,same:r.same})}
  ok(`reduced motion: Next then Back restores every animation's stage and drawn state exactly (${BK.length} frames)`,BK.every(b=>b.same),BK.filter(b=>!b.same));

  /* 11. color (plan section 10 item 8), measured in this run's theme: the code's tokens against the panel and the cards; the marks on the
     discs; the legend's swatches and the sprite's marks; chips and labels 4.5 : 1, shapes 3 : 1 (7.1's contrast form) */
  const C=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5)),T={};['ink','muted','prot','neut','beta','alpha','pull','fis','card2','line','accent'].forEach(n=>T[n]=hex(v(n)));
    const mk=document.querySelector('#s05-leg .k-onprot'),mb=document.querySelector('#s05-leg .k-onbeta');
    return {card,slide,panel,T,onprot:mk?hex(getComputedStyle(mk).stroke):null,onbeta:mb?hex(getComputedStyle(mb).stroke):null,chip:hex(Deck.mix(T.ink,card,.93)),chipP:hex(Deck.mix(T.prot,card,.93)),chipN:hex(Deck.mix(T.neut,card,.93))}});
  const Tk=C.T,P=C.panel;
  const TXT={'labels --ink on the panel':contrast(Tk.ink,P),'labels --muted on the panel':contrast(Tk.muted,P),'"push", "atomic number Z" --prot on the panel':contrast(Tk.prot,P),'"neutrons: N = A − Z" --neut on the panel':contrast(Tk.neut,P),
    '"fast electron (e⁻)" --beta on the panel':contrast(Tk.beta,P),'"pull", "pull: only near neighbors" --pull on the panel':contrast(Tk.pull,P),'--ink chip':contrast(Tk.ink,C.chip),'--prot chip':contrast(Tk.prot,C.chipP),'--neut chip':contrast(Tk.neut,C.chipN),
    'slide text --ink on --card':contrast(Tk.ink,C.card),'captions --muted on --slide':contrast(Tk.muted,C.slide)};
  const SH={'proton --prot on the panel and the card':Math.min(contrast(Tk.prot,P),contrast(Tk.prot,C.card)),'neutron --neut':Math.min(contrast(Tk.neut,P),contrast(Tk.neut,C.card)),'electron --beta':Math.min(contrast(Tk.beta,P),contrast(Tk.beta,C.card)),
    'pull --pull':Math.min(contrast(Tk.pull,P),contrast(Tk.pull,C.card)),'alpha cells --alpha':contrast(Tk.alpha,P),'stable --ink':contrast(Tk.ink,P),'"other" cells\' and swatch\'s edge --muted':contrast(Tk.muted,P),
    'the legend\'s "+" on its proton':contrast(C.onprot,Tk.prot),'the legend\'s "−" on its electron':contrast(C.onbeta,Tk.beta)};
  const lt=Object.entries(TXT).sort((a,b)=>a[1]-b[1])[0],ls=Object.entries(SH).sort((a,b)=>a[1]-b[1])[0];
  ok(`${theme} theme: text and chips 4.5 : 1 or more (lowest ${lt[0]} ${lt[1].toFixed(2)})`,lt[1]>=4.5,TXT);
  ok(`${theme} theme: discs, arrows, cells, swatches and marks 3 : 1 or more (lowest ${ls[0]} ${ls[1].toFixed(2)})`,ls[1]>=3,SH);
  const REP={'--card2 known and other cells on the panel (their 1 px --muted edge carries them)':contrast(Tk.card2,P),'--fis (reserved for 11.4, not drawn)':contrast(Tk.fis,P)};

  ok('no console errors',!errors.length,errors);
  L.save('chem-'+theme+'.json',{res,contrast:{text:TXT,shapes:SH,reported:REP},captions:CAPF,timers:TM,checks:CB});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  console.log(`  contrast ${theme}: `+Object.entries(Object.assign({},TXT,SH,REP)).map(([a,b])=>a+' '+b.toFixed(2)).join('; '));
  const n=res.filter(r=>!r.pass).length;console.log(`chem 11.1 (${theme}): ${n?'FAIL ('+n+')':'PASS'} ${res.length} assertions`);await browser.close();process.exitCode=n?1:0;
})();
