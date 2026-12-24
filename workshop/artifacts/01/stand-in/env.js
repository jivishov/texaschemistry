// jsdom + @napi-rs/canvas: runs a built deck (or a page made of head, runtime, shared, sims and test slides) with real canvas drawing and
// a layout shim for the few sizes the runtime reads. Not a browser: no CSS layout.
const {JSDOM,VirtualConsole}=require('/tmp/nc/node_modules/jsdom');const NC=require('/tmp/nc/node_modules/@napi-rs/canvas');
const F='/tmp/nc/node_modules/@fontsource/dm-sans/files/dm-sans-latin-';
for(const w of ['500','600','700'])NC.GlobalFonts.registerFromPath(F+w+'-normal.woff2','DM Sans');
for(const w of ['500'])NC.GlobalFonts.registerFromPath('/tmp/nc/node_modules/@fontsource/dm-sans/files/dm-sans-latin-ext-'+w+'-normal.woff2','DM Sans');
const TOK={};
module.exports.make=function(html,{theme='light',size,reduced=true,url='file:///deck.html'}={}){
  const vc=new VirtualConsole(),errors=[];vc.on('jsdomError',e=>{if(!/Not implemented|Could not load/.test(e.message))errors.push('jsdom: '+(e.detail&&e.detail.stack||e.message).slice(0,600))});vc.on('error',(...a)=>errors.push('console: '+a.join(' ')));vc.on('log',(...a)=>console.log('[page]',...a));
  /* tokens from the CSS text */
  const css=[...html.matchAll(/:root(\[data-theme="dark"\])?\{([^}]*)\}/g)],tok={};for(const m of css){if(m[1]&&theme!=='dark')continue;for(const q of m[2].matchAll(/--([\w-]+):([^;]+)/g))tok[q[1]]=q[2].trim()}
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:url+'?theme='+theme,beforeParse(w){
    w.matchMedia=q=>({matches:/reduce/.test(q)?reduced:false,addEventListener(){},removeEventListener(){}});
    w.DOMPoint=NC.DOMPoint;w.DOMMatrix=NC.DOMMatrix;w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};w.IntersectionObserver=w.ResizeObserver;w.CanvasGradient=undefined;
    w.Element.prototype.animate=()=>({finished:Promise.resolve(),cancel(){},onfinish:null});w.scrollTo=()=>{};
    const C=new WeakMap();w.HTMLCanvasElement.prototype.getContext=function(){let c=C.get(this);if(!c){const n=NC.createCanvas(this.width||300,this.height||150),x=n.getContext('2d');Object.defineProperty(x,'canvas',{value:this,configurable:true});c={n,x};C.set(this,c);this.__nc=n;const el=this;
        for(const k of ['width','height']){let v=el[k];Object.defineProperty(el,k,{configurable:true,get:()=>v,set(q){v=q;n[k]=q}})}}return c.x};
    w.HTMLCanvasElement.prototype.toDataURL=function(){return this.__nc.toDataURL()};
    const gcs=w.getComputedStyle.bind(w);w.getComputedStyle=(e,p)=>{if(e===w.document.documentElement)return {getPropertyValue:n=>tok[n.replace('--','')]||''};return gcs(e,p)};
    if(size){Object.defineProperty(w.HTMLElement.prototype,'clientWidth',{get(){return size(this).w}});Object.defineProperty(w.HTMLElement.prototype,'clientHeight',{get(){return size(this).h}});
      Object.defineProperty(w.HTMLElement.prototype,'offsetWidth',{get(){return size(this).w}});Object.defineProperty(w.HTMLElement.prototype,'offsetHeight',{get(){return size(this).h}})}
  }});
  return {dom,w:dom.window,errors,tok};
};
module.exports.NC=NC;
