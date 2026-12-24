// Facts audit of Lesson 1.1 as placed in the deck (brief 01 V2; plan section 10 item 2), in 6.6's pattern. facts.js reads every fact
// from the reading itself (unit1/reading-1-1.html: DAYS, the class log, the jar test, SORTS, SPOTS, SDS, GHSN, MEANS, ITEMS, LESSON.ag,
// GLOSS and the safety rules). On every frame that shows an animation: labels 36 px, shapes 60 px, nothing cut at an edge, the 12 px panel
// margin, a zoom sub-unit, the layout inside its room, its caption. Every meta() fact of facts.js STAGES (the rows scratch-check.js
// asserts on the bench) on every placed instance at the deck's own stages (by slide id, host, stage and room), and the stages each slide
// places. Values: the log table, every percent, temperature, volume, pinch count, time, flash and boiling point the slides print. Roles:
// the sorted entries in SORTS's bins, the kinds, the spots' lists against SPOTS, the rules against the reading's box, the word cards'
// Spanish against GLOSS (and the thirteen in slide 5's notes), the legend. Checks: every stem, option, right option, reason and feedback
// line against ITEMS (equal or a cut listed here, each with its reason), the letters of B3 and Predict now's against LESSON.ag. Colors:
// the role colors only on role labels (DOM and canvas), no value in a role color, --iv and --dv 4.5:1 on --card, --card2 and --slide and
// the marks inside the lesson tints 3:1 in both themes, the fixed colors identical. Captions on every frame (canvas and the log table),
// no status badge. Forbidden: no ellipsis, "prove" only in a wrong option, its feedback, a "not prove" sentence or a quoted error, no
// answer before its answer frame, the check frames of B2's table, no prediction frame showing its outcome, and the named cases of plan
// section 10. The text facts of slides 13, 14, 19 and 21 to 25; the phone on slide 2 only; ids, periods, hosts, checks and timers
// against the registry and B8; the notes B11 names; no console errors.
// Run by suite.py (DECK and OUT from the environment). Pattern copied from parts/lessons/6-6/chem.js and adapted; nothing imported.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path');
const F=require('./facts');const {eq,strip,contrast,CAPS,ITEM,GLOSS,SORTS,SPOTS,SDS,DAYS,LOG,JART,WARMT,RULES,ruleOk}=F;
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===1&&d.lesson===1);
const nb=s=>String(s).replace(/[\s\u00a0\u2009]+/g,' ').trim();
const sidx=sid=>+sid.slice(1)-1,SID=i=>'s'+String(i+1).padStart(2,'0');
const words=s=>nb(s).split(' ').filter(w=>/[A-Za-z]/.test(w)).length;
const AG=F.LESSON.ag||F.LESSON;

/* the checks: [slide, bank item, right letter, one row?] (plan section 5; B3) and every wording that differs from the bank: deck text →
   [bank text, reason]. A deck option, stem, reason or feedback line equals the bank's or is listed here. */
const CHECKS=[['s06','u11-s1','B',true],['s07','u11-r3','C',false],['s08','u11-s2','A',false],['s09','u11-s3','B',true],['s10','u11-s4','A',false],['s11','u11-r9','C',false],
  ['s12','u11-s5','B',false],['s15','u11-s6','C',false],['s16','u11-s7','A',false],['s17','u11-r13','B',false],['s18','u11-s8','C',false]];
const CUT={
  'It says what is seen and explains nothing. An inference would be a cause, such as “bacteria made the film”.':['It does not explain anything; it says what is seen. An inference would be a cause, such as "bacteria made the film".','plan slide 6: the bank\'s line split into sentences'],
  'The water is cloudier than on Day 1.':['The water is cloudier than it was last week.','plan call 4: the sorter\'s wording ("than on Day 1"), as the class log has no last week'],
  'This asks for an opinion, and it is too broad to test. A testable question names one change and one measurement.':['This asks for an opinion, and it is too broad to test in a class. A testable question names one change and one measurement.','plan slide 8: drops "in a class"'],
  'A team samples a pond, a creek and a lake on one day. It compares how clear each is. Which kind of investigation is it?':['A team samples water from a pond, a creek and a lake on one day and compares how clear each is. Which kind of investigation is it?','plan slide 9: the stem split for length (14 words a sentence)'],
  'Why does the sunny windowsill weaken the jar test?':['One group puts its 4-pinch jar on a sunny windowsill and the other jars in a dark cupboard. Why does this weaken the test?','plan call 4: the stem cut to keep the check frame at 35 words (the picture shows the windowsill)'],
  'The windowsill jar becomes the control.':['The windowsill jar has more food, so it is the control.','plan call 4: cut for the 35-word check frame'],
  'It does not; the probe still works.':['It does not weaken the test, because the light probe still works.','plan call 4: cut for the 35-word check frame'],
  'Light and warmth now differ too, so the food may not explain it.':['Light and temperature are no longer controlled, so either one, not the food, could explain a difference.','plan call 4: cut for the 35-word check frame'],
  'Every variable except the food must stay the same in all jars.':['Every variable except the food must stay the same in all jars, or the results cannot be pinned on the food.','plan slide 11: the reason cut to one sentence'],
  'The control gets no food. The problem is that light and warmth now differ too.':['The control gets no food. The problem is that a second variable, light and warmth, now differs as well.','plan slide 11: cut'],
  'A test can support it or show it wrong, but never prove it.':['A test can support it or show it is wrong, but never prove it.','readability: the audit reads the option\'s letter with its sentence (15 words); drops "is"'],
  'It must be testable, or no evidence could support it or rule it out.':['A hypothesis must be testable, or no evidence could ever support it or rule it out.','plan slide 12: cut'],
  'The Texas Safety Standards call for 15 minutes of rinsing. The teacher needs to know at once.':['The Texas Safety Standards call for 15 minutes of rinsing, and the teacher needs to know at once.','plan slide 16: split into two sentences'],
  'You need to know if a chemical is flammable and what its pictograms are. Which SDS section do you check first?':['On an SDS, where do you look first to find out whether a chemical is flammable and what its pictograms are?','plan slide 17: the bank\'s stem split into two sentences'],
  'Section 9 gives data such as the flash point. The hazard summary and pictograms are in section 2.':['Section 9 gives data such as the flash point, but the hazard summary with its pictograms is in section 2.','plan slide 17: split into two sentences'],
  'Ethanol’s SDS shows the flame pictogram. Which practice follows?':['Ethanol\'s SDS shows the flame pictogram. Which practice follows from it?','readability: the 35-word budget of the check frame (36 words; drops "from it")'],
  'The flame means flammable. Its precaution: keep it away from heat, sparks and flames.':['The flame means flammable; its precaution is to keep it away from ignition sources.','plan slide 18: "ignition sources" said as the sheet\'s P210 items'],
  'Keep the container tightly closed, because the vapor can catch fire.':['The SDS says to keep the container tightly closed, because the vapor can catch fire.','plan slide 18: cut'],
  // the answer lines of the four side-column answer frames (brief 02, R3): cut so the frame keeps 35 words with the dimmed options;
  // the full reason stays in the click feedback and the notes
  'Keep everything except the food the same.':['Every variable except the food must stay the same in all jars, or the results cannot be pinned on the food.','brief 02 R3: the answer line of slide 11'],
  'A later test could still show it wrong.':['A later test could always find a case it does not explain.','brief 02 R3: the answer line of slide 12'],
  'The Texas Safety Standards call for 15 minutes of rinsing.':['The Texas Safety Standards call for 15 minutes of rinsing, and the teacher needs to know at once.','brief 02 R3: the answer line of slide 16'],
  'The flame means flammable.':['The flame means flammable; its precaution is to keep it away from ignition sources.','brief 02 R3: the answer line of slide 18'],
};
const qn=s=>nb(s).replace(/[“”]/g,'"').replace(/[‘’]/g,'\'');
const CUTN={};Object.entries(CUT).forEach(([k,v])=>CUTN[qn(k)]=v);
const same=(deck,bank)=>{if(qn(deck)===qn(bank))return 'equal';const c=CUTN[qn(deck)];return c&&qn(c[0])===qn(bank)?'cut':null};
/* the word cards (plan section 5, call 14: the meaning cut from the glossary to 12 words or fewer) */
const WC=[['observation','what you see or measure: what is there, not why'],['inference','a possible reason for what you saw; it needs a test'],
  ['hypothesis','a possible explanation that can be tested, often if-then'],['independent variable','the variable you change on purpose'],
  ['dependent variable','the variable you measure to see if it responds'],['control group','the trial that gets no change, for comparing'],
  ['scientific law','describes a pattern: what happens, not why'],['scientific theory','a well-tested explanation of why patterns happen']];
