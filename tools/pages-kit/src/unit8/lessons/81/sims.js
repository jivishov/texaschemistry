/* ===== Lesson 8.1 simulations: water as a solvent.
   U2.waterMol      one water molecule (or carbon dioxide) in 3D, with partial charges and an arrow for each bond's pull
   U2.hbondNet      a water molecule and its four neighbors: ice, or one moment in the liquid
   U2.saltDissolve  a corner of a salt crystal in water, step by step, until a Na+ and a Cl- leave with their water
   U2.dissolveCompare  salt and sugar dissolving side by side, in 2D: ions apart, or whole molecules
   U2.likeSort      a solute in water and in hexane: like dissolves like
   Distances come from the unit's data (U2.U8): water's shape from NIST, Na-O 243 pm, Cl...H about 225 pm, ionic radii from
   Shannon. Bond pulls point toward the more electronegative atom, as Unit 4 draws them. ===== */
(function(){
const U2=window.U2;const{el,btn,seg,ro,grp,shell,fit,loop,sayBox,css,F,REDUCED}=U2;
const U8=U2.U8,M=U8.MODEL,NB=' ';
const{vadd,vsub,vmul,vnorm,vlen}=M;

/* ---------- arrows and dashes as 3D prims ----------
   An arrow's two barbs open across the z axis, so they show from the front views these models start in */
const AMBER='#e8912d',HB='#7f93a8';
function arrow3(a,b,color=AMBER,r=5){const d=vsub(b,a),L=vlen(d),u=vnorm(d),side=vnorm(M.vcross(u,Math.abs(u[2])<.9?[0,0,1]:[1,0,0])),
  h=Math.min(28,L*.35),back=vsub(b,vmul(u,h));
  return[{t:'cyl',a,b,r,color,mat:'matte'},{t:'cyl',a:b,b:vadd(back,vmul(side,h*.55)),r,color,mat:'matte'},{t:'cyl',a:b,b:vadd(back,vmul(side,-h*.55)),r,color,mat:'matte'}]}
function dashes(a,b,color=HB,n=5,r=4.5){const out=[],d=vsub(b,a);for(let i=0;i<n;i++){const s=i/n,e=(i+.55)/n;out.push({t:'cyl',a:vadd(a,vmul(d,s)),b:vadd(a,vmul(d,e)),r,color,mat:'matte'})}return out}
const molOf=list=>{const atoms=[],bonds=[];list.forEach(w=>{const o=atoms.length;w.forEach(a=>atoms.push(Object.assign({},a)));
  if(w.length===3&&w[0].el==='O')bonds.push([o,o+1,1],[o,o+2,1])});return{atoms,bonds}};

/* ---------- U2.waterMol ----------
   Ball and stick only: in a space-filling view the bond arrows sit inside the balls, and each δ label lands on the next atom */
const EN=()=>({O:U8.WATER.en.O,H:U8.WATER.en.H,C:2.55});
function waterModel(){const w=M.water([0,0,0],[0,1,0],[1,0,0]);w[0].label='δ−';w[1].label='δ+';w[2].label='δ+';
  const prims=[];for(const h of[w[1],w[2]]){const u=vnorm(vsub(w[0].p,h.p)),off=vmul(vnorm([h.p[0],0,0]),40);
    prims.push(...arrow3(vadd(vadd(h.p,vmul(u,14)),vadd(off,[0,0,30])),vadd(vadd(w[0].p,vmul(u,-14)),vadd(off,[0,0,30]))))}
  prims.push(...arrow3([150,-90,0],[150,55,0],'#d64541',7));
  return{labels:[{p:[150,78,0],text:'net pull'}],aria:'A water molecule: an oxygen atom bonded to two hydrogen atoms at an angle of 104.5 degrees. The oxygen end is marked delta minus and each hydrogen delta plus. A small arrow beside each bond points from hydrogen to oxygen, and a larger red arrow beside the molecule, labeled net pull, shows that together they pull toward the oxygen end.',
    mol:molOf([w]),prims,view:{yaw:20,pitch:12},scale:{len:100,unit:'pm'},modes:false}}
function co2Model(){const L=116,atoms=[{el:'O',p:[-L,0,0],label:'δ−'},{el:'C',p:[0,0,0],label:'δ+'},{el:'O',p:[L,0,0],label:'δ−'}];
  const prims=[...arrow3([-14,45,0],[-L+14,45,0]),...arrow3([14,45,0],[L-14,45,0])];
  return{aria:'A carbon dioxide molecule: a carbon atom double-bonded to two oxygen atoms in a straight line. Each oxygen is marked delta minus and the carbon delta plus. The two bond arrows point away from the carbon in opposite directions, so their pulls cancel.',
    mol:{atoms,bonds:[[0,1,2],[1,2,2]]},prims,labels:[{p:[0,-80,0],text:'pulls cancel'}],view:{yaw:20,pitch:12},scale:{len:100,unit:'pm'},modes:false}}
U2.waterMol=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');
  const ctl=el('div','ctl');let k=o.start==='co2'?1:0;
  const s=seg(['Water, H<sub>2</sub>O','Carbon dioxide, CO<sub>2</sub>'],i=>show(i),k);s.setAttribute('aria-label','Choose a molecule');ctl.append(grp('Molecule',s));root.append(ctl);
  const v=U2.view3d.mount(root,k?co2Model():waterModel(),{aspect:+o.aspect||(root.closest('.slide')?.55:.6)});
  const rS=ro('Shape',''),rB=ro('Each bond',''),rP=ro('The molecule','');const rs=el('div','ros');rs.append(rS,rB,rP);root.append(rs);
  const T=[['bent, 104.5°','O pulls harder: 3.44 against 2.20','polar: an O end and an H end'],['straight, 180°','O pulls harder: 3.44 against 2.55','nonpolar: the two pulls cancel']];
  [rS,rB,rP].forEach((r,i)=>r.hold&&r.hold(T.map(t=>t[i])));
  root.append(el('p','simnote','O–H 95.8 pm and C=O 116 pm, to scale. δ means a partial charge. Arrows show each bond’s pull, toward the more electronegative atom (Pauling values, as in Unit 4).'));
  function show(i){k=i;if(i)v.set(co2Model());else v.set(waterModel());T[i].forEach((t,j)=>[rS,rB,rP][j].v.textContent=t)}
  T[k].forEach((t,j)=>[rS,rB,rP][j].v.textContent=t);return v};

U2.waterMol.models={water:waterModel,co2:co2Model};

/* ---------- U2.hbondNet ---------- */
const TET=[[0,.5774,.8165],[0,.5774,-.8165]];
function netModel(liquid){const c=M.water([0,0,0],[0,1,0],[1,0,0]);const e=[1,2].map(i=>vnorm(c[i].p));const OO=280;const mols=[c],hb=[];
  e.forEach((u,k)=>{let o=vmul(u,OO);if(liquid&&k===1){o=vadd(vmul(vnorm(vadd(u,[0,0,-.75])),340),[0,0,0])}
    const w=M.water(o,vmul(u,-1),[0,0,1]);mols.push(w);if(!(liquid&&k===1))hb.push([c[k+1].p,w[0].p])});
  TET.forEach(l=>{const o=vmul(l,OO);const w=M.waterH(o,vmul(l,-1),[1,0,0]);mols.push(w);hb.push([w[1].p,c[0].p])});
  const prims=[];hb.forEach(([h,o])=>{const u=vnorm(vsub(o,h));prims.push(...dashes(vadd(h,vmul(u,22)),vsub(o,vmul(u,32))))});
  const mol=molOf(mols);mol.atoms[2].label='this molecule';   /* on an H: from any angle, a label on the O covers a bond */
  return{mol,prims,n:hb.length,view:{yaw:243,pitch:22},scale:{len:100,unit:'pm'},modes:false,
    aria:liquid?'A water molecule with four neighbors at one moment in liquid water. Three dashed hydrogen bonds join it to neighbors; the fourth neighbor has turned away, so that bond is broken.':
      'A water molecule with four neighbors as in ice. Each of its two hydrogen atoms points at the oxygen of a neighbor, and two neighbors each point a hydrogen at its oxygen: four dashed hydrogen bonds.'}}
U2.hbondNet=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8tall');let liq=o.start==='ice'?0:1;
  const ctl=el('div','ctl');const s=seg(['Ice','Liquid, one moment'],i=>show(i),liq?1:0);s.setAttribute('aria-label','Choose ice or liquid water');ctl.append(grp('Water',s));root.append(ctl);
  const v=U2.view3d.mount(root,netModel(!!liq),{aspect:+o.aspect||(root.closest('.slide')?.55:.6)});
  const rN=ro('Bonds on this molecule',''),rA=ro('Average in the sample','');const rs=el('div','ros');rs.append(rN,rA);root.append(rs);
  root.append(el('p','simnote','Dashed lines are hydrogen bonds. O···O 280 pm. In the liquid the molecules move, so bonds keep breaking and forming, and a molecule averages about 3.3 of them (3.2 to 3.4 in one careful study; the figure depends on how a bond is defined).'));
  function show(i){liq=i;const m=netModel(!!i);v.set(m,true);rN.v.textContent=String(m.n);rA.v.textContent=i?'about 3.3':'4, always'}
  show(liq);return v};

