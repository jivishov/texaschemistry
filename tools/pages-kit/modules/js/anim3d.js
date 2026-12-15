/* ===== Reactions as moving atoms, in the kit's 3D viewer: U2.anim3d =====
   Load it after view3d.js. A reaction scene is plain data: a fixed list of atoms, each with its element, and a list of key
   frames, each giving every atom's position (pm) and the bonds that exist at that moment. Atoms are never added, removed or
   changed between frames; only their positions and bonds change, so every frame holds exactly the atoms of the start.
     {aria, caption, atoms:[{el, r?, color?}], keys:[{p:[[x,y,z],...], b:[[i,j,order],...], say, lab:{atomIndex:text}, side:'LLMR…'}],
      view, scale:{len,unit}, fill, ground}
   Between two keys the atoms glide on eased straight paths; a bond present only in the earlier key shrinks away in the
   first part of the move, and a bond present only in the later key grows in the last part. U2.anim3d.reaction() builds the
   usual four keys (start, bonds broken, atoms moved, bonds formed) from reactant and product molecules and an atom map.
   U2.anim3d.mount(root, scene, opts) shows a scene in a U2.view3d viewer, with Play, Step back, Step forward and Start
   buttons, a sayBox for each step, and a tally of each element's atoms in the reactants and in the products. The viewer
   is posed through its handle's pose() method when it has one (one rebuild, then matrices only); without it each key is
   shown with set(), and the moves between keys are skipped. Frames are drawn only while something moves. With reduced
   motion the scene opens at its end state and the step buttons jump from key to key. opts.rows keeps room in the tally
   for that many elements, so a picker that swaps scenes with different elements keeps one height.
   The pure parts (frameAt, primsAt, tally, reaction, check) are tested in kit/tests/anim3d.test.mjs. ===== */
(function(){
const U2=window.U2=window.U2||{};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),norm=a=>{const l=len(a)||1;return mul(a,1/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
const ease=u=>u<=0?0:u>=1?1:u<.5?2*u*u:1-2*(1-u)*(1-u);
const clamp01=u=>Math.max(0,Math.min(1,u));
const V=()=>U2.view3d;
const bkey=b=>{const[i,j,o=1]=b;return(i<j?i+'-'+j:j+'-'+i)+'-'+o};

/* every bond that exists in any key, in a fixed order: [{i,j,o,key}] */
function bondsOf(scene){if(scene._bonds)return scene._bonds;const seen=new Map();
  scene.keys.forEach(k=>(k.b||[]).forEach(b=>{const key=bkey(b);if(!seen.has(key)){const[i,j,o=1]=b;seen.set(key,{i:Math.min(i,j),j:Math.max(i,j),o,key})}}));
  Object.defineProperty(scene,'_bonds',{value:[...seen.values()],enumerable:false});return scene._bonds}
const hasBond=(k,key)=>(k.b||[]).some(b=>bkey(b)===key);
/* the state at time t (0 .. keys.length-1): positions, and how far each bond is drawn (0 to 1) */
function frameAt(scene,t){const K=scene.keys,n=K.length-1;t=Math.max(0,Math.min(n,t));const k=Math.min(Math.floor(t),Math.max(0,n-1)),u=n?t-k:0;
  const A=K[k],B=K[Math.min(n,k+1)],e=ease(u);
  const p=scene.atoms.map((_,i)=>lerp(A.p[i],B.p[i],e));
  const f=bondsOf(scene).map(bd=>{const a=hasBond(A,bd.key),b=hasBond(B,bd.key);if(a&&b)return 1;if(a)return 1-ease(clamp01(u/.45));if(b)return ease(clamp01((u-.55)/.45));return 0});
  return{t,k,u,p,f}}
/* the prims for one frame; the list has the same length, kinds and sizes at every t, so a viewer can be posed in place */
function primsAt(scene,t,mode='ball'){const v=V(),fr=frameAt(scene,t),out=[];
  const rad=scene.atoms.map(a=>a.r?(mode==='space'?a.r:a.r*.42):v.radius(a.el,mode)),col=scene.atoms.map(a=>a.color||v.CPK[a.el]||'#c8c8c8');
  const near=Math.round(t),labs=(scene.keys[Math.max(0,Math.min(scene.keys.length-1,near))].lab)||{};
  scene.atoms.forEach((a,i)=>out.push({t:'sphere',p:fr.p[i],r:rad[i],color:col[i],mat:a.mat||'atom',atom:i,label:labs[i]}));
  if(mode!=='space')bondsOf(scene).forEach((bd,k)=>{const pa=fr.p[bd.i],pb=fr.p[bd.j],d=sub(pb,pa),L=len(d)||1,u=norm(d),f=fr.f[k];
    const r=bd.o===1?11:bd.o===2?7.5:6.5,gap=bd.o===2?17:19,offs=bd.o===1?[0]:bd.o===2?[-.5,.5]:[-1,0,1];
    const side=norm(cross(u,Math.abs(u[1])<.9?[0,1,0]:[1,0,0]));const m=add(pa,mul(d,(L+rad[bd.i]-rad[bd.j])/2/L));
    for(const o of offs){const s=mul(side,o*gap),A=add(pa,s),B=add(pb,s),M=add(m,s);
      /* a hidden stick has no length and sits at its atom's centre, inside the ball */
      out.push({t:'cyl',a:A,b:f>0?lerp(A,M,f):A,r,color:col[bd.i],mat:'atom',bond:k},{t:'cyl',a:B,b:f>0?lerp(B,M,f):B,r,color:col[bd.j],mat:'atom',bond:k})}});
  /* eight invisible corners of the box every key fits in, so the framing never changes during the reaction */
  anchors(scene,rad).forEach(p=>out.push({t:'sphere',p,r:0,color:'#000000',mat:'atom',noshadow:true}));
  return out}
function anchors(scene,rad){if(scene._anch)return scene._anch;let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];const R=Math.max(...rad);
  scene.keys.forEach(k=>k.p.forEach(p=>{for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],p[a]-R);hi[a]=Math.max(hi[a],p[a]+R)}}));
  const out=[];for(const x of[lo[0],hi[0]])for(const y of[lo[1],hi[1]])for(const z of[lo[2],hi[2]])out.push([x,y,z]);
  Object.defineProperty(scene,'_anch',{value:out,enumerable:false});return out}
