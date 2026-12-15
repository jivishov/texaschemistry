/* ===== Kit 3D viewer: U2.view3d =====
   Every 3D model goes through U2.view3d.mount(root, model, opts). The page has one hidden THREE.WebGLRenderer; each viewer
   keeps its own scene and camera, renders into it, and copies the picture into its ordinary kit canvas (from U2.shell) with
   drawImage in the same task, so fit, ptr, loop, the reading's squeeze and the QA tools all work and the page holds one
   WebGL context however many viewers it has. Without WebGL the same model is drawn from the same camera in Canvas 2D.

   A model is plain data:
     {aria, prims:[...], mol:{atoms:[{el,p,label,r,color}], bonds:[[i,j,order,{named}]]}, mode:'ball'|'space', modes:true,
      labels:[{p:[x,y,z], text}], view:{yaw, pitch, fov}, fill, ground:{y, size, step, grid}, scale:{len, unit}}
   Lengths are in one unit per model (pm for particles, mm for bench scenes). Prims:
     {t:'sphere', p, r}  {t:'cyl', a, b, r}  {t:'box', p, s:[w,h,d], ry}  {t:'lathe', p, pts:[[r,y],...]}  {t:'line', segs:[[a,b],...]}
   each with mat (a name in MATS) and an optional color; nofit:true leaves a prim (a bench top) out of the framing.
   U2.view3d.math holds the pure parts (start direction, projection, framing, the atom-overlap measure, bond angles to the
   line of sight, two-dimensional label separation); kit/tests/view3d.test.mjs tests them. The handle's pose(prims) moves the
   prims of the model on show without a rebuild (added for U2.anim3d, Unit 6). */
