// Facts audit of Lesson 1.2 as placed in the deck (brief 01 P2.3; plan section 10 items 1 and 2), in 1.1's pattern. facts.js reads every
// fact from the reading itself (unit1/reading-1-2.html: COL, RAD, SAMPLES, SDAYS, the dishes' code, PART, MIX, GLOSS, ITEMS); this file
// reads SORTS.prop, LESSON.ag and the clue table from the same page. On every frame that shows an animation: labels 36 px, shapes 60 px,
// nothing cut at an edge, the 12 px panel margin, a zoom sub-unit, the layout inside its room, its caption. Every meta() fact of facts.js
// STAGES (the rows scratch-check.js asserts on the bench) on every placed instance at the deck's own stages (by slide id, host, stage and
// room; the model stages against the deck's own pA1, pA8, pB1 and pB8), and the stages each slide places. Values: every number on every
// slide (text and feedback) is on a NUM line that recomputes from the reading, or is not a quantity (8.3's NUM pattern); 3.5% of 50.0 g
// is 1.8 g. Roles: the sorted entries in SORTS.prop's bins, the clue table's twelve cells, the word cards' Spanish against GLOSS (and the
// ten in slide 5's notes), the legend. Checks: every stem, option, right option, reason and feedback line against ITEMS (equal or a cut
// listed here, each with its reason), the letters of call 15, Predict now's answers against LESSON.ag. Colors: --accent, --e and --warm
// 4.5:1 on --card, --card2 and --slide in both themes, the role colors only on role labels in the DOM, never on a value; the atoms' COL
// identical in both themes (the canvas colors, symbols and marks are asserted on the bench, scratch-check.js). Forbidden: no ellipsis,
// no formula and no "ion" on screen, no kind word on any canvas, no answer before its answer frame, the check frames of plan section 10,
// no prediction frame showing its outcome, no kind named on the hook. The text facts of slides 13, 14 and 19 to 26; ids, periods, checks
// and timers against the registry; the notes; and 8.4's guard (copied whole): one visible line per .stack, no two text blocks overlapping,
// no line box starting with a bare unit; no console errors.
// Run by suite.py (DECK and OUT from the environment). Pattern copied from parts/lessons/1-1/chem.js and adapted; the guard copied whole
// from parts/lessons/8-4/chem.js (handoff-8-4); nothing imported from another lesson.
const L=require('../../../audits/lib'),{instrument}=require('../../../audits/layout'),fs=require('fs'),path=require('path'),vm=require('vm');
const F=require('./facts');const {eq,strip,contrast,CAPS,ITEM,GLOSS,SAMPLES,SDAYS,COL,COUNTS,FORBID,READ}=F;
const REG=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../registry.json'),'utf8')).decks.find(d=>d.unit===1&&d.lesson===2);
const nb=s=>String(s).replace(/[\s\u00a0\u2009]+/g,' ').trim();
const sidx=sid=>+sid.slice(1)-1,SID=i=>'s'+String(i+1).padStart(2,'0');
const words=s=>nb(s).split(' ').filter(w=>/[A-Za-z]/.test(w)).length;
/* the reading's sorter and anticipation guide (page script), and its clue table (page text) */
const PG=(()=>{const a=READ.indexOf('\nSORTS.prop='),b=READ.indexOf('}]};',a),c=READ.indexOf('\nwindow.LESSON={'),d=READ.indexOf('\n};',c);
  if(a<0||b<0||c<0||d<0)throw new Error('reading: SORTS.prop or LESSON');const ctx={NB:'\u00a0',SORTS:{},window:{}};vm.createContext(ctx);
  vm.runInContext(READ.slice(a,b+4)+READ.slice(c,d+3),ctx);return {prop:ctx.SORTS.prop,ag:ctx.window.LESSON.ag}})();
const CLUET=(()=>{const m=/<table class="sum"><thead><tr><th>Clue<\/th>[\s\S]*?<\/table>/.exec(READ);if(!m)throw new Error('reading: the clue table');
  const cells=re=>[...m[0].matchAll(re)].map(x=>strip(x[1]));return {head:cells(/<th>([\s\S]*?)<\/th>/g),rows:[...m[0].matchAll(/<tr><td>([\s\S]*?)<\/tr>/g)].map(r=>[...('<td>'+r[1]).matchAll(/<td>([\s\S]*?)<\/td>/g)].map(x=>strip(x[1])))}})();

/* the checks: [slide, bank item, right letter] (plan section 5; call 15: B, C, A, C, B, A, C, then A, B, C, A); every option list stacked */
const CHECKS=[['s06','u12-s2','B'],['s07','u12-s1','C'],['s08','u12-r3','A'],['s09','u12-r5','C'],['s10','u12-r6','B'],['s11','u12-r7','A'],['s12','own-12','C'],
  ['s15','u12-s5','A'],['s16','u12-r10','B'],['s17','u12-s7','C'],['s18','u12-s8','A']];
/* every wording that differs from the bank: deck text → [bank text, reason] (filled from the plan's section 5 and call 8) */
/* slide 12's own item (plan revision 3: the bank's u12-s4 asked what slide 11's u12-r7 asks, with the same answer), checked as a bank item */
const OWN={'own-12':{q:'Burning wood gives heat, light and ash. Which reason shows a chemical change?',opts:[
  {t:'Heat or light alone proves it.',right:false,fb:'Heat and light are only clues. A light bulb glows, and no new substance forms.'},
  {t:'The wood gets smaller.',right:false,fb:'A change in size alone can be physical. The proof is the new substances, like ash.'},
  {t:'Several clues agree, and new substances form.',right:true,fb:'Correct. Heat, light and new ash together make a strong case.'}]}};