/* where each atom is at a key: 'L' still in a reactant, 'R' already in a product, 'M' between. A key's side string wins. */
function sides(scene,k){const K=scene.keys,key=K[k];if(key.side)return[...key.side];const n=K.length-1;
  const nb=(kk,i)=>(kk.b||[]).filter(b=>b[0]===i||b[1]===i).map(bkey).sort().join();
  return scene.atoms.map((_,i)=>{const s0=nb(K[0],i),sN=nb(K[n],i),sk=nb(key,i);if(s0===sN)return k===n?'R':'L';if(sk===sN)return'R';if(sk===s0)return'L';return'M'})}
/* the tally at a key: rows [{el, L, M, R, total}] in order of first appearance */
function tally(scene,k){const s=sides(scene,k),rows=[],at={};scene.atoms.forEach((a,i)=>{if(!(a.el in at)){at[a.el]=rows.length;rows.push({el:a.el,L:0,M:0,R:0,total:0})}const r=rows[at[a.el]];r[s[i]]++;r.total++});return rows}
/* the scene's own check: every key places every atom, bonds join atoms that exist, and the elements never change */
function check(scene){const n=scene.atoms.length,errs=[];if(!scene.keys||scene.keys.length<2)errs.push('a scene needs at least two keys');
  (scene.keys||[]).forEach((k,ki)=>{if(!k.p||k.p.length!==n)errs.push(`key ${ki} places ${k.p?k.p.length:0} atoms, not ${n}`);
    (k.b||[]).forEach(b=>{if(!(b[0]>=0&&b[0]<n&&b[1]>=0&&b[1]<n&&b[0]!==b[1]))errs.push(`key ${ki} has a bond between atoms that do not exist: ${b}`)});
    if(k.side&&k.side.length!==n)errs.push(`key ${ki} gives a side for ${k.side.length} atoms, not ${n}`)});
  return{ok:!errs.length,errs}}