(function(){
const U2=window.U2=window.U2||{};
const D2R=Math.PI/180,R2D=180/Math.PI;
const PITCH=[-10,85],ZOOM=[.6,2],FOV=35,FILL=.7,MAXSPIN=6;

/* ---------- element data: CPK colors, van der Waals radii (Alvarez 2013) and covalent radii (Cordero 2008), pm ---------- */
const CPK={H:'#e8e8e8',C:'#404040',N:'#3050f8',O:'#ff3020',F:'#7fe04f',Cl:'#35c635',B:'#ffb5b5',S:'#ffce1a',P:'#ff8000',Na:'#ab5cf2',
  Mg:'#8aff00',Cu:'#c88033',Br:'#a62929',I:'#940094',K:'#8f40d4',Ca:'#3dff00',Si:'#f0c8a0',Al:'#bfa6a6',Fe:'#e06633',Zn:'#7d80b0',Ag:'#c0c0c0',Ni:'#50d050'};
const VDW={H:120,C:177,N:166,O:150,F:146,Cl:182,B:191,S:189,P:190,Si:219,Br:186,I:204,Na:250,Mg:251,K:273,Ca:262,Al:225,Fe:244,Cu:238,Zn:239,Ag:253,Ni:240};
const COV={H:31,C:76,N:71,O:66,F:57,Cl:102,B:84,S:105,P:107,Si:111,Br:120,I:139,Na:166,Mg:141,K:203,Ca:176,Al:121,Fe:132,Cu:132,Zn:122,Ag:145,Ni:124};
/* ball-and-stick radius as Unit 4 draws it; space-filling uses the van der Waals radius */
const radius=(el,mode)=>mode==='space'?(VDW[el]||180):((VDW[el]||180)*.14+(COV[el]||100)*.2);

/* ---------- vector helpers ---------- */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),norm=a=>{const l=len(a)||1;return mul(a,1/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

/* ---------- pure camera maths ---------- */
/* unit vector from the target to the camera: yaw turns about the vertical axis from +z toward +x, pitch is the height above
   the horizontal plane (the camera looks down at the model when pitch > 0) */
function dir(yaw,pitch){const y=yaw*D2R,p=pitch*D2R;return[Math.cos(p)*Math.sin(y),Math.sin(p),Math.cos(p)*Math.cos(y)]}
function camera(target,yaw,pitch,dist,fov=FOV){const d=dir(yaw,pitch),pos=add(target,mul(d,dist)),f=mul(d,-1);
  const right=norm(cross(f,[0,1,0])),up=cross(right,f);return{pos,target,f,right,up,fov,t:Math.tan(fov*D2R/2)}}
/* a point -> screen pixels in a W x H box, with its depth and the pixel radius of a sphere of world radius r there */
function project(q,cam,W,H,r=0){const v=sub(q,cam.pos),z=dot(v,cam.f),s=(H/2)/(Math.max(z,1e-9)*cam.t);
  return{x:W/2+dot(v,cam.right)*s,y:H/2-dot(v,cam.up)*s,z,r:r*s}}
/* the points that bound a model, each {p, r} */
function bounds(prims){const out=[];for(const q of prims){if(q.nofit)continue;
  if(q.t==='sphere')out.push({p:q.p,r:q.r});
  else if(q.t==='cyl'){out.push({p:q.a,r:q.r},{p:q.b,r:q.r})}
  else if(q.t==='box'){const[w,h,d]=q.s,c=Math.cos((q.ry||0)*D2R),s=Math.sin((q.ry||0)*D2R);
    for(const i of[-1,1])for(const j of[-1,1])for(const k of[-1,1]){const x=i*w/2,z=k*d/2;out.push({p:[q.p[0]+x*c+z*s,q.p[1]+j*h/2,q.p[2]-x*s+z*c],r:0})}}
  else if(q.t==='lathe'){const rm=Math.max(...q.pts.map(v=>v[0])),ys=q.pts.map(v=>v[1]);
    for(const y of[Math.min(...ys),Math.max(...ys)])for(const a of[0,1,2,3,4,5,6,7]){const t=a*Math.PI/4;out.push({p:[q.p[0]+rm*Math.cos(t),q.p[1]+y,q.p[2]+rm*Math.sin(t)],r:0})}}
  else if(q.t==='line')q.segs.forEach(s=>out.push({p:s[0],r:0},{p:s[1],r:0}))}
  return out}
function extent(pts,cam,W,H){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const b of pts){const s=project(b.p,cam,W,H,b.r);
  x0=Math.min(x0,s.x-s.r);x1=Math.max(x1,s.x+s.r);y0=Math.min(y0,s.y-s.r);y1=Math.max(y1,s.y+s.r)}
  return{x0,x1,y0,y1,fill:Math.max((x1-x0)/W,(y1-y0)/H)}}
/* framing: place the camera so the model's projected box fills `fill` of the box in its limiting direction, centred.
   Binary search on the distance (the fill falls as the camera backs away), then shift the target to centre the box. */
function frame(pts,W,H,view={}){const yaw=view.yaw??30,pitch=view.pitch??30,fov=view.fov||FOV,fill=view.fill||FILL;
  if(!pts.length)return{target:[0,0,0],dist:1000,yaw,pitch,fov};
  let c=[0,0,0];pts.forEach(b=>{c=add(c,b.p)});c=mul(c,1/pts.length);
  let R=0;pts.forEach(b=>{R=Math.max(R,len(sub(b.p,c))+b.r)});R=R||1;
  let target=c,dist=R*3;
  for(let pass=0;pass<3;pass++){let lo=R*.2,hi=R*200;
    for(let i=0;i<50;i++){const m=Math.sqrt(lo*hi);if(extent(pts,camera(target,yaw,pitch,m,fov),W,H).fill>fill)lo=m;else hi=m}
    dist=Math.sqrt(lo*hi);const cam=camera(target,yaw,pitch,dist,fov),e=extent(pts,cam,W,H),k=dist*cam.t/(H/2);
    target=add(target,add(mul(cam.right,((e.x0+e.x1)/2-W/2)*k),mul(cam.up,-((e.y0+e.y1)/2-H/2)*k)))}
  return{target,dist,yaw,pitch,fov,R}}
/* the share of one disc covered by another: lens area over the far disc's area */
function lens(d,r1,r2){if(d>=r1+r2)return 0;if(d<=Math.abs(r1-r2))return Math.PI*Math.min(r1,r2)**2;
  const a=r1*r1*Math.acos((d*d+r1*r1-r2*r2)/(2*d*r1)),b=r2*r2*Math.acos((d*d+r2*r2-r1*r1)/(2*d*r2));
  return a+b-.5*Math.sqrt((-d+r1+r2)*(d+r1-r2)*(d-r1+r2)*(d+r1+r2))}
/* discs {x,y,r,z}: the worst share of any atom's disc hidden by a single nearer atom, and which pair */
function overlap(discs){let worst=0,pair=null;for(let i=0;i<discs.length;i++)for(let j=0;j<discs.length;j++){if(i===j)continue;
  const n=discs[i],f=discs[j];if(n.z>=f.z)continue;const s=lens(Math.hypot(n.x-f.x,n.y-f.y),n.r,f.r)/(Math.PI*f.r*f.r);
  if(s>worst){worst=s;pair=[i,j]}}return{worst,pair}}
/* the angle in degrees between a bond and the line of sight to its middle: 0 means seen end-on */
function bondAngle(a,b,cam){const m=mul(add(a,b),.5),u=norm(sub(b,a)),v=norm(sub(m,cam.pos));return Math.acos(Math.min(1,Math.abs(dot(u,v))))*R2D}
/* labels {x,y,w,h} (wanted centres), placed one at a time in order: each takes the nearest free spot to where it wants to
   be, searched on rings around that point, inside W x H and clear of the labels already placed by `gap`. Returns how many
   labels found no free spot (they keep their wanted place, clamped into the box). */
function layout2d(items,W,H,gap=4){const placed=[];let left=0;
  const inside=(x,y,it)=>x-it.w/2>=2&&x+it.w/2<=W-2&&y-it.h/2>=2&&y+it.h/2<=H-2;
  const free=(x,y,it)=>placed.every(o=>Math.abs(x-o.x)>=(it.w+o.w)/2+gap||Math.abs(y-o.y)>=(it.h+o.h)/2+gap);
  for(const it of items){it.x0=it.x;it.y0=it.y;let best=null;
    for(let rad=0;rad<=Math.max(W,H)&&!best;rad+=4){const n=rad?Math.max(8,Math.round(rad*Math.PI/4)):1;
      for(let i=0;i<n;i++){const t=i/n*Math.PI*2,x=it.x0+rad*Math.cos(t),y=it.y0+rad*Math.sin(t)*.6;
        if(inside(x,y,it)&&free(x,y,it)){const d=Math.hypot(x-it.x0,y-it.y0);if(!best||d<best.d)best={x,y,d}}}}
    if(best){it.x=best.x;it.y=best.y}else{left++;it.x=Math.min(Math.max(it.x0,it.w/2+2),W-it.w/2-2);it.y=Math.min(Math.max(it.y0,it.h/2+2),H-it.h/2-2)}
    placed.push(it)}
  return left}

/* ---------- models: molecules and crystals become prims ---------- */
/* an atom keeps its index in .atom; a bond's sticks share .bond. Double and triple bonds are two or three thinner sticks,
   offset in the plane of a neighbouring atom when there is one, so they stay visible from the start view. */
function molecule(mol,mode='ball'){const out=[],A=mol.atoms;
  A.forEach((a,i)=>out.push({t:'sphere',p:a.p,r:a.r?(mode==='space'?a.r:a.r*.42):radius(a.el,mode),color:a.color||CPK[a.el]||'#c8c8c8',mat:a.mat||'atom',atom:i,label:a.label}));
  if(mode==='space')return out;
  (mol.bonds||[]).forEach((b,k)=>{const[i,j,o=1]=b,pa=A[i].p,pb=A[j].p,u=norm(sub(pb,pa));
    let side=null;for(const[x,y]of(mol.bonds||[]).map(q=>[q[0],q[1]])){const n=x===i&&y!==j?y:y===i&&x!==j?x:x===j&&y!==i?y:y===j&&x!==i?x:-1;
      if(n>=0){const w=sub(A[n].p,pa),pr=sub(w,mul(u,dot(w,u)));if(len(pr)>1){side=norm(pr);break}}}
    if(!side){const t=Math.abs(u[1])<.9?[0,1,0]:[1,0,0];side=norm(cross(u,t))}
    const r=o===1?11:o===2?7.5:6.5,gapw=o===2?17:19,offs=o===1?[0]:o===2?[-.5,.5]:[-1,0,1];
    const ra=out[i].r,rb=out[j].r,m=add(pa,mul(sub(pb,pa),(len(sub(pb,pa))+ra-rb)/2/len(sub(pb,pa))));
    for(const f of offs){const d=mul(side,f*gapw);
      out.push({t:'cyl',a:add(pa,d),b:add(m,d),r,color:out[i].color,mat:'atom',bond:k},{t:'cyl',a:add(m,d),b:add(pb,d),r,color:out[j].color,mat:'atom',bond:k})}});
  return out}
/* a crystal block: basis [[el, fx, fy, fz, r?]], n cells along each edge, cell edge a. Atoms on the far faces are kept so
   the block is whole. Cell edges are lines at the true lattice constant. */
function lattice({a,basis,n=[1,1,1],cell=[0,0,0],mode='ball',r={},color={},mat={}}){const out=[],seen=new Set(),E=1e-6;
  for(let i=-1;i<=n[0];i++)for(let j=-1;j<=n[1];j++)for(let k=-1;k<=n[2];k++)for(const[el,fx,fy,fz]of basis){const x=i+fx,y=j+fy,z=k+fz;
    if(x<-E||y<-E||z<-E||x>n[0]+E||y>n[1]+E||z>n[2]+E)continue;const key=[x,y,z].map(v=>v.toFixed(4)).join();if(seen.has(key))continue;seen.add(key);
    const rr=r[el]?(mode==='space'?r[el]:r[el]*.42):radius(el,mode);
    out.push({t:'sphere',p:[(x-n[0]/2)*a,(y-n[1]/2)*a,(z-n[2]/2)*a],r:rr,color:color[el]||CPK[el]||'#c8c8c8',mat:mat[el]||'atom',el})}
  const segs=[],[ci,cj,ck]=cell,o=[(ci-n[0]/2)*a,(cj-n[1]/2)*a,(ck-n[2]/2)*a];
  for(const[u,v,w]of[[1,0,0],[0,1,0],[0,0,1]])for(const s of[0,1])for(const t of[0,1]){
    const p0=u?[0,s,t]:v?[s,0,t]:[s,t,0];const p1=add(p0,[u,v,w]);segs.push([add(o,mul(p0,a)),add(o,mul(p1,a))])}
  out.push({t:'line',segs,color:'ink',nofit:true});return out}
/* prims for a model in a mode */
function primsOf(model,mode){return[...(model.mol?molecule(model.mol,mode):[]),...(typeof model.prims==='function'?model.prims(mode):model.prims||[])]}
/* the start-view checks a test asserts: the worst disc overlap, the smallest angle between a named bond (or any bond) and the
   line of sight, and the fill, all in a W x H box */
function check(model,W=640,H=400){const prims=primsOf(model,'ball'),fr=frame(bounds(prims),W,H,Object.assign({fill:model.fill},model.view)),
  cam=camera(fr.target,fr.yaw,fr.pitch,fr.dist,fr.fov),atoms=prims.filter(q=>q.t==='sphere'&&q.atom!=null),
  discs=atoms.map(q=>project(q.p,cam,W,H,q.r));let minAll=90,minNamed=90;
  if(model.mol)(model.mol.bonds||[]).forEach(b=>{const g=bondAngle(model.mol.atoms[b[0]].p,model.mol.atoms[b[1]].p,cam);minAll=Math.min(minAll,g);if(b[3]&&b[3].named)minNamed=Math.min(minNamed,g)});
  return{overlap:overlap(discs).worst,minBond:minAll,minNamed,fill:extent(bounds(prims),cam,W,H).fill,cam}}

/* ---------- CSS (injected once; no kit CSS file changes) ---------- */
const STY=`
.v3 .cv canvas:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.v3labs{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.v3lab{position:absolute;left:0;top:0;padding:.08em .4em;border-radius:6px;background:color-mix(in srgb,var(--paper) 90%,transparent);border:1px solid var(--line);font:600 .78em/1.25 var(--body);white-space:nowrap;color:var(--ink);will-change:transform}
.v3lab.back{opacity:.55}
.v3scale{position:absolute;left:.7em;bottom:.55em;font:600 .7em/1 var(--mono);color:var(--muted);display:flex;flex-direction:column;align-items:flex-start;gap:.25em;pointer-events:none}
.v3scale i{display:block;height:.42em;border:2px solid currentColor;border-top:0}
.v3 .ctl .v3z{min-width:2.4em;font-family:var(--mono)}
.v3note{font-size:.82em;color:var(--muted);margin:0}
`;
let styled=false;const style=()=>{if(styled||typeof document==='undefined')return;styled=true;const s=document.createElement('style');s.id='u2view3d';s.textContent=STY;document.head.append(s)};

/* ---------- the one renderer ---------- */
let GL=null;
function gl(){if(GL!==null)return GL;GL=false;
  try{if(window.U2NOGL||typeof THREE==='undefined')return GL;const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
    r.setPixelRatio(1);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
    const pm=new T.PMREMGenerator(r),env=pm.fromScene(new T.RoomEnvironment(),.04).texture;pm.dispose();
    GL={T,r,env,w:0,h:0}}catch(e){GL=false}
  return GL}

/* physically based materials by name; a prim's color overrides the base color */
const MATS={
  atom:{phys:1,roughness:.34,metalness:0,clearcoat:.3,clearcoatRoughness:.3},
  plastic:{roughness:.5,metalness:0},
  matte:{roughness:.9,metalness:0},
  paper:{color:'#e6dcc3',roughness:.92,metalness:0},
  wood:{color:'#b48a5c',roughness:.72,metalness:0},
  bench:{color:'#5d6670',roughness:.8,metalness:0},
  copper:{color:'#f2a77e',roughness:.32,metalness:1},
  aluminum:{color:'#d3d6da',roughness:.34,metalness:1},
  nickel:{color:'#c9c7c1',roughness:.3,metalness:1},
  steel:{color:'#b7bbc0',roughness:.38,metalness:1},
  brass:{color:'#caa24c',roughness:.34,metalness:1},
  silicon:{color:'#8d96a1',roughness:.08,metalness:.92},
  magnesium:{color:'#c6c9cc',roughness:.3,metalness:1},
  porcelain:{phys:1,color:'#f2efe8',roughness:.22,metalness:0,clearcoat:.6},
  salt:{phys:1,color:'#f3f3f0',roughness:.35,metalness:0,transmission:.35,thickness:20,ior:1.54},
  sugar:{color:'#f8f6f1',roughness:.75,metalness:0},
  powder:{color:'#f4f3ef',roughness:.97,metalness:0},
  glass:{phys:1,color:'#ffffff',roughness:.04,metalness:0,transmission:1,thickness:4,ior:1.5},
  water:{phys:1,color:'#d9ecf4',roughness:.03,metalness:0,transmission:1,thickness:30,ior:1.333},
  diamond:{phys:1,color:'#ffffff',roughness:0,metalness:0,transmission:1,thickness:6,ior:2.417,dispersion:5,specularIntensity:1},
  bluexl:{phys:1,color:'#2f6fd6',roughness:.25,metalness:0,transmission:.35,thickness:8,ior:1.52},
  flame:{basic:1,color:'#7fb2ff',transparent:true,opacity:.55},
  glow:{basic:1,color:'#ff9a3c',transparent:true,opacity:.85},
  rubber:{color:'#2f3337',roughness:.85,metalness:0},
};

/* ---------- the viewer ---------- */
function mount(root,model,opts={}){style();if(root._v3)root._v3.destroy();
  const{el,btn,shell,loop,fit,ptr,css,REDUCED}=U2;
  const aria=()=>(model.aria||'A 3D model')+'. Drag, or use the arrow keys, to turn it; plus and minus zoom; Home resets the view.';
  root.classList.add('v3');const{cv,c}=shell(root,opts.aspect||.62,aria());c.tabIndex=0;
  const labs=el('div','v3labs');labs.setAttribute('aria-hidden','true');const bar=el('div','v3scale');bar.setAttribute('aria-hidden','true');cv.append(labs,bar);
  const ctl=el('div','ctl');let mode=model.mode||'ball',segm=null;
  const hasModes=()=>model.mol&&model.modes!==false;
  if(opts.controls!==false){
    segm=U2.seg(['Ball and stick','Space filling'],i=>{stop();mode=i?'space':'ball';rebuild();kick()},mode==='space'?1:0);
    const zo=btn('−','btn v3z'),zi=btn('+','btn v3z'),rs=btn('Reset view');zo.setAttribute('aria-label','Zoom out');zi.setAttribute('aria-label','Zoom in');
    zo.onclick=()=>{stop();zoom(1.18)};zi.onclick=()=>{stop();zoom(1/1.18)};rs.onclick=()=>{stop();reset()};
    ctl.append(segm,zo,zi,rs);(opts.ctlInto||root).append(ctl)}
  const note=el('p','v3note','The interactive 3D view is not available on this device, so this is a flat drawing of the same model.');note.hidden=true;root.append(note);
  if(segm)segm.hidden=!hasModes();

  /* view state: yaw and pitch in degrees, k = distance / start distance */
  const st={yaw:0,pitch:30,k:1,tw:null,spin:0,fr:null,frKey:''};
  const startView=()=>{const v=model.view||{};st.yaw=v.yaw??30;st.pitch=v.pitch??30;st.k=v.k||1};startView();
  const spinRate=Math.min(MAXSPIN,Math.max(0,opts.spin||0));
  const qa=()=>!!(window.U2QA||(typeof navigator!=='undefined'&&navigator.webdriver));
  st.spin=REDUCED||qa()?0:spinRate;
  function stop(){st.spin=0;st.tw=null}

  /* Three objects for the current model; geometry and material caches live as long as the viewer */
  const geo=new Map(),mats=new Map();let G=gl(),scene=null,prims=[],group=null,ground=null,gridMat=null,shadowMat=null,key=null,lineMats=[];
  function M(name,color){const k=name+'|'+(color||'');if(mats.has(k))return mats.get(k);const T=G.T,d=Object.assign({},MATS[name]||MATS.plastic);
    const isPhys=d.phys,isBasic=d.basic;delete d.phys;delete d.basic;if(color)d.color=color;
    const m=isBasic?new T.MeshBasicMaterial(d):isPhys?new T.MeshPhysicalMaterial(d):new T.MeshStandardMaterial(d);mats.set(k,m);return m}
  function geom(k,make){if(!geo.has(k))geo.set(k,make());return geo.get(k)}
  function rebuild(){prims=primsOf(model,hasModes()?mode:'ball');st.frKey='';if(!G)return;const T=G.T;
    if(!scene){scene=new T.Scene();scene.environment=G.env;scene.environmentIntensity=.75;
      scene.add(new T.HemisphereLight(0xffffff,0x9a8f7c,.45));key=new T.DirectionalLight(0xffffff,2.3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
      scene.add(key,key.target);shadowMat=new T.ShadowMaterial({opacity:.3});gridMat=new T.LineBasicMaterial({transparent:true,opacity:.6})}
    if(group){scene.remove(group);group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}
    group=new T.Group();scene.add(group);lineMats.length=0;
    const many=prims.filter(q=>q.t==='sphere').length>160,sg=many?[18,12]:[36,24];
    /* repeated spheres and sticks become InstancedMesh, grouped by size, material and color */
    const bins=new Map();for(const q of prims){if(q.t==='sphere'||q.t==='cyl'){const k=q.t+'|'+q.r.toFixed(2)+'|'+(q.mat||'atom')+'|'+(q.color||'');if(!bins.has(k))bins.set(k,[]);bins.get(k).push(q)}}
    const o3=new T.Object3D(),Y=new T.Vector3(0,1,0);
    for(const[k,list]of bins){const q0=list[0],mat=M(q0.mat||'atom',q0.color);
      const g=q0.t==='sphere'?geom('s'+sg,()=>new T.SphereGeometry(1,sg[0],sg[1])):geom('c',()=>new T.CylinderGeometry(1,1,1,20,1));
      const place=q=>{if(q.t==='sphere'){o3.position.set(...q.p);o3.quaternion.identity();o3.scale.setScalar(q.r)}
        else{const a=new T.Vector3(...q.a),b=new T.Vector3(...q.b),d=b.clone().sub(a),l=d.length();o3.position.copy(a).addScaledVector(d,.5);
          o3.quaternion.setFromUnitVectors(Y,d.normalize());o3.scale.set(q.r,l,q.r)}o3.updateMatrix()};
      if(list.length<4){for(const q of list){place(q);const m=new T.Mesh(g,mat);m.matrixAutoUpdate=false;m.matrix.copy(o3.matrix);m.castShadow=m.receiveShadow=!q.noshadow;group.add(m)}}
      else{const im=new T.InstancedMesh(g,mat,list.length);list.forEach((q,i)=>{place(q);im.setMatrixAt(i,o3.matrix)});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();group.add(im)}}
    for(const q of prims){let m=null;
      if(q.t==='box'){m=new T.Mesh(geom('b',()=>new T.BoxGeometry(1,1,1)),M(q.mat||'plastic',q.color));m.scale.set(...q.s);m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}
      else if(q.t==='lathe'){const kk='l'+JSON.stringify(q.pts);m=new T.Mesh(geom(kk,()=>new T.LatheGeometry(q.pts.map(v=>new T.Vector2(v[0],v[1])),q.seg||64)),M(q.mat||'plastic',q.color));
        m.position.set(...q.p);if(q.side2)m.material.side=T.DoubleSide}
      else if(q.t==='line'){const pos=[];q.segs.forEach(s=>pos.push(...s[0],...s[1]));const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        const lm=new T.LineBasicMaterial({transparent:true,opacity:q.opacity||.85});lm._tok=q.color||'ink';lineMats.push(lm);m=new T.LineSegments(bg,lm);m._own=true}
      if(m){if(q.t!=='line'){m.castShadow=!q.noshadow;m.receiveShadow=true}group.add(m)}}
    /* ground: a shadow catcher and a faint grid under the model */
    if(ground){scene.remove(ground);ground.traverse(o=>{if(o.geometry&&o._own)o.geometry.dispose()})}
    ground=new T.Group();const pts=bounds(prims);const gd=model.ground||{};
    let ymin=1e9,R=0,cx=0,cz=0;pts.forEach(b=>{ymin=Math.min(ymin,b.p[1]-b.r);cx+=b.p[0];cz+=b.p[2]});cx/=pts.length||1;cz/=pts.length||1;
    pts.forEach(b=>{R=Math.max(R,Math.hypot(b.p[0]-cx,b.p[2]-cz)+b.r)});R=R||100;
    const gy=gd.y??ymin,size=gd.size||R*6,step=gd.step||niceStep(size/14);
    if(gd.kind!=='none'){const pl=new T.Mesh(geom('p',()=>new T.PlaneGeometry(1,1)),shadowMat);pl.scale.set(size,size,1);pl.rotation.x=-Math.PI/2;pl.position.set(cx,gy+.001*R,cz);pl.receiveShadow=true;ground.add(pl);
      if(gd.grid!==false){const pos=[],h=Math.floor(size/2/step)*step;for(let v=-h;v<=h+1e-9;v+=step){pos.push(cx-h,gy,cz+v,cx+h,gy,cz+v,cx+v,gy,cz-h,cx+v,gy,cz+h)}
        const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));const gl2=new T.LineSegments(bg,gridMat);gl2._own=true;ground.add(gl2)}}
    scene.add(ground);
    /* key light from the upper left of the start view; its shadow camera covers the whole scene */
    const v0=model.view||{},cam0=camera([cx,gy,cz],v0.yaw??30,v0.pitch??30,1),Rs=Math.max(R,...pts.map(b=>b.p[1]-gy+b.r))*1.25;
    const ld=norm(add(add(mul(cam0.right,-.75),[0,1.25,0]),mul(cam0.f,-.45)));key.position.set(...add([cx,gy,cz],mul(ld,Rs*3)));key.target.position.set(cx,gy,cz);
    Object.assign(key.shadow.camera,{left:-Rs,right:Rs,top:Rs,bottom:-Rs,near:Rs*.5,far:Rs*6});key.shadow.camera.updateProjectionMatrix();
    key.shadow.bias=-.0004;key.shadow.normalBias=Rs*.002;key.shadow.radius=4}
  function niceStep(x){const p=Math.pow(10,Math.floor(Math.log10(x))),m=x/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p}

  /* framing is recomputed when the box's shape or the model changes */
  function framing(W,H){const key2=(W/H).toFixed(3)+'|'+mode;if(st.frKey!==key2||!st.fr){st.fr=frame(bounds(prims),W,H,Object.assign({fill:model.fill??opts.fill},model.view));st.frKey=key2}return st.fr}
  function cameraNow(W,H){const fr=framing(W,H);return camera(fr.target,st.yaw,st.pitch,fr.dist*st.k,fr.fov)}
  function zoom(f){st.k=Math.min(ZOOM[1],Math.max(ZOOM[0],st.k*f));kick()}
  function reset(){const v=model.view||{};tween({yaw:v.yaw??30,pitch:v.pitch??30,k:v.k||1},REDUCED?0:450)}
  function tween(to,ms){if(!ms){Object.assign(st,to);st.tw=null;kick();return}st.tw={from:{yaw:st.yaw,pitch:st.pitch,k:st.k},to,t:0,ms};kick()}

  /* labels: HTML chips placed from projected positions, moved apart in two dimensions, back ones dimmed */
  const chips=[];
  function labelsOf(){const out=[];prims.forEach(q=>{if(q.label)out.push({p:q.p,text:q.label,r:q.r,dim:true})});(model.labels||[]).forEach(l=>out.push({p:l.p,text:l.text,r:l.r||0,dim:!!l.dim}));return out}
  function placeLabels(cam,W,H,x){const L=labelsOf();while(chips.length<L.length){const ch=el('span','v3lab');labs.append(ch);chips.push(ch)}
    chips.forEach((ch,i)=>{ch.hidden=i>=L.length});if(!L.length)return;
    const dc=dot(sub(cam.target,cam.pos),cam.f),items=L.map((l,i)=>{const ch=chips[i];if(ch._t!==l.text){ch.innerHTML=l.text;ch._t=l.text}
      const s=project(l.p,cam,W,H,l.r),w=ch.offsetWidth,h=ch.offsetHeight,k=.72;
      return{x:s.x+s.r*k+w/2+3,y:s.y-s.r*k-h/2-3,w,h,ax:s.x,ay:s.y,ar:s.r,back:l.dim&&s.z>dc+(l.r||0)*.2,ch}});
    layout2d(items,W,H,4);
    x.save();x.strokeStyle=css('--muted');x.lineWidth=1;
    for(const it of items){it.ch.style.transform=`translate(${(it.x-it.w/2).toFixed(1)}px,${(it.y-it.h/2).toFixed(1)}px)`;it.ch.classList.toggle('back',it.back);
      const ex=Math.min(Math.max(it.ax,it.x-it.w/2),it.x+it.w/2),ey=Math.min(Math.max(it.ay,it.y-it.h/2),it.y+it.h/2);
      if(Math.hypot(ex-it.ax,ey-it.ay)>it.ar+6){const a=Math.atan2(ey-it.ay,ex-it.ax);x.globalAlpha=it.back?.5:.9;x.beginPath();x.moveTo(it.ax+Math.cos(a)*it.ar*.9,it.ay+Math.sin(a)*it.ar*.9);x.lineTo(ex,ey);x.stroke()}}
    x.restore()}
  /* the scale bar: a nice length at the depth of the model's centre */
  function placeBar(cam,W,H){const sc=model.scale;if(!sc){bar.hidden=true;return}bar.hidden=false;
    const ppu=(H/2)/(dot(sub(cam.target,cam.pos),cam.f)*cam.t);let L=sc.len;
    const cands=[.1,.2,.5,1,2,5,10].map(f=>sc.len*f);for(const v of cands){L=v;if(v*ppu>=Math.min(46,W*.12))break}
    if(L*ppu>W*.32)L=cands.filter(v=>v*ppu<=W*.32).pop()||L;
    const txt=(+L.toPrecision(3)).toLocaleString('en-US')+' '+(sc.unit||'pm');if(bar._t!==txt+L*ppu){bar.innerHTML=`<span>${txt}</span><i style="width:${(L*ppu).toFixed(1)}px"></i>`;bar._t=txt+L*ppu}}

  /* one frame */
  let info=null;
  function draw(dt){let more=false;
    if(st.tw){st.tw.t+=dt*1000;const u=Math.min(1,st.tw.t/st.tw.ms),e=u<.5?2*u*u:1-2*(1-u)*(1-u);for(const k of['yaw','pitch','k'])st[k]=st.tw.from[k]+(st.tw.to[k]-st.tw.from[k])*e;if(u>=1)st.tw=null;else more=true}
    if(st.spin&&dt){st.yaw+=st.spin*dt;more=true}
    const{x,w,h}=fit(c);if(w<4||h<4)return more;const cam=cameraNow(w,h);
    if(G){const T=G.T,r=G.r,pr=Math.min(2,c.width/w),W=Math.max(1,Math.round(w*pr)),H=Math.max(1,Math.round(h*pr));
      if(G.w!==W||G.h!==H){r.setSize(W,H,false);G.w=W;G.h=H}
      const bg=getComputedStyle(cv).backgroundColor||css('--paper2');r.setClearColor(new T.Color().setStyle(bg),1);
      const dark=lum(bg)<.35;shadowMat.opacity=dark?.5:.28;gridMat.color.setStyle(css('--line')||'#ccc');gridMat.opacity=dark?.45:.7;
      lineMats.forEach(m=>{m.color.setStyle(m._tok==='ink'?css('--ink'):m._tok==='accent'?css('--accent'):m._tok)});
      const pc=st.pc||(st.pc=new T.PerspectiveCamera());pc.fov=cam.fov;pc.aspect=w/h;const dist=len(sub(cam.pos,cam.target)),Rr=(st.fr.R||100)*3;
      pc.near=Math.max(dist-Rr*2,dist*.02);pc.far=dist+Rr*4;pc.position.set(...cam.pos);pc.up.set(0,1,0);pc.lookAt(...cam.target);pc.updateProjectionMatrix();
      r.render(scene,pc);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(r.domElement,0,0,W,H,0,0,c.width,c.height);x.restore()}
    else draw2d(x,cam,w,h);
    placeLabels(cam,w,h,x);placeBar(cam,w,h);info={cam,W:w,H:h,project:(p,r)=>project(p,cam,w,h,r)};
    if(opts.onRender)opts.onRender(info);return more}
  const lum=s=>{const m=/(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)/.exec(s||'');if(!m)return 1;return(.2126*m[1]+.7152*m[2]+.0722*m[3])/255};

  /* Canvas 2D fallback: the same prims from the same camera, depth-sorted, as shaded circles, sticks and faces */
  function draw2d(x,cam,W,H){const items=[];
    for(const q of prims){if(q.t==='sphere'){const s=project(q.p,cam,W,H,q.r);items.push({z:s.z,f:()=>{const g=x.createRadialGradient(s.x-s.r*.35,s.y-s.r*.4,s.r*.1,s.x,s.y,s.r);
        g.addColorStop(0,'#ffffff');g.addColorStop(.25,col(q));g.addColorStop(1,shade(col(q),.45));x.fillStyle=g;x.beginPath();x.arc(s.x,s.y,Math.max(.5,s.r),0,Math.PI*2);x.fill()}})}
      else if(q.t==='cyl'){const a=project(q.a,cam,W,H,q.r),b=project(q.b,cam,W,H,q.r);items.push({z:(a.z+b.z)/2,f:()=>{x.strokeStyle=shade(col(q),.8);x.lineCap='round';x.lineWidth=Math.max(1,(a.r+b.r));x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}})}
      else if(q.t==='box'){const P=bounds([Object.assign({},q,{nofit:false})]).map(b=>project(b.p,cam,W,H));const F=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],sh=[.7,.7,.55,1,.85,.85];
        F.forEach((f,i)=>items.push({z:f.reduce((s,k)=>s+P[k].z,0)/4,f:()=>{x.fillStyle=shade(col(q),sh[i]);x.beginPath();f.forEach((k,j)=>j?x.lineTo(P[k].x,P[k].y):x.moveTo(P[k].x,P[k].y));x.closePath();x.fill()}}))}
      else if(q.t==='lathe'){const P=bounds([Object.assign({},q,{nofit:false})]).map(b=>project(b.p,cam,W,H));items.push({z:P.reduce((s,p)=>s+p.z,0)/P.length,f:()=>{
        const xs=P.map(p=>p.x),ys=P.map(p=>p.y);x.fillStyle=shade(col(q),.8);x.beginPath();x.ellipse((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,(Math.max(...xs)-Math.min(...xs))/2,(Math.max(...ys)-Math.min(...ys))/2,0,0,Math.PI*2);x.fill()}})}
      else if(q.t==='line'){items.push({z:-1e9,f:()=>{x.strokeStyle=q.color==='ink'||!q.color?css('--ink'):q.color==='accent'?css('--accent'):q.color;x.globalAlpha=.7;x.lineWidth=1.2;x.beginPath();
        q.segs.forEach(sg=>{const a=project(sg[0],cam,W,H),b=project(sg[1],cam,W,H);x.moveTo(a.x,a.y);x.lineTo(b.x,b.y)});x.stroke();x.globalAlpha=1}})}}
    items.sort((a,b)=>b.z-a.z).forEach(it=>it.f())}
  const col=q=>q.color||(MATS[q.mat]&&MATS[q.mat].color)||'#b8b8b8';
  function shade(hex,k){const m=/^#?([0-9a-f]{6})$/i.exec(hex);if(!m)return hex;const n=parseInt(m[1],16);const f=v=>Math.round(Math.min(255,v*k));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}

  /* input: drag to orbit, pinch to zoom, keys when focused; the wheel is left to the page */
  const pts=new Map();let pinch0=0,k0=1;
  c.addEventListener('pointerdown',e=>{stop();c.setPointerCapture&&c.setPointerCapture(e.pointerId);pts.set(e.pointerId,ptr(c,e));if(pts.size===2){const[a,b]=[...pts.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);k0=st.k}});
  c.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=ptr(c,e),q=pts.get(e.pointerId);
    if(pts.size===1){st.yaw-=(p.x-q.x)*.45;st.pitch=Math.min(PITCH[1],Math.max(PITCH[0],st.pitch+(p.y-q.y)*.35));kick()}
    pts.set(e.pointerId,p);if(pts.size===2&&pinch0){const[a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);st.k=Math.min(ZOOM[1],Math.max(ZOOM[0],k0*pinch0/(d||1)));kick()}});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=0};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('keydown',e=>{const k=e.key;let used=true;
    if(k==='ArrowLeft')st.yaw+=7.5;else if(k==='ArrowRight')st.yaw-=7.5;else if(k==='ArrowUp')st.pitch=Math.min(PITCH[1],st.pitch+5);else if(k==='ArrowDown')st.pitch=Math.max(PITCH[0],st.pitch-5);
    else if(k==='+'||k==='=')zoom(1/1.18);else if(k==='-'||k==='−'||k==='_')zoom(1.18);else if(k==='Home')reset();else used=false;
    if(!used||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();e.stopPropagation();stop();kick()});

  rebuild();if(!G)note.hidden=false;
  const L=loop(c,draw);const kick=L.kick;if(st.spin)L.run=true;
  const api={root,cv,c,ctl,get model(){return model},get mode(){return mode},get gl(){return!!G},get info(){return info},state:st,
    set(m,keep){model=m;if(!keep)startView();if(segm){segm.hidden=!hasModes()}c.setAttribute('aria-label',aria());rebuild();kick()},
    setMode(m){mode=m;if(segm)segm.set(m==='space'?1:0);rebuild();kick()},
    view(to,ms=600){stop();tween(Object.assign({yaw:st.yaw,pitch:st.pitch,k:st.k},to),REDUCED?0:ms)},
    spin(on){st.spin=on&&!REDUCED&&!qa()?spinRate||4:0;L.run=!!st.spin},
    kick,reset,zoom,check:()=>{const w=c.clientWidth,h=c.clientHeight;return check(model,w,h)},
    /* pose(list): move the current prims to new places without a rebuild. list must match the prims now shown one for one
       (same kinds; spheres and sticks with the same size, material and color; boxes and lines; lathes with the same profile).
       Meshes are found in the order rebuild() made them; only their matrices (and line positions) change, and the framing,
       ground and lights stay as they are. Returns false, changing nothing, when list does not match; then use set(). */
    pose(list){if(!Array.isArray(list)||list.length!==prims.length)return false;
      const bk=q=>q.t+'|'+q.r.toFixed(2)+'|'+(q.mat||'atom')+'|'+(q.color||'');
      for(let i=0;i<list.length;i++){const a=prims[i],b=list[i];if(a.t!==b.t)return false;
        if((a.t==='sphere'||a.t==='cyl')&&bk(a)!==bk(b))return false;if(a.t==='lathe'&&JSON.stringify(a.pts)!==JSON.stringify(b.pts))return false;
        if(a.t==='line'&&a.segs.length!==b.segs.length)return false}
      if(!G){prims=list;kick();return true}if(!group)return false;
      const T=G.T,o3=new T.Object3D(),Y=new T.Vector3(0,1,0),kids=group.children,bins=new Map();
      for(const q of list)if(q.t==='sphere'||q.t==='cyl'){const k=bk(q);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(q)}
      let want=0;for(const[,l]of bins)want+=l.length<4?l.length:1;want+=list.filter(q=>q.t==='box'||q.t==='lathe'||q.t==='line').length;if(kids.length!==want)return false;
      const place=q=>{if(q.t==='sphere'){o3.position.set(...q.p);o3.quaternion.identity();o3.scale.setScalar(q.r)}
        else{const a=new T.Vector3(...q.a),b=new T.Vector3(...q.b),d=b.clone().sub(a),l=d.length();o3.position.copy(a).addScaledVector(d,.5);
          o3.quaternion.setFromUnitVectors(Y,d.normalize());o3.scale.set(q.r,l,q.r)}o3.updateMatrix()};
      let ci=0;for(const[,l]of bins){if(l.length<4){for(const q of l){const m=kids[ci++];place(q);m.matrix.copy(o3.matrix);m.matrixWorldNeedsUpdate=true}}
        else{const im=kids[ci++];l.forEach((q,i)=>{place(q);im.setMatrixAt(i,o3.matrix)});im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere()}}
      for(const q of list){if(q.t==='box'){const m=kids[ci++];m.scale.set(...q.s);m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}
        else if(q.t==='lathe'){kids[ci++].position.set(...q.p)}
        else if(q.t==='line'){const g=kids[ci++].geometry,pos=g.attributes.position;let k=0;q.segs.forEach(s=>{pos.setXYZ(k++,...s[0]);pos.setXYZ(k++,...s[1])});pos.needsUpdate=true;g.computeBoundingSphere()}}
      prims=list;kick();return true},
    destroy(){L.run=false;if(group)group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o._own&&o.geometry)o.geometry.dispose()});
      if(ground)ground.traverse(o=>{if(o._own&&o.geometry)o.geometry.dispose()});lineMats.forEach(m=>m.dispose());
      geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());geo.clear();mats.clear();if(shadowMat)shadowMat.dispose();if(gridMat)gridMat.dispose();
      if(key&&key.shadow&&key.shadow.map)key.shadow.map.dispose();scene=null;root._v3=null}};
  root._v3=api;return api}

U2.view3d={mount,molecule,lattice,primsOf,check,CPK,VDW,COV,radius,MATS,
  math:{dir,camera,project,bounds,extent,frame,lens,overlap,bondAngle,layout2d},
  get contexts(){return GL?1:0},LIMITS:{PITCH,ZOOM,FOV,FILL,MAXSPIN}};
})();
