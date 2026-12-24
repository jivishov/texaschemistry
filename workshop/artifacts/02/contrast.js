// B1 contrast on the final deck, both themes: the tokens as the deck computes them, the DOM role texts on their composited
// backgrounds, the canvas pairs as scratch-check derives them, the picked options (a real click: wrong then right) and the dimmed
// options of the answer frames (opacity composited). usage: NODE_PATH=... node ctr.js <deck> <out.txt> <out.json>
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const [deck,outT,outJ]=process.argv.slice(2);const url='file://'+path.resolve(deck);
const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const hex2=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const cr=(a,b)=>{a=typeof a==='string'?hex2(a):a;b=typeof b==='string'?hex2(b):b;const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
const PAGE=()=>{
  window.__eff=(el,prop)=>{const parse=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return [0,0,0,0];const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
    const over=(c,b)=>[0,1,2].map(i=>c[i]*c[3]+b[i]*(1-c[3]));const mix=(a,b,t)=>[0,1,2].map(i=>a[i]*t+b[i]*(1-t));
    const chain=[];for(let x=el;x;x=x.parentElement)chain.unshift(x);let cur=[255,255,255];const G=[];
    const sl=el.closest('.slide');let before=null;for(const n of chain){const cs=getComputedStyle(n);if(n===el)before=cur.slice();const op=+cs.opacity;const inSlide=!sl||(sl!==n&&sl.contains(n));if(op<1&&inSlide)G.push({a:op,b:cur.slice()});cur=over(parse(cs.backgroundColor),cur)}
    let fg,bg;if(prop==='backgroundColor'){fg=over(parse(getComputedStyle(el).backgroundColor),before);bg=before;const G2=G.filter(g=>true);}else{fg=over(parse(getComputedStyle(el)[prop||'color']),cur);bg=cur}for(let i=G.length-1;i>=0;i--){fg=mix(fg,G[i].b,G[i].a);bg=mix(bg,G[i].b,G[i].a)}
    const r=v=>v.map(x=>Math.round(x));return {fg:r(fg),bg:r(bg),op:G.reduce((a,g)=>a*g.a,1)}};
  window.__tok=()=>{const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue('--'+n).trim();const hex=s=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=s;return x.fillStyle};
    const card=hex(v('card')),slide=hex(v('slide')),panel=hex(Deck.mix(card,slide,.5));const T=['ink','muted','iv','dv','e','accent','line','card2','water','cloud','plant','film','beam','glass','batt','atomA','atomB','metal','safe','warnY','ghsred','ok','bad','ok-soft','bad-soft','ok-ink'];
    const o={card,slide,panel};T.forEach(n=>o[n]=hex(v(n)));o.chip={};['iv','dv','muted','ink'].forEach(n=>o.chip[n]=hex(Deck.mix(o[n],card,.86)));o.bar=hex(Deck.mix(o.ink,card,.6));o.shut=hex(Deck.mix(o.ink,card,.7));return o}};