/* ---------- building a scene from molecules ----------
   react and prod: [{mol:{atoms:[{el,p}], bonds:[[i,j,o]]}, at:[x,y,z], ids:[global atom index for each of mol's atoms], spin?:deg}]
   Reactant instances number the atoms: an instance with no ids takes the next free numbers. Every product atom names the
   reactant atom it is (ids), so each atom keeps its identity; reaction() refuses a map that loses, repeats or changes an atom.
   Bonds kept from start to end (same two atoms, same order) stay drawn throughout. Returns a scene. */
function place(mol,at=[0,0,0],spin=0){const c=mol.atoms.reduce((s,a)=>add(s,a.p),[0,0,0]).map(v=>v/mol.atoms.length),r=spin*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
  return mol.atoms.map(a=>{const q=sub(a.p,c);return add([q[0]*cs+q[2]*sn,q[1],-q[0]*sn+q[2]*cs],at)})}
function reaction(o){const atoms=[],p0=[],b0=[];let next=0;
  o.react.forEach(m=>{const ids=m.ids||m.mol.atoms.map(()=>next++);m.ids=ids;next=Math.max(next,...ids.map(i=>i+1));const P=place(m.mol,m.at,m.spin);
    m.mol.atoms.forEach((a,k)=>{if(atoms[ids[k]])throw new Error('U2.anim3d: reactant atom '+ids[k]+' is used twice');atoms[ids[k]]={el:a.el,r:a.r,color:a.color};p0[ids[k]]=P[k]});
    (m.mol.bonds||[]).forEach(([i,j,ord=1])=>b0.push([ids[i],ids[j],ord]))});
  const n=atoms.length;if(atoms.some(a=>!a))throw new Error('U2.anim3d: the reactant atoms are not numbered 0 to '+(n-1));
  const p3=[],b3=[],used=new Set();
  o.prod.forEach(m=>{if(!m.ids||m.ids.length!==m.mol.atoms.length)throw new Error('U2.anim3d: every product atom needs an id');const P=place(m.mol,m.at,m.spin);
    m.mol.atoms.forEach((a,k)=>{const id=m.ids[k];if(!(id>=0&&id<n))throw new Error('U2.anim3d: product atom id '+id+' is not a reactant atom');
      if(used.has(id))throw new Error('U2.anim3d: atom '+id+' appears twice in the products');used.add(id);
      if(atoms[id].el!==a.el)throw new Error(`U2.anim3d: atom ${id} is ${atoms[id].el} in the reactants and ${a.el} in the products`);p3[id]=P[k]});
    (m.mol.bonds||[]).forEach(([i,j,ord=1])=>b3.push([m.ids[i],m.ids[j],ord]))});
  if(used.size!==n)throw new Error('U2.anim3d: '+(n-used.size)+' reactant atoms are missing from the products');
  const keep=b0.filter(b=>b3.some(c=>bkey(c)===bkey(b)));
  /* bonds broken: each reactant's atoms move a little apart about its own centre */
  const p1=p0.slice();o.react.forEach(m=>{const c=m.ids.reduce((s,i)=>add(s,p0[i]),[0,0,0]).map(v=>v/m.ids.length);m.ids.forEach(i=>{const brk=!b0.filter(b=>b[0]===i||b[1]===i).every(b=>keep.includes(b));if(brk)p1[i]=add(c,mul(sub(p0[i],c),o.apart||1.35))})});
  const p2=p3.map((q,i)=>{const pm=o.prod.find(m=>m.ids.includes(i));const c=pm.ids.reduce((s,k)=>add(s,p3[k]),[0,0,0]).map(v=>v/pm.ids.length);
    const formed=!b3.filter(b=>b[0]===i||b[1]===i).every(b=>keep.some(c2=>bkey(c2)===bkey(b)));return formed?add(c,mul(sub(q,c),o.apart||1.35)):q});
  const say=o.say||[];const lab=o.lab||[];
  const keys=[{p:p0,b:b0,say:say[0],lab:lab[0]},{p:p1,b:keep,say:say[1],lab:lab[1]},{p:p2,b:keep,say:say[2],lab:lab[2]},{p:p3,b:b3,say:say[3],lab:lab[3]}];
  return Object.assign({atoms,keys},o.scene||{})}
