/* ===== Lesson UI 2: the drawing finish for the models' 2D canvases (finish2d.js) =====
   The same look as the drawings get (app.js, the drawing finish). Every model takes its drawing context from U2.fit, once
   a frame; the context it gets back lays a soft light over what the model fills: a full circle gets a highlight, a darker
   edge and a small shadow under it; any other filled shape light from the upper left; and a bar (a rectangle, or a
   shape much longer than wide) an even light from above, so that its color reads the same along its length. The model's own drawing calls run
   first and unchanged. A fill in a panel color, a see-through wash, a gradient, a shape under 5 px or one that covers
   most of the canvas is left alone, and so are the 3D views. An open vessel drawn as three plain lines is drawn as glass
   (see x.stroke below), and U2.sc holds the lab apparatus the models' patched code calls. The light is skipped for the rest of a frame after 500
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
  const plain=x=>{if((x._fin&&x._fin.off)||x.globalCompositeOperation!=='source-over'||x.globalAlpha<.45)return false;const c=rgb(x.fillStyle);if(!c||c[3]<.45)return false;
    return!panel.some(p=>Math.abs(p[0]-c[0])+Math.abs(p[1]-c[1])+Math.abs(p[2]-c[2])<7)};
  function light(x,S,bx,by,bw,bh,clip,rule,bar){if(bw<0){bx+=bw;bw=-bw}if(bh<0){by+=bh;bh=-bh}
    if(Math.min(bw,bh)<5||bw*bh>.3*S.w*S.h||S.n++>500)return;
    const sq=!bar&&bw<1.6*bh&&bh<1.6*bw,g=sq?P.createLinearGradient.call(x,bx+bw*.3,by,bx+bw*.7,by+bh):P.createLinearGradient.call(x,bx,by,bx,by+bh);
    g.addColorStop(0,sq?'rgba(255,255,255,.26)':'rgba(255,255,255,.2)');g.addColorStop(.42,'rgba(255,255,255,0)');g.addColorStop(.58,'rgba(0,0,0,0)');g.addColorStop(1,sq?'rgba(0,0,0,.13)':'rgba(0,0,0,.11)');
    P.save.call(x);if(clip){if(rule)P.clip.call(x,rule);else P.clip.call(x)}x.shadowColor='transparent';x.globalAlpha=1;x.fillStyle=g;P.fillRect.call(x,bx,by,bw,bh);P.restore.call(x)}
  function dress(x,c){const S={w:1,h:1,n:0,k:0,arcs:[],b:[1e9,1e9,-1e9,-1e9],p:[],lq:null};x._fin=S;
    const pt=(a,b)=>{const B=S.b;if(a<B[0])B[0]=a;if(a>B[2])B[2]=a;if(b<B[1])B[1]=b;if(b>B[3])B[3]=b};
    x.beginPath=function(){S.k=0;S.arcs.length=0;S.p.length=0;S.b=[1e9,1e9,-1e9,-1e9];return P.beginPath.call(this)};
    x.moveTo=function(a,b){pt(a,b);S.p.push(S.p.length?NaN:a,b);return P.moveTo.call(this,a,b)};
    x.lineTo=function(a,b){S.k=1;pt(a,b);if(S.p.length<10)S.p.push(a,b);return P.lineTo.call(this,a,b)};
    x.rect=function(a,b,w,h){S.p.push(NaN,NaN);S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.rect.call(this,a,b,w,h)};
    if(P.roundRect)x.roundRect=function(a,b,w,h,r){S.p.push(NaN,NaN);S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.roundRect.call(this,a,b,w,h,r)};
    x.arc=function(a,b,r,s,e,ccw){S.p.push(NaN,NaN);if(Math.abs(Math.abs(e-s)-TAU)<1e-6&&r>0&&S.k!==2)S.arcs.push(a,b,r);else S.k=1;pt(a-r,b-r);pt(a+r,b+r);return P.arc.call(this,a,b,r,s,e,ccw)};
    x.ellipse=function(a,b,rx,ry,...q){S.p.push(NaN,NaN);S.k=1;const m=Math.max(rx,ry);pt(a-m,b-m);pt(a+m,b+m);return P.ellipse.call(this,a,b,rx,ry,...q)};
    x.arcTo=function(a,b,c2,d,r){S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);return P.arcTo.call(this,a,b,c2,d,r)};
    x.quadraticCurveTo=function(a,b,c2,d){S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);return P.quadraticCurveTo.call(this,a,b,c2,d)};
    x.bezierCurveTo=function(a,b,c2,d,e,f){S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);pt(e,f);return P.bezierCurveTo.call(this,a,b,c2,d,e,f)};
    x.fill=function(a,b){if(a&&typeof a==='object')return P.fill.call(this,a,b);const ok=plain(this),A=S.arcs,balls=ok&&!S.k&&A.length;
      if(balls&&S.n<500)for(let i=0;i<A.length;i+=3){const r=A[i+2];if(r>=5&&r<=40)P.drawImage.call(this,shade,A[i]-r*1.3,A[i+1]-r*1.3+r*.22,r*2.6,r*2.6)}
      const out=a?P.fill.call(this,a):P.fill.call(this);if(!ok)return out;
      if(balls){for(let i=0;i<A.length;i+=3){const r=A[i+2];if(r<2.2||S.n++>500)continue;const al=this.globalAlpha,sc=this.shadowColor;this.shadowColor='transparent';if(r>40)this.globalAlpha=al*.55;
          P.drawImage.call(this,ball,A[i]-r,A[i+1]-r,r*2,r*2);this.globalAlpha=al;this.shadowColor=sc}}
      else if(S.b[2]>S.b[0])light(this,S,S.b[0],S.b[1],S.b[2]-S.b[0],S.b[3]-S.b[1],true,a,S.k===2);
      return out};
    x.fillRect=function(a,b,w,h){const out=P.fillRect.call(this,a,b,w,h);if(plain(this))light(this,S,a,b,w,h,false,null,true);
      else if(!S.off&&w>28&&h>8&&w*h<.9*S.w*S.h){const c2=rgb(this.fillStyle);if(c2&&c2[3]*this.globalAlpha<.8)S.lq=[a,b,w,h]}return out};
    /* an open vessel drawn as three plain lines (down one wall, along the floor, up the other) is drawn as glass, and the
       see-through liquid the model has just filled inside it gets depth and a surface */
    x.stroke=function(a){const p=S.p;if(!a&&!S.off&&p.length===8&&!this.getLineDash().length&&this.lineWidth>=1&&this.lineWidth<=4&&this.globalAlpha>.8){
        const bx=Math.min(p[0],p[6]),bw=Math.abs(p[6]-p[0]),by=p[1],bh=p[3]-p[1];
        if(Math.abs(p[0]-p[2])<1&&Math.abs(p[4]-p[6])<1&&Math.abs(p[3]-p[5])<1&&Math.abs(p[1]-p[7])<1.5&&bw>=30&&bh>=30&&bw<.92*S.w){
          const q=S.lq;P.beginPath.call(this);S.p.length=0;
          if(q&&Math.abs(q[0]-bx)<2.5&&Math.abs(q[2]-bw)<5&&Math.abs(q[1]+q[3]-by-bh)<2.5&&q[1]>=by-1)sc.liquid(this,bx,by,bw,bh,q[1],null,true);
          sc.glass(this,bx,by,bw,bh,true,bw<200&&bh<200);S.lq=null;return}}
      return a?P.stroke.call(this,a):P.stroke.call(this)};
    return S}
  /* ----- U2.sc: lab apparatus for the models' scenes -----
     Glassware, liquids and instruments drawn with light and depth, in fixed colors that read in both themes. A model's
     drawing code calls these in place of its own plain lines and boxes (the calls are declared in patches.py, one exact
     piece of the model's code each); geometry and every number shown come from the model. While one draws, the light the
     finish lays over a model's fills is off. All take the model's context first, then canvas units. */
  const HI='rgba(255,255,255,.78)';let GL='rgba(74,100,114,.95)',GL2='rgba(74,100,114,.45)',DK=false;
  const theme=()=>{const p=panel[0];DK=!!p&&p[0]+p[1]+p[2]<300;GL=DK?'rgba(178,202,214,.95)':'rgba(74,100,114,.95)';GL2=DK?'rgba(178,202,214,.5)':'rgba(74,100,114,.45)'};
  const quiet=(x,fn)=>{theme();const S=x._fin;if(S)S.off=1;P.save.call(x);try{x.setLineDash([]);x.globalAlpha=1;x.shadowColor='transparent';x.lineJoin='round';x.lineCap='round';fn()}finally{P.restore.call(x);if(S)S.off=0}};
  const lin=(x,x0,y0,x1,y1,st)=>{const g=P.createLinearGradient.call(x,x0,y0,x1,y1);for(let i=0;i<st.length;i+=2)g.addColorStop(st[i],st[i+1]);return g};
  const rad=(x,fx,fy,cx,cy,r,st)=>{const g=P.createRadialGradient.call(x,fx,fy,0,cx,cy,r);for(let i=0;i<st.length;i+=2)g.addColorStop(st[i],st[i+1]);return g};
  const rr=(x,a,b,w,h,r)=>{r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(a+r,b);x.lineTo(a+w-r,b);x.quadraticCurveTo(a+w,b,a+w,b+r);x.lineTo(a+w,b+h-r);x.quadraticCurveTo(a+w,b+h,a+w-r,b+h);x.lineTo(a+r,b+h);x.quadraticCurveTo(a,b+h,a,b+h-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b);x.closePath()};
  const ground=(x,cx,y,rx)=>{x.fillStyle=rad(x,cx,y,cx,y,rx,[0,DK?'rgba(0,0,0,.4)':'rgba(11,31,26,.26)',1,'rgba(11,31,26,0)']);P.save.call(x);x.translate(cx,y);x.scale(1,.12);x.beginPath();x.arc(0,0,rx,0,TAU);x.fill();P.restore.call(x)};
  /* the inside of an open vessel: a box with a rounded floor */
  const well=(x,bx,by,bw,bh,top,sq)=>{const r=sq?0:Math.min(9,bw*.07);x.beginPath();x.moveTo(bx,top);x.lineTo(bx,by+bh-r);x.quadraticCurveTo(bx,by+bh,bx+r,by+bh);x.lineTo(bx+bw-r,by+bh);x.quadraticCurveTo(bx+bw,by+bh,bx+bw,by+bh-r);x.lineTo(bx+bw,top)};
  const sc=U2.sc={
    /* a liquid of the color col (any CSS color, see-through or not) filling the box below wl */
    liquid(x,bx,by,bw,bh,wl,col,sq){quiet(x,()=>{well(x,bx,by,bw,bh,wl,sq);x.closePath();if(col){x.fillStyle=col;x.fill()}
      x.fillStyle=lin(x,0,wl,0,by+bh,[0,'rgba(255,255,255,.3)',.35,'rgba(255,255,255,0)',1,'rgba(20,60,110,.16)']);x.fill();
      x.fillStyle='rgba(255,255,255,.7)';x.fillRect(bx+1,wl-.8,bw-2,1.8);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(bx+1,wl+1,bw-2,3)})},
    /* the glass of an open vessel: walls, lip, graduations and the light on them */
    glass(x,bx,by,bw,bh,sq,marks){quiet(x,()=>{if(marks!==false){x.strokeStyle=GL2;x.lineWidth=1;x.beginPath();for(let i=1;i<=4;i++){const y=by+bh-bh*.17*i;x.moveTo(bx+4,y);x.lineTo(bx+4+(i%2?7:11),y)}x.stroke()}
        well(x,bx,by,bw,bh,by,sq);x.strokeStyle=GL;x.lineWidth=2.2;x.stroke();
        x.beginPath();x.moveTo(bx-3.5,by-1.5);x.quadraticCurveTo(bx,by-1,bx,by+3);x.moveTo(bx+bw+3.5,by-1.5);x.quadraticCurveTo(bx+bw,by-1,bx+bw,by+3);x.stroke();
        x.strokeStyle=DK?'rgba(255,255,255,.5)':HI;x.lineWidth=1.6;x.beginPath();x.moveTo(bx+3.2,by+bh*.07);x.lineTo(bx+3.2,by+bh*.84);x.stroke();
        x.strokeStyle=DK?'rgba(255,255,255,.25)':'rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.moveTo(bx+bw-3.2,by+bh*.12);x.lineTo(bx+bw-3.2,by+bh*.6);x.stroke()})},
    ice(x,bx,bw,wl){quiet(x,()=>{const k=Math.max(9,bw*.13);[[.1,-.35,-.14],[.66,-.2,.2],[.36,-.5,.06]].forEach(([a,d,t])=>{P.save.call(x);x.translate(bx+bw*a+k/2,wl+k*d+k/2);x.rotate(t);rr(x,-k/2,-k/2,k,k*.86,k*.16);
            x.fillStyle=lin(x,-k/2,-k/2,k/2,k/2,[0,'rgba(255,255,255,.95)',1,'rgba(205,228,244,.8)']);x.fill();x.strokeStyle='rgba(110,150,180,.8)';x.lineWidth=1;x.stroke();P.restore.call(x)})})},
    /* an open glass vessel (a beaker or a trough) with its liquid: walls bx..bx+bw from by down to by+bh, liquid from wl
       down. ice: a few ice cubes float in it */
    beaker(x,bx,by,bw,bh,wl,col,ice){quiet(x,()=>ground(x,bx+bw/2,by+bh+2,bw*.62));if(col)sc.liquid(x,bx,by,bw,bh,wl,col);if(ice)sc.ice(x,bx,bw,wl);sc.glass(x,bx,by,bw,bh)},
    /* the liquid's tint again over what stands in it, so a flask or a bulb reads as under the surface */
    wash(x,bx,by,bw,bh,wl,col){quiet(x,()=>{well(x,bx+1.2,by,bw-2.4,bh-1.2,wl);x.closePath();x.globalAlpha=.5;x.fillStyle=col;x.fill();x.globalAlpha=1;x.fillStyle='rgba(255,255,255,.6)';x.fillRect(bx+1.2,wl-.7,bw-2.4,1.4)})},
    /* a liquid-in-glass thermometer: tube from top to bot centered on tx, its column up to lvl */
    thermo(x,tx,top,bot,lvl,col,size){col=col||'#d8423c';quiet(x,()=>{const k=size||Math.max(1,Math.min(1.7,(bot-top)/170)),t=3.6*k,B=5.2*k;rr(x,tx-t,top,2*t,bot-top,t);x.fillStyle='rgba(255,255,255,.82)';x.fill();x.strokeStyle=GL;x.lineWidth=1.2;x.stroke();
      x.strokeStyle=GL2;x.lineWidth=.8;x.beginPath();for(let y=top+8*k;y<bot-12*k;y+=7*k){x.moveTo(tx+.6*k,y);x.lineTo(tx+3*k,y)}x.stroke();
      const y0=Math.min(lvl,bot-B-1);x.fillStyle=col;x.fillRect(tx-1.5*k,y0,3*k,Math.max(0,bot-B-y0));
      x.fillStyle=rad(x,tx-B*.3,bot-B*1.08,tx,bot-B*.77,B*1.04,[0,'#ffb0a6',.45,col,1,'#8f1f1c']);x.beginPath();x.arc(tx,bot-B*.77,B,0,TAU);x.fill();x.strokeStyle='rgba(110,25,23,.8)';x.lineWidth=.8;x.stroke();
      x.strokeStyle=HI;x.lineWidth=k;x.beginPath();x.moveTo(tx-1.9*k,top+5*k);x.lineTo(tx-1.9*k,bot-B*2.3);x.stroke()})},
    /* a round-bottom flask: bulb of radius R at fx,fy, neck nw wide up to nt */
    flask(x,fx,fy,R,nw,nt,liq){quiet(x,()=>{if(liq){ground(x,fx,fy+R+2,R*.9);x.beginPath();x.arc(fx,fy,R-1,0,Math.PI);x.closePath();x.fillStyle=liq;x.fill();x.fillStyle=lin(x,0,fy,0,fy+R,[0,'rgba(255,255,255,.3)',.4,'rgba(255,255,255,0)',1,'rgba(20,60,110,.18)']);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.fillRect(fx-R+1.5,fy-.8,2*R-3,1.6)}
      const a=Math.asin(Math.min(.9,nw/2/R));x.beginPath();x.moveTo(fx-nw/2,nt);x.lineTo(fx-nw/2,fy-R*Math.cos(a));x.arc(fx,fy,R,-Math.PI/2-a,-Math.PI/2+a,true);x.lineTo(fx+nw/2,nt);
      x.fillStyle='rgba(255,255,255,.42)';x.fill();x.fillStyle=rad(x,fx-R*.4,fy-R*.45,fx,fy,R*1.05,[0,'rgba(255,255,255,.55)',.5,'rgba(255,255,255,.05)',1,'rgba(60,90,110,.16)']);x.fill();
      x.strokeStyle=GL;x.lineWidth=2;x.stroke();rr(x,fx-nw/2-2.2,nt-2,nw+4.4,4.4,2);x.fillStyle='rgba(236,244,248,.95)';x.fill();x.lineWidth=1.3;x.stroke();
      x.strokeStyle=HI;x.lineWidth=2;x.beginPath();x.arc(fx,fy,R*.8,Math.PI*.86,Math.PI*1.26);x.stroke();
      x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.2;x.beginPath();x.arc(fx,fy,R*.84,Math.PI*.12,Math.PI*.34);x.stroke()})},
    /* a balloon, rx by ry around cx,cy, tied at its foot */
    balloon(x,cx,cy,rx,ry,col){quiet(x,()=>{const c=col||'#d8423c';P.save.call(x);x.translate(cx,cy);x.scale(rx,ry);x.beginPath();x.arc(0,0,1,0,TAU);P.restore.call(x);
      x.fillStyle=rad(x,cx-rx*.36,cy-ry*.42,cx,cy,Math.max(rx,ry)*1.15,[0,'#ffc2ba',.3,c,1,'#84201c']);x.fill();x.strokeStyle='rgba(110,26,22,.85)';x.lineWidth=1.2;x.stroke();
      x.fillStyle='#a52c26';x.beginPath();x.moveTo(cx-3,cy+ry-.5);x.lineTo(cx+3,cy+ry-.5);x.lineTo(cx+4.4,cy+ry+4.4);x.lineTo(cx-4.4,cy+ry+4.4);x.closePath();x.fill();
      P.save.call(x);x.translate(cx-rx*.36,cy-ry*.44);x.rotate(-.5);x.scale(rx*.2,ry*.11);x.beginPath();x.arc(0,0,1,0,TAU);P.restore.call(x);x.fillStyle='rgba(255,255,255,.6)';x.fill()})},
    /* a polished steel ball of radius R at fx,fy */
    steel(x,fx,fy,R){quiet(x,()=>{x.beginPath();x.arc(fx,fy,R,0,TAU);x.fillStyle=rad(x,fx-R*.36,fy-R*.4,fx,fy,R*1.08,[0,'#ffffff',.22,'#d9dfe4',.62,'#8e99a3',1,'#48525b']);x.fill();x.strokeStyle='rgba(52,62,70,.9)';x.lineWidth=1.3;x.stroke();
      x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=R*.1;x.beginPath();x.arc(fx,fy,R*.78,Math.PI*.18,Math.PI*.62);x.stroke();
      P.save.call(x);x.translate(fx-R*.4,fy-R*.46);x.rotate(-.6);x.scale(R*.24,R*.12);x.beginPath();x.arc(0,0,1,0,TAU);P.restore.call(x);x.fillStyle='rgba(255,255,255,.9)';x.fill()})},
    /* a thin metal tube through the points pts ([[x,y],...]) */
    stem(x,pts,wd){quiet(x,()=>{const go=()=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b))};x.lineCap='butt';go();x.strokeStyle='#4f5962';x.lineWidth=wd||4.4;x.stroke();go();x.strokeStyle='#dbe1e6';x.lineWidth=(wd||4.4)*.3;x.stroke()})},
    /* a digital sensor's box showing txt in the font font; sub: a second, smaller line under the display */
    sensor(x,sx,sy,sw,sh,txt,font,sub,subfont){quiet(x,()=>{x.shadowColor='rgba(11,31,26,.28)';x.shadowBlur=6;x.shadowOffsetY=2;rr(x,sx,sy,sw,sh,5);x.fillStyle=lin(x,0,sy,0,sy+sh,[0,'#48555d',1,'#232c31']);x.fill();x.shadowColor='transparent';x.strokeStyle='#161d21';x.lineWidth=1;x.stroke();
      const dh=sub?sh*.56:sh-6;rr(x,sx+3,sy+3,sw-6,dh,3);x.fillStyle=lin(x,0,sy,0,sy+dh,[0,'#cfdfc8',1,'#e8f1e1']);x.fill();x.strokeStyle='rgba(22,32,31,.8)';x.stroke();
      x.fillStyle='#16261f';x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,sx+sw/2,sy+3+dh/2+.5);
      if(sub){x.fillStyle='#dbe6e2';x.font=subfont||font;x.fillText(sub,sx+sw/2,sy+3+dh+(sh-6-dh)/2+1.5)}})},
    /* flexible tubing through the points pts */
    tube(x,pts,wd){quiet(x,()=>{const go=()=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b))};wd=wd||4;x.lineCap='butt';go();x.strokeStyle=DK?'#8fa1ac':'#51616b';x.lineWidth=wd;x.stroke();go();x.strokeStyle=DK?'#dde7ec':'#c6d3da';x.lineWidth=wd*.4;x.stroke()})},
    /* a syringe on its side: barrel sx..sx+sw, the gas (col) up to the plunger, whose rubber runs p0..p1 and whose rod ends
       at rod; thumb: a thumb plate at the rod's end */
    syringe(x,sx,sy,sw,sh,p0,p1,rod,col,thumb){quiet(x,()=>{const my=sy+sh/2;ground(x,sx+sw/2,sy+sh+3,sw*.55);
      if(col&&p0>sx){x.fillStyle=col;x.fillRect(sx,sy,p0-sx,sh)}
      rr(x,sx,sy,sw,sh,3);x.fillStyle=lin(x,0,sy,0,sy+sh,[0,'rgba(255,255,255,.6)',.28,'rgba(255,255,255,.08)',.7,'rgba(255,255,255,0)',1,'rgba(40,70,100,.16)']);x.fill();x.strokeStyle=GL;x.lineWidth=1.8;x.stroke();
      x.fillStyle=lin(x,0,my-3,0,my+3,[0,'#eef1f3',.5,'#b4bdc5',1,'#7c8791']);x.fillRect(p1,my-2.6,Math.max(0,rod-p1),5.2);x.strokeStyle='rgba(70,82,92,.7)';x.lineWidth=.8;x.strokeRect(p1,my-2.6,Math.max(0,rod-p1),5.2);
      rr(x,p0,sy+1.6,p1-p0,sh-3.2,1.6);x.fillStyle=lin(x,0,sy,0,sy+sh,[0,'#6a747c',.35,'#30373c',1,'#181c1f']);x.fill();
      rr(x,sx+sw-2,sy-sh*.14,4.4,sh*1.28,1.6);x.fillStyle=DK?'#b6c4cc':'#62727d';x.fill();
      if(thumb){rr(x,rod,sy-sh*.15,8,sh*1.3,2.6);x.fillStyle=lin(x,rod,0,rod+8,0,[0,'#eef1f3',1,'#8c97a1']);x.fill();x.strokeStyle='rgba(70,82,92,.9)';x.lineWidth=1;x.stroke()}
      x.strokeStyle=HI;x.lineWidth=1.3;x.beginPath();x.moveTo(sx+4,sy+sh*.2);x.lineTo(sx+sw-6,sy+sh*.2);x.stroke()})},
    /* a glass vessel of any outline: path() builds it (open at the top); the box is its extent */
    shape(x,path,bx,by,bw,bh){quiet(x,()=>{ground(x,bx+bw/2,by+bh+2,bw*.56);path();x.strokeStyle=GL;x.lineWidth=2;x.stroke();
      P.save.call(x);path();x.closePath();x.clip();x.strokeStyle=DK?'rgba(255,255,255,.34)':'rgba(255,255,255,.62)';x.lineWidth=Math.max(1.6,Math.min(4,bw*.03));x.beginPath();x.moveTo(bx+bw*.2,by+bh*.08);x.lineTo(bx+bw*.2,by+bh*.86);x.stroke();
      x.strokeStyle=DK?'rgba(255,255,255,.2)':'rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.moveTo(bx+bw*.84,by+bh*.3);x.lineTo(bx+bw*.84,by+bh*.8);x.stroke();P.restore.call(x)})},
    /* depth and a surface for a liquid the model has just filled (inside its own clip) as the box a,b,w,h */
    depth(x,a,b,w,h){quiet(x,()=>{x.fillStyle=lin(x,0,b,0,b+h,[0,'rgba(255,255,255,.3)',.35,'rgba(255,255,255,0)',1,'rgba(20,60,110,.18)']);x.fillRect(a,b,w,h);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(a,b-.8,w,1.7)})},
    /* a buret: the glass tube bx..bx+bw from bt, bh long, its liquid (col) from lvl down */
    buret(x,bx,bt,bw,bh,lvl,col){quiet(x,()=>{x.fillStyle=col;x.fillRect(bx+1,lvl,bw-2,bt+bh-lvl);x.fillStyle=lin(x,bx,0,bx+bw,0,[0,'rgba(255,255,255,.55)',.3,'rgba(255,255,255,.05)',.75,'rgba(255,255,255,0)',1,'rgba(40,70,100,.2)']);x.fillRect(bx,bt,bw,bh);
      x.fillStyle='rgba(255,255,255,.75)';x.fillRect(bx+1,lvl-.8,bw-2,1.6);x.strokeStyle=GL;x.lineWidth=1.7;x.strokeRect(bx,bt,bw,bh);rr(x,bx-2,bt-2.5,bw+4,4,2);x.fillStyle=DK?'#c6d3da':'#e9f0f3';x.fill();x.lineWidth=1.1;x.stroke()})},
    /* the buret's stopcock and tip: from the tube's end at tx..tx+tw, y, down th */
    tip(x,tx,y,tw,th){quiet(x,()=>{const cx=tx+tw/2;x.beginPath();x.moveTo(tx,y);x.lineTo(tx,y+th*.55);x.lineTo(cx-1,y+th);x.lineTo(cx+1,y+th);x.lineTo(tx+tw,y+th*.55);x.lineTo(tx+tw,y);x.closePath();x.fillStyle='rgba(255,255,255,.5)';x.fill();x.strokeStyle=GL;x.lineWidth=1.3;x.stroke();
      rr(x,cx-tw*1.5,y+th*.16,tw*3,th*.24,th*.1);x.fillStyle=lin(x,0,y+th*.16,0,y+th*.4,[0,'#5a8fd0',1,'#2a5596']);x.fill();x.strokeStyle='rgba(22,50,95,.9)';x.lineWidth=.8;x.stroke()})},
    /* a foam cup cut open: rim X..X+W at Y, H tall, its liquid (col) from 30% down; lid: a lid on it */
    foamCup(x,X,Y,W,H,col,lid){quiet(x,()=>{ground(x,X+W/2,Y+H+2,W*.5);const body=()=>{x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.1,Y+H-4);x.quadraticCurveTo(X+W*.1+.5,Y+H,X+W*.1+5,Y+H);x.lineTo(X+W*.9-5,Y+H);x.quadraticCurveTo(X+W*.9-.5,Y+H,X+W*.9,Y+H-4);x.lineTo(X+W,Y);x.closePath()};
      body();x.fillStyle=lin(x,X,0,X+W,0,[0,'#ffffff',.5,'#f1f3f2',1,'#cfd6d6']);x.fill();x.strokeStyle='rgba(96,112,118,.9)';x.lineWidth=1.4;x.stroke();
      x.beginPath();x.moveTo(X+W*.04,Y+H*.3);x.lineTo(X+W*.1+2,Y+H-2);x.lineTo(X+W*.9-2,Y+H-2);x.lineTo(X+W*.96,Y+H*.3);x.closePath();x.fillStyle='#fbfcfc';x.fill();x.globalAlpha=.5;x.fillStyle=col;x.fill();x.globalAlpha=1;
      x.fillStyle=lin(x,0,Y+H*.3,0,Y+H,[0,'rgba(255,255,255,.35)',.4,'rgba(255,255,255,0)',1,'rgba(20,40,90,.16)']);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.fillRect(X+W*.04+1,Y+H*.3-.8,W*.92-2,1.7);
      rr(x,X-3,Y-3,W+6,6,3);x.fillStyle=lin(x,0,Y-3,0,Y+3,[0,'#ffffff',1,'#d9dfdf']);x.fill();x.strokeStyle='rgba(96,112,118,.9)';x.lineWidth=1.1;x.stroke();
      if(lid){rr(x,X-6,Y-9,W+12,9,3);x.fillStyle=lin(x,0,Y-9,0,Y,[0,'#f4f6f6',1,'#bcc6c7']);x.fill();x.strokeStyle='rgba(80,96,102,.95)';x.lineWidth=1.2;x.stroke()}})},
    /* a graphite rod electrode, w wide, from top down to bot */
    electrode(x,cx,top,bot,w){quiet(x,()=>{rr(x,cx-w/2,top,w,bot-top,w*.35);x.fillStyle=lin(x,cx-w/2,0,cx+w/2,0,[0,'#6f757c',.3,'#a9aeb4',.55,'#4b5057',1,'#25282c']);x.fill();x.strokeStyle='rgba(20,22,25,.8)';x.lineWidth=.8;x.stroke()})},
    /* an alligator clip of the color col gripping the top of an electrode at cx,y */
    clip(x,cx,y,col){quiet(x,()=>{x.fillStyle='#c9d0d6';x.strokeStyle='#5c666e';x.lineWidth=.8;x.beginPath();x.moveTo(cx-6,y+9);x.lineTo(cx-4.5,y-1);x.lineTo(cx+4.5,y-1);x.lineTo(cx+6,y+9);x.closePath();x.fill();x.stroke();
      x.strokeStyle='#5c666e';x.beginPath();for(let i=-4;i<=4;i+=2){x.moveTo(cx+i,y+9);x.lineTo(cx+i+1,y+6.5)}x.stroke();
      rr(x,cx-5,y-14,10,14,3);x.fillStyle=col;x.fill();x.fillStyle=lin(x,cx-5,0,cx+5,0,[0,'rgba(255,255,255,.4)',.4,'rgba(255,255,255,0)',1,'rgba(0,0,0,.3)']);x.fill();x.strokeStyle='rgba(15,18,20,.7)';x.stroke()})},
    /* an insulated wire of the color col through the points pts */
    wire(x,pts,col,wd){quiet(x,()=>{const go=()=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b))};wd=wd||3;x.lineCap='round';go();x.strokeStyle='rgba(11,20,18,.35)';x.lineWidth=wd+1.4;x.stroke();go();x.strokeStyle=col;x.lineWidth=wd;x.stroke();go();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=wd*.28;x.stroke()})},
    /* a battery cell on its side, w by h around cx,cy: the flat negative end on the left, the positive cap on the right */
    battery(x,cx,cy,w,h){quiet(x,()=>{const a=cx-w/2,b=cy-h/2;rr(x,a+w,cy-h*.22,3.5,h*.44,1.2);x.fillStyle='#c9d0d6';x.fill();x.strokeStyle='#5c666e';x.lineWidth=.8;x.stroke();
      rr(x,a,b,w,h,h*.22);x.fillStyle='#22282c';x.fill();P.save.call(x);x.clip();x.fillStyle='#d08a2a';x.fillRect(a+w*.34,b,w,h);x.fillStyle=lin(x,0,b,0,b+h,[0,'rgba(255,255,255,.5)',.3,'rgba(255,255,255,.05)',.7,'rgba(0,0,0,0)',1,'rgba(0,0,0,.4)']);x.fillRect(a,b,w,h);P.restore.call(x);
      rr(x,a,b,w,h,h*.22);x.strokeStyle='rgba(15,18,20,.8)';x.lineWidth=1;x.stroke();x.strokeStyle='#fff';x.lineWidth=1.6;x.beginPath();x.moveTo(a+w*.1,cy);x.lineTo(a+w*.24,cy);x.stroke();
      x.strokeStyle='#3a2406';x.beginPath();x.moveTo(a+w*.76,cy);x.lineTo(a+w*.9,cy);x.moveTo(a+w*.83,cy-w*.07);x.lineTo(a+w*.83,cy+w*.07);x.stroke()})},
    /* a platinum foil electrode */
    plate(x,a,b,w,h){quiet(x,()=>{x.fillStyle=lin(x,a,0,a+w,0,[0,'#8f99a2',.35,'#f4f6f8',.7,'#aeb7bf',1,'#5c666e']);x.fillRect(a,b,w,h);x.strokeStyle='rgba(40,48,54,.85)';x.lineWidth=.8;x.strokeRect(a,b,w,h);x.fillStyle='#5c666e';x.fillRect(a+w/2-.9,b+h,1.8,6)})},
    /* a low-voltage supply box showing txt, its black terminal on the left and its red one on the right */
    supply(x,a,b,w,h,txt,font){quiet(x,()=>{x.shadowColor='rgba(11,31,26,.3)';x.shadowBlur=6;x.shadowOffsetY=2;rr(x,a,b,w,h,4);x.fillStyle=lin(x,0,b,0,b+h,[0,'#56626a',1,'#262e33']);x.fill();x.shadowColor='transparent';x.strokeStyle='#161d21';x.lineWidth=1;x.stroke();
      rr(x,a+12,b+5,w-24,h-10,3);x.fillStyle=lin(x,0,b,0,b+h,[0,'#cfdfc8',1,'#e8f1e1']);x.fill();x.strokeStyle='rgba(22,32,31,.8)';x.stroke();x.fillStyle='#16261f';x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,a+w/2,b+h/2+.5);
      [[a,'#22282c'],[a+w,'#c8372d']].forEach(([tx,c])=>{x.beginPath();x.arc(tx,b+h/2-1,4.6,0,TAU);x.fillStyle=c;x.fill();x.strokeStyle='rgba(10,12,14,.8)';x.lineWidth=.8;x.stroke();x.beginPath();x.arc(tx-1.2,b+h/2-2.4,1.3,0,TAU);x.fillStyle='rgba(255,255,255,.55)';x.fill()})})},
    /* a Hofmann electrolysis apparatus: two closed side tubes (left edges at TX, TW wide, TOP to BOT) with stopcocks, the
       cross tube under them and the open reservoir with its bulb in the middle */
    hofmann(x,TX,TW,TOP,BOT){quiet(x,()=>{const tube=(a,b,w,h,r)=>{rr(x,a,b,w,h,r);x.fillStyle=lin(x,a,0,a+w,0,[0,'rgba(255,255,255,.55)',.22,'rgba(255,255,255,.08)',.75,'rgba(255,255,255,0)',1,'rgba(40,70,100,.2)']);x.fill();x.strokeStyle=GL;x.lineWidth=1.8;x.stroke()},
        shine=(a,b0,b1)=>{x.strokeStyle=DK?'rgba(255,255,255,.4)':HI;x.lineWidth=1.6;x.beginPath();x.moveTo(a,b0);x.lineTo(a,b1);x.stroke()},mid=(TX[0]+TX[1]+TW)/2;
      ground(x,mid,BOT+24,(TX[1]+TW-TX[0])*.6);tube(TX[0],BOT,TX[1]+TW-TX[0],22,9);
      tube(mid-15,58,30,BOT-58+4,3);x.beginPath();x.arc(mid,38,26,0,TAU);x.fillStyle=rad(x,mid-10,26,mid,38,28,[0,'rgba(255,255,255,.6)',.55,'rgba(255,255,255,.08)',1,'rgba(60,90,110,.2)']);x.fill();x.strokeStyle=GL;x.lineWidth=1.8;x.stroke();
      rr(x,mid-9,7,18,7,2.5);x.fillStyle=DK?'#c6d3da':'#eef3f5';x.fill();x.lineWidth=1.2;x.stroke();x.strokeStyle=HI;x.lineWidth=2;x.beginPath();x.arc(mid,38,20,Math.PI*.9,Math.PI*1.3);x.stroke();shine(mid-10.5,70,BOT-10);
      TX.forEach(X=>{const c=X+TW/2;tube(c-3.6,TOP-27,7.2,29,2);tube(X,TOP,TW,BOT-TOP+4,4);shine(X+4.5,TOP+10,BOT-34);
        rr(x,c-8,TOP-17,16,8,2.5);x.fillStyle=DK?'#c6d3da':'#eef3f5';x.fill();x.strokeStyle=GL;x.lineWidth=1.1;x.stroke();
        rr(x,c-14,TOP-15.2,28,4.4,2.2);x.fillStyle=lin(x,0,TOP-15.2,0,TOP-10.8,[0,'#6aa0dc',1,'#2a5596']);x.fill();x.strokeStyle='rgba(22,50,95,.9)';x.lineWidth=.8;x.stroke()})})},
    /* a ring stand: its rod at rodX from top down to the base, which lies x0..x1 at baseY */
    stand(x,rodX,top,baseY,x0,x1){quiet(x,()=>{ground(x,(x0+x1)/2,baseY+9,(x1-x0)*.56);x.fillStyle=lin(x,rodX-3,0,rodX+3,0,[0,'#7c8791',.35,'#f1f4f6',1,'#69737c']);x.fillRect(rodX-2.6,top,5.2,baseY-top);x.strokeStyle='rgba(60,70,78,.8)';x.lineWidth=.7;x.strokeRect(rodX-2.6,top,5.2,baseY-top);
      rr(x,x0,baseY,x1-x0,8,2.5);x.fillStyle=lin(x,0,baseY,0,baseY+8,[0,'#66727a',.3,'#3a4349',1,'#22282c']);x.fill();x.strokeStyle='#161b1e';x.lineWidth=.8;x.stroke();x.fillStyle='rgba(255,255,255,.28)';x.fillRect(x0+3,baseY+1,x1-x0-6,1.2)})},
    /* a clamp on the stand's rod at height y, its jaws holding a tube jw wide centered on toX */
    arm(x,rodX,y,toX,jw){quiet(x,()=>{const d=toX<rodX?-1:1,j0=toX-d*(jw/2+4);x.fillStyle=lin(x,0,y-2.2,0,y+2.2,[0,'#eef1f3',.5,'#aeb7bf',1,'#737d86']);x.fillRect(Math.min(rodX,j0),y-2.2,Math.abs(j0-rodX),4.4);x.strokeStyle='rgba(60,70,78,.8)';x.lineWidth=.7;x.strokeRect(Math.min(rodX,j0),y-2.2,Math.abs(j0-rodX),4.4);
      rr(x,rodX-6.5,y-7,13,14,2.5);x.fillStyle=lin(x,0,y-7,0,y+7,[0,'#66727a',1,'#2a3136']);x.fill();x.strokeStyle='#161b1e';x.stroke();x.beginPath();x.arc(rodX-d*9,y,3.2,0,TAU);x.fillStyle='#8f99a2';x.fill();x.stroke();
      [-1,1].forEach(k=>{rr(x,toX+k*(jw/2+2.2)-2.4,y-7,4.8,14,2);x.fillStyle=lin(x,0,y-7,0,y+7,[0,'#e99a52',1,'#a85c1e']);x.fill();x.strokeStyle='rgba(80,40,10,.85)';x.lineWidth=.8;x.stroke()});
      x.fillStyle='#737d86';x.fillRect(Math.min(j0,toX+d*(jw/2+4)),y-6.4,Math.abs(jw+8),1.6)})},
    /* a volumetric pipet standing upright on px from pt to pb, its bulb in the middle, holding a liquid of the color col */
    pipet(x,px,pt,pb,col){quiet(x,()=>{const L=pb-pt,b0=pt+L*.36,b1=pt+L*.66,bw=Math.max(6,Math.min(9,L*.045)),path=()=>{x.beginPath();x.moveTo(px-1.8,pt);x.lineTo(px-1.8,b0);x.bezierCurveTo(px-1.8,b0+L*.05,px-bw,b0+L*.05,px-bw,b0+L*.1);x.lineTo(px-bw,b1-L*.1);x.bezierCurveTo(px-bw,b1-L*.05,px-1.6,b1-L*.05,px-1.6,b1);x.lineTo(px-.8,pb);x.lineTo(px+.8,pb);x.lineTo(px+1.6,b1);
        x.bezierCurveTo(px+1.6,b1-L*.05,px+bw,b1-L*.05,px+bw,b1-L*.1);x.lineTo(px+bw,b0+L*.1);x.bezierCurveTo(px+bw,b0+L*.05,px+1.8,b0+L*.05,px+1.8,b0);x.lineTo(px+1.8,pt);x.closePath()};
      path();x.fillStyle='rgba(255,255,255,.45)';x.fill();P.save.call(x);path();x.clip();x.fillStyle=col;x.fillRect(px-bw-1,pt+L*.2,2*bw+2,L);x.fillStyle=lin(x,px-bw,0,px+bw,0,[0,'rgba(255,255,255,.5)',.4,'rgba(255,255,255,0)',1,'rgba(20,60,90,.22)']);x.fillRect(px-bw-1,pt,2*bw+2,L);P.restore.call(x);
      path();x.strokeStyle=GL;x.lineWidth=1.2;x.stroke();x.strokeStyle='#d64541';x.lineWidth=1.1;x.beginPath();x.moveTo(px-3.2,pt+L*.2);x.lineTo(px+3.2,pt+L*.2);x.stroke()})}};
  const fit0=U2.fit;
  U2.fit=function(c){const o=fit0(c);try{if(!c.closest('.v3')&&!window.U2NOFIN){tokens();const S=o.x._fin||dress(o.x,c);S.w=o.w;S.h=o.h;S.n=0;S.lq=null;S.off=0}}catch(e){}return o};
  U2.fit._fin=1;
})();