U2.hbondNet.model=netModel;

/* ---------- U2.saltDissolve ---------- */
function dissolveScene(){const ions=M.rockSalt(2),ION=M.ION3D;const iNa=ions.findIndex(a=>a.ijk.join()==='0,0,0'),iCl=ions.findIndex(a=>a.ijk.join()==='1,1,1');
  const Na0=ions[iNa].p,Cl0=ions[iCl].p,away=220,NaF=vadd(Na0,[-away,-away,-away]),ClF=vadd(Cl0,[away,away,away]);
  const atoms=ions.map(a=>({el:a.el,r:ION[a.el].r,color:ION[a.el].color}));
  const shellNa=t=>M.shell(t,1),shellCl=t=>M.shell(t,-1);
  const fNa=shellNa(NaF),fCl=shellCl(ClF);[...fNa,...fCl].forEach(w=>w.forEach(a=>atoms.push({el:a.el})));
  const outNa=[1,3,5],outCl=[0,2,4];   /* the faces of each corner ion that look out of the crystal: -x, -y, -z and +x, +y, +z */
  const spin=(w,c,k)=>{const d=[[.3,.8,.5],[-.7,.2,.6],[.5,-.6,.6],[-.2,-.5,-.8],[.9,.1,-.4],[-.4,.9,-.1]][k%6];return M.water(c,d,[0,0,1])};
  /* before the water turns: each molecule a little further out from where it will sit, and pointing any way */
  const loose=(w,center,k)=>{const o=w[0].p;return spin(w,vadd(o,vmul(vnorm(vsub(o,center)),70)),k)};
  const turned=(f,center)=>{const shift=vmul(vsub(f[0].p,center),1.15);return f.map(a=>({el:a.el,p:vadd(a.p,shift)}))};
  const at=(f,from,to)=>f.map(a=>({el:a.el,p:vadd(a.p,vsub(to,from))}));
  const P=(ionPos,naW,clW)=>[...ionPos,...naW.flat().map(a=>a.p),...clW.flat().map(a=>a.p)];
  const ion0=ions.map(a=>a.p),ion2=ion0.slice(),ion3=ion0.slice();ion2[iNa]=NaF;ion3[iNa]=NaF;ion3[iCl]=ClF;
  const k1Na=fNa.map((f,k)=>outNa.includes(k)?at(f,NaF,Na0):turned(f,NaF)),k1Cl=fCl.map((f,k)=>outCl.includes(k)?at(f,ClF,Cl0):turned(f,ClF));
  const k0Na=k1Na.map((w,k)=>loose(w,outNa.includes(k)?Na0:NaF,k)),k0Cl=k1Cl.map((w,k)=>loose(w,outCl.includes(k)?Cl0:ClF,k+3));
  const k2Cl=k1Cl;
  const bonds=[];for(let w=0;w<12;w++){const o=8+w*3;bonds.push([o,o+1,1],[o,o+2,1])}
  const lab={[iNa]:'Na⁺',[iCl]:'Cl⁻'};
  const scene={atoms,iNa,iCl,view:{yaw:285,pitch:35},scale:{len:200,unit:'pm'},fill:.9,
    aria:'A particle model of a corner of a sodium chloride crystal in water, in four steps: water molecules turn their oxygen ends toward a sodium ion and their hydrogen ends toward a chloride ion, then each ion leaves the crystal surrounded by six water molecules.',
    caption:'A model, not a film: distances to scale (neighboring ions 282 pm apart, Na–O 243 pm, Cl···H about 225 pm). Balls are drawn smaller than the real ions, with Cl⁻ and Na⁺ kept in their true size ratio, 181 to 102 pm. Only the first layer of water around each ion is shown; the real crystal is in an ocean of water molecules, all moving.',
    keys:[{p:P(ion0,k0Na,k0Cl),b:bonds,lab,say:'A corner of a salt crystal in water. Each Na⁺ ion (purple) and Cl⁻ ion (green) is held by the opposite charges around it. Water molecules move all around the crystal.'},
      {p:P(ion0,k1Na,k1Cl),b:bonds,lab,say:'Water molecules turn. Their O ends, partly negative, face the Na⁺ ion at one corner. At the opposite corner, each points one H atom, partly positive, at the Cl⁻ ion.'},
      {p:P(ion2,fNa,k2Cl),b:bonds,lab,say:'Pulled by the water, the Na⁺ ion leaves the crystal. Six water molecules now surround it, O ends inward, and they move with it.'},
      {p:P(ion3,fNa,fCl),b:bonds,lab,say:'The Cl⁻ ion leaves too, with six water molecules each pointing one H atom at it. Both ions are hydrated, and the crystal is two ions smaller.'}]};
  /* framing: anim3d keeps the camera on the eight corners of an x-y-z box that holds every key. The ions leave along the
     cube's diagonal, so that box is mostly empty and the model filled half the view. Instead, these points are the model's
     outline: for each of 26 directions, the edge of the ball that reaches furthest that way in any key. anim3d frames a
     scene's own points when it has them (its _anch). */
  const rad=atoms.map(a=>a.r?a.r*.42:U2.view3d.radius(a.el,'ball')),corners=[];
  for(const x of[-1,0,1])for(const y of[-1,0,1])for(const z of[-1,0,1]){if(!(x||y||z))continue;const u=vnorm([x,y,z]);let best=-1e9,pt=null;
    scene.keys.forEach(k=>k.p.forEach((p,i)=>{const d=M.vdot(p,u)+rad[i];if(d>best){best=d;pt=vadd(p,vmul(u,rad[i]))}}));corners.push(pt)}
  Object.defineProperty(scene,'_anch',{value:corners,enumerable:false});
  return scene}
