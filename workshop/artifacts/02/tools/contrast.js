// Step 02 item 4: contrast ratios measured on the final 6.3 deck in both themes (scratch tool, not part of the kit).
// usage: node contrast.js <deck.html> <out.txt> [<out.json>]
// A. The rows of workshop/artifacts/01/measurements.md "### Contrast", derived from the deck's own tokens exactly as
//    parts/lessons/6-3/scratch-check.js derives them (panel = mix(card, slide, .5); chips; CPK spheres with fog 0, .06, .12 toward --slide;
//    the renderer's symbol ink (lum > .3 dark #10201c, else white) and edge mix(col, black, .5)); plus each sphere's lit side
//    (the renderer's gradient stop 0, mix(col, white, .62)) on the panel.
// B. The canvas marks of 6.3 on the panel: the e⁻ chip (fill --card, outline --ink 3 px, text --ink 36 px bold), the H⁺ label (--ink
//    36 px bold on the panel), the oxidation-number chip (--ink text on --card, --line outline, --ink outline when it changes), --e on the panel.
// C. The DOM, measured from computed styles after clicks (text color composited over its effective background): every visible
//    safety status badge on every frame, the graded options of slide 6's check (a wrong pick, then the right pick in a fresh page), the
//    Predict-now picked option of slide 4, slide 19's you-do answers, slide 5's legend.
const {chromium}=require('playwright'),fs=require('fs');
const [deck,outTxt,outJson]=process.argv.slice(2);
const hexRGB=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const lin=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)};
const lumRGB=([r,g,b])=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
const cr=(a,b)=>{const x=lumRGB(typeof a==='string'?hexRGB(a):a),y=lumRGB(typeof b==='string'?hexRGB(b):b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const f2=v=>v.toFixed(2);
(async()=>{
  const browser=await chromium.launch();const R={};const lines=[];
  const say=s=>lines.push(s);
  say('# Contrast, deck '+deck.split('/').pop()+' (md5 in the report), measured in both themes at 1920 x 1080');
  say('# WCAG 2 ratio. Gates: text 4.5:1; sphere symbols (36 to 72 px bold, large text) 3:1; shapes 3:1 against their background or an outline that does.');
  for(const th of ['light','dark']){
    const ctx=await browser.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
    await page.goto('file://'+deck+'?theme='+th);await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(400);
    const c=await page.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
      const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
      const chip=(n,k)=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,k))});const CPK=Deck.chem.CPK,el={H:CPK.H,C:CPK.C,N:CPK.N,O:CPK.O,Na:'#9b5ce0',Mg:'#86b81e',K:'#8f40d4',Cl:'#35c635',Br:'#a62929',Ag:'#c0c0c0',Cu:'#c88033'};
      const sph={};Object.entries(el).forEach(([k,col])=>[0,.06,.12].forEach(t=>{const c=hex(Deck.mix(col,slide,t));sph[k+(t?' fog '+t:'')]={col:c,ink:Deck.lum(c)>.3?'#10201c':'#ffffff',edge:hex(Deck.mix(c,'#000000',.5)),lit:hex(Deck.mix(c,'#ffffff',.62))}}));
      return {theme:document.documentElement.dataset.theme,panel,card,slide,ink:hex(v('ink')),muted:hex(v('muted')),ok:hex(v('ok')),e:hex(v('e')),line:hex(v('line')),accent:hex(v('accent')),chips:{e:chip('e',.86),ok:chip('ok',.88),muted:chip('muted',.88)},tag:chip('muted',.9),
        badge:{on:hex(v('on-ion')),cat:hex(v('cat')),an:hex(v('an'))},spheres:sph,kids:Object.fromEntries(['a','b','c','d'].map(k=>[k,hex(v('dancer-'+k))])),ball:hex(v('ball')),coin:hex(v('coin'))}},th);
    const T={'labels --ink on the panel':cr(c.ink,c.panel),'captions --muted on the panel':cr(c.muted,c.panel),'"yes ✓" --ok on the panel':cr(c.ok,c.panel),
      'formula --ink on --card':cr(c.ink,c.card),'coefficient --e on --card':cr(c.e,c.card),'oxidation-number chip --ink on --card':cr(c.ink,c.card),'e⁻ chip --ink on --card':cr(c.ink,c.card),
      'count chip --e on its fill':cr(c.chips.e.ink,c.chips.e.fill),'"yes ✓" --ok on its fill':cr(c.chips.ok.ink,c.chips.ok.fill),'"no ✗" --muted on its fill':cr(c.chips.muted.ink,c.chips.muted.fill),
      'status badge --muted on its fill':cr(c.tag.ink,c.tag.fill),'charge mark --on-ion on --cat':cr(c.badge.on,c.badge.cat),'charge mark --on-ion on --an':cr(c.badge.on,c.badge.an)};
    Object.entries(c.kids).forEach(([k,col])=>{T['kid letter --ink on --dancer-'+k]=cr(c.ink,col)});
    const S={},E={},V={},LIT={};Object.entries(c.spheres).forEach(([k,q])=>{S[k]=cr(q.ink,q.col);E[k]=cr(q.edge,c.panel);V[k]=Math.max(cr(q.col,c.panel),E[k]);LIT[k]=cr(q.lit,c.panel)});
    const TOK=Object.assign({'kid, ball and coin outlines --ink on the panel':cr(c.ink,c.panel)},Object.fromEntries(Object.entries(c.kids).map(([k,col])=>['--dancer-'+k+' on the panel',cr(col,c.panel)])),{'--ball on the panel':cr(c.ball,c.panel),'--coin on the panel':cr(c.coin,c.panel)});
    const MK={'e⁻ chip text --ink on its --card fill':cr(c.ink,c.card),'e⁻ chip outline --ink (3 px) on the panel':cr(c.ink,c.panel),'e⁻ chip fill --card on the panel (shape; the outline carries it)':cr(c.card,c.panel),
      'H⁺ label --ink (36 px bold) on the panel':cr(c.ink,c.panel),'H⁺ leader --line on the panel (a leader, not text)':cr(c.line,c.panel),
      'oxidation-number chip text --ink on its --card fill':cr(c.ink,c.card),'oxidation-number chip outline --line on the panel':cr(c.line,c.panel),'changed chip outline --ink (3 px) on the panel':cr(c.ink,c.panel),
      'coefficients and tally counts --e on the panel':cr(c.e,c.panel),'tally mark "=" --ok on the panel':cr(c.ok,c.panel),'charge badge text --on-ion on --cat':cr(c.badge.on,c.badge.cat),'charge badge text --on-ion on --an':cr(c.badge.on,c.badge.an),
      'charge badge --cat on the panel (shape)':cr(c.badge.cat,c.panel),'charge badge --an on the panel (shape)':cr(c.badge.an,c.panel)};
    /* D. the beaker drawings (sims-63 beakers): the liquids keep their real colors in both themes (BKCOL, filled at alpha .9 or .95 over
       the panel), and the marks inside them are outlined in --ink, which is light in the dark theme */
    const BKC={copper:'#c88033',silver:'#9aa0a6',blue:'#4f8fe0',clear:'#dfe9f1',cloud:'#f2f2f0',vinegar:'#f1eacb',soda:'#ffffff'};
    const ov=(t,a,b)=>{const T=hexRGB(t),B=hexRGB(b);return T.map((v,i)=>Math.round(v*a+B[i]*(1-a)))};
    const vin=ov(BKC.vinegar,.95,c.panel),cld=ov(BKC.cloud,.95,c.panel),blu=ov(BKC.blue,.9,c.panel),clr=ov(BKC.clear,.9,c.panel),INK=hexRGB(c.ink);
    const BKR={'beaker 3: bubbles inside the liquid, --ink outline (3 px, no fill) on the vinegar':cr(INK,vin),'beaker 3: settled powder #ffffff on the vinegar':cr('#ffffff',vin),'beaker 3: settled powder outline --ink on the vinegar':cr(INK,vin),
      'beaker 3: the two bubbles above the surface, --ink outline on the panel':cr(INK,hexRGB(c.panel)),'beaker 2: settled solid and specks #ffffff on the cloudy liquid':cr('#ffffff',cld),'beaker 2: solid and speck outline --ink on the cloudy liquid':cr(INK,cld),
      'beaker 1: silver crystals #9aa0a6 on the blue solution':cr(BKC.silver,blu),'beaker 1: crystal outline --ink (2 px) on the blue solution':cr(INK,blu),'beaker 1: copper wire #c88033 on the blue solution':cr(BKC.copper,blu),
      'beaker 1: wire rim --ink (3 px) on the blue solution':cr(INK,blu),'beaker 1 at start: copper wire #c88033 on the clear solution':cr(BKC.copper,clr),'beaker 1 at start: wire rim --ink (3 px) on the clear solution':cr(INK,clr),
      'beakers: glass outline --ink on the panel':cr(INK,hexRGB(c.panel))};
    /* C. the DOM */
    const DOMF=()=>{const parse=s=>{const m=String(s).match(/rgba?\(([^)]+)\)/);if(!m)return [0,0,0,0];const p=m[1].split(/[,\s/]+/).filter(Boolean).map(parseFloat);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
      const bgOf=e=>{const L=[];for(let x=e;x;x=x.parentElement){const c=parse(getComputedStyle(x).backgroundColor);if(c[3]>0)L.push(c);if(c[3]>=1)break}
        let r=parse(getComputedStyle(document.body).backgroundColor).slice(0,3);for(let i=L.length-1;i>=0;i--){const c=L[i];r=r.map((v,j)=>v*(1-c[3])+c[j]*c[3])}return r.map(Math.round)};
      const fgOf=e=>{const c=parse(getComputedStyle(e).color),b=bgOf(e);let op=1;for(let x=e;x;x=x.parentElement)op*=parseFloat(getComputedStyle(x).opacity);const a=c[3]*op;return {fg:c.slice(0,3).map((v,j)=>Math.round(v*a+b[j]*(1-a))),bg:b,op}};
      const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible';
      return {parse,bgOf,fgOf,vis}};
    await page.addScriptTag({content:'window.__C='+DOMF.toString()+';'});
    const badges=await page.evaluate(()=>{const {fgOf,vis}=__C();const out=[];Deck.slides.forEach((S,s)=>S.frames.forEach((fr,f)=>{Deck.go(s,f);
      [...S.el.querySelectorAll('.sbadge')].filter(vis).forEach(b=>{const m=fgOf(b);out.push({at:S.id+' f'+f,t:b.textContent.replace(/\s+/g,' ').trim(),fg:m.fg,bg:m.bg,op:m.op})})}));return out});
    const BD={};badges.forEach(b=>{const r=cr(b.fg,b.bg);const k=b.t,n=BD[k]?BD[k].n:0;if(!BD[k]||r<BD[k].r)BD[k]={r,at:b.at,fg:b.fg,bg:b.bg};BD[k].n=n+1});
    /* the graded options of slide 6's check: a wrong pick, then (in a fresh load) the right pick */
    const pick=async(which)=>{await page.goto('file://'+deck+'?theme='+th+'#6.0');await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(300);
      const id=await page.evaluate(()=>{const S=Deck.slides[5];const ck=document.getElementById(S.id+'-check');const {vis}=__C?__C():{vis:e=>e.getClientRects().length>0};
        for(let f=0;f<S.frames.length;f++){Deck.go(5,f);if(vis(ck)&&!vis(document.getElementById(S.id+'-ans')))return f}return -1});
      await page.addScriptTag({content:'window.__C='+DOMF.toString()+';'});
      const sel=await page.evaluate(w=>{const ck=document.getElementById(Deck.slides[5].id+'-check'),o=[...ck.querySelectorAll('.opt')];const t=w==='right'?o.find(x=>x.dataset.ok==='1'):o.find(x=>x.dataset.ok==='0');return '#'+t.id},which);
      await page.click(sel);await page.waitForTimeout(900);
      return page.evaluate(sel=>{const {fgOf,vis}=__C();const o=document.querySelector(sel),b=o.querySelector('b'),txt=[...o.querySelectorAll('span,i')].find(vis)||o,fb=[...document.querySelectorAll('.slide.current .fb')].filter(vis);
        return {cls:o.className,opt:fgOf(txt),letter:fgOf(b),fb:fb.map(e=>Object.assign({t:e.textContent.trim().slice(0,60),px:parseFloat(getComputedStyle(e).fontSize)},fgOf(e)))}},sel)};
    const wrong=await pick('wrong'),right=await pick('right');
    /* Predict now, slide 4: pick option A of Q1 */
    await page.goto('file://'+deck+'?theme='+th+'#4.0');await page.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await page.waitForTimeout(300);await page.addScriptTag({content:'window.__C='+DOMF.toString()+';'});
    const pnSel='#s04-q1 .opt:first-child';await page.evaluate(()=>Deck.go(3,0));
    await page.click(pnSel);await page.waitForTimeout(600);
    const pn=await page.evaluate(sel=>{const {fgOf,vis}=__C();const o=document.querySelector(sel),b=o.querySelector('b'),txt=[...o.querySelectorAll('span,i')].find(vis)||o;const other=[...o.parentElement.querySelectorAll('.opt')].find(x=>x!==o);
      return {cls:o.className,opt:fgOf(txt),letter:fgOf(b),other:fgOf([...other.querySelectorAll('span,i')].find(vis)||other)}},pnSel);
    /* slide 19's you-do answers (last frame) and slide 5's legend */
    const dom2=await page.evaluate(()=>{const {fgOf,vis}=__C();const S19=Deck.slides[18];Deck.go(18,S19.frames.length-1);const ya=[...S19.el.querySelectorAll('.ya')].filter(vis).map(e=>Object.assign({t:e.textContent.trim().slice(0,50)},fgOf(e)));
      const S5=Deck.slides[4];Deck.go(4,S5.frames.length-1);const lg=[...S5.el.querySelectorAll('.legend>span')].filter(vis).map(e=>Object.assign({t:e.textContent.trim().slice(0,50)},fgOf(e)));return {ya,lg}});
    R[th]={tokens:c,A:{pairs:T,symbols:S,outlines:E,fillOrOutline:V,lit:LIT,tokens:TOK},B:MK,D:BKR,C:{badges:BD,wrong,right,pn,ya:dom2.ya,legend:dom2.lg},errors:errs};
    const sect=(name,o,gate)=>{const e=Object.entries(o).sort((a,b)=>a[1]-b[1]);say(`\n## ${th}: ${name}${gate?' (gate '+gate+':1)':''}: ${e.length} pairs, lowest ${e[0][0]} ${f2(e[0][1])}:1`);e.forEach(([k,v])=>say(`  ${f2(v).padStart(6)}  ${k}${gate&&v<gate?'  BELOW':''}`))};
    say(`\n# ${th} theme (data-theme="${c.theme}"): panel ${c.panel}, card ${c.card}, slide ${c.slide}, ink ${c.ink}, muted ${c.muted}, e ${c.e}, ok ${c.ok}, line ${c.line}, accent ${c.accent}`);
    sect('canvas texts, chips and marks (measurements.md row 1)',T,4.5);
    sect('sphere symbols, fog 0 to 0.12 (row 2)',S,3);
    sect('sphere outlines on the panel (row 3)',E);
    sect('spheres on the panel, fill or outline (row 4)',V,3);
    sect('sphere lit sides on the panel (the renderer\'s gradient stop 0'+(th==='light'?'; informational: on the light panel the fill and the outline carry the sphere':'')+')',LIT);
    sect('tokens (row 5; the tints are backgrounds, the --ink outline carries them)',TOK);
    sect('6.3 canvas marks on the panel (item 4)',MK);
    sect('beaker drawings, slides 3 and 6 (shapes: 3:1 by fill or by an outline that does; a mark inside a liquid is read against the liquid)',BKR);
    say(`\n## ${th}: safety status badges, every visible one on every frame (text --muted on its background; lowest per wording)`);
    Object.entries(BD).sort((a,b)=>a[1].r-b[1].r).forEach(([k,b])=>say(`  ${f2(b.r).padStart(6)}  "${k}" (${b.n} frame-badges; lowest at ${b.at}, text rgb(${b.fg}) on rgb(${b.bg}))${b.r<4.5?'  BELOW':''}`));
    const ln=(n,m)=>say(`  ${f2(cr(m.fg,m.bg)).padStart(6)}  ${n}: rgb(${m.fg}) on rgb(${m.bg})${m.op<1?' (opacity '+m.op+')':''}${cr(m.fg,m.bg)<4.5?'  BELOW':''}`);
    say(`\n## ${th}: graded options, slide 6's check (a click on a wrong option, then on the right one in a fresh load)`);
    ln('wrong pick, option text on its fill ('+wrong.cls+')',wrong.opt);ln('wrong pick, letter badge text on its fill',wrong.letter);wrong.fb.forEach(x=>ln('wrong pick, feedback line '+x.px+' px "'+x.t+'"',x));
    ln('right pick, option text on its fill ('+right.cls+')',right.opt);ln('right pick, letter badge text on its fill',right.letter);right.fb.forEach(x=>ln('right pick, feedback line '+x.px+' px "'+x.t+'"',x));
    say(`\n## ${th}: Predict now, slide 4 (picked option: --slide text on --accent)`);ln('picked option text ('+pn.cls+')',pn.opt);ln('picked letter badge (--accent on --slide)',pn.letter);ln('an unpicked option, dimmed to opacity 0.4 by the picked-option style (6.1, copied into css-63; informational, not a gate)',pn.other);
    say(`\n## ${th}: slide 19's you-do answers (--ok on the row tint), last frame`);dom2.ya.forEach(x=>ln('"'+x.t+'"',x));
    say(`\n## ${th}: slide 5's legend entries`);dom2.lg.forEach(x=>ln('"'+x.t+'"',x));
    if(errs.length)say('page errors: '+errs.join(' | '));
    await ctx.close()}
  await browser.close();fs.writeFileSync(outTxt,lines.join('\n')+'\n');if(outJson)fs.writeFileSync(outJson,JSON.stringify(R,null,1));console.log(lines.join('\n'));
})().catch(e=>{console.error(e);process.exit(1)});
