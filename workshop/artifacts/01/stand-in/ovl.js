// canvas overlap check on every bench stage at rest and at five moments of each tween (the layout audit's canvas rules, no browser)
process.env.DECK=process.env.DECK||'/tmp/x';process.env.OUT='/tmp/w81/o2';
const {html,size,E}=require('./bench');const {instrument}=require('/home/user/texaschemistry/tools/slides-kit/audits/layout');
const theme=process.argv[2]||'light',motion=process.argv[3]==='motion',fs=require('fs');
const {w,errors}=E.make(html.replace('<script>/* theme','<script>('+instrument.toString().replace(/<\//g,'<\\/')+')();</script><script>/* theme'),{theme,size,reduced:!motion});
const tol=2,cut=(a,b)=>{const ox=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),oy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);return ox>tol&&oy>tol?[Math.round(ox),Math.round(oy)]:null},ins=(a,b)=>a.x0>=b.x0-tol&&a.x1<=b.x1+tol&&a.y0>=b.y0-tol&&a.y1<=b.y1+tol;
const cor=l=>[[l.x0,l.y0],[l.x1,l.y0],[l.x0,l.y1],[l.x1,l.y1]],inD=(l,d,R)=>cor(l).every(([x,y])=>Math.hypot(x-d.cx,y-d.cy)<=R);
const dc=(l,s)=>{const d=s.disc,R=d.r-tol;if(R<=0||inD(l,d,R))return null;const nx=Math.min(Math.max(d.cx,l.x0),l.x1),ny=Math.min(Math.max(d.cy,l.y0),l.y1);return Math.hypot(nx-d.cx,ny-d.cy)>R?null:[Math.round(R-Math.hypot(nx-d.cx,ny-d.cy))]};
function hits(h){const B=h.__boxes;if(!B)return ['no paint'];const out=[],labs=[];B.labels.forEach(l=>{const m=labs.find(m=>m.text===l.text&&Math.abs(m.x0-l.x0)<.5&&Math.abs(m.y0-l.y0)<.5);if(m)m.i=Math.max(m.i,l.i);else labs.push({...l})});
  const sh=labs.filter(l=>!B.shapes.some(s=>s.i>l.i&&s.opaque&&(s.disc?inD(l,s.disc,s.disc.r+tol):ins(l,s))));const same=(a,b)=>a.scene&&a.scene===b.scene;
  for(let i=0;i<sh.length;i++)for(let j=i+1;j<sh.length;j++){if(same(sh[i],sh[j]))continue;const x=cut(sh[i],sh[j]);if(x)out.push(sh[i].text+' ∩ '+sh[j].text+' '+x)}
  for(const l of sh)for(const s of B.shapes){if(same(l,s)||l.own!=null&&l.own===s.i)continue;const x=s.disc?dc(l,s):(!ins(l,s)?cut(l,s):null);if(x)out.push(l.text+' ∩ '+s.kind+' '+x+' @'+[l.x0,l.y0].map(Math.round))}
  const P=B.shapes[0],m=[...B.labels,...B.shapes.slice(1)].reduce((q,b)=>{const v=Math.min(b.x0-P.x0-2,b.y0-P.y0-2,P.x1-2-b.x1,P.y1-2-b.y1);return v<q[0]?[v,b.text||b.kind]:q},[1e9,'']);if(m[0]<12)out.push('margin '+m[0].toFixed(1)+' '+m[1]);return out}
const zz=ms=>new Promise(r=>setTimeout(r,ms));
setTimeout(async()=>{const D=w.Deck;let bad=0,n=0;const L=D.slides.map((S,i)=>({i,S,h:S.el.querySelector('.sim')}));
  for(const {i,S,h} of L){D.go(i,0);const m=D.sims[h.id],st=m.get();const at=(tag)=>{n++;const H=[...new Set(hits(h))];if(H.length){bad++;console.log(tag,H.slice(0,6).join(' | '))}};
    if(!motion){at(h.dataset.sim+' '+st);continue}
    const prev=L[i-1];if(!prev||prev.h.dataset.sim!==h.dataset.sim)continue;const ps=D.sims[prev.h.id].get();if(ps.split('/')[0]!==st.split('/')[0]&&/^(bench|tubes)/.test(h.dataset.sim)&&!(ps.startsWith('oil')&&st==='oil'))continue;if(['sum','cl','hold','ice'].includes(st))continue;
    m.set(ps,true);await zz(40);m.set(st);for(let k=0;k<6;k++){await zz(k?260:60);at(h.dataset.sim+' '+ps+' → '+st+' +'+(60+k*260)+'ms');if(process.argv[4]&&(h.dataset.sim+':'+st)===process.argv[4])fs.writeFileSync('/tmp/w81/out/tw'+k+'-'+theme+'.png',h.querySelector('canvas').__nc.toBuffer('image/png'))}}
  console.log('paints',n,'with hits',bad,'errors',errors.length,errors[0]||'');process.exit(0)},600);