U2.saltDissolve=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim','u8dis');
  return U2.anim3d.mount(root,dissolveScene(),{aspect:+o.aspect||(root.closest('.slide')?.5:.52),at:o.at})};
U2.saltDissolve.scene=dissolveScene;

/* ---------- U2.dissolveCompare (2D) ---------- */
const PUR='#9a5ae6',GRN='#2fb35a',SUG='#d9b26f';
U2.dissolveCompare=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let kind=o.start==='sugar'?1:0,t=REDUCED?1:0,run=false;
  const ctl=el('div','ctl');const s=seg(['Salt, NaCl','Sugar, C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>'],i=>{kind=i;reset()},kind);s.setAttribute('aria-label','Choose a solute');ctl.append(grp('Solute',s));
  const bP=btn('Play','btn primary'),bR=btn('Start again','btn ghost');ctl.append(bP,bR);root.append(ctl);
  const{c}=shell(root,+o.aspect||.5,'A beaker of water seen from the side, with a small crystal at the bottom. Salt: the crystal breaks into separate positive and negative ions, each surrounded by water molecules. Sugar: whole sugar molecules leave the crystal, each held by a few water molecules through hydrogen bonds.');
  const rP=ro('Particles in the water',''),rC=ro('Conducts electricity?',''),rM=ro('In 100 g of water at 20 °C','');const rs=el('div','ros');rs.append(rP,rC,rM);root.append(rs);
  root.append(el('p','simnote','A sketch, not to scale. Sugar molecules are drawn as one shape each; a sucrose molecule has 45 atoms and is much larger than an ion. Masses dissolved: CRC Handbook (salt), NBS Circular 440 (sugar).'));
  const T=[['separate ions: Na⁺ and Cl⁻','yes: the ions carry a current','35.9 g of salt dissolves'],['whole molecules, no ions','barely: the sugar adds no ions','about 204 g of sugar dissolves']];
  [rP,rC,rM].forEach((r,i)=>r.hold&&r.hold(T.map(x=>x[i])));
  /* the crystal: 4 x 3 for salt, 3 x 2 for sugar, resting on the bottom. It loses its top layer first, edges before middle.
     Each particle ends in its own slot on a staggered grid (the n-th to leave in the n-th slot, top row first), so no two
     overlap at the end, and none covers the label or the part of the crystal still there */
  function parts(){const out=[],n=kind?[3,2]:[4,3],N=n[0]*n[1];for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++){const L=j*n[0]+((i*7)%n[0]),r=Math.floor(L/n[0]),q=L%n[0];
    out.push({i,j,sign:kind?0:((i+j)%2?-1:1),leave:.08+.84*L/N,tx:(q+.5+(r%2?.25:-.25))/n[0],ty:(r+.5)/n[1]})}return out}
  let P=parts();
  function reset(){P=parts();t=REDUCED?1:0;run=false;bP.textContent='Play';L.run=false;paint();L.kick()}
  function paint(){T[kind].forEach((x,j)=>[rP,rC,rM][j].v.textContent=x)}
  bP.onclick=()=>{if(t>=1)t=0;run=!run;bP.textContent=run?'Pause':'Play';L.run=run};bR.onclick=reset;
  /* a water molecule beside a particle: its O at (X,Y), at angle `ang` from the particle. O toward the particle (a cation):
     both H on the far side, 104.5° apart. H toward it (an anion): one O-H points at the particle, the other 104.5° round */
  function vee(x,X,Y,ang,oIn,sc){const hd=7*sc,hs=oIn?[ang-.912,ang+.912]:[ang+Math.PI,ang+Math.PI+1.824];
    x.fillStyle='#ff3020';x.beginPath();x.arc(X,Y,4.2*sc,0,7);x.fill();x.fillStyle='#f2f2f2';x.strokeStyle='#999';x.lineWidth=.8;
    for(const b of hs){x.beginPath();x.arc(X+Math.cos(b)*hd,Y+Math.sin(b)*hd,2.8*sc,0,7);x.fill();x.stroke()}}
  const L=loop(c,dt=>{const{x,w,h}=fit(c);if(run){t=Math.min(1,t+dt/9);if(t>=1){run=false;bP.textContent='Replay';L.run=false}}
    const bx=w*.1,bw=w*.8,by=h*.06,bh=h*.88;x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    x.fillStyle='rgba(120,180,230,.18)';x.fillRect(bx,by+bh*.08,bw,bh*.92);x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();
    const sc=Math.max(.6,Math.min(1.5,w/520)),cell=kind?30*sc:20*sc,n=kind?[3,2]:[4,3],cx0=w/2-(n[0]-1)*cell/2,cy0=by+bh-cell*.7-(n[1]-1)*cell;
    for(const p of P){const u=Math.max(0,Math.min(1,(t-p.leave)/.16)),e=u<.5?2*u*u:1-2*(1-u)*(1-u);
      const x0=cx0+p.i*cell,y0=cy0+p.j*cell,x1=bx+bw*(.06+.88*p.tx),y1=by+bh*(.26+.54*p.ty),wob=Math.sin((t*9+p.i*1.3+p.j)*2)*4*u;
      const X=x0+(x1-x0)*e+wob,Y=y0+(y1-y0)*e;
      if(kind){x.fillStyle=SUG;x.strokeStyle='#8a6a2a';x.lineWidth=1.2;x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;x.lineTo(X+Math.cos(a)*12*sc,Y+Math.sin(a)*10*sc)}x.closePath();x.fill();x.stroke();
        if(u>.6)for(let k=0;k<3;k++){const a=k*2.1+.4,wx=X+Math.cos(a)*24*sc,wy=Y+Math.sin(a)*22*sc;x.strokeStyle=css('--muted');x.setLineDash([2,2]);x.beginPath();x.moveTo(X+Math.cos(a)*12*sc,Y+Math.sin(a)*10*sc);x.lineTo(wx,wy);x.stroke();x.setLineDash([]);vee(x,wx,wy,a,k%2===1,sc)}}
      else{const r=(p.sign>0?6.5:11)*sc;x.fillStyle=p.sign>0?PUR:GRN;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='#fff';x.font=F(11*sc,700);x.textAlign='center';x.textBaseline='middle';x.fillText(p.sign>0?'+':'−',X,Y+.5);
        if(u>.6)for(let k=0;k<4;k++){const a=k*Math.PI/2+.5,d=r+9*sc;vee(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,a,p.sign>0,sc)}}}
    x.fillStyle=css('--muted');x.font=F(12,600);x.textAlign='left';x.textBaseline='top';x.fillText(kind?'sugar crystal → whole molecules':'salt crystal → ions',bx+8,by+bh*.1);
    return run});
  reset();return{root}};

