// feasible badge places (ratio<=RMAX, (b) margin>=BMIN, clear 14) for OWN on a STEP px grid; prints count and the 8 best by own-distance, plus region extents
const BR=31,RMAX=+(process.env.RMAX||1/3),BMIN=+(process.env.BMIN||12),STEP=+(process.env.STEP||1);
const P=JSON.parse(process.env.ATOMS),own=process.env.OWN.split(','),ownS=P.filter(p=>own.includes(p.n)),oth=P.filter(p=>!own.includes(p.n));
const gapTo=(x,y,set)=>Math.min(...set.map(p=>Math.hypot(x-p.x,y-p.y)-p.r-BR));
const sd=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
const betw=(x,y,O)=>{let m=Infinity;for(let u=0;u<O.length;u++)for(let v=u+1;v<O.length;v++)m=Math.min(m,sd(x,y,O[u],O[v]));return m};
const c=ownS[0],out=[];
for(let x=c.x-260;x<=c.x+260;x+=STEP)for(let y=c.y-260;y<=c.y+260;y+=STEP){if(P.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+BR+14))continue;const g=gapTo(x,y,ownS),o=gapTo(x,y,oth);if(g>RMAX*o)continue;const b=betw(x,y,oth)-BR;if(b<BMIN)continue;out.push({x:+x.toFixed(1),y:+y.toFixed(1),r:+(g/o).toFixed(3),own:+g.toFixed(1),b:+b.toFixed(1),ang:Math.round(Math.atan2(y-c.y,x-c.x)*180/Math.PI)})}
out.sort((a,b)=>a.own-b.own);
const angs=[...new Set(out.map(o=>Math.round(o.ang/10)*10))].sort((a,b)=>a-b);
console.log('OWN',own.join(),'feasible',out.length,'angle bins',angs.join(' '));out.slice(0,8).forEach(o=>console.log(JSON.stringify(o)));
if(process.env.DUMP)require('fs').writeFileSync(process.env.DUMP,JSON.stringify(out));
