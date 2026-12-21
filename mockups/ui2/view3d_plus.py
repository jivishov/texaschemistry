"""The kit's 3D viewer with better pictures: plus(text) takes the kit's view3d.js and returns the module the lesson pages
run in its place. convert.py puts it in the page after the kit's own module, which stays in the page word for word (the
audit checks that); this one takes over U2.view3d, so every model keeps calling U2.view3d.mount(root, model, opts) with
the same data and gets the same handle back. Nothing about a model changes: its shapes, sizes, colors, labels, camera,
controls and the flat drawing for devices without WebGL are the kit's.

What changes is how the picture is made:
  light      a studio of soft boxes, strip lights and dark panels for the reflections in place of the kit's room; a warm key light, a cool fill, and a
             light from straight above whose soft shadow gathers under each object where it meets the bench
  tone       the Khronos neutral tone curve in place of the filmic one, so a model's colors stay the colors of its code
  backdrop   a soft gradient with darker corners behind the model, and the floor grid fading into it with distance
  boxes      a solid box has a small rounded edge that catches the light (a balance, a block, a bench top); a see-through
             one (water, a tank wall) keeps its square edges
  surfaces   wood has grain, paper has fibre, powders have grain, plastic has a fine texture; metal has none, its look
             comes from what it reflects. Atom colors are a tenth less saturated than the table values
  shapes     smoother spheres and turned shapes; the picture is drawn at 1.5 times the screen's pixels at least

Each change is one replacement of an exact piece of the kit's text, found exactly once. If the kit's viewer changes so
that a piece is no longer there, the build stops with the name of the piece: the replacement is then looked at again by
hand, never guessed."""
import re

