// the canvas colors' contrast, read from the FINAL DECK in both themes (the same pairs as scratch-check.js, plus the mole and
// particle labels): DECK=... node canvcontrast.js   (run from tools/slides-kit)
const {chromium}=require('playwright');const F=require(process.cwd()+'/parts/lessons/7-5/facts');const {contrast}=F;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto('file://'+process.env.DECK);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);const CT={};
for(const th of ['light','dark']){const c=await p.evaluate(th=>{if(document.documentElement.dataset.theme!==th)Deck.theme(th);const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
  const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));
  const chip=n=>({ink:hex(v(n)),fill:hex(Deck.mix(hex(v(n)),card,.88))});
  return {theme:document.documentElement.dataset.theme,panel,card,slide,card2:hex(v('card2')),ink:hex(v('ink')),muted:hex(v('muted')),e:hex(v('e')),an:hex(v('an')),temp:hex(v('temp')),warm:hex(v('warm')),accent:hex(v('accent')),water:hex(v('water')),metal:hex(v('metal')),line:hex(v('line')),
   chips:{e:chip('e'),an:chip('an'),temp:{ink:hex(v('temp')),fill:card},warm:chip('warm'),ink2:{ink:hex(v('ink')),fill:hex(v('card2'))}}}},th);
 CT[th+' tokens']=Object.fromEntries(['panel','card','slide','card2','ink','muted','e','an','temp','warm','accent','water','metal'].map(k=>[k,c[k]]));
 CT[th+' labels and chips']={'labels --ink on the panel':contrast(c.ink,c.panel),'labels --muted on the panel':contrast(c.muted,c.panel),'--an labels on the panel':contrast(c.an,c.panel),'--warm labels on the panel':contrast(c.warm,c.panel),
  '--accent labels on the panel ("1 mol")':contrast(c.accent,c.panel),'--temp labels on the panel':contrast(c.temp,c.panel),
  '--e chip':contrast(c.chips.e.ink,c.chips.e.fill),'--an chip':contrast(c.chips.an.ink,c.chips.an.fill),'--temp chip (on --card)':contrast(c.chips.temp.ink,c.chips.temp.fill),'--warm chip':contrast(c.chips.warm.ink,c.chips.warm.fill),
  '--ink chip on --card2':contrast(c.chips.ink2.ink,c.chips.ink2.fill),'--ink on --card2 (tiles)':contrast(c.ink,c.card2),'--an on --card2 (tiles)':contrast(c.an,c.card2),'--temp on --card2 (tiles)':contrast(c.temp,c.card2),
  '--accent on --card2 (the n tile)':contrast(c.accent,c.card2),'--muted on --card2 (tiles)':contrast(c.muted,c.card2),'--ink on --water (the acid label)':contrast(c.ink,c.water)};
 CT[th+' outlines, marks, arrows']={'outlines --ink on the panel':contrast(c.ink,c.panel),'outlines --ink on --card':contrast(c.ink,c.card),'the acid --ink on --water':contrast(c.ink,c.water),
  '--ink on --card2':contrast(c.ink,c.card2),'wall-hit marks --an on the panel':contrast(c.an,c.panel),'the push arrow --an on the panel':contrast(c.an,c.panel),'dashed --muted on the panel':contrast(c.muted,c.panel)};
 CT[th+' fills (reported; carried by the --ink outline)']={'He on the panel':contrast('#e8912d',c.panel),'Ar on the panel':contrast('#9a5bd8',c.panel),'CO2 on the panel':contrast('#8c8c8c',c.panel),'--ink on He':contrast(c.ink,'#e8912d'),
  '--ink on Ar':contrast(c.ink,'#9a5bd8'),'--ink on CO2':contrast(c.ink,'#8c8c8c'),'--metal on --water':contrast(c.metal,c.water),'--water on --card':contrast(c.water,c.card)}}
for(const [k,v] of Object.entries(CT))console.log(k+': '+Object.entries(v).map(([a,x])=>a+' '+(typeof x==='number'?x.toFixed(2):x)).join('; '));
await b.close()})();
