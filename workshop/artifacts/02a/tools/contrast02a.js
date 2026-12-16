// Brief 02a item 1: the beaker marks of slides 3 and 6, both themes, from the deck's own tokens (the method of step 02's contrast.js,
// section D) and from the drawn pixels (chem.js 15d, chem63-deck.json "inside"). usage: node contrast02a.js <deck> <chem-light.json> <chem-dark.json>
const {chromium}=require('playwright'),fs=require('fs');
const [deck,jl,jd]=process.argv.slice(2);
const hexRGB=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const lin=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)};
const lum=([r,g,b])=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
const cr=(a,b)=>{const x=lum(typeof a==='string'?hexRGB(a):a),y=lum(typeof b==='string'?hexRGB(b):b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const BKC={copper:'#c88033',silver:'#9aa0a6',blue:'#4f8fe0',clear:'#dfe9f1',cloud:'#f2f2f0',vinegar:'#f1eacb',soda:'#ffffff'},INKD='#1b302e';
const ov=(t,a,b)=>{const T=hexRGB(t),B=hexRGB(b);return T.map((v,i)=>Math.round(v*a+B[i]*(1-a)))};
(async()=>{const b=await chromium.launch();const out=[];
  out.push('# Brief 02a: beaker marks, slides 3 and 6, deck '+deck.split('/').pop()+' (md5 in the report). WCAG 2 ratio; shapes 3:1 by fill or by an outline that does.');
  out.push('# A. from the tokens (liquids BKCOL at alpha .9 (clear, blue) or .95 (cloudy after, vinegar) over the panel = mix(card, slide, .5)); marks inside a liquid outlined in the fixed ink #1b302e (INKD), marks on the panel in --ink.');
  for(const th of ['light','dark']){const ctx=await b.newContext({viewport:{width:1920,height:1080}});const p=await ctx.newPage();
    await p.goto('file://'+deck+'?theme='+th);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
    const c=await p.evaluate(()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
      const card=hex(v('card')),slide=hex(v('slide'));return {theme:document.documentElement.dataset.theme||'light',ink:hex(v('ink')),panel:hex(Deck.mix(card,slide,.5))}});
    const P=c.panel,vin=ov(BKC.vinegar,.95,P),cld=ov(BKC.cloud,.95,P),blu=ov(BKC.blue,.9,P),clr=ov(BKC.clear,.9,P);
    const IN={'beaker 3: bubbles under the surface, outline INKD (3 px, no fill) on the vinegar':cr(INKD,vin),'beaker 3: settled powder outline INKD (3 px) on the vinegar':cr(INKD,vin),'beaker 3: settled powder fill #ffffff on the vinegar':cr('#ffffff',vin),
      'beaker 2: settled solid and specks outline INKD (3 px, 2 px) on the cloudy liquid':cr(INKD,cld),'beaker 2: settled solid and specks fill #ffffff on the cloudy liquid':cr('#ffffff',cld),
      'beaker 1: silver crystals outline INKD (2 px) on the blue solution':cr(INKD,blu),'beaker 1: silver crystals fill #9aa0a6 on the blue solution':cr(BKC.silver,blu),
      'beaker 1: wire rim INKD (3 px) under the surface, on the blue solution':cr(INKD,blu),'beaker 1: copper wire #c88033 on the blue solution':cr(BKC.copper,blu),
      'beaker 1 at start: wire rim INKD (3 px) under the surface, on the clear solution':cr(INKD,clr),'beaker 1 at start: copper wire #c88033 on the clear solution':cr(BKC.copper,clr)};
    const PN={'beakers: glass outline --ink (4 px) on the panel':cr(c.ink,P),'beaker 3: the two bubbles above the surface, outline --ink on the panel':cr(c.ink,P),'beaker 1: wire rim --ink above the surface, on the panel':cr(c.ink,P),
      'beaker 1: copper wire #c88033 above the surface, on the panel':cr(BKC.copper,P),'beaker 3 at start: spoon --ink and powder outline --ink on the panel':cr(c.ink,P)};
    const sec=(t,o)=>{const e=Object.entries(o).sort((a,b)=>a[1]-b[1]);out.push(`## ${c.theme}: ${t}: ${e.length} pairs, lowest ${e[0][1].toFixed(2)}:1 (${e[0][0]})`);e.forEach(([k,v])=>out.push(`  ${v.toFixed(2).padStart(6)}  ${k}`))};
    sec('marks inside a liquid, against the liquid (panel '+P+', --ink '+c.ink+')',IN);sec('marks on the panel, against the panel',PN);await ctx.close()}
  out.push('# B. from the drawn pixels (chem.js 15d: per mark, the best of its outline points against the pixel of its liquid; every beaker frame of slides 3 and 6 at rest)');
  for(const [th,j] of [['light',jl],['dark',jd]]){const J=JSON.parse(fs.readFileSync(j,'utf8')).inside||[];const all=J.flatMap(x=>x.marks.map(q=>Object.assign({at:x.at,stage:x.stage},q)));
    const kinds={};all.forEach(q=>{const k='beaker '+q.beaker+' '+q.mark+' on '+q.liquid;(kinds[k]=kinds[k]||[]).push(q.best)});
    out.push(`## ${th}: ${all.length} marks on ${J.length} frames, lowest ${Math.min(...all.map(q=>q.best)).toFixed(2)}:1`);
    Object.entries(kinds).sort((a,b)=>Math.min(...a[1])-Math.min(...b[1])).forEach(([k,v])=>out.push(`  ${Math.min(...v).toFixed(2).padStart(6)} to ${Math.max(...v).toFixed(2).padStart(6)}  ${k} (${v.length} marks)`))}
  console.log(out.join('\n'));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
