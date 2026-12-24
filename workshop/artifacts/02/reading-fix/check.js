// brief 02 item 8: the Chromium check of the new feedback on the reading, the missions page and the lesson page (light, 1600 x 900)
const {chromium}=require('playwright'),fs=require('fs');
const OPT='They filled the gaps Mendeleev had left for eka-aluminum and eka-silicon.';
const RIGHT='They were added as a new column between the halogens and the alkali metals.';
const NEWFB='Those gaps were filled by predicted elements, such as gallium and germanium. The noble gases fit no existing group and needed a new column.';
const OLDFB='which are metals';
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});const log=[];const say=(...a)=>{const t=a.join(' ');log.push(t);console.log(t)};
async function open(b,u){const ctx=await b.newContext({viewport:{width:1600,height:900},colorScheme:'light'});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push('pageerror: '+e));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  await p.goto('file:///home/user/texaschemistry/unit3/'+u);await p.waitForTimeout(1200);return {ctx,p,errs}}
const ls=p=>p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/chk|r6/.test(k))o[k]=localStorage.getItem(k)}return o});
(async()=>{const b=await chromium.launch();
 /* 1. the reading */
 {const {ctx,p,errs}=await open(b,'reading-3-1.html');say('== reading-3-1.html');
  await p.click('#mode button[data-m="scroll"]');await p.waitForTimeout(600);
  const box=p.locator('[data-item="u31-r6"]');await box.scrollIntoViewIfNeeded();
  await box.locator('button.btn',{hasText:OPT}).click();await p.waitForTimeout(400);
  let r=await box.evaluate(e=>({fb:e.querySelector('.fb').textContent,cls:e.querySelector('.fb').className,wrong:[...e.querySelectorAll('.btn.wrong')].map(x=>x.textContent)}));
  say('  wrong option: feedback class "'+r.cls+'", marked wrong:',JSON.stringify(r.wrong),'| text:',r.fb);say('  new sentence shown:',r.fb.includes(NEWFB),'| old wording absent:',!r.fb.includes(OLDFB));say('  stored:',JSON.stringify(await ls(p)));
  await box.screenshot({path:OUT+'/reading-3-1-feedback.jpg',type:'jpeg',quality:85});
  await p.screenshot({path:OUT+'/reading-3-1-page.jpg',type:'jpeg',quality:70});
  await box.locator('button.btn',{hasText:RIGHT}).click();await p.waitForTimeout(400);
  r=await box.evaluate(e=>({fb:e.querySelector('.fb').textContent,cls:e.querySelector('.fb').className}));say('  right option: feedback class "'+r.cls+'" |',r.fb);say('  stored:',JSON.stringify(await ls(p)));
  say('  console errors:',errs.length,errs.join(' | '));await ctx.close()}
 /* 2. the missions page */
 {const {ctx,p,errs}=await open(b,'missions-3-1.html');say('== missions-3-1.html');
  const shown=await p.evaluate(OPT=>[...document.querySelectorAll('button')].filter(e=>e.textContent.includes(OPT)).length,OPT);
  const it=await p.evaluate(()=>{const i=U2.item('u31-r6');return i&&i.opts.map(o=>o[2])});
  say('  item u31-r6 in the page\'s bank (window.ITEMS):',!!it,'| buttons with the option on the page:',shown,'(the missions page renders its cases, not the reading items)');
  say('  bank feedback of the option:',it&&it[1]);say('  new sentence in the bank:',!!it&&it[1]===NEWFB);
  /* render it with the page's own U2.renderCheck into a scratch box (remember:false: nothing stored), to see it on this page's styles */
  await p.evaluate(()=>{const d=document.createElement('div');d.id='probe-r6';d.style.cssText='max-width:900px;margin:24px auto';document.querySelector('main,body').prepend(d);U2.renderCheck(d,U2.item('u31-r6'),{remember:false})});
  const box=p.locator('#probe-r6');await box.scrollIntoViewIfNeeded();
  await box.locator('button.btn',{hasText:OPT}).click();await p.waitForTimeout(300);
  let r=await box.evaluate(e=>({fb:e.querySelector('.fb').textContent,cls:e.querySelector('.fb').className}));say('  rendered with U2.renderCheck, wrong option: "'+r.cls+'" |',r.fb);
  await box.screenshot({path:OUT+'/missions-3-1-feedback.jpg',type:'jpeg',quality:85});
  await box.locator('button.btn',{hasText:RIGHT}).click();await p.waitForTimeout(300);
  r=await box.evaluate(e=>({cls:e.querySelector('.fb').className}));say('  right option: "'+r.cls+'"');
  say('  console errors:',errs.length,errs.join(' | '));await ctx.close()}
 /* 3. the lesson page: #mission, then #read */
 {const {ctx,p,errs}=await open(b,'lesson-3-1.html#mission');say('== lesson-3-1.html#mission');
  const vis=await p.evaluate(OPT=>[...document.querySelectorAll('button')].filter(e=>e.textContent.includes(OPT)&&e.getClientRects().length).length,OPT);
  const bank=await p.evaluate(()=>{const i=(window.ITEMS||[]).find(x=>x.id==='u31-r6');const l=window.LIVE&&LIVE.items['u31-r6'];return {items:i&&i.opts[1][2],live:l&&JSON.stringify(l).slice(0,0)+(l.opts?JSON.stringify(l.opts):'')}});
  say('  visible buttons with the option in the mission view:',vis,'(the item is a reading check, section r5 of the read view)');
  say('  window.ITEMS copy (line 1580):',bank.items===NEWFB?'new sentence':'OTHER: '+bank.items);
  say('  window.LIVE copy (line 3357) has the new sentence:',bank.live.includes(NEWFB),'| old wording absent:',!bank.live.includes(OLDFB));
  await p.screenshot({path:OUT+'/lesson-3-1-mission.jpg',type:'jpeg',quality:70});
  say('  console errors:',errs.length,errs.join(' | '));
  say('== lesson-3-1.html#read');await p.evaluate(()=>{location.hash='#read'});await p.waitForTimeout(800);
  await p.click('.read-rail a[data-sec="r5"]');await p.waitForTimeout(800);
  const art=p.locator('#r5 article.task',{hasText:OPT});await art.scrollIntoViewIfNeeded();
  await art.locator('button.opt',{hasText:OPT}).click();await p.waitForTimeout(500);
  let r=await art.evaluate(e=>({txt:e.innerText.replace(/\s+/g,' '),cls:[...e.querySelectorAll('button.opt')].map(b=>b.className.trim())}));
  say('  wrong option: option classes',JSON.stringify(r.cls),'| card text:',r.txt);say('  new sentence shown:',r.txt.includes(NEWFB),'| old wording absent:',!r.txt.includes(OLDFB));say('  stored:',JSON.stringify(await ls(p)));
  await art.screenshot({path:OUT+'/lesson-3-1-read-feedback.jpg',type:'jpeg',quality:85});
  await art.locator('button.opt',{hasText:RIGHT}).click();await p.waitForTimeout(500);
  r=await art.evaluate(e=>({txt:e.innerText.replace(/\s+/g,' '),cls:[...e.querySelectorAll('button.opt')].map(b=>b.className.trim())}));
  say('  right option: option classes',JSON.stringify(r.cls),'| card text:',r.txt);say('  stored:',JSON.stringify(await ls(p)));
  say('  console errors (both views):',errs.length,errs.join(' | '));await ctx.close()}
 fs.writeFileSync(OUT+'/check-log.txt',log.join('\n')+'\n');await b.close()})();
