/* ===== A particle model of a gas: U2.gasbox =====
   Hard spheres in a box with one movable wall (a piston), elastic collisions between particles and with the walls, up to three
   species, a seeded random generator, and measured pressure, temperature and speeds. The physics (create) needs no page and
   is tested in Node (kit/tests/gasbox.test.mjs); the drawing adapter (view) shows a box through U2.view3d.

   Model units, with a stated conversion to real ones:
     length       1 nm
     mass         1 u (the dalton, 1.660 539 068 92 × 10⁻²⁷ kg, CODATA 2022), so a particle's mass is its molar mass in g/mol
     temperature  1 K, and the Boltzmann constant is 1, so an energy of 1 is k_B × 1 K = 1.380 649 × 10⁻²³ J
     speed        √(k_B·K/u) = 91.18 m/s
     time         1 nm ÷ 91.18 m/s = 1.097 × 10⁻¹¹ s
     pressure     k_B·K/nm³ = 13 806.49 Pa = 0.1363 atm
   So a nitrogen molecule (28.014 u) at 298.15 K has a root-mean-square speed √(3 × 298.15 / 28.014) = 5.651 model units,
   515.2 m/s, and air at 1 atm and 25 °C holds 0.0246 particles per nm³, 3.44 nm apart on average.
   UNITS holds these factors; slowdown(rate) is how many times slower than real the motion runs when `rate` model time units
   pass per second on screen.

   The box: particle centres move in 0 ≤ x ≤ W, 0 ≤ y ≤ H, 0 ≤ z ≤ D (y is up), so the volume available to the gas is W·H·D
   whatever the particle sizes; the drawing puts the walls one radius further out. The piston is the wall at x = W, which can
   move. A particle bouncing off a moving piston leaves with its speed changed by twice the piston's speed, so pushing the
   piston in warms an insulated gas and pulling it out cools it. The thermostat makes every wall a heat reservoir at the set
   temperature: a particle that hits a wall leaves with a new velocity drawn from the flux of a gas at that temperature
   (normal speed from √(−2kT/m · ln u), the other two components Gaussian), so the gas holds its temperature while the piston
   moves. With the thermostat off, collisions keep the total energy (except at a moving piston). The walls are then mirrors, or,
   with o.walls 'rough', insulating but rough: a particle keeps its energy relative to the wall and leaves in a random direction
   (the cosine law), which is how the energy a moving piston gives spreads over all three directions, as it does in a real gas.
   Rotation (o.rotation true): each particle of a species with rot degrees of freedom (2 for a linear molecule such as N2, none
   for an atom) also stores a rotational energy, er, drawn for the temperature like its speed. A rough wall shares the
   particle's energy relative to the wall between motion and rotation in the proportion of a gas at equilibrium (the motion's
   share is Gamma(2) / (Gamma(2) + Gamma(rot/2)), the split a wall hit sees at equilibrium), and a thermostat wall draws er
   afresh; collisions between particles leave it alone. A gas of such molecules then warms on compression as nitrogen does
   (heat-capacity ratio 7/5) rather than as a gas of atoms (5/3). Temperatures and pressures still come from the motion alone.
   Hard spheres are not quite ideal: their own volume raises the pressure by about 1 + 4φ at a small packing fraction φ. At
   the real spacing of air (φ ≈ 0.0006) that is 0.25%. In a box only a few diameters across the walls reduce the excess, and
   the finite step a little more: the 4-times-enlarged box of U2.pathBox reads 1.11 where 1 + 4φ gives 1.15. Views about
   collisions enlarge the particles and must say so. Two spheres found overlapping are first moved apart to just touching
   (split by mass, so their centre of mass stays put), then bounce if they are approaching, so a clump held together by
   attractions cannot sink into itself.
   Pressure is the momentum given to all six walls per unit time per unit area, averaged over the last `window` model time
   units, so a page reads a steadier number than single hits give. hold(P) keeps the pressure at P the way a weighted piston
   does, but steadier than a free piston on a few dozen particles could be: the piston moves out while that averaged pressure
   is above P and in while it is below, at a speed k·W·(Pmeasured − P)/P (at most 1 unit of length per unit time), so it
   settles where the measured pressure is P, and nothing in the rule assumes the gas law. A few dozen particles hit the walls unevenly; that noise is
   a property of the small model, not of real gases. ===== */
