// Lesson 9.2: the explicit zoom checks of brief 01 (C5), run by audits/zoom.js after its two generic checks. rec: one row per zoomed
// state {s, f, i, n, kind, label, id, mode, fill, …}; has(s,f,pred) and cnt(s,f,pred) look rows up. What each frame shows is read from
// the lesson's own slides.html (gen_slides.py's output): every Deck.frames list replayed as the runtime does (a block first named in a
// hide starts shown), each element visible when it and every block around it is shown. So the checks follow the deck as built:
// every animation host a zoom unit on every frame that shows it (its sub-units the parts each animation's units() names, each filling
// 0.6 or more); on a frame whose picture is covered, the cover's card (a card, a rule card, a table card, a Watch, a check that stands
// alone) a unit and no animation unit; each caption row and model caption under a picture; each word card; each table row; each check
// card; each routine prompt. Copied from parts/lessons/9-1/zoomchecks.js and adapted (9.2's counts).
const fs=require('fs'),path=require('path');
const HTML=fs.readFileSync(path.join(__dirname,'slides.html'),'utf8');
const VOID=new Set(['br','img','input','path','circle','rect','use','line','polygon','ellipse','meta','link','hr']);
function parse(html){const els=new Map(),stack=[];const re=/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;let m;
  while((m=re.exec(html))){const [,close,tag,attrs,self]=m;const t=tag.toLowerCase();
    if(close){for(let i=stack.length-1;i>=0;i--)if(stack[i].tag===t){stack.length=i;break}continue}
    const id=(/\sid="([^"]+)"/.exec(attrs)||[])[1],cls=(/\sclass="([^"]+)"/.exec(attrs)||[])[1]||'',db=(/\sdata-b="([^"]+)"/.exec(attrs)||[])[1];
    const node={tag:t,id,cls:cls.split(/\s+/),db,anc:stack.map(x=>x.id||x.db).filter(Boolean),ancCls:[].concat(...stack.map(x=>x.cls))};if(id)els.set(id,node);else if(db&&!els.has('db:'+db))els.set('db:'+db,node);
    if(!VOID.has(t)&&!self)stack.push(node)}
  return els}
const SL=[...HTML.matchAll(/<section class="slide ([^"]*)" id="(s\d\d)"[\s\S]*?<\/section>/g)].map(m=>{const html=m[0],fr=/Deck\.frames\('s\d\d',\[([\s\S]*?)\]\);<\/script>/.exec(html);
  // eslint-disable-next-line no-new-func
  const frames=Function('return ['+fr[1]+']')().map(f=>({show:[].concat(f.show||[]),hide:[].concat(f.hide||[]),stage:f.stage,cls:f.cls||{}}));
  return {n:+m[2].slice(1),cls:m[1],id:m[2],els:parse(html.replace(/<aside[\s\S]*?<\/aside>|<script[\s\S]*?<\/script>/g,'')),frames}});
function views(S){const init=new Map();S.frames.forEach(f=>{f.hide.forEach(n=>{if(!init.has(n))init.set(n,true)});f.show.forEach(n=>{if(!init.has(n))init.set(n,false)})});
  // the slide's own class set by a frame (cls {sNN: 'yd'}): slide 19's you-do mode hides its left column (css-92), the picture and its captions
  const out=[],vis=new Map(init);let sc='';S.frames.forEach(f=>{f.hide.forEach(n=>vis.set(n,false));f.show.forEach(n=>vis.set(n,true));if(S.id in f.cls)sc=f.cls[S.id];out.push({v:new Map(vis),sc})});
  return out.map(({v,sc})=>{const g=id=>{const e=S.els.get(id);if(!e)return false;if(sc==='yd'&&e.ancCls.includes('leftcol'))return false;return [id].concat(e.anc).every(a=>!v.has(a)||v.get(a))};g.st=v;return g})}