const LEGEND=[['observation (seen or measured)','accent'],['inference (a possible reason)','e'],['independent variable (changed)','iv'],['dependent variable (measured)','dv']];
/* the stages each slide places, in order of first appearance (plan section 5) */
const PLACE={s02:['phone',['am','noon','warm']],s03:['aquarium',['day1','day5']],s06:['aquarium',['day5']],s08:['aquarium',['day5','ask']],s09:['studies',['desc','comp','exp']],
  s10:['jarTest',['setup','iv','dv','ctrl','control']],s11:['jarTest',['window','sun']],s12:['jarTest',['control','days','results','trend']],s15:['lawTheory',['law','inside','theory']],
  s16:['safetyLab',['scene','equip','hazards']],s17:['sds',['grid','s2','s9','s4']],s18:['ghs',['nine','corrosion','ethanol']],s19:['plan',['warm','pour','gear','tank']]};
/* B2's table: the check frame's stage and the answer frame's (null: the picture as it stands) */
const CKSTAGE={s06:['day5',null],s08:['day5','ask'],s10:['setup','control'],s11:['sun',null],s17:['grid','s2'],s18:['nine','ethanol']};
/* the timers of B8 */
const TW={s03:[60],s13:[90],s14:[90],s19:[180],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};

(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL11);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text, the visible blocks, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes'))continue;if(!vis(p))continue;t+=n.textContent+' '}return t.replace(/[\s\u00a0]+/g,' ').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),ans=document.getElementById(S.id+'-ans');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};const me=m.meta();
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,texts:me.texts||[],panel:window.__panel11(h.id)}});
        out.push({sid:S.id,s,f,t:fr.t,timer:fr.timer||0,label:fr.label||'',hosts:H,text:vtext(S.el),cue:document.getElementById('cue').textContent,
          pred:[...S.el.querySelectorAll('.pred')].filter(vis).map(e=>e.id),rules:[...S.el.querySelectorAll('.rule')].filter(vis).map(e=>e.id),
          ids:[...S.el.querySelectorAll('[id]')].filter(e=>!e.closest('.notes')&&vis(e)).map(e=>e.id),ans:vis(ans),check:vis(ck),
          marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id):[]})})});return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines), the notes, the titles */
  const DT=await page.evaluate(()=>Deck.slides.map(S=>{const c=S.el.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
    c.querySelectorAll('p,li,div,td,th,h2,.opt>b,span').forEach(e=>e.append(' '));return (c.textContent+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ')).replace(/[\s\u00a0]+/g,' ').trim()}));
  const NT=await page.evaluate(()=>Deck.slides.map(S=>((S.el.querySelector('.notes')||{textContent:''}).textContent+' '+S.frames.map(fr=>fr.note||'').join(' ')).replace(/[\s\u00a0]+/g,' ').trim()));
  const META=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.el.dataset.title||'',period:S.el.dataset.period,hosts:[...S.el.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
    timer:!!S.el.querySelector('.timer'),checks:[...S.el.querySelectorAll('.check')].filter(c=>!c.dataset.mode||c.dataset.mode==='quiz').length,badges:S.el.querySelectorAll('.sbadge,.badge').length})));
  const canvasT=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>h.texts.forEach(t=>canvasT.push({at:x.sid+' f'+x.f,sim:h.sim,t}))));

  /* 1. every frame that shows an animation: the floors and the caption */
  const CAPOF=(sim,st)=>({aquarium:CAPS.aq,jarTest:CAPS.jar,safetyLab:CAPS.lab,ghs:CAPS.ghs,lawTheory:CAPS.law,plan:st==='warm'?CAPS.jar:st==='tank'?CAPS.aq:CAPS.lab})[sim];
  let frames=0;const AT={};
  for(const x of FR)for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=60))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+m.room);
    const c=CAPOF(v.sim,v.stage);if(c!==undefined&&!(m.caption===c&&(m.facts||{}).caption===c))bad.push('caption "'+m.caption+'"');
    if(v.sim==='sds'&&!(m.banner===CAPS.sdsb&&(m.facts||{}).sample===CAPS.sds))bad.push('the SDS banner or sample line');
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    ok(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): labels ${v.minFont} px, shapes ${m.minShape} px, nothing cut, ${v.panel.min} px inside the panel, ${v.units} sub-unit(s), inside its room (${m.room})${c!==undefined?', the caption':''}`,!bad.length,bad)}
  ok(`frames with an animation: ${frames} host-frames; one host per animation slide, named <slide>-sim`,frames>0&&META.every(M=>M.hosts.length<=1&&M.hosts.every(h=>h.startsWith(M.id+'-sim:'))),META.filter(M=>M.hosts.length).map(M=>M.hosts));
  /* 2. the facts of section 4 at every placed instance; the stages each slide places */
  const placed=Object.values(AT);
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'}`,!unplaced.length,unplaced);
  const PL={};FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const p=PL[x.sid]=PL[x.sid]||[h.sim,[]];if(!p[1].includes(h.stage))p[1].push(h.stage)}));
  ok(`each slide places the plan's animation and stages in order (${Object.entries(PLACE).map(([k,[a,s]])=>k+' '+a+' '+s.join('/')).join('; ')})`,eq(PL,PLACE),PL);
  ok('the phone (the hook\'s everyday model) on slide 2 only: no other host draws it, no other slide says "phone"',FR.every(x=>x.hosts.every(h=>h.sim!=='phone'||x.sid==='s02'))&&DT.every((t,i)=>i===1||!/\bphones?\b/i.test(t)),DT.map((t,i)=>/\bphones?\b/i.test(t)?SID(i):null).filter(Boolean));

  /* 3. values */
  const LT=await page.evaluate(()=>{const t=document.querySelector('#s07-log table');return {head:[...t.querySelectorAll('th')].map(e=>e.textContent.trim()),rows:[...t.querySelectorAll('tbody tr')].map(r=>[...r.cells].map(c=>c.textContent.trim())),
    cap:(document.querySelector('#s07-log .simcap')||{}).textContent}});
  ok(`slide 7's log table: headings ${LT.head.join(' | ')} and rows ${LT.rows.map(r=>r.join(', ')).join(' / ')} are the reading's class log`,eq(LT.head,LOG.head)&&eq(LT.rows,LOG.rows),{deck:LT,reading:LOG});
  const logF=slideFR('s07').filter(x=>x.ids.includes('s07-log'));
  ok(`slide 7's log table carries "${CAPS.jar}" on every frame it shows (${logF.length} frames; the reading's caption: "${LOG.caption}")`,LT.cap===CAPS.jar&&logF.length===slideFR('s07').length&&logF.every(x=>x.text.includes(CAPS.jar)),LT.cap);
  const PCT={'98':'DAYS Day 1, the log Day 1','86':'the log Day 3','71':'DAYS Day 5, the log Day 5','97':'the jar test, 0 pinches','90':'the jar test, 1 pinch','82':'the jar test, 2 pinches','64':'the jar test, 4 pinches'};
  ok('the percents\' sources are the reading\'s',DAYS[0].light===98&&DAYS[1].light===71&&LOG.rows.map(r=>r[2]).join()==='98,86,71'&&JART.light.join()==='97,90,82,64');
  const HOOK={[F.PHONE.am.pct]:'the plan\'s hook (7:00 a.m.)',[F.PHONE.noon.pct]:'the plan\'s hook (12:00 p.m.)'};
  const pcts=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+(?:\.\d+)?)\s?%/g)].map(m=>({sid:SID(i),v:m[1]})))),badP=pcts.filter(p=>!PCT[p.v]&&!(p.sid==='s02'&&HOOK[p.v]));
  ok(`every percent the slides print (${[...new Set(pcts.map(p=>p.v+'%'))].join(', ')}) is a reading's value (DAYS, the log, the jar test), or on slide 2 the plan's hook (100% and 20%)`,!badP.length&&pcts.length>0,badP);
  const TC={'25.0':'the log Day 1','25.8':'the log Day 3','26.5':'DAYS Day 5, the log Day 5','20':'SORTS.kind (two jars at 20 °C)','30':'SORTS.kind (two at 30 °C)','13':'the sheet\'s flash point (section 9)','78':'the sheet\'s boiling point (section 9)'};
  ok('the temperatures\' sources are the reading\'s',LOG.rows.map(r=>r[1]).join()==='25.0,25.8,26.5'&&eq(WARMT,[20,30])&&SDS[8].text.includes('Flash point: 13 °C')&&SDS[8].text.includes('Boiling point: 78 °C'));
  const temps=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+(?:\.\d+)?)\s?°C/g)].map(m=>({sid:SID(i),v:m[1]})))),badT=temps.filter(p=>!TC[p.v]);
  ok(`every temperature the slides print (${[...new Set(temps.map(p=>p.v+' °C'))].join(', ')}) is a reading's value`,!badT.length&&temps.length>0,badT);
  const mls=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+)\s?mL/g)].map(m=>({sid:SID(i),v:+m[1]}))));
  ok(`every volume the slides print (${mls.map(m=>m.sid+' '+m.v+' mL').join(', ')}) is the jar test's ${JART.mL} mL`,mls.length>0&&mls.every(m=>m.v===JART.mL),mls);
  const tms=[].concat(...DT.map((t,i)=>[...t.matchAll(/(\d+)\s?(minutes?|seconds?)/g)].map(m=>({sid:SID(i),v:m[1]+' '+m[2]})))),TM={'15 minutes':'rule 5 and SPOTS (the eyewash)','20 seconds':'rule 6'};
  ok(`every time the slides print (${[...new Set(tms.map(m=>m.v))].join(', ')}) is the reading's (${Object.entries(TM).map(([k,v])=>k+': '+v).join('; ')})`,tms.length>0&&tms.every(m=>TM[m.v])&&RULES[4].t.includes('15 minutes')&&RULES[5].t.includes('20 seconds')&&SPOTS[2].say.includes('15 minutes'),tms.filter(m=>!TM[m.v]));
  const s10=DT[9],s12=DT[11];
  ok(`slide 10's setup card: "Four jars each hold ${JART.mL} mL of clean tank water." and "They get ${JART.pinches.slice(0,3).join(', ')} or ${JART.pinches[3]} pinches of food." (the jar test's text)`,s10.includes(`Four jars each hold ${JART.mL} mL of clean tank water.`)&&s10.includes(`They get ${JART.pinches.slice(0,3).join(', ')} or ${JART.pinches[3]} pinches of food.`)&&JART.text);
  ok(`slide 12's results card: "Light passing through after two days: ${JART.light.join('%, ')}%." (the jar test's table, in its order)`,s12.includes(`Light passing through after two days: ${JART.light.join('%, ')}%.`));
  ok('slide 10\'s control group is the jar with no food (the 0-pinch jar)',s10.includes('The jar with no food is the control group.')&&JART.pinches[0]===0);
  ok('slide 17\'s cards: "Its 16 sections are in the same order on every sheet." (the sheet\'s sixteen) and "Flash point: 13 °C." (section 9)',DT[16].includes('Its 16 sections are in the same order on every sheet.')&&SDS.length===16&&DT[16].includes('Flash point: 13 °C.')&&SDS[8].text.includes('Flash point: 13 °C'));

  /* 4. roles */
  const R6=await page.evaluate(()=>[...document.querySelectorAll('#s06-bins .bin')].map(b=>({bin:b.querySelector('.binh').textContent.trim(),ents:[...b.querySelectorAll('.ent')].map(e=>e.textContent.trim())})));
  const binOf=t=>{const c=SORTS.aqua.cards.find(c=>nb(strip(c.t))===nb(t));return c?SORTS.aqua.bins.find(b=>b[0]===c.b)[1]:null};
  ok(`slide 6: every sorted entry sits in the bin SORTS.aqua gives it (${R6.map(b=>b.bin+': '+b.ents.length).join(', ')}); the film is not sorted`,eq(R6.map(b=>b.bin),SORTS.aqua.bins.map(b=>b[1]))&&R6.every(b=>b.ents.length===2&&b.ents.every(e=>binOf(e)===b.bin))&&!R6.some(b=>b.ents.some(e=>/film/.test(e))),R6);
  const K9=await page.evaluate(()=>[1,2,3].map(k=>(document.getElementById('s09-k'+k)||{textContent:''}).textContent.replace(/\s+/g,' ').trim()));
  ok(`slide 9's three cards name SORTS.kind's bins in order (${K9.map(k=>k.split(':')[0]).join(', ')})`,K9.every((k,i)=>k.startsWith(SORTS.kind.bins[i][1]+':')),K9);
  const SP=await page.evaluate(()=>['s16-eq','s16-hz'].map(id=>[...document.querySelectorAll('#'+id+' li')].map(l=>l.textContent.replace(/\s+/g,' ').trim())));
  const wantSP=[SPOTS.map((s,i)=>s.e?(i+1)+'. '+s.n:null).filter(Boolean),SPOTS.map((s,i)=>!s.e?(i+1)+'. '+s.n:null).filter(Boolean)];
  ok(`slide 16's lists are SPOTS' names by kind (equipment ${SP[0].join(', ')}; hazards ${SP[1].join(', ')})`,eq(SP,wantSP),{deck:SP,want:wantSP});
  ok('slide 16\'s key: "green sign: safety equipment" and "yellow sign: hazard", each with a small sign',await page.evaluate(()=>{const k=[...document.querySelectorAll('#s16 .skey')];return k.length===2&&/green sign: safety equipment/.test(k[0].textContent)&&/yellow sign: hazard/.test(k[1].textContent)&&k.every(e=>e.querySelector('svg'))}));
  const RL=await page.evaluate(()=>[1,2,3,4,5,6].map(k=>(document.getElementById('s16-r'+k)||{textContent:''}).textContent.replace(/\s+/g,' ').trim()));
  ok(`slide 16's six rules are the reading's box, in order (cuts: ${Object.values(F.RULECUT).map(c=>'rule '+c.n+' '+c.why).join('; ')})`,RL.every((r,i)=>r.startsWith((i+1)+'. ')&&ruleOk(i+1,r.slice(3))),RL);
  const WD=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(w=>{const t=w.querySelector('.t').cloneNode(true);const es=t.querySelector('.es');const e=es?es.textContent.trim():'';if(es)es.remove();
    return {term:t.textContent.trim(),es:e.replace(/^\(|\)$/g,''),m:w.querySelector('.m').textContent.trim(),icon:!!w.querySelector('svg use')}}));
  ok(`slide 5: eight word cards, each with its icon, the term, the Spanish exactly as GLOSS has it and the plan's meaning of 12 words or fewer (${WD.map(w=>w.term+' ('+w.es+')').join(', ')})`,
    WD.length===8&&WD.every((w,i)=>w.term===WC[i][0]&&GLOSS[w.term]&&w.es===GLOSS[w.term].es&&w.m===WC[i][1]&&words(w.m)<=12&&w.icon),WD.map(w=>({...w,gloss:GLOSS[w.term]})));
  const o13=Object.keys(GLOSS).filter(a=>!WC.some(w=>w[0]===a)).map(a=>{const m=new RegExp('(?:^|[;:,.] )'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' \\(([^()]+)\\)').exec(NT[4]);return m?[a,m[1]]:null}).filter(Boolean);
  ok(`slide 5's notes: the Spanish of the thirteen terms not on the words slide, each GLOSS's (${o13.map(([a,b])=>a+' '+b).join('; ')})`,o13.length===13&&o13.every(([a,b])=>GLOSS[a].es===b),o13);
  const LG=await page.evaluate(()=>{const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const cs=getComputedStyle(document.documentElement);
    return [...document.querySelectorAll('#s05-leg .lg')].map(e=>{const t=e.parentElement.textContent.replace(/\s+/g,' ').trim(),c=hex(getComputedStyle(e.parentElement.querySelector('[class^="r-"],[class*=" r-"]')||e.parentElement).color);
      return {t,c,tok:['accent','e','iv','dv'].find(k=>hex(cs.getPropertyValue('--'+k).trim())===c)||null}})});
  ok(`slide 5's legend: the four entries word for word, each in its color (${LG.map(l=>l.t+' '+l.tok).join(', ')})`,eq(LG.map(l=>[l.t,l.tok]),LEGEND),LG);

  /* 5. checks: wording against the bank, the right option, the letters, the layout */
  const CK=await page.evaluate(()=>[...document.querySelectorAll('.check')].map(c=>({id:c.id,mode:c.dataset.mode||'',q:(c.querySelector('.q')||{textContent:''}).textContent.replace(/\s+/g,' ').trim(),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,
    opts:[...c.querySelectorAll('.opt')].map(o=>({l:o.querySelector('b').textContent.trim(),ok:o.dataset.ok,t:(o.querySelector('span')||o).textContent.replace(/\s+/g,' ').trim(),fb:o.dataset.fb||''})),
    ans:(c.querySelector('.ans')||{textContent:''}).textContent.replace(/\s+/g,' ').trim()})));
  const CKV=[];
  for(const [sid,item,L_,row] of CHECKS){const c=CK.find(x=>x.id===sid+'-check'),B=ITEM(item),bad=[],cuts=[];if(!c){ok(`${sid}: a check`,false);continue}
    const sq=same(c.q,B.q);if(!sq)bad.push('stem');else if(sq==='cut')cuts.push('stem');
    const map=c.opts.map(o=>{const k=B.opts.findIndex(b=>same(o.t,b.t));if(k<0)bad.push('option '+o.l);else if(same(o.t,B.opts[k].t)==='cut')cuts.push('option '+o.l);return k});
    if(new Set(map).size!==B.opts.length||map.length!==B.opts.length)bad.push('options not one each of the bank\'s');
    const right=c.opts.filter(o=>o.ok==='1');if(right.length!==1||right[0].l!==L_||!B.opts[map[c.opts.indexOf(right[0])]]||!B.opts[map[c.opts.indexOf(right[0])]].right)bad.push('right option');
    const reason=B.opts.find(b=>b.right).fb.replace(/^Correct\.\s*/,'');
    const ar=c.ans.replace(new RegExp('^'+L_+'\\.\\s*'),'');if(!c.ans.startsWith(L_+'. '))bad.push('answer letter');const sa=same(ar,reason);if(!sa)bad.push('reason');else if(sa==='cut')cuts.push('reason');
    c.opts.forEach((o,i)=>{const b=B.opts[map[i]];if(!b)return;const fb=o.ok==='1'?o.fb.replace(/^Correct\.\s*/,''):o.fb,want=o.ok==='1'?reason:b.fb;
      if(o.ok==='1'&&!o.fb.startsWith('Correct. '))bad.push('feedback '+o.l+' "Correct."');const s=same(fb,want);if(!s)bad.push('feedback '+o.l);else if(s==='cut')cuts.push('feedback '+o.l);
      if(o.fb.split(/(?<=[.?!][”"’)]?)\s+/).some(x=>words(x)>14))bad.push('feedback '+o.l+' sentence over 14 words')});
    if((c.lay==='row')!==row)bad.push('layout '+c.lay);
    CKV.push({sid,item,letter:L_,cuts});
    ok(`slide ${sidx(sid)+1} (${item}): the stem, options, right option ${L_}, reason and feedback are the bank's${cuts.length?' (cuts listed: '+cuts.join(', ')+')':''}; options ${row?'in one row':'stacked'}`,!bad.length,{bad,deck:c})}
  ok(`the letters as built: slides 6 to 12 ${CKV.slice(0,7).map(c=>c.letter).join(', ')}; 15 to 18 ${CKV.slice(7).map(c=>c.letter).join(', ')} (B3)`,CKV.map(c=>c.letter).join('')==='BCABACBCABC');
  ok(`${CK.filter(c=>!c.mode).length} checks, as the registry's ${REG.checks}`,CK.filter(c=>!c.mode).length===REG.checks);
  const P4=CK.filter(c=>/^s04-q/.test(c.id)),P24=CK.filter(c=>/^s24-p/.test(c.id));
  const PN=[['B',0,'No, the bacteria part is an inference.'],['A',3,'The hypothesis is supported, not proven.'],['C',4,'Yes, it can seriously irritate the eyes.']];
  ok(`Predict now: Q1 (ag1, two options, one row), Q2 (ag4) and Q3 (ag5) stacked, in pick mode; its answers ${PN.map(p=>p[0]).join(', ')} are the anticipation guide's (ag1, ag4 and ag5 are false statements)`,
    P4.length===3&&P4.every(c=>c.mode==='pick')&&P4[0].opts.length===2&&P4[0].lay==='row'&&P4[1].lay==='col'&&P4[2].lay==='col'&&PN.every(([l,a,t],i)=>AG[a][1]===0&&(P4[i].opts.find(o=>o.l===l)||{}).t===t),P4.map(c=>c.opts));
  const A24=await page.evaluate(()=>[1,2,3].map(k=>{const e=document.getElementById('s24-p'+k);return {k:(e.querySelector('.opt b')||{textContent:''}).textContent.trim(),t:(e.querySelector('.opt span')||{textContent:''}).textContent.trim(),
    why:[...e.querySelectorAll('p:not(.tag)')].map(p=>p.textContent.trim()).join(' ')}}));
  const WHY=['Nobody has seen the bacteria. The cloudiness is the observation.','A later test could always find a case it does not explain.','Ethanol is highly flammable and causes serious eye irritation.'];
  ok(`slide 24 returns the answers ${A24.map(a=>a.k).join(', ')} with "Hands up if you predicted this." and the anticipation guide's own feedback, cut (${WHY.join(' / ')})`,
    eq(A24.map(a=>a.k),PN.map(p=>p[0]))&&A24.every((a,i)=>PN[i][2].toLowerCase().includes(a.t.toLowerCase())&&a.why.includes(WHY[i])&&WHY[i].split('. ').every(s=>AG[PN[i][1]][2].includes(s.replace(/\.$/,''))))&&DT[23].includes('Hands up if you predicted this.'),A24);

  /* 6. colors: contrast in both themes, the fixed colors, the role colors only on role labels */
  const CT={};
  for(const th of ['light','dark']){CT[th]=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const o={};['card','card2','slide','ink','iv','dv','e','accent','water','cloud','beam','glass','atomA','atomB','metal','film','plant','safe','warnY','ghsred'].forEach(n=>o[n]=hex(v(n)));
    o.panel=hex(Deck.mix(o.card,o.slide,.5));o.tcloud=hex(Deck.mix(o.water,o.cloud,.45));return o},th)}
  await page.evaluate(th=>Deck.theme(th),theme);
  const CR={};for(const th of ['light','dark']){const c=CT[th];CR[th]={};for(const r of ['iv','dv'])for(const b of ['card','card2','slide'])CR[th]['--'+r+' on --'+b]=+contrast(c[r],c[b]).toFixed(2);
    for(const [n,a,b] of [['--ink edge on --water','ink','water'],['--ink edge on --cloud','ink','cloud'],['--ink edge on --beam','ink','beam'],['--ink edge on --glass','ink','glass'],['--ink edge on --atomA','ink','atomA'],['--ink edge on --atomB','ink','atomB'],
      ['--ink edge on --metal','ink','metal'],['the film edge #10201c on --film',null,'film'],['--plant in --water','plant','water'],['--ink edge in the clouded tank water','ink','tcloud']])CR[th][n]=+contrast(a?c[a]:'#10201c',c[b]).toFixed(2)}
  ok(`--iv and --dv 4.5:1 or more on --card, --card2 and --slide in both themes (${['light','dark'].map(th=>th+' '+Object.entries(CR[th]).filter(([k])=>/^--[id]v on/.test(k)).map(([,v])=>v).join('/')).join('; ')})`,
    ['light','dark'].every(th=>Object.entries(CR[th]).filter(([k])=>/^--[id]v on/.test(k)).every(([,v])=>v>=4.5)),CR);
  ok(`marks inside the lesson tints 3:1 or more in both themes (lowest: ${['light','dark'].map(th=>{const e=Object.entries(CR[th]).filter(([k])=>!/^--[id]v on/.test(k)).sort((a,b)=>a[1]-b[1])[0];return th+' '+e[0]+' '+e[1]}).join('; ')})`,
    ['light','dark'].every(th=>Object.entries(CR[th]).filter(([k])=>!/^--[id]v on/.test(k)).every(([,v])=>v>=3)),CR);
  ok(`the token values: --iv ${CT.light.iv}/${CT.dark.iv}, --dv ${CT.light.dv}/${CT.dark.dv}, the dark --e ${CT.dark.e} (B12)`,CT.light.iv==='#a35200'&&CT.dark.iv==='#ffb25e'&&CT.light.dv==='#2b55b8'&&CT.dark.dv==='#8fb3ff'&&CT.dark.e==='#cc99ff');
  ok(`the fixed sign and GHS colors identical in both themes (--safe ${CT.light.safe}, --warnY ${CT.light.warnY}, GHS red ${CT.light.ghsred})`,['safe','warnY','ghsred'].every(k=>CT.light[k]===CT.dark[k])&&CT.light.safe==='#1f7a4d'&&CT.light.warnY==='#f7c600'&&CT.light.ghsred==='#d8231f');
  const RC=await page.evaluate(()=>{const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const cs=getComputedStyle(document.documentElement),v=n=>hex(cs.getPropertyValue('--'+n).trim());
    const R={iv:v('iv'),dv:v('dv'),e:v('e'),accent:v('accent')};const o=[];
    document.querySelectorAll('.slide *').forEach(e=>{if(e.closest('.notes,svg,script,style'))return;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim()).map(n=>n.nodeValue.trim()).join(' ');if(!own)return;
      const c=hex(getComputedStyle(e).color),k=Object.keys(R).find(k=>R[k]===c);if(k)o.push({sid:e.closest('.slide').id,k,t:own.replace(/\s+/g,' ')})});return o});
  const ROLE=/^(independent variable|dependent variable|inference|Inference|Independent variable|Dependent variable|a possible reason|change: [a-z ]+|measure: [a-z ]+)$/;
  const VAL=/\d+(\.\d+)?\s?(%|°C|mL|pinch|minutes?|seconds?)/;
  const badRC=RC.filter(r=>r.k!=='accent'&&!ROLE.test(r.t)),valRC=RC.filter(r=>VAL.test(r.t));
  ok(`DOM: the role colors --iv, --dv and --e only on role labels (${[...new Set(RC.filter(r=>r.k!=='accent').map(r=>r.k+' "'+r.t+'"'))].join(', ')}); no value in a role color or --accent`,!badRC.length&&!valRC.length,{badRC,valRC});
  const used=[];placed.forEach(({x,v})=>((v.meta.facts||{}).used||[]).forEach(u=>used.push({at:x.sid+' '+v.stage,...u})));
  const ROLEC=/^(independent variable: .+|dependent variable: .+|\d pinch(es)?|change: .+|measure: .+|Light passing through after two days|light probe|probe|measure: light)$/;
  const badU=used.filter(u=>['iv','dv','e'].includes(u.c)&&!ROLEC.test(u.t)),valU=used.filter(u=>/%|°C/.test(u.t)&&u.c!=='ink');
  ok(`canvas: the role colors only on role labels (${[...new Set(used.filter(u=>u.c!=='ink'&&u.c!=='muted').map(u=>u.c+' "'+u.t+'"'))].join(', ')}); no readout or temperature in a role color`,!badU.length&&!valU.length,{badU,valU});

  /* 7. captions and badges */
  ok('no status badge anywhere (plan call 10)',META.every(M=>!M.badges));

  /* 8. forbidden */
  const ell=DT.map((t,i)=>/…|\.\.\./.test(t)?SID(i):null).filter(Boolean),ellT=META.filter(M=>/…/.test(M.title)).map(M=>M.id),ellC=canvasT.filter(x=>/…|\.\.\./.test(x.t)),ellQ=FR.filter(x=>/…/.test(x.cue)).map(x=>x.sid+' f'+x.f);
  ok('no ellipsis in any student-facing text, feedback line, title, cue or canvas text',!ell.length&&!ellT.length&&!ellC.length&&!ellQ.length,{ell,ellT,ellC,ellQ});
  /* "prove": only in a wrong option, its feedback, a "not prove" sentence, a word bank, or the quoted error a checkpoint asks students to explain */
  const PR=await page.evaluate(()=>{const o=[];Deck.slides.forEach(S=>{const w=document.createTreeWalker(S.el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('.notes,script,style,svg'))continue;if(!/prov/i.test(n.nodeValue))continue;
      const opt=p.closest('.opt'),blk=p.closest('p,li,span,td');o.push({sid:S.id,t:(blk||p).textContent.replace(/\s+/g,' ').trim(),wrong:!!opt&&opt.dataset.ok==='0',pick:!!opt&&!!p.closest('.check[data-mode="pick"]'),bank:!!p.closest('.bank'),gap:!!(blk&&blk.querySelector('.gap'))})}
    S.el.querySelectorAll('[data-fb]').forEach(e=>{if(/prov/i.test(e.dataset.fb))o.push({sid:S.id,t:e.dataset.fb,fb:true,wrong:e.dataset.ok==='0'})})});return o});
  const NOTP=/\b(not|never)\b[^.]*\bprov|\bprov[^.]*\bnot\b/i,QUOTE=/^A classmate says: “[^”]*proven[^”]*” Explain the error\.$/;
  const PICKW=['The hypothesis is proven true.'];
  const badPR=PR.filter(p=>!(p.wrong||p.bank||(p.pick&&PICKW.includes(p.t))||p.t.split(/(?<=[.?!])\s+/).filter(x=>/prov/i.test(x)).every(x=>NOTP.test(x))||QUOTE.test(p.t)));
  ok(`"prove" said of a hypothesis only in a wrong option, its feedback, a "not prove" sentence or a word bank; the one quoted error (checkpoint 2) is the misconception students explain (${PR.length} places)`,!badPR.length,badPR);
  /* the check and answer frames */
  for(const [sid] of CHECKS){const fr=slideFR(sid),cf=fr.findIndex(x=>x.check),af=fr.findIndex(x=>x.ans),bad=[];
    if(cf<0||af!==cf+1)bad.push('check frame '+cf+', answer frame '+af);
    fr.forEach((x,i)=>{if(i<af&&(x.ans||x.marked.length))bad.push('answer shown on frame '+i)});if(fr[af]&&!fr[af].ans)bad.push('no answer on the answer frame');
    const c=fr[cf]||{},a=fr[af]||{},st=x=>((x.hosts||[]).find(h=>h.shown)||{}).stage||null,want=CKSTAGE[sid];
    if(c.rules&&c.rules.length)bad.push('a rule card on the check frame: '+c.rules.join(', '));
    if(c.pred&&c.pred.length)bad.push('a prediction card on the check frame');
    if(want){if(st(c)!==want[0])bad.push('check stage '+st(c));if(want[1]&&st(a)!==want[1])bad.push('answer stage '+st(a))}
    else if(cf>0&&st(c)!==st(fr[cf-1]))bad.push('the check frame changes the picture');
    if(!/^Next ▶ check$/.test(fr[cf-1]?fr[cf-1].cue:'')||!/^Next ▶ answer$/.test(c.cue||''))bad.push('cues');
    if(a.ids&&!a.marked.includes(sid+'-'+CHECKS.find(k=>k[0]===sid)[2].toLowerCase()))bad.push('right option not marked');
    ok(`slide ${sidx(sid)+1}: the check alone on frame ${cf} (${want?'stage '+want[0]:'the picture as it stands'}${c.rules&&!c.rules.length?', no rule card':''}), the answer only from frame ${af}${want&&want[1]?' (stage '+want[1]+')':''}; the cues read "check" and "answer"`,!bad.length,bad)}
  const f6=slideFR('s06'),c6=f6.findIndex(x=>x.check);
  ok('slide 6: the bins and the rule card hidden on the check frame; no entry about the film sorted before it',!f6[c6].ids.includes('s06-bins')&&!f6[c6].ids.includes('s06-rule')&&f6.slice(0,c6).every(x=>!/film/.test(x.text.replace(/“A white film covers the gravel\.”/g,'')))&&!f6.slice(0,c6).some(x=>x.ids.includes('s06-check')));
  const f11=slideFR('s11'),r11=f11.findIndex(x=>x.ids.includes('s11-rule')),c11=f11.findIndex(x=>x.check);
  ok(`slide 11: no frame says which jar ends up cloudiest (DOM, canvas and cue); "more food and more sun" only from the rule frame (${r11}) and not on the check frame (${c11}); the stem steps back on the answer frame`,
    f11.every(x=>!/cloudiest|clearest|least light|most cloud/i.test(x.text+' '+x.cue+' '+x.hosts.filter(h=>h.shown).map(h=>h.texts.join(' ')).join(' ')))&&r11>0&&f11.every((x,i)=>/more food and more sun/.test(x.text)===(i>=r11&&i<c11))&&!f11[c11+1].ids.includes('s11-q'),{r11,c11});
  const jarF=['s10','s11','s12'].flatMap(slideFR),rf=jarF.findIndex(x=>x.sid==='s12'&&x.hosts.some(h=>h.shown&&h.stage==='results'));
  ok(`no reading of the jar test (${JART.light.join('%, ')}%) on any frame before results (slide 12 frame ${jarF[rf].f}), in the DOM or on the canvas`,rf>0&&jarF.slice(0,rf).every(x=>!JART.light.some(v=>x.text.includes(v+'%'))&&x.hosts.every(h=>!h.shown||!JART.light.some(v=>h.texts.includes(v+'%')))));
  const f17=slideFR('s17'),p17=f17.findIndex(x=>x.pred.length);
  ok(`slide 17: section 2's panel opens only after the prediction (frame ${p17}), and not on the check frame`,p17>=0&&f17.slice(0,p17+1).every(x=>x.hosts.every(h=>!h.shown||h.stage==='grid')));
  ok('lawTheory law: no atom on any frame that shows it',FR.every(x=>x.hosts.every(h=>!h.shown||h.stage!=='law'||!((h.meta.facts||{}).atoms||h.meta.atoms||[]).length)));
  ok('studies: no definition on the canvas on any frame (its kinds, "every morning" and the pinch counts only)',FR.every(x=>x.hosts.every(h=>!h.shown||h.sim!=='studies'||h.meta.definitions===0)));
  /* prediction frames: a prediction card's first frame shows no outcome: the picture as on the frame before, no rule card, no answer, and the
     outcome (the next stage of the plan's sequence) comes after it */
  /* [the stage on the prediction frame, its outcome]; the hook's and the launch's predictions are lines (s02-l1, s03-l1); slide 15's second
     prediction comes with "inside" (plan slide 15), its outcome "theory" */
  const PO={'s02-l1':['am','noon'],'s03-l1':['day1','day5'],'s10-pr':['setup','iv'],'s12-pr':['control','days'],'s15-pr2':['inside','theory'],'s16-pr':['scene','equip'],'s17-pr':['grid','s2'],'s18-pr':['nine','corrosion']};
  const PV=[];FR.forEach((x,i)=>{const prev=FR[i-1]&&FR[i-1].sid===x.sid?FR[i-1]:null,cur=x.pred.concat(['s02-l1','s03-l1'].filter(id=>x.ids.includes(id))),newP=cur.filter(p=>!prev||!prev.ids.includes(p));if(!newP.length)return;
    const st=((x.hosts.find(h=>h.shown))||{}).stage||null,pst=prev?((prev.hosts.find(h=>h.shown))||{}).stage||null:st,bad=[],po=newP.map(p=>PO[p]).find(Boolean);
    if(prev&&st!==pst&&!(po&&po[0]===st))bad.push('the picture changes');if(x.rules.length)bad.push('rule card '+x.rules.join(', '));if(x.ans)bad.push('answer');
    if(po){if(st!==po[0])bad.push('stage '+st);const later=FR.slice(i+1).filter(y=>y.sid===x.sid).map(y=>((y.hosts.find(h=>h.shown))||{}).stage);if(!later.includes(po[1]))bad.push('no outcome after')}
    PV.push({at:x.sid+' f'+x.f,p:newP.join(','),stage:st,bad})});
  ok(`prediction frames show no outcome (${PV.length}: ${PV.map(p=>p.at+' '+(p.stage||'-')).join(', ')}): the picture as on the frame before, no rule card, no answer; the outcome comes after`,PV.length>=14&&Object.keys(PO).every(k=>PV.some(p=>p.p.split(',').includes(k)))&&PV.every(p=>!p.bad.length),PV.filter(p=>p.bad.length));
  const f10=slideFR('s10'),c10=f10.findIndex(x=>x.check),f18=slideFR('s18'),c18=f18.findIndex(x=>x.check);
  ok('slide 10\'s check frame: jarTest setup with no role label; slide 18\'s: ghs nine with no ring or meaning',
    (()=>{const h=f10[c10].hosts.find(h=>h.shown),g=f18[c18].hosts.find(h=>h.shown);return h.stage==='setup'&&!h.meta.facts.labels.length&&h.meta.facts.ring==null&&g.stage==='nine'&&!g.meta.facts.rings.length&&!g.meta.facts.meanings.length})());

  /* 9. text facts */
  const T13=await page.evaluate(()=>[1,2,3,4,5].map(k=>{const e=document.getElementById('s13-l'+k);return {t:e.textContent.replace(/\s+/g,' ').trim(),tag:[...e.querySelectorAll('.rtag,.chip')].map(c=>c.className.replace(/\s+/g,' ')+'|'+c.textContent.trim())}}));
  const W13=[['1. Observe','observation','pale gray water; 71% of the light'],['2. Ask','Does more food let less light through?'],['3. Hypothesis','a possible reason','more food, less light'],
    ['4. Test one change','change: food','measure: light','= volume, place, time','control group: no food'],['5. Support or reject','supported','more food: 97% down to 64%']];
  ok(`slide 13: the five steps of the loop in order with their tags and chips (the reading's review table; 71% = DAYS Day 5, 97% and 64% = the jar test's ends), the loop label, the thread, the 90 s write with its frames and bank`,
    T13.every((s,i)=>W13[i].every(w=>s.t.includes(w)))&&DAYS[1].light===71&&JART.light[0]===97&&JART.light[3]===64&&T13[0].tag.some(t=>/r-obs/.test(t))&&T13[2].tag.some(t=>/r-inf/.test(t))
    &&['c-iv|change: food','c-dv|measure: light','c-eq|= volume, place, time','c-ctl|control group: no food'].every(w=>T13[3].tag.some(t=>t.includes(w.split('|')[0])&&t.endsWith(w.split('|')[1])))
    &&DT[12].includes('Share it. Others repeat the test.')&&DT[12].includes('From what we see to a fair test.')&&DT[12].includes('To test an idea fairly, I change ____ and measure ____.')&&DT[12].includes('I keep ____ the same.')
    &&['one variable','the result','everything else','the control group'].every(b=>DT[12].includes(b)),T13);
  const T14=await page.evaluate(()=>[...document.querySelectorAll('#s14-tbl tbody tr')].map(r=>[...r.cells].map(c=>c.textContent.replace(/\s+/g,' ').trim())));
  const W14=[['“The water smells slightly sour.” Observation or inference?','An observation. It says what we smell, not why.'],['In the jar test, what is the independent variable?','The pinches of fish food.'],['Why do the results support the hypothesis but not prove it?','Another reason might also fit.']];
  ok('slide 14: the three questions and answers (the first SORTS.aqua\'s observation, not sorted in period 1), the frames and the bank',eq(T14,W14)&&binOf('The water smells slightly sour.')==='Observation'&&!DT[5].includes('smells slightly sour')
    &&['It is an ____. It says what we ____, not why.','The independent variable is the one we ____ on purpose.','A test can ____ a hypothesis but never ____ it.'].every(s=>DT[13].includes(s))&&['observation','smell','change','support','prove'].every(b=>DT[13].includes(b)),T14);
  const T19=DT[18];const kd=SORTS.kind.cards.map(c=>[c.b,strip(c.t)]),r10=ITEM('u11-r10').opts.find(o=>/part of a theory/.test(o.fb));
  const W19=['1.Write what you observe.','2.Ask a testable question.','3.Name what you change and what you measure.','4.Keep everything else the same.','5.Check the safety rules and the SDS.',
    `The log: ${LOG.rows[0][1]} °C on Day 1, ${LOG.rows[2][1]} °C on Day 5.`,'Question: does warmer water let less light through after two days?',`Plan: two jars at ${WARMT[0]} °C, two at ${WARMT[1]} °C, the same food.`,
    'Change: temperature. Measure: light after two days. Same: food, volume, time.','A student will pour ethanol into a beaker. What gear and practices does this need?','Splash goggles and gloves: the SDS calls for both.',
    'No hot plate or flame nearby: ethanol catches fire easily.','Know where the eyewash station is.','Answer in your notebook. Use the bank.',
    '1. Write one qualitative and one quantitative observation of Day 5.','2. “Count and sketch the plants in the school pond each month.” Which kind of investigation?','3. “Matter is made of atoms, and this explains why mass is kept.” Hypothesis, law or theory?',
    'Qualitative: the water ____. Quantitative: the ____ reads ____.','It is ____, because nothing is ____ or ____.','It is a ____, because it explains ____.',
    `Qualitative: the water is pale gray. Quantitative: the thermometer reads ${DAYS[1].temp} °C.`,'Descriptive. It records what is there over time.','A theory. It explains why mass is kept.'];
  const miss19=W19.filter(w=>!nb(T19).replace(/(\d\.) /g,'$1').includes(nb(w).replace(/(\d\.) /g,'$1')));
  ok(`slide 19: the five steps, the I do (the log's ${LOG.rows[0][1]} and ${LOG.rows[2][1]} °C; SORTS.kind's ${WARMT.join(' and ')} °C study), the we do, the you do rows, frames, bank and answers (row 1 DAYS Day 5 "${DAYS[1].look}", ${DAYS[1].temp} °C; row 2 SORTS.kind's descriptive card; row 3 u11-r10's theory option, cut)`,
    !miss19.length&&kd.some(([b,t])=>b==='d'&&t==='Count and sketch the plants in the school pond each month.')&&/pale gray/.test(DAYS[1].look)&&!!r10&&/Matter is made of tiny particles called atoms, and this explains why mass is kept/.test(r10.t)
    &&['qualitative','quantitative','descriptive','compared','changed','theory','why'].every(b=>T19.includes(b)),miss19);
  const CPW={s21:['A student writes: “Observation: bacteria are making the water cloudy.” Explain what is wrong.','Nobody has ____ the bacteria.','So the bacteria are an ____, not an observation.','The observation is that the water is ____.',
      'Nobody has seen the bacteria. So the bacteria are an inference, not an observation. The observation is that the water is pale gray.',['seen','inference','pale gray','test','observation']],
    s22:['A classmate says: “Atomic theory is just a theory. When it is proven, it will become a law.” Explain the error.','A law describes ____ happens.','A theory explains ____ it happens.','More evidence never turns a theory into a ____.',
      'A law describes what happens. A theory explains why it happens. More evidence never turns a theory into a law.',['what','why','law','guess','evidence']],
    s23:['A student says: “Ethanol is in hand sanitizer, so I do not need goggles.” Explain the error.','Ethanol’s SDS shows the signal word ____.','Ethanol catches fire easily and causes serious ____ irritation.','So the student must wear ____.',
      'Ethanol’s SDS shows the signal word Danger. Ethanol catches fire easily and causes serious eye irritation. So the student must wear splash goggles.',['Danger','Warning','eye','splash goggles','flammable']]};
  for(const [sid,W] of Object.entries(CPW)){const t=DT[sidx(sid)],fr=slideFR(sid),bad=W.slice(0,5).filter(w=>!t.includes(w));if(!W[5].every(b=>t.includes(b)))bad.push('bank');
    const tm=fr.map(x=>x.timer).filter(Boolean);if(!eq(tm,[30,60,90]))bad.push('timers '+tm.join());if(!t.includes('Read the question. Find the error.'))bad.push('read line');
    ok(`slide ${sidx(sid)+1}: the prompt, the three frames, the bank, the sample, think 30 s, talk 60 s, write 90 s${sid==='s21'?' (the sample\'s "pale gray" DAYS Day 5\'s)':sid==='s23'?' (the sheet\'s "Signal word: Danger", H225 and H319)':''}`,
      !bad.length&&(sid!=='s21'||/pale gray/.test(DAYS[1].look))&&(sid!=='s23'||(F.READ.includes('<b>Signal word: Danger</b>')&&SDS[1].text.includes('H225 Highly flammable')&&SDS[1].text.includes('H319 Causes serious eye irritation'))),bad)}
  const T24=DT[23];const W24=['How can a class find out why the aquarium water turned cloudy?','The class can find out with a fair test. A testable question is ____.','We observed that the water ____. With more food, the light fell from ____ to ____.',
    'One inference is ____, but it needs a test. We would change ____, measure ____ and keep ____ the same.','We observed that the water turned pale gray. One inference is extra food, but it needs a test. A testable question is: does more food let less light through?',
    `We would change only the food, with a no-food jar as the control group. The light fell from ${JART.light[0]}% to ${JART.light[3]}%. This supports the idea but does not prove it.`];
  const BANK24=['observation','inference','testable question','hypothesis','independent variable','dependent variable','controlled variable','control group','evidence'],SELF=['an observation','a testable question','change one thing','a control group','support, not prove'];
  const ch24=await page.evaluate(()=>[...document.querySelectorAll('#s24-check .chips .chip')].map(c=>c.textContent.trim()));
  const fr24=slideFR('s24');
  ok(`slide 24: the driving question on screen throughout, the CER frames, the reading's nine bank words, the five self-check chips, the 3 min timer and the two sample cards (${JART.light[0]}% to ${JART.light[3]}% the jar test's ends)`,
    W24.every(w=>T24.includes(w))&&BANK24.every(b=>T24.includes(b))&&eq(ch24,SELF)&&eq(fr24.map(x=>x.timer).filter(Boolean),[180])&&fr24.filter(x=>x.ids.includes('s24-B')).every(x=>x.text.includes(W24[0])),{ch24,miss:W24.filter(w=>!T24.includes(w))});
  const RV=await page.evaluate(()=>[1,2,3,4].map(k=>{const e=document.getElementById('s25-t'+k);return {n:(e.querySelector('b')||{textContent:''}).textContent.replace(/\s+/g,' ').trim(),rev:(e.querySelector('.rev')||{textContent:''}).textContent.replace(/\s+/g,' ').trim()}}));
  ok(`slide 25: the four targets in order with their review lines (${RV.map(r=>r.n+' '+r.rev).join('; ')})`,eq(RV,[{n:'1.1.1',rev:'Review: slides 6 to 8'},{n:'1.1.2',rev:'Review: slides 9 to 11'},{n:'1.1.3',rev:'Review: slides 12 and 15'},{n:'1.1.4',rev:'Review: slides 16 to 18'}]),RV);
  ok('slide 26: the three missions (Observe and question, 4 cases; Plan the test, 5 cases; Safety Data Sheet hunt, 6 questions) and the next lesson',['Observe and question','Plan the test','Safety Data Sheet hunt','4 cases','5 cases','6 questions','Lesson 1.2'].every(w=>DT[25].includes(w)));

  /* 10. notes (B11) */
  ok('slide 15\'s notes carry the careers box in the reading\'s words',(()=>{const m=/<p class="label">Careers · Working in chemistry \(C\.4\(C\)\)<\/p><p>([\s\S]*?)<\/p>/.exec(F.READ);return !!m&&strip(m[1]).split(/(?<=\.)\s+/).slice(0,2).every(s=>NT[14].includes(s))})());
  ok('slide 16\'s notes carry each spot\'s full line from SPOTS; slide 18\'s the nine meanings (MEANS); slide 17\'s the sixteen section names',SPOTS.every(s=>NT[15].includes(s.say))&&Object.values(F.MEANS).every(m=>NT[17].includes(m))&&F.SDSNAMES.every(n=>NT[16].includes(n)),
    {spots:SPOTS.filter(s=>!NT[15].includes(s.say)).map(s=>s.n),means:Object.values(F.MEANS).filter(m=>!NT[17].includes(m)),names:F.SDSNAMES.filter(n=>!NT[16].includes(n))});
  const MISW=['"The water is cloudy because bacteria are growing" is an observation.','A scientific theory becomes a law once it has enough evidence.','A test can prove a hypothesis is true.','A familiar chemical needs no safety equipment.','Changing two things at once saves time in an experiment.'];
  ok('the lesson sheet\'s five misconceptions in the notes, in the blueprint\'s words (slides 6, 15, 12, 17 and 11 at least)',MISW.every(m=>NT.some(n=>n.includes(m))),MISW.filter(m=>!NT.some(n=>n.includes(m))));

  /* 11. ids, periods, timers, the registry */
  ok(`ids s01 to s26, data-period 1 for slides 1 to 13 and 2 for 14 to 26 (the registry's periods ${JSON.stringify(REG.periods)})`,META.length===26&&META.every((M,i)=>M.id===SID(i)&&M.period===String(i<13?1:2))&&eq(REG.periods,[[1,13],[14,26]]));
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')} (B8); every timed slide has a .timer slot; each timed frame's minutes at least the timer's; slide 13's on its write step, slide 14's on frame 1`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>META[sidx(sid)].timer)&&TMR.every(x=>x.t*60>=x.s-1e-9)
    &&TMR.some(x=>x.at==='s14 f1')&&slideFR('s13').find(x=>x.timer).ids.includes('s13-w'),TMR);
  ok('no console errors',!errors.length,errors);
  L.save('chem11-deck.json',{res,checks:CKV,cuts:CUT,contrast:CR,tokens:CT,roleColorsDom:RC,roleColorsCanvas:used,predictions:PV,prove:PR,places:PL});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem11 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks`);await browser.close();process.exitCode=n?1:0;
})();