const CUT={
  /* the answer lines (plan section 5: each slide's "answer X" line, shorter than the bank's reason; the bank's reason stays in the click line) */
  'A chemical change can break down a compound, never an element.':['An element cannot be broken down into simpler substances by a chemical change; a compound can.','plan slide 6: the answer line'],
  'Water and salts are mixed so evenly that every part is the same.':['It holds more than one substance, mixed so evenly that every part looks and tests the same.','plan slide 8: the answer line'],
  'No new substance formed. Only the water left, as a gas.':['No new substance formed. The salt was in the water all along; only the water left, as a gas.','plan slide 10: the answer line'],
  'Rust is orange-brown and flaky. Iron is gray and hard.':['A new substance with new properties is the evidence. Unit 6 calls this a chemical reaction.','plan slide 11: the answer line, option A\'s own clause ("orange-brown and flaky, unlike gray, hard iron") moved here'],
  'Large grains stay on the paper. The liquid and what is dissolved pass through.':['Large solid grains stay on the paper; the liquid and anything dissolved pass through.','plan slide 15: the answer line'],
  'Only the water boils off. The condenser turns it back to liquid.':['Water boils at 100 °C, but salt does not boil until about 1465 °C, so only the water leaves the flask as a gas.','plan slide 16: the answer line'],
  'A still picture cannot show that motion.':['A still picture cannot show that motion, which is one of its limitations.','plan slide 18: the answer line'],
  /* stems and options (plan section 5 and call 8) */
  'Clear seawater looks the same all the way through. It is about 96.5% water and 3.5% dissolved salts by mass. How is it classified?':['Clear seawater looks the same all the way through, yet it is about 96.5% water and 3.5% dissolved salts by mass. How is it classified?','plan slide 8: the bank\'s first sentence split, "yet" dropped'],
  'Seawater dries in a dish and leaves white salt. What kind of change is it?':['Seawater left in a dish dries and leaves white salt crystals. What kind of change made the crystals appear?','plan slide 10: the stem cut (call 8)'],
  'Chemical: a new white solid appeared.':['A chemical change, because a new white solid appeared','plan slide 10: the options cut (call 8)'],
  'Physical: the water left, and the salt was already there.':['A physical change: the water evaporated and the salt that was already there was left behind.','plan slide 10: the options cut (call 8)'],
  'Chemical: the water disappeared.':['A chemical change, because the water disappeared','plan slide 10: the options cut (call 8)'],
  'A nail in seawater gets a flaky, orange-brown coat. Which is the best evidence of a chemical change?':['A nail left in seawater for a week is coated with flaky, orange-brown solid that crumbles off. Which is the best evidence of a chemical change?','plan slide 11: the stem cut (call 8)'],
  'A new solid with different properties formed.':['A new solid with different properties formed: orange-brown and flaky, unlike gray, hard iron.','plan slide 11: the option as the plan writes it; its clause is the answer line'],
  'The nail keeps its length.':['The nail is still the same length.','plan slide 11: option C cut (call 8)'],
  'Distillation: the water boils off and is cooled back to liquid.':['Distillation: the water boils off, is cooled back to a liquid in a condenser, and the salt stays in the flask.','plan slide 16: the right option cut'],
  /* click lines split (plan section 5: no sentence over 14 words) */
  'An element cannot be broken down into simpler substances by a chemical change. A compound can.':['An element cannot be broken down into simpler substances by a chemical change; a compound can.','plan slide 6: the bank\'s, split at its semicolon'],
  'It holds more than one substance. They are mixed so evenly that every part looks and tests the same.':['It holds more than one substance, mixed so evenly that every part looks and tests the same.','plan slide 8: the bank\'s, split'],
  'A heterogeneous mixture\'s parts differ from place to place. You can often see them, but dissolved salt cannot be seen.':['A heterogeneous mixture has parts you can see or that differ from place to place. Dissolved salt cannot be seen.','plan slide 8: the bank\'s first sentence was 15 words'],
  'A melting point can be measured without making a new substance. So it is a physical property.':['A melting point can be measured without making a new substance, so it is a physical property.','plan slide 9: split at the comma'],
  'No new substance formed. The salt was in the water all along. Only the water left, as a gas.':['No new substance formed. The salt was in the water all along; only the water left, as a gas.','plan slide 10: the bank\'s, split at its semicolon'],
  'Water boils at 100 °C, but salt does not boil until about 1465 °C. So only the water leaves the flask as a gas.':['Water boils at 100 °C, but salt does not boil until about 1465 °C, so only the water leaves the flask as a gas.','plan slide 16: the bank\'s, split at its last comma'],
};
const qn=s=>nb(s).replace(/[“”]/g,'"').replace(/[‘’]/g,'\'');
const CUTN={};Object.entries(CUT).forEach(([k,v])=>CUTN[qn(k)]=v);
const same=(deck,bank)=>{if(qn(deck)===qn(bank))return 'equal';const c=CUTN[qn(deck)];return c&&qn(c[0])===qn(bank)?'cut':null};
/* the twelve word cards (plan section 5, slide 5: the meaning of 12 words or fewer, from the glossary) */
const WC=[['pure substance','Matter with a fixed makeup: every sample is the same.'],['element','A pure substance of one kind of atom, like copper.'],
  ['compound','Two or more elements joined in a fixed ratio, like water.'],['mixture','Substances mixed but not joined, in amounts that can vary.'],
  ['homogeneous mixture','A mixture that is the same everywhere, like seawater.'],['heterogeneous mixture','Its parts differ from place to place, like sand in water.'],
  ['physical property','Seen or measured without making a new substance, like color.'],['chemical property','How a substance reacts to make new substances, like rusting.'],
  ['physical change','A change of form or state. No new substance forms.'],['chemical change','A change that makes new substances with new properties.'],
  ['distillation','Boiling off a liquid, then cooling its vapor back to liquid.'],['model','A simple picture that explains and predicts what we see.']];
const OTHER10=['matter','mass','volume','atom','melting point','boiling point','filtration','evaporation','diatomic molecule','particle diagram'];
/* the legend (plan section 3): 1.1's four, mass and the atom */
const LEGEND=[['observation (seen or measured)','accent'],['inference (a possible reason)','e'],['independent variable (changed)','iv'],['dependent variable (measured)','dv'],
  ['mass (grams)','warm'],['atom (color and symbol = element)','ink']];
/* the stages each slide places, in order of first appearance (plan section 5). Not placed: modelA0 (slide 17's check stands alone on its
   cover: the two model boxes at the deck's one scale, H 60 px, leave no room beside them for the check; reported) */
const PLACE={s02:['snack',['start','hot','cool']],s03:['dishes',['bare1','bare8']],s06:['boxes',['copper','copperR','water','waterR','salt']],
  s07:['boxes',['saltwater','saltwaterR','sand','sandR','mixAB']],s08:['look',['clear','guess','dried']],s10:['dishes',['day1','day4','day8','pA1','pA4','pA8']],
  s11:['dishes',['day1','day4','day8','pB1','pB4','pB8']],s15:['separate',['mix','magnet','pour','filter']],s16:['separate',['evap','evapDone','distill','distilled']],
  s17:['dishes',['modelA','modelB']],s18:['boxes',['saltwater','lSize','lNumber','lColor','lMotion']],s19:['plan',['ido','ido1','ido2','wedo','wedo1','youdo','youdo1']]};
const UNPLACED=['dishes modelA0'];
/* the check frames' stages (plan section 5; null: no picture on the check frame) */
const CKSTAGE={s06:'water',s07:'mixAB',s08:'clear',s09:null,s10:'day8',s11:'day8',s12:null,s15:'filter',s16:'evap',s17:null,s18:'saltwater'};
/* the timers (plan section 5) */
const TW={s03:[60],s13:[90],s14:[90],s19:[180],s21:[30,60,90],s22:[30,60,90],s23:[30,60,90],s24:[180]};
/* the prediction cards and lines: [the stage on the prediction frame, its outcome] (null: no picture) */
const PO={'s02-l1':['start','hot'],'s03-l1':['bare1','bare8'],'s06-pr1':['copper','copperR'],'s06-pr2':['water','waterR'],'s07-pr':['saltwater','saltwaterR'],
  's08-pr':['guess','dried'],'s09-pr':null,'s10-pr1':['day1','day4'],'s10-pr2':['pA1','pA4'],'s11-pr1':['day1','day4'],'s11-pr2':['pB1','pB4'],'s12-pr':null,
  's15-pr1':['mix','magnet'],'s15-pr2':['pour','filter'],'s16-pr1':['evap','evapDone'],'s16-pr2':['evapDone','distill'],'s17-pr':['modelA','modelB'],'s18-pr':['saltwater','lSize']};

