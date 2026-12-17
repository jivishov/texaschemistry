/* Unit 9 staging checks. Run from the repository root: node _staging/unit-9/tests/unit9.test.js
   1. common.js arithmetic against its sources (OpenStax Table 14.2, the research note's calculated values).
   2. Every acid name built by the rule equals the stored name; every neutralization equation balances.
   3. Readings: every glossary term exists, every answer box is complete, every slip kind exists, every select has one
      right answer, item ids are unique, data-sim models exist, tags balance.
   4. Glossary entries copied from earlier units are word for word (units on main; Unit 8 from its branch, when present).
   5. No em dash in any staged file.
   7. Four defects fixed on 2026-12-16 stay fixed, as far as the data shows it: no hint holds its example's answer; the
      scientific-notation box's two particle-count messages are reworded for Unit 9; every readout is held through
      U2.U9.hold; nothing in the first titration case states the unknown's answer. tests/defects.js checks the pages. */
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),SRC=path.join(ROOT,'src'),REPO=path.resolve(ROOT,'..','..');
let fails=0,checks=0;const ok=(c,m)=>{checks++;if(!c){fails++;console.log('FAIL',m)}};
const near=(a,b,t)=>Math.abs(a-b)<=t;

/* ---------- load common.js and the glossaries in one sandbox ---------- */
const ctx={console,Math};ctx.window=ctx;ctx.U2={};ctx.window.U2=ctx.U2;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(SRC,'common.js'),'utf8'),ctx);
const U9=ctx.U2.U9;
const GL={};for(let i=1;i<=5;i++){const f=path.join(SRC,`glossary-${i}.js`);ok(fs.existsSync(f),`glossary-${i}.js exists`);if(!fs.existsSync(f))continue;
  const g={};g.window=g;vm.createContext(g);vm.runInContext(fs.readFileSync(f,'utf8'),g);
  for(const[k,v]of Object.entries(g.GLOSS)){ok(!(k in GL)||GL[k].d===v.d,`glossary term "${k}" defined twice with different text`);ok(v.d&&v.es,`glossary "${k}" has d and es`);GL[k]=v}}

/* ---------- 1. arithmetic ---------- */
for(const[v,pa,pb]of U9.TITRATION.table){
  ok(near(U9.titrationPH('HCl',0.100,25,0.100,v),pa,0.02),`HCl titration at ${v} mL: ${pa}`);
  ok(near(U9.titrationPH('CH3COOH',0.100,25,0.100,v),pb,0.02),`acetic titration at ${v} mL: ${pb}`)}
