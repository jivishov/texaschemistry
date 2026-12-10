// the lowest box top the O4 badge allows at each key (feasible (a)+(b) place with the largest y - BR - 2), fe frame
const BR=31,sd=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;let t=L2?((x-a.x)*dx+(y-a.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
const K={start:[["0",355.4,177.3,62.05],["1",355.4,297.7,62.05],["2",287.0,240.4,31],["3",423.7,234.6,31],["4",355.4,87.0,31],["5",191.9,394.9,56.85],["6",518.9,381.0,56.85]],
 move:[["0",191.9,394.9,62.05],["1",518.9,381.0,62.05],["2",279.6,247.5,31],["3",431.1,241.1,31],["4",355.4,64.6,31],["5",355.4,170.0,56.85],["6",355.4,318.6,56.85]],
 form:[["0",191.9,394.9,62.05],["1",518.9,381.0,62.05],["2",294,240.1,31],["3",416.7,234.9,31],["4",355.4,92,31],["5",355.4,177.3,56.85],["6",355.4,297.7,56.85]]};
for(const [k,A] of Object.entries(K)){const P=A.map(([n,x,y,r])=>({n,x,y,r})),own=P.filter(p=>p.n==='4'),oth=P.filter(p=>p.n!=='4'),c=own[0];const g=(x,y,s)=>Math.min(...s.map(p=>Math.hypot(x-p.x,y-p.y)-p.r-BR));
  let best=null;for(let x=c.x-200;x<=c.x+200;x+=.5)for(let y=c.y-200;y<=c.y+200;y+=.5){if(P.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+BR+14))continue;if(3*g(x,y,own)>g(x,y,oth))continue;
    let m=1e9;for(let u=0;u<oth.length;u++)for(let v=u+1;v<oth.length;v++)m=Math.min(m,sd(x,y,oth[u],oth[v]));if(m<BR+12)continue;const top=Math.min(y-BR-2,...P.map(p=>p.y-p.r-1.5));if(!best||top>best.top)best={x,y,top:+top.toFixed(1)}}
  console.log(k,'O4 sphere top',(c.y-31-1.5).toFixed(1),'lowest top with its badge',JSON.stringify(best))}
