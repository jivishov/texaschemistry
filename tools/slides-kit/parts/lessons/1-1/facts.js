// Lesson 1.1: the facts both checks assert (scratch-check.js on the bench, chem.js on the deck), read here independently of sims-11
// from the reading itself (unit1/reading-1-1.html): DAYS (the class tank's two days), the class log table (Day 1, 3, 5), the jar test's
// table and its text (500 mL, 0, 1, 2 or 4 pinches, two days), SORTS (aqua, qq, kind, jar), SPOTS, SDS, GHSN, MEANS, ITEMS, LESSON.ag,
// the safety rules (its box "Rules from the Texas Safety Standards") and GLOSS, each evaluated from the page's own source in a sandbox; the plan's own numbers (the hook's phone) and lines (the SDS cuts
// of plan section 4 and calls 4 and 18) written here once, each with its source. Copied in pattern from parts/lessons/6-6/facts.js
// (the panel-margin probe, the contrast rule), adapted; lessons never import each other.
const fs=require('fs'),path=require('path'),vm=require('vm');
const READ=fs.readFileSync(path.join(__dirname,'../../../../../unit1/reading-1-1.html'),'utf8');
const NB='\u00a0',nb=s=>String(s).replace(/&nbsp;/g,' ').replace(/\u00a0/g,' ').replace(/\u2009/g,' ');
const strip=s=>nb(String(s).replace(/<\/?(p|br|li|td|th|tr|div)\b[^>]*>/g,' ').replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
/* one constant of the page's script: from "const NAME=" to the first line that closes it */
function block(name,end){const i=READ.indexOf('\nconst '+name+'=');if(i<0)throw new Error('reading: no '+name);const j=READ.indexOf(end,i);if(j<0)throw new Error('reading: '+name+' not closed');return READ.slice(i+1,j+end.length)}
function evalIn(src,names,extra){const ctx=Object.assign({NB,window:{}},extra||{});vm.createContext(ctx);vm.runInContext(src+'\n;this.__out={'+names.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':window.'+n).join(',')+'};',ctx);return ctx.__out}

/* DAYS: the class tank on Day 1 and Day 5 */
const DAYS=evalIn(block('DAYS','}];'),['DAYS']).DAYS.map(d=>({n:d.n,temp:d.temp,light:+d.light,smell:d.smell,look:d.look}));
/* the class log: the table whose head starts "Day", "Temperature (°C)" */
const LOG=(()=>{const m=/<table class="sum"><thead><tr><th>Day<\/th><th>Temperature \(°C\)<\/th>[\s\S]*?<\/table>/.exec(READ);if(!m)throw new Error('reading: the class log');
  const head=[...m[0].matchAll(/<th>([^<]*)<\/th>/g)].map(x=>strip(x[1])),rows=[...m[0].matchAll(/<tr><td>([\s\S]*?)<\/td><\/tr>/g)].map(r=>r[1].split('</td><td>').map(strip));
  const cap=/<\/table>\s*<p class="aside-note">([^<]*)<\/p>/.exec(READ.slice(m.index));return {head,rows,caption:cap?strip(cap[1]):null}})();
/* the jar test: its table (pinches, light after two days) and its text (500 mL, two days) */
const JART=(()=>{const m=/<table class="sum"><thead><tr><th>Pinches of food<\/th>([\s\S]*?)<\/table>/.exec(READ);if(!m)throw new Error('reading: the jar test table');
  const th=[...m[1].matchAll(/<th>([^<]*)<\/th>/g)].map(x=>parseInt(x[1],10)),td=[...m[1].matchAll(/<td>([^<]*)<\/td>/g)].map(x=>x[1]);
  const t=/Four jars hold 500&nbsp;mL of clean tank water each, and they get 0, 1, 2 or 4 pinches of fish food\. After two days, a light probe measures/.test(READ);
  return {pinches:th,label:strip(td[0]),light:td.slice(1).map(Number),mL:t?500:null,days:t?2:null,text:t}})();
