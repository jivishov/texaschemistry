// the flight's sky, sampled from the final deck's canvas (reduced motion, end states): the sky's darkest and lightest strip right of
// the axis and the contrast of --ink (outlines) and --muted against them. DECK=... node skyprobe.js
const {chromium}=require('playwright');const F=require(process.cwd()+'/parts/lessons/7-5/facts');const {contrast}=F;
(async()=>{const b=await chromium.launch();for(const th of ['light','dark']){const p=await b.newPage({viewport:{width:1600,height:900}});await p.emulateMedia({reducedMotion:'reduce'});
await p.goto('file://'+process.env.DECK+'?theme='+th);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);
for(const [s,f,host] of [[15,8,'s15-sim'],[16,7,'s16-sim']]){await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(1500);
 const r=await p.evaluate(host=>{const cv=document.querySelector('#'+host+' canvas');const x=cv.getContext('2d');const W=cv.width,H=cv.height;
  const cs=getComputedStyle(document.documentElement),hex=s=>{const q=document.createElement('canvas').getContext('2d');q.fillStyle=s;return q.fillStyle};
  // sample a column 30 px inside the right edge, every 6 device px; keep pixels that are not the panel
  const k=W/cv.clientWidth;const col=[];for(const xc of [150,156,162]){const xs=Math.round(xc*k);for(let y=0;y<H;y+=6){const d=x.getImageData(xs,y,1,1).data;if(d[3]===255)col.push('#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''))}}
  return {col,ink:hex(cs.getPropertyValue('--ink').trim()),muted:hex(cs.getPropertyValue('--muted').trim()),an:hex(cs.getPropertyValue('--an').trim()),W,H}},host);
 const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};const n=parseInt(c.slice(1),16);return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)};
 const cnt={};r.col.forEach(c=>cnt[c]=(cnt[c]||0)+1);const near=(a,b)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return Math.abs((A>>16)-(B>>16))+Math.abs((A>>8&255)-(B>>8&255))+Math.abs((A&255)-(B&255))<12};const uniq=Object.keys(cnt).filter(c=>cnt[c]>=4&&!near(c,r.ink));const sorted=uniq.sort((a,b)=>L(a)-L(b));const dark=sorted[0],light=sorted[sorted.length-1];
 console.log(th,'slide',s+'.'+f,'sky strips sampled',uniq.length,'darkest',dark,'lightest',light,'| --ink on darkest',contrast(r.ink,dark).toFixed(2),'on lightest',contrast(r.ink,light).toFixed(2),'| --muted on darkest',contrast(r.muted,dark).toFixed(2),'lightest',contrast(r.muted,light).toFixed(2),'| --an on darkest',contrast(r.an,dark).toFixed(2))}
await p.close()}await b.close()})();