HELPERS = r'''
/* ---------- Lesson UI 2: studio, textures, beveled boxes and backdrop (view3d_plus.py) ---------- */
/* the room the reflections come from: grey walls, a warm floor and four soft boxes. Side 2 is both sides. */
function studio(T){const s=new T.Scene(),B=(w,h,d,x,y,z,v,c)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c||0xffffff,side:2}));
    m.material.color.multiplyScalar(v);m.position.set(x,y,z);s.add(m)};
  B(40,24,40,0,10,0,.52,0xe4e8ec);B(40,.2,40,0,-1.9,0,.62,0xd8cdbf);
  B(37,.2,37,0,21.8,0,1.5);B(24,.2,16,-2,21.5,2,7.5);B(.2,13,14,-19.5,11,5,15,0xfff1df);B(.2,14,5,19.5,9,-8,9,0xdfeaff);B(10,7,.2,6,7,19.5,3);B(8,5,.2,-8,12,-19.5,3.5);
  B(.2,21,2.6,-19.4,9.5,-12,18);B(2.6,21,.2,13,9.5,19.4,15);B(.2,21,2,19.4,9.5,6,13);B(2,21,.2,-14,9.5,19.4,9);
  B(.3,22,7,-19.3,10,-5,.03);B(7,22,.3,-3,10,19.3,.03);B(.3,22,6,19.3,10,14,.03);B(6,22,.3,14,10,-19.3,.03);
  return s}
/* small repeating pictures made once per page: wood grain and its relief, brushed metal, fine noise, paper fibre, specks */
function paint(name){const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
  let s=(name.length*7919+name.charCodeAt(0)*31+13)>>>0;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  const streaks=(count,ink,a0,a1,w0,w1,l0,l1)=>{for(let i=0;i<count;i++){const y=R()*n,l=l0+R()*(l1-l0),x0=R()*n,b1=R()*4-2,b2=R()*4-2,e=R()*3-1.5;
      x.strokeStyle=ink(R(),a0+R()*(a1-a0));x.lineWidth=w0+R()*(w1-w0);
      for(const dx of[0,-n])for(const dy of[0,-n,n]){x.beginPath();x.moveTo(x0+dx,y+dy);x.bezierCurveTo(x0+dx+l*.3,y+dy+b1,x0+dx+l*.7,y+dy+b2,x0+dx+l,y+dy+e);x.stroke()}}};
  const noise=(lo,hi,run)=>{const im=x.createImageData(n,n),d=im.data;for(let y=0;y<n;y++){let v=lo+R()*(hi-lo);for(let i=0;i<n;i++){if(R()<run)v=lo+R()*(hi-lo);
      const u=Math.max(0,Math.min(255,v+(R()-.5)*(hi-lo)*.35)),k=(y*n+i)*4;d[k]=d[k+1]=d[k+2]=u;d[k+3]=255}}x.putImageData(im,0,0)};
  if(name==='wood'){x.fillStyle='#fff';x.fillRect(0,0,n,n);streaks(300,(r,a)=>`rgba(${120+r*50|0},${92+r*38|0},${62+r*28|0},${a})`,.04,.15,.5,2.2,60,250);
    streaks(22,(r,a)=>`rgba(96,66,40,${a})`,.08,.17,.6,1.3,160,256)}
  else if(name==='woodb'){x.fillStyle='#d2d2d2';x.fillRect(0,0,n,n);streaks(260,(r,a)=>r<.5?`rgba(60,60,60,${a})`:`rgba(255,255,255,${a})`,.06,.22,.5,1.8,60,250)}
  else if(name==='brush')noise(226,252,.05);
  else if(name==='noise'){noise(40,215,1);x.globalAlpha=.5;x.drawImage(c,1,1);x.globalAlpha=1}
  else if(name==='fiber'){x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<900;i++){const a=R()*6.283,l=3+R()*9,px=R()*n,py=R()*n;x.strokeStyle=`rgba(${120+R()*60|0},${105+R()*50|0},${70+R()*40|0},${.05+R()*.09})`;
      x.lineWidth=.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}}
  else if(name==='speck'){x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<1500;i++){const v=R();x.fillStyle=v<.5?`rgba(0,0,0,${.05+R()*.13})`:`rgba(255,255,255,${.2+R()*.3})`;
      x.beginPath();x.arc(R()*n,R()*n,.4+R()*1.1,0,6.283);x.fill()}}
  return c}
/* a texture of one of those pictures; 1000 is three's repeat wrapping. The bundle exports no texture class, so the class
   is taken from the reflection map the renderer already holds. */
function texOf(G,name,rx,ry,srgb){const k=name+'|'+rx+'|'+ry;if(G.tex.has(k))return G.tex.get(k);if(!G.cv)G.cv=new Map();if(!G.cv.has(name))G.cv.set(name,paint(name));
  const t=new G.Tex(G.cv.get(name));t.wrapS=t.wrapT=1000;t.repeat.set(rx,ry);t.colorSpace=srgb?'srgb':'';t.anisotropy=4;t.needsUpdate=true;G.tex.set(k,t);return t}
function dress(G,m,kind){const t=(name,rx,ry,srgb)=>texOf(G,name,rx,ry,srgb);
  if(kind==='wood'){m.map=t('wood',1,1,1);m.bumpMap=t('woodb',1,1);m.bumpScale=.4;m.roughnessMap=t('woodb',1,1)}
  else if(kind==='brushed'){m.roughnessMap=t('brush',1,2);m.bumpMap=t('brush',1,2);m.bumpScale=.018}
  else if(kind==='fine'){m.bumpMap=t('noise',3,3);m.bumpScale=.16}
  else if(kind==='fiber'){m.map=t('fiber',2,2,1);m.bumpMap=t('noise',2,2);m.bumpScale=.8}
  else if(kind==='grain'){m.bumpMap=t('noise',5,5);m.bumpScale=1.5}
  else if(kind==='speck'){m.map=t('speck',2,2,1);m.bumpMap=t('noise',4,4);m.bumpScale=.25}}
/* a box of size s with its edges rounded to a radius set by its size (a pane of glass or a block of water hardly at all).
   Each face is a grid whose outer rows bend a quarter turn in n steps; its texture runs along the face's longer side, in
   the model's own lengths times uvk, so grain keeps its size from one box to the next. */
function rbox(T,s,mat,uvk){const H=[s[0]/2,s[1]/2,s[2]/2],mn=Math.min(...s),dg=Math.hypot(...s)||1,M=MATS[mat]||{},flat=/^(flame|glow)$/.test(mat||'')||!!(M.transparent||M.transmission||M.opacity<1);
  const r=flat?0:Math.min(mn*.3,dg*.018),n=r>dg*1e-5?3:0,pos=[],nor=[],uv=[],idx=[];
  const ax=k=>{const a=[],inn=H[k]-r;for(let i=n;i>=0;i--)a.push(-(inn+(n?r*Math.tan(Math.PI/4*i/n):0)));for(let i=0;i<=n;i++)a.push(inn+(n?r*Math.tan(Math.PI/4*i/n):0));return a};
  for(let k=0;k<3;k++)for(const sg of[1,-1]){const a=(k+1)%3,b=(k+2)%3,A=ax(a),Bc=ax(b),base=pos.length/3,swap=s[a]<s[b];
    for(let j=0;j<Bc.length;j++)for(let i=0;i<A.length;i++){const p=[0,0,0];p[k]=sg*H[k];p[a]=A[i];p[b]=Bc[j];
      const q=p.map((v,t)=>Math.max(-(H[t]-r),Math.min(H[t]-r,v)));let d=[p[0]-q[0],p[1]-q[1],p[2]-q[2]];const l=Math.hypot(...d);
      if(l>1e-12)d=d.map(v=>v/l);else{d=[0,0,0];d[k]=sg}
      const o=[q[0]+d[0]*r,q[1]+d[1]*r,q[2]+d[2]*r];pos.push(...o);nor.push(...d);uv.push((swap?o[b]:o[a])*uvk,(swap?o[a]:o[b])*uvk)}
    for(let j=0;j<Bc.length-1;j++)for(let i=0;i<A.length-1;i++){const v0=base+j*A.length+i,v1=v0+1,v2=v0+A.length+1,v3=v0+A.length;
      if(sg>0)idx.push(v0,v1,v2,v0,v2,v3);else idx.push(v0,v2,v1,v0,v3,v2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
/* the backdrop: the canvas's own color, a little deeper at the top and in the corners. It is made again when the theme
   changes the color. Fog of the same color lets the floor grid and a long bench fade out with distance. */
function backdrop(G,scene,bg){if(scene.userData.bg===bg)return;scene.userData.bg=bg;const T=G.T,m=/(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)[ ,]+(\d+(?:\.\d+)?)/.exec(bg)||[0,243,245,244];
  const c=[+m[1],+m[2],+m[3]],dark=(.2126*c[0]+.7152*c[1]+.0722*c[2])/255<.35,mix=(k,t)=>'rgb('+c.map(v=>Math.round(v+(t-v)*k)).join(',')+')';
  const n=256,cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,n);g.addColorStop(0,mix(dark?.22:.075,dark?0:120));g.addColorStop(.5,mix(0,0));g.addColorStop(1,mix(dark?.07:.5,255));x.fillStyle=g;x.fillRect(0,0,n,n);
  const v=x.createRadialGradient(n/2,n*.56,n*.28,n/2,n*.56,n*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,dark?'rgba(0,0,0,.34)':'rgba(40,60,54,.085)');x.fillStyle=v;x.fillRect(0,0,n,n);
  if(scene.background&&scene.background.dispose)scene.background.dispose();const t=new G.Tex(cv);t.colorSpace='srgb';t.needsUpdate=true;scene.background=t;
  if(scene.fog)scene.fog.color.setStyle(mix(0,0))}
'''