const pHw=(Ka,C)=>-Math.log10(U9.weakX(Ka,C));
ok(near(pHw(1.8e-5,1.0),2.37,0.005),'1.0 M acetic acid pH 2.37');
ok(near(pHw(1.8e-5,0.10),2.88,0.005),'0.10 M acetic acid pH 2.88');
ok(near(pHw(1.8e-5,0.010),3.38,0.005),'0.010 M acetic acid pH 3.38');
ok(near(pHw(1.8e-5,0.0010),3.90,0.005),'0.0010 M acetic acid pH 3.90');
ok(near(100*U9.weakX(1.8e-5,0.10)/0.10,1.3,0.05),'0.10 M acetic acid 1.3% ionized');
ok(near(100*U9.weakX(1.8e-5,1.0)/1.0,0.42,0.005),'1.0 M acetic acid 0.42% ionized');
ok(near(pHw(Math.pow(10,-3.2),0.10),2.12,0.005),'0.10 M HF pH 2.12');
ok(near(U9.weakX(Math.pow(10,-3.2),0.10),7.6e-3,0.05e-3),'0.10 M HF [H3O+] 7.6e-3');
ok(near(14+Math.log10(U9.weakX(1.8e-5,0.10)),11.12,0.005),'0.10 M NH3 pH 11.12');
ok(near(-Math.log10(U9.strongWithWater(1e-8)),6.98,0.005),'1.0e-8 M HCl pH 6.98 with water');
ok(near(U9.titrationPH('HCl',U9.TITRATION.unknownHCl,25,0.100,21.40),7.00,0.01),'unknown HCl equivalence at 21.40 mL');
/* worked-example answers in the readings */
ok(near(1e-14/2.5e-3,4.0e-12,1e-15),'9.3 we2 [H3O+] 4.0e-12');
ok(near(-Math.log10(1.2e-3),2.92,0.005),'9.3 we4 pH 2.92');
ok(near(-Math.log10(4.0e-12),11.40,0.005)&&near(-Math.log(4.0e-12),26.24,0.005),'9.3 we5 pH 11.40, ln slip 26.24');
ok(near(-Math.log10(2.0e-6),5.70,0.005)&&near(-Math.log(2.0e-6),13.12,0.005),'9.3 we6 pH 5.70, ln slip 13.12');
ok(near(Math.pow(10,-7.40),4.0e-8,0.05e-8),'9.3 we7 [H3O+] 4.0e-8');
ok(near(Math.pow(10,-2.4),3.98e-3,0.01e-3)&&near(Math.pow(10,2.4),251,0.5),'9.3 we8 [H3O+] 3.98e-3, slip 251');
ok(near(Math.pow(10,1.3),20,0.1),'9.3 we9 about 20 times');
ok(near(Math.pow(10,0.1),1.26,0.005),'ocean 0.1 unit is 1.26 times');
ok(near(Math.pow(10,1.2),16,0.2),'soil 1.2 units is about 16-fold');
ok(near(-Math.log10(0.020),1.70,0.005)&&near(-Math.log(0.020),3.91,0.005),'9.4 we2 pH 1.70, ln slip 3.91');
ok(near(-Math.log10(5.0e-3),2.30,0.005)&&near(-Math.log(5.0e-3),5.30,0.005),'9.4 we8 pH 2.30, ln slip 5.30');
ok(near(-Math.log10(1e-14/0.10),13.00,0.005)&&near(-Math.log10(1e-14/0.050),12.70,0.005),'9.4 we9 pH 13.00, slip 12.70');
ok(near(1e-14/U9.weakX(1.8e-5,0.10),7.5e-12,0.05e-12),'9.4 NH3 [H3O+] 7.5e-12');
ok(near(0.01860*0.100/0.02500,0.0744,0.00005),"9.5 we10 0.0744 M");
ok(near(0.03000*0.100/2/0.02000,0.0750,0.00005),'9.5 we11 0.0750 M');
ok(near(-Math.log10(4.2e-3),2.38,0.005),'9.4 we7 pH 2.38 from rounded [H3O+]');

/* ---------- 2. names and equations ---------- */
for(const k of Object.keys(U9.ANIONS))ok(U9.acidName(k)===U9.ANIONS[k].acid,`acid name for ${k}`);
const SUBD='₀₁₂₃₄₅₆₇₈₉';
function atoms(f){f=f.replace(/\((s|l|g|aq)\)/g,'').replace(/[₀-₉]/g,c=>String(SUBD.indexOf(c))).replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g,'');
  const m=/^(\d*)(.*)$/.exec(f.trim());const coef=m[1]?+m[1]:1;let s=m[2];
  const parse=str=>{const st=[{}];let i=0;while(i<str.length){const c=str[i];
    if(c==='('){st.push({});i++}else if(c===')'){i++;let n='';while(/\d/.test(str[i]||''))n+=str[i++];const top=st.pop(),k=n?+n:1;for(const[e,v]of Object.entries(top))st[st.length-1][e]=(st[st.length-1][e]||0)+v*k}
    else{const mm=/^([A-Z][a-z]?)(\d*)/.exec(str.slice(i));if(!mm){i++;continue}const e=mm[1],n=mm[2]?+mm[2]:1;st[st.length-1][e]=(st[st.length-1][e]||0)+n;i+=mm[0].length}}return st[0]};
  const a=parse(s);for(const e in a)a[e]*=coef;return a}
function side(x){const t={};for(const term of x.split(' + ')){const a=atoms(term);for(const e in a)t[e]=(t[e]||0)+a[e]}return t}
const same=(a,b)=>{const k=new Set([...Object.keys(a),...Object.keys(b)]);for(const e of k)if((a[e]||0)!==(b[e]||0))return false;return true};
for(const a of U9.MIX_ACIDS)for(const b of Object.keys(U9.MIX_BASES)){const r=U9.neutralize(a,b);const[l,rr]=r.eq.split(' → ');
  ok(same(side(l),side(rr)),`balanced: ${r.eq}`);
  if(r.net){const[nl,nr]=r.net.split(' → ');ok(same(side(nl),side(nr)),`net ionic balanced: ${r.net}`)}}

