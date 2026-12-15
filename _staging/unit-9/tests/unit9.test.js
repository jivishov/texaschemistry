/* Unit 9 staging checks. Run from the repository root: node _staging/unit-9/tests/unit9.test.js
   1. common.js arithmetic against its sources (OpenStax Table 14.2, the research note's calculated values).
   2. Every acid name built by the rule equals the stored name; every neutralization equation balances.
   3. Readings: every glossary term exists, every answer box is complete, every slip kind exists, every select has one
      right answer, item ids are unique, data-sim models exist, tags balance.
   4. Glossary entries copied from earlier units are word for word (units on main; Unit 8 from its branch, when present).
   5. No em dash in any staged file. */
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

/* ---------- 5. no em dash anywhere in the staged folder ---------- */
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of walk(ROOT).filter(f=>/\.(js|html|md|json|css)$/.test(f)&&!f.includes(path.join('preview','kit')))){const t=fs.readFileSync(f,'utf8');ok(!t.includes(String.fromCharCode(0x2014)),`no em dash in ${path.relative(ROOT,f)}`)}

console.log(`${checks-fails} of ${checks} checks passed`);process.exit(fails?1:0);
