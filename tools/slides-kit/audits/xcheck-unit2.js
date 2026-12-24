// The Unit 2 form of the blueprint cross-check (xcheck.js form "unit2"; workshop plan 2-1 section 9, brief 01 X1 to X4).
// The Unit 2 blueprint prints, for one lesson:
//   inside the lesson's section (section to next, e.g. l21 to l25) the teacher-deck line "Teacher deck, about N slides, P periods" (N passes
//   with or without "about" when it equals the deck's slides) and the objectives table rows <tr><td>2.1.k</td><td>…</td><td>TEKS / SEP</td></tr>
//   (three cells; the third, tags stripped, names the code of teks_rows);
//   in section "map" the lesson-map row whose first cell, tags stripped, starts with "<lesson> " (its third cell: the periods);
//   in section "matrix" the row whose first cell carries the TEKS code and one of whose cells is "Deck <lesson>" (its second cell: the
//   reading sections, "§2.1.1 to §2.1.7").
// Footers name reading sections (§2.1.k), not objectives. The section map comes from the reading's item bank, window.ITEMS in
// <blueprint folder>/reading-<U>-<L>.html (each item's obj and sec, read from the page text: no browser), one objective per section.
// dry(d) prints what it reads and returns the number of items not found. run(d, S, ok, covers, matrix) asserts items 1 to 9 of plan
// section 9 on the deck's slides S (as xcheck.js collects them), then overwrites S[i].ref in place with the footer translated ("§2.1.k"
// -> "Objective <obj>") and sets matrix[o] to the slides whose translated ref reaches o (a range string), so the shared assertions that
// follow in xcheck.js (review lines, mentions, footer cues) run unchanged. The shared review-line check against matrix[o] is circular by
// construction: both come from the same footers. Footers such as "Reading §2.1 Review" reach no objective.
// The shared section (workshop plan 2-2 section 9, brief 01 X2; section l25 holds Lessons 2.2 to 2.5). Each change is a branch that 2.1's
// blueprint (l21: no lesson heading, a "Teacher deck" line with P, a whole-number map period, a matrix cell with sections, two periods)
// never takes, so 2.1's reads, labels and dry-run lines are unchanged:
//   1. the lesson block: if the slice holds an <h3> whose text, tags stripped, starts "Lesson <L> ", the deck line and the objective rows
//      are read from that heading to the next <h3> or the slice's end; otherwise from the whole slice;
//   2. the deck line: failing "Teacher deck, (about )N slides, P periods", the block's "Deck: (about )N slides", with P from the lesson
//      map; item 1 asserts the printed P only when the line prints one;
//   3. a lesson-map period with a fractional part (1.5) asserts ⌈P⌉ period markers in the registry and the deck;
//   4. a matrix reading cell naming the chapter only ("§2.2") stands for the sections the item bank maps to that row's objectives;
//   5. item 8's period split for any number of periods other than two (two keeps its two assertions);
//   6. the dry run prints the block, the deck line, the periods rule and the chapter cell's sections when one of these branches is taken.
const fs=require('fs'),path=require('path');
const strip=h=>h.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const cells=row=>[...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c=>strip(c[1]));
const rows=h=>[...h.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r=>cells(r[1]));
// the blueprint from id="a" to id="b", or to the first "</section>" after id="a"
const part=(BP,a,b)=>{const i=BP.indexOf('id="'+a+'"');if(i<0)return '';const j=b==='</section>'?BP.indexOf(b,i):BP.indexOf('id="'+b+'"',i);return BP.slice(i,j<0?undefined:j)};
// "§2.1.1 to §2.1.7", "§2.1.1, §2.1.3" -> ["2.1.1", …]
const secs=t=>{const out=[];for(const p of String(t||'').split(/,|\band\b/)){const m=p.match(/(\d+)\.(\d+)\.(\d+)(?:\s+to\s+§?(\d+)\.(\d+)\.(\d+))?/);if(!m)continue;
  const a=+m[3],b=m[4]?+m[6]:a;for(let k=a;k<=b;k++)out.push(m[1]+'.'+m[2]+'.'+k)}return out};
