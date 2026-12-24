// searches the start poses of the five waters at each corner so that no two molecules or ions meet at rest or on the way
const RAD=Math.PI/180,H2=52.25*RAD,R={O:37,H:30,Na:42.5,Cl:75.5},L=62,P=118;
const wp=(x,y,a)=>[[x,y,R.O+1.5],[x+L*Math.cos(a-H2),y+L*Math.sin(a-H2),R.H+1.5],[x+L*Math.cos(a+H2),y+L*Math.sin(a+H2),R.H+1.5]];
const FX=[[235,112,78*RAD],[402,112,105*RAD]];const near=(a,b)=>{while(b-a>Math.PI)b-=2*Math.PI;while(b-a<-Math.PI)b+=2*Math.PI;return b};
const NA_A=[-114,-50,14,82,150].map(a=>a*RAD),CL_A=[-75,-135,165,105,45].map(a=>a*RAD);
const byNa=a=>[104*Math.cos(a),104*Math.sin(a),a],byCl=a=>{const r=125.5+L;return [r*Math.cos(a),r*Math.sin(a),a+Math.PI+H2]};
function setup(k){const na=k==='na',fin=(na?NA_A.map(byNa):CL_A.map(byCl)).slice(0,3),off=na?[278,-52]:[-277,-44],s=na?1:-1;
  const slab=[];for(let r=0;r<2;r++)for(let c=0;c<4;c++){if(r===0&&c===0)continue;slab.push([-s*c*P,r*P,((c+r)%2===0)===na?R.Na:R.Cl])}
  const box=na?[-240,-278,540,184]:[-510,-278,240,184];return {na,fin,off,slab,box}}
const gap=(A,B)=>{let m=1e9;for(const a of A)for(const b of B)m=Math.min(m,Math.hypot(a[0]-b[0],a[1]-b[1])-a[2]-b[2]);return m};
const ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function cost(S,W){let c=0,mins=[1e9,1e9,1e9];const ion=(q)=>[[S.off[0]*q,S.off[1]*q,S.na?R.Na+3:R.Cl+3]];
  const f1=W.map((w,i)=>[S.fin[i][0],S.fin[i][1],near(w[2],S.fin[i][2])]),f2=f1;
  const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  const test=(M,q,ph,tol)=>{const G=M.map(m=>wp(m[0]+S.off[0]*q,m[1]+S.off[1]*q,m[2])),I=ion(q),X=[];
    for(let i=0;i<3;i++){for(const x of X){const g=gap(G[i],x);mins[ph]=Math.min(mins[ph],g);if(g<3)c+=3-g}for(let j=i+1;j<3;j++){const g=gap(G[i],G[j]);mins[ph]=Math.min(mins[ph],g);if(g<tol)c+=tol-g}const g=Math.min(gap(G[i],I),gap(G[i],S.slab));mins[ph]=Math.min(mins[ph],g);if(g<(ph?0:tol))c+=(ph?0:tol)-g;
      for(const d of G[i]){const o=Math.max(S.box[0]+d[2]-d[0],S.box[1]+d[2]-d[1],d[0]+d[2]-S.box[2],d[1]+d[2]-S.box[3]);if(o>0)c+=o}}};
  test(W,0,0,14);for(let t=.1;t<1;t+=.1)test(W.map((w,i)=>lerp(w,f1[i],t)),0,1,3);test(f1,0,1,0);for(let t=.05;t<1;t+=.05)test(f1.map((w,i)=>lerp(w,f2[i],t)),t,2,3);return [c,mins]}
let seed=+process.argv[3]||1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},gs=()=>rnd()+rnd()+rnd()+rnd()-2;
const S=setup(process.argv[2]),T0=Date.now();let best=null;
while(Date.now()-T0<20000&&!(best&&best[0]<.01)){let W=S.fin.map((f,i)=>[f[0]*1.35+gs()*90,f[1]*1.35+gs()*90,rnd()*6.283]),c=cost(S,W);
  for(let n=0;n<2500&&c[0]>.01;n++){const V=W.map(w=>w.slice()),i=Math.floor(rnd()*3),k=60*Math.exp(-n/900)+3;V[i][0]+=gs()*k;V[i][1]+=gs()*k;V[i][2]+=gs()*k/40;const d=cost(S,V);if(d[0]<=c[0]||rnd()<Math.exp((c[0]-d[0])/(k/3)))W=V,c=d}
  if(!best||c[0]<best[0])best=[c[0],W,c[1]]}
console.log(process.argv[2],'cost',best[0].toFixed(1),'gaps',best[2].map(x=>x.toFixed(1)).join(' '),JSON.stringify(best[1].map(w=>[Math.round(w[0]),Math.round(w[1]),Math.round((w[2]/RAD%360+360)%360)])));