const SORTS=evalIn(READ.slice(READ.indexOf('\nSORTS.aqua=')+1,READ.indexOf('\n/* ---------- the lab-safety scene')),['SORTS'],{SORTS:{}}).SORTS;
const SPOTS=evalIn(block('SPOTS','}];'),['SPOTS']).SPOTS.map(s=>({n:s.n,e:!!s.e,say:strip(s.say)}));
const SDS=evalIn(block('SDS','</p>`]];'),['SDS'],{P2:''}).SDS.map(([s,name,html])=>({short:s,name,text:strip(html)}));
const GHSN=evalIn(block('GHSN','};'),['GHSN']).GHSN,MEANS=evalIn(block('MEANS','};'),['MEANS']).MEANS;
const PAGE=(()=>{const w={};const ctx={window:w};vm.createContext(ctx);
  const run=(start,end)=>{let i=0,n=0;for(;;){const a=READ.indexOf(start,i);if(a<0)break;const b=READ.indexOf(end,a);if(b<0)throw new Error('reading: '+start.trim()+' not closed');vm.runInContext(READ.slice(a,b+end.length),ctx);i=b;n++}if(!n)throw new Error('reading: no '+start.trim())};
  run('\nwindow.GLOSS=Object.assign(','\n});');run('\nwindow.ITEMS=(window.ITEMS||[]).concat([','\n]);');
  const li=READ.indexOf('\nwindow.LESSON={'),lj=READ.indexOf('\n};',li);vm.runInContext(READ.slice(li,lj+3),ctx);return w})();
const GLOSS=PAGE.GLOSS,ITEMS=PAGE.ITEMS,LESSON=PAGE.LESSON;
const ITEM=id=>{const x=ITEMS.find(i=>i.id===id);if(!x)throw new Error('reading: no item '+id);return {q:strip(x.q),opts:x.opts.map(([t,r,f])=>({t:strip(t),right:!!r,fb:strip(f)}))}};

/* ---------- checks of the reading's own data (a changed reading fails here, before any deck check) ---------- */
const want=(n,c)=>{if(!c)throw new Error('facts: the reading changed: '+n)};
want('DAYS',DAYS.length===2&&DAYS[0].temp==='25.0'&&DAYS[0].light===98&&DAYS[1].temp==='26.5'&&DAYS[1].light===71);
want('the log',LOG.rows.length===3&&LOG.rows.map(r=>r[0]).join()==='1,3,5'&&LOG.rows[1][1]==='25.8'&&LOG.rows[1][2]==='86');
want('the jar test',JART.text&&JART.pinches.join()==='0,1,2,4'&&JART.light.join()==='97,90,82,64');
want('SPOTS',SPOTS.length===8&&SPOTS.filter(s=>s.e).length===4);want('SDS',SDS.length===16);want('GHSN',Object.keys(GHSN).length===9&&Object.keys(MEANS).length===9);

/* ---------- the lesson's numbers on the canvas, each from the reading (or, for the hook, from the plan) ---------- */
const AQ={day1:{day:'Day 1 (Monday)',temp:DAYS[0].temp+' °C',light:DAYS[0].light},day5:{day:'Day 5 (Friday)',temp:DAYS[1].temp+' °C',light:DAYS[1].light}};
/* the hook (plan section 4: "7:00 a.m.", "100%"; "12:00 p.m.", "20%"): the deck's own scene, no reading data */
const PHONE={am:{clock:'7:00 a.m.',pct:100},noon:{clock:'12:00 p.m.',pct:20}};
/* the jar test's controlled chips: each the plan's short form of one SORTS.jar card (the words in the card) */
const JCARDS=SORTS.jar.cards.filter(c=>c.b==='c').map(c=>strip(c.t));
const JCHIPS=[['500 mL each','500 mL'],['same shelf, out of the sun','the same shelf, out of the sun'],['same kind of food','kind of fish food'],['two days','two days']];
const jarChipsOk=chips=>chips.length===4&&chips.every((c,i)=>c===JCHIPS[i][0]&&JCARDS[i].includes(JCHIPS[i][1]));
/* the I do's study: SORTS.kind's temperature card */
const KINDT=strip(SORTS.kind.cards.find(c=>/20 °C/.test(strip(c.t))).t);
const WARMT=/two jars at (\d+) °C and two at (\d+) °C/.exec(KINDT).slice(1).map(Number);
/* the SDS panel lines (plan section 4; calls 4 and 18): each the sheet's own sentence or a cut of one, named here with its source */
const SDSLINES={grid:{sec:null,lines:['16 sections, in the same order on every sheet.']},s2:{sec:2,lines:['H225 Highly flammable liquid and vapor.','H319 Causes serious eye irritation.','P210 Keep away from heat, hot surfaces, sparks and open flames.','P280 Wear eye protection and gloves.']},
  s9:{sec:9,lines:['Clear, colorless liquid.','Boiling point: 78 °C.','Flash point: 13 °C.']},s4:{sec:4,lines:['Eyes: rinse cautiously with water for several minutes.','In a school lab: 15 minutes at the eyewash station.']}};