// [6, 7, 8, 12] -> "6 to 8, 12" (the shared code reads matrix[o] with its range())
const rstr=ns=>{const a=[...new Set(ns)].sort((x,y)=>x-y),o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]===a[j]+1)j++;o.push(j>i?a[i]+' to '+a[j]:String(a[i]));i=j+1}return o.join(', ')};
const SECRE=/§(\d+\.\d+\.\d+)/g;
const NUMW=['no','one','two','three','four','five','six','seven','eight','nine'],ORDW=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'];
const numSort=(a,b)=>a.localeCompare(b,undefined,{numeric:true});
// the lesson block of a shared section (change 1): the <h3> "Lesson <L> …" to the next <h3> or the slice's end; null when there is none
function block(SLICE,L){
  const hs=[...SLICE.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)],h=hs.find(x=>strip(x[1]).startsWith('Lesson '+L+' '));
  if(!h)return null;const nx=hs.find(x=>x.index>h.index);
  return {head:strip(h[1]),html:SLICE.slice(h.index,nx?nx.index:undefined)}}
function read(d){
  const BP=fs.readFileSync(d.blueprint,'utf8'),SLICE=part(BP,d.section,d.next),TR=d.teks_rows||{};
  const blk=block(SLICE,d.lesson),SEC=blk?blk.html:SLICE;
  const m=SEC.match(/Teacher deck, (?:about )?(\d+) slides, (\d+) periods/);
  let line=m&&{text:m[0],n:+m[1],p:+m[2],about:/about /.test(m[0])};
  // change 2: the block's "Deck: N slides" prints no periods (p null: P comes from the lesson map)
  if(!m){const k=SEC.match(/Deck: (?:about )?(\d+) slides/);if(k)line={text:k[0],n:+k[1],p:null,about:/about /.test(k[0]),short:true}}
  const mr=rows(part(BP,'map','</section>')).find(c=>c.length>=3&&c[0].startsWith(d.lesson+' '));
  const map=mr?{first:mr[0],periods:mr[2]}:null;
  // change 3: a map period with a fractional part asks for ⌈P⌉ period markers
  const mp=map?+map.periods:NaN,frac=map&&isFinite(mp)&&!Number.isInteger(mp)?{p:mp,marks:Math.ceil(mp)}:null;
  const obj={};rows(SEC).forEach(c=>{if(c.length===3&&/^\d+\.\d+\.\d+$/.test(c[0])&&!(c[0] in obj))obj[c[0]]={text:c[1],teks:c[2]}});
  const [U,Ls]=d.lesson.split('.'),rp=path.join(path.dirname(d.blueprint),`reading-${U}-${Ls}.html`);
  let items=null,secmap=null,two=[];
  if(fs.existsSync(rp)){
    items=[...fs.readFileSync(rp,'utf8').matchAll(/id:"([^"]+)",obj:"([^"]+)",sec:"([^"]+)"/g)].map(x=>({id:x[1],obj:x[2],sec:x[3]})).filter(x=>x.obj.startsWith(d.lesson+'.'));
    const by={};items.forEach(x=>(by[x.sec]=by[x.sec]||new Set()).add(x.obj));
    secmap={};Object.keys(by).sort().forEach(s=>{if(by[s].size>1)two.push(s+': '+[...by[s]].join(', '));secmap[s]=[...by[s]][0]});
    if(!items.length)secmap=null}
  const MX=rows(part(BP,'matrix','</section>')),deckc='Deck '+d.lesson;
  const mx={};Object.keys(TR).forEach(c=>{const r=MX.find(x=>x.length>1&&x[0].includes(c)&&x.includes(deckc));mx[c]=r?{row:r,reading:r[1],secs:secs(r[1])}:null;
    // change 4: "§2.2" (the chapter, no third number) stands for the sections the item bank maps to this row's objectives
    const ch=r&&String(r[1]).match(/^§(\d+\.\d+)$/);
    if(ch){mx[c].chapter=ch[1];mx[c].secs=secmap?Object.keys(secmap).filter(s=>s.startsWith(ch[1]+'.')&&TR[c].includes(secmap[s])).sort(numSort):[]}});
  const chap=Object.values(mx).some(R=>R&&R.chapter);
  // a new branch taken (the dry run's added lines)
  const nb=!!(blk||(line&&line.short)||frac||chap);
  return {line,map,obj,rp,items,secmap,two,mx,TR,blk,frac,chap,nb};
}
// "1.5 periods: two period markers, the second a half period"
const fracRule=F=>`${F.p} periods: ${NUMW[F.marks]||F.marks} period markers, the ${ORDW[F.marks]||F.marks+'th'} a half period`;
const codesOf=(TR,o)=>Object.keys(TR).filter(c=>TR[c].includes(o));
function dry(d){const P=read(d),D=P.line;let bad=0;
  console.log(`xcheck --dry: ${d.lesson}, ${d.blueprint}, form unit2, section ${d.section} (to ${d.next}), no deck`);
  // change 6: the added lines print only when a new branch is taken (2.1's dry run is unchanged)
  if(P.nb)console.log(`  lesson block: ${P.blk?'"'+P.blk.head+'" (the deck line and the objective rows are read from this block)':'whole section'}`);
  console.log(`  deck line: ${D?'"'+D.text+'"'+(D.short?' (the block\'s line: it prints no periods, so P comes from the lesson map)':''):'NOT FOUND'+(P.nb?' (neither "Teacher deck, (about )N slides, P periods" nor "Deck: (about )N slides")':'')}`);
  if(D){const e=d.periods?d.periods[d.periods.length-1][1]:null;
    if(D.short)console.log(`  section ${d.section}: deck ${D.n} slides${D.about?' ("about")':''}, periods from the lesson map`+(e!=null?`; the registry's periods end at slide ${e} (${e===D.n?'equal':'NOT equal: the deck-line assertion fails against the deck'})`:''));
    else console.log(`  section ${d.section}: deck ${D.n} slides${D.about?' ("about")':''}, ${D.p} periods`+(e!=null?`; the registry's periods end at slide ${e}, ${d.periods.length} periods (${e===D.n&&d.periods.length===D.p?'equal':'NOT equal: the deck-line assertion fails against the deck'})`:''))}else bad++;
  console.log(`  lesson map: ${P.map?`"${P.map.first}", periods "${P.map.periods}"`:'NOT FOUND'}`);if(!P.map)bad++;
  if(P.nb&&P.map){const n=d.periods?d.periods.length:null,want=P.frac?P.frac.marks:+P.map.periods;
    console.log(`  periods rule: lesson map "${P.map.periods}": ${P.frac?fracRule(P.frac)+' (⌈'+P.frac.p+'⌉ = '+P.frac.marks+')':'whole: '+P.map.periods+' period'+(want===1?'':'s')}`+
      (n!=null?`; the registry has ${n} period${n===1?'':'s'}, ${d.periods.map(p=>'['+p.join(', ')+']').join(', ')} (${n===want?'equal':'NOT equal'}); the period split checks each registry period`:''))}
  console.log(`  objectives: ${d.objectives.map(o=>`${o} ${P.obj[o]?'"'+P.obj[o].teks+'"'+(codesOf(P.TR,o).every(c=>P.obj[o].teks.includes(c))?'':' (does NOT name '+codesOf(P.TR,o).join(', ')+')'):'NOT FOUND'}`).join(', ')}`);
  bad+=d.objectives.filter(o=>!P.obj[o]).length;
  if(P.secmap)console.log(`  section map (${P.rp}, ${P.items.length} items): ${Object.entries(P.secmap).map(([s,o])=>'§'+s+' → '+o).join(', ')}${P.two.length?'; TWO OBJECTIVES: '+P.two.join('; '):'; one objective per section'}`);
  else console.log(`  section map: NOT FOUND (${P.rp})`);
  bad+=(P.secmap?0:1)+(P.two.length?1:0);
  console.log(`  matrix: ${Object.keys(P.TR).map(c=>`${c} ${P.mx[c]?'"'+P.mx[c].row.join(' | ')+'"':'NOT FOUND'}`).join(', ')}`);
  for(const c of Object.keys(P.TR)){const R=P.mx[c];if(!R){bad++;continue}
    if(R.chapter){if(!R.secs.length)bad++;
      console.log(`    ${c}: reading cell "${R.reading}" (the chapter: the item bank's sections of ${P.TR[c].join(', ')}): ${R.secs.map(s=>'§'+s).join(', ')||'NO SECTION'}${P.secmap?' → objectives '+[...new Set(R.secs.map(s=>P.secmap[s]||'unmapped'))].join(', '):''}`);continue}
    console.log(`    ${c}: reading cell "${R.reading}": ${R.secs.map(s=>'§'+s).join(', ')}${P.secmap?' → objectives '+[...new Set(R.secs.map(s=>P.secmap[s]||'unmapped'))].join(', '):''}`)}
  return bad}
