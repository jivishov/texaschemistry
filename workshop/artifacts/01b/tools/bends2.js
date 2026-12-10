// bends by optimisation (scratch): for each key segment, cubic offsets per moving group so that between the keys no two spheres overlap
// more than at the segment's keys plus 1 px, and a pair whose straight paths met keeps a gap of 8 px or more; least total bend
const E=require(process.argv[2]||'../build62/eng.js');
const name=process.argv[3],N=+(process.env.NS||72),GROW=+(process.argv[4]||60),TOL=+(process.argv[5]||1),SEGS=(process.argv[6]||"0,1,2").split(",").map(Number);
const S=E.scene(name),SC=E.SCN[name];SC.bends=SC.bends||{};
const keyBox=[0,1,2,3].map(k=>E.boxP(E.keyScr(S,k))).reduce((a,b)=>({x0:Math.min(a.x0,b.x0),y0:Math.min(a.y0,b.y0),x1:Math.max(a.x1,b.x1),y1:Math.max(a.y1,b.y1)}));
function evalSeg(a,sb){S.seg=[];const M=E.segModel(S,a),gi=M.gi,A=E.segAt(S,a,0),B=E.segAt(S,a,1),n=S.atoms.length;
  const ov=(P,i,j)=>P[i].r+P[j].r-Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);let viol=0,cnt=0,out=0;const bad=new Set();
  for(let q=1;q<N;q++){const P=E.segAt(S,a,q/N);P.forEach(p=>{const e=Math.max(0,keyBox.x0-(p.x-p.r),p.x+p.r-keyBox.x1,keyBox.y0-(p.y-p.r),p.y+p.r-keyBox.y1);if(e>out)out=e});
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(gi[i]===gi[j])continue;const kk=Math.max(ov(A,i,j),ov(B,i,j)),lim=sb&&sb.has(i+"-"+j)&&kk<-8?-8:Math.max(0,kk)+TOL,v=ov(P,i,j)-lim;
      if(v>1e-6){viol+=v*v;cnt++;bad.add(i+'-'+j)}}}
  return {viol,cnt,out,bad}}
const r1=v=>Math.round(v);
for(const a of SEGS){const old=SC.bends[a]||{};delete SC.bends[a];const r0=evalSeg(a);if(!r0.cnt){continue}
  const sb=r0.bad;S.seg=[];const M=E.segModel(S,a);const G=M.G.map((g,gx)=>({gx,pv:S.atoms[g.pv].name,move:Math.hypot(g.pb[0]-g.pa[0],g.pb[1]-g.pa[1])})).filter(g=>g.move>1);
  const x={};G.forEach(g=>x[g.pv]=process.env.START&&old[g.pv]?old[g.pv].slice():[0,0,0,0]);
  const cost=X=>{SC.bends[a]={};for(const k in X)if(X[k].some(v=>v))SC.bends[a][k]=X[k].map(r1);const r=evalSeg(a,sb);let mag=0;for(const k in X)mag+=Math.hypot(X[k][0],X[k][1])+Math.hypot(X[k][2],X[k][3]);
    return {c:r.viol*50+r.cnt*20+Math.max(0,r.out-GROW)*200+mag*.15,r}};
  let cur=JSON.parse(JSON.stringify(x)),best=cost(cur),T=60,seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  for(let it=0;it<5000;it++){const k=G[Math.floor(rnd()*G.length)].pv,nx=JSON.parse(JSON.stringify(cur)),step=T*(rnd()<.2?3:1);
    const c=Math.floor(rnd()*4);nx[k][c]+=(rnd()*2-1)*step;if(rnd()<.5)nx[k][(c+2)%4]+=(rnd()*2-1)*step;
    const nc=cost(nx);if(nc.c<best.c||rnd()<Math.exp((best.c-nc.c)/Math.max(.5,T))*0){cur=nx;best=nc}
    if(it%500===499)T=Math.max(4,T*.75)}
  // tidy: drop offsets that are not needed
  for(const k of Object.keys(cur)){const sv=cur[k];cur[k]=[0,0,0,0];const t=cost(cur);if(!(t.r.cnt===0&&t.r.out<=GROW))cur[k]=sv}
  const fin=cost(cur);S.seg=[];const st=E.segStats(S,a);
  console.log(JSON.stringify({scene:name,seg:a,bends:SC.bends[a],left:fin.r.cnt,out:r1(fin.r.out),path:r1(st.L),F:r1(st.F),straightPairs:[...sb].map(p=>p.split('-').map(i=>S.atoms[i].name+S.atoms[i].el).join('/'))}))}
