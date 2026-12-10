// best (lowest) one-third ratio for a badge of OWN on a 1 px grid, keeping clear 14 from every sphere; also reports (b) at that place
const BR=31;const P=JSON.parse(process.env.ATOMS),own=process.env.OWN.split(','),ownS=P.filter(p=>own.includes(p.n)),oth=P.filter(p=>!own.includes(p.n));
const gapTo=(x,y,set)=>Math.min(...set.map(p=>Math.hypot(x-p.x,y-p.y)-p.r-BR));
const sd=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
const betw=(x,y,O)=>{let m=Infinity;for(let u=0;u<O.length;u++)for(let v=u+1;v<O.length;v++)m=Math.min(m,sd(x,y,O[u],O[v]));return m};
let best=null;const c=ownS[0];
for(let x=c.x-250;x<=c.x+250;x+=1)for(let y=c.y-250;y<=c.y+250;y+=1){if(P.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+BR+14))continue;const r=gapTo(x,y,ownS)/gapTo(x,y,oth);if(!best||r<best.r)best={x,y,r,own:gapTo(x,y,ownS),oth:gapTo(x,y,oth),b:betw(x,y,oth)-BR}}
console.log(JSON.stringify(best))