const SDSCUT={'16 sections, in the same order on every sheet.':{sec:15,src:'which requires this sheet in sixteen sections',why:'the plan\'s line (section 4): the sheet\'s "sixteen sections" with the reading\'s "in the same order"'},
  'P210 Keep away from heat, hot surfaces, sparks and open flames.':{sec:2,src:'P210 Keep away from heat, hot surfaces, sparks, open flames and other ignition sources. No smoking.',why:'call 18: drops "and other ignition sources. No smoking."'},
  'Clear, colorless liquid.':{sec:9,src:'Clear, colorless liquid with a weak, wine-like odor.',why:'drops the odor'},'Boiling point: 78 °C.':{sec:9,src:'Boiling point: 78 °C (173 °F).',why:'drops the °F'},
  'Flash point: 13 °C.':{sec:9,src:'Flash point: 13 °C (55 °F).',why:'drops the °F'},
  'In a school lab: 15 minutes at the eyewash station.':{sec:4,src:'In a school lab, the Texas Safety Standards call for 15 minutes at the eyewash station.',why:'drops "the Texas Safety Standards call for"'}};
const sdsLineOk=(sec,t)=>{const c=SDSCUT[t];if(c)return SDS[c.sec-1].text.includes(c.src);return SDS[sec-1].text.includes(t)};
const SDSNAMES=SDS.map(s=>s.name);
const GHSORDER=['flame','oxidizer','exclam','corrosion','skull','health','gas','bomb','env'];
/* the captions (plan call 10, brief A1) */
const CAPS={aq:'Fictional classroom data. The probe shines light through 10 cm of water.',jar:'Fictional classroom data.',lab:'A drawing of a school lab.',ghs:'Drawn in code, simplified for the screen.',
  law:'A model drawn for this lesson. The two colors are two kinds of atoms.',sds:'A sample sheet made for this lesson.',sdsb:'Safety Data Sheet · Ethanol'};

