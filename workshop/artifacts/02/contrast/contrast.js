// brief 02 item 4: the contrast of the Unit 3 color code, measured on the built deck in both themes (WCAG ratio).
// node contrast.js <deck> <outdir>: writes contrast.json and contrast.txt. Canvas colors are computed the way sims-31 draws them
// (the deck's own Deck.mix and the theme's tokens); the picked options are measured in the DOM after real clicks.
const {chromium}=require('playwright'),fs=require('fs');
const [DECK,OUT]=process.argv.slice(2);fs.mkdirSync(OUT,{recursive:true});
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const CR=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const TC={s:'#4c78c8',p:'#3fae6e',d:'#e0a030',f:'#a070dc',metal:'#4c78c8',nonmetal:'#e8743b',metalloid:'#b49b2c',unknown:'#9a96a6'};
const HCOL={0:'#a070dc',1:'#e05d5d',2:'#e0a030',3:'#3fae6e',4:'#4c78c8'};
(async()=>{const b=await chromium.launch();const R={};
 for(const theme of ['light','dark']){
  const ctx=await b.newContext({viewport:{width:1600,height:900},reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+DECK+'?theme='+theme);await p.waitForTimeout(800);
  const T=await p.evaluate(({TC,HCOL})=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();
    const X=document.createElement('canvas').getContext('2d'),hex=s=>{X.fillStyle='#000';X.fillStyle=s;return X.fillStyle};
    const t={};['card','card2','slide','line','ink','muted','warm','e','accent','ok','bad','ok-soft','bad-soft','ok-ink','accent-soft'].forEach(k=>t[k]=hex(v(k)));
    t.panel=hex(Deck.mix(t.card,t.slide,.5));const tmix=parseFloat(v('tmix')),tedge=parseFloat(v('tedge'));
    const cats=Object.fromEntries(Object.entries(TC).map(([k,c])=>[k,{color:c,fill:hex(Deck.mix(c,t.card,tmix)),edge:hex(Deck.mix(c,'#000000',tedge))}]));
    const hc=Object.fromEntries(Object.entries(HCOL).map(([k,c])=>[k,{color:c,fill:hex(Deck.mix(c,t.card,tmix)),edge:hex(Deck.mix(c,'#000000',tedge))}]));
    const tint=(c,a)=>hex(Deck.mix(t[c],t.card,a));
    return {theme:document.documentElement.dataset.theme||'light',t,tmix,tedge,cats,hc,
      warm86:tint('warm',.86),warm88:tint('warm',.88),e86:tint('e',.86),ink86:tint('ink',.86),ok88:tint('ok',.88),bad88:tint('bad',.88),
      hatch:hex(Deck.mix(t.muted,t.card,.35))}},{TC,HCOL});
  /* the picked options: slide 6's check (graded; wrong A, right B), and slide 4's first Predict-now question (pick mode) */
  const pick=async(sid,clicks)=>{const out=[];
    const s=await p.evaluate(sid=>[...document.querySelectorAll('section.slide,.slide')].findIndex(x=>x.id===sid),sid);
    for(let f=0;f<14;f++){await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(250);
      const vis=await p.evaluate(id=>{const e=document.getElementById(id);return !!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&e.offsetParent)},clicks[0]);if(vis)break}
    for(const id of clicks){await p.click('#'+id);await p.waitForTimeout(500);
      out.push(await p.evaluate(id=>{const o=document.getElementById(id),X=document.createElement('canvas').getContext('2d'),hex=s=>{X.fillStyle='#000';X.fillStyle=s;return X.fillStyle};
        const st=getComputedStyle(o),bd=o.querySelector('b'),sb=getComputedStyle(bd),af=getComputedStyle(o,'::after'),sp=o.querySelector('span');
        /* an option's background composited over the card under it (a transparent fill reads the card) */
        /* any CSS color through the canvas: '#rrggbb' when opaque, else 'rgba(r, g, b, a)'; composite over u */
        const rgba=c=>{const h=(()=>{X.fillStyle='#000';X.fillStyle=c;return X.fillStyle})();if(h[0]==='#')return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16),1];return h.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number)};
        const under=(()=>{let e=o.parentElement;while(e){const c=getComputedStyle(e).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)&&rgba(c)[3]>0.99)return c;e=e.parentElement}return getComputedStyle(document.body).backgroundColor})();
        const comp=(c,u)=>{const [r,g,b_,a=1]=rgba(c),n=rgba(u);const mix=(x,y)=>Math.round(x*a+y*(1-a));return '#'+[mix(r,n[0]),mix(g,n[1]),mix(b_,n[2])].map(x=>x.toString(16).padStart(2,'0')).join('')};
        const bg=comp(st.backgroundColor,under);
        return {id,cls:o.className,text:hex(getComputedStyle(sp||o).color),bg,badgeText:hex(sb.color),badgeBg:comp(sb.backgroundColor,bg),mark:af.content,markColor:hex(af.color),opacity:st.opacity}},id))}
    return out};
  const graded=await pick('s06',['s06-a','s06-b']);
  const pn=await p.evaluate(()=>{const o=document.querySelector('#s04-q1 .opt');if(!o)return null;if(!o.id)o.id='s04-q1-a';return o.id});
  const pnq=pn?await pick('s04',[pn]):[];
  await p.screenshot({path:OUT+'/picked-'+theme+'.jpg',type:'jpeg',quality:80});
  R[theme]={T,graded,pnq,errs};await ctx.close()}
 await b.close();
 /* the table */
 const L=[];const f2=x=>x.toFixed(2),row=(name,a,b,gate)=>{const v=CR(a,b);L.push({name,a,b,v,gate,pass:gate?v>=gate:null});return v};
 const out=['# Contrast of the Unit 3 color code on the final deck (brief 02 item 4)','# deck '+DECK,'# WCAG 2 ratio; gates: text 4.5:1, shapes, strokes and edges 3:1 on the panel; "reported" rows are not gated (review 01, open question 3)',''];
 const res={};
 for(const th of ['light','dark']){const {T,graded,pnq,errs}=R[th],t=T.t;res[th]=[];const add=(sec,name,a,b,gate)=>res[th].push({sec,name,a,b,v:CR(a,b),gate:gate||0});
  add('tokens','panel '+t.panel+' (mix(--card, --slide, .5)); --card '+t.card+'; --card2 '+t.card2+'; --tmix '+T.tmix+'; --tedge '+T.tedge,t.panel,t.panel,0);
  for(const [k,q] of Object.entries(T.cats)){
    add('category','symbol --ink on the '+k+' fill '+q.fill,t.ink,q.fill,4.5);
    add('category','the '+k+' edge '+q.edge+' on the panel',q.edge,t.panel,3);
    add('category reported','the '+k+' edge on its own fill',q.edge,q.fill,0);
    add('category reported','the '+k+' fill on the panel',q.fill,t.panel,0)}
  add('hatched','the hatch lines (--muted mixed .35 with --card) on the unknown fill',T.hatch,T.cats.unknown.fill,0);
  add('hatched','symbol --ink on its halo, the unknown fill (since item 4 an 8 px halo keeps every hatch line 4 px clear of the symbol)',t.ink,T.cats.unknown.fill,4.5);
  add('hatched reported','symbol --ink against a hatch line (it failed 4.5 in the dark theme before the halo; no hatch line now touches a symbol)',t.ink,T.hatch,0);
  add('hatched','the unknown edge on the panel',T.cats.unknown.edge,t.panel,3);
  for(const [n,q] of Object.entries(T.hc)){add('H-count chips','"'+n+' H" --ink on its fill '+q.fill,t.ink,q.fill,4.5);add('H-count chips','the "'+n+' H" chip edge '+q.edge+' on --card2',q.edge,t.card2,3)}
  add('text','--ink on the panel',t.ink,t.panel,4.5);add('text','--muted on the panel',t.muted,t.panel,4.5);
  add('text','--warm on the panel',t.warm,t.panel,4.5);add('text','--warm on --card',t.warm,t.card,4.5);add('text','--warm on --card2 (cross cells)',t.warm,t.card2,4.5);add('text','--warm on --slide',t.warm,t.slide,4.5);
  add('text','--e on the panel',t.e,t.panel,4.5);add('text','--e on --card',t.e,t.card,4.5);add('text','--e on --slide',t.e,t.slide,4.5);
  add('text','--ink on --card2 (deal cards, word chips)',t.ink,t.card2,4.5);add('text','--ink on --card (the 1871 figure)',t.ink,t.card,4.5);
  add('chips','mass chip --warm on its tint (.86) '+T.warm86,t.warm,T.warm86,4.5);add('chips','mass chip --warm on its tint (.88) '+T.warm88,t.warm,T.warm88,4.5);
  add('chips','Z chip --e on its tint (.86) '+T.e86,t.e,T.e86,4.5);add('chips','--ink chip (predicted, dashed, and measured, solid) on its tint '+T.ink86,t.ink,T.ink86,4.5);
  add('chips','word chip --ink on --card2',t.ink,t.card2,4.5);
  add('chips','mass chip outline --warm on the panel',t.warm,t.panel,3);add('chips','Z chip outline --e on the panel',t.e,t.panel,3);add('chips','word chip edge --line on --card2 (reported; the chip is its text)',t.line,t.card2,0);
  add('marks','✓ --ok on the panel',t.ok,t.panel,3);add('marks','✓ --ok on its disc '+T.ok88,t.ok,T.ok88,3);
  add('marks','✗ --bad on the panel',t.bad,t.panel,3);add('marks','✗ --bad on its disc '+T.bad88,t.bad,T.bad88,3);add('marks','the out-of-place card outline --bad on --card2',t.bad,t.card2,3);
  add('marks','bands and rings --accent on the panel',t.accent,t.panel,3);add('marks','the staircase --ink on the lightest region fill',t.ink,[T.cats.metal.fill,T.cats.nonmetal.fill,T.cats.metalloid.fill,T.cats.unknown.fill].sort((a,b)=>lum(b)-lum(a))[0],3);
  add('marks','proton boxes --e on the panel',t.e,t.panel,3);add('marks','neutron box edge --muted on the panel',t.muted,t.panel,3);add('marks','neutron box edge --muted on its --card inside',t.muted,t.card,3);
  add('marks','graph points --warm on the panel',t.warm,t.panel,3);add('marks','graph line --muted on the panel',t.muted,t.panel,3);
  for(const g of graded.concat(pnq)){const kind=/\bpicked\b/.test(g.cls)?'Predict now (picked)':/right|okmk/.test(g.cls)?'right':/wrong/.test(g.cls)?'wrong':'?';
    add('picked option','slide '+(g.id.slice(1,3))+' '+g.id.replace(/^s0\d-/,'')+' '+kind+' ('+g.cls+'): option text on its fill '+g.bg,g.text,g.bg,4.5);
    add('picked option','  its letter badge text on the badge',g.badgeText,g.badgeBg,4.5);
    if(g.mark&&g.mark!=='none'&&g.mark!=='normal')add('picked option','  its mark '+g.mark+' on the fill',g.markColor,g.bg,3)}
  res[th].errs=errs}
 const thd=['light','dark'];
 out.push('| Section | Pair | Light | Dark | Gate |','|---|---|---|---|---|');
 res.light.forEach((r,i)=>{const d=res.dark[i];if(r.sec==='tokens'){out.push(`| tokens | light: ${r.name} | dark: ${d.name} | | |`);return}
   const nm=r.name.replace(/#[0-9a-f]{6}/g,'').replace(/\s+/g,' ').trim();
   out.push(`| ${r.sec} | ${nm} | ${f2(r.v)}${r.gate&&r.v<r.gate?' FAIL':''} | ${f2(d.v)}${d.gate&&d.v<d.gate?' FAIL':''} | ${r.gate?r.gate+':1':'reported'} |`)});
 const fails=thd.flatMap(th=>res[th].filter(r=>r.gate&&r.v<r.gate).map(r=>th+': '+r.name+' '+f2(r.v)));
 out.push('','Colors per theme (hex): '+thd.map(th=>th+' '+JSON.stringify(R[th].T.t)).join(' ; '));
 out.push('Hatch line color: '+thd.map(th=>th+' '+R[th].T.hatch+' on the unknown fill '+R[th].T.cats.unknown.fill).join(' ; ')+'. Symbol --ink on a hatch line, 3 decimals: '+thd.map(th=>th+' '+CR(R[th].T.t.ink,R[th].T.hatch).toFixed(3)).join(', ')+'.');
 out.push('Category fills and edges: '+thd.map(th=>th+' '+Object.entries(R[th].T.cats).map(([k,q])=>k+' '+q.fill+'/'+q.edge).join(', ')).join(' ; '));
 out.push('Picked options (DOM, after a click): '+thd.map(th=>th+' '+JSON.stringify(R[th].graded.concat(R[th].pnq))).join(' ; '));
 out.push('','Gated rows under their gate: '+(fails.length?fails.join('; '):'none')+'. Console errors: light '+R.light.errs.length+', dark '+R.dark.errs.length+'.');
 fs.writeFileSync(OUT+'/contrast.txt',out.join('\n')+'\n');fs.writeFileSync(OUT+'/contrast.json',JSON.stringify({R,res},null,1));
 console.log(out.join('\n'))})();
