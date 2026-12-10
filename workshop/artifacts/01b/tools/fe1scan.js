// scan Fe (form) positions: for each candidate pm, feasibility (count, best ratio, best (b)) of form badges 3, 6, 5, 2 with the joint rule
const BR=31,X0=355.4,Y0=252.5,px=(x,y)=>[X0+0.46286*x,Y0-(0.45604*y+0.01974*x)];
const base=[{"n":"0","x":177.2,"y":356.8,"r":62.05},{"n":"1","x":533.6,"y":341.6,"r":62.05},{"n":"2","x":294.0,"y":240.1,"r":31},{"n":"3","x":416.7,"y":234.9,"r":31},{"n":"4","x":355.4,"y":92.0,"r":31},{"n":"5","x":355.4,"y":177.3,"r":56.85},{"n":"6","x":355.4,"y":297.7,"r":56.85}];
const sd=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
function feas(P,own){const ownS=P.filter(p=>p.n===own),oth=P.filter(p=>p.n!==own),c=ownS[0];let n=0,best=null;
  const gapTo=(x,y,set)=>Math.min(...set.map(p=>Math.hypot(x-p.x,y-p.y)-p.r-BR));
  for(let x=c.x-200;x<=c.x+200;x+=1)for(let y=c.y-200;y<=c.y+200;y+=1){if(P.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+BR+14))continue;const g=gapTo(x,y,ownS),o=gapTo(x,y,oth);if(3*g>o)continue;
    let m=1e9;for(let u=0;u<oth.length;u++)for(let v=u+1;v<oth.length;v++)m=Math.min(m,sd(x,y,oth[u],oth[v]));if(m-BR<12)continue;n++;const sl=Math.min((o/3-g)/1,(m-BR-12));if(!best||sl>best.sl)best={x,y,sl:+sl.toFixed(1),r:+(g/o).toFixed(3),b:+(m-BR).toFixed(1)}}
  return {n,best}}
const mir=process.env.MIRROR==='1';
for(const xs of (process.env.XS||"385").split(",").map(Number))for(const ys of (process.env.YS||"-212").split(",").map(Number)){const [x,y]=px(xs,ys);const P=base.map(p=>Object.assign({},p));P[1].x=x;P[1].y=y;
  if(mir){const [a,b]=px(-xs,ys);P[0].x=a;P[0].y=b}
  const g=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)-a.r-b.r,gm=Math.min(g(P[1],P[3]),g(P[1],P[6]),g(P[1],P[5]));
  const r={};for(const o of ['3','6','5','2'])r[o]=feas(P,o);
  console.log(`Fe1 pm [${xs},${ys}] px (${x.toFixed(1)},${y.toFixed(1)}) bottom ${(y+62).toFixed(1)} right ${(x+62).toFixed(1)} gapUnit ${gm.toFixed(1)} | `+Object.entries(r).map(([k,v])=>`${k}: n${v.n} slack ${v.best&&v.best.sl} r${v.best&&v.best.r} b${v.best&&v.best.b}`).join(' | '))}