/* ---------- 3. readings ---------- */
const LESSONS=['91','92','93','94','95'];const allItems=new Set();
const VOID=new Set(['br','img','input','meta','link','hr','wbr','source','col','area','base','embed','param','track','stop','path','rect','ellipse','circle','line','polyline','polygon']);
for(const L of LESSONS){const dir=path.join(SRC,'lessons',L);const fr=path.join(dir,'reading.html');ok(fs.existsSync(fr),`reading ${L} exists`);if(!fs.existsSync(fr))continue;
  const h=fs.readFileSync(fr,'utf8');
  for(const f of ['setup.js','lesson.json','sims.js'])ok(fs.existsSync(path.join(dir,f)),`${L}/${f} exists`);
  for(const m of h.matchAll(/data-t="([^"]+)"/g))ok(m[1] in GL,`${L}: glossary has "${m[1]}"`);
  for(const m of h.matchAll(/<input[^>]*class="wein"[^>]*>/g)){const t=m[0];ok(/data-ans="[^"]+"/.test(t),`${L}: answer box has data-ans: ${t.slice(0,80)}`);
    ok(/data-tol="[^"]+"/.test(t)||/data-sci/.test(t),`${L}: answer box has data-tol or data-sci`);
    const sl=/data-slips="([^"]+)"/.exec(t);if(sl)for(const p of sl[1].split('|')){const[v,k]=p.split(':');ok(isFinite(+v)&&k in U9.SLIP,`${L}: slip "${p}" exists`)}}
  for(const m of h.matchAll(/<select class="wesel"[\s\S]*?<\/select>/g))ok((m[0].match(/value="ok"/g)||[]).length===1,`${L}: one right option in ${m[0].slice(0,70)}`);
  const ids=[...h.matchAll(/data-item="([^"]+)"/g)].map(m=>m[1]);for(const id of ids){ok(!allItems.has(id),`item ${id} unique`);allItems.add(id);ok(id.startsWith('u'+L+'-r'),`item ${id} belongs to ${L}`)}
  const sims=fs.readFileSync(path.join(dir,'sims.js'),'utf8');for(const m of h.matchAll(/data-sim="([^"]+)"/g))ok(new RegExp('U2\\.'+m[1]+'=').test(sims),`${L}: model ${m[1]} defined in its sims.js`);
  for(const m of h.matchAll(/<p class="dual">([\s\S]*?)<\/p>/g))ok(/^<span class="std">[\s\S]*<\/span><span class="sim">[\s\S]*<\/span>$/.test(m[1]),`${L}: dual paragraph has std and sim: ${m[1].slice(0,60)}`);
  /* tag balance */
  const st=[];let bad=null;for(const m of h.replace(/<!--[\s\S]*?-->/g,'').matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g)){const[,close,tag,self]=m;const t=tag.toLowerCase();if(self||VOID.has(t))continue;
    if(!close)st.push(t);else{const top=st.pop();if(top!==t){bad=`</${t}> closes <${top}>`;break}}}
  ok(!bad&&!st.length,`${L}: tags balance ${bad||st.join(',')}`);
  const set=fs.readFileSync(path.join(dir,'setup.js'),'utf8');const g={U2:{}};g.window=g;vm.createContext(g);vm.runInContext(set,g);
  ok(g.LESSON&&g.LESSON.ag.length===5&&g.LESSON.ag.every(a=>a.length===3&&(a[1]===0||a[1]===1)),`${L}: setup has five agree/disagree statements`);
  ok(g.LESSON&&g.LESSON.ch.startsWith('9.'+L[1]),`${L}: running head`);
  const lj=JSON.parse(fs.readFileSync(path.join(dir,'lesson.json'),'utf8'));ok(lj.reading&&lj.missions&&lj.reading.js.includes('sci')&&lj.reading.js.includes('chem'),`${L}: lesson.json recipe`)}

