// "outward, lower, or both" only: the two loose atoms at pm (∓x, y) with x >= 353.2, y <= -297 (01a: ±353.2, -297). For each, can the badge of
// TARGET meet (a) one-third and (b) not-between (clear 14 from every sphere)? Report the lowest box bottom it needs (fe frame: Fe₂O₃ upper Fe at y 177.3).
const BR=31,X0=355.4,Y0=252.5,px=(x,y)=>[X0+0.46286*x,Y0-(0.45604*y+0.01974*x)];
const KEY=process.env.KEY||'start';
const unit=KEY==='start'?[["0",0,165,62.05],["1",0,-99,62.05],["2",-147.6,33,31],["3",147.6,33,31],["4",0,363,31]]:[["2",-132.5,33,31],["3",132.5,33,31],["4",0,352,31],["5",0,165,56.85],["6",0,-99,56.85]];
const loose=KEY==='start'?["5","6",56.85]:["0","1",62.05],T=KEY==='start'?"1":"6";
const sd=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
let res=[];
for(let X=353.2;X<=+(process.env.XMAX||753.2);X+=+(process.env.XS||25))for(let Y=-297;Y>=+(process.env.YMIN||-497);Y-=+(process.env.YS||10)){
  const P=unit.map(([n,x,y,r])=>{const q=px(x,y);return {n,x:q[0],y:q[1],r}});const a=px(-X,Y),b=px(X,Y);P.push({n:loose[0],x:a[0],y:a[1],r:loose[2]},{n:loose[1],x:b[0],y:b[1],r:loose[2]});
  const own=P.filter(p=>p.n===T),oth=P.filter(p=>p.n!==T),c=own[0];const g=(x,y,s)=>Math.min(...s.map(p=>Math.hypot(x-p.x,y-p.y)-p.r-BR));
  let lowB=Infinity;for(let x=c.x-220;x<=c.x+220;x+=1)for(let y=c.y-220;y<=c.y+220;y+=1){if(P.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+BR+14))continue;if(3*g(x,y,own)>g(x,y,oth))continue;
    let m=1e9;for(let u=0;u<oth.length;u++)for(let v=u+1;v<oth.length;v++)m=Math.min(m,sd(x,y,oth[u],oth[v]));if(m<BR+12)continue;lowB=Math.min(lowB,Math.max(y+BR+2,...P.map(p=>p.y+p.r)))}
  res.push({X,Y,atomsBottom:+Math.max(...P.map(p=>p.y+p.r)).toFixed(1),need:isFinite(lowB)?+lowB.toFixed(1):null,right:+(b[0]+loose[2]).toFixed(1),left:+(a[0]-loose[2]).toFixed(1)})}
const f=res.filter(r=>r.need!=null).sort((a,b)=>a.need-b.need);console.log(KEY,'target',T,'grid',res.length,'feasible',f.length);f.slice(0,5).forEach(r=>console.log(JSON.stringify(r)));
console.log('01a spot',JSON.stringify(res.find(r=>r.X===353.2&&r.Y===-297)));
