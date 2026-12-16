// Step 02 item 3: contrast ratios measured on the final 6.4 deck in both themes (scratch tool, not part of the kit).
// usage: node contrast.js <deck.html> <out.txt> [<out.json>]
// Adapted from the 6.3 step 02 tool (git 7bb9395^:workshop/artifacts/02/tools/contrast.js) for the 6.4 drawings.
// A. The rows of workshop/artifacts/01/bench/contrast-and-scene-measurements.txt, derived from the deck's own tokens exactly as
//    parts/lessons/6-4/scratch-check.js derives them (panel = mix(card, slide, .5); chips and stations mix(col, card, .86); the
//    status badge mix(muted, card, .9); the gallon bar mix(warm, card, .55 light / .6 dark); CPK spheres with fog 0, .06, .12 toward
//    --slide; the renderer's symbol ink (lum > .3: #10201c, else white), its edge mix(col, black, .5) and lit side mix(col, white, .62)).
// B. The 6.4 canvas marks the brief names, each from the colour sims-64 draws it with (sims.html line refs in the labels).
// C. The DOM, from computed styles (text colour composited over its effective background, opacity multiplied up the ancestors):
//    every visible safety badge on every frame; the graded options of slide 6's check (a wrong pick, then the right pick in a fresh
//    page); the Predict-now picked option of slide 4; slide 5's legend; slide 8's methane-and-octane card; and a sweep of every
//    visible text block of every frame (its lowest ratio, per theme; the legend's atom icon apart, a sphere symbol at 3:1).
const {chromium}=require('playwright'),fs=require('fs');
const [deck,outTxt,outJson]=process.argv.slice(2);
const hexRGB=h=>{if(Array.isArray(h))return h;const m=String(h).match(/rgba?\(([^)]+)\)/);if(m)return m[1].split(',').slice(0,3).map(x=>+x);h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const lin=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)};
const lumRGB=([r,g,b])=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
const cr=(a,b)=>{const x=lumRGB(hexRGB(a)),y=lumRGB(hexRGB(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const f2=v=>v.toFixed(2);
const DOMF=()=>{const parse=s=>{const m=String(s).match(/rgba?\(([^)]+)\)/);if(!m)return [0,0,0,0];const p=m[1].split(/[,\s/]+/).filter(Boolean).map(parseFloat);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
  const bgOf=e=>{const L=[];for(let x=e;x;x=x.parentElement){const c=parse(getComputedStyle(x).backgroundColor);if(c[3]>0)L.push(c);if(c[3]>=1)break}
    let r=parse(getComputedStyle(document.body).backgroundColor).slice(0,3);for(let i=L.length-1;i>=0;i--){const c=L[i];r=r.map((v,j)=>v*(1-c[3])+c[j]*c[3])}return r.map(Math.round)};
  const fgOf=e=>{const c=parse(getComputedStyle(e).color),b=bgOf(e);let op=1;for(let x=e;x;x=x.parentElement)op*=parseFloat(getComputedStyle(x).opacity);const a=c[3]*op;return {fg:c.slice(0,3).map((v,j)=>Math.round(v*a+b[j]*(1-a))),bg:b,op}};
  const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
  return {parse,bgOf,fgOf,vis}};
(async()=>{
  const browser=await chromium.launch();const R={};const lines=[];const say=s=>lines.push(s);
  say('# Contrast, deck '+deck.split('/').pop()+' (md5 in the report), measured in both themes at 1600 x 900');
  say('# WCAG 2 ratio. Gates: text 4.5:1; sphere symbols (36 to 44 px bold, large text) 3:1; shapes and strokes 3:1 against their background, or an outline that does.');
  say('# Notes: a dark-theme carbon sphere reads under 3:1 by fill or outline (6.1\'s and 6.2\'s named limitation; its lit side and symbol are listed); rows marked "a tint" are backgrounds carried by the outline or edge named beside them; text dimmed to opacity 0.4 by the shared answer-frame and picked-option styles is listed as information, not gated.');
  for(const th of ['light','dark']){
    const ctx=await browser.newContext({viewport:{width:1600,height:900},reducedMotion:'reduce'});const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
    const open=async(hash)=>{await page.goto('file://'+deck+'?theme='+th+(hash||''));await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(300);await page.addScriptTag({content:'window.__C='+DOMF.toString()+';'})};
    await open();
    const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const tint=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,O:CPK.O};
      const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff',edge:hex(Deck.mix(c,'#000000',.5)),lit:hex(Deck.mix(c,'#ffffff',.62))}}));
      const warm=hex(v('warm'));
      return {theme:document.documentElement.dataset.theme,panel,card,slide,ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),warm,accent:hex(v('accent')),bad:hex(v('bad')),ok:hex(v('ok')),line:hex(v('line')),
        bar:hex(Deck.mix(warm,card,th==='dark'?.6:.55)),barEdge:hex(Deck.mix(warm,'#000000',.15)),balTint:hex(Deck.mix(hex(v('muted')),card,.8)),
        chips:{e:tint('e',.86),accent:tint('accent',.86),warm:tint('warm',.86),muted:tint('muted',.86),tag:tint('muted',.9)},stations:{warm:tint('warm',.86),accent:tint('accent',.86)},
        tokens:{apple:hex(v('apple')),grape:hex(v('grape')),cup:hex(v('cup'))},spheres:sph}},th);
    /* A. the bench rows, same names */
    const A={'labels --ink on the panel':cr(c.ink,c.panel),'captions and bridges --muted on the panel':cr(c.muted,c.panel),'coefficients and counts --e on the panel':cr(c.e,c.panel),
      'gram parts and totals --warm on the panel':cr(c.warm,c.panel),'mole parts --accent on the panel':cr(c.accent,c.panel),'the mistake\'s word --bad on the panel':cr(c.bad,c.panel),
      '"=" --ok on the panel':cr(c.ok,c.panel),'a gram station\'s text --warm on its fill':cr(c.stations.warm.ink,c.stations.warm.fill),'a mole station\'s text --accent on its fill':cr(c.stations.accent.ink,c.stations.accent.fill),
      'count chip --e on its fill':cr(c.chips.e.ink,c.chips.e.fill),'mole chip --accent on its fill':cr(c.chips.accent.ink,c.chips.accent.fill),'gram chip --warm on its fill':cr(c.chips.warm.ink,c.chips.warm.fill),
      'molar-mass chip --muted on its fill':cr(c.chips.muted.ink,c.chips.muted.fill),'status badge --muted on its fill':cr(c.chips.tag.ink,c.chips.tag.fill),'bar label --ink on the --warm bar':cr(c.ink,c.bar)};
    const AM={'struck unit --bad line on the panel':cr(c.bad,c.panel),'wrong factor --bad outline on the panel':cr(c.bad,c.panel),'--ok dashed line on the panel':cr(c.ok,c.panel),
      'EPA bar --ink dashed outline on the panel':cr(c.ink,c.panel),'hook tokens\' --ink outline on the panel':cr(c.ink,c.panel),'apple --ink outline on its tint':cr(c.ink,c.tokens.apple),
      'grape --ink outline on its tint':cr(c.ink,c.tokens.grape),'cup --ink outline on its tint':cr(c.ink,c.tokens.cup)};
    const S={},E={},V={},LIT={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=cr(q.ink,q.col);E[k]=cr(q.edge,c.panel);V[k]=Math.max(cr(q.col,c.panel),E[k]);LIT[k]=cr(q.lit,c.panel)});
    const TOK=Object.fromEntries(Object.entries(c.tokens).map(([k,col])=>['--'+k+' on the panel (a tint; its --ink outline carries it)',cr(col,c.panel)]));
    /* B. the 6.4 canvas items the brief names */
    const B={
      'stoichMap: a gram station\'s name and value --warm on its fill mix(warm, card, .86)':cr(c.stations.warm.ink,c.stations.warm.fill),
      'stoichMap: a mole station\'s name and value --accent on its fill mix(accent, card, .86)':cr(c.stations.accent.ink,c.stations.accent.fill),
      'stoichMap: the factor on each arrow --muted (40 or 36 px, on the panel; no chip fill)':cr(c.muted,c.panel),
      'stoichMap: the setup line, a gram part --warm on the panel':cr(c.warm,c.panel),
      'stoichMap: the setup line, a mole part --accent on the panel':cr(c.accent,c.panel),
      'stoichMap: the setup line, a coefficient bold --e on the panel':cr(c.e,c.panel),
      'stoichMap: the setup line, a fraction bar, "×" and "=" --ink on the panel':cr(c.ink,c.panel),
      'methane count chip "3 | 3" --e on its fill mix(e, card, .86)':cr(c.chips.e.ink,c.chips.e.fill),
      'methane tally counts --e chip on its fill':cr(c.chips.e.ink,c.chips.e.fill),
      'molView: molar-mass chip --muted on its fill mix(muted, card, .86)':cr(c.chips.muted.ink,c.chips.muted.fill),
      'molView and equations: formulas and labels --ink on the panel':cr(c.ink,c.panel),
      'stoichMap read stages: mole chips --accent on their fill':cr(c.chips.accent.ink,c.chips.accent.fill),
      'stoichMap cmp: gram chips --warm on their fill':cr(c.chips.warm.ink,c.chips.warm.fill),
      'gallon: row totals --warm bold 40/36 px on the panel':cr(c.warm,c.panel),
      'gallon: EPA\'s label --ink 36 px inside its outline (no fill: on the panel)':cr(c.ink,c.panel),
      'gallon: axis labels "0" to "12 kg" --ink 36 px on the panel':cr(c.ink,c.panel),
      'gallon: row names "Reactants", "Products" --ink on the panel':cr(c.ink,c.panel),
      'gallon: bar label --ink 36 px on the --warm bar':cr(c.ink,c.bar),
      'gallon: x3 bracket labels "×1" to "×3" --muted on the panel':cr(c.muted,c.panel),
      'gallon: "about 3 times" and "about 8% lower" --ink on the panel':cr(c.ink,c.panel),
      'gallon: "=" mark --ok 44 px on the panel':cr(c.ok,c.panel),
      'gallon: caption --muted on the panel':cr(c.muted,c.panel),
      'gallon: the canvas safety badge --muted on its fill mix(muted, card, .9)':cr(c.chips.tag.ink,c.chips.tag.fill),
      'snacks: recipe line and chips (--ink, --e counts on the panel)':Math.min(cr(c.ink,c.panel),cr(c.e,c.panel)),
      'snacks: count chips --e on their fill':cr(c.chips.e.ink,c.chips.e.fill)};
    const BM={
      'stoichMap: a station\'s 4 px outline (its quantity colour) on the panel, --warm':cr(c.warm,c.panel),
      'stoichMap: a station\'s 4 px outline (its quantity colour) on the panel, --accent':cr(c.accent,c.panel),
      'stoichMap: arrows (arcs and heads) --muted on the panel':cr(c.muted,c.panel),
      'stoichMap: the 3 px --bad strike on a cancelled unit, on the panel':cr(c.bad,c.panel),
      'stoichMap: the 4 px ring on the unit left, --warm on the panel':cr(c.warm,c.panel),
      'stoichMap: the 4 px ring on the unit left, --accent on the panel':cr(c.accent,c.panel),
      'stoichMap: a wrong factor\'s 3 px --bad outline on the panel':cr(c.bad,c.panel),
      'stoichMap: a wrong result\'s 3 px --bad strike on the panel':cr(c.bad,c.panel),
      'stoichMap ratio: the --e leaders from the coefficients (3 px) on the panel':cr(c.e,c.panel),
      'gallon: EPA\'s 3 px dashed --ink outline on the panel':cr(c.ink,c.panel),
      'gallon: axis line and ticks --ink 3 px on the panel':cr(c.ink,c.panel),
      'gallon: x3 bracket --ink 3 px on the panel':cr(c.ink,c.panel),
      'gallon: dashed --ok equal line 4 px on the panel':cr(c.ok,c.panel),
      'gallon: a bar\'s 3 px edge mix(warm, black, .15) on the panel':cr(c.barEdge,c.panel),
      'gallon: a bar\'s fill on the panel (a tint; its edge carries it)':cr(c.bar,c.panel),
      'snacks: the apple, grape and cup --ink outlines on the panel':cr(c.ink,c.panel),
      'snacks: apple --ink outline on its tint':cr(c.ink,c.tokens.apple),'snacks: grape --ink outline on its tint':cr(c.ink,c.tokens.grape),'snacks: cup --ink outline on its tint':cr(c.ink,c.tokens.cup),
      'snacks: the balance --muted lines on the panel':cr(c.muted,c.panel),'snacks: the balance pans\' tint mix(muted, card, .8) on the panel (a tint; --muted lines carry it)':cr(c.balTint,c.panel),
      'scene ring and leaders --ink on the panel':cr(c.ink,c.panel)};
    /* C. the DOM */
    const badges=await page.evaluate(()=>{const {fgOf,vis}=__C();const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);
      [...S.el.querySelectorAll('.sbadge')].filter(vis).forEach(b=>{const m=fgOf(b);const bc=getComputedStyle(b).borderTopColor;out.push({at:S.id+' f'+f,t:b.textContent.replace(/\s+/g,' ').trim(),fg:m.fg,bg:m.bg,op:m.op,border:bc})})}));return out});
    const BD={};badges.forEach(b=>{const r=cr(b.fg,b.bg);const k=b.t,n=BD[k]?BD[k].n:0;if(!BD[k]||r<BD[k].r)BD[k]={r,at:b.at,fg:b.fg,bg:b.bg,border:b.border,rb:cr(b.border,b.bg)};BD[k].n=n+1});
    /* a sweep of every visible text block (its own visible text) on every frame */
    const sweep=await page.evaluate(()=>{const {fgOf,vis}=__C();const low={},dim={},sym={};let n=0;Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);
      [...S.el.querySelectorAll('*')].forEach(e=>{if(e.closest('.notes,script,style,svg,canvas,.zoomed'))return;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
        if(!own||!vis(e))return;const m=fgOf(e);if(m.op<.05)return;const px=parseFloat(getComputedStyle(e).fontSize);n++;const key=(e.id?'#'+e.id:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):''))+' "'+own.slice(0,40)+'"';
        const lum=c=>{const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]};const a=lum(m.fg),b=lum(m.bg),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
        const L=m.op<.99?dim:e.matches('.legend i.i-atom')?sym:low;if(!L[key]||r<L[key].r)L[key]={r,at:S.id+' f'+f,fg:m.fg,bg:m.bg,op:m.op,px,w:getComputedStyle(e).fontWeight}})}));return {n,low,dim,sym}});
    const SW=Object.entries(sweep.low).sort((a,b)=>a[1].r-b[1].r),SD=Object.entries(sweep.dim).sort((a,b)=>a[1].r-b[1].r),SY=Object.entries(sweep.sym);
    /* the graded options of slide 6's check: a wrong pick, then (in a fresh load) the right pick */
    const pick=async(which,sn)=>{await open('#'+sn+'.0');
      await page.evaluate(sn=>{const S=Deck.slides[sn-1];const {vis}=__C();const ck=document.getElementById(S.id+'-check');for(let f=0;f<S.frames.length;f++){Deck.go(sn-1,f);if(vis(ck)&&!vis(document.getElementById(S.id+'-ans')))return f}return -1},sn);
      const sel=await page.evaluate(([w,sn])=>{const ck=document.getElementById(Deck.slides[sn-1].id+'-check'),o=[...ck.querySelectorAll('.opt')];const t=w==='right'?o.find(x=>x.dataset.ok==='1'):o.find(x=>x.dataset.ok==='0');return '#'+t.id},[which,sn]);
      await page.click(sel);await page.waitForTimeout(900);
      return page.evaluate(sel=>{const {fgOf,vis}=__C();const o=document.querySelector(sel),b=o.querySelector('b'),txt=[...o.querySelectorAll('span,i')].find(vis)||o,fb=[...document.querySelectorAll('.slide.current .fb')].filter(vis);
        return {sel,cls:o.className,opt:fgOf(txt),letter:fgOf(b),fb:fb.map(e=>Object.assign({t:e.textContent.trim().slice(0,60),px:parseFloat(getComputedStyle(e).fontSize)},fgOf(e)))}},sel)};
    const wrong=await pick('wrong',6),right=await pick('right',6);
    /* Predict now, slide 4: pick option A of Q1 */
    await open('#4.0');await page.evaluate(()=>Deck.go(3,0));
    const pnSel='#s04-q1 .opt:first-child';
    await page.click(pnSel);await page.waitForTimeout(600);
    const pn=await page.evaluate(sel=>{const {fgOf,vis}=__C();const o=document.querySelector(sel),b=o.querySelector('b'),txt=[...o.querySelectorAll('span,i')].find(vis)||o;const other=[...o.parentElement.querySelectorAll('.opt')].find(x=>x!==o);
      return {sel,cls:o.className,opt:fgOf(txt),letter:fgOf(b),other:fgOf([...other.querySelectorAll('span,i')].find(vis)||other)}},pnSel);
    /* slide 5's legend and slide 8's methane-and-octane card */
    const dom2=await page.evaluate(()=>{const {fgOf,vis}=__C();const S5=Deck.slides[4];Deck.go(4,S5.frames.length-1);const lg=[...S5.el.querySelectorAll('.legend>span')].filter(vis).map(e=>Object.assign({t:e.textContent.trim().slice(0,50)},fgOf(e)));
      const S8=Deck.slides[7];Deck.go(7,6);const c1=document.getElementById('s08-c1');const cd=c1?[...c1.querySelectorAll('p')].filter(vis).map(e=>Object.assign({t:e.textContent.trim().slice(0,60)},fgOf(e))):[];return {lg,cd}});
    R[th]={tokens:c,A:{pairs:A,marks:AM,symbols:S,outlines:E,fillOrOutline:V,lit:LIT,tokens:TOK},B,BM,C:{badges:BD,wrong,right,pn,legend:dom2.lg,card8:dom2.cd,sweep:{n:sweep.n,lowest:SW.slice(0,15),dimmed:SD.length,dimLowest:SD.slice(0,3),legendAtom:SY}},errors:errs};
    const sect=(name,o,gate)=>{const e=Object.entries(o).sort((a,b)=>a[1]-b[1]);say(`\n## ${th}: ${name}${gate?' (gate '+gate+':1)':''}: ${e.length} pairs, lowest ${e[0][0]} ${f2(e[0][1])}:1`);e.forEach(([k,v])=>say(`  ${f2(v).padStart(6)}  ${k}${gate&&v<gate?(k.includes('(a tint')?'  (under '+gate+':1: a background, carried as named)':'  BELOW'):''}`))};
    say(`\n# ${th} theme (data-theme="${c.theme}"): panel ${c.panel}, card ${c.card}, slide ${c.slide}, ink ${c.ink}, muted ${c.muted}, e ${c.e}, warm ${c.warm}, accent ${c.accent}, bad ${c.bad}, ok ${c.ok}`);
    sect('the bench rows: canvas texts, stations, chips, badge, bar label (bench file, "Contrast")',A,4.5);
    sect('the bench rows: marks',AM,3);
    sect('the bench rows: sphere symbols, fog 0 to 0.12 (the methane scene: 36 px H, 44 px C and O; molView: 44 px each; bold)',S,3);
    sect('spheres on the panel, fill or the renderer\'s outline (shapes)',V);
    sect('sphere outlines mix(col, black, .5) on the panel',E);
    sect('sphere lit sides mix(col, white, .62) on the panel (the gradient\'s stop 0)',LIT);
    sect('the bench rows: tokens on the panel (reported; tints carried by their --ink outlines)',TOK);
    sect('6.4 canvas texts the brief names (stations, factors, setup line, chips, gallon, snacks)',B,4.5);
    sect('6.4 canvas strokes and shapes the brief names',BM,3);
    say(`\n## ${th}: safety status badges, every visible one on every frame (text --muted on its background; the dashed --muted border too; lowest per wording)`);
    Object.entries(BD).sort((a,b)=>a[1].r-b[1].r).forEach(([k,b])=>say(`  ${f2(b.r).padStart(6)}  "${k}" (${b.n} frame-badges; lowest at ${b.at}, text rgb(${b.fg}) on rgb(${b.bg}); border ${f2(b.rb)}:1)${b.r<4.5?'  BELOW':''}`));
    const ln=(n,m)=>say(`  ${f2(cr(m.fg,m.bg)).padStart(6)}  ${n}: rgb(${m.fg}) on rgb(${m.bg})${m.op<1?' (opacity '+m.op+')':''}${cr(m.fg,m.bg)<4.5?(n.includes('informational')?'  (dimmed: under 4.5:1, not a gate)':'  BELOW'):''}`);
    say(`\n## ${th}: graded options, slide 6's check (a click on a wrong option, then on the right one in a fresh load)`);
    ln('wrong pick '+wrong.sel+', option text on its fill ('+wrong.cls+')',wrong.opt);ln('wrong pick, letter badge text on its fill',wrong.letter);wrong.fb.forEach(x=>ln('wrong pick, feedback line '+x.px+' px "'+x.t+'"',x));
    ln('right pick '+right.sel+', option text on its fill ('+right.cls+')',right.opt);ln('right pick, letter badge text on its fill',right.letter);right.fb.forEach(x=>ln('right pick, feedback line '+x.px+' px "'+x.t+'"',x));
    say(`\n## ${th}: Predict now, slide 4 (picked option: --slide text on --accent)`);ln('picked option text '+pn.sel+' ('+pn.cls+')',pn.opt);ln('picked letter badge (--accent on --slide)',pn.letter);ln('an unpicked option, dimmed to opacity 0.4 by the picked-option style (css-64, from css-61; informational, not a gate)',pn.other);
    say(`\n## ${th}: slide 5's legend entries`);dom2.lg.forEach(x=>ln('"'+x.t+'"',x));
    say(`\n## ${th}: slide 8 frame 6, the methane-and-octane card`);dom2.cd.forEach(x=>ln('"'+x.t+'"',x));
    say(`\n## ${th}: the legend's atom icon on slide 5 (the CPK O sphere colour with the renderer's white symbol, bold: a sphere symbol, gate 3:1 as large bold text, as the canvas O; the shared legend style of Unit 5 and 6.1 to 6.3)`);SY.forEach(([k,m])=>say(`  ${f2(m.r).padStart(6)}  ${k} at ${m.at}, ${m.px} px, weight ${m.w}: rgb(${m.fg}) on rgb(${m.bg})${m.r<3?'  BELOW':''}`));
    say(`\n## ${th}: every other visible text block on every frame at full opacity (${sweep.n} block-frames in all, ${SW.length} distinct blocks at full opacity; the 15 lowest; gate 4.5:1)`);SW.slice(0,15).forEach(([k,m])=>say(`  ${f2(m.r).padStart(6)}  ${k} at ${m.at}, ${m.px} px: rgb(${m.fg}) on rgb(${m.bg})${m.r<4.5?'  BELOW':''}`));
    say(`\n## ${th}: text dimmed by the shared answer-frame style (the unpicked options of an answered check, opacity 0.4; informational, not a gate): ${SD.length} distinct blocks, lowest ${SD.length?f2(SD[0][1].r):'-'}:1, highest ${SD.length?f2(SD[SD.length-1][1].r):'-'}:1`);
    if(errs.length)say('page errors: '+errs.join(' | '));
    await ctx.close()}
  await browser.close();fs.writeFileSync(outTxt,lines.join('\n')+'\n');if(outJson)fs.writeFileSync(outJson,JSON.stringify(R,null,1));console.log(lines.join('\n'));
})().catch(e=>{console.error(e);process.exit(1)});