MATS_PLUS = r'''
/* Lesson UI 2: surfaces. tex names one of the repeating pictures of dress(); a clear coat needs the physical material. */
Object.assign(MATS.atom,{roughness:.3,clearcoat:.55,clearcoatRoughness:.16});
Object.assign(MATS.plastic,{phys:1,roughness:.44,clearcoat:.22,clearcoatRoughness:.45,tex:'fine'});
Object.assign(MATS.matte,{tex:'fine'});Object.assign(MATS.rubber,{tex:'fine'});
Object.assign(MATS.paper,{tex:'fiber'});Object.assign(MATS.wood,{phys:1,color:'#cbb08a',roughness:.62,clearcoat:.12,clearcoatRoughness:.6,tex:'wood'});
Object.assign(MATS.bench,{tex:'speck'});Object.assign(MATS.powder,{tex:'grain'});Object.assign(MATS.sugar,{tex:'grain'});
Object.assign(MATS.glass,{attenuationColor:'#d9efe6',attenuationDistance:90,specularIntensity:1});
'''


def plus(text):
    """The lesson pages' viewer, made from the kit's view3d.js."""
    done = []

    def sub(name, old, new):
        nonlocal text
        n = text.count(old)
        if n != 1:
            raise SystemExit(f'view3d_plus: the kit\'s viewer has the piece "{name}" {n} times, not once. It has changed: read view3d_plus.py against it.')
        text = text.replace(old, new)
        done.append(name)

    sub('header', '/* ===== Kit 3D viewer: U2.view3d =====',
        '/* ===== Lesson UI 2: the kit\'s 3D viewer with studio light, textures and rounded boxes (view3d_plus.py makes it from the kit\'s view3d.js, which it follows) =====')
    sub('style once', "styled=true;const s=document.createElement('style');s.id='u2view3d';",
        "styled=true;if(document.getElementById('u2view3d'))return;const s=document.createElement('style');s.id='u2view3d';")
    sub('helpers', '/* ---------- the one renderer ---------- */', HELPERS.strip('\n') + '\n\n/* ---------- the one renderer ---------- */')
    # 7 is three's NeutralToneMapping; the bundle exports only the filmic constant
    sub('tone', 'r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;', 'r.toneMapping=7;r.toneMappingExposure=1.02;')
    sub('studio', 'env=pm.fromScene(new T.RoomEnvironment(),.04).texture', 'env=pm.fromScene(studio(T),.035).texture')
    sub('gl state', 'GL={T,r,env,w:0,h:0}', 'GL={T,r,env,w:0,h:0,Tex:env.constructor,tex:new Map()}')
    sub('surfaces', "  rubber:{color:'#2f3337',roughness:.85,metalness:0},\n};", "  rubber:{color:'#2f3337',roughness:.85,metalness:0},\n};" + MATS_PLUS.rstrip('\n'))
    sub('material',
        'const isPhys=d.phys,isBasic=d.basic;delete d.phys;delete d.basic;if(color)d.color=color;\n    const m=isBasic?new T.MeshBasicMaterial(d):isPhys?new T.MeshPhysicalMaterial(d):new T.MeshStandardMaterial(d);mats.set(k,m);return m}',
        'const isPhys=d.phys,isBasic=d.basic,tx=d.tex;delete d.phys;delete d.basic;delete d.tex;if(color)d.color=color;\n    const m=isBasic?new T.MeshBasicMaterial(d):isPhys?new T.MeshPhysicalMaterial(d):new T.MeshStandardMaterial(d);if(tx&&!isBasic)dress(G,m,tx);if(name==="atom"&&m.color&&m.color.offsetHSL)m.color.offsetHSL(0,-.1,0);mats.set(k,m);return m}')
    sub('lights',
        "scene=new T.Scene();scene.environment=G.env;scene.environmentIntensity=.75;\n      scene.add(new T.HemisphereLight(0xffffff,0x9a8f7c,.45));key=new T.DirectionalLight(0xffffff,2.3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);\n      scene.add(key,key.target);",
        "scene=new T.Scene();scene.environment=G.env;scene.environmentIntensity=.72;scene.fog=new T.Fog(0xffffff,1,2);\n      scene.add(new T.HemisphereLight(0xffffff,0x9a8f7c,.28));key=new T.DirectionalLight(0xfff3e4,2.0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);\n      scene.add(key,key.target);"
        "{const fl=new T.DirectionalLight(0xdce8ff,.42),top=new T.DirectionalLight(0xffffff,.5);top.castShadow=true;top.shadow.mapSize.set(1024,1024);scene.add(fl,fl.target,top,top.target);scene.userData.fl=fl;scene.userData.top=top}")
    sub('dispose boxes', 'if(group){scene.remove(group);group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}',
        'if(group){scene.remove(group);group.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o._box&&o.geometry)o.geometry.dispose()})}')
    sub('spheres', 'sg=many?[18,12]:[36,24]', 'sg=many?[20,14]:[48,32]')
    sub('texture size', "    const o3=new T.Object3D(),Y=new T.Vector3(0,1,0);\n    for(const[k,list]of bins)",
        "    /* one tile of a texture is about the model's own width */\n    let uvk=1;{const bp=bounds(prims);if(bp.length){let c=[0,0,0];bp.forEach(b=>{c=add(c,b.p)});c=mul(c,1/bp.length);let Rm=0;bp.forEach(b=>{Rm=Math.max(Rm,len(sub(b.p,c))+b.r)});uvk=1/((Rm||1)*1.5)}}\n"
        "    const o3=new T.Object3D(),Y=new T.Vector3(0,1,0);\n    for(const[k,list]of bins)")
    sub('cylinders', "geom('c',()=>new T.CylinderGeometry(1,1,1,20,1))", "geom('c',()=>new T.CylinderGeometry(1,1,1,32,1))")
    sub('box',
        "if(q.t==='box'){m=new T.Mesh(geom('b',()=>new T.BoxGeometry(1,1,1)),M(q.mat||'plastic',q.color));m.scale.set(...q.s);m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}",
        "if(q.t==='box'){m=new T.Mesh(rbox(T,q.s,q.mat,uvk),M(q.mat||'plastic',q.color));m._box=q.s.join();m._uvk=uvk;m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}")
    sub('lathe', 'q.pts.map(v=>new T.Vector2(v[0],v[1])),q.seg||64)', 'q.pts.map(v=>new T.Vector2(v[0],v[1])),q.seg||96)')
    sub('shadow lights', 'key.shadow.bias=-.0004;key.shadow.normalBias=Rs*.002;key.shadow.radius=4}',
        "key.shadow.bias=-.0004;key.shadow.normalBias=Rs*.002;key.shadow.radius=5;\n"
        "    {const fl=scene.userData.fl,top=scene.userData.top,fd=norm(add(add(mul(cam0.right,.9),[0,.55,0]),mul(cam0.f,-.5)));fl.position.set(...add([cx,gy,cz],mul(fd,Rs*3)));fl.target.position.set(cx,gy,cz);\n"
        "      top.position.set(cx+Rs*.12,gy+Rs*3,cz+Rs*.08);top.target.position.set(cx,gy,cz);Object.assign(top.shadow.camera,{left:-Rs,right:Rs,top:Rs,bottom:-Rs,near:Rs*.5,far:Rs*6});top.shadow.camera.updateProjectionMatrix();\n"
        "      top.shadow.bias=-.0006;top.shadow.normalBias=Rs*.003;top.shadow.radius=9}}")
    # a frame that was already due when a view was removed draws nothing (the kit's viewer hands three.js a scene that is gone)
    sub('view gone', 'if(G){const T=G.T,r=G.r,pr=', 'if(G&&!scene)return false;\n    if(G){const T=G.T,r=G.r,pr=')
    sub('pixels', 'pr=Math.min(2,c.width/w)', 'pr=Math.min(2,Math.max(1.5,c.width/w))')
    sub('backdrop', "r.setClearColor(new T.Color().setStyle(bg),1);", "r.setClearColor(new T.Color().setStyle(bg),1);backdrop(G,scene,bg);")
    sub('shadow and grid strength', 'shadowMat.opacity=dark?.5:.28;gridMat.color.setStyle(css(\'--line\')||\'#ccc\');gridMat.opacity=dark?.45:.7;',
        'shadowMat.opacity=dark?.46:.2;gridMat.color.setStyle(css(\'--line\')||\'#ccc\');gridMat.opacity=dark?.4:.62;')
    sub('fog', 'r.render(scene,pc);x.save();', 'scene.fog.near=dist+Rr*.33;scene.fog.far=dist+Rr*1.25;r.render(scene,pc);x.save();')
    sub('pose box', "if(q.t==='box'){const m=kids[ci++];m.scale.set(...q.s);m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}",
        "if(q.t==='box'){const m=kids[ci++];if(m._box!==q.s.join()){m.geometry.dispose();m.geometry=rbox(T,q.s,q.mat,m._uvk);m._box=q.s.join()}m.position.set(...q.p);m.rotation.y=(q.ry||0)*D2R}")
    sub('destroy', 'geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());', "if(group)group.traverse(o=>{if(o._box&&o.geometry)o.geometry.dispose()});if(scene&&scene.background&&scene.background.dispose)scene.background.dispose();geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());")
    # surfaces a lesson added to the kit's list before this module ran stay; the kit's object is replaced as a whole
    sub('export', 'U2.view3d={mount,molecule,lattice,primsOf,check,CPK,VDW,COV,radius,MATS,',
        'if(U2.view3d&&U2.view3d.MATS)for(const k in U2.view3d.MATS)if(!(k in MATS))MATS[k]=U2.view3d.MATS[k];\nU2.view3d={plus:1,mount,molecule,lattice,primsOf,check,CPK,VDW,COV,radius,MATS,')
    return text


if __name__ == '__main__':
    import sys
    sys.stdout.write(plus(open(sys.argv[1], encoding='utf8').read()))