/* ---------- U2.likeSort (2D) ---------- */
const SOL=[{k:'salt',name:'Salt',part:'ions (Na⁺, Cl⁻)',w:'dissolves',hx:'does not dissolve'},
  {k:'sugar',name:'Sugar',part:'polar molecules',w:'dissolves',hx:'does not dissolve'},
  {k:'oil',name:'Cooking oil',part:'nonpolar molecules',w:'does not mix: a layer floats on top',hx:'mixes into one clear liquid'},
  {k:'iodine',name:'Iodine, I<sub>2</sub>',part:'nonpolar molecules',w:'barely dissolves: pale brown, most stays solid',hx:'dissolves: violet'}];
U2.likeSort=function(root,opts={}){const o=Object.assign({},root.dataset,opts);root.classList.add('sim','u8sim');let k=Math.max(0,SOL.findIndex(s=>s.k===o.start));
  const ctl=el('div','ctl');const s=seg(SOL.map(x=>x.name),i=>{k=i;paint()},k);s.setAttribute('aria-label','Choose a solute');ctl.append(grp('Add',s));root.append(ctl);
  const{c}=shell(root,+o.aspect||.48,'Two test tubes side by side. The left holds water, a polar solvent; the right holds hexane, a nonpolar solvent. The same solute is added to both, and the drawing shows whether it dissolves, floats as a layer or stays as a solid.');
  const rP=ro('Solute particles',''),rW=ro('In water (polar)',''),rH=ro('In hexane (nonpolar)','');const rs=el('div','ros');rs.append(rP,rW,rH);root.append(rs);
  [[rP,'part'],[rW,'w'],[rH,'hx']].forEach(([r,f])=>r.hold&&r.hold(SOL.map(x=>x[f])));
  root.append(el('p','simnote','A drawing of what is seen. Hexane is flammable and its vapor is harmful, and iodine stains and irritates: both are for a teacher demonstration in a fume hood, not for students.'));
  const L=loop(c,()=>{const{x,w,h}=fit(c),S=SOL[k];x.fillStyle=css('--sunk');x.fillRect(0,0,w,h);
    const tw=Math.min(90,w*.16),th=h*.72,ty=h*.1,xs=[w*.3,w*.7];
    xs.forEach((cx,i)=>{const x0=cx-tw/2,top=ty+th*.18,bot=ty+th;
      /* liquid */
      let fill=i?'rgba(220,220,225,.55)':'rgba(120,180,230,.35)';
      if(S.k==='iodine')fill=i?'rgba(140,60,170,.75)':'rgba(190,140,60,.35)';
      x.save();x.beginPath();x.moveTo(x0,top);x.lineTo(x0,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(x0+tw,top);x.closePath();x.clip();
      x.fillStyle=fill;x.fillRect(x0,top,tw,bot-top);
      if(S.k==='oil'){if(i===0){x.fillStyle='rgba(230,190,60,.85)';x.fillRect(x0,top,tw,th*.16)}else{x.fillStyle='rgba(230,200,90,.35)';x.fillRect(x0,top,tw,bot-top)}}
      if((S.k==='salt'||S.k==='sugar')&&i===1){x.fillStyle='#f4f4f0';x.strokeStyle='#888';for(let n=0;n<9;n++){const px=cx-tw*.3+(n%5)*tw*.15,py=bot-tw*.28-Math.floor(n/5)*7;x.fillRect(px,py,6,6);x.strokeRect(px,py,6,6)}}
      if(S.k==='iodine'&&i===0){x.fillStyle='#3a2a44';for(let n=0;n<7;n++){x.beginPath();x.ellipse(cx-tw*.25+(n%4)*tw*.17,bot-tw*.25-Math.floor(n/4)*6,4,2.5,.4,0,7);x.fill()}}
      x.restore();
      x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(x0,ty);x.lineTo(x0,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(x0+tw,ty);x.stroke();
      x.fillStyle=css('--ink');x.font=F(13,700);x.textAlign='center';x.textBaseline='top';x.fillText(i?'hexane':'water',cx,bot+6)});
    return false});
  function paint(){const S=SOL[k];rP.v.textContent=S.part;rW.v.textContent=S.w;rH.v.textContent=S.hx;L.kick()}
  paint();return{root}};
U2.likeSort.SOL=SOL;
})();