(async()=>{
  const b=await chromium.launch();const R={};const lines=[];
  for(const th of ['light','dark']){
    const ctx=await b.newContext({viewport:{width:1600,height:900},reducedMotion:'reduce'});
    const open=async h=>{const p=await ctx.newPage();await p.goto(url+(th==='dark'?'?theme=dark':'')+(h?'#'+h:''));await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.addInitScript(PAGE);await p.evaluate(PAGE);await p.waitForTimeout(700);return p};
    const p=await open('1.0');const c=await p.evaluate(()=>__tok());const P=c.panel;const T=R[th]={tokens:c,pairs:[]};
    const addShape=(group,name,fill,edge,bg,edgeName)=>{const f=cr(fill,bg),e=cr(edge,bg),v=Math.max(f,e);T.pairs.push({group,name:name+': fill '+f.toFixed(2)+', '+edgeName+' '+e.toFixed(2)+' (the larger carries the shape)',fg:fill+' / '+edge,bg,ratio:+v.toFixed(2),min:3,pass:v>=3})};
    const add=(group,name,fg,bg,min,extra)=>{const v=cr(fg,bg);T.pairs.push({group,name,fg:typeof fg==='string'?fg:'rgb('+fg+')',bg:typeof bg==='string'?bg:'rgb('+bg+')',ratio:+v.toFixed(2),min,pass:v>=min,...(extra||{})})};
    // 1. report 01's table rows: the four role texts on --card, --card2, --slide
    for(const r of ['iv','dv','e','accent'])for(const k of ['card','card2','slide'])add('report 01 table','--'+r+' on --'+k,c[r],c[k],4.5);
    // 2. each role on its background in the deck (DOM, composited): legend dots, bins, tags, chips, rule-card tags
    const slidesWith=await p.evaluate(()=>{const o=[];window.__T=o;const q=(sel,name,prop,kind)=>document.querySelectorAll(sel).forEach((e,i)=>{const s=e.closest('.slide');o.push({e,name:name+(document.querySelectorAll(sel).length>1?' #'+(i+1):''),slide:s?s.id:'',text:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,48),kind,prop})});
      q('.r-obs','observation text --accent','color','text');q('.r-inf','inference text --e','color','text');q('.r-iv','independent text --iv','color','text');q('.r-dv','dependent text --dv','color','text');q('.r-sup','"supported" tag --ok','color','text');q('.rtag','tag outline (currentColor)','borderTopColor','shape');
      q('.bins .bin.b-obs','Observation bin border --accent','borderTopColor','shape');q('.bins .bin.b-inf','Inference bin border --e','borderTopColor','shape');
      q('.legend .lg','legend dot','backgroundColor','shape');
      q('.chip.c-iv','chip "change:" --iv text','color','text');q('.chip.c-dv','chip "measure:" --dv text','color','text');q('.chip.c-eq','chip "=" --muted text','color','text');q('.chip.c-ctl','chip "control group" --ink text','color','text');q('.chip.c-ctl','chip "control group" dashed --ink outline','borderTopColor','shape');
      q('.chip.c-iv','chip --iv border','borderTopColor','shape');q('.chip.c-dv','chip --dv border','borderTopColor','shape');
      q('.r-ivc>.tag','rule card tag --iv','color','text');q('.r-dvc>.tag','rule card tag --dv','color','text');q('.card.rule.r-ivc','rule card border --iv','borderTopColor','shape');q('.card.rule.r-dvc','rule card border --dv','borderTopColor','shape');
      q('.bins .pend .ent','pending entry dashed --line outline','borderTopColor','deco');q('.bins .pend .ent','pending entry text --ink','color','text');q('.bins .bin .ent','sorted entry text --ink','color','text');
      q('.cap,.caption','caption --muted','color','text');
      return [...new Set(o.map(x=>x.slide))]});

    const dom=[];for(const sid of slidesWith){const si=await p.evaluate(id=>Deck.slides.findIndex(S=>S.el?S.el.id===id:S.id===id),sid);
      const nf=await p.evaluate(i=>Deck.slides[i].frames.length,si);
      for(let f=0;f<nf;f++){await p.evaluate(([i,f])=>Deck.go(i,f),[si,f]);await p.waitForTimeout(450);
        const got=await p.evaluate(sid=>{const out=[];const vis=e=>{if(!e.getClientRects().length)return false;for(let x=e;x&&!x.classList.contains('slide');x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.99)return false}return true};
          for(const t of __T){if(t.done||t.slide!==sid||!vis(t.e))continue;t.done=1;const m=__eff(t.e,t.prop);out.push({name:t.name,slide:t.slide,text:t.text,kind:t.kind,fg:m.fg,bg:m.bg})}return out},sid);
        got.forEach(g=>{g.frame=(si+1)+'.'+f;dom.push(g)})}}
    const missed=await p.evaluate(()=>__T.filter(t=>!t.done).map(t=>t.name+' ('+t.slide+')'));missed.forEach(m=>lines.push('note: never visible: '+m));
    for(const d of dom)add('roles in the deck (DOM)',d.name+' ('+d.frame+(d.text?': "'+d.text+'"':'')+')',d.fg,d.bg,d.kind==='text'?4.5:3,d.kind==='deco'?{informative:true,note:'a card border in the shared --line, as every card\'s; the entry is its 40 px bold --ink text'}:undefined);
    // muted on the slide's surfaces
    for(const k of ['card','card2','slide'])add('roles (tokens)','--muted on --'+k,c.muted,c[k],4.5);
    add('roles (tokens)','the dashed control-group ring --ink on the panel',c.ink,P,3);
    // 3. the canvas chips on their fills; 4. the readings
    for(const r of ['iv','dv','muted','ink'])add('canvas chips','a --'+r+' chip text on its fill',c[r],c.chip[r],4.5);
    add('canvas chips','an --iv chip outline on the panel',c.iv,P,3);add('canvas chips','a --dv chip outline on the panel',c.dv,P,3);
    add('readings','readouts and readings --ink on the panel',c.ink,P,4.5);add('readings','a readout slot --ink on --card',c.ink,c.card,4.5);add('readings','the --iv label line on the panel',c.iv,P,4.5);add('readings','the --dv label line on the panel',c.dv,P,4.5);
    add('readings','labels and captions --muted on the panel',c.muted,P,4.5);add('readings','the thermometer strip #10201c on #ffffff','#10201c','#ffffff',4.5);add('readings','a bar --ink-mix edge --ink on the bar',c.ink,c.bar,3);
    // 5. the fixed real-world colors against the panel
    addShape('fixed colors vs the panel','a GHS diamond on the panel','#ffffff',c.ghsred,P,'its #d8231f border');add('fixed colors vs the panel','the GHS red border #d8231f on its white field',c.ghsred,'#ffffff',3);
    add('fixed colors vs the panel','the GHS black symbol #000000 on the white field','#000000','#ffffff',3);
    addShape('fixed colors vs the panel','an equipment sign on the panel',c.safe,c.safe,P,'(no edge; the --safe square)');add('fixed colors vs the panel','an equipment sign number #ffffff on --safe','#ffffff',c.safe,4.5);
    addShape('fixed colors vs the panel','a hazard sign on the panel',c.warnY,'#000000',P,'its black edge');add('fixed colors vs the panel','a hazard sign number #000000 on --warnY','#000000',c.warnY,4.5);
    add('fixed colors vs the panel','a scene marker --ink number on --card',c.ink,c.card,4.5);addShape('fixed colors vs the panel','a scene marker on the panel',c.card,c.ink,P,'its 3 px --ink edge');
    // 6. the atom discs with their ring
    addShape('atoms','an --atomA disc on the panel',c.atomA,c.ink,P,'its --ink edge');addShape('atoms','an --atomB disc on the panel',c.atomB,c.ink,P,'its --ink edge');
    add('atoms','--ink edge of an --atomA disc',c.ink,c.atomA,3);add('atoms','--ink ring of an --atomB disc',c.ink,c.atomB,3);add('atoms','--atomA against --atomB',c.atomA,c.atomB,1,{note:'told apart by the ring, not by tint'});
    add('atoms','a closed box --ink edge on its fill',c.ink,c.shut,3);addShape('atoms','a closed box on the panel',c.shut,c.ink,P,'its --ink edge');
    await p.close();
    // 7. the picked option: click a wrong option, then the right one, on slide 6's check (frame 6.6 = the check)
    const fr=await (async()=>{const q=await open('6.0');const r=await q.evaluate(async()=>{const vis=e=>e&&getComputedStyle(e).visibility!=='hidden'&&e.getClientRects().length>0;const o={check:null,done:[]};
      for(let s=0;s<Deck.slides.length;s++)for(let f=0;f<Deck.slides[s].frames.length;f++){Deck.go(s,f);const C=document.querySelector('.slide.current .check:not([data-mode="pick"])');if(!C||!vis(C))continue;
        if(C.classList.contains('done'))o.done.push((s+1)+'.'+f);else if(s===5&&o.check===null)o.check=f}Deck.go(0,0);return o});await q.close();return r})();
    T.answerFrames=fr.done;
    const ck=await open('6.'+fr.check);
    const pick=async(which)=>ck.evaluate(w=>{const C=document.querySelector('.slide.current .check:not([data-mode="pick"])');const o=[...C.querySelectorAll('.opt')];const right=o.find(x=>x.dataset.ok==='1');
      const el=w==='wrong'?o.find(x=>x.dataset.ok!=='1'):right;el.click();const res={letter:el.querySelector('b').textContent,cls:el.className,text:__eff(el,'color'),badge:__eff(el.querySelector('b'),'color'),mark:__eff(el,'borderTopColor')};
      const fb=C.querySelector('.fb');res.fb=fb?{text:fb.textContent.replace(/\s+/g,' ').trim().slice(0,60),...__eff(fb,'color')}:null;return res},which);
    const W=await pick('wrong');await ck.waitForTimeout(300);await ck.screenshot({path:path.join(path.dirname(outT),'pick-'+th+'-wrong.jpg'),type:'jpeg',quality:80});
    const Rt=await pick('right');await ck.waitForTimeout(300);await ck.screenshot({path:path.join(path.dirname(outT),'pick-'+th+'-right.jpg'),type:'jpeg',quality:80});
    T.pickInfo={frame:'6.'+fr.check,W,Rt};
    add('picked option','wrong pick ('+W.letter+', '+W.cls+'): text on --bad-soft',W.text.fg,W.text.bg,4.5);add('picked option','wrong pick: letter badge on --bad',W.badge.fg,W.badge.bg,4.5);add('picked option','wrong pick: --bad border on its surround',W.mark.fg,(await ck.evaluate(()=>__eff(document.querySelector('.slide.current .check'),'color').bg)),3);
    if(W.fb)add('picked option','wrong pick: feedback line ("'+W.fb.text+'")',W.fb.fg,W.fb.bg,4.5);
    add('picked option','right pick ('+Rt.letter+', '+Rt.cls+'): text on --ok-soft',Rt.text.fg,Rt.text.bg,4.5);add('picked option','right pick: letter badge on --ok',Rt.badge.fg,Rt.badge.bg,4.5);add('picked option','right pick: --ok border on its surround',Rt.mark.fg,(await ck.evaluate(()=>__eff(document.querySelector('.slide.current .check'),'color').bg)),3);
    if(Rt.fb)add('picked option','right pick: feedback line ("'+Rt.fb.text+'")',Rt.fb.fg,Rt.fb.bg,4.5);
    add('picked option','--bad mark on --bad-soft',c.bad,c['bad-soft'],3);add('picked option','--ok mark on --ok-soft',c.ok,c['ok-soft'],3);
    await ck.close();
    // Predict now (slide 4, pick mode): the picked option and the others at .4
    const pn=await open('4.0');const PN=await pn.evaluate(()=>{const C=document.querySelector('.slide.current .check[data-mode="pick"]');const o=[...C.querySelectorAll('.opt')];o[1].click();
      return {picked:__eff(o[1],'color'),badge:__eff(o[1].querySelector('b'),'color'),other:__eff(o[0],'color'),otherBadge:__eff(o[0].querySelector('b'),'color')}});
    add('picked option','Predict now: the picked option --slide on --accent',PN.picked.fg,PN.picked.bg,4.5);add('picked option','Predict now: the picked badge --accent on --slide',PN.badge.fg,PN.badge.bg,4.5);
    add('picked option','Predict now: an unpicked option at opacity .4, text',PN.other.fg,PN.other.bg,4.5,{informative:true});add('picked option','Predict now: an unpicked option at opacity .4, letter badge',PN.otherBadge.fg,PN.otherBadge.bg,3,{informative:true});
    await pn.close();
    // 8. the dimmed options of A3 (answer frames 11.5, 12.9, 16.11, 18.6) and every other answer frame's dimmed options
    for(const h of fr.done){const q=await open(h);
      const D=await q.evaluate(()=>{const C=document.querySelector('.slide.current .check.done');if(!C)return null;return [...C.querySelectorAll('.opt')].map(o=>({letter:o.querySelector('b').textContent,cls:o.className.replace('blk','').trim(),vis:getComputedStyle(o).visibility,text:__eff(o.querySelector('span')||o,'color'),badge:__eff(o.querySelector('b'),'color')}))});
      if(D)for(const d of D){if(/\bright\b|okmk/.test(d.cls)){add('answer frames','frame '+h+': the right option '+d.letter+', text',d.text.fg,d.text.bg,4.5);continue}
        add(['11.5','12.9','16.11','18.6'].includes(h)?'dimmed options (A3)':'dimmed options (other answer frames)','frame '+h+': dimmed option '+d.letter+' text (opacity '+d.text.op+')',d.text.fg,d.text.bg,4.5,{informative:true});add(['11.5','12.9','16.11','18.6'].includes(h)?'dimmed options (A3)':'dimmed options (other answer frames)','frame '+h+': dimmed option '+d.letter+' badge',d.badge.fg,d.badge.bg,3,{informative:true})}
      else lines.push('note: '+th+' '+h+' has no .check.done');await q.close()}
    await ctx.close();
  }
  await b.close();
  for(const th of ['light','dark']){const T=R[th];lines.push('','== '+th+' theme (panel '+T.tokens.panel+', card '+T.tokens.card+', card2 '+T.tokens.card2+', slide '+T.tokens.slide+')');const GR=[...new Set(T.pairs.map(x=>x.group))];
    for(const g of GR){lines.push('-- '+g);for(const x of T.pairs.filter(y=>y.group===g)){lines.push(`  ${x.informative?(x.pass?'ok  ':'info'):(x.pass?'PASS':'FAIL')}  ${x.ratio.toFixed(2).padStart(5)} : 1  (min ${x.min})  ${x.name}  [${x.fg} on ${x.bg}]${x.note?'  ('+x.note+')':''}`)}}}
  fs.writeFileSync(outT,lines.join('\n')+'\n');fs.writeFileSync(outJ,JSON.stringify(R,null,1));
  const fails=['light','dark'].flatMap(th=>R[th].pairs.filter(x=>!x.pass&&!x.informative).map(x=>th+': '+x.name+' '+x.ratio));console.log('pairs',R.light.pairs.length,R.dark.pairs.length,'fails',fails.length);fails.forEach(f=>console.log('  '+f));
})();
