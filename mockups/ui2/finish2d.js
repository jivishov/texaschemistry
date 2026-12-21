/* ===== Lesson UI 2: the drawing finish for the models' 2D canvases (finish2d.js) =====
   The same look as the drawings get (app.js, the drawing finish). Every model takes its drawing context from U2.fit, once
   a frame; the context it gets back lays a soft light over what the model fills: a full circle gets a highlight, a darker
   edge and a small shadow under it; any other filled shape light from the upper left; and a bar (a rectangle, or a
   shape much longer than wide) an even light from above, so that its color reads the same along its length. The model's own drawing calls run
   first and unchanged. A fill in a panel color, a see-through wash, a gradient, a shape under 5 px or one that covers
   most of the canvas is left alone, and so are the 3D views. The light is skipped for the rest of a frame after 500
   shapes, so a crowded model keeps its frame rate. convert.py places this file right after the kit module that defines
   U2.fit, before any module takes U2.fit for itself. window.U2NOFIN turns it off. */
(function(){
  if(!U2.fit||U2.fit._fin)return;
  const P=CanvasRenderingContext2D.prototype,TAU=Math.PI*2;
  const mk=(n,draw)=>{const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);return c};
  const ball=mk(96,(x,n)=>{const g=x.createRadialGradient(n*.36,n*.3,0,n*.36,n*.3,n*.78);g.addColorStop(0,'rgba(255,255,255,.72)');g.addColorStop(.3,'rgba(255,255,255,.16)');g.addColorStop(.62,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.36)');
    x.fillStyle=g;x.beginPath();x.arc(n/2,n/2,n/2,0,TAU);x.fill()});
  const shade=mk(96,(x,n)=>{const g=x.createRadialGradient(n/2,n/2,n*.2,n/2,n/2,n/2);g.addColorStop(0,'rgba(11,31,26,.3)');g.addColorStop(1,'rgba(11,31,26,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
  let panel=[],at=0;
  const rgb=s=>{if(typeof s!=='string')return null;if(s[0]==='#'){const h=s.length<6?s.slice(1).replace(/./g,'$&$&'):s.slice(1);return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),h.length>6?parseInt(h.slice(6,8),16)/255:1]}
    const m=/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?/.exec(s);return m?[+m[1],+m[2],+m[3],m[4]==null?1:+m[4]]:null};
  const tokens=()=>{const t=Date.now();if(t-at<800)return;at=t;const cs=getComputedStyle(document.documentElement),pr=document.createElement('canvas').getContext('2d');
    panel=['--paper','--paper2','--sunk','--surface','--bg','--line','--line2'].map(n=>{const v=cs.getPropertyValue(n).trim();if(!v)return null;pr.fillStyle='#010203';pr.fillStyle=v;return pr.fillStyle==='#010203'?null:rgb(pr.fillStyle)}).filter(Boolean)};
  const plain=x=>{if(x.globalCompositeOperation!=='source-over'||x.globalAlpha<.45)return false;const c=rgb(x.fillStyle);if(!c||c[3]<.45)return false;
    return!panel.some(p=>Math.abs(p[0]-c[0])+Math.abs(p[1]-c[1])+Math.abs(p[2]-c[2])<7)};
  function light(x,S,bx,by,bw,bh,clip,rule,bar){if(bw<0){bx+=bw;bw=-bw}if(bh<0){by+=bh;bh=-bh}
    if(Math.min(bw,bh)<5||bw*bh>.3*S.w*S.h||S.n++>500)return;
    const sq=!bar&&bw<1.6*bh&&bh<1.6*bw,g=sq?P.createLinearGradient.call(x,bx+bw*.3,by,bx+bw*.7,by+bh):P.createLinearGradient.call(x,bx,by,bx,by+bh);
    g.addColorStop(0,sq?'rgba(255,255,255,.26)':'rgba(255,255,255,.2)');g.addColorStop(.42,'rgba(255,255,255,0)');g.addColorStop(.58,'rgba(0,0,0,0)');g.addColorStop(1,sq?'rgba(0,0,0,.13)':'rgba(0,0,0,.11)');
    P.save.call(x);if(clip){if(rule)P.clip.call(x,rule);else P.clip.call(x)}x.shadowColor='transparent';x.globalAlpha=1;x.fillStyle=g;P.fillRect.call(x,bx,by,bw,bh);P.restore.call(x)}
  function dress(x,c){const S={w:1,h:1,n:0,k:0,arcs:[],b:[1e9,1e9,-1e9,-1e9]};x._fin=S;
    const pt=(a,b)=>{const B=S.b;if(a<B[0])B[0]=a;if(a>B[2])B[2]=a;if(b<B[1])B[1]=b;if(b>B[3])B[3]=b};
    x.beginPath=function(){S.k=0;S.arcs.length=0;S.b=[1e9,1e9,-1e9,-1e9];return P.beginPath.call(this)};
    x.moveTo=function(a,b){pt(a,b);return P.moveTo.call(this,a,b)};
    x.lineTo=function(a,b){S.k=1;pt(a,b);return P.lineTo.call(this,a,b)};
    x.rect=function(a,b,w,h){S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.rect.call(this,a,b,w,h)};
    if(P.roundRect)x.roundRect=function(a,b,w,h,r){S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.roundRect.call(this,a,b,w,h,r)};
    x.arc=function(a,b,r,s,e,ccw){if(Math.abs(Math.abs(e-s)-TAU)<1e-6&&r>0&&S.k!==2)S.arcs.push(a,b,r);else S.k=1;pt(a-r,b-r);pt(a+r,b+r);return P.arc.call(this,a,b,r,s,e,ccw)};
    x.ellipse=function(a,b,rx,ry,...q){S.k=1;const m=Math.max(rx,ry);pt(a-m,b-m);pt(a+m,b+m);return P.ellipse.call(this,a,b,rx,ry,...q)};
    x.arcTo=function(a,b,c2,d,r){S.k=1;pt(a,b);pt(c2,d);return P.arcTo.call(this,a,b,c2,d,r)};
    x.quadraticCurveTo=function(a,b,c2,d){S.k=1;pt(a,b);pt(c2,d);return P.quadraticCurveTo.call(this,a,b,c2,d)};
    x.bezierCurveTo=function(a,b,c2,d,e,f){S.k=1;pt(a,b);pt(c2,d);pt(e,f);return P.bezierCurveTo.call(this,a,b,c2,d,e,f)};
    x.fill=function(a,b){if(a&&typeof a==='object')return P.fill.call(this,a,b);const ok=plain(this),A=S.arcs,balls=ok&&!S.k&&A.length;
      if(balls&&S.n<500)for(let i=0;i<A.length;i+=3){const r=A[i+2];if(r>=5&&r<=40)P.drawImage.call(this,shade,A[i]-r*1.3,A[i+1]-r*1.3+r*.22,r*2.6,r*2.6)}
      const out=a?P.fill.call(this,a):P.fill.call(this);if(!ok)return out;
      if(balls){for(let i=0;i<A.length;i+=3){const r=A[i+2];if(r<2.2||S.n++>500)continue;const al=this.globalAlpha,sc=this.shadowColor;this.shadowColor='transparent';if(r>40)this.globalAlpha=al*.55;
          P.drawImage.call(this,ball,A[i]-r,A[i+1]-r,r*2,r*2);this.globalAlpha=al;this.shadowColor=sc}}
      else if(S.b[2]>S.b[0])light(this,S,S.b[0],S.b[1],S.b[2]-S.b[0],S.b[3]-S.b[1],true,a,S.k===2);
      return out};
    x.fillRect=function(a,b,w,h){const out=P.fillRect.call(this,a,b,w,h);if(plain(this))light(this,S,a,b,w,h,false,null,true);return out};
    return S}
  const fit0=U2.fit;
  U2.fit=function(c){const o=fit0(c);try{if(!c.closest('.v3')&&!window.U2NOFIN){tokens();const S=o.x._fin||dress(o.x,c);S.w=o.w;S.h=o.h;S.n=0}}catch(e){}return o};
  U2.fit._fin=1;
})();
