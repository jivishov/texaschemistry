// Scratch scan for brief 03 (deck 6.6): every zoom state of the deck, at one viewport and theme.
//  (1) canvas crops: for every zoomed canvas part or animation, each label (every fillText of the latest paint, its ink box with the font
//      in use and the transform applied) is wholly inside the visible crop or wholly outside it, 2 px clear (host px; and 2 canvas px);
//      the rounded corners of the crop count. Shapes (fills and strokes of the latest paint) cut by the crop are listed (rule C).
//  (2) re-flow: in every re-flow zoom (.zflow), no two leaf text boxes, chips or badges overlap by more than 2 px, and no box runs more
//      than 2 screen px into or past its card's border (or the unit root's).
// The clip-path is read as the browser serializes inset(): 1 to 4 values (equal sides collapse, as in margin).
// Started from workshop/artifacts/03/zoom-ref/all.js; the label log is reset per paint (a clearRect over the whole canvas, measured
// with the transform applied), so it holds the latest paint only.
// Brief 04 (deck 6.5): copied unchanged from workshop/artifacts/03/crops/scan.js but for one more list in the JSON, R.inside: per canvas
// zoom state, the labels wholly inside the visible crop (to compare a unit's own labels before and after); the counts are the same.
// usage: node scan.js <deck.html> <theme> <W> <H> <dsf> <out.json> [slide list "3,6,15"]
const {chromium}=require('playwright');const fs=require('fs');
const [deck,theme,VW,VH,DSF,OUTF,ONLY]=process.argv.slice(2);
const only=ONLY?ONLY.split(',').map(Number):null;
(async()=>{const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:+VW,height:+VH},deviceScaleFactor:+DSF,reducedMotion:'reduce'});
 await ctx.addInitScript(()=>{window.__TX=new Map();window.__SH=new Map();const P=CanvasRenderingContext2D.prototype,ft=P.fillText,cr=P.clearRect;
   const tp=(c,x,y)=>{const T=c.getTransform();return T.transformPoint(new DOMPoint(x,y))};
   P.clearRect=function(x,y,w,h){const T=this.getTransform();if(Math.abs(w*T.a)>=this.canvas.width*.9&&Math.abs(h*T.d)>=this.canvas.height*.9){window.__TX.set(this.canvas,[]);window.__SH.set(this.canvas,[])}return cr.apply(this,arguments)};
   P.fillText=function(t,x,y){try{if(this.globalAlpha>.05&&String(t).trim()){const m=this.measureText(String(t));
     const x0=x-m.actualBoundingBoxLeft,x1=x+m.actualBoundingBoxRight,y0=y-m.actualBoundingBoxAscent,y1=y+m.actualBoundingBoxDescent;
     const pts=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(([a,c])=>tp(this,a,c));
     const L=window.__TX.get(this.canvas)||[];L.push({t:String(t),font:this.font,x0:Math.min(...pts.map(p=>p.x)),x1:Math.max(...pts.map(p=>p.x)),y0:Math.min(...pts.map(p=>p.y)),y1:Math.max(...pts.map(p=>p.y))});window.__TX.set(this.canvas,L)}}catch(e){}
     return ft.apply(this,arguments)};
   /* shapes: the bounding box of the current path (transformed control points), recorded at fill and stroke */
   const PB=new WeakMap(),pb=c=>{let v=PB.get(c);if(!v){v={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};PB.set(c,v)}return v};
   const addP=(c,x,y)=>{const q=tp(c,x,y),v=pb(c);v.x0=Math.min(v.x0,q.x);v.y0=Math.min(v.y0,q.y);v.x1=Math.max(v.x1,q.x);v.y1=Math.max(v.y1,q.y)};
   const wrap=(n,f)=>{const o=P[n];P[n]=function(){try{f(this,...arguments)}catch(e){}return o.apply(this,arguments)}};
   wrap('beginPath',c=>PB.set(c,{x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}));
   wrap('moveTo',(c,x,y)=>addP(c,x,y));wrap('lineTo',(c,x,y)=>addP(c,x,y));
   wrap('bezierCurveTo',(c,a,b2,d,e,x,y)=>{addP(c,a,b2);addP(c,d,e);addP(c,x,y)});wrap('quadraticCurveTo',(c,a,b2,x,y)=>{addP(c,a,b2);addP(c,x,y)});
   wrap('arc',(c,x,y,r)=>{addP(c,x-r,y-r);addP(c,x+r,y+r)});wrap('ellipse',(c,x,y,rx,ry)=>{const r=Math.max(rx,ry);addP(c,x-r,y-r);addP(c,x+r,y+r)});
   wrap('rect',(c,x,y,w,h)=>{addP(c,x,y);addP(c,x+w,y+h)});wrap('roundRect',(c,x,y,w,h)=>{addP(c,x,y);addP(c,x+w,y+h)});
   const rec=(c,kind,box)=>{if(c.globalAlpha<=.05||!(box.x1>box.x0||box.y1>box.y0))return;const L=window.__SH.get(c.canvas);if(!L)return;L.push(Object.assign({kind},box))};
   wrap('fill',c=>rec(c,'fill',Object.assign({},pb(c))));
   wrap('stroke',c=>{const v=pb(c),T=c.getTransform(),e=c.lineWidth*Math.abs(T.a)/2;rec(c,'stroke',{x0:v.x0-e,y0:v.y0-e,x1:v.x1+e,y1:v.y1+e})});
   wrap('fillRect',(c,x,y,w,h)=>{const a=tp(c,x,y),d=tp(c,x+w,y+h);rec(c,'fillRect',{x0:Math.min(a.x,d.x),y0:Math.min(a.y,d.y),x1:Math.max(a.x,d.x),y1:Math.max(a.y,d.y)})});
 });
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(deck)+'?theme='+theme);await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);await p.waitForTimeout(800);
 const ns=await p.evaluate(()=>Deck.slides.length);
 const R={deck,theme,viewport:VW+'x'+VH+'@'+DSF,states:0,canvasStates:0,reflowStates:0,cuts:[],corner:[],shapes:[],reflow:[],reflowOff:[],inside:[],errs};
 for(let s=0;s<ns;s++){if(only&&!only.includes(s+1))continue;const nf=await p.evaluate(s=>Deck.slides[s].frames.length,s);
  for(let f=0;f<nf;f++){await p.evaluate(([s,f])=>Deck.go(s,f),[s,f]);await p.waitForTimeout(450);
   const units=await p.evaluate(()=>Deck.zoomUnits());
   for(let i=0;i<units.length;i++){await p.keyboard.press('.');await p.waitForTimeout(i===0?450:260);R.states++;
    const o=await p.evaluate(()=>{const st=Deck.state();if(!st.zoomMode)return null;
     if(st.zoomMode==='transform'){const el=document.querySelector('.slide.current .zoomed');if(!el)return {err:'no zoomed element'};const cv=el.querySelector(':scope>canvas');if(!cv)return {kind:'nocanvas'};
       const W=el.offsetWidth,H=el.offsetHeight,er=el.getBoundingClientRect(),s=er.width/W,sr=document.getElementById('stage').getBoundingClientRect(),cr=cv.getBoundingClientRect();
       let C={x0:0,y0:0,x1:W,y1:H},rad=0;const m=/inset\(([-\d.px ]+?)(?:\s*round ([\d.]+)px)?\)/.exec(el.style.clipPath||'');
       /* the browser serializes inset() like margin: 1 to 4 values (equal sides collapse) */
       if(m){const v=m[1].trim().split(/\s+/).map(parseFloat),t=v[0],r=v.length>1?v[1]:t,bt=v.length>2?v[2]:t,l=v.length>3?v[3]:r;C={x0:l,y0:t,x1:W-r,y1:H-bt};rad=m[2]?+m[2]:0}
       else if(el.style.clipPath)return {err:'clip not parsed: '+el.style.clipPath};
       const S={x0:(sr.left-er.left)/s,y0:(sr.top-er.top)/s,x1:(sr.right-er.left)/s,y1:(sr.bottom-er.top)/s};
       const V={x0:Math.max(C.x0,S.x0),y0:Math.max(C.y0,S.y0),x1:Math.min(C.x1,S.x1),y1:Math.min(C.y1,S.y1)};
       const kx=(cr.width/cv.width)/s,ky=(cr.height/cv.height)/s,ox=(cr.left-er.left)/s,oy=(cr.top-er.top)/s,cpx=1/kx; // canvas px per host px
       const tr=q=>({x0:ox+q.x0*kx,x1:ox+q.x1*kx,y0:oy+q.y0*ky,y1:oy+q.y1*ky});
       const L=(window.__TX.get(cv)||[]).map(q=>Object.assign(tr(q),{t:q.t,font:q.font})),SH=(window.__SH.get(cv)||[]).map(q=>Object.assign(tr(q),{kind:q.kind}));
       return {kind:'canvas',id:el.id,label:'',z:st.zoomScale,idx:st.zoomIndex,C,V,rad,W,H,clip:el.style.clipPath||'',L,SH,cpx}}
     const z=document.querySelector('.slide.current .zflow');if(!z)return {kind:'noflow'};
     /* the layout audit's box rules, rooted at the re-flowed copy */
     const st2=document.getElementById('stage').getBoundingClientRect(),k=st2.width/1600;
     const CARD='.card,.phase,.wcard,.item,.key,.colh,.cer-box',CHIP='.chip,.badge,.sbadge,.es,.rail li,.legend>span,.scale span,.opt',
       TEXT='p,li,td,th,h2,.line,.cell,.rh,.q,.ans,.fb,.tag,.term,.mean,.k,.small,.cap,.nm,.fm,.bt,.why,.big,.hdr';
     const css=e=>getComputedStyle(e),opa=e=>{let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)o*=parseFloat(css(x).opacity);return o};
     const vis=e=>{const c=css(e);return c.visibility==='visible'&&c.display!=='none'&&opa(e)>0};
     const sized=r=>r.width>0&&r.height>0;const cvb=r=>({x0:(r.left-st2.left)/k,y0:(r.top-st2.top)/k,x1:(r.right-st2.left)/k,y1:(r.bottom-st2.top)/k});
     const BLK=new Set(['block','flex','grid','list-item','table-cell','table-row']),IB=new Set(['inline-block','inline-flex','inline-grid']),NAMED=CARD+','+CHIP;
     const boxy=e=>{const d=css(e).display;return BLK.has(d)||IB.has(d)&&e.matches(NAMED)};
     const any=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.trim()&&vis(n.parentElement))return true;return false};
     const owners=new Set();{const w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.nodeValue.trim())continue;let e=n.parentElement;if(!e||!vis(e))continue;
       const g=document.createRange();g.selectNodeContents(n);if(![...g.getClientRects()].some(sized))continue;while(e&&e!==z&&!boxy(e))e=e.parentElement;if(e&&e!==z)owners.add(e)}}
     const txt=s=>{s=String(s).replace(/\s+/g,' ').trim();return s.length>40?s.slice(0,39)+'…':s};
     const nm=e=>'<'+e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).join('.'):'')+'> "'+txt(e.textContent)+'"';
     const boxes=[];for(const e of z.querySelectorAll('*')){if(!boxy(e))continue;const kind=e.matches(CARD)?'card':e.matches(CHIP)?'chip':(owners.has(e)||e.matches(TEXT)&&any(e))?'text':null;
       if(!kind||!vis(e))continue;const r=e.getBoundingClientRect();if(sized(r))boxes.push({e,kind,r:cvb(r)})}
     const tol=2,inside=(a,b)=>a.x0>=b.x0-tol&&a.x1<=b.x1+tol&&a.y0>=b.y0-tol&&a.y1<=b.y1+tol;
     const hits=[],off=[];
     for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const A=boxes[i],B=boxes[j];if(A.e.contains(B.e)||B.e.contains(A.e))continue;
       const ox=Math.min(A.r.x1,B.r.x1)-Math.max(A.r.x0,B.r.x0),oy=Math.min(A.r.y1,B.r.y1)-Math.max(A.r.y0,B.r.y0);
       if(ox>tol&&oy>tol&&!inside(A.r,B.r)&&!inside(B.r,A.r))hits.push(`${A.kind} ${nm(A.e)} x ${B.kind} ${nm(B.e)} ${Math.round(ox)}x${Math.round(oy)}`);
       else if(ox>tol&&oy>tol)hits.push(`(inside) ${A.kind} ${nm(A.e)} x ${B.kind} ${nm(B.e)} ${Math.round(ox)}x${Math.round(oy)}`)}
     /* the unit's root: the deepest clone element that holds every box (the node the runtime scaled) */
     const root=(()=>{let n=z.firstElementChild;while(n&&n.children.length===1&&!n.matches(CARD+',.check,.checkrow,.rule,.prompt,.dq,tr,.line,.caprow'))n=n.firstElementChild;return n})();
     /* past a border: a box must stay inside its card's (and the unit root's) border, i.e. inside the border's inner edge (the border
        widths scaled by the clone's zoom), 2 screen px clear of nothing: more than 2 screen px into the border or past it counts */
     const zz=parseFloat(z.firstElementChild&&z.firstElementChild.style.zoom)||1,tolB=2/k;
     for(const B of boxes){const card=B.e.parentElement&&B.e.parentElement.closest(CARD);const cs=[];if(card&&z.contains(card))cs.push(card);if(root&&root!==B.e&&root.contains(B.e))cs.push(root);
       for(const c of cs){const o=cvb(c.getBoundingClientRect()),st=css(c),bw=n=>parseFloat(st['border'+n+'Width'])*zz||0;
         const r={x0:o.x0+bw('Left'),x1:o.x1-bw('Right'),y0:o.y0+bw('Top'),y1:o.y1-bw('Bottom')};
         const d=Math.max(r.x0-B.r.x0,B.r.x1-r.x1,r.y0-B.r.y0,B.r.y1-r.y1);if(d>tolB)off.push(`${B.kind} ${nm(B.e)} past ${nm(c).slice(0,60)} by ${d.toFixed(1)} (into its border ${bw('Right').toFixed(1)})`)}
       if(B.r.x0<-tol||B.r.x1>1600+tol||B.r.y0<-tol||B.r.y1>900+tol)off.push(`${B.kind} ${nm(B.e)} past the stage`)}
     return {kind:'reflow',idx:st.zoomIndex,hits,off,n:boxes.length}});
    if(!o)continue;
    const tag=`s${s+1}f${f} u${i+1} [${units[i].kind}: ${units[i].label||units[i].id}]`;
    if(o.err){R.errs.push(tag+' '+o.err);continue}
    if(o.kind==='canvas'){R.canvasStates++;const V=o.V,cl=Math.max(2,2/o.cpx);R.inside.push({tag,t:o.L.filter(q=>q.x0>=V.x0+cl&&q.x1<=V.x1-cl&&q.y0>=V.y0+cl&&q.y1<=V.y1-cl).map(q=>q.t).join('|')});
      for(const q of o.L){const inside=q.x0>=V.x0+cl&&q.x1<=V.x1-cl&&q.y0>=V.y0+cl&&q.y1<=V.y1-cl,outside=q.x1<=V.x0-cl||q.x0>=V.x1+cl||q.y1<=V.y0-cl||q.y0>=V.y1+cl;
        if(!inside&&!outside){const ix=Math.min(q.x1,V.x1)-Math.max(q.x0,V.x0),iy=Math.min(q.y1,V.y1)-Math.max(q.y0,V.y0),area=(q.x1-q.x0)*(q.y1-q.y0);
          const share=ix>0&&iy>0?Math.round(100*ix*iy/area):0;const by=Math.max(V.x0-q.x0,q.x1-V.x1,V.y0-q.y0,q.y1-V.y1);
          R.cuts.push({tag,t:q.t,share,by:+by.toFixed(1),box:[q.x0,q.y0,q.x1,q.y1].map(v=>+v.toFixed(1)),crop:[V.x0,V.y0,V.x1,V.y1].map(v=>+v.toFixed(1)),z:+o.z.toFixed(3)})}
        else if(inside&&o.rad>0){/* a corner of the rounded crop */const r=o.rad;let bad=false;
          for(const [x,y] of [[q.x0,q.y0],[q.x1,q.y0],[q.x0,q.y1],[q.x1,q.y1]]){const cx=x<V.x0+r?V.x0+r:x>V.x1-r?V.x1-r:null,cy=y<V.y0+r?V.y0+r:y>V.y1-r?V.y1-r:null;
            if(cx!=null&&cy!=null&&Math.hypot(x-cx,y-cy)>r-cl)bad=true}
          if(bad)R.corner.push({tag,t:q.t,box:[q.x0,q.y0,q.x1,q.y1].map(v=>+v.toFixed(1)),crop:[V.x0,V.y0,V.x1,V.y1].map(v=>+v.toFixed(1))})}}
      for(const q of o.SH){if(q.x0<6&&q.y0<6&&q.x1-q.x0>o.W*.4)continue;const inside=q.x0>=V.x0&&q.x1<=V.x1&&q.y0>=V.y0&&q.y1<=V.y1,outside=q.x1<=V.x0||q.x0>=V.x1||q.y1<=V.y0||q.y0>=V.y1;
        if(!inside&&!outside){const ix=Math.min(q.x1,V.x1)-Math.max(q.x0,V.x0),iy=Math.min(q.y1,V.y1)-Math.max(q.y0,V.y0);
          R.shapes.push({tag,kind:q.kind,box:[q.x0,q.y0,q.x1,q.y1].map(v=>+v.toFixed(1)),in:[Math.round(ix),Math.round(iy)],crop:[V.x0,V.y0,V.x1,V.y1].map(v=>+v.toFixed(1))})}}}
    else if(o.kind==='reflow'){R.reflowStates++;o.hits.filter(h=>!h.startsWith('(inside)')).forEach(h=>R.reflow.push(tag+' '+h));o.off.forEach(h=>R.reflowOff.push(tag+' '+h))}
   }
   await p.keyboard.press('Escape');await p.waitForTimeout(120);
  }}
 fs.writeFileSync(OUTF,JSON.stringify(R,null,1));
 const lab=new Set(R.cuts.map(c=>c.tag.split(' [')[0].replace(/ u\d+$/,'')+' '+c.tag.split(' [')[1]+' "'+c.t+'"'));
 console.log(`${R.viewport} ${theme}: states ${R.states} (canvas ${R.canvasStates}, re-flow ${R.reflowStates}); sliced labels ${R.cuts.length}; corner cuts ${R.corner.length}; shapes cut ${R.shapes.length}; re-flow overlaps ${R.reflow.length}; past a border ${R.reflowOff.length}; errors ${errs.length}`);
 await b.close()})();