(function(){
const U2=window.U2=window.U2||{};
const KB=1.380649e-23,DA=1.66053906892e-27;
const VEL=Math.sqrt(KB/DA);
const UNITS={length:1e-9,mass:DA,velocity:VEL,time:1e-9/VEL,energy:KB,pressure:KB/1e-27,atm:KB/1e-27/101325};
const slowdown=rate=>1/(rate*UNITS.time);

/* ---------- seeded random numbers (mulberry32) ---------- */
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const gauss=r=>{let u=0;while(u<=1e-12)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())};
/* a Gamma(n/2) number, half the sum of n squared Gaussians: the energy, in units of kT, held in n degrees of freedom */
const gh=(r,n)=>{let e=0;for(let i=0;i<n;i++){const g=gauss(r);e+=g*g}return e/2};
/* the Maxwell–Boltzmann speed distribution, as a probability density in model units */
function mb(v,m,T){const a=m/(2*T);return 4*Math.PI*Math.pow(a/Math.PI,1.5)*v*v*Math.exp(-a*v*v)}

/* ---------- the model ---------- */
function create(o={}){
  const R=rng(o.seed??1);
  const S=(o.species||[{key:'N2',m:28.014,r:.182}]).slice(0,3).map(s=>Object.assign({r:.182,m:28.014},s));
  const RMAX=Math.max(...S.map(s=>s.r)),RMIN=Math.min(...S.map(s=>s.r));
  /* the rotational degrees of freedom of species s, when the model stores rotation */
  const dof=s=>o.rotation?S[s].rot||0:0;
  const st={t:0,W:o.size?o.size[0]:10,H:o.size?o.size[1]:10,D:o.size?o.size[2]:10,T:o.T??298.15,thermo:!!o.thermostat,rough:o.walls==='rough',
    target:null,speed:0,u:0,div:null,eps:0,range:0,window:o.window||5,hits:0,coll:0,hold:null};
  st.Wmax=o.wmax||st.W;
  const ps=[];
  const bins=Object.assign({max:20,n:20},o.bins||{});
  /* pressure: per substep, impulse ÷ wall area, kept in buckets so the running average covers the last `window` time units */
  const NB=40;let bk=[],bkT=0,bkSum=0,pist=[],pistSum=0;
  const area=()=>2*(st.W*st.H+st.H*st.D+st.W*st.D);
  let trace=null;
  /* the last 48 wall hits, [t, axis, side, x, y, z], kept only once a view asks for them (logHits) */
  let hl=null;
  function velocity(s,T){const sd=Math.sqrt(T/S[s].m);return[gauss(R)*sd,gauss(R)*sd,gauss(R)*sd]}
  /* place n particles of species s at random in a region (fractions of W along x), clear of the others where possible. Their
     speeds are drawn at random and then scaled together so that the new group's own temperature is exactly the set one: a few
     dozen random speeds would otherwise start the sample 10 or 20% away from the temperature a page states. */
  function add(key,n=1,region){const s=typeof key==='number'?key:S.findIndex(x=>x.key===key);if(s<0)throw new Error('U2.gasbox: no species '+key);
    const[a,b]=region||[0,1],fresh=[];for(let k=0;k<n;k++){let p=null;
      for(let tries=0;tries<60&&!p;tries++){const c={x:st.W*(a+(b-a)*R()),y:st.H*R(),z:st.D*R()};
        if(ps.every(q=>(q.x-c.x)**2+(q.y-c.y)**2+(q.z-c.z)**2>(S[q.s].r+S[s].r)**2*1.2))p=c;else if(tries===59)p=c}
      const v=velocity(s,st.T),q={x:p.x,y:p.y,z:p.z,vx:v[0],vy:v[1],vz:v[2],s};if(dof(s))q.er=st.T*gh(R,dof(s));ps.push(q);fresh.push(q)}
    if(fresh.length>1){const e=fresh.reduce((t,p)=>t+ke(p),0);if(e>0){const k=Math.sqrt(1.5*st.T*fresh.length/e);fresh.forEach(p=>{p.vx*=k;p.vy*=k;p.vz*=k})}
      setRot(fresh,st.T)}
    order();return api}
  /* the rotational energy of a group of particles scaled so that its own rotational temperature is T */
  function setRot(list,T){const rp=list.filter(p=>dof(p.s));if(rp.length<2)return;const e=rp.reduce((t,p)=>t+p.er,0),want=rp.reduce((t,p)=>t+dof(p.s)/2*T,0);
    if(e>0){const k=want/e;rp.forEach(p=>{p.er*=k})}}
  /* particles stay grouped by species, so a drawing keeps one order */
  function order(){const tr=trace&&ps[trace.i];ps.sort((p,q)=>p.s-q.s);if(tr)trace.i=ps.indexOf(tr);sx=ps.slice()}
  function remove(key,n=1){const s=typeof key==='number'?key:S.findIndex(x=>x.key===key);for(let k=0;k<n;k++){let i=-1;for(let j=ps.length-1;j>=0;j--)if(ps[j].s===s&&!(trace&&trace.i===j)){i=j;break}if(i<0)break;ps.splice(i,1);if(trace&&trace.i>i)trace.i--}sx=ps.slice();return api}

  function ke(p){return.5*S[p.s].m*(p.vx*p.vx+p.vy*p.vy+p.vz*p.vz)}
  /* a velocity drawn from the flux of a gas at T leaving a wall whose normal points along axis a with sign sg */
  function thermal(p,a,sg,uw=0){const m=S[p.s].m,sd=Math.sqrt(st.T/m),vn=Math.sqrt(-2*st.T/m*Math.log(Math.max(1e-12,R())));
    const v=[gauss(R)*sd,gauss(R)*sd,gauss(R)*sd];v[a]=sg*vn+(a===0?uw:0);p.vx=v[0];p.vy=v[1];p.vz=v[2];if(dof(p.s))p.er=st.T*gh(R,dof(p.s))}
  /* a rough insulating wall moving at uw along x (a = 0) or still: in the wall's frame the particle keeps its energy, motion and
     rotation together, which is shared between them afresh, and leaves in a direction drawn from the cosine law */
  function rough(p,a,sg,uw){const m=S[p.s].m,w=a===0?uw:0,vr=p.vx-w;let E=.5*m*(vr*vr+p.vy*p.vy+p.vz*p.vz),Et=E;
    if(dof(p.s)){E+=p.er;const gt=gh(R,4),gr=gh(R,dof(p.s));Et=E*gt/(gt+gr);p.er=E-Et}
    const sp=Math.sqrt(2*Et/m),c=Math.sqrt(R()),sn=Math.sqrt(Math.max(0,1-c*c)),ph=2*Math.PI*R(),d=[0,0,0];
    d[a]=sg*c;d[(a+1)%3]=sn*Math.cos(ph);d[(a+2)%3]=sn*Math.sin(ph);p.vx=w+sp*d[0];p.vy=sp*d[1];p.vz=sp*d[2]}
  function bounce(p,a,sg,uw){/* sg: +1 for a wall at 0 (the particle leaves in +a), -1 for the far wall */
    const k=a===0?'vx':a===1?'vy':'vz',m=S[p.s].m,before=p[k];
    if(st.thermo)thermal(p,a,sg,uw);else if(st.rough)rough(p,a,sg,uw);else p[k]=2*uw-before;
    st.hits++;if(hl){hl.push([st.t,a,sg,p.x,p.y,p.z]);if(hl.length>48)hl.shift()}if(trace&&p===ps[trace.i])mark('wall');return m*Math.abs(p[k]-before)}
  /* a vertex of the traced particle's path; kind counts it as a collision with another particle (mol) or a wall bounce (wall) */
  function mark(kind){const p=ps[trace.i];trace.pts.push([p.x,p.y,p.z]);if(trace.pts.length>trace.n+1)trace.pts.shift();if(kind)trace[kind]++}

  /* one substep of length h */
  function sub(h){
    /* the piston moves toward its target at the set speed */
    let uw=0;if(st.target!=null){const d=st.target-st.W,dx=Math.sign(d)*Math.min(Math.abs(d),st.speed*h);st.W+=dx;uw=dx/h;if(st.W===st.target)st.target=null}
    else if(st.hold){const pm=avg(bk,bkSum,bkT);if(pm>0){const v=Math.max(-1,Math.min(1,st.hold.k*st.W*(pm-st.hold.P)/st.hold.P));
      const W=Math.max(.5,Math.min(st.Wmax,st.W+v*h));uw=(W-st.W)/h;st.W=W}}
    st.u=uw;
    /* a weak attraction between centres closer than `range`, off by default */
    if(st.eps>0)attractStep(h);
    let imp=0,ip=0;
    for(const p of ps){p.x+=p.vx*h;p.y+=p.vy*h;p.z+=p.vz*h;
      if(p.x<0){p.x=-p.x;imp+=bounce(p,0,1,0)}
      if(p.x>st.W&&p.vx>uw){p.x=2*st.W-p.x;const j=bounce(p,0,-1,uw);imp+=j;ip+=j}
      if(p.x>st.W)p.x=st.W;
      if(p.y<0){p.y=-p.y;imp+=bounce(p,1,1,0)}else if(p.y>st.H){p.y=2*st.H-p.y;imp+=bounce(p,1,-1,0)}
      if(p.z<0){p.z=-p.z;imp+=bounce(p,2,1,0)}else if(p.z>st.D){p.z=2*st.D-p.z;imp+=bounce(p,2,-1,0)}
      if(st.div)divide(p,h)}
    collide();
    /* pressure buckets */
    const A=area(),bw=st.window/NB;bkSum+=imp/A;pistSum+=ip/(st.H*st.D);bkT+=h;
    if(bkT>=bw){bk.push([bkT,bkSum]);pist.push([bkT,pistSum]);bkT=0;bkSum=0;pistSum=0;if(bk.length>NB){bk.shift();pist.shift()}}
    st.t+=h}
  /* an inner wall at x = div.x with a square hole of half-width div.hole centred on the wall; particles pass only through it */
  function divide(p,h){const d=st.div,x0=p.x-p.vx*h;if((x0-d.x)*(p.x-d.x)>=0)return;
    if(Math.abs(p.y-st.H/2)<d.hole&&Math.abs(p.z-st.D/2)<d.hole)return;p.x=2*d.x-p.x;p.vx=-p.vx;if(trace&&p===ps[trace.i])mark('wall')}
  /* elastic collisions between overlapping, approaching spheres, found by sort and sweep along x: the list sorted by x (an
     insertion sort, since it is nearly sorted from the last substep), then each particle checked only against those within one
     largest diameter of it in x */
  let sx=[];
  function collide(){if(ps.length<2)return;if(sx.length!==ps.length)sx=ps.slice();
    for(let i=1;i<sx.length;i++){const p=sx[i];let j=i-1;while(j>=0&&sx[j].x>p.x){sx[j+1]=sx[j];j--}sx[j+1]=p}
    const dmax=2*RMAX;for(let a=0;a<sx.length;a++){const p=sx[a];for(let b=a+1;b<sx.length&&sx[b].x-p.x<dmax;b++)pair(p,sx[b])}}
  function pair(p,q){const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d2=dx*dx+dy*dy+dz*dz,rr=S[p.s].r+S[q.s].r;if(d2>=rr*rr||d2===0)return;
    {const ov=(rr-Math.sqrt(d2))/Math.sqrt(d2),mp=S[p.s].m,mq=S[q.s].m,wp=ov*mq/(mp+mq),wq=ov*mp/(mp+mq);
      p.x-=wp*dx;p.y-=wp*dy;p.z-=wp*dz;q.x+=wq*dx;q.y+=wq*dy;q.z+=wq*dz;inside(p);inside(q)}
    const dvx=q.vx-p.vx,dvy=q.vy-p.vy,dvz=q.vz-p.vz,dot=dvx*dx+dvy*dy+dvz*dz;if(dot>=0)return;
    const mp=S[p.s].m,mq=S[q.s].m,f=2*dot/((mp+mq)*d2);
    p.vx+=f*mq*dx;p.vy+=f*mq*dy;p.vz+=f*mq*dz;q.vx-=f*mp*dx;q.vy-=f*mp*dy;q.vz-=f*mp*dz;st.coll++;
    if(trace&&(p===ps[trace.i]||q===ps[trace.i]))mark('mol')}
  /* a particle pushed out of a collision stays inside the box */
  function inside(p){p.x=Math.max(0,Math.min(st.W,p.x));p.y=Math.max(0,Math.min(st.H,p.y));p.z=Math.max(0,Math.min(st.D,p.z))}
  /* the pull between two centres a distance d apart, from contact s0 out to the range rc: 6e(d − s0)(rc − d)/(rc − s0)², zero at
     both ends, so the well is smooth and e·(rc − s0) deep */
  function attractStep(h){const rc=st.range,e=st.eps;for(let a=0;a<ps.length;a++)for(let b=a+1;b<ps.length;b++){const p=ps[a],q=ps[b];
    const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d=Math.sqrt(dx*dx+dy*dy+dz*dz),s0=S[p.s].r+S[q.s].r;if(d>=rc||d<=s0)continue;
    const k=6*e*(d-s0)*(rc-d)/((rc-s0)*(rc-s0))*h/d;p.vx+=k*dx/S[p.s].m;p.vy+=k*dy/S[p.s].m;p.vz+=k*dz/S[p.s].m;q.vx-=k*dx/S[q.s].m;q.vy-=k*dy/S[q.s].m;q.vz-=k*dz/S[q.s].m}}

  /* advance by dt model time units in substeps short enough that no particle moves more than 0.4 of the smallest radius */
  function step(dt){if(!(dt>0))return api;let left=dt;
    while(left>1e-12){let vmax=Math.abs(st.target!=null?st.speed:0);for(const p of ps){const v=p.vx*p.vx+p.vy*p.vy+p.vz*p.vz;if(v>vmax*vmax)vmax=Math.sqrt(v)}
      const h=Math.min(left,vmax>0?.4*RMIN/vmax:left,o.maxh||1);sub(h);left-=h}
    return api}

  /* ---------- readings ---------- */
  function avg(list,cur,curT){let s=cur,t=curT;for(const[bt,v]of list){s+=v;t+=bt}return t>0?s/t:0}
  function stats(){const V=st.W*st.H*st.D,per={};let kt=0;
    S.forEach((s,i)=>{let n=0,e=0,v2=0;for(const p of ps)if(p.s===i){n++;const k=ke(p);e+=k;v2+=2*k/s.m}per[s.key]={n,ke:n?e/n:0,vrms:n?Math.sqrt(v2/n):0,m:s.m};kt+=e});
    const N=ps.length,T=N?2*kt/(3*N):0;let er=0,nr=0;for(const p of ps)if(dof(p.s)){er+=p.er;nr+=dof(p.s)}
    return{t:st.t,N,V,W:st.W,T,Tset:st.T,KE:kt,Erot:er,Trot:nr?2*er/nr:null,Tall:N?2*(kt+er)/(3*N+nr):0,per,P:avg(bk,bkSum,bkT),Ppiston:avg(pist,pistSum,bkT),Pideal:V?N*T/V:0,hits:st.hits,collisions:st.coll,
      phi:ps.reduce((a,p)=>a+4/3*Math.PI*S[p.s].r**3,0)/V,thermostat:st.thermo,u:st.u}}
  /* speeds in fixed bins of width max/n from 0 to max; faster particles are counted in .over */
  function hist(key){const s=key==null?-1:S.findIndex(x=>x.key===key),c=new Array(bins.n).fill(0);let over=0;const w=bins.max/bins.n;
    for(const p of ps){if(s>=0&&p.s!==s)continue;const v=Math.sqrt(p.vx*p.vx+p.vy*p.vy+p.vz*p.vz),i=Math.floor(v/w);if(i<bins.n)c[i]++;else over++}
    return{counts:c,over,width:w,max:bins.max}}
  /* the pressure average starts again (after a change of volume, amount or temperature) */
  function resetAverage(){bk=[];pist=[];bkT=0;bkSum=0;pistSum=0;return api}

  /* ---------- controls ---------- */
  /* a new temperature: with rescale (the default) every speed, and every rotational energy, is scaled so the sample's own
     temperature is T at once */
  function setT(T,rescale=true){st.T=T;if(rescale&&ps.length){const now=stats().T;if(now>0){const k=Math.sqrt(T/now);ps.forEach(p=>{p.vx*=k;p.vy*=k;p.vz*=k})}setRot(ps,T)}return api}
  function thermostat(on,T){st.thermo=!!on;if(T!=null)st.T=T;return api}
  /* move the piston to W at `speed` model units of length per unit time (instantly when speed is 0); particles beyond it are
     brought back inside */
  function piston(W,speed=0){W=Math.max(.5,Math.min(st.Wmax,W));st.hold=null;if(!speed||W===st.W){st.W=W;st.target=null;ps.forEach(p=>{if(p.x>W)p.x=W*R()})}else{st.target=W;st.speed=speed}return api}
  /* hold the pressure at P (model units) by moving the piston, k the response rate per unit time; hold(null) leaves the
     piston where it is */
  function hold(P,k=.2){st.hold=P>0?{P,k}:null;st.target=null;return api}
  function divider(d){st.div=d?{x:d.x??st.W/2,hole:d.hole??0}:null;return api}
  /* attract(e, range): a pull with a well e·(range − contact) deep (in kelvins, since k_B = 1); attract(0) switches it off */
  function attract(eps=0,range=1){st.eps=eps;st.range=range;return api}
  /* record the path of one particle: a vertex at each bounce or collision, the last n segments kept, and counts of its
     collisions with other particles (mol) and with the walls (wall) since tracking began */
  function track(i,n=40){if(i==null){trace=null;return api}trace={i,n,pts:[],mol:0,wall:0};const p=ps[i];trace.pts.push([p.x,p.y,p.z]);return api}
  function path(){if(!trace)return[];const p=ps[trace.i];return[...trace.pts,[p.x,p.y,p.z]]}
  function logHits(on=true){hl=on?[]:null;return api}

  const api={step,stats,hist,add,remove,setT,thermostat,piston,hold,divider,attract,track,path,logHits,resetAverage,ke,
    get hitLog(){return hl},
    get particles(){return ps},get species(){return S},get state(){return st},get tracked(){return trace?trace.i:-1},
    get traceCounts(){return trace?{mol:trace.mol,wall:trace.wall}:null},bins};
  /* the starting particles: o.counts {key: n}, or each species' n; o.regions {key: [x0, x1]} as fractions of W */
  (o.counts?Object.entries(o.counts):S.map(s=>[s.key,s.n||0])).forEach(([k,n])=>{if(n)add(k,n,o.regions&&o.regions[k])});
  return api}

/* ---------- the drawing adapter ----------
   view(root, box, opts) shows a box through U2.view3d: each particle a sphere prim with its species' color and radius (times
   opts.enlarge for views about collisions; the page's caption must say so), the container's edges as lines, the piston as a
   steel plate with its rod, an inner wall with its hole, and a tracked particle's path. The tracked particle and its path are
   drawn in opts.traceColor (an amber that both themes show), the particle a little larger than the rest, so it can be found.
   opts.flash marks each wall hit with a small red ring on the wall where it happened, shrinking away over 0.3 model time units
   (a fifth of a second at the usual rate), at most 12 at once, so a page that asks students to count hits shows them. Every frame moves the prims through the
   viewer's pose(); when the list no longer matches (a particle added or removed) it goes through set(model, true), which
   rebuilds and keeps the camera. The page keeps one WebGL context.
   It draws only while playing and on screen: it pauses when its canvas leaves the screen (a slide change, a scroll) or the
   page is hidden, and draws nothing while paused. With reduced motion it opens paused, Play is hidden, and Step (labeled
   "Run 5 s") advances at once the model time that 5 seconds of play would. Its controls (Play or Pause in one cell, Step) go in opts.ctlInto or a row above the view; a page
   adds its own controls beside them. opts.onFrame(stats) runs after every step, for the page's readouts.
   destroy() stops for good. The viewer's frame loop outlives the viewer (its observers and U2.kickAll still wake it, and fit()
   gives a canvas that has left the page a stand-in size of 300 × 180), so, as U2.anim3d does, the released canvas reports a size
   of 1 px, which the viewer's draw skips, and its loop leaves the list U2.kickAll wakes. */
function view(root,box,opts={}){const{el,btn,REDUCED}=U2;if(root._gb)root._gb.destroy();
  const V=U2.view3d,enl=opts.enlarge||1,rate=opts.rate||1.5,slice=opts.slice||.5,K=opts.trail||40,jump=5*rate,TC=opts.traceColor||'#f2a516';
  const st=box.state,pad=Math.max(...box.species.map(s=>s.r))*enl;
  const ctl=el('div','ctl gbctl'),play=btn('<span class="gbrp"><span>Play</span><span class="off" aria-hidden="true">Pause</span></span>','btn primary'),stepB=btn(REDUCED?'Run 5 s':opts.stepLabel||'Step','btn');
  if(REDUCED)play.hidden=true;ctl.append(play,stepB);(opts.ctlInto||root).append(ctl);
  const vbox=el('div','gbview');root.append(vbox);
  const X0=-st.Wmax/2,Z0=-st.D/2;
  const P=(x,y,z)=>[x+X0,y,z+Z0];
  function edges(){const W=st.Wmax+pad,H=st.H+pad,D=st.D+pad,a=-pad,c=[[a,a,a],[W,a,a],[W,H,a],[a,H,a],[a,a,D],[W,a,D],[W,H,D],[a,H,D]].map(p=>P(...p));
    return[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].map(([i,j])=>[c[i],c[j]])}
  const plate=Math.max(.12,st.Wmax*.012);
  /* wall-hit rings: FL slots of 8 segments each, always present (an unused slot is a point), so pose() can move them */
  const FL=opts.flash?12:0,LIFE=.3,FR=Math.min(st.H,st.D)*.08;if(FL)box.logHits(true);
  function rings(){const segs=[],log=box.hitLog||[],dims=[st.W,st.H,st.D];
    for(let i=log.length-1;i>=0&&segs.length<FL*8;i--){const[t,a,sg,...q]=log[i],age=st.t-t;if(age>LIFE)break;if(age<0)continue;
      const r=FR*(1-age/LIFE),b=(a+1)%3,c=(a+2)%3,o=q.slice();o[a]=sg>0?-pad:dims[a]+pad;
      const pt=k=>{const u=o.slice(),f=k/8*2*Math.PI;u[b]+=r*Math.cos(f);u[c]+=r*Math.sin(f);return P(...u)};
      for(let k=0;k<8;k++)segs.push([pt(k),pt(k+1)])}
    const z=P(0,0,0);while(segs.length<FL*8)segs.push([z,z]);return segs}
  function prims(){const out=[],tr=box.tracked>=0?box.particles[box.tracked]:null;
    for(const p of box.particles){const s=box.species[p.s],me=p===tr;out.push({t:'sphere',p:P(p.x,p.y,p.z),r:s.r*enl*(me?1.15:1),color:me?TC:s.color||'#3050f8',mat:'atom',nofit:true,noshadow:opts.noshadow})}
    out.push({t:'line',segs:edges(),color:'ink'});
    if(FL)out.push({t:'line',segs:rings(),color:'#e5482b',opacity:1});
    if(opts.piston){const x=st.W+pad+plate/2;out.push({t:'box',p:P(x,st.H/2,st.D/2),s:[plate,st.H+2*pad,st.D+2*pad],mat:'steel'});
      out.push({t:'cyl',a:P(x+plate/2,st.H/2,st.D/2),b:P(st.Wmax+pad+st.Wmax*.35,st.H/2,st.D/2),r:Math.min(st.H,st.D)*.05,mat:'steel'})}
    if(st.div){const d=st.div,h=d.hole,H=st.H+2*pad,D=st.D+2*pad,cy=st.H/2,cz=st.D/2,th=plate*.6,x=d.x;
      /* four slabs around a square hole */
      out.push({t:'box',p:P(x,cy+(h+H/2)/2,cz),s:[th,H/2-h,D],mat:'glass'},{t:'box',p:P(x,cy-(h+H/2)/2,cz),s:[th,H/2-h,D],mat:'glass'},
        {t:'box',p:P(x,cy,cz+(h+D/2)/2),s:[th,2*h,D/2-h],mat:'glass'},{t:'box',p:P(x,cy,cz-(h+D/2)/2),s:[th,2*h,D/2-h],mat:'glass'})}
    if(box.tracked>=0){const pts=box.path().map(p=>P(...p)),segs=[];for(let i=1;i<pts.length;i++)segs.push([pts[i-1],pts[i]]);
      while(segs.length<K)segs.unshift([pts[0],pts[0]]);out.push({t:'line',segs:segs.slice(-K),color:TC,opacity:1})}
    return out}
  const model=()=>({aria:opts.aria||'A particle model of a gas in a box',prims:prims(),view:Object.assign({yaw:-24,pitch:20},opts.view||{}),
    scale:opts.scale===false?null:{len:1,unit:'nm'},fill:opts.fill||.74,ground:opts.ground,modes:false});
  const v=V.mount(vbox,model(),{aspect:opts.aspect||.6,controls:opts.controls});
  let playing=false,raf=null,last=0,gone=false;
  function redraw(){if(gone)return;if(!v.pose(prims()))v.set(model(),true);if(opts.onFrame)opts.onFrame(box.stats())}
  function frame(now){raf=null;if(!playing||gone)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(dt>0)box.step(dt*rate);redraw();raf=requestAnimationFrame(frame)}
  function paint(){const[a,b]=play.querySelectorAll('.gbrp>span');a.classList.toggle('off',playing);b.classList.toggle('off',!playing);a.ariaHidden=playing?'true':null;b.ariaHidden=playing?null:'true';stepB.disabled=playing}
  function setPlaying(on){if(gone)return;on=!!on&&!REDUCED;if(on===playing)return;playing=on;last=0;if(playing&&!raf)raf=requestAnimationFrame(frame);if(!playing&&raf){cancelAnimationFrame(raf);raf=null}paint()}
  play.onclick=()=>setPlaying(!playing);
  stepB.onclick=()=>{if(gone||playing)return;box.step(REDUCED?jump:slice);redraw()};
  /* off screen or hidden page: pause */
  let io=null;try{io=new IntersectionObserver(es=>{if(!es[es.length-1].isIntersecting)setPlaying(false)});io.observe(v.c)}catch(e){}
  const vis=()=>{if(document.hidden)setPlaying(false)};document.addEventListener('visibilitychange',vis);
  paint();if(opts.onFrame)opts.onFrame(box.stats());
  const api={root,viewer:v,box,ctl,play:()=>setPlaying(true),pause:()=>setPlaying(false),get playing(){return playing},
    step(n=1){if(gone)return;box.step(slice*n);redraw()},redraw,
    destroy(){if(gone)return;gone=true;playing=false;if(raf)cancelAnimationFrame(raf);raf=null;if(io)io.disconnect();document.removeEventListener('visibilitychange',vis);root._gb=null;
      for(const k of['clientWidth','clientHeight'])Object.defineProperty(v.c,k,{value:1,configurable:true});
      const i=(U2._loops||[]).indexOf(v.kick);if(i>=0)U2._loops.splice(i,1);v.destroy()}};
  root._gb=api;return api}

/* injected once: Play and Pause share one cell, so the button keeps the width of the longer word */
const STY=`.gbrp{display:inline-grid}.gbrp>span{grid-area:1/1}.gbrp>span.off{visibility:hidden}`;
if(typeof document!=='undefined'&&document.head&&!document.getElementById('u2gasbox')){const s=document.createElement('style');s.id='u2gasbox';s.textContent=STY;document.head.append(s)}

U2.gasbox={create,view,mb,rng,UNITS,slowdown};
})();
