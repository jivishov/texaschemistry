// a stand-in for playwright: the page is jsdom with node-canvas drawing (env.js); no CSS layout, no real rendering. For audits that read text, classes and state only.
const E=require('/tmp/w81/env.js'),fs=require('fs');
const BH={b10:62,b20:124,b11:106,b12:150,b21:168,b22:210};
function size(e){if(!e.classList)return {w:0,h:0};if(e.classList.contains('ptrow')){const c=[...e.classList].find(x=>BH[x]);return {w:1472,h:BH[c]||62}}
  if(e.classList.contains('sim')){const s=e.closest('.slide').className;if(/t-hook/.test(s))return {w:1472,h:498};if(/t-launch/.test(s))return {w:1472,h:480};if(/t-example/.test(s))return {w:835,h:687};if(/t-summary/.test(s))return {w:900,h:640};return {w:1472,h:687}}
  if(e.classList.contains('slide'))return {w:1600,h:828};return {w:100,h:40}}
/* which elements take up space: display none on the element or an ancestor means no boxes; the sizes are invented */
function shim(w){const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(w.getComputedStyle(x).display==='none')return false;return !!e.isConnected};
  const pr=w.Element.prototype;pr.getBoundingClientRect=function(){const ok=shown(this),s=ok?size(this):{w:0,h:0};return {left:0,top:0,x:0,y:0,width:s.w,height:s.h,right:s.w,bottom:s.h}};
  w.Range.prototype.getClientRects=function(){return []};w.Range.prototype.getBoundingClientRect=function(){return {left:0,top:0,x:0,y:0,width:0,height:0,right:0,bottom:0}};
  pr.getClientRects=function(){return shown(this)?[this.getBoundingClientRect()]:[]}}
const zz=ms=>new Promise(r=>setTimeout(r,ms));
function page(copts){let P={h:{console:[],pageerror:[]},init:[]};
  const src=(f,a)=>typeof f==='string'?f:'('+f.toString()+')('+(a===undefined?'':JSON.stringify(a))+')';
  const p={on(k,f){(P.h[k]=P.h[k]||[]).push(f)},context:()=>({close:async()=>{}}),async addInitScript(f){P.init.push(typeof f==='string'?f:'('+f.toString()+')();')},
    async goto(url){const u=new URL(url),th=u.searchParams.get('theme')||'light';let html=fs.readFileSync(decodeURIComponent(u.pathname),'utf8');
      const pre='<script>'+P.init.join('\n').replace(/<\//g,'<\\/')+'</script>';html=html.replace('<head>','<head>'+pre);
      const m=E.make(html,{theme:th,size,reduced:copts.reducedMotion==='reduce',url:'file://'+u.pathname});P.m=m;P.w=m.w;shim(m.w);if(u.hash)m.w.location.hash=u.hash;await zz(300);
      m.errors.forEach(e=>P.h.pageerror.forEach(f=>f(new Error(e))))},
    async waitForFunction(f,a){for(let i=0;i<200;i++){if(P.w.eval(src(f,a)))return;await zz(50)}throw new Error('waitForFunction timeout')},
    waitForTimeout:ms=>zz(process.env.FAST?Math.min(ms,+process.env.FAST):ms),async evaluate(f,a){let r=P.w.eval(src(f,a));if(r&&typeof r.then==='function')r=await r;return r===undefined?undefined:JSON.parse(JSON.stringify(r))},
    keyboard:{async press(k){const kk=k==='.'?'.':k;P.w.dispatchEvent(new P.w.KeyboardEvent('keydown',{key:kk,bubbles:true,cancelable:true}))},async down(k){return this.press(k)},async up(){}},
    async click(sel){return this.locator(sel).click()},locator(sel){const m=/^(.*?) >> nth=(\d+)$/.exec(sel),q=m?m[1]:sel,n=m?+m[2]:0;return {click:async()=>P.w.document.querySelectorAll(q)[n].dispatchEvent(new P.w.MouseEvent('click',{bubbles:true,cancelable:true}))}},async screenshot(o){if(o&&o.path)require('fs').writeFileSync(o.path,'')},async setViewportSize(){},async close(){P.w&&P.w.close()},async emulateMedia(){}};return p}
module.exports={chromium:{async launch(){return {newContext:async(o={})=>({newPage:async()=>page(o),close:async()=>{}}),newPage:async()=>page({}),close:async()=>{}}}}};
