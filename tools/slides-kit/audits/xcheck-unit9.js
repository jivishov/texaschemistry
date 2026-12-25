// The blueprint cross-check, form "unit9": a standalone audit in the style of xcheck.js, for blueprints that print no deck line and no
// slide numbers (workshop plan 9-1 section 9; ASSIGNMENT call 8). The registry entry names this file in blueprint.script, and suite.py
// runs it for the xcheck step in place of audits/xcheck.js (README "Cross-check forms"); every other entry runs xcheck.js as before.
// The Unit 9 blueprint (unit9/blueprint.html) prints, for one lesson, no deck line ("Deck: N slides …"), no Slides column and no slide
// number anywhere: inside the lesson's section (section to next, e.g. l91 to l92) the objectives table (ID | Students will | TEKS |
// Reading, the Reading cell "§9.1.k"), the Vocabulary table (Term | Spanish | Meaning on the page) and the Checks table (Check |
// Objective | Question | Answer, the item ids u91-r1 to u91-r12); in section "map" the lesson-map row "9.1 …" (Lesson | TEKS | Periods |
// Core interactives | Mission tabs); in section "matrix" one row per objective (TEKS | Reading | Missions | Case file), its first cell
// carrying the TEKS code, its Reading cell "§9.1.k". This form asserts what the blueprint does print, against the deck and the registry:
//   1. the section (section to next) and its objectives table: every objective's row (four cells), its TEKS cell naming the code(s) of
//      teks_rows, its Reading cell "§9.1.k";
//   2. the lesson-map row starting "9.1 ": its TEKS cell names the codes; its Periods cell is "Not stated" or equals the registry's period
//      count (the message says which); every mission tab it names appears on the deck's last slide;
//   3. the matrix: for each objective a row whose first cell carries its code and whose Reading cell is "§9.1.k";
//   4. the Checks table: every deck check card carries data-item (an item id or "deck"); every item id is a row of the table, and the
//      slide's footer reaches that row's objective; no item id twice;
//   5. the Vocabulary table: every word card's term and its Spanish (.es) are one row's term and Spanish, word for word;
//   6. coverage: every objective is reached by a footer and by a slide with a check; every footer's "§9.1.k" is an objective of the lesson;
//   7. the routine order (Checkpoint routine, Checkpoint 1 to 3, Predictions and exit ticket, Rate your learning, Next, the last slide), the
//      check count against the registry (and at least 8), the period split against the registry;
//   8. the rate slide's review lines: one per objective, each naming slides whose footer reaches it;
//   9. the mentions (registry) and the footer cues, as xcheck.js's shared part does (copied here, not imported: xcheck.js runs on require).
// Configuration (suite.py sets it from registry.json): XCHECK, a JSON list of decks
//   [{lesson:'9.1', deck:<deck path>, blueprint:<unit blueprint path>, section:'l91', next:'l92', objectives:['9.1.1',…], mentions:{…},
//     walk:<walk-light.json>, form:'unit9', teks_rows:{"C.12(B)": ["9.1.1", …]}, checks:11, periods:[[1, 13], [14, 26]]}]
// and OUT, the folder that receives xcheck.json. One PASS or FAIL line per assertion, then "xcheck: N of M pass"; exit 1 on any FAIL.
// Dry run: node audits/xcheck-unit9.js --dry (or XCHECK_DRY=1) prints what it reads from the blueprint, with no deck, no browser and no
// OUT; exit 1 if an item is not found.
const fs=require('fs'),path=require('path');
const DRY=process.argv.includes('--dry')||process.env.XCHECK_DRY==='1';
if(!process.env.XCHECK||!process.env.OUT&&!DRY)throw new Error('set XCHECK (the decks to cross-check) and OUT; suite.py sets both');
const DECKS=JSON.parse(process.env.XCHECK),OUT=DRY?null:path.resolve(process.env.OUT);
const res=[];const ok=(n,p,i)=>{res.push({n,pass:!!p,i:i===undefined?'':(typeof i==='string'?i:JSON.stringify(i))})};
/* ---------- reading the blueprint (no browser) ---------- */
const strip=h=>h.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&#39;|&rsquo;/g,'’').replace(/\s+/g,' ').trim();
const cells=row=>[...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c=>strip(c[1]));
const rows=h=>[...h.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r=>cells(r[1]));
// the blueprint from id="a" to id="b", or to the first "</section>" after id="a"
const part=(BP,a,b)=>{const i=BP.indexOf('id="'+a+'"');if(i<0)return '';const j=b==='</section>'?BP.indexOf(b,i):BP.indexOf('id="'+b+'"',i);return BP.slice(i,j<0?undefined:j)};
// a block of a section between an <h3> heading and the next <h3> (or the section's end)
const block=(SEC,h)=>{const i=SEC.indexOf('<h3>'+h+'</h3>');if(i<0)return '';const j=SEC.indexOf('<h3>',i+4);return SEC.slice(i,j<0?undefined:j)};
const codesOf=(TR,o)=>Object.keys(TR||{}).filter(c=>TR[c].includes(o));
function read(d){
  const BP=fs.readFileSync(d.blueprint,'utf8'),SEC=part(BP,d.section,d.next),TR=d.teks_rows||{};
  /* 1. the objectives table: rows of four cells whose first cell is an objective id */
  const obj={};rows(block(SEC,'Objectives')).forEach(c=>{if(c.length===4&&/^\d+\.\d+\.\d+$/.test(c[0])&&!(c[0] in obj))obj[c[0]]={text:c[1],teks:c[2],reading:c[3]}});
  /* 2. the lesson-map row */
  const mr=rows(part(BP,'map','</section>')).find(c=>c.length>=5&&c[0].startsWith(d.lesson+' '));
  const map=mr?{first:mr[0],teks:mr[1],periods:mr[2],inter:mr[3],missions:mr[4],tabs:mr[4].split(/,\s*/).map(s=>s.trim()).filter(Boolean)}:null;
  /* 3. the matrix rows: for each objective, a row whose first cell carries a code of teks_rows and whose Reading cell is "§9.1.k" */
  const MX=rows(part(BP,'matrix','</section>')),mx={};
  (d.objectives||[]).forEach(o=>{const cs=codesOf(TR,o),r=MX.find(c=>c.length>=2&&c[1]==='§'+o&&cs.some(code=>c[0].includes(code)));mx[o]=r?{row:r,first:r[0],reading:r[1],missions:r[2]||''}:null});
  /* 4. the Checks table: item id, objective, question, answer */
  const items={};rows(block(SEC,'Checks')).forEach(c=>{if(c.length===4&&/^u\d+-r\d+$/.test(c[0]))items[c[0]]={obj:c[1],q:c[2],a:c[3]}});
  /* 5. the Vocabulary table: term, Spanish, meaning */
  const vocab=[];rows(block(SEC,'Vocabulary')).forEach(c=>{if(c.length===3&&c[0]!=='Term')vocab.push({term:c[0],es:c[1],m:c[2]})});
  return {SEC,obj,map,mx,items,vocab,TR};
}
if(DRY){let bad=0;
  for(const d of DECKS){const P=read(d),TR=P.TR;
    console.log(`xcheck --dry: ${d.lesson}, ${d.blueprint}, form ${d.form||'unit9'}, section ${d.section} (to ${d.next}), no deck`);
    if(!P.SEC){console.log(`  section ${d.section}: NOT FOUND`);bad++}
    console.log(`  objectives (${d.objectives.length}):`);
    for(const o of d.objectives){const R=P.obj[o],cs=codesOf(TR,o);
      if(!R){console.log(`    ${o} NOT FOUND`);bad++;continue}
      const teksOK=cs.length>0&&cs.every(c=>R.teks.includes(c)),readOK=R.reading==='§'+o;if(!teksOK||!readOK)bad++;
      console.log(`    ${o}: TEKS "${R.teks}"${teksOK?'':' (does NOT name '+cs.join(', ')+')'}, Reading "${R.reading}"${readOK?'':' (NOT "§'+o+'")'}; "${R.text}"`)}
    const M=P.map;
    if(M)console.log(`  lesson map: "${M.first}", TEKS "${M.teks}", periods "${M.periods}"${d.periods?' (registry: '+d.periods.length+' periods; '+(M.periods==='Not stated'?'the blueprint says "Not stated"':+M.periods===d.periods.length?'equal':'NOT equal')+')':''}, missions "${M.missions}" (${M.tabs.length} tabs)`);
    else{console.log(`  lesson map: NOT FOUND (no row in section map whose first cell starts "${d.lesson} ")`);bad++}
    console.log(`  matrix (${d.objectives.length} rows):`);
    for(const o of d.objectives){const R=P.mx[o];if(!R){console.log(`    ${o}: NOT FOUND (no row carrying ${codesOf(TR,o).join(', ')} with the Reading cell "§${o}")`);bad++;continue}
      console.log(`    §${o}: "${R.first}" | "${R.reading}" | missions "${R.missions}"`)}
    const ids=Object.keys(P.items);
    console.log(`  checks (${ids.length} rows): ${ids.map(k=>k+' '+P.items[k].obj).join(', ')}`);if(!ids.length)bad++;
    const wrong=ids.filter(k=>!d.objectives.includes(P.items[k].obj));if(wrong.length){console.log(`    rows whose objective is not one of the lesson's: ${wrong.join(', ')}`);bad+=wrong.length}
    console.log(`  vocabulary (${P.vocab.length} rows): ${P.vocab.map(v=>v.term+' / '+v.es).join('; ')}`);if(!P.vocab.length)bad++;
  }
  console.log(`xcheck --dry: ${bad?bad+' item(s) not found':'every item found'}; no assertion run against a deck`);process.exitCode=bad?1:0;
}else(async()=>{
  const {chromium}=require('playwright');
  const range=t=>t.split(',').flatMap(p=>{const m=p.trim().match(/^(\d+)(?: to (\d+))?$/);if(!m)throw new Error('bad range '+t);const a=+m[1],b=m[2]?+m[2]:a;return Array.from({length:b-a+1},(_,k)=>a+k)});
  // does a footer reference name objective o? "§9.1.2", "Objective 9.1.2", "§9.1.3, §9.1.4", ranges "§9.1.1 to §9.1.3", "Objectives 9.1.1 to 9.1.4" (xcheck.js's covers, copied)
  const covers=(ref,o)=>{const n=o.split('.').map(Number);const ids=[...ref.matchAll(/(\d+)\.(\d+)\.(\d+)/g)].map(m=>[+m[1],+m[2],+m[3]]);
    if(ids.some(x=>x.join('.')===o))return true;
    const r=ref.match(/(\d+\.\d+\.\d+)\s+to\s+§?(\d+\.\d+\.\d+)/);if(r){const a=r[1].split('.').map(Number),b=r[2].split('.').map(Number);return a[0]===n[0]&&a[1]===n[1]&&n[2]>=a[2]&&n[2]<=b[2]}
    return false};
  const rstr=ns=>{const a=[...new Set(ns)].sort((x,y)=>x-y),o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+' to '+a[j]:String(a[i]));i=j+1}return o.join(', ')};
  const MENTIONS=Object.fromEntries(DECKS.map(d=>[d.lesson,d.mentions||{}]));
  const b=await chromium.launch();
  for(const d of DECKS){const L=d.lesson,P=read(d),TR=P.TR,obs=d.objectives,RC=d.checks,RP=d.periods;
    const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+path.resolve(d.deck));await p.waitForTimeout(500);
    const S=await p.evaluate(()=>Deck.slides.map((S,i)=>{const cl=S.el.cloneNode(true);cl.querySelectorAll('.notes,script').forEach(n=>n.remove());
      const X=e=>e?e.textContent.replace(/[\s\u00a0]+/g,' ').trim():'';
      return {n:i+1,id:S.id,title:S.title,period:+S.period,ref:S.ref,checks:S.el.querySelectorAll('.card.check[id$="-check"],.checkrow').length,
        items:[...S.el.querySelectorAll('.card.check[id$="-check"],.checkrow')].map(c=>({id:c.id,item:c.dataset.item==null?null:c.dataset.item})),
        words:[...S.el.querySelectorAll('.wcard')].map(w=>({t:X(w.querySelector('.t')),es:X(w.querySelector('.es'))})),
        notes:[...S.frames.map((f,k)=>({w:'f'+k,t:f.note||''})),{w:'notes',t:S.notes?S.notes.textContent:''},{w:'text',t:cl.textContent.replace(/\s+/g,' ')}]}}));
    await p.close();
    const text=s=>s.notes.find(x=>x.w==='text').t;
    /* 1. the section and its objectives table */
    ok(`${L} blueprint section ${d.section} (to ${d.next}) found`,!!P.SEC,P.SEC?'':'no id="'+d.section+'" in the blueprint');
    for(const o of obs){const R=P.obj[o],cs=codesOf(TR,o);
      ok(`${L} objectives table row ${o} found (four cells), its TEKS cell names ${cs.join(', ')||'(no teks_rows code)'}, its Reading cell "§${o}"`,!!R&&cs.length>0&&cs.every(c=>R.teks.includes(c))&&R.reading==='§'+o,R?`TEKS "${R.teks}", Reading "${R.reading}"`:'no row')}
    /* 2. the lesson-map row */
    const M=P.map,last=S[S.length-1];
    ok(`${L} lesson map row found${M?' "'+M.first+'"':''}, its TEKS cell names ${Object.keys(TR).join(', ')}`,!!M&&Object.keys(TR).every(c=>M.teks.includes(c)),M?`TEKS "${M.teks}"`:`no row in section map whose first cell starts "${L} "`);
    if(M){const stated=M.periods!=='Not stated';
      ok(`${L} lesson map periods "${M.periods}": ${stated?'equals the registry\'s '+RP.length+' periods':'"Not stated" (the registry has '+RP.length+' periods; the blueprint states none)'}`,!stated||+M.periods===RP.length,`registry ${RP.length}`);
      const miss=M.tabs.filter(t=>!text(last).includes(t));
      ok(`${L} lesson map mission tabs (${M.tabs.join(', ')}) all on the last slide (${last.n} ${last.title})`,M.tabs.length>0&&!miss.length,miss.length?'missing: '+miss.join(', '):'all found')}
    /* 3. the matrix */
    for(const o of obs){const R=P.mx[o];ok(`${L} matrix row for §${o}: its first cell carries ${codesOf(TR,o).join(', ')}, its Reading cell "§${o}"`,!!R,R?`"${R.first}" | "${R.reading}"`:'no row')}
    /* 4. the Checks table against the deck's check cards */
    const cards=[].concat(...S.map(s=>s.items.map(c=>Object.assign({s},c))));
    const noItem=cards.filter(c=>!c.item);
    ok(`${L} every check card carries data-item (${cards.length} cards: ${cards.map(c=>c.s.n+' '+c.item).join(', ')})`,cards.length>0&&!noItem.length,noItem.map(c=>c.s.n+' '+c.id).join(', '));
    for(const c of cards.filter(c=>c.item&&c.item!=='deck')){const R=P.items[c.item];
      ok(`${L} slide ${c.s.n} (${c.s.title}) check ${c.item}: a row of the Checks table (objective ${R?R.obj:'?'}), and the slide's footer "${c.s.ref}" reaches it`,!!R&&covers(c.s.ref,R.obj),R?'':'no row '+c.item)}
    for(const c of cards.filter(c=>c.item==='deck'))ok(`${L} slide ${c.s.n} (${c.s.title}) check "deck": a deck item, its footer "${c.s.ref}" reaching an objective of the lesson`,obs.some(o=>covers(c.s.ref,o)),c.s.ref);
    const ids=cards.map(c=>c.item).filter(x=>x&&x!=='deck'),twice=ids.filter((x,i)=>ids.indexOf(x)!==i);
    ok(`${L} no item id on two check cards (${ids.length} item ids)`,!twice.length,twice.join(', '));
    /* 5. the Vocabulary table against the word cards */
    const W=[].concat(...S.map(s=>s.words.map(w=>Object.assign({s:s.n},w))));
    for(const w of W){const R=P.vocab.find(v=>v.term===w.t);
      ok(`${L} slide ${w.s} word card "${w.t}" / "${w.es}": the Vocabulary row of that term, its Spanish word for word`,!!R&&R.es===w.es,R?`row "${R.term}" / "${R.es}"`:'no row')}
    ok(`${L} the deck has word cards (${W.length})`,W.length>0);
    /* 6. coverage */
    for(const o of obs){const by=S.filter(s=>covers(s.ref,o)),ck=by.filter(s=>s.checks);
      ok(`${L} objective ${o} is reached by a footer (slides ${rstr(by.map(s=>s.n))||'none'}) and by a slide with a check (${rstr(ck.map(s=>s.n))||'none'})`,by.length>0&&ck.length>0)}
    const LS=L.split('.'),bad6=[];S.forEach(s=>{for(const m of s.ref.matchAll(/§(\d+\.\d+\.\d+)/g))if(!obs.includes(m[1]))bad6.push(s.n+': §'+m[1]);
      for(const m of s.ref.matchAll(/(?:^|\D)(\d+)\.(\d+)\.(\d+)/g))if(m[1]===LS[0]&&m[2]===LS[1]&&!obs.includes(m[1]+'.'+m[2]+'.'+m[3]))bad6.push(s.n+': '+m[1]+'.'+m[2]+'.'+m[3])});
    ok(`${L} every footer's "§${L}.k" (and every objective id a footer names) is an objective of the lesson (${obs.join(', ')})`,!bad6.length,bad6.join(', '));
    /* 7. the routine order, the check count, the period split */
    const RT=['Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'],k0=S.findIndex(s=>s.title===RT[0]);
    const run7=k0<0?[]:S.slice(k0,k0+RT.length);
    ok(`${L} routine order: ${RT.map(t=>'"'+t+'"').join(', ')}, consecutive, the last slide "Next"`,run7.length===RT.length&&run7.every((s,i)=>s.title===RT[i])&&k0+RT.length===S.length,run7.map(s=>s.n+' '+s.title).join(', ')||'no "Checkpoint routine" slide');
    const ck=S.filter(s=>s.checks).map(s=>s.n);ok(`${L} registry "checks": ${RC}: slides with a check are ${ck.join(', ')} (${ck.length}; at least 8)`,ck.length===RC&&ck.length>=8);
    const p1e=RP[0][1],p2s=RP[1][0],p2e=RP[1][1],last1=Math.max(...S.filter(s=>s.period===1).map(s=>s.n)),first2=Math.min(...S.filter(s=>s.period===2).map(s=>s.n));
    ok(`${L} registry "periods" period 1 slides ${RP[0][0]} to ${p1e}: last period-1 slide is ${last1}, all of 1..${p1e} are period 1`,RP[0][0]===1&&last1===p1e&&S.slice(0,p1e).every(s=>s.period===1));
    ok(`${L} registry "periods" period 2 slides ${p2s} to ${p2e}: first period-2 slide is ${first2}, all of ${p2s}..${p2e} are period 2`,first2===p2s&&p2e===S.length&&S.slice(p2s-1).every(s=>s.period===2));
    /* 8. the rate slide's review lines: one per objective, each naming slides whose footer reaches it (xcheck.js's regex) */
    const rate=S.find(s=>/Rate your learning/.test(s.title)),rt=rate?text(rate):'';
    const hits=[...rt.matchAll(new RegExp('('+obs.map(o=>o.replace(/\./g,'\\.')).join('|')+')[^R]*?Review: (slides? [0-9 ,andto]+?)(?= \\d\\.\\d|\\s*$)','g'))].map(m=>({o:m[1],list:m[2].replace(/^slides? /,'')}));
    ok(`${L} rate slide${rate?' '+rate.n:''}: one review line per objective (${obs.length}): ${hits.map(h=>h.o+' "'+h.list+'"').join('; ')||'none'}`,hits.length===obs.length&&obs.every(o=>hits.filter(h=>h.o===o).length===1));
    for(const h of hits){const nums=range(h.list.replace(' and ',', '));
      ok(`${L} rate slide ${rate.n}: ${h.o} "Review: ${h.list}" are slides whose footer reaches ${h.o}`,nums.every(k=>S[k-1]&&covers(S[k-1].ref,h.o)),nums.filter(k=>!(S[k-1]&&covers(S[k-1].ref,h.o))).map(k=>k+' "'+(S[k-1]?S[k-1].ref:'missing')+'"').join(', ')||'all')}
    /* 9. every "slide N" mention (xcheck.js's shared part, copied) */
    const re=/\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)/g;let seen=0;
    S.forEach(s=>{if(s===rate)return;const done=new Set();s.notes.forEach(x=>{for(const mm of x.t.matchAll(re)){const nums=range(mm[1].replace(/ and /g,', '));
      nums.forEach(k=>{const key=s.id+':'+k;if(done.has(key))return;done.add(key);seen++;const exp=MENTIONS[L][key];
        ok(`${L} ${s.id} mentions slide ${k} ("…${x.t.slice(Math.max(0,mm.index-40),mm.index+mm[0].length).trim()}")`,exp&&S[k-1]&&S[k-1].title===exp,exp?`target: ${S[k-1]?S[k-1].title:'missing'}`:'no expected target listed')})}})});
    ok(`${L} every listed mention was found`,Object.keys(MENTIONS[L]).every(k=>res.some(r=>r.n.startsWith(L+' '+k.split(':')[0]+' mentions slide '+k.split(':')[1]+' '))),`${seen} mentions`);
    /* the footer cues "slide N: Title" from the walk (xcheck.js's shared part, copied) */
    const w=JSON.parse(fs.readFileSync(d.walk));let nc=0,bad=[];
    w.rec.forEach(r=>{const c=r.cue.match(/slide (\d+): (.+)$/);if(c){nc++;const t=S[+c[1]-1];if(!(t&&t.title.startsWith(c[2].replace(/…$/,''))&&+c[1]===r.s+1))bad.push(r.cue)}});
    ok(`${L} footer cues "slide N: title": ${nc} cues, each names the next slide by its number and title`,!bad.length&&nc===S.length-1,bad.join(' | '))}
  await b.close();
  res.forEach(r=>console.log(`  ${r.pass?'PASS':'FAIL'}  ${r.n}${r.i?'  ('+r.i+')':''}`));const f=res.filter(r=>!r.pass).length;
  fs.writeFileSync(path.join(OUT,'xcheck.json'),JSON.stringify(res,null,1));console.log(`xcheck: ${res.length-f} of ${res.length} pass${f?', '+f+' FAIL':''}`);process.exitCode=f?1:0;
})();