/* ---------- 4. glossary entries copied from earlier units ---------- */
const COPIED={acid:'unit6',base:'unit6','acid-base reaction':'unit6',salt:'unit6','double-replacement reaction':'unit6','state symbol':'unit6',
  'polyatomic ion':'unit4','Stock system':'unit4',electrolyte:'unit2'};
const pub=u=>fs.readdirSync(path.join(REPO,u)).filter(f=>f.endsWith('.html')).map(f=>fs.readFileSync(path.join(REPO,u,f),'utf8')).join('\n');
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const[k,u]of Object.entries(COPIED)){if(!GL[k]){ok(false,`copied term ${k} present`);continue}
  const re=new RegExp('"'+esc(k)+'":\\{d:"((?:[^"\\\\]|\\\\.)*)"');const m=re.exec(pub(u));ok(m&&m[1]===GL[k].d,`"${k}" word for word from ${u}`)}
const U8B='origin/claude/cool-dijkstra-7gok8j';let u8='';
try{u8=[1,2,3,4,5,6].map(i=>cp.execSync(`git -C "${REPO}" show ${U8B}:tools/pages-kit/src/unit8/glossary-${i}.js`,{stdio:['ignore','pipe','ignore']}).toString()).join('\n')}catch(e){console.log('note: Unit 8 branch not available; Unit 8 copies not checked')}
if(u8)for(const k of ['ionization','dissociation','strong electrolyte','weak electrolyte','concentration','complete ionic equation','net ionic equation','spectator ion']){
  const re=new RegExp('"'+esc(k)+'":\\{d:"((?:[^"\\\\]|\\\\.)*)"');const m=re.exec(u8);ok(m&&GL[k]&&m[1]===GL[k].d,`"${k}" word for word from Unit 8`)}