(async()=>{
  const theme=process.argv[2]||'light';const {browser,page,errors}=await L.open({reduced:true,init:instrument,theme});await page.evaluate(F.PANEL12);
  const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':JSON.stringify(i)});
  /* 0. every frame: the hosts (shown or not, the stage, the meta of a shown host), the visible text, the visible blocks, the cue */
  const FR=await page.evaluate(()=>{const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
    const vtext=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let t='',n;while((n=w.nextNode())){const p=n.parentElement;if(p.closest('svg,script,style,.notes'))continue;if(!vis(p))continue;t+=n.textContent+' '}return t.replace(/[\s\u00a0]+/g,' ').trim()};
    const out=[];Deck.slides.forEach((S,s)=>{const hosts=[...S.el.querySelectorAll('.sim[data-sim]')],ck=document.getElementById(S.id+'-check'),ans=document.getElementById(S.id+'-ans');
      S.frames.forEach((fr,f)=>{Deck.go(s,f);
        const H=hosts.map(h=>{const m=Deck.sims[h.id],shown=vis(h),st=m.get?m.get():null;if(!shown)return {id:h.id,sim:h.dataset.sim,shown,stage:st};const me=m.meta();
          return {id:h.id,sim:h.dataset.sim,shown,stage:st,meta:me,minFont:m.minFont,out:m.outText,units:(m.units&&m.units()||[]).length,texts:me.texts||[],panel:window.__panel12(h.id)}});
        out.push({sid:S.id,s,f,t:fr.t,timer:fr.timer||0,label:fr.label||'',hosts:H,text:vtext(S.el),cue:document.getElementById('cue').textContent,
          pred:[...S.el.querySelectorAll('.pred,#s02-l1,#s03-l1,#s17-pr')].filter(vis).map(e=>e.id),rules:[...S.el.querySelectorAll('.rule')].filter(vis).map(e=>e.id),
          ids:[...S.el.querySelectorAll('[id]')].filter(e=>!e.closest('.notes')&&vis(e)).map(e=>e.id),ans:vis(ans),check:vis(ck),
          marked:ck?[...ck.querySelectorAll('.opt')].filter(o=>/\b(right|wrong)\b/.test(o.className)).map(o=>o.id):[]})})});return out});
  const slideFR=sid=>FR.filter(x=>x.sid===sid);
  const stOf=x=>((x&&x.hosts||[]).find(h=>h.shown)||{}).stage||null;
  /* the deck's whole text per slide (every block, shown or not, with the feedback lines), the notes, the titles */
  const DT=await page.evaluate(()=>Deck.slides.map(S=>{const c=S.el.cloneNode(true);c.querySelectorAll('script,svg,.notes').forEach(x=>x.remove());c.querySelectorAll('.gap').forEach(g=>g.replaceWith('____'));
    c.querySelectorAll('p,li,div,td,th,h2,.opt>b,span').forEach(e=>e.append(' '));return (c.textContent+' '+[...S.el.querySelectorAll('[data-fb]')].map(e=>e.dataset.fb).join(' ')).replace(/[\s\u00a0]+/g,' ').trim()}));
  const NT=await page.evaluate(()=>Deck.slides.map(S=>((S.el.querySelector('.notes')||{textContent:''}).textContent+' '+S.frames.map(fr=>fr.note||'').join(' ')).replace(/[\s\u00a0]+/g,' ').trim()));
  const META=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,title:S.el.dataset.title||(S.el.querySelector('h2')||{textContent:''}).textContent.trim(),period:S.el.dataset.period,hosts:[...S.el.querySelectorAll('.sim[data-sim]')].map(h=>h.id+':'+h.dataset.sim),
    timer:!!S.el.querySelector('.timer'),checks:[...S.el.querySelectorAll('.check')].filter(c=>!c.dataset.mode||c.dataset.mode==='quiz').length,badges:S.el.querySelectorAll('.sbadge,.badge').length})));
  const canvasT=[];FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>h.texts.forEach(t=>canvasT.push({at:x.sid+' f'+x.f,sim:h.sim,t:typeof t==='string'?t:(t.text||t.t||'')}))));

  /* 1. every frame that shows an animation: the floors and the caption */
  const CAPOF=(sim,st)=>sim==='boxes'?(st==='mixAB'?CAPS.two:CAPS.part):sim==='dishes'?(/^(bare|day)/.test(st)?CAPS.dish:CAPS.part):sim==='look'?CAPS.look:sim==='separate'?(/^distill/.test(st)?CAPS.dist:CAPS.lab):undefined;
  let frames=0;const AT={};
  for(const x of FR)for(const v of x.hosts.filter(h=>h.shown)){const m=v.meta,bad=[];frames++;
    if(!(v.minFont>=36))bad.push('label '+v.minFont+' px');if(!(m.minShape>=60))bad.push('shape '+m.minShape+' px');if(v.out)bad.push(v.out+' texts cut');
    if(!(v.panel.min!=null&&v.panel.min>=12))bad.push('margin '+v.panel.min+' px '+(v.panel.worst||''));if(!(v.units>=1))bad.push('no sub-unit');if(m.fits!==true)bad.push('outside its room '+m.room);
    const c=CAPOF(v.sim,v.stage),fc=(m.facts||{}).caption;if(c!==undefined&&!(m.caption===c||fc===c))bad.push('caption "'+(m.caption||fc)+'"');
    if(v.sim==='snack'&&(m.caption||fc))bad.push('a caption on the hook');
    const ak=x.sid+':'+v.id+':'+v.stage+':'+(m.room||'');if(!AT[ak])AT[ak]={x,v};
    ok(`slide ${x.s+1} frame ${x.f} (${v.id} ${v.stage}): labels ${v.minFont} px, shapes ${m.minShape} px, nothing cut, ${v.panel.min} px inside the panel, ${v.units} sub-unit(s), inside its room (${m.room})${c!==undefined?', the caption':''}`,!bad.length,bad)}
  ok(`frames with an animation: ${frames} host-frames; one host per animation slide, named <slide>-sim`,frames>0&&META.every(M=>M.hosts.length<=1&&M.hosts.every(h=>h.startsWith(M.id+'-sim:'))),META.filter(M=>M.hosts.length).map(M=>M.hosts));
  /* 2. the facts of section 4 at every placed instance (the model stages against the deck's own particle stages); the stages each slide places */
  const placed=Object.values(AT),MET={};placed.forEach(({v})=>{const k=v.sim+':'+v.stage;if(!MET[k])MET[k]=v.meta});
  for(const {x,v} of placed){const rows=F.STAGES.filter(([sim,st])=>sim===v.sim&&st===v.stage);rows.forEach(([,,fn])=>{const [n,pass,i]=fn(v.meta,MET);ok(`slide ${x.s+1} frame ${x.f} (${v.id}, room ${v.meta.room}): ${n}`,pass,i)});
    if(!rows.length)ok(`slide ${x.s+1}: ${v.sim} ${v.stage} is a stage of section 4`,false)}
  ok('the model stages compare with the deck\'s own pA1, pA8, pB1 and pB8 (each placed before them)',['pA1','pA8','pB1','pB8'].every(s=>MET['dishes:'+s]));
  const unplaced=F.STAGES.filter(([sim,st])=>!placed.some(p=>p.v.sim===sim&&p.v.stage===st)).map(([sim,st])=>sim+' '+st);
  ok(`placed stages: ${placed.length} instances of ${new Set(placed.map(p=>p.v.sim+' '+p.v.stage)).size} of the ${F.STAGES.length} stages of section 4; not placed: ${unplaced.join(', ')||'none'} (the one reported: ${UNPLACED.join(', ')})`,eq(unplaced,UNPLACED),unplaced);
  const PL={};FR.forEach(x=>x.hosts.filter(h=>h.shown).forEach(h=>{const p=PL[x.sid]=PL[x.sid]||[h.sim,[]];if(!p[1].includes(h.stage))p[1].push(h.stage)}));
  ok(`each slide places the plan's animation and stages in order (${Object.entries(PLACE).map(([k,[a,s]])=>k+' '+a+' '+s.join('/')).join('; ')})`,eq(PL,PLACE),PL);

  /* 3. values: every number on every slide is on a NUM line that recomputes from the reading, or is not a quantity */
  const R=strip(READ),A=SDAYS.map(d=>d.a);
  const NUM=[['s07','3.5% salt by mass',R.includes('About 3.5% of its mass is salt')],
    ['s08','96.5% water and 3.5% dissolved salts by mass',R.includes('about 96.5% water and 3.5% dissolved salts by mass')],
    ['s09','100 °C at sea level',nb(PG.prop.cards[0].t)==='Water boils at 100 °C at sea level.'],['s09','1538 °C',R.includes('is about 1538 °C')],
    ['s10','50.0 g',A[0]==='50.0 g'],['s10','1.8 g',A[2]==='1.8 g'&&(50*.035).toFixed(1)==='1.8'],['s10','3.5% salt',R.includes('About 3.5% of its mass is salt')],
    ['s10','about half the water is gone',A[1]==='26.0 g'&&Math.abs(26/50-.5)<.05],
    ['s16','100 °C',R.includes('boils at 100 °C')],['s16','1465 °C',R.includes('salt does not boil until about 1465 °C')],
    ['s18','only 6 particles',COUNTS.saltwater[0]===6],['s26','5 cases',true]];
  const FB=await page.evaluate(()=>Object.fromEntries(Deck.slides.map(S=>[S.id,[...S.el.querySelectorAll('[data-fb]')].map(o=>o.dataset.fb.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,' ').trim())])));
  const ST={};META.forEach((M,i)=>{ST[M.id]=nb(DT[i])});
  for(const [sid,t,p] of NUM)ok(`${sid}: "${t}" is on the slide and recomputes from the reading`,p&&ST[sid].includes(t),{sid,p});
  const NOTQ=[/\b\d:\d\d\b/g,/Question \d/g,/\b1\.2\.[1-4](?!\d)/g,/Lesson 1\.\d\b/g,/\b[123] fingers?\b/g,/Review: slides? \d+( to \d+| and \d+)?/g,/· (30|60|90) s/g,/Checkpoint [123]\b/g,
    /\b[Dd]ay [148]\b/g,/\bDish [AB12]\b/g,/\b3D\b/g,/\bUnit 6\b/g,/§1\.2(\.\d)?/g];
  const STEP={s08:/(^| )[1-3]\. (?=[A-Z])/g,s19:/(^| )[1-4]\. (?=[A-Z])/g,s20:/(^| )[1-5] (?=[A-Z])/g};
  const left={};META.forEach(M=>{let t=ST[M.id];NUM.filter(n=>n[0]===M.id).sort((a,b)=>b[1].length-a[1].length).forEach(n=>{t=t.split(n[1]).join(' ')});NOTQ.concat(STEP[M.id]||[]).forEach(re=>{t=t.replace(re,' ')});
    const m=[...t.matchAll(/.{0,30}\d.{0,30}/g)].map(x=>x[0]);if(m.length)left[M.id]=m});
  ok('every number on every slide (text and feedback) is on a line that recomputes, or is a timer, a step, a day, a question number, an objective code or a slide list',!Object.keys(left).length,left);
  ok('the values\' sources: SDAYS 50.0, 26.0 and 1.8 g; 3.5% of 50.0 g rounds to 1.8 g; the reading\'s 100, 1538 and 1465 °C, 3.5% and 96.5%',
    eq(A,['50.0 g','26.0 g','1.8 g'])&&Math.round(50*.035*10)/10===1.8&&['boils at 100 °C','about 1538 °C','about 1465 °C','about 96.5% water and 3.5%'].every(s=>R.includes(s)));

  /* 4. roles */
  const R9=await page.evaluate(()=>[...document.querySelectorAll('#s09-bins .bin')].map(b=>({bin:b.querySelector('.binh').textContent.trim(),ents:[...b.querySelectorAll('.ent')].map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim())})));
  const P9=await page.evaluate(()=>[...document.querySelectorAll('#s09-bins .pend .ent')].map(e=>e.textContent.replace(/[\s\u00a0]+/g,' ').trim()));
  const binOf=t=>{const c=PG.prop.cards.find(c=>nb(c.t)===nb(t));return c?PG.prop.bins.find(b=>b[0]===c.b)[1]:null};
  ok(`slide 9: every sorted entry sits in the bin SORTS.prop gives it (${R9.map(b=>b.bin+': '+b.ents.length).join(', ')}), the six in the reading's order to sort`,
    eq(R9.map(b=>b.bin),PG.prop.bins.map(b=>b[1]))&&R9.every(b=>b.ents.every(e=>binOf(e)===b.bin))&&R9.reduce((n,b)=>n+b.ents.length,0)===6&&eq(P9.map(nb),PG.prop.cards.map(c=>nb(c.t))),{R9,P9});
  ok('slide 9\'s notes: each card\'s why line from SORTS.prop and its done line',PG.prop.cards.every(c=>NT[8].includes(c.why))&&NT[8].includes(PG.prop.done));
  const CT12=await page.evaluate(()=>{const t=document.querySelector('#s12-clues table');return {head:[...t.querySelectorAll('th')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),rows:[...t.querySelectorAll('tbody tr')].map(r=>[...r.cells].map(c=>c.textContent.replace(/\s+/g,' ').trim()))}});
  ok(`slide 12's clue table: the heading row and the twelve cells are the reading's (${CT12.rows.map(r=>r[0]).join(', ')})`,eq(CT12,CLUET),{deck:CT12,reading:CLUET});
  const WD=await page.evaluate(()=>[...document.querySelectorAll('#s05 .wcard')].map(w=>{const t=w.querySelector('.t').cloneNode(true);const es=t.querySelector('.es');const e=es?es.textContent.trim():'';if(es)es.remove();
    return {term:t.textContent.replace(/\s+/g,' ').trim(),es:e.replace(/^\(|\)$/g,''),m:w.querySelector('.m').textContent.replace(/\s+/g,' ').trim(),icon:!!w.querySelector('svg use')}}));
  ok(`slide 5: twelve word cards, each with its icon, the term, the Spanish exactly as GLOSS has it and the plan's meaning of 12 words or fewer (${WD.map(w=>w.term+' ('+w.es+')').join(', ')})`,
    WD.length===12&&WD.every((w,i)=>w.term===WC[i][0]&&GLOSS[w.term]&&w.es===GLOSS[w.term].es&&w.m===WC[i][1]&&words(w.m)<=12&&w.icon),WD.map(w=>({...w,gloss:GLOSS[w.term]})));
  const o10=OTHER10.map(a=>{const m=new RegExp('(?:^|[;:,.] )'+a+' \\(([^()]+)\\)').exec(NT[4]);return [a,m?m[1]:null]});
  ok(`slide 5's notes: the Spanish of the ten terms not on the words slide, each GLOSS's (${o10.map(([a,b])=>a+' '+b).join('; ')})`,o10.every(([a,b])=>GLOSS[a]&&GLOSS[a].es===b),o10);
  const LG=await page.evaluate(()=>{const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const cs=getComputedStyle(document.documentElement);
    return [...document.querySelectorAll('#s05-leg>span')].map(e=>{const t=e.textContent.replace(/\s+/g,' ').trim(),c=hex(getComputedStyle(e.querySelector('b')||e).color);
      return {t,c,tok:['accent','e','iv','dv','warm','ink'].find(k=>hex(cs.getPropertyValue('--'+k).trim())===c)||null}})});
  ok(`slide 5's legend: the six entries word for word, each in its color (${LG.map(l=>l.t+' '+l.tok).join(', ')})`,eq(LG.map(l=>[l.t,l.tok]),LEGEND),LG);

  /* 5. checks: wording against the bank, the right option, the letters, the layout */
  const CK=await page.evaluate(()=>[...document.querySelectorAll('.check')].map(c=>({id:c.id,mode:c.dataset.mode||'',q:(c.querySelector('.q')||{textContent:''}).textContent.replace(/\s+/g,' ').trim(),lay:(c.querySelector('.opts')||{dataset:{}}).dataset.lay,
    opts:[...c.querySelectorAll('.opt')].map(o=>({l:o.querySelector('b').textContent.trim(),ok:o.dataset.ok,t:(o.querySelector('span')||o).textContent.replace(/\s+/g,' ').trim(),fb:o.dataset.fb||''})),
    ans:(c.querySelector('.ans')||{textContent:''}).textContent.replace(/\s+/g,' ').trim()})));
  const CKV=[];
  for(const [sid,item,L_] of CHECKS){const c=CK.find(x=>x.id===sid+'-check'),B=OWN[item]||ITEM(item),bad=[],cuts=[];if(!c){ok(`${sid}: a check`,false);continue}
    const sq=same(c.q,B.q);if(!sq)bad.push('stem');else if(sq==='cut')cuts.push('stem');
    const map=c.opts.map(o=>{const k=B.opts.findIndex(b=>same(o.t,b.t));if(k<0)bad.push('option '+o.l);else if(same(o.t,B.opts[k].t)==='cut')cuts.push('option '+o.l);return k});
    if(new Set(map).size!==B.opts.length||map.length!==B.opts.length)bad.push('options not one each of the bank\'s');
    const right=c.opts.filter(o=>o.ok==='1');if(right.length!==1||right[0].l!==L_||!B.opts[map[c.opts.indexOf(right[0])]]||!B.opts[map[c.opts.indexOf(right[0])]].right)bad.push('right option');
    const reason=B.opts.find(b=>b.right).fb.replace(/^Correct\.\s*/,'');
    const ar=c.ans.replace(new RegExp('^'+L_+'\\.\\s*'),'');if(!c.ans.startsWith(L_+'. '))bad.push('answer letter');const sa=same(ar,reason);if(!sa)bad.push('reason');else if(sa==='cut')cuts.push('reason');
    c.opts.forEach((o,i)=>{const b=B.opts[map[i]];if(!b)return;const fb=o.ok==='1'?o.fb.replace(/^Correct\.\s*/,''):o.fb,want=o.ok==='1'?reason:b.fb;
      if(o.ok==='1'&&!o.fb.startsWith('Correct. '))bad.push('feedback '+o.l+' "Correct."');const s=same(fb,want);if(!s)bad.push('feedback '+o.l);else if(s==='cut')cuts.push('feedback '+o.l);
      if(o.fb.split(/(?<=[.?!][”"’)]?)\s+/).some(x=>words(x)>14))bad.push('feedback '+o.l+' sentence over 14 words')});
    if(c.lay!=='col')bad.push('layout '+c.lay);
    CKV.push({sid,item,letter:L_,cuts});
    ok(`slide ${sidx(sid)+1} (${item}): the stem, options, right option ${L_}, reason and feedback are ${OWN[item]?'the plan\'s own (revision 3)':'the bank\'s'}${cuts.length?' (cuts listed: '+cuts.join(', ')+')':''}; options stacked`,!bad.length,{bad,deck:c,bank:B})}
  ok(`the letters as built: slides 6 to 12 ${CKV.slice(0,7).map(c=>c.letter).join(', ')}; 15 to 18 ${CKV.slice(7).map(c=>c.letter).join(', ')} (call 15)`,CKV.map(c=>c.letter).join('')==='BCACBACABCA');
  ok(`${CK.filter(c=>!c.mode||c.mode==='quiz').length} checks, as the registry's ${REG.checks}`,CK.filter(c=>!c.mode||c.mode==='quiz').length===REG.checks);
  const P4=CK.filter(c=>/^s04-q/.test(c.id));
  const PN=[['B',0,'No. It is water with salts mixed in.'],['C',1,'No. It was in the water all along.'],['A',4,'No. Atoms are tiny, and the colors are a code.']];
  ok(`Predict now: Q1 (ag1, two options, one row), Q2 (ag2) and Q3 (ag5) stacked, in pick mode; its answers ${PN.map(p=>p[0]).join(', ')} are the anticipation guide's (ag1, ag2 and ag5 are false statements)`,
    P4.length===3&&P4.every(c=>c.mode==='pick')&&P4[0].opts.length===2&&P4[0].lay==='row'&&P4[1].lay==='col'&&P4[2].lay==='col'&&PN.every(([l,a,t],i)=>PG.ag[a][1]===0&&(P4[i].opts.find(o=>o.l===l)||{}).t===t),P4.map(c=>c.opts));
  const A24=await page.evaluate(()=>[1,2,3].map(k=>{const e=document.getElementById('s24-p'+k);return {k:(e.querySelector('.opt b')||{textContent:''}).textContent.trim(),t:(e.querySelector('.opt span')||{textContent:''}).textContent.trim(),
    why:(e.querySelector('.reason')||{textContent:''}).textContent.trim()}}));
  const WHY=['The salt is spread evenly. It is a homogeneous mixture.','Evaporation is a physical change.','A model is useful, and it has limits.'];
  ok(`slide 24 returns the answers ${A24.map(a=>a.k).join(', ')} with "Hands up if you predicted this." and the anticipation guide's own feedback, cut (${WHY.join(' / ')})`,
    eq(A24.map(a=>a.k),PN.map(p=>p[0]))&&A24.every((a,i)=>a.t===PN[i][2]&&a.why===WHY[i]&&WHY[i].split('. ').every(s=>nb(PG.ag[PN[i][1]][2]).toLowerCase().includes(s.replace(/\.$/,'').toLowerCase().replace(/^the salt/,'the salt'))))&&DT[23].includes('Hands up if you predicted this.'),A24);

  /* 6. colors: contrast in both themes, the fixed colors, the role colors only on role labels */
  const CT={};
  for(const th of ['light','dark']){CT[th]=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const o={};['card','card2','slide','ink','iv','dv','e','accent','warm','aO','aH','aNa','aCl','aCu','aFe','aSi'].forEach(n=>o[n]=hex(v(n)));return o},th)}
  await page.evaluate(th=>Deck.theme(th),theme);
  const CR={};for(const th of ['light','dark']){const c=CT[th];CR[th]={};for(const r of ['accent','e','warm','iv','dv'])for(const b of ['card','card2','slide'])CR[th]['--'+r+' on --'+b]=+contrast(c[r],c[b]).toFixed(2)}
  ok(`--accent, --e, --warm, --iv and --dv 4.5:1 or more on --card, --card2 and --slide in both themes (lowest: ${['light','dark'].map(th=>{const e=Object.entries(CR[th]).sort((a,b)=>a[1]-b[1])[0];return th+' '+e[0]+' '+e[1]}).join('; ')})`,
    ['light','dark'].every(th=>Object.values(CR[th]).every(v=>v>=4.5)),CR);
  ok(`the token values: --iv ${CT.light.iv}/${CT.dark.iv}, --dv ${CT.light.dv}/${CT.dark.dv}, the dark --e ${CT.dark.e}, --warm ${CT.light.warm}/${CT.dark.warm} (plan section 3)`,
    CT.light.iv==='#a35200'&&CT.dark.iv==='#ffb25e'&&CT.light.dv==='#2b55b8'&&CT.dark.dv==='#8fb3ff'&&CT.light.e==='#7a2fc0'&&CT.dark.e==='#cc99ff'&&CT.light.warm==='#835811'&&CT.dark.warm==='#e6bd6c'&&CT.light.accent==='#0b5951'&&CT.dark.accent==='#73c7b4',CT);
  const AT_=['O','H','Na','Cl','Cu','Fe','Si'];
  ok(`the atom colors are the reading's COL, identical in both themes (${AT_.map(e=>e+' '+CT.light['a'+e]).join(', ')})`,AT_.every(e=>CT.light['a'+e]===COL[e].toLowerCase()&&CT.dark['a'+e]===COL[e].toLowerCase()),{light:CT.light,dark:CT.dark});
  const RC=await page.evaluate(()=>{const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const cs=getComputedStyle(document.documentElement),v=n=>hex(cs.getPropertyValue('--'+n).trim());
    const R={iv:v('iv'),dv:v('dv'),e:v('e'),warm:v('warm'),accent:v('accent')};const o=[];
    document.querySelectorAll('.slide *').forEach(e=>{if(e.closest('.notes,svg,script,style'))return;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim()).map(n=>n.nodeValue.trim()).join(' ');if(!own)return;
      const c=hex(getComputedStyle(e).color),k=Object.keys(R).find(k=>R[k]===c);if(k)o.push({sid:e.closest('.slide').id,k,t:own.replace(/\s+/g,' ')})});return o});
  const ROLE=/^(observation|inference|independent variable|dependent variable|mass|What you see|What you might think|Observation|Inference)$/;
  const VAL=/\d+(\.\d+)?\s?(%|°C|g\b)/;
  const badRC=RC.filter(r=>r.k!=='accent'&&!ROLE.test(r.t)),valRC=RC.filter(r=>VAL.test(r.t));
  ok(`DOM: the role colors --e, --warm, --iv and --dv only on role labels (${[...new Set(RC.filter(r=>r.k!=='accent').map(r=>r.k+' "'+r.t+'"'))].join(', ')}); no value in a role color or --accent`,!badRC.length&&!valRC.length,{badRC,valRC});

  /* 7. badges */
  ok('no status badge anywhere',META.every(M=>!M.badges));

  /* 8. forbidden */
  const ell=DT.map((t,i)=>/…|\.\.\./.test(t)?SID(i):null).filter(Boolean),ellT=META.filter(M=>/…/.test(M.title)).map(M=>M.id),ellC=canvasT.filter(x=>/…|\.\.\./.test(x.t)),ellQ=FR.filter(x=>/…/.test(x.cue)).map(x=>x.sid+' f'+x.f);
  ok('no ellipsis in any student-facing text, feedback line, title, cue or canvas text',!ell.length&&!ellT.length&&!ellC.length&&!ellQ.length,{ell,ellT,ellC,ellQ});
  const FORM=/\b(H2O|NaCl|Fe2O3|CO2|O2|H2)\b|\b[A-Z][a-z]?[₀-₉]|\bions?\b/;
  const formD=DT.map((t,i)=>FORM.test(t)?SID(i)+': '+t.match(FORM)[0]:null).filter(Boolean),formC=canvasT.filter(x=>FORM.test(x.t));
  ok('no formula, equation or "ion" on screen (DOM, feedback lines and canvas)',!formD.length&&!formC.length,{formD,formC});
  const kindC=canvasT.filter(x=>FORBID(x.t));
  ok(`no kind word (element, compound, mixture, homogeneous, heterogeneous), formula or ellipsis on any canvas (${canvasT.length} canvas texts)`,!kindC.length,kindC);
  ok('no kind named on the hook (slide 2: no kind word, no "physical" or "chemical")',!/\b(element|compound|mixture|homogeneous|heterogeneous|physical|chemical)\b/i.test(DT[1]));
  /* the check and answer frames */
  for(const [sid] of CHECKS){const fr=slideFR(sid),cf=fr.findIndex(x=>x.check),af=fr.findIndex(x=>x.ans),bad=[];
    if(cf<0||af!==cf+1)bad.push('check frame '+cf+', answer frame '+af);
    fr.forEach((x,i)=>{if(i<af&&(x.ans||x.marked.length))bad.push('answer shown on frame '+i)});if(fr[af]&&!fr[af].ans)bad.push('no answer on the answer frame');
    const c=fr[cf]||{},a=fr[af]||{},want=CKSTAGE[sid];
    if(c.rules&&c.rules.length)bad.push('a rule card on the check frame: '+c.rules.join(', '));
    if(c.pred&&c.pred.length)bad.push('a prediction card on the check frame');
    if(stOf(c)!==want)bad.push('check stage '+stOf(c));if(stOf(a)!==want)bad.push('answer stage '+stOf(a));
    if(!/^Next ▶ check$/.test(fr[cf-1]?fr[cf-1].cue:'')||!/^Next ▶ answer$/.test(c.cue||''))bad.push('cues "'+(fr[cf-1]||{}).cue+'" "'+c.cue+'"');
    if(a.ids&&!a.marked.includes(sid+'-'+CHECKS.find(k=>k[0]===sid)[2].toLowerCase()))bad.push('right option not marked');
    ok(`slide ${sidx(sid)+1}: the check alone on frame ${cf} (${want?'stage '+want:'no picture'}, no rule or prediction card), the answer only from frame ${af}; the cues read "check" and "answer"`,!bad.length,bad)}
  /* the check frames of plan section 10 */
  const cfr=sid=>{const fr=slideFR(sid);return fr[fr.findIndex(x=>x.check)]};const hostOn=x=>(x.hosts||[]).find(h=>h.shown);
  const c6=hostOn(cfr('s06')),c7=hostOn(cfr('s07')),c8=hostOn(cfr('s08')),c15=hostOn(cfr('s15')),c16=hostOn(cfr('s16')),c18=hostOn(cfr('s18'));
  ok('slide 6\'s check on water: no kind named, no readout',c6&&c6.stage==='water'&&c6.meta.facts.readouts===null&&!c6.texts.some(t=>FORBID(typeof t==='string'?t:t.text||'')));
  ok('slide 7\'s check on mixAB: no readouts, the two-color caption',c7&&c7.stage==='mixAB'&&c7.meta.facts.readouts===null);
  ok('slide 8\'s check on clear: its tag, no guess chip, no dried tags',c8&&c8.stage==='clear'&&c8.meta.facts.guess===null&&eq(c8.meta.facts.tags,['seen: clear and the same all through']));
  const f9=slideFR('s09'),k9=f9.findIndex(x=>x.check);
  ok('slide 9\'s check: the board with its empty bins (no entry sorted before the answer frame)',k9>0&&f9.slice(0,k9+2).every(x=>!x.ids.some(id=>/^s09-e\d$/.test(id)))&&f9[k9].ids.includes('s09-bins'));
  const f12=slideFR('s12'),k12=f12.findIndex(x=>x.check);
  ok('slide 12\'s check: the table\'s heading without its body, no rule card',k12>0&&!f12[k12].ids.some(id=>/^s12-r\d$/.test(id))&&!f12[k12].rules.length);
  const f13=slideFR('s13'),w13=f13.findIndex(x=>x.timer);
  ok('slide 13\'s write frame without the two change cards and the thread',w13>0&&!f13[w13].ids.some(id=>/^s13-c[12]$|^s13-chg$|^s13-thread$/.test(id))&&f13[w13].ids.includes('s13-w'),f13[w13]&&f13[w13].ids);
  ok('slide 15\'s check on filter, with its tags; slide 16\'s on evap, without the distillation picture; slide 18\'s on saltwater, without the limit chips',
    c15&&c15.stage==='filter'&&c16&&c16.stage==='evap'&&c18&&c18.stage==='saltwater'&&!(c18.meta.facts.chips||[]).length);
  const f17=slideFR('s17'),k17=f17.findIndex(x=>x.check);
  ok('slide 17\'s check: alone on its cover, no picture, no ring or chip, no rule card',k17>0&&!hostOn(f17[k17])&&!f17[k17].rules.length);
  /* prediction frames: a prediction's first frame shows no outcome: the picture as on the frame before, no rule card, no answer, and the
     outcome (the next stage of the plan's sequence) comes after it */
  const PV=[];FR.forEach((x,i)=>{const prev=FR[i-1]&&FR[i-1].sid===x.sid?FR[i-1]:null,newP=x.pred.filter(p=>!prev||!prev.pred.includes(p));if(!newP.length)return;
    const st=stOf(x),pst=prev?stOf(prev):st,bad=[],po=PO[newP[0]];
    if(prev&&st!==pst&&!(po&&po[0]===st))bad.push('the picture changes');if(x.rules.length)bad.push('rule card '+x.rules.join(', '));if(x.ans)bad.push('answer');
    if(po===undefined)bad.push('not in the table');else if(po){if(st!==po[0])bad.push('stage '+st);const later=FR.slice(i+1).filter(y=>y.sid===x.sid).map(stOf);if(!later.includes(po[1]))bad.push('no outcome after')}
    PV.push({at:x.sid+' f'+x.f,p:newP.join(','),stage:st,bad})});
  ok(`prediction frames show no outcome (${PV.length}: ${PV.map(p=>p.p+' '+(p.stage||'-')).join(', ')}): the picture as on the frame before, no rule card, no answer; the outcome comes after`,
    Object.keys(PO).every(k=>PV.some(p=>p.p.split(',').includes(k)))&&PV.every(p=>!p.bad.length),PV.filter(p=>p.bad.length).concat(Object.keys(PO).filter(k=>!PV.some(p=>p.p.split(',').includes(k)))));
  const stageBefore=(sid,st,pred)=>{const fr=slideFR(sid),k=fr.findIndex(x=>stOf(x)===st);return k>0&&fr.slice(0,k).every(pred)};
  ok('slide 10: no crust and no mass below 50.0 g before day4; slide 11: no rust before day4; slide 3: no readout',
    stageBefore('s10','day4',x=>{const h=hostOn(x);return !h||(h.meta.facts.mass==='50.0 g'&&!h.meta.facts.salt.ring&&!h.meta.facts.salt.crust)})&&!/26\.0 g|1\.8 g/.test(slideFR('s10').slice(0,2).map(x=>x.text).join(' '))
    &&stageBefore('s11','day4',x=>{const h=hostOn(x);return !h||h.meta.facts.spots===0})&&slideFR('s03').every(x=>{const h=hostOn(x);return !h||h.meta.facts.readouts===null}));
  ok('slide 8: no "seen: white salt left" tag before dried; slide 15: no filings on the magnet before magnet; slide 16: no salt crystals before evapDone, no drops before distilled',
    stageBefore('s08','dried',x=>{const h=hostOn(x);return !h||!(h.meta.facts.tags||[]).some(t=>/salt left/.test(t))})
    &&stageBefore('s15','magnet',x=>{const h=hostOn(x);return !h||!((h.meta.facts.geo||{}).magnet||{}).filingsOnPoles})
    &&stageBefore('s16','evapDone',x=>{const h=hostOn(x);return !h||!(h.meta.facts.tags||[]).includes('stays: salt')})&&stageBefore('s16','distilled',x=>{const h=hostOn(x);return !h||!(h.meta.facts.tags||[]).includes('collected: water')}));
  const titles=META.map(M=>M.title);
  ok(`no slide title answers its prediction or its check (${titles.filter((t,i)=>/^s(0[6-9]|1[0-8])$/.test(META[i].id)).join(' / ')})`,titles.every(t=>!/\b(element|compound|homogeneous|heterogeneous|physical change|chemical change)\b/i.test(t)));

  /* 9. text facts */
  const T13=nb(DT[12]);
  /* the tree's parts as "term: line" (the term bold, its line beside it; the plan's colon is the layout) */
  const N13=await page.evaluate(()=>[...document.querySelectorAll('#s13-pic .tn,#s13-pic .tc')].map(e=>{const b=e.querySelector('b'),l=e.querySelector('.lbl');return b.textContent.trim()+(l?': '+l.textContent.replace(/\s+/g,' ').trim():'')}));
  const W13=['Matter','Pure substance','Mixture','Element: one kind of atom. Copper, iron.','Compound: kinds of atom joined. Water, table salt.','Homogeneous: the same everywhere. Seawater, air.',
    'Heterogeneous: parts differ. Sand in water.','Physical change: no new substance. Dish A dries.','Chemical change: a new substance. The nail rusts.'];
  const S13=['Same stuff, or new stuff?','Dish A dries. It is a ____ change, because ____.','The nail rusts. It is a ____ change, because ____.'];
  const B13=['physical','chemical','new substance','the same salt','evaporation'];
  const low1=s=>s.replace(/: (.)/,(m,c)=>': '+c.toLowerCase());
  ok(`slide 13: the tree and the two change cards (the reading's tables "Kind of matter" and "Matter and its changes"; ${N13.length} parts), the thread, the 90 s write with its frames and bank`,
    W13.every(w=>N13.includes(low1(w)))&&S13.every(w=>T13.includes(w))&&B13.every(b=>T13.includes(b)),{N13,miss:W13.filter(w=>!N13.includes(low1(w)))});
  const T14=await page.evaluate(()=>[...document.querySelectorAll('#s14 table tbody tr')].map(r=>[...r.cells].map(c=>c.textContent.replace(/\s+/g,' ').trim())));
  const W14=[['Ice melts into liquid water. What kind of change is it?','Physical. It is still water, only in a new state.'],['Which is a heterogeneous mixture: salt water, sand in water or copper?','Sand in water. Its parts differ from place to place.'],
    ['A diagram shows one kind of atom, all alike, packed together. What does it show?','An element. Every particle is the same.']];
  ok('slide 14: the three questions and answers, the frames and the bank',eq(T14,W14)&&['Melting ice is a ____ change. It is still ____.','Sand in water is a ____ mixture.','One kind of atom, all alike, is called ____.'].every(s=>DT[13].includes(s))
    &&['physical','water','heterogeneous','an element','a compound'].every(b=>DT[13].includes(b)),T14);
  const CPW={s21:['A student says: “Seawater looks the same all through, so it is pure.” Explain the error.','Seawater holds water and salts mixed together. It looks the same because the salt is spread evenly. So it is a homogeneous mixture.',['salts','evenly','homogeneous','heterogeneous','compound']],
    s22:['A student sees bubbles in heated water and writes “a chemical change happened.” Explain the error.','Boiling makes bubbles of water vapor. That vapor is still water, so no new substance formed. Only a new substance shows a chemical change.',['vapor','water','substance','gas','clue']],
    s23:['A classmate says: “Oxygen atoms are red, and as big as in the model.” Explain the error.','The colors in a model are only a code. Real atoms are far too small to see. The model is useful, but it has limits.',['code','small','limits','big','color']]};
  for(const [sid,W] of Object.entries(CPW)){const t=DT[sidx(sid)],fr=slideFR(sid),bad=W.slice(0,2).filter(w=>!t.includes(w));if(!W[2].every(b=>t.includes(b)))bad.push('bank');
    const tm=fr.map(x=>x.timer).filter(Boolean);if(!eq(tm,[30,60,90]))bad.push('timers '+tm.join());
    ok(`slide ${sidx(sid)+1}: the prompt, the three frames, the bank, the sample, think 30 s, talk 60 s, write 90 s`,!bad.length,bad)}
  const T24=DT[23];const W24=['Seawater left in a dish gives back its salt. A nail left in seawater rusts. How are these two changes different?','Hands up if you predicted this.'];
  ok('slide 24: the three answers, the driving question on every exit-ticket frame, the CER rail, the 3 min timer and the sample',W24.every(w=>T24.includes(w))&&['Claim','Evidence','Reasoning','Sample'].every(w=>T24.includes(w))
    &&eq(slideFR('s24').map(x=>x.timer).filter(Boolean),[180])&&slideFR('s24').slice(3).every(x=>x.text.includes(W24[0])),W24.filter(w=>!T24.includes(w)));
  const RV=await page.evaluate(()=>[1,2,3,4].map(k=>{const e=document.getElementById('s25-t'+k);return {n:(e.querySelector('b')||{textContent:''}).textContent.replace(/\s+/g,' ').trim(),rev:(e.querySelector('.rev')||{textContent:''}).textContent.replace(/\s+/g,' ').trim()}}));
  ok(`slide 25: the four targets in order with their review lines (${RV.map(r=>r.n+' '+r.rev).join('; ')})`,eq(RV,[{n:'1.2.1',rev:'Review: slides 6 to 8'},{n:'1.2.2',rev:'Review: slides 9 to 12'},{n:'1.2.3',rev:'Review: slides 15 and 16'},{n:'1.2.4',rev:'Review: slides 17 and 18'}]),RV);
  ok('slide 26: the three missions and the next lesson',['Classify matter','Physical or chemical','Separation lab','Lesson 1.3'].every(w=>DT[25].includes(w)));

  /* 10. notes */
  const MISW=['A clear liquid that looks the same all through is a pure substance.','The salt left after seawater dries is a new substance.','Bubbles or a color change always mean a chemical change.','A particle model shows atoms at their real size and color.'];
  ok('the lesson sheet\'s four misconceptions in the notes',MISW.every(m=>NT.some(n=>n.includes(m))),MISW.filter(m=>!NT.some(n=>n.includes(m))));

  /* 11. ids, periods, timers, the registry */
  ok(`ids s01 to s26, data-period 1 for slides 1 to 13 and 2 for 14 to 26 (the registry's periods ${JSON.stringify(REG.periods)})`,META.length===26&&META.every((M,i)=>M.id===SID(i)&&M.period===String(i<13?1:2))&&eq(REG.periods,[[1,13],[14,26]]));
  const TMR=FR.filter(x=>x.timer).map(x=>({at:x.sid+' f'+x.f,s:x.timer,t:x.t}));
  ok(`timers: ${TMR.map(x=>x.at+' '+x.s+' s').join(', ')}; every timed slide has a .timer slot; each timed frame's minutes at least the timer's`,
    Object.entries(TW).every(([sid,ss])=>eq(TMR.filter(x=>x.at.startsWith(sid+' ')).map(x=>x.s),ss))&&TMR.length===Object.values(TW).flat().length&&Object.keys(TW).every(sid=>META[sidx(sid)].timer)&&TMR.every(x=>x.t*60>=x.s-1e-9),TMR);

  /* 12. the text on screen at full size, every frame, after it settles: 8.4's guard, copied whole (handoff-8-4: "copy it whole into each
     later deck's chem.js"):
     (a) a .stack shows at most one visible line (opacity product over 0.05, not display:none, not visibility:hidden);
     (b) no two visible text blocks that are not nested overlap by more than 4 × 4 canvas px (each element with its own text, by its line
         boxes; superscripts and subscripts are left out, supgap covers them, and so are list markers: .k, an option's letter, ::marker);
     (c) no line box starts with a bare unit, ends with "per", or ends with a blank whose unit starts the next line. */
  const ns=await page.evaluate(()=>Deck.slides.map(S=>({id:S.id,nf:S.frames.length})));
  await page.evaluate(()=>{window.__guard84=()=>{
    const S=document.querySelector('.slide.current'),k=document.getElementById('stage').getBoundingClientRect().width/1600,res={stack:[],ov:[],brk:[],n:{stack:0,blocks:0,lines:0}};
    const op=e=>{let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none')return 0;o*=+cs.opacity}return o};
    const shown=e=>e.isConnected&&!e.closest('.notes,script,style,svg,.zoomed')&&getComputedStyle(e).visibility==='visible'&&op(e)>.05;
    const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    const name=e=>(e.id||(e.closest('[id]')||{}).id||'')+'>'+e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:'')+' "'+e.textContent.replace(/\s+/g,' ').trim().slice(0,44)+'"';
    const MARK='sup,sub,.k,.opt>b';
    /* (a) */
    for(const s of S.querySelectorAll('.stack')){if(!shown(s))continue;res.n.stack++;
      const on=[...s.children].filter(c=>!c.matches('.sim')&&shown(c)&&c.textContent.trim()&&c.getClientRects().length);if(on.length>1)res.stack.push(name(s)+': '+on.map(name).join(' + '))}
    /* (b) */
    const dsp=e=>getComputedStyle(e).display,TB=new Set();
    for(const e of S.querySelectorAll('*')){if(!own(e)||e.matches(MARK)||e.closest('sup,sub')||!shown(e))continue;let b=e;while(b!==S&&/^(inline|contents)$/.test(dsp(b)))b=b.parentElement;if(!b.matches(MARK))TB.add(b)}
    const B=[];for(const e of TB){const R=[...e.getClientRects()].filter(r=>r.width>1&&r.height>1);if(R.length)B.push({e,R})}
    res.n.blocks=B.length;
    for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.e.contains(b.e)||b.e.contains(a.e))continue;
      for(const r of a.R)for(const q of b.R){const ix=(Math.min(r.right,q.right)-Math.max(r.left,q.left))/k,iy=(Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top))/k;
        if(ix>4&&iy>4){res.ov.push(name(a.e)+' ∩ '+name(b.e)+' ('+Math.round(ix)+' × '+Math.round(iy)+' px)');break}}}
    /* (c) each block's line boxes, from its words and its inline blocks (a blank is "____") */
    const UNIT=/^(g|mg|kg|cm|mm|mL|L|mg\/L|g\/mL|°C|min)[.,;:?!)]*$/;
    for(const e of S.querySelectorAll('*')){if(/^(inline|contents|none)$/.test(dsp(e))||e.matches('sup,sub,.gap,svg,canvas')||!shown(e))continue;
      const T=[];const walk=n=>{for(const c of n.childNodes){if(c.nodeType===3){const re=/\S+/g;let m;while((m=re.exec(c.textContent))){const g=document.createRange();g.setStart(c,m.index);g.setEnd(c,m.index+m[0].length);const q=[...g.getClientRects()].filter(r=>r.width>0);if(q.length)T.push({w:m[0],r:q[0]})}}
        else if(c.nodeType===1){if(c.matches('sup,sub,script,style,svg,.notes')||!shown(c))continue;const d=dsp(c);if(d==='inline'||d==='contents')walk(c);else if(/^inline-/.test(d)){const r=c.getBoundingClientRect();if(r.width>0)T.push({w:c.matches('.gap')?'____':c.textContent.replace(/\s+/g,' ').trim().replace(/\s/g,'_')||'____',r})}}}};
      walk(e);if(T.length<2)continue;const lines=[];/* a block of one word (a unit badge such as the legend's "g") has no line break */
      T.forEach(t=>{const l=lines.find(L=>Math.min(L.b,t.r.bottom)-Math.max(L.t,t.r.top)>.5*Math.min(L.b-L.t,t.r.height));if(l){l.w.push(t);l.t=Math.min(l.t,t.r.top);l.b=Math.max(l.b,t.r.bottom)}else lines.push({t:t.r.top,b:t.r.bottom,w:[t]})});
      lines.sort((a,b)=>a.t-b.t);lines.forEach(l=>l.w.sort((a,b)=>a.r.left-b.r.left));res.n.lines+=lines.length;
      lines.forEach((l,i)=>{const f=l.w[0].w,z=l.w[l.w.length-1].w,nx=lines[i+1];
        if(UNIT.test(f))res.brk.push(name(e)+': a line starts with the bare unit "'+f+'"');
        if(/^per$/.test(z))res.brk.push(name(e)+': a line ends with "per"');
        if(/^_+$/.test(z)&&nx&&UNIT.test(nx.w[0].w))res.brk.push(name(e)+': a line ends with a blank whose unit "'+nx.w[0].w+'" starts the next line')})}
    /* (d) 1.2's own (brief 01a item 1, ported from the review's probe spill01.js): a bordered box whose text runs more than 3 px past
       its border box (the box's own and its descendants' visible text, by their line boxes) */
    res.spill=[];res.n.boxes=0;
    for(const e of S.querySelectorAll('*')){if(!shown(e))continue;const cs=getComputedStyle(e);
      if(parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth)<=0)continue;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)continue;
      if(!e.innerText||!e.innerText.trim())continue;res.n.boxes++;let lo=1e9,hi=-1e9,le=1e9,ri=-1e9;
      const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let t;
      while((t=w.nextNode())){if(!t.textContent.trim()||!shown(t.parentElement))continue;const g=document.createRange();g.selectNodeContents(t);
        for(const q of g.getClientRects()){if(q.width<1)continue;lo=Math.min(lo,q.top);hi=Math.max(hi,q.bottom);le=Math.min(le,q.left);ri=Math.max(ri,q.right)}}
      if(hi<0)continue;const d=Math.max(r.top-lo,hi-r.bottom,r.left-le,ri-r.right)/k;
      if(d>3)res.spill.push(name(e)+': its text runs '+Math.round(d)+' px past its border')}
    return res}});
  const GU={stack:[],ov:[],brk:[],spill:[]},GN={frames:0,stack:0,blocks:0,lines:0,boxes:0};
  for(let s=0;s<ns.length;s++)for(let f=0;f<ns[s].nf;f++){await page.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await L.wait(page,120);const r=await page.evaluate(()=>window.__guard84());GN.frames++;
    for(const k of ['stack','blocks','lines','boxes'])GN[k]+=r.n[k];for(const k of ['stack','ov','brk','spill'])r[k].forEach(x=>GU[k].push(`${ns[s].id} f${f}: ${x}`))}
  if(process.env.GUARD)fs.writeFileSync(process.env.GUARD,JSON.stringify({n:GN,flags:GU},null,1));
  ok(`every .stack shows at most one visible line (${GN.stack} stack-frames on ${GN.frames} frames)`,!GU.stack.length,GU.stack);
  ok(`no two visible text blocks that are not nested overlap by more than 4 × 4 px (${GN.blocks} block-frames; sub, sup and list markers left out)`,!GU.ov.length,GU.ov);
  ok(`no line box starts with a bare unit, ends with "per", or ends with a blank whose unit starts the next line (${GN.lines} line boxes)`,!GU.brk.length,GU.brk);
  ok(`every bordered box holds its text: none runs more than 3 px past its border (${GN.boxes} box-frames on ${GN.frames} frames)`,!GU.spill.length,GU.spill);
  ok('no console errors',!errors.length,errors);
  L.save('chem12-deck.json',{res,checks:CKV,cuts:CUT,contrast:CR,tokens:CT,roleColorsDom:RC,predictions:PV,places:PL,guard:{n:GN,flags:GU}});
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.pass?'':'  '+r.i}`));
  const n=res.filter(r=>!r.pass).length;console.log(`chem12 (deck): ${n?'FAIL ('+n+')':'PASS'} ${res.length} checks, ${frames} host-frames, ${FR.length} frames`);await browser.close();process.exitCode=n?1:0;
})();