/* the rows of table t shown at a frame: a row revealed whole (tr data-b) counts once its block is shown */
const nrows=(t,vis)=>{const rows=(HTML.match(new RegExp('<table[^>]*id="'+t+'"[\\s\\S]*?</table>'))||[''])[0].split('<tbody>')[1]||'';
  return [...rows.matchAll(/<tr([\s>][^>]*)?>/g)].filter(m=>{const d=(/data-b="([^"]+)"/.exec(m[1]||'')||[])[1];return !d||!vis.st.has(d)||vis.st.get(d)}).length};
const ids=(S,pred)=>[...S.els.entries()].filter(([k,e])=>!k.startsWith('db:')&&pred(e)).map(([k])=>k);
module.exports=(rec,{has,cnt})=>{
  const unit=(s,f,id,kind)=>has(s,f,r=>r.id===id&&(!kind||r.kind===kind)&&r.fill>=.6);
  const R={hosts:[],covers:[],caps:[],mcaps:[],words:[],rows:[],checks:[],prompts:[]},bad={hosts:[],covers:[],caps:[],mcaps:[],words:[],rows:[],checks:[],prompts:[]};
  for(const S of SL){const V=views(S),hosts=ids(S,e=>e.cls.includes('sim')),covers=ids(S,e=>e.cls.includes('pcover')),caps=ids(S,e=>e.cls.includes('caprow')),
      mcaps=ids(S,e=>e.cls.includes('simcap')),words=ids(S,e=>e.cls.includes('wcard')),tbls=ids(S,e=>e.tag==='table'),checks=ids(S,e=>e.cls.includes('check')&&e.cls.includes('card')),
      prompts=S.cls.includes('t-routine')?ids(S,e=>e.cls.includes('prompt')&&e.cls.includes('card')):[];
    V.forEach((vis,f)=>{const s=S.n;
      hosts.filter(vis).forEach(h=>{R.hosts.push(s+'.'+f);if(!unit(s,f,h,'animation'))bad.hosts.push(s+'.'+f+' '+h)});
      covers.filter(vis).forEach(c=>{const inner=[...S.els.entries()].find(([k,e])=>!k.startsWith('db:')&&e.anc[e.anc.length-1]===c&&vis(k));if(!inner)return;
        if(hosts.some(vis))return;R.covers.push(s+'.'+f);const card=inner[0];
        /* a table cover (slides 6 and 10: a .tcol holding the page's table) zooms row by row: its visible rows stand for the card */
        const tcol=S.els.get(card).cls.includes('tcol'),rowsOK=tcol&&tbls.filter(t=>S.els.get(t).anc.includes(card)).every(t=>cnt(s,f,r=>r.kind==='row'&&r.id===t&&r.fill>=.6)===nrows(t,vis));
        if(!(tcol?rowsOK:unit(s,f,card))||has(s,f,r=>r.kind==='animation'||r.kind==='part'))bad.covers.push(s+'.'+f+' '+card)});
      caps.filter(vis).forEach(c=>{R.caps.push(s+'.'+f);if(!unit(s,f,c,'caprow'))bad.caps.push(s+'.'+f+' '+c)});
      mcaps.filter(vis).forEach(c=>{R.mcaps.push(s+'.'+f);const box=S.els.get(c).anc.find(a=>{const e=S.els.get(a);return e&&e.cls.includes('card')});
        if(!unit(s,f,c,'caption')&&!(box&&unit(s,f,box,'card')))bad.mcaps.push(s+'.'+f+' '+c)});
      words.filter(vis).forEach(w=>{R.words.push(s+'.'+f);if(!unit(s,f,w,'wcard'))bad.words.push(s+'.'+f+' '+w)});
      tbls.filter(vis).forEach(t=>{const nr=nrows(t,vis);
        R.rows.push(s+'.'+f);if(cnt(s,f,r=>r.kind==='row'&&r.id===t&&r.fill>=.6)!==nr)bad.rows.push(s+'.'+f+' '+t+' ('+nr+' rows)')});
      checks.filter(vis).forEach(c=>{R.checks.push(s+'.'+f);if(!unit(s,f,c,'check'))bad.checks.push(s+'.'+f+' '+c)});
      prompts.filter(vis).forEach(p=>{R.prompts.push(s+'.'+f);if(!has(s,f,r=>r.kind==='prompt'&&r.fill>=.6))bad.prompts.push(s+'.'+f+' '+p)})})}
  const L=k=>`${R[k].length} on ${new Set(R[k]).size} frames`+(bad[k].length?'; missing: '+bad[k].slice(0,12).join(', '):'');
  return [
    [`every animation host is a unit with fill 0.6 or more on every frame that shows it (${L('hosts')})`,R.hosts.length>=60&&!bad.hosts.length],
    ['every animation unit and sub-unit fills 0.6 or more',rec.filter(r=>r.kind==='animation'||r.kind==='part').every(r=>r.fill>=.6)],
    [`on every frame whose picture is covered, the cover's card is a unit and no animation unit is (${L('covers')})`,R.covers.length>=40&&!bad.covers.length],
    [`each caption row under a picture is a unit on its frame (${L('caps')})`,R.caps.length>=30&&!bad.caps.length],
    [`each model caption is a unit on its frame, or inside a card that is one (${L('mcaps')})`,R.mcaps.length>=30&&!bad.mcaps.length],
    [`slide 5: each of the five word cards is a unit on its frames (${L('words')})`,R.words.length>=5&&!bad.words.length],
    [`each table row is a unit (slides 6, 10, 11, 13, 14, 19; ${L('rows')})`,R.rows.length>=15&&!bad.rows.length],
    [`each check card, alone and answered, is a check unit (${L('checks')})`,R.checks.length>=28&&!bad.checks.length],
    [`each routine prompt is a unit (${L('prompts')})`,!bad.prompts.length]];
};