/* ---------- contrast (WCAG) ---------- */
function lum(h){const q=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*q[0]+.7152*q[1]+.0722*q[2]}
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* the panel-margin probe (6.6's PANEL66, copied): the closest label or shape to the panel's border, from the layout audit's records */
const PANEL11=`window.__panel11=function(id){const h=document.getElementById(id),B=h&&h.__boxes;if(!B||!B.shapes.length)return {min:null,err:'no recorded paint'};
  const P=B.shapes[0],x0=P.x0+2,y0=P.y0+2,x1=P.x1-2,y1=P.y1-2;let min=Infinity,worst=null;
  const test=(b,what)=>{const m=Math.min(b.x0-x0,b.y0-y0,x1-b.x1,y1-b.y1);if(m<min){min=m;worst=what}};
  B.labels.forEach(l=>test(l,'label "'+l.text+'"'));B.shapes.slice(1).forEach(s=>test(s,s.kind));return {min:Math.round(min*10)/10,worst}}`;
/* the peak speed of a play's moving points, from meta().motion (each paint's time and points) */
function peak(M){let p=0,at=null;if(!M||M.length<3)return {peak:null,n:M?M.length:0};for(let i=1;i<M.length;i++){const dt=(M[i].t-M[i-1].t)/1000;if(dt<=.004)continue;
  for(const k of Object.keys(M[i].P)){const a=M[i-1].P[k],b=M[i].P[k];if(!a||!b)continue;const v=Math.hypot(b[0]-a[0],b[1]-a[1])/dt;if(v>p){p=v;at={k,t:M[i].t-M[0].t}}}}return {peak:Math.round(p),at,n:M.length}}

/* ---------- the meta() facts of plan section 4, per stage: [animation, stage, meta => [name, pass, info]] ---------- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const F_=m=>m.facts||{};
const cap=(m,c)=>m.caption===c&&F_(m).caption===c;
const S=[];const add=(sim,st,fn)=>S.push([sim,st,fn]);
/* phone */
['am','noon','warm'].forEach(st=>add('phone',st,m=>{const w=st==='am'?PHONE.am:PHONE.noon,f=F_(m);return [`phone ${st}: the clock "${w.clock}" and ${w.pct}% (the plan's hook), the bar ${f.barH} of ${f.barFull} px (∝ the percent), one fill tint at every level${st==='warm'?', the heat label "feels warm"':''}`,
  m.clock===w.clock&&m.pct===w.pct&&f.clock===w.clock&&f.pct===w.pct&&Math.abs(f.barH/f.barFull-w.pct/100)<.01&&!!f.barFill&&(st==='warm'?f.heat==='feels warm':!f.heat),{meta:m,f}]}));
/* aquarium */
['day1','day5','ask'].forEach(st=>add('aquarium',st,m=>{const d=st==='day1'?AQ.day1:AQ.day5,f=F_(m);const tags=st==='ask'?['change: the food','measure: the light']:[];
  return [`aquarium ${st}: "${d.day}", ${d.temp}, the readout ${d.light}% (the reading's DAYS), the beam ${f.beam} (∝ the reading), film ${f.film}, blurred plants ${f.blur}, no fish, tags ${tags.join(', ')||'none'}, the caption`,
    m.day===d.day&&f.day===d.day&&f.temp===d.temp&&m.light===d.light&&f.readout===d.light+'%'&&Math.abs(f.beam-d.light/100)<.006&&f.film===(st!=='day1')&&f.blur===(st!=='day1')&&f.fish===0&&eq(m.tags,tags)&&
    (st==='ask'?f.change==='change: the food'&&f.measure==='measure: the light':!f.change&&!f.measure)&&cap(m,CAPS.aq),{meta:m,f}]}));
/* studies */
['desc','comp','exp'].forEach((st,i)=>add('studies',st,m=>{const k=['Descriptive','Comparative','Experimental'].slice(0,i+1),f=F_(m);
  const H=SORTS.kind.bins.map(b=>b[1]);
  return [`studies ${st}: the three lane headings ${(f.headings||[]).join(', ')} from desc on; the drawings of ${k.join(', ')} (the reading's SORTS.kind bins), five tanks ${f.tanks}, jars ${f.jars.join(', ')||'none'} (the jar test's pinches), no definition on the canvas`,
    eq(f.kinds,k)&&eq(m.kinds,k)&&eq(H.slice(0,i+1),k)&&eq(f.headings,H)&&eq(m.headings,H)&&f.tanks===(i>=1?5:0)&&eq(f.jars,i===2?JART.pinches:[])&&m.definitions===0,{f}]}));
/* jarTest */
const JTS=['setup','iv','dv','ctrl','control','window','sun','days','results','trend'];
JTS.forEach((st,i)=>add('jarTest',st,m=>{const f=F_(m),res=i>=8,std=!['window','sun'].includes(st);const bad=[];
  if(!eq(f.pinches,JART.pinches))bad.push('pinches');
  if(res?!(eq(f.readouts,JART.light.map(v=>v+'%'))&&eq(f.bars,JART.light)&&eq(m.readings,JART.light)):((f.readouts.length&&!f.readouts.every(r=>r==='?'))||m.readings))bad.push('readings');
  if(i===0&&(f.used.some(u=>u.c!=='ink')||f.labels.length||f.ctrl.length||f.ring!=null))bad.push('a role on setup');
  if(i>=1&&f.used.filter(u=>/pinch/.test(u.t)).some(u=>u.c!=='iv'))bad.push('chips not --iv');
  if(std&&i>=2&&f.probe!==1)bad.push('probe');if(std&&i>=3&&!res?!jarChipsOk(f.ctrl):f.ctrl.length)bad.push('controlled chips');
  if(std&&i>=4?f.ring!==0||JART.pinches[f.ring]!==0:f.ring!=null)bad.push('control');
  if(st==='sun'&&!(f.jars.filter(j=>j.sill).map(j=>j.p).join()==='4'))bad.push('jar 4 on the sill');if(st==='window'&&f.jars.some(j=>j.sill))bad.push('a jar on the sill');
  if(st==='days'&&!(f.clock==='2 days'))bad.push('clock');if(i>=7&&std&&!(f.cloud[0]===0&&f.cloud[3]===1&&f.cloud.every((c,j)=>!j||c>f.cloud[j-1])))bad.push('cloud order');
  if(st==='trend'?f.trend!=='more food, less light':f.trend)bad.push('trend');
  return [`jarTest ${st}: pinches ${f.pinches.join(', ')}; readouts ${f.readouts.join(', ')||'none'}${res?' (the reading\'s 97, 90, 82, 64; bars '+f.bars.join(', ')+' px, 1 px per percent)':' (no reading before results)'}; roles ${f.labels.join(' / ')||'none'}; controlled ${f.ctrl.join(', ')||'none'}${std&&i>=3&&!res?' (SORTS.jar\'s cards)':''}; control ${f.ring==null?'none':'the '+JART.pinches[f.ring]+'-pinch jar'}${st==='sun'?'; only jar 4 moves, onto the sill':''}; the caption`,
    !bad.length&&cap(m,CAPS.jar),bad]}));
/* lawTheory */
['law','inside','theory'].forEach(st=>add('lawTheory',st,m=>{const f=F_(m),bad=[];
  if(st==='law'&&(f.atoms||m.atoms.length))bad.push('atoms on law');
  if(st!=='law'&&!(f.atoms&&f.atoms.length===4&&m.disc>=70&&f.minGap>0))bad.push('discs');
  if(st==='theory'){const b=Object.keys(f.before||{}).sort(),a=Object.keys(f.after||{}).sort();if(!(eq(a,b)&&b.length===4&&f.tally==='Atoms before: '+b.length+'. Atoms after: '+a.length+'.'&&f.same==='the same atoms, rearranged'))bad.push('atom map or tally')}
  else if(f.tally||f.same)bad.push('tally before theory');
  if(f.mass!=='total mass: the same')bad.push('mass chip');
  return [`lawTheory ${st}: ${st==='law'?'both boxes closed, no atom':st==='inside'?'four atoms before, two like pairs':'the atom map '+Object.keys(f.after||{}).join(', ')+' (none made, none lost), the tally and "the same atoms, rearranged"'}; discs ${m.disc} px, closest gap ${f.minGap==null?'none':f.minGap+' px'}; the chip "total mass: the same"; the caption`,!bad.length&&cap(m,CAPS.law),bad]}));
/* safetyLab */
['scene','equip','hazards'].forEach(st=>add('safetyLab',st,m=>{const f=F_(m),want=SPOTS.map((s,i)=>({n:i+1,kind:st==='scene'?'circle':s.e?'square':st==='hazards'?'triangle':'circle'}));
  const got=f.spots.map(s=>({n:s.n,kind:s.kind})).sort((a,b)=>a.n-b.n),eqk=SPOTS.every((s,i)=>m.spots[i].eq===s.e);
  return [`safetyLab ${st}: markers ${got.map(s=>s.n+' '+s.kind).join(', ')} (SPOTS: 1, 2, 3, 8 equipment; 4, 5, 6, 7 hazards), 60 px; ${f.hits.length} markers over another item's outline; no names on the canvas; the caption`,
    eq(got,want)&&eqk&&f.hits.length===0&&f.marker===60&&m.names===0&&cap(m,CAPS.lab),{got,hits:f.hits}]}));
/* sds */
['grid','s2','s9','s4'].forEach(st=>add('sds',st,m=>{const f=F_(m),d=SDSLINES[st],bad=[];
  if(!eq(f.lines,d.lines)||!eq(m.lines,d.lines))bad.push('lines');if(d.sec&&!d.lines.every(t=>sdsLineOk(d.sec,t)))bad.push('a line not the sheet\'s');
  if(!d.sec&&!d.lines.every(t=>SDSCUT[t]&&SDS[SDSCUT[t].sec-1].text.includes(SDSCUT[t].src)))bad.push('grid line');
  if(d.sec?f.heading!=='Section '+d.sec+' · '+SDSNAMES[d.sec-1]:f.heading)bad.push('heading');if(f.lit!==(d.sec||null))bad.push('lit chip');
  if(!eq(m.sections,SDSNAMES))bad.push('section names');if(st==='s2'?!(eq(f.pict,['Flame','Exclamation mark'])&&f.signal==='Signal word: Danger'):f.pict.length)bad.push('pictograms');
  return [`sds ${st}: ${d.sec?'chip '+d.sec+' lit, "'+f.heading+'"':'no section open'}; lines ${d.lines.map(t=>'"'+t+'"'+(SDSCUT[t]?' (a cut)':'')).join(', ')}; the sixteen names equal the sheet's; the banner and the sample line`,
    !bad.length&&m.banner===CAPS.sdsb&&f.banner===CAPS.sdsb&&f.sample===CAPS.sds,bad]}));
/* ghs */
const RINGS={nine:[],corrosion:['corrosion'],ethanol:['flame','exclam']};
['nine','corrosion','ethanol'].forEach(st=>add('ghs',st,m=>{const f=F_(m),names=GHSORDER.map(k=>GHSN[k]),rings=RINGS[st].map(k=>GHSN[k]),means=RINGS[st].map(k=>({name:GHSN[k],meaning:MEANS[k]}));
  return [`ghs ${st}: the nine names in the chart's order (GHSN), rings ${rings.join(', ')||'none'}, meanings ${means.map(x=>'"'+x.meaning+'"').join(', ')||'none'} (MEANS), the fixed colors, the caption`,
    eq(f.names,names)&&eq(m.names,names)&&eq(f.rings,rings)&&eq(m.rings,rings)&&eq(f.meanings,means)&&m.colors.border==='#d8231f'&&m.colors.field==='#ffffff'&&m.colors.symbol==='#000000'&&cap(m,CAPS.ghs),{f}]}));
/* plan */
add('plan','warm',m=>{const f=F_(m);return [`plan warm: thermometers ${f.temps.join(', ')} °C (SORTS.kind: two jars at ${WARMT[0]} °C, two at ${WARMT[1]} °C), readouts ${f.readouts.join(', ')} (no results in the reading), "= same food", the label lines, the caption`,
  eq(f.temps,[WARMT[0],WARMT[0],WARMT[1],WARMT[1]])&&f.readouts.every(r=>r==='?')&&f.same==='= same food'&&f.iv==='independent variable: temperature'&&f.dv==='dependent variable: light after two days'&&!m.readings&&cap(m,CAPS.jar),f]});
['pour','gear'].forEach(st=>add('plan',st,m=>{const f=F_(m);return [`plan ${st}: the student pouring, goggles and gloves ${st==='gear'?'on':'none'}, Flame and Exclamation mark at 200 px, "Signal word: Danger", the caption`,
  f.gear===(st==='gear')&&m.goggles===(st==='gear')&&eq(f.pict,['Flame','Exclamation mark'])&&m.pictSize===200&&f.signal==='Signal word: Danger'&&cap(m,CAPS.lab),f]}));
add('plan','tank',m=>{const f=F_(m),d=AQ.day5;return [`plan tank: the aquarium's day5 ("${d.day}", ${d.temp}, ${d.light}%, the film, the caption)`,
  f.day===d.day&&f.temp===d.temp&&f.readout===d.light+'%'&&f.film===true&&cap(m,CAPS.aq),f]});
/* the safety rules: the reading's box "Rules from the Texas Safety Standards" (its six numbered lines), and slide 16's two cuts (plan section 5) */
const RULES=(()=>{const m=/<aside class="key"><p class="label">Rules from the Texas Safety Standards<\/p>([\s\S]*?)<\/aside>/.exec(READ);if(!m)throw new Error('reading: the safety rules');
  return [...m[1].matchAll(/<p><b>(\d)\.<\/b>([\s\S]*?)<\/p>/g)].map(x=>({n:+x[1],t:strip(x[2])}))})();
want('the safety rules',RULES.length===6&&RULES.map(r=>r.n).join()==='1,2,3,4,5,6');
const RULECUT={'Wear splash goggles until all chemicals are put away and the glassware is clean.':{n:1,why:'"splash-proof safety goggles" shortened to "splash goggles" (plan section 5; the full rule in the notes)'},
  'Report a spill at once. Rinse a splash off skin or eyes with water for 15 minutes.':{n:5,why:'drops "the" and "plenty of" (plan section 5; the full rule in the notes)'}};
const ruleOk=(n,t)=>{const r=RULES[n-1];if(!r)return false;if(r.t===t)return true;const c=RULECUT[t];return !!c&&c.n===n};
const STAGES=S;
if(STAGES.length!==36)throw new Error('facts: '+STAGES.length+' stages');
module.exports={READ,DAYS,LOG,JART,SORTS,SPOTS,SDS,SDSNAMES,GHSN,MEANS,GHSORDER,GLOSS,ITEMS,ITEM,LESSON,AQ,PHONE,JCHIPS,jarChipsOk,KINDT,WARMT,SDSLINES,SDSCUT,sdsLineOk,CAPS,
  contrast,lum,PANEL11,peak,eq,strip,STAGES,RULES,RULECUT,ruleOk};