/* a label on one atom of each instance: [{at: instance index, atom: index in its mol, text}] -> {globalIndex:text} */
function labels(instances,list){const out={};list.forEach(l=>{const m=instances[l.at];out[m.ids?m.ids[l.atom||0]:l.atom]=l.text});return out}

/* ---------- the viewer ---------- */
const STY=`
.a3{display:flex;flex-direction:column;gap:.35em}
.a3 .a3row{display:flex;gap:.6em;align-items:stretch}
.a3 .a3view{flex:1 1 auto;min-width:0}
.a3 .a3side{flex:0 0 auto;display:flex;flex-direction:column;gap:.35em;min-width:9.5em}
.a3 table.a3t{border-collapse:collapse;font:600 .82em/1.3 var(--mono);margin:0}
.a3 .a3t th,.a3 .a3t td{padding:.12em .45em;text-align:center;border-bottom:1px solid var(--line)}
.a3 .a3t th{font:700 .78em/1.2 var(--body);color:var(--muted);text-transform:none}
.a3 .a3t td:first-child{text-align:left}
.a3 .a3t tr.even td{color:var(--ok)}
.a3 .a3t .tot{color:var(--muted)}
.a3 .a3t tr.pad td{border-bottom-color:transparent}
.a3 .a3k{font:600 .78em/1.2 var(--mono);color:var(--muted);margin:0 0 0 .4em}
.a3 .a3cap{font-size:.8em;color:var(--muted);margin:0}
.a3 .a3ctl{display:flex;flex-wrap:wrap;gap:.35em;align-items:center}
.a3 .a3ctl .btn{min-width:2.6em}
.a3 .a3ctl .a3play{min-width:5.4em}
.slide .a3 .a3t th{font-size:max(.78em,18px)}
.slide .a3 .a3k{font-size:max(.78em,18px)}
`;
let styled=false;const style=()=>{if(styled||typeof document==='undefined')return;styled=true;const s=document.createElement('style');s.id='u2anim3d';s.textContent=STY;document.head.append(s)};

