// the picked-option style: on slide 6's check click the wrong option A, then the right option B; on slide 4 pick Predict now Q1's A.
// DECK=... THEME=... OUTD=dir node picked.js ; JPEG shots and the measured ratios
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});await p.emulateMedia({reducedMotion:'reduce'});
const th=process.env.THEME,O=process.env.OUTD;await p.goto('file://'+process.env.DECK+'?theme='+th);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);await p.waitForTimeout(400);
const meas=async(sel)=>p.evaluate((sel)=>{const rgb=s=>{const m=s.match(/rgba?\(([^)]+)\)/);const a=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [a[0],a[1],a[2],a.length>3?a[3]:1]};
 const L=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const R=(a,b)=>{const x=L(a),y=L(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};
 const mix=(c,d,a)=>[c[0]*(1-a)+d[0]*a,c[1]*(1-a)+d[1]*a,c[2]*(1-a)+d[2]*a,1];
 const under=e=>{const ch=[];for(let a=e.parentElement;a;a=a.parentElement)ch.unshift(a);let C=[255,255,255,1],o=1;for(const a of ch){const s=getComputedStyle(a);o*=parseFloat(s.opacity);const bg=rgb(s.backgroundColor);if(bg[3]>0)C=mix(C,bg,bg[3]*o)}return [C,o]};
 const out={};document.querySelectorAll(sel).forEach(e=>{const s=getComputedStyle(e);const [U,o0]=under(e);const o=o0*parseFloat(s.opacity);const bg=rgb(s.backgroundColor);const B=bg[3]>0?mix(U,bg,bg[3]*o):U;
   const tc=mix(B,rgb(s.color),o);const bc=mix(U,rgb(s.borderTopColor),o);const badge=e.querySelector('b');let bb=null;
   if(badge){const sb=getComputedStyle(badge);const bgb=rgb(sb.backgroundColor);const Bb=bgb[3]>0?mix(B,bgb,bgb[3]*o):B;bb={badge_text:R(mix(Bb,rgb(sb.color),o),Bb),badge_on_option:R(Bb,B)}}
   out[e.id||('opt'+[...e.parentElement.children].indexOf(e))]={cls:e.className,opacity:+o.toFixed(2),text_on_fill:R(tc,B),border_on_under:R(bc,U),fill_on_under:R(B,U),...bb}});
 const fb=document.querySelector('.slide.current .fb.on');if(fb){const s=getComputedStyle(fb);const [U]=under(fb);const bg=rgb(s.backgroundColor);const B=bg[3]>0?mix(U,bg,bg[3]):U;out.feedback={text:fb.textContent.trim().slice(0,90),text_on_fill:R(rgb(s.color),B)}}
 return out},sel);
const rec={};
// slide 6: the check frame (the first frame of slide 6 that shows #s06-check with its options unmarked)
const fr=await p.evaluate(()=>{const S=Deck.slides[5];for(let i=0;i<S.frames.length;i++){Deck.go(5,i);const c=document.getElementById('s06-check');if(c&&c.getClientRects().length&&getComputedStyle(c).visibility!=='hidden'&&!document.querySelector('#s06-check .opt.right, #s06-check .opt.ok, #s06-check .opt.correct'))return i}return -1});
await p.evaluate(f=>Deck.go(5,f),fr);await p.waitForTimeout(300);rec.frame='6.'+fr;rec.before=await meas('#s06-check .opt');
await p.click('#s06-a');await p.waitForTimeout(400);rec.wrong=await meas('#s06-check .opt');await p.screenshot({path:O+'/picked-'+th+'-1-wrong.jpg',type:'jpeg',quality:82});
await p.click('#s06-b');await p.waitForTimeout(400);rec.right=await meas('#s06-check .opt');await p.screenshot({path:O+'/picked-'+th+'-2-right.jpg',type:'jpeg',quality:82});
await p.evaluate(()=>Deck.go(3,0));await p.waitForTimeout(300);await p.locator('#s04-q1 .opt').first().click();await p.waitForTimeout(400);rec.predict=await meas('#s04-q1 .opt');await p.screenshot({path:O+'/picked-'+th+'-3-predict.jpg',type:'jpeg',quality:82});
fs.writeFileSync(O+'/picked-'+th+'.json',JSON.stringify(rec,null,1));console.log(th,JSON.stringify(rec));await b.close()})();