function run(d,S,ok,covers,matrix){const L=d.lesson,P=read(d),D=P.line,TR=P.TR,RC=d.checks,RP=d.periods,obs=d.objectives;
  const ref0=S.map(s=>s.ref),per=[...new Set(S.map(s=>s.period))].sort((x,y)=>x-y);
  const tr=r=>P.secmap?r.replace(SECRE,(m,x)=>x in P.secmap?'Objective '+P.secmap[x]:m):r,ref1=ref0.map(tr);
  // 1. the teacher-deck line: N slides, P periods
  ok(`${L} blueprint deck line found`,!!D,D?D.text:P.nb?`neither "Teacher deck, (about )N slides, P periods" nor "Deck: (about )N slides" in ${P.blk?'the block "'+P.blk.head+'"':'section '+d.section}`:`"Teacher deck, (about )N slides, P periods" not in section ${d.section}`);
  if(D){ok(`${L} "${D.text}": ${D.n} slides${D.about?' ("about" accepted when N equals the deck)':''}; deck has ${S.length}`,S.length===D.n,`blueprint ${D.n}, deck ${S.length}`);
    // change 2: the printed P only when the line prints one ("Deck: N slides" does not)
    if(D.p!=null)ok(`${L} "${D.p} periods": the registry's periods (${RP.length}) and the deck's periods (${per.join(', ')}) number ${D.p}`,RP.length===D.p&&per.length===D.p,`registry ${RP.length}, deck ${per.length}`)}
  // 2. the lesson map's periods cell (change 3: a fractional value, 1.5, asks for ⌈P⌉ period markers, the last a half period)
  if(P.frac)ok(`${L} lesson map row "${P.map.first}": periods "${P.map.periods}": ${fracRule(P.frac)}; the registry has ${RP.length} and the deck ${per.length}${D&&D.p!=null?', the deck line '+D.p:''}`,
    RP.length===P.frac.marks&&per.length===P.frac.marks&&(!D||D.p==null||D.p===P.frac.marks),`⌈${P.frac.p}⌉ = ${P.frac.marks}; registry ${RP.length}, deck ${per.length}`);
  else ok(`${L} lesson map row${P.map?' "'+P.map.first+'"':''}: periods "${P.map?P.map.periods:'?'}" equal the registry's ${RP.length} and the deck's ${per.length}${D&&D.p!=null?' and the deck line\'s '+D.p:''}`,
    !!P.map&&+P.map.periods===RP.length&&per.length===RP.length&&(!D||D.p==null||D.p===RP.length),P.map?'':`no row in section map whose first cell starts "${L} "`);
  // 3. the objectives table: every objective's row, its TEKS cell naming its code
  for(const o of obs){const R=P.obj[o],cs=codesOf(TR,o);
    ok(`${L} objectives table row ${o} found, its TEKS cell names ${cs.join(', ')||'(no teks_rows code)'}`,!!R&&cs.length>0&&cs.every(c=>R.teks.includes(c)),R?`"${R.teks}"`:'no row')}
  // 4. the section map, and every footer's "§L.k" a mapped section
  ok(`${L} section map from ${path.basename(P.rp)}: ${P.items?P.items.length:0} items, one objective per section`,!!P.secmap&&!P.two.length,
    P.secmap?Object.entries(P.secmap).map(([s,o])=>'§'+s+' → '+o).join(', ')+(P.two.length?'; two objectives: '+P.two.join('; '):''):'no item bank read');
  const named=ref0.map(r=>[...r.matchAll(SECRE)].map(m=>m[1])),unm=[];named.forEach((ns,i)=>ns.forEach(x=>{if(!P.secmap||!(x in P.secmap))unm.push(S[i].n+': §'+x)}));
  const fsecs=[...new Set(named.flat())].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  ok(`${L} every footer "§${L}.k" names a mapped section: ${named.filter(n=>n.length).length} footers name ${fsecs.map(s=>'§'+s).join(', ')}`,!unm.length&&!!P.secmap,unm.length?'unmapped: '+unm.join(', '):'all mapped');
  // 5. coverage: every objective reached by a footer and by a slide with a check
  for(const o of obs){const by=S.filter((s,i)=>covers(ref1[i],o)),ck=by.filter(s=>s.checks);
    ok(`${L} objective ${o} is reached by a footer (slides ${rstr(by.map(s=>s.n))||'none'}) and by a slide with a check (${rstr(ck.map(s=>s.n))||'none'})`,by.length>0&&ck.length>0)}
  // 6. the matrix row: "Deck L", and its reading cell equal to the sections the footers name
  for(const [c,os] of Object.entries(TR)){const R=P.mx[c];
    ok(`${L} matrix row ${c}: a row whose first cell carries ${c} has the cell "Deck ${L}"`,!!R,R?'"'+R.row.join(' | ')+'"':`no row carries ${c} and "Deck ${L}"`);
    if(!R)continue;const want=fsecs.filter(s=>P.secmap&&os.includes(P.secmap[s]));
    // change 4: the chapter cell "§2.2" stands for the item bank's sections of this row's objectives
    if(R.chapter)ok(`${L} matrix row ${c}: its reading cell "${R.reading}" (the chapter: ${R.secs.map(s=>'§'+s).join(', ')||'no section'}, the item bank's sections of ${os.join(', ')}) equals the sections the footers name`,
      R.secs.length>0&&R.secs.join()===want.join(),`cell ${R.secs.map(s=>'§'+s).join(', ')}; footers ${want.map(s=>'§'+s).join(', ')}`);
    else ok(`${L} matrix row ${c}: its reading cell "${R.reading}" equals the sections the footers name`,R.secs.join()===want.join(),`cell ${R.secs.map(s=>'§'+s).join(', ')}; footers ${want.map(s=>'§'+s).join(', ')}`)}
  // 7. the routine order from the titles, ending on the last slide
  const RT=['Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'],k0=S.findIndex(s=>s.title===RT[0]);
  const run7=k0<0?[]:S.slice(k0,k0+RT.length);
  ok(`${L} routine order: ${RT.map(t=>'"'+t+'"').join(', ')}, consecutive, the last slide "Next"`,run7.length===RT.length&&run7.every((s,i)=>s.title===RT[i])&&k0+RT.length===S.length,
    run7.map(s=>s.n+' '+s.title).join(', ')||'no "Checkpoint routine" slide');
  // 8. the check count and the period split (as the Unit 5 and 6 forms assert them)
  const ck=S.filter(s=>s.checks).map(s=>s.n);ok(`${L} registry "checks": ${RC}: slides with a check are ${ck.join(', ')}`,ck.length===RC);
  if(RP.length===2){
  const p1e=RP[0][1],p2s=RP[1][0],p2e=RP[1][1],last1=Math.max(...S.filter(s=>s.period===1).map(s=>s.n)),first2=Math.min(...S.filter(s=>s.period===2).map(s=>s.n));
  ok(`${L} registry "periods" period 1 slides ${RP[0][0]} to ${p1e}: last period-1 slide is ${last1}, all of 1..${p1e} are period 1`,RP[0][0]===1&&last1===p1e&&S.slice(0,p1e).every(s=>s.period===1));
  ok(`${L} registry "periods" period 2 slides ${p2s} to ${p2e}: first period-2 slide is ${first2}, all of ${p2s}..${p2e} are period 2`,first2===p2s&&p2e===S.length&&S.slice(p2s-1).every(s=>s.period===2));
  }else{
    // change 5: one period, or three or more: each registry period [a, b] holds exactly the deck's slides of that period, the periods
    // contiguous, the first from slide 1, the last to the last slide
    RP.forEach(([a,b],k)=>{const p=k+1,mine=S.filter(s=>s.period===p).map(s=>s.n),want=b>=a?Array.from({length:b-a+1},(_,i)=>a+i):[];
      const from=k===0?1:RP[k-1][1]+1,end=k===RP.length-1;
      ok(`${L} registry "periods" period ${p} slides ${a} to ${b}: the deck's period-${p} slides are ${rstr(mine)||'none'}${k===0?', the first from slide 1':', right after period '+k}${end?', the last to the last slide ('+S.length+')':''}`,
        a===from&&mine.join()===want.join()&&(!end||b===S.length),`registry ${a} to ${b}; deck ${rstr(mine)||'none'}`)})}
  // 9. the rate slide: the shared review-line regex (xcheck.js) yields exactly one line per objective; it drops a line silently when other text follows it
  const rate=S.find(s=>/Rate your learning/.test(s.title)),rt=rate?rate.notes.find(x=>x.w==='text').t:'';
  const hits=[...rt.matchAll(new RegExp('('+obs.map(o=>o.replace(/\./g,'\\.')).join('|')+')[^R]*?Review: (slides? [0-9 ,andto]+?)(?= \\d\\.\\d|\\s*$)','g'))].map(m=>m[1]+' '+m[2]);
  ok(`${L} rate slide${rate?' '+rate.n:''}: the shared review-line regex yields one line per objective (${obs.length})`,hits.length===obs.length&&obs.every(o=>hits.filter(h=>h.startsWith(o+' ')).length===1),hits.join('; ')||'no line');
  // then the footers in objectives, for the shared assertions; matrix[o]: the slides whose translated footer reaches o
  S.forEach((s,i)=>{s.ref=ref1[i]});
  for(const o of obs){const l=rstr(S.filter(s=>covers(s.ref,o)).map(s=>s.n));if(l)matrix[o]=l}
}
module.exports={dry,run,read};