function mount(root,scene,opts={}){style();if(root._a3)root._a3.destroy();const{el,btn,sayBox,REDUCED}=U2;
  const ck=check(scene);if(!ck.ok)throw new Error('U2.anim3d: '+ck.errs.join('; '));
  const n=scene.keys.length-1,ms=opts.ms||1500,hold=opts.hold||700;
  root.classList.add('a3');const row=el('div','a3row'),vbox=el('div','a3view'),side=el('div','a3side');row.append(vbox,side);root.append(row);
  const tb=el('table','a3t');tb.setAttribute('aria-label','Atoms of each element in the reactants and in the products');side.append(tb);
  const kl=el('p','a3k');
  const ctl=el('div','a3ctl'),play=btn('Play','btn primary a3play'),back=btn('◀','btn'),fwd=btn('▶','btn'),start=btn('Start','btn ghost');
  back.setAttribute('aria-label','Step back');fwd.setAttribute('aria-label','Step forward');back.title='Step back';fwd.title='Step forward';
  if(REDUCED)play.hidden=true;ctl.append(play,back,fwd,start,kl);
  const say=sayBox();const cap=el('p','a3cap',scene.caption||'A particle model: real reactions involve vastly more particles, and the motion shown is schematic, not the mechanism.');
  root.append(ctl,say,cap);
  let t=REDUCED||opts.at==='end'?n:0,tw=null,raf=null,playing=false;
  const model=tt=>Object.assign({aria:scene.aria,view:scene.view,scale:scene.scale,fill:scene.fill,ground:scene.ground,modes:false,labels:scene.labels},{prims:primsAt(scene,tt)});
  const v=V().mount(vbox,model(t),Object.assign({aspect:opts.aspect||.6,controls:opts.controls},opts.view3d||{}));
  const canPose=typeof v.pose==='function';
  function paint(){const k=Math.round(t),rows=tally(scene,k),mid=rows.some(r=>r.M);
    tb.innerHTML=`<thead><tr><th>Atom</th><th>Reactants</th>${mid?'<th>Moving</th>':''}<th>Products</th><th>Total</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.L===r.total||r.R===r.total?'even':''}"><td>${r.el}</td><td>${r.L}</td>${mid?`<td>${r.M}</td>`:''}<td>${r.R}</td><td class="tot">${r.total}</td></tr>`).join('')}${'<tr class="pad" aria-hidden="true"><td colspan="5">&nbsp;</td></tr>'.repeat(Math.max(0,(opts.rows||0)-rows.length))}</tbody>`;
    kl.textContent=`Step ${k} of ${n}`;const s=scene.keys[k].say;if(s)say.show(s);else say.hidden=true;
    back.disabled=t<=0&&!tw;fwd.disabled=t>=n&&!tw;play.textContent=playing?'Pause':t>=n?'Replay':'Play'}
  function show(tt,final){t=tt;if(canPose){if(!v.pose(primsAt(scene,t)))v.set(model(t),true)}else if(final)v.set(model(t),true);if(final)paint()}
  function frame(now){raf=null;if(!tw)return;if(tw.t0==null)tw.t0=now;const u=Math.min(1,(now-tw.t0)/tw.ms);const tt=tw.from+(tw.to-tw.from)*u;
    if(u>=1){tw=null;show(tt,true);if(playing){if(t>=n){playing=false;paint();opts.onEnd&&opts.onEnd()}else setTimeout(()=>{if(playing)go(Math.floor(t+1e-9)+1)},hold)}return}
    show(tt,false);raf=requestAnimationFrame(frame)}
  /* a move of no length (back pressed before a forward move has begun) lands at once: a tween of 0 ms would divide by 0 */
  function go(to){to=Math.max(0,Math.min(n,to));if(REDUCED||!canPose||opts.instant||to===t){tw=null;show(to,true);if(playing&&to<n)setTimeout(()=>{if(playing)go(to+1)},hold+ms);else if(playing){playing=false;paint()}return}
    tw={from:t,to,ms:ms*Math.abs(to-t),t0:null};const s=scene.keys[Math.round(to)].say;if(s)say.show(s);kl.textContent=`Step ${Math.round(to)} of ${n}`;
    if(!raf)raf=requestAnimationFrame(frame)}
  play.onclick=()=>{if(playing){playing=false;tw=null;show(Math.round(t),true);return}playing=true;if(t>=n)show(0,true);paint();go(Math.floor(t+1e-9)+1)};
  fwd.onclick=()=>{playing=false;const k=tw?Math.round(tw.to):Math.round(t);go(k+1);paint()};
  back.onclick=()=>{playing=false;const k=tw?Math.round(tw.to):Math.round(t);go(k-1);paint()};
  start.onclick=()=>{playing=false;tw=null;show(0,true)};
  paint();
  const api={root,viewer:v,scene,get t(){return t},get n(){return n},get playing(){return playing},get busy(){return!!tw||playing},canPose,
    seek(tt){playing=false;tw=null;show(Math.max(0,Math.min(n,tt)),true)},step(d){(d<0?back:fwd).onclick()},play(){if(!playing)play.onclick()},
    /* the view's frame loop outlives the view: its size and visibility observers and U2.kickAll still wake it, a camera move
       under way keeps it running, and fit() gives a canvas that has left the page a stand-in size of 300 by 180. A frame
       after release would render a scene that is gone. So the released canvas reports a size of 1 px, which the view's
       draw skips, and its loop leaves the list U2.kickAll wakes. */
    destroy(){playing=false;tw=null;if(raf)cancelAnimationFrame(raf);root._a3=null;
      for(const k of['clientWidth','clientHeight'])Object.defineProperty(v.c,k,{value:1,configurable:true});
      const i=(U2._loops||[]).indexOf(v.kick);if(i>=0)U2._loops.splice(i,1);v.destroy()}};
  root._a3=api;return api}

U2.anim3d={mount,frameAt,primsAt,tally,sides,check,reaction,place,labels,bondsOf,ease};
})();