/* ---------- 6. item banks and missions ---------- */
const TEKS={'91':'C.12(B)','92':'C.12(A)','93':'C.12(E)','94':'C.12(C)','95':'C.12(D)'};
for(const L of ['91','92','93','94','95']){const dir=path.join(SRC,'lessons',L),h=fs.readFileSync(path.join(dir,'reading.html'),'utf8');
  const fi=path.join(dir,'items.js'),fm=path.join(dir,'missions.js');ok(fs.existsSync(fi)&&fs.existsSync(fm),`${L}: items.js and missions.js exist`);if(!fs.existsSync(fi)||!fs.existsSync(fm))continue;
  const g={console,Math};g.window=g;vm.createContext(g);vm.runInContext(fs.readFileSync(fi,'utf8'),g);
  const OBJ=g.OBJ||{},IT=g.ITEMS||[];
  ok(Object.keys(OBJ).length>=3&&Object.entries(OBJ).every(([k,v])=>k.startsWith('9.'+L[1]+'.')&&v.teks===TEKS[L]&&v.t),`${L}: objectives carry the lesson's TEKS ${TEKS[L]}`);
  /* the section heading in force at each reading slot */
  const slotSec={};let cur=null;for(const m of h.matchAll(/<span class="secno">([^<]+)<\/span>|data-item="([^"]+)"/g)){if(m[1])cur=m[1].replace('§','');else slotSec[m[2]]=cur}
  const rd=IT.filter(i=>i.surf==='reading'),sl=IT.filter(i=>i.surf==='slides');
  ok(IT.length===20&&rd.length===12&&sl.length===8,`${L}: 12 reading and 8 slides items (${rd.length}, ${sl.length})`);
  const seen=new Set();
  for(const it of IT){ok(!seen.has(it.id),`${L}: item ${it.id} unique`);seen.add(it.id);
    ok(new RegExp('^u'+L+'-(r|s)\\d+$').test(it.id),`${L}: item id ${it.id}`);
    ok(OBJ[it.obj]&&it.sec===it.obj,`${L}: ${it.id} objective ${it.obj} defined, section matches`);
    ok([1,2,3].includes(it.dok),`${L}: ${it.id} DOK`);
    ok(it.opts.length>=3&&it.opts.filter(o=>o[1]===1).length===1&&it.opts[0][1]===1,`${L}: ${it.id} one correct option, listed first`);
    ok(new Set(it.opts.map(o=>o[0])).size===it.opts.length&&it.opts.every(o=>o[0]&&o[2]),`${L}: ${it.id} options distinct, each with feedback`);
    if(it.surf==='reading'){ok(it.id in slotSec,`${L}: ${it.id} has a slot in the reading`);
      if(slotSec[it.id]&&slotSec[it.id]!=='Review')ok(slotSec[it.id]===it.sec,`${L}: ${it.id} section ${it.sec} matches its slot's ${slotSec[it.id]}`)}}
  for(const id of Object.keys(slotSec))ok(seen.has(id),`${L}: slot ${id} has an item`);
  /* missions */
  const M0=fs.readFileSync(fm,'utf8');const m={console,Math};m.window=m;m.U2={U9:Object.assign({},U9,{missions(){},mountSims(){}})};vm.createContext(m);vm.runInContext(M0,m);
  const M=m.MISSIONS;ok(M&&M.order&&M.order.length===3,`${L}: three mission tabs`);if(!M)continue;
  const sims=fs.readFileSync(path.join(dir,'sims.js'),'utf8'),cids=new Set();
  for(const t of M.order){const T=M[t];ok(T&&T.title&&T.intro&&T.pickQ&&T.next&&T.cases.length>=4,`${L}/${t}: tab fields and at least four cases`);
    for(const c of T.cases){const C=`${L}/${c.id}`;ok(!cids.has(c.id),`${C} unique`);cids.add(c.id);
      ok(OBJ[c.obj],`${C} objective ${c.obj} defined`);ok(c.title&&c.ctx&&c.ev,`${C} title, context, evidence`);
      const n=c.num;if(n){ok(isFinite(n.ans)&&n.tol>=0&&n.why&&n.hint,`${C} num complete`);
        for(const w of n.wrong||[])ok(Math.abs(w-n.ans)>n.tol,`${C} wrong value ${w} outside the tolerance`);
        const sp=/<span class="sslip" hidden data-ans="([^"]*)" data-tol="([^"]*)" data-slips="([^"]*)"><\/span>/.exec(n.p);
        if(sp){ok(+sp[1]===n.ans&&+sp[2]===n.tol,`${C} slip span matches ans and tol`);
          for(const[v,k]of U9.slips(sp[3])){ok(k in U9.SLIP,`${C} slip kind ${k} exists`);ok(Math.abs(v-n.ans)>n.tol,`${C} slip value ${v} outside the tolerance`);
            ok(U9.slipOf(v,U9.slips(sp[3]),n.tol,n.ans)===k,`${C} slip value ${v} finds its own kind ${k}`)}
          for(const w of n.wrong||[])ok(U9.slipOf(w,U9.slips(sp[3]),n.tol,n.ans)!==undefined,`${C} wrong ${w} checked`)}}
      const p=c.pick;ok(p&&p.opts.some(o=>o[0]===p.ans)&&new Set(p.opts.map(o=>o[0])).size===p.opts.length&&p.why&&p.no,`${C} pick answer among its buttons`);
      ok(c.q&&c.opts.length===4&&c.opts.filter(o=>o[1]===1).length===1&&c.opts[0][1]===1&&c.opts.every(o=>o[2]),`${C} decide: four options, one correct, listed first, all with feedback`);
      for(const s of c.ev.matchAll(/data-sim="([^"]+)"/g)){ok(new RegExp('U2\\.'+s[1]+'=').test(sims),`${C} model ${s[1]} defined`);ok(/U2\.U9\.mountSims\(\)/.test(M0),`${C} missions mount the model`)}}}}
/* 9.5 missions arithmetic */
const AM={H:1.008,C:12.01,N:14.01,O:16.00,Na:22.99};
ok(near(AM.Na+AM.H+AM.C+3*AM.O,84.01,0.005)&&near(2*AM.C+4*AM.H+2*AM.O,60.05,0.005)&&near(2*AM.H+AM.O,18.02,0.005),'molar masses NaHCO3 84.01, CH3COOH 60.05, H2O 18.02');
ok(near(4.20/84.01,0.0500,0.00005)&&near(0.30*2*18.02,10.81,0.005),'9.5 p-2 0.0500 mol; p-4 10.8 g');
ok(near(U9.TITRATION.unknownHCl*25.00/0.100,21.40,0.005)&&near(0.02150*0.100/0.02500,0.0860,0.00005),'9.5 t-1 21.40 mL; 21.50 mL gives 0.0860 M');
ok(near(0.01500*0.0500*2/0.02500,0.0600,1e-6)&&near(0.01660*0.500/0.01000,0.830,1e-6)&&near(0.830*60.05/10,4.98,0.005)&&near(0.0083/0.100*1000,83.0,0.05),'9.5 t-2 0.0600 M; t-3 0.830 M, 4.98 g per 100 mL, 83.0 mL at 0.100 M');
ok(near(0.01900*0.100/0.02500,0.0760,1e-6)&&near(0.01840*0.100/0.02500,0.0736,1e-6)&&near(0.02500*0.100/0.01900,0.1316,5e-5)&&near(0.0500*7.2e-3,3.6e-4,1e-9)&&near(0.15*2,0.30,1e-9),'9.5 t-4 0.0760 M, 0.0736 M at the equivalence point; n-2 ionized-only slip 3.6e-4 mol; p-3 0.30 mol NH3');
/* 9.4 missions at 0.050 M */
ok(near(pHw(1.8e-5,0.050),3.03,0.005)&&near(14+Math.log10(U9.weakX(1.8e-5,0.050)),10.97,0.005)&&near(0.050/9.4e-4,53.2,0.05)&&near(14+Math.log10(0.050),12.70,0.005),'9.4 m-1, m-3: 0.050 M acetic acid pH 3.03, NH3 pH 10.97, ratio 53.2, NaOH pH 12.70');

/* ---------- 7. four defects fixed on 2026-12-16 ---------- */
{const text=t=>String(t).replace(/<span class="sslip"[^>]*><\/span>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/−/g,'-');
  const has=(t,n)=>new RegExp('(^|[^\\d.])'+esc(String(n))+'(?!\\d)').test(t);
  /* 1. A hint is on the page before the student answers, so it must not hold the answer: neither the value as written
     in data-ans nor, for 4.0e-12, its coefficient together with its power of ten. One-digit whole-number answers are
     left out: a hint such as "Magnesium is in group 2" may share its digit with the answer. */
  for(const L of LESSONS){const h=fs.readFileSync(path.join(SRC,'lessons',L,'reading.html'),'utf8');
    for(const w of h.matchAll(/<div class="we" id="(we\d+)"[\s\S]*?(?=<div class="we"|<\/article>)/g)){
      const hint=/<span class="wehint">([\s\S]*?)<\/span>/.exec(w[0]);if(!hint)continue;const t=text(hint[1]);
      for(const i of w[0].matchAll(/<input[^>]*class="wein"[^>]*>/g)){const a=(/data-ans="([^"]+)"/.exec(i[0])||[])[1];if(!a||/^-?\d$/.test(a))continue;
        const m=/^(-?[\d.]+)e(-?\d+)$/i.exec(a);
        ok(!(m?has(t,m[1])&&has(t,Math.abs(+m[2])):has(t,a)),`${L} ${w[1]}: the hint does not hold the answer ${a}: "${t}"`)}}}
  /* 2. common.js rewords the kit box's two particle-count messages in the table the box reads, and leaves the other two */
  const S9=U9.SCI_SLIP||{};ok(['mul','div'].every(k=>S9[k]&&!/Avogadro|particle|sample/i.test(S9[k])),'the reworded mul and div messages name no particle count');
  {const c2={console,Math};c2.window=c2;c2.U2={sci:{SLIP:{div:'d',mul:'m',x10:'x',exp:'e'}}};vm.createContext(c2);vm.runInContext(fs.readFileSync(path.join(SRC,'common.js'),'utf8'),c2);
    const T=c2.U2.sci.SLIP;ok(S9.mul&&T.mul===S9.mul&&T.div===S9.div&&T.x10==='x'&&T.exp==='e','common.js puts the two messages into U2.sci.SLIP and keeps x10 and exp')}
  /* 4. U2.U9.hold uses the kit's markup-keeping hold when the page has one, the plain hold otherwise; no model calls the
     plain hold itself */
  if(!U9.hold)ok(false,'U2.U9.hold exists');else{const calls=[],r={hold(t){calls.push(['plain',t])}};U9.hold(r,['H₂O']);ok(calls.length===1&&calls[0][0]==='plain','U9.hold falls back to r.hold without the markup module');
    const c3={console,Math};c3.window=c3;c3.U2={holdHtml(r,t){calls.push(['html',t])}};vm.createContext(c3);vm.runInContext(fs.readFileSync(path.join(SRC,'common.js'),'utf8'),c3);
    c3.U2.U9.hold(r,['a<b & H₂O']);ok(calls.length===2&&calls[1][0]==='html'&&calls[1][1][0]==='a&lt;b &amp; H₂O','U9.hold uses U2.holdHtml, with the text escaped, when the markup module is loaded')}
  for(const L of LESSONS){const sims=fs.readFileSync(path.join(SRC,'lessons',L,'sims.js'),'utf8');
    ok(!/(?<!U9)\.hold(\(|&&)/.test(sims),`${L}: no readout is held with the kit's plain r.hold`)}
  /* 3. the first titration case: nothing a student can read before answering, and no other task's feedback, states the
     unknown's concentration or its end point volume (the model hides its pH: tests/defects.js) */
  {const m={console,Math};m.window=m;m.U2={U9:Object.assign({},U9,{missions(){},mountSims(){}})};vm.createContext(m);vm.runInContext(fs.readFileSync(path.join(SRC,'lessons','95','missions.js'),'utf8'),m);
    const c=m.MISSIONS.tit.cases.find(x=>x.id==='t-1');ok(c&&/data-sim="titrate" data-start="unk"/.test(c.ev),'9.5 t-1 mounts the titration model on the unknown');
    if(c){const seen=text([c.title,c.ctx,c.ev,c.num.p,c.pick.q,...c.pick.opts.map(o=>o[1]),c.pick.why,c.pick.no,c.q,...c.opts.map(o=>o[0]),...c.opts.map(o=>o[2])].join(' | '));
      for(const n of ['0.0856','0.0860','0.086','21.40','21.4','21.50','21.5','42.8'])ok(!has(seen,n),`9.5 t-1 does not state ${n} outside its own answer's feedback`)}
    /* no other case of the tab states the unknown of t-1 (cases open in any order), and t-3 and 9.3 h-2 do not show their
       number answer's digits in what is on screen before the answer */
    const pre=c=>text([c.title,c.ctx,c.ev,c.num.p,c.pick.q||'',...c.pick.opts.map(o=>o[1]),c.q,...c.opts.map(o=>o[0])].join(' | '));
    const all=c=>text(JSON.stringify(c));
    for(const k of m.MISSIONS.tit.cases.filter(x=>x.id!=='t-1'))for(const n of ['0.0856','0.0860','21.40','21.50'])ok(!has(all(k),n),`9.5 ${k.id} does not state ${n}, the unknown of t-1`);
    const t3=m.MISSIONS.tit.cases.find(x=>x.id==='t-3');for(const n of ['0.83','83'])ok(t3&&!has(pre(t3),n),`9.5 t-3 does not show ${n} before its answer`);
    const m3={console,Math};m3.window=m3;m3.U2={U9:Object.assign({},U9,{missions(){},mountSims(){}})};vm.createContext(m3);vm.runInContext(fs.readFileSync(path.join(SRC,'lessons','93','missions.js'),'utf8'),m3);
    const h2=Object.values(m3.MISSIONS).flatMap(t=>t.cases||[]).find(x=>x&&x.id==='h-2');for(const n of ['2.10','2.1'])ok(h2&&!has(pre(h2),n),`9.3 h-2 does not show ${n} before its answer`)}
  ok(/const hidden=\(\)=>!!SAMP\[ks\]\.unk&&!seen/.test(fs.readFileSync(path.join(SRC,'lessons','95','sims.js'),'utf8')),'the titration model keeps the unknown\'s pH hidden until its end point')}

/* ---------- 5. no em dash anywhere in the staged folder ---------- */
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of walk(ROOT).filter(f=>/\.(js|html|md|json|css)$/.test(f)&&!f.includes(path.join('preview','kit')))){const t=fs.readFileSync(f,'utf8');ok(!t.includes(String.fromCharCode(0x2014)),`no em dash in ${path.relative(ROOT,f)}`)}

console.log(`${checks-fails} of ${checks} checks passed`);process.exit(fails?1:0);
