/* ===== Lesson UI 2: the drawing finish for the models' 2D canvases (finish2d.js) =====
   The same look as the drawings get (app.js, the drawing finish). Every model takes its drawing context from U2.fit, once
   a frame; the context it gets back lays a soft light over what the model fills: a full circle gets a highlight, a darker
   edge and a small shadow under it; any other filled shape light from the upper left; and a bar (a rectangle, or a
   shape much longer than wide) an even light from above, so that its color reads the same along its length. The model's own drawing calls run
   first and unchanged. A fill in a panel color, a see-through wash, a gradient, a shape under 5 px or one that covers
   most of the canvas is left alone, and so are the 3D views. An open vessel drawn as three plain lines is drawn as glass
   (see x.stroke below), and U2.sc holds the lab apparatus the models' patched code calls: glassware seen a little from
   above (a round rim, a liquid surface with a far and a near edge, walls with thickness), and the instruments. The light is skipped for the rest of a frame after 500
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
    x.moveTo=function(a,b){pt(a,b);S.l=[a,b];S.p.push(S.p.length?NaN:a,b);return P.moveTo.call(this,a,b)};
    x.lineTo=function(a,b){S.k=1;pt(a,b);S.l=[a,b];if(S.p.length<10)S.p.push(a,b);return P.lineTo.call(this,a,b)};
    x.rect=function(a,b,w,h){S.p.push(NaN,NaN);S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.rect.call(this,a,b,w,h)};
    if(P.roundRect)x.roundRect=function(a,b,w,h,r){S.p.push(NaN,NaN);S.k=S.k===1?1:2;pt(a,b);pt(a+w,b+h);return P.roundRect.call(this,a,b,w,h,r)};
    x.arc=function(a,b,r,s,e,ccw){S.l=[a+r*Math.cos(e),b+r*Math.sin(e)];S.p.push(NaN,NaN);if(Math.abs(Math.abs(e-s)-TAU)<1e-6&&r>0&&S.k!==2)S.arcs.push(a,b,r);else S.k=1;pt(a-r,b-r);pt(a+r,b+r);return P.arc.call(this,a,b,r,s,e,ccw)};
    x.ellipse=function(a,b,rx,ry,...q){S.p.push(NaN,NaN);S.k=1;const m=Math.max(rx,ry);pt(a-m,b-m);pt(a+m,b+m);return P.ellipse.call(this,a,b,rx,ry,...q)};
    x.arcTo=function(a,b,c2,d,r){S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);return P.arcTo.call(this,a,b,c2,d,r)};
    x.quadraticCurveTo=function(a,b,c2,d){S.l=[c2,d];S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);return P.quadraticCurveTo.call(this,a,b,c2,d)};
    x.bezierCurveTo=function(a,b,c2,d,e,f){S.l=[e,f];S.p.push(NaN,NaN);S.k=1;pt(a,b);pt(c2,d);pt(e,f);return P.bezierCurveTo.call(this,a,b,c2,d,e,f)};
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
          sc.glass(this,bx,by,bw,bh,true,bw<200&&bh<200,true);S.lq=null;return}}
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
  /* the soft shadow where a thing stands: an ellipse rx wide around cx,y (the gradient is set after the move, so it sits
     under the thing and not beside it) */
  const ground=(x,cx,y,rx)=>{P.save.call(x);x.translate(cx,y);x.scale(1,.12);x.fillStyle=rad(x,0,0,0,0,rx,[0,DK?'rgba(0,0,0,.34)':'rgba(11,31,26,.2)',.6,DK?'rgba(0,0,0,.12)':'rgba(11,31,26,.07)',1,'rgba(11,31,26,0)']);x.beginPath();x.arc(0,0,rx,0,TAU);x.fill();P.restore.call(x)};
  const W=v=>'rgba(255,255,255,'+(DK?v*.5:v).toFixed(3)+')';   /* white light on glass, half as strong on a dark page */
  const RY=bw=>Math.max(2.5,Math.min(8,bw*.06));                 /* how far a round opening of the width bw opens toward the eye */
  const wood=(x,a,b,w,h,r)=>{rr(x,a,b,w,h,r||2);x.fillStyle=lin(x,0,b,0,b+h,[0,'#dcb680',.5,'#c69a5e',1,'#a5773f']);x.fill();P.save.call(x);x.clip();x.strokeStyle='rgba(110,72,30,.28)';x.lineWidth=.7;
    x.beginPath();if(w>h)for(let i=1;i<4;i++){const y=b+h*i/4;x.moveTo(a,y);x.bezierCurveTo(a+w*.3,y-1.6,a+w*.6,y+1.6,a+w,y-.6)}else for(let i=1;i<3;i++){const u=a+w*i/3;x.moveTo(u,b);x.bezierCurveTo(u-1.2,b+h*.3,u+1.2,b+h*.6,u-.5,b+h)}x.stroke();P.restore.call(x);
    rr(x,a,b,w,h,r||2);x.strokeStyle='rgba(92,60,24,.9)';x.lineWidth=1;x.stroke()};
  /* the inside of an open vessel: a box with a rounded floor */
  const well=(x,bx,by,bw,bh,top,sq)=>{const r=sq?0:Math.min(9,bw*.07);x.beginPath();x.moveTo(bx,top);x.lineTo(bx,by+bh-r);x.quadraticCurveTo(bx,by+bh,bx+r,by+bh);x.lineTo(bx+bw-r,by+bh);x.quadraticCurveTo(bx+bw,by+bh,bx+bw,by+bh-r);x.lineTo(bx+bw,top)};
  const sc=U2.sc={
    /* a liquid of the color col (any CSS color, see-through or not) filling the box below wl */
    liquid(x,bx,by,bw,bh,wl,col,sq){quiet(x,()=>{const ry=RY(bw)*.8,cx=bx+bw/2;well(x,bx,by,bw,bh,wl,sq);x.closePath();if(col){x.fillStyle=col;x.fill()}
      x.fillStyle=lin(x,0,wl,0,by+bh,[0,'rgba(255,255,255,.2)',.3,'rgba(255,255,255,0)',1,'rgba(20,60,110,.2)']);x.fill();
      x.fillStyle=lin(x,bx,0,bx+bw,0,[0,'rgba(20,50,90,.17)',.1,'rgba(20,50,90,0)',.86,'rgba(20,50,90,0)',1,'rgba(20,50,90,.22)']);x.fill();
      if(by+bh-wl<4)return;
      /* the surface, seen a little from above: its far edge, its face, its near edge */
      x.beginPath();x.ellipse(cx,wl,bw/2-1,ry,0,0,TAU);if(col){x.fillStyle=col;x.fill()}x.fillStyle=W(.42);x.fill();
      x.strokeStyle='rgba(40,80,120,.3)';x.lineWidth=.9;x.beginPath();x.ellipse(cx,wl,bw/2-1.4,ry,0,Math.PI+.06,TAU-.06);x.stroke();
      x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=1.3;x.beginPath();x.ellipse(cx,wl,bw/2-1.6,ry,0,.1,Math.PI-.1);x.stroke();
      x.strokeStyle='rgba(20,60,110,.16)';x.lineWidth=2;x.beginPath();x.ellipse(cx,wl+2,bw/2-2.4,ry,0,.16,Math.PI-.16);x.stroke()})},
    /* the glass of an open vessel: walls with their thickness, the rim seen a little from above, a spout, a printed scale
       and the light on them. own: a vessel a model drew itself (see x.stroke above); its rim stays under the model's top
       line, and a wide one (a trough) gets a flat rim and no spout, so that what a model writes at its top stays clear */
    glass(x,bx,by,bw,bh,sq,marks,own){quiet(x,()=>{const open=own&&bw>=200,ry=open?3:RY(bw),cx=bx+bw/2,k=Math.max(.5,Math.min(1,bw/110)),m=Math.min(bw,150),ey=own&&!open?by+ry:by;
        /* the light on the round wall (two bands near the walls, as wide on a trough as on a beaker), and the thick floor */
        P.save.call(x);well(x,bx,by,bw,bh,by,sq);x.closePath();x.clip();
        x.fillStyle=lin(x,bx,0,bx+m*.2,0,[0,W(0),.18,W(.62),.4,W(.2),1,W(0)]);x.fillRect(bx,by+ry,m*.2,bh-ry);
        x.fillStyle=lin(x,bx+bw-m*.2,0,bx+bw,0,[0,W(0),.45,W(.3),.7,W(0),1,'rgba(40,70,100,.18)']);x.fillRect(bx+bw-m*.2,by+ry,m*.2,bh-ry);
        x.fillStyle=lin(x,0,by+bh-6*k,0,by+bh,[0,W(0),1,W(.55)]);x.fillRect(bx,by+bh-6*k,bw,6*k);P.restore.call(x);
        /* the printed scale */
        if(marks!==false){const u=bx+Math.max(8,bw*.2),n=bh>120?9:5;x.strokeStyle=DK?'rgba(225,236,242,.6)':'rgba(60,84,98,.55)';x.lineWidth=Math.max(.7,k);x.beginPath();x.moveTo(u,by+bh*.86);x.lineTo(u,by+bh*.2);
          for(let i=0;i<n;i++){const y=by+bh*.86-bh*.66*i/(n-1);x.moveTo(u,y);x.lineTo(u+(i%2?5:10)*k,y)}x.stroke()}
        /* walls with their thickness */
        well(x,bx,by+ry*.3,bw,bh-ry*.3,by+ry*.3,sq);x.strokeStyle=GL;x.lineWidth=1.2+.8*k;x.stroke();
        if(bw>=70){well(x,bx+2.8,by+ry*.3,bw-5.6,bh-ry*.3-3,by+ry*.3,sq);x.strokeStyle=GL2;x.lineWidth=.8;x.stroke()}
        /* the rim: the far half thin, the near half with its lip, and a pouring spout on the left */
        x.beginPath();x.ellipse(cx,ey,bw/2+1.5*k,ry,0,0,TAU);x.fillStyle=W(.14);x.fill();
        x.strokeStyle=GL2;x.lineWidth=1;x.beginPath();x.ellipse(cx,ey,bw/2+1.5*k,ry,0,Math.PI,TAU);x.stroke();
        x.strokeStyle=GL;x.lineWidth=1.3+1.1*k;x.beginPath();x.ellipse(cx,ey,bw/2+1.5*k,ry,0,0,open?Math.PI:Math.PI*.93);if(open)x.lineWidth=1.5;x.stroke();if(open)return;
        x.beginPath();x.moveTo(bx-1.5*k,ey-ry*.25);x.lineTo(bx-7*k,ey-ry*.5-1.5*k);x.quadraticCurveTo(bx-4*k,ey+ry*.5,bx+bw*.045,ey+ry*.72);x.fillStyle=W(.5);x.fill();x.lineWidth=1+.6*k;x.stroke();
        x.strokeStyle=W(.85);x.lineWidth=1;x.beginPath();x.ellipse(cx,ey-.6,bw/2+.2,ry,0,.25,Math.PI*.8);x.stroke()})},
    ice(x,bx,bw,wl){quiet(x,()=>{const k=Math.max(9,bw*.13);[[.1,-.35,-.14],[.66,-.2,.2],[.36,-.5,.06]].forEach(([a,d,t])=>{P.save.call(x);x.translate(bx+bw*a+k/2,wl+k*d+k/2);x.rotate(t);rr(x,-k/2,-k/2,k,k*.86,k*.16);
            x.fillStyle=lin(x,-k/2,-k/2,k/2,k/2,[0,'rgba(255,255,255,.95)',1,'rgba(205,228,244,.8)']);x.fill();x.strokeStyle='rgba(110,150,180,.8)';x.lineWidth=1;x.stroke();P.restore.call(x)})})},
    /* an open glass vessel (a beaker or a trough) with its liquid: walls bx..bx+bw from by down to by+bh, liquid from wl
       down. ice: a few ice cubes float in it */
    beaker(x,bx,by,bw,bh,wl,col,ice){quiet(x,()=>ground(x,bx+bw/2,by+bh+3,bw*.66));if(col)sc.liquid(x,bx,by,bw,bh,wl,col);if(ice)sc.ice(x,bx,bw,wl);sc.glass(x,bx,by,bw,bh)},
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
    shape(x,path,bx,by,bw,bh){quiet(x,()=>{const S=x._fin;ground(x,bx+bw/2,by+bh+3,bw*.6);path();const a=S&&S.p.length>1&&S.p[0]===S.p[0]?[S.p[0],S.p[1]]:null,b=S&&S.l?S.l.slice():null;
      P.save.call(x);path();x.closePath();x.clip();
      x.fillStyle=rad(x,bx+bw*.3,by+bh*.3,bx+bw/2,by+bh/2,Math.max(bw,bh)*.75,[0,W(.2),.6,W(.02),1,'rgba(40,70,100,.1)']);x.fillRect(bx-3,by-3,bw+6,bh+6);
      path();x.strokeStyle=W(.3);x.lineWidth=Math.max(5,bw*.1);x.stroke();                                   /* light caught in the wall */
      P.save.call(x);x.beginPath();x.rect(bx-3,by,bw*.5+3,bh*.93);x.clip();x.translate(Math.max(3.2,bw*.075),0);path();x.strokeStyle=W(.85);x.lineWidth=Math.max(1.6,Math.min(4.5,bw*.035));x.stroke();P.restore.call(x);
      P.save.call(x);x.beginPath();x.rect(bx+bw*.55,by,bw*.45+3,bh);x.clip();x.translate(-Math.max(2.6,bw*.05),0);path();x.strokeStyle='rgba(40,70,100,.2)';x.lineWidth=1.6;x.stroke();P.restore.call(x);
      P.save.call(x);x.beginPath();x.rect(bx-3,by+bh*.8,bw+6,bh*.2+3);x.clip();x.translate(0,-3.2);path();x.strokeStyle=GL2;x.lineWidth=.9;x.stroke();P.restore.call(x);   /* the thick floor */
      P.restore.call(x);
      path();x.strokeStyle=GL;x.lineWidth=2;x.stroke();
      /* the rim of the opening, where the outline starts and ends at one height */
      if(a&&b&&Math.abs(a[1]-b[1])<2&&Math.abs(a[0]-b[0])>5){const rx=Math.abs(b[0]-a[0])/2,cx=(a[0]+b[0])/2,y=a[1],ry=Math.max(1.6,Math.min(5,rx*.2));
        x.beginPath();x.ellipse(cx,y,rx+1.6,ry,0,0,TAU);x.fillStyle=W(.2);x.fill();x.strokeStyle=GL2;x.lineWidth=1;x.beginPath();x.ellipse(cx,y,rx+1.6,ry,0,Math.PI,TAU);x.stroke();
        x.strokeStyle=GL;x.lineWidth=2.2;x.beginPath();x.ellipse(cx,y,rx+1.6,ry,0,0,Math.PI);x.stroke();x.strokeStyle=W(.85);x.lineWidth=.9;x.beginPath();x.ellipse(cx,y-.5,rx+.4,ry,0,.3,Math.PI*.75);x.stroke()}})},
    /* depth and a surface for a liquid the model has just filled (inside its own clip) as the box a,b,w,h */
    depth(x,a,b,w,h){quiet(x,()=>{x.fillStyle=lin(x,0,b,0,b+h,[0,'rgba(255,255,255,.26)',.35,'rgba(255,255,255,0)',1,'rgba(20,60,110,.2)']);x.fillRect(a,b,w,h);
      x.fillStyle=W(.3);x.fillRect(a,b-1.6,w,3.6);x.fillStyle='rgba(255,255,255,.85)';x.fillRect(a,b+1.6,w,1.2);x.fillStyle='rgba(20,60,110,.14)';x.fillRect(a,b+2.8,w,1.8)})},
    /* a buret: the glass tube bx..bx+bw from bt, bh long, its liquid (col) from lvl down */
    buret(x,bx,bt,bw,bh,lvl,col){quiet(x,()=>{x.fillStyle=col;x.fillRect(bx+1,lvl,bw-2,bt+bh-lvl);x.fillStyle=lin(x,bx,0,bx+bw,0,[0,'rgba(255,255,255,.55)',.3,'rgba(255,255,255,.05)',.75,'rgba(255,255,255,0)',1,'rgba(40,70,100,.2)']);x.fillRect(bx,bt,bw,bh);
      x.fillStyle='rgba(255,255,255,.75)';x.fillRect(bx+1,lvl-.8,bw-2,1.6);x.strokeStyle=GL;x.lineWidth=1.7;x.strokeRect(bx,bt,bw,bh);rr(x,bx-2,bt-2.5,bw+4,4,2);x.fillStyle=DK?'#c6d3da':'#e9f0f3';x.fill();x.lineWidth=1.1;x.stroke()})},
    /* the buret's stopcock and tip: from the tube's end at tx..tx+tw, y, down th */
    tip(x,tx,y,tw,th){quiet(x,()=>{const cx=tx+tw/2;x.beginPath();x.moveTo(tx,y);x.lineTo(tx,y+th*.55);x.lineTo(cx-1,y+th);x.lineTo(cx+1,y+th);x.lineTo(tx+tw,y+th*.55);x.lineTo(tx+tw,y);x.closePath();x.fillStyle='rgba(255,255,255,.5)';x.fill();x.strokeStyle=GL;x.lineWidth=1.3;x.stroke();
      rr(x,cx-tw*1.5,y+th*.16,tw*3,th*.24,th*.1);x.fillStyle=lin(x,0,y+th*.16,0,y+th*.4,[0,'#5a8fd0',1,'#2a5596']);x.fill();x.strokeStyle='rgba(22,50,95,.9)';x.lineWidth=.8;x.stroke()})},
    /* a foam cup cut open: rim X..X+W at Y, H tall, its liquid (col) from 30% down; lid: a lid on it */
    foamCup(x,X,Y,W,H,col,lid){quiet(x,()=>{ground(x,X+W/2,Y+H+3,W*.56);const t=Math.max(4.5,Math.min(9,W*.05)),fo=lin(x,X,0,X+W,0,[0,'#ffffff',.45,'#f4f6f5',1,'#cbd3d3']),ed='rgba(96,112,118,.9)';
      const out=()=>{x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.1,Y+H-5);x.quadraticCurveTo(X+W*.1+.6,Y+H,X+W*.1+6,Y+H);x.lineTo(X+W*.9-6,Y+H);x.quadraticCurveTo(X+W*.9-.6,Y+H,X+W*.9,Y+H-5);x.lineTo(X+W,Y);x.closePath()},
        inn=top=>{const f=(top-Y)/H,l=X+W*.1*f+t,r=X+W-W*.1*f-t;x.beginPath();x.moveTo(l,top);x.lineTo(X+W*.1+t*.8,Y+H-t-3);x.quadraticCurveTo(X+W*.1+t,Y+H-t,X+W*.1+t+4,Y+H-t);x.lineTo(X+W*.9-t-4,Y+H-t);x.quadraticCurveTo(X+W*.9-t,Y+H-t,X+W*.9-t*.8,Y+H-t-3);x.lineTo(r,top);x.closePath();return[l,r]};
      /* the foam wall, cut through: thick, white, beaded */
      out();x.fillStyle=fo;x.fill();P.save.call(x);out();x.clip();x.fillStyle='rgba(120,136,140,.3)';let sd=11;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
      for(let i=0;i<150;i++){const u=rn(),v=rn();x.fillRect(X+W*u,Y+H*v,1.1,1.1)}P.restore.call(x);out();x.strokeStyle=ed;x.lineWidth=1.4;x.stroke();
      /* the hollow, then the water in it */
      inn(Y);x.fillStyle=DK?'#2a3335':'#fbfcfc';x.fill();x.strokeStyle='rgba(96,112,118,.55)';x.lineWidth=.9;x.stroke();
      const wl=Y+H*.3,[l,r]=inn(wl);x.globalAlpha=.55;x.fillStyle=col;x.fill();x.globalAlpha=1;x.fillStyle=lin(x,0,wl,0,Y+H,[0,'rgba(255,255,255,.3)',.4,'rgba(255,255,255,0)',1,'rgba(20,40,90,.18)']);x.fill();
      x.fillStyle='rgba(255,255,255,.85)';x.fillRect(l+.5,wl-.9,r-l-1,1.8);x.fillStyle='rgba(20,40,90,.12)';x.fillRect(l+.5,wl+.9,r-l-1,1.8);
      /* the rolled rim, and the lid: a foam slab that plugs the mouth */
      [X+t*.45,X+W-t*.45].forEach(u=>{x.beginPath();x.arc(u,Y,t*.78,0,TAU);x.fillStyle='#ffffff';x.fill();x.strokeStyle=ed;x.lineWidth=1.1;x.stroke()});
      if(lid){rr(x,X+t+1,Y-2,W-2*t-2,t+3,2);x.fillStyle=fo;x.fill();x.strokeStyle=ed;x.lineWidth=1;x.stroke();rr(x,X-7,Y-10,W+14,9,3.5);x.fillStyle=lin(x,0,Y-10,0,Y-1,[0,'#ffffff',1,'#c4cdce']);x.fill();x.strokeStyle='rgba(80,96,102,.95)';x.lineWidth=1.2;x.stroke();
        x.fillStyle='rgba(255,255,255,.9)';x.fillRect(X-3,Y-8.6,W+6,1.4)}})},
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
      path();x.strokeStyle=GL;x.lineWidth=1.2;x.stroke();x.strokeStyle='#d64541';x.lineWidth=1.1;x.beginPath();x.moveTo(px-3.2,pt+L*.2);x.lineTo(px+3.2,pt+L*.2);x.stroke()})},
    /* a wooden test tube rack seen from the front: a top rail the tubes (tw wide, centered on the xs) hang through, two
       posts and a base, from x0 to x1 */
    rack(x,x0,x1,yTop,yBase,xs,tw){quiet(x,()=>{ground(x,(x0+x1)/2,yBase+12,(x1-x0)*.56);wood(x,x0+5,yTop+4,9,yBase-yTop,2);wood(x,x1-14,yTop+4,9,yBase-yTop,2);wood(x,x0-4,yBase,x1-x0+8,11,3);wood(x,x0,yTop,x1-x0,13,3);
      xs.forEach(c=>{x.beginPath();x.ellipse(c,yTop+1,tw/2+3.5,2.6,0,0,TAU);x.fillStyle='rgba(74,46,16,.5)';x.fill();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.ellipse(c,yTop+1.6,tw/2+3.5,2.6,0,.2,Math.PI-.2);x.stroke()})})},
    /* a conductivity probe hanging on px from top down to bot: the handle, the shaft, and the cell with its two
       electrodes at the tip. k scales it */
    probe(x,px,top,bot,k){quiet(x,()=>{const cyl=(a,b,w,h,r,st)=>{rr(x,a,b,w,h,r);x.fillStyle=lin(x,a,0,a+w,0,st);x.fill();x.strokeStyle='rgba(14,18,20,.85)';x.lineWidth=.9;x.stroke()},L=bot-top,hb=top+L*.22;
      cyl(px-3.2*k,hb-2,6.4*k,bot-hb-10*k,2,[0,'#3c454b',.3,'#8a959d',.5,'#525c63',1,'#1c2124']);
      cyl(px-6*k,top+7*k,12*k,hb-top-7*k,3*k,[0,'#2b3236',.28,'#6d7880',.5,'#3a4247',1,'#15191b']);cyl(px-3.4*k,top,6.8*k,9*k,2.4*k,[0,'#22282c',.35,'#566068',1,'#111416']);
      x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1;x.beginPath();for(let i=1;i<=3;i++){x.moveTo(px-5*k,top+7*k+(hb-top-7*k)*i/4);x.lineTo(px+5*k,top+7*k+(hb-top-7*k)*i/4)}x.stroke();
      /* the cell: a clear guard around two bright plates */
      const cy=bot-22*k;rr(x,px-7*k,cy,14*k,24*k,3*k);x.fillStyle=W(.34);x.fill();x.strokeStyle=GL;x.lineWidth=1.2;x.stroke();
      [-1,1].forEach(d=>{x.fillStyle=lin(x,px+d*3.4*k-1.6*k,0,px+d*3.4*k+1.6*k,0,[0,'#8f99a2',.4,'#f6f8fa',1,'#6a747c']);x.fillRect(px+d*3.4*k-1.6*k,cy+5*k,3.2*k,15*k);x.strokeStyle='rgba(40,48,54,.85)';x.lineWidth=.7;x.strokeRect(px+d*3.4*k-1.6*k,cy+5*k,3.2*k,15*k)});
      x.strokeStyle=W(.7);x.lineWidth=1;x.beginPath();x.moveTo(px-5*k,cy+3*k);x.lineTo(px-5*k,cy+20*k);x.stroke()})},
    /* an instrument cable along the curve q (start, two control points, end), with a plug at its end */
    cable(x,q){quiet(x,()=>{const go=()=>{x.beginPath();x.moveTo(q[0],q[1]);x.bezierCurveTo(q[2],q[3],q[4],q[5],q[6],q[7])};x.lineCap='round';go();x.strokeStyle='rgba(11,20,18,.3)';x.lineWidth=5.4;x.stroke();go();x.strokeStyle=DK?'#59646b':'#2b3236';x.lineWidth=3.6;x.stroke();
      go();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1;x.stroke();rr(x,q[6]-9,q[7]-4.5,10,9,2);x.fillStyle=lin(x,0,q[7]-4.5,0,q[7]+4.5,[0,'#e2e7ea',1,'#8c97a1']);x.fill();x.strokeStyle='rgba(60,70,78,.9)';x.lineWidth=.8;x.stroke()})},
    /* a bench meter: its case a,b,w,h with the display where the model writes the reading, standing on the bench at
       floor */
    meter(x,a,b,w,h,floor){quiet(x,()=>{const cx=a+w/2;if(floor>b+h){ground(x,cx,floor+1,w*.5);x.beginPath();x.moveTo(cx-w*.2,b+h-2);x.lineTo(cx-w*.3,floor);x.lineTo(cx+w*.3,floor);x.lineTo(cx+w*.2,b+h-2);x.closePath();
        x.fillStyle=lin(x,0,b+h,0,floor,[0,'#3a444b',1,'#20272b']);x.fill();x.strokeStyle='#12171a';x.lineWidth=1;x.stroke();x.fillStyle='rgba(255,255,255,.14)';x.fillRect(cx-w*.3+3,floor-3,w*.6-6,1.2)}
      x.shadowColor='rgba(11,31,26,.32)';x.shadowBlur=9;x.shadowOffsetY=3;rr(x,a,b,w,h,9);x.fillStyle=DK?lin(x,0,b,0,b+h,[0,'#4c5961',1,'#2a3338']):lin(x,0,b,0,b+h,[0,'#f7f9fa',.5,'#e6ebee',1,'#c9d1d6']);x.fill();x.shadowColor='transparent';
      x.strokeStyle=DK?'#141a1d':'#5b6870';x.lineWidth=1.3;x.stroke();rr(x,a+2.5,b+2.5,w-5,h-5,7);x.strokeStyle=W(.75);x.lineWidth=1;x.stroke();
      /* the display, set into a bezel */
      const dx=a+w*.07,dy=b+h*.14,dw=w*.86,dh=h*.5;rr(x,dx-4,dy-4,dw+8,dh+8,5);x.fillStyle=lin(x,0,dy-4,0,dy+dh+4,[0,'#39434a',1,'#1d2428']);x.fill();x.strokeStyle='#0f1416';x.lineWidth=1;x.stroke();
      rr(x,dx,dy,dw,dh,2.5);x.fillStyle=lin(x,0,dy,0,dy+dh,[0,'#141d16',1,'#24321f']);x.fill();
      P.save.call(x);rr(x,dx,dy,dw,dh,2.5);x.clip();x.beginPath();x.moveTo(dx,dy);x.lineTo(dx+dw*.42,dy);x.lineTo(dx+dw*.24,dy+dh);x.lineTo(dx,dy+dh);x.closePath();x.fillStyle='rgba(255,255,255,.07)';x.fill();P.restore.call(x);
      /* a lamp and two keys in the lower corners */
      const ky=b+h*.86;x.beginPath();x.arc(a+w*.09,ky,3.2,0,TAU);x.fillStyle=rad(x,a+w*.09-1,ky-1,a+w*.09,ky,3.4,[0,'#c9ffd0',.5,'#3fbf5a',1,'#1c6b30']);x.fill();x.strokeStyle='rgba(12,40,20,.8)';x.lineWidth=.7;x.stroke();
      [.86,.93].forEach(f=>{rr(x,a+w*f-5,ky-4,10,8,2.5);x.fillStyle=lin(x,0,ky-4,0,ky+4,[0,'#71808a',1,'#3d484f']);x.fill();x.strokeStyle='rgba(15,20,23,.85)';x.lineWidth=.7;x.stroke()})})},
    /* a lab bench top from y=b down, a..a+w */
    bench(x,a,b,w,h){quiet(x,()=>{x.fillStyle=lin(x,0,b,0,b+h,[0,'#4a545a',.12,'#30383d',1,'#1f2529']);x.fillRect(a,b,w,h);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(a,b,w,1.4);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(a,b+Math.min(h*.45,9),w,1)})},
    /* ----- the remaining apparatus (third pass) ----- */
    /* a balloon whose mouth is stretched over a flask's neck (2*nw wide, its top at nk): a body rx by 2*ry standing on the
       neck, or, with rx 0, a limp one lh high flopped to one side */
    neckBalloon(x,cx,nk,nw,rx,ry,lh){quiet(x,()=>{const ed='rgba(110,26,22,.85)';
      if(!rx){const H=lh,R=cx+nw+1,tipx=R+Math.max(5,nw*1.15),tipy=nk+H*.95;x.beginPath();x.moveTo(cx-nw-1,nk+2);x.lineTo(cx-nw-1,nk-H*.16);x.bezierCurveTo(cx-nw-1,nk-H*.52,cx-nw*.3,nk-H*.62,cx+nw*.3,nk-H*.56);
        x.bezierCurveTo(R+nw*.9,nk-H*.48,R+nw*1.5,nk-H*.1,tipx+nw*.55,tipy-H*.3);x.bezierCurveTo(tipx+nw*.75,tipy+H*.08,tipx-nw*.75,tipy+H*.1,tipx-nw*.7,tipy-H*.26);x.bezierCurveTo(tipx-nw*.66,tipy-H*.6,R+nw*.2,nk+H*.1,R,nk-H*.02);x.lineTo(R,nk+2);x.closePath();
        x.fillStyle=lin(x,cx-nw,nk-H*.6,tipx+nw,tipy,[0,'#f0847a',.45,'#d8423c',1,'#8f221d']);x.fill();x.strokeStyle=ed;x.lineWidth=1;x.stroke();
        x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx-nw*.5,nk-H*.42);x.quadraticCurveTo(cx+nw*.4,nk-H*.5,R+nw*.5,nk-H*.3);x.stroke();
        x.strokeStyle='rgba(110,26,22,.4)';x.lineWidth=.8;x.beginPath();x.moveTo(R+nw*.5,nk);x.quadraticCurveTo(tipx+nw*.1,nk+H*.3,tipx,tipy-H*.2);x.stroke();return}
      const top=nk-2*ry;x.beginPath();x.moveTo(cx-nw-1,nk+2);x.lineTo(cx-nw-1,nk-1);x.bezierCurveTo(cx-nw-1,nk-ry*.4,cx-rx,nk-ry*.46,cx-rx,nk-ry*1.04);x.bezierCurveTo(cx-rx,nk-ry*1.62,cx-rx*.58,top,cx,top);
      x.bezierCurveTo(cx+rx*.58,top,cx+rx,nk-ry*1.62,cx+rx,nk-ry*1.04);x.bezierCurveTo(cx+rx,nk-ry*.46,cx+nw+1,nk-ry*.4,cx+nw+1,nk-1);x.lineTo(cx+nw+1,nk+2);x.closePath();
      x.fillStyle=rad(x,cx-rx*.36,nk-ry*1.42,cx,nk-ry,Math.max(rx,ry)*1.25,[0,'#ffc2ba',.3,'#d8423c',1,'#84201c']);x.fill();x.strokeStyle=ed;x.lineWidth=1.2;x.stroke();
      P.save.call(x);x.translate(cx-rx*.4,nk-ry*1.45);x.rotate(-.5);x.scale(rx*.2,ry*.12);x.beginPath();x.arc(0,0,1,0,TAU);P.restore.call(x);x.fillStyle='rgba(255,255,255,.6)';x.fill()})},
    /* the glass of a conical flask the model has drawn (neck 2*nw wide from nk down to the shoulder sh, base 2*bw wide at bt,
       liquid up to lv), and the rolled mouth of a balloon on its neck */
    erlen(x,cx,nk,sh,nw,bw,bt,lv){quiet(x,()=>{const wAt=y=>y<=sh?nw:nw+(bw-nw)*(y-sh)/(bt-sh),wl=wAt(lv),ry=Math.max(1.6,Math.min(4.5,wl*.12));
      const out=()=>{x.beginPath();x.moveTo(cx-nw,nk);x.lineTo(cx-nw,sh);x.lineTo(cx-bw,bt);x.lineTo(cx+bw,bt);x.lineTo(cx+nw,sh);x.lineTo(cx+nw,nk);x.closePath()};
      ground(x,cx,bt+2,bw*1.15);
      P.save.call(x);out();x.clip();x.fillStyle=rad(x,cx-bw*.4,sh+(bt-sh)*.4,cx,(sh+bt)/2,bw*1.3,[0,W(.26),.6,W(.03),1,'rgba(40,70,100,.1)']);x.fillRect(cx-bw,nk,2*bw,bt-nk);
      x.fillStyle=lin(x,0,lv,0,bt,[0,'rgba(255,255,255,.2)',.4,'rgba(255,255,255,0)',1,'rgba(20,60,110,.16)']);x.fillRect(cx-bw,lv,2*bw,bt-lv);
      x.strokeStyle=W(.85);x.lineWidth=Math.max(1.4,bw*.045);x.beginPath();x.moveTo(cx-nw+3,sh+3);x.lineTo(cx-bw+bw*.2,bt-6);x.stroke();
      x.strokeStyle='rgba(40,70,100,.2)';x.lineWidth=1.4;x.beginPath();x.moveTo(cx+nw-2.5,sh+3);x.lineTo(cx+bw-bw*.14,bt-5);x.stroke();
      x.strokeStyle=GL2;x.lineWidth=.9;x.beginPath();x.moveTo(cx-bw+5,bt-3.2);x.lineTo(cx+bw-5,bt-3.2);x.stroke();P.restore.call(x);
      x.beginPath();x.ellipse(cx,lv,wl-1,ry,0,0,TAU);x.fillStyle=W(.34);x.fill();x.strokeStyle=W(.9);x.lineWidth=1;x.beginPath();x.ellipse(cx,lv,wl-1,ry,0,.15,Math.PI-.15);x.stroke();
      x.strokeStyle='rgba(40,80,120,.3)';x.lineWidth=.8;x.beginPath();x.ellipse(cx,lv,wl-1,ry,0,Math.PI,TAU);x.stroke();
      rr(x,cx-nw-2.4,nk-1.6,2*nw+4.8,4.6,2.3);x.fillStyle=lin(x,0,nk-1.6,0,nk+3,[0,'#e2675e',1,'#93241f']);x.fill();x.strokeStyle='rgba(110,26,22,.85)';x.lineWidth=.8;x.stroke()})},
    /* an aluminum can cut through, between its two walls lp and rp (points down each side) */
    can(x,lp,rp){quiet(x,()=>{const n=lp.length-1,L=lp[0][0],R=rp[0][0],T=lp[0][1],B=lp[n][1],w=R-L;
      const side=p=>{x.beginPath();x.moveTo(p[0][0],p[0][1]);p.forEach(q=>x.lineTo(q[0],q[1]))};
      ground(x,(L+R)/2,B+4,w*.75);
      x.beginPath();x.moveTo(lp[0][0],lp[0][1]);lp.forEach(p=>x.lineTo(p[0],p[1]));for(let i=n;i>=0;i--)x.lineTo(rp[i][0],rp[i][1]);x.closePath();
      x.fillStyle=DK?'rgba(206,218,226,.14)':'rgba(255,255,255,.92)';x.fill();
      x.fillStyle=lin(x,L,0,R,0,[0,'rgba(96,110,122,.42)',.09,W(.6),.2,'rgba(150,164,176,.14)',.5,'rgba(150,164,176,0)',.82,'rgba(120,134,146,.14)',1,'rgba(70,84,96,.42)']);x.fill();
      [lp,rp].forEach((p,i)=>{side(p);x.strokeStyle='#56636e';x.lineWidth=4;x.stroke();side(p);x.strokeStyle=i?'#aeb8c1':'#e6ebef';x.lineWidth=1.6;x.stroke()});
      [T,B].forEach(y=>{rr(x,L-2.5,y-2.6,w+5,5.2,2.6);x.fillStyle=lin(x,L,0,R,0,[0,'#6f7c87',.28,'#f2f5f7',.6,'#b4bec7',1,'#56636e']);x.fill();x.strokeStyle='#414d57';x.lineWidth=.8;x.stroke()})})},
    /* a hot plate a,b,w,h: its top on a body with a knob and a lamp; heat from 0 (off, a grey top) to 1 (glowing; the default) */
    hotplate(x,a,b,w,h,heat){
    quiet(x,()=>{const q=heat===undefined?1:Math.max(0,Math.min(1,heat)),th=Math.max(3,h*.3);ground(x,a+w/2,b+h+2,w*.6);
      if(q>0){x.globalAlpha=q;x.fillStyle=rad(x,a+w/2,b,a+w/2,b,w*.55,[0,'rgba(255,120,60,.4)',1,'rgba(255,120,60,0)']);x.fillRect(a,b-h*.9,w,h*.9);x.globalAlpha=1}
      rr(x,a+w*.05,b,w*.9,th+1,2);x.fillStyle=lin(x,0,b,0,b+th,DK?[0,'#aab3b9',.45,'#7d878e',1,'#555e64']:[0,'#f6f8f9',.45,'#cfd6db',1,'#98a2a9']);x.fill();
      if(q>0){x.globalAlpha=q;x.fillStyle=lin(x,0,b,0,b+th,[0,'#ffb07a',.45,'#e8573a',1,'#a02e26']);x.fill();x.globalAlpha=1}
      x.strokeStyle=q>.5?'rgba(110,30,24,.85)':'rgba(70,80,88,.85)';x.lineWidth=.8;x.stroke();
      rr(x,a,b+th,w,h-th,3);x.fillStyle=DK?lin(x,0,b+th,0,b+h,[0,'#5a676f',1,'#353f45']):lin(x,0,b+th,0,b+h,[0,'#f4f6f7',1,'#bcc5cb']);x.fill();x.strokeStyle=DK?'#161c1f':'#5b6870';x.lineWidth=1;x.stroke();
      const ky=b+th+(h-th)/2,kr=Math.max(2,(h-th)*.3);x.beginPath();x.arc(a+w*.82,ky,kr,0,TAU);x.fillStyle=rad(x,a+w*.82-kr*.3,ky-kr*.3,a+w*.82,ky,kr,[0,'#7b8891',1,'#2c353a']);x.fill();
      x.beginPath();x.arc(a+w*.14,ky,Math.max(1.4,kr*.6),0,TAU);x.fillStyle=q>0?'#ff6a3c':(DK?'#2a3237':'#8a949b');x.fill()})},
    /* a glass dish a,b,w,h holding mercury up to lv */
    dish(x,a,b,w,h,lv){quiet(x,()=>{const ry=Math.max(2.2,Math.min(5,w*.045));ground(x,a+w/2,b+h+3,w*.62);
      x.beginPath();x.moveTo(a+1,lv);x.lineTo(a+1,b+h-4);x.quadraticCurveTo(a+1,b+h-1,a+5,b+h-1);x.lineTo(a+w-5,b+h-1);x.quadraticCurveTo(a+w-1,b+h-1,a+w-1,b+h-4);x.lineTo(a+w-1,lv);x.closePath();
      x.fillStyle=lin(x,a,0,a+w,0,[0,'#5f6b77',.3,'#dde2e7',.62,'#a3adb7',1,'#4f5a65']);x.fill();
      x.beginPath();x.ellipse(a+w/2,lv,w/2-1,ry,0,0,TAU);x.fillStyle=lin(x,a,0,a+w,0,[0,'#98a3af',.36,'#f5f7f8',.7,'#c2cad2',1,'#8792a0']);x.fill();x.strokeStyle='rgba(60,72,84,.55)';x.lineWidth=.8;x.stroke();
      x.beginPath();x.moveTo(a,b);x.lineTo(a,b+h-4);x.quadraticCurveTo(a,b+h,a+4,b+h);x.lineTo(a+w-4,b+h);x.quadraticCurveTo(a+w,b+h,a+w,b+h-4);x.lineTo(a+w,b);x.strokeStyle=GL;x.lineWidth=2;x.stroke();
      x.strokeStyle=GL2;x.lineWidth=1;x.beginPath();x.ellipse(a+w/2,b,w/2,ry,0,Math.PI,TAU);x.stroke();x.strokeStyle=GL;x.lineWidth=1.8;x.beginPath();x.ellipse(a+w/2,b,w/2,ry,0,0,Math.PI);x.stroke();
      x.fillStyle=W(.6);x.fillRect(a+3,b+3,1.6,h-9)})},
    /* light on a glass tube standing in the box a,b,w,h */
    sheen(x,a,b,w,h){quiet(x,()=>{x.fillStyle=W(.6);x.fillRect(a+w*.16,b+3,Math.max(1.2,w*.13),h-6);x.fillStyle='rgba(40,70,100,.12)';x.fillRect(a+w*.8,b+3,Math.max(1,w*.1),h-6)})},
    /* light on a glass bulb the model has drawn at fx,fy */
    bulb(x,fx,fy,R){quiet(x,()=>{x.beginPath();x.arc(fx,fy,R-1,0,TAU);x.fillStyle=rad(x,fx-R*.4,fy-R*.45,fx,fy,R*1.05,[0,W(.5),.5,W(.04),1,'rgba(60,90,110,.14)']);x.fill();
      x.strokeStyle=W(.9);x.lineWidth=Math.max(1.6,R*.035);x.beginPath();x.arc(fx,fy,R*.82,Math.PI*.86,Math.PI*1.26);x.stroke();
      x.strokeStyle=W(.45);x.lineWidth=1.2;x.beginPath();x.arc(fx,fy,R*.86,Math.PI*.12,Math.PI*.34);x.stroke()})},
    /* the case and face of a dial gauge of the radius r, on its brass stem; the model draws the scale and the needle on it */
    dial(x,cx,cy,r){quiet(x,()=>{const R=r*1.04,sw=r*.2,br=[0,'#8a6a2a',.35,'#f0d48a',.7,'#c49a44',1,'#7a5a20'];
      x.fillStyle=lin(x,cx-sw/2,0,cx+sw/2,0,br);x.fillRect(cx-sw/2,cy+r*.95,sw,r*.24);x.strokeStyle='rgba(70,50,14,.8)';x.lineWidth=.8;x.strokeRect(cx-sw/2,cy+r*.95,sw,r*.24);
      rr(x,cx-sw*.85,cy+r*1.17,sw*1.7,r*.12,2);x.fillStyle=lin(x,cx-sw*.85,0,cx+sw*.85,0,br);x.fill();x.stroke();
      x.shadowColor='rgba(11,31,26,.3)';x.shadowBlur=10;x.shadowOffsetY=3;x.beginPath();x.arc(cx,cy,R,0,TAU);x.fillStyle=lin(x,cx-R,cy-R,cx+R,cy+R,[0,'#f5f7f8',.3,'#aeb8c0',.55,'#e9edf0',1,'#5f6b74']);x.fill();x.shadowColor='transparent';
      x.strokeStyle='#3c474f';x.lineWidth=1;x.stroke();
      x.beginPath();x.arc(cx,cy,r*.975,0,TAU);x.fillStyle=DK?rad(x,cx-r*.3,cy-r*.35,cx,cy,r*1.05,[0,'#2c3a40',.7,'#223036',1,'#172226']):rad(x,cx-r*.3,cy-r*.35,cx,cy,r*1.05,[0,'#ffffff',.7,'#f7f9f9',1,'#dfe5e8']);x.fill();
      x.strokeStyle='rgba(30,40,48,.75)';x.lineWidth=1;x.stroke();
      x.strokeStyle='rgba(20,30,38,.16)';x.lineWidth=r*.05;x.beginPath();x.arc(cx,cy+r*.02,r*.94,Math.PI*1.05,Math.PI*1.95);x.stroke();
      x.strokeStyle=W(.55);x.lineWidth=r*.035;x.beginPath();x.arc(cx,cy,r*.86,Math.PI*1.12,Math.PI*1.38);x.stroke()})},
    /* a sealed clear pouch of liquid a,b,w,h; gloss() lays the light of its skin over what is inside */
    pouch(x,a,b,w,h){quiet(x,()=>{ground(x,a+w/2,b+h+4,w*.6);rr(x,a,b,w,h,18);x.fillStyle=DK?'rgba(150,196,226,.2)':'rgba(206,230,244,.85)';x.fill();
      x.fillStyle=lin(x,a,b,a+w,b+h,[0,W(.45),.4,W(0),.75,'rgba(60,110,150,.05)',1,'rgba(40,90,130,.2)']);x.fill();x.strokeStyle=GL;x.lineWidth=1.6;x.stroke()})},
    gloss(x,a,b,w,h){quiet(x,()=>{rr(x,a+7,b+7,w-14,h-14,12);x.strokeStyle=GL2;x.lineWidth=1;x.stroke();rr(x,a+3.5,b+3.5,w-7,h-7,15);x.strokeStyle=W(.7);x.lineWidth=1.4;x.stroke();
      x.lineCap='round';x.strokeStyle=W(.75);x.lineWidth=Math.max(2,w*.018);x.beginPath();x.moveTo(a+w*.1,b+h*.3);x.quadraticCurveTo(a+w*.11,b+h*.1,a+w*.34,b+h*.085);x.stroke();
      x.strokeStyle=W(.4);x.lineWidth=Math.max(1.4,w*.012);x.beginPath();x.moveTo(a+w*.14,b+h*.38);x.quadraticCurveTo(a+w*.15,b+h*.17,a+w*.3,b+h*.14);x.stroke();
      x.strokeStyle='rgba(40,90,130,.16)';x.lineWidth=Math.max(2,w*.016);x.beginPath();x.moveTo(a+w*.9,b+h*.62);x.quadraticCurveTo(a+w*.9,b+h*.9,a+w*.66,b+h*.915);x.stroke()})},
    /* the stamped steel disc of a hand warmer */
    clicker(x,cx,cy,r){quiet(x,()=>{x.beginPath();x.arc(cx,cy,r,0,TAU);x.fillStyle=rad(x,cx-r*.35,cy-r*.4,cx,cy,r*1.1,[0,'#ffffff',.3,'#d5dbe0',.7,'#8e99a3',1,'#57616a']);x.fill();x.strokeStyle='rgba(52,62,70,.9)';x.lineWidth=1.1;x.stroke();
      x.strokeStyle='rgba(52,62,70,.45)';x.lineWidth=.9;x.beginPath();x.arc(cx,cy,r*.6,0,TAU);x.stroke();x.strokeStyle=W(.7);x.beginPath();x.arc(cx,cy,r*.66,Math.PI*.9,Math.PI*1.5);x.stroke();
      x.strokeStyle='rgba(40,48,54,.7)';x.lineWidth=1;x.beginPath();x.moveTo(cx-r*.28,cy-r*.12);x.lineTo(cx+r*.28,cy-r*.12);x.moveTo(cx-r*.28,cy+r*.14);x.lineTo(cx+r*.28,cy+r*.14);x.stroke()})},
    /* a plastic well plate a,b,w,h, and one of its wells holding a clear solution */
    tray(x,a,b,w,h){quiet(x,()=>{x.shadowColor='rgba(11,31,26,.28)';x.shadowBlur=10;x.shadowOffsetY=4;rr(x,a,b,w,h,12);x.fillStyle=DK?lin(x,0,b,0,b+h,[0,'#3a4a51',1,'#283439']):lin(x,0,b,0,b+h,[0,'#ffffff',1,'#e2e9ed']);x.fill();x.shadowColor='transparent';
      x.strokeStyle=DK?'#5a6b73':'#8fa0aa';x.lineWidth=1.2;x.stroke();rr(x,a+4,b+4,w-8,h-8,9);x.strokeStyle=DK?'rgba(255,255,255,.12)':'rgba(120,140,152,.4)';x.lineWidth=1;x.stroke();
      x.fillStyle=W(.7);x.fillRect(a+12,b+1.6,w-24,1.2)})},
    well(x,cx,cy,r){quiet(x,()=>{x.beginPath();x.arc(cx,cy,r,0,TAU);x.fillStyle=DK?'#1b262b':'#edf2f5';x.fill();
      x.fillStyle=rad(x,cx+r*.2,cy+r*.24,cx,cy,r,[0,'rgba(0,0,0,0)',.7,'rgba(0,0,0,0)',1,DK?'rgba(0,0,0,.5)':'rgba(30,50,64,.34)']);x.fill();
      x.beginPath();x.arc(cx,cy+r*.05,r*.86,0,TAU);x.fillStyle=rad(x,cx-r*.3,cy-r*.3,cx,cy,r,DK?[0,'rgba(190,220,238,.5)',.6,'rgba(120,170,200,.4)',1,'rgba(80,130,165,.5)']:[0,'rgba(240,249,253,.96)',.6,'rgba(176,212,234,.85)',1,'rgba(128,174,204,.9)']);x.fill();
      x.strokeStyle=W(.8);x.lineWidth=Math.max(1.2,r*.07);x.beginPath();x.arc(cx,cy+r*.05,r*.62,Math.PI*1.08,Math.PI*1.42);x.stroke()})},
    /* a wooden test tube rack from x0 to x1: part 0 is what stands behind the tubes (a base at yBase and two posts up to y),
       part 1 the shelf at y in front of them, with a hole for each tube at xs */
    shelf(x,x0,x1,y,yBase,part,xs,tw){quiet(x,()=>{if(!part){ground(x,(x0+x1)/2,yBase+6,(x1-x0)*.54);wood(x,x0+4,y+3,7,yBase-y,2);wood(x,x1-11,y+3,7,yBase-y,2);wood(x,x0-2,yBase-3,x1-x0+4,7,2.5);return}
      wood(x,x0,y-1,x1-x0,9,2.5);xs.forEach(c=>{x.strokeStyle='rgba(74,46,16,.55)';x.lineWidth=1;x.beginPath();x.ellipse(c,y-.4,tw/2+2.5,2,0,Math.PI,TAU);x.stroke();
        x.strokeStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(c,y+.3,tw/2+2.5,2,0,Math.PI+.3,TAU-.3);x.stroke()})})},
    /* light on a test tube the model has drawn (tw wide around cx, from top to its round bottom at bot), its rim, and the
       surface of its liquid at lv */
    tubeLight(x,cx,tw,top,bot,lv){quiet(x,()=>{const ry=Math.max(1.4,Math.min(3,tw*.11));x.fillStyle=W(.6);x.fillRect(cx-tw*.33,top+5,Math.max(1.4,tw*.1),bot-top-tw*.55);
      x.fillStyle='rgba(40,70,100,.1)';x.fillRect(cx+tw*.27,top+5,Math.max(1.2,tw*.08),bot-top-tw*.55);
      x.beginPath();x.ellipse(cx,lv,tw/2-1,ry,0,0,TAU);x.fillStyle=W(.35);x.fill();x.strokeStyle=W(.85);x.lineWidth=.9;x.beginPath();x.ellipse(cx,lv,tw/2-1,ry,0,.2,Math.PI-.2);x.stroke();
      x.beginPath();x.ellipse(cx,top,tw/2+1.2,ry,0,0,TAU);x.fillStyle=W(.25);x.fill();x.strokeStyle=GL2;x.lineWidth=.9;x.beginPath();x.ellipse(cx,top,tw/2+1.2,ry,0,Math.PI,TAU);x.stroke();
      x.strokeStyle=GL;x.lineWidth=1.5;x.beginPath();x.ellipse(cx,top,tw/2+1.2,ry,0,0,Math.PI);x.stroke()})},
    /* the wall of a foam box, cut through, along the rectangle a,b,w,h */
    foamBox(x,a,b,w,h){quiet(x,()=>{const to=6,ti=2,ring=()=>{x.beginPath();P.rect.call(x,a-to,b-to,w+2*to,h+2*to);P.rect.call(x,a+ti,b+ti,w-2*ti,h-2*ti)};
      ring();x.fillStyle=DK?lin(x,a,0,a+w,0,[0,'#eef2f2',1,'#c6cfcf']):lin(x,a,0,a+w,0,[0,'#ffffff',1,'#e4e9e9']);P.fill.call(x,'evenodd');P.save.call(x);ring();P.clip.call(x,'evenodd');x.fillStyle='rgba(120,136,140,.42)';let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
      const n=Math.round((w+h)*1.1);for(let i=0;i<n;i++){const f=rnd()*2*(w+h),o=ti-rnd()*(to+ti);let px,py;if(f<w){px=a+f;py=b+o}else if(f<w+h){px=a+w-o;py=b+f-w}else if(f<2*w+h){px=a+f-w-h;py=b+h-o}else{px=a+o;py=b+f-2*w-h}
        x.beginPath();x.arc(px,py,.8,0,TAU);x.fill()}P.restore.call(x);
      x.strokeStyle='rgba(96,112,118,.9)';x.lineWidth=.9;rr(x,a-to,b-to,w+2*to,h+2*to,3);x.stroke();P.strokeRect.call(x,a+ti,b+ti,w-2*ti,h-2*ti);x.strokeStyle=W(.8);x.lineWidth=1;x.beginPath();x.moveTo(a-to+2,b-to+1.6);x.lineTo(a+w+to-2,b-to+1.6);x.stroke()})},
    /* a house cut through (walls a,b,w,h, its roof rh high) with a sofa inside; the model tints the room and writes in it */
    house(x,a,b,w,h,rh){quiet(x,()=>{const t=Math.max(4,w*.022),cx=a+w/2,fl=b+h-t;
      /* the sofa, against the left wall */
      const sx=a+t+w*.06,sw2=w*.3,sh2=h*.2,sc2=DK?'rgba(150,170,184,.5)':'rgba(96,116,130,.5)';x.fillStyle=sc2;rr(x,sx,fl-sh2,sw2*.16,sh2,3);x.fill();rr(x,sx+sw2*.84,fl-sh2*.78,sw2*.16,sh2*.78,3);x.fill();
      rr(x,sx+sw2*.1,fl-sh2*1.25,sw2*.8,sh2*.8,4);x.fill();rr(x,sx+sw2*.1,fl-sh2*.55,sw2*.8,sh2*.5,3);x.fillStyle=DK?'rgba(176,194,206,.55)':'rgba(120,140,154,.55)';x.fill();
      /* the roof */
      x.beginPath();x.moveTo(a-10,b+1);x.lineTo(cx,b-rh);x.lineTo(a+w+10,b+1);x.closePath();x.fillStyle=lin(x,0,b-rh,0,b,[0,'#9a6a52',1,'#6f4534']);x.fill();
      P.save.call(x);x.clip();x.strokeStyle='rgba(50,28,18,.3)';x.lineWidth=1;x.beginPath();for(let y=b-rh+rh*.2;y<b;y+=rh*.2){x.moveTo(a-10,y);x.lineTo(a+w+10,y)}x.stroke();P.restore.call(x);
      x.beginPath();x.moveTo(a-10,b+1);x.lineTo(cx,b-rh);x.lineTo(a+w+10,b+1);x.closePath();x.strokeStyle='rgba(58,32,20,.9)';x.lineWidth=1.4;x.stroke();
      x.strokeStyle=W(.35);x.lineWidth=1.4;x.beginPath();x.moveTo(a-6,b-1.5);x.lineTo(cx,b-rh+3);x.stroke();
      /* the walls, the ceiling and the floor, cut through */
      x.beginPath();P.rect.call(x,a,b,w,h);P.rect.call(x,a+t,b+t,w-2*t,h-2*t);x.fillStyle=DK?'#cfc7b6':'#efe9dc';P.fill.call(x,'evenodd');
      x.strokeStyle='rgba(84,72,54,.9)';x.lineWidth=1;P.strokeRect.call(x,a,b,w,h);P.strokeRect.call(x,a+t,b+t,w-2*t,h-2*t);
      x.fillStyle=DK?'#8a9196':'#a3a9ad';x.fillRect(a-5,b+h,w+10,4);x.strokeStyle='rgba(60,66,70,.8)';x.lineWidth=.8;P.strokeRect.call(x,a-5,b+h,w+10,4)})},
    /* the outdoor unit of an air conditioner: a cabinet with louvers and a fan behind its guard */
    condenser(x,a,b,w,h){quiet(x,()=>{const cx=a+w/2,cy=b+h/2,r=Math.min(w,h)*.36;ground(x,cx,b+h+2,w*.62);
      rr(x,a,b,w,h,4);x.fillStyle=DK?lin(x,a,0,a+w,0,[0,'#8b979e',.4,'#b4bec4',1,'#6d7980']):lin(x,a,0,a+w,0,[0,'#d2d9dd',.4,'#f6f8f9',1,'#b3bdc3']);x.fill();x.strokeStyle='#4d5960';x.lineWidth=1.2;x.stroke();
      P.save.call(x);rr(x,a+2,b+2,w-4,h-4,3);x.clip();x.strokeStyle='rgba(60,72,80,.38)';x.lineWidth=1;x.beginPath();for(let y=b+5;y<b+h-2;y+=4.5){x.moveTo(a+3,y);x.lineTo(a+w-3,y)}x.stroke();P.restore.call(x);
      x.beginPath();x.arc(cx,cy,r,0,TAU);x.fillStyle=rad(x,cx,cy,cx,cy,r,[0,'#59666e',.75,'#2c363c',1,'#1d2529']);x.fill();x.strokeStyle='#161c20';x.lineWidth=1.2;x.stroke();
      x.fillStyle='rgba(176,190,198,.75)';for(let i=0;i<4;i++){const q=i*Math.PI/2+.5;x.beginPath();x.moveTo(cx,cy);x.quadraticCurveTo(cx+Math.cos(q-.5)*r*.7,cy+Math.sin(q-.5)*r*.7,cx+Math.cos(q)*r*.84,cy+Math.sin(q)*r*.84);
        x.quadraticCurveTo(cx+Math.cos(q+.5)*r*.55,cy+Math.sin(q+.5)*r*.55,cx,cy);x.fill()}
      x.strokeStyle='rgba(226,234,238,.6)';x.lineWidth=.8;[.33,.62,.9].forEach(f=>{x.beginPath();x.arc(cx,cy,r*f,0,TAU);x.stroke()});x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx+r,cy);x.moveTo(cx,cy-r);x.lineTo(cx,cy+r);x.stroke();
      x.beginPath();x.arc(cx,cy,r*.16,0,TAU);x.fillStyle='#c8d1d6';x.fill();x.strokeStyle='#39444b';x.stroke()})},
    /* a lead block a,b,w,h, cut through, with a channel bored from the source at sx,y0 to its right face: sl high at the
       source and fl high at the face */
    leadBlock(x,a,b,w,h,y0,sl,sx,fl){quiet(x,()=>{const d=Math.min(w*.3,11),f2=(fl||sl)/2;ground(x,a+w/2,b+h+2,w);
      x.beginPath();x.moveTo(a,b);x.lineTo(a-d,b-d*.6);x.lineTo(a+w-d,b-d*.6);x.lineTo(a+w,b);x.closePath();x.fillStyle='#b4bbc1';x.fill();
      x.beginPath();x.moveTo(a,b);x.lineTo(a-d,b-d*.6);x.lineTo(a-d,b+h-d*.6);x.lineTo(a,b+h);x.closePath();x.fillStyle='#525a61';x.fill();
      x.fillStyle=lin(x,a,b,a+w,b+h,[0,'#a2aab0',.45,'#7f888f',1,'#5d656c']);x.fillRect(a,b,w,h);
      x.strokeStyle='rgba(30,36,40,.85)';x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(a-d,b-d*.6);x.lineTo(a+w-d,b-d*.6);x.lineTo(a+w,b);x.moveTo(a-d,b-d*.6);x.lineTo(a-d,b+h-d*.6);x.lineTo(a,b+h);x.stroke();P.strokeRect.call(x,a,b,w,h);
      x.beginPath();x.moveTo(sx,y0-sl/2);x.lineTo(a+w+.5,y0-f2);x.lineTo(a+w+.5,y0+f2);x.lineTo(sx,y0+sl/2);x.arc(sx,y0,sl/2+2.5,Math.PI*.42,Math.PI*1.58);x.closePath();x.fillStyle='#161b1e';x.fill();
      x.beginPath();x.arc(sx,y0,sl*2.2,0,TAU);x.fillStyle=rad(x,sx,y0,sx,y0,sl*2.2,[0,'rgba(255,170,80,.55)',1,'rgba(255,170,80,0)']);x.fill();
      x.beginPath();x.arc(sx,y0,sl*.62,0,TAU);x.fillStyle=rad(x,sx-sl*.2,y0-sl*.2,sx,y0,sl*.7,[0,'#fff1c9',.5,'#f08a3c',1,'#a8431c']);x.fill()})},
    /* a charged metal plate a,b,w,h with its lead running off the canvas (dir -1 up, 1 down); col is its charge's color,
       or none when it is not charged */
    eplate(x,a,b,w,h,col,dir,edge){quiet(x,()=>{const c=col||(DK?'#7d8b94':'#9aa6ae'),d=5,my=b+h/2;
      x.strokeStyle=DK?'#8996a0':'#5d6a73';x.lineWidth=1.8;x.beginPath();x.moveTo(a,my);x.lineTo(a-14,my);x.quadraticCurveTo(a-20,my,a-20,my+dir*6);x.lineTo(a-20,edge);x.stroke();
      x.beginPath();x.arc(a-1,my,2.6,0,TAU);x.fillStyle='#c9a24a';x.fill();
      x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w,b);x.closePath();x.fillStyle=c;x.fill();x.fillStyle='rgba(255,255,255,.45)';x.fill();
      x.fillStyle=c;x.fillRect(a,b,w,h);x.fillStyle=lin(x,0,b,0,b+h,[0,'rgba(255,255,255,.38)',.5,'rgba(255,255,255,0)',1,'rgba(0,0,0,.25)']);x.fillRect(a,b,w,h);
      x.strokeStyle='rgba(20,28,34,.7)';x.lineWidth=.8;P.strokeRect.call(x,a,b,w,h);x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w,b);x.stroke()})},
    /* a fluorescent screen seen from its edge: a plate t thick in a holder, its coated face toward the beam */
    screen(x,sx,y,hgt,t){quiet(x,()=>{const pw=Math.max(4,t*1.5);x.fillStyle=DK?lin(x,sx-pw/2,0,sx+pw/2,0,[0,'#c5d0d6',1,'#8e9aa2']):lin(x,sx-pw/2,0,sx+pw/2,0,[0,'#5a676f',1,'#2c353a']);x.fillRect(sx-pw/2,y,pw,hgt);
      x.fillStyle='#b9f2c4';x.fillRect(sx-pw/2-1.4,y+3,1.8,hgt-6);
      [y-2,y+hgt-4].forEach(q=>{rr(x,sx-pw/2-3.5,q,pw+7,6,2);x.fillStyle=DK?'#aab5bc':'#3a454c';x.fill();x.strokeStyle=DK?'#5d6a73':'#161c20';x.lineWidth=.8;x.stroke()})})},
    /* a shield across a beam at cx, from b down h: 1 a sheet of paper and 2 a sheet of aluminum, each seen a little from
       the side, 3 a thick lead block tw wide */
    shield(x,cx,b,tw,h,kind){quiet(x,()=>{if(kind===3){const a=cx-tw/2,d=Math.min(tw*.3,11);ground(x,cx,b+h+2,tw);
        x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+tw+d,b-d*.6);x.lineTo(a+tw,b);x.closePath();x.fillStyle='#b4bbc1';x.fill();
        x.beginPath();x.moveTo(a+tw,b);x.lineTo(a+tw+d,b-d*.6);x.lineTo(a+tw+d,b+h-d*.6);x.lineTo(a+tw,b+h);x.closePath();x.fillStyle='#525a61';x.fill();
        x.fillStyle=lin(x,a,b,a+tw,b+h,[0,'#a2aab0',.45,'#7f888f',1,'#5d656c']);x.fillRect(a,b,tw,h);x.strokeStyle='rgba(30,36,40,.85)';x.lineWidth=1;P.strokeRect.call(x,a,b,tw,h);
        x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+tw+d,b-d*.6);x.lineTo(a+tw+d,b+h-d*.6);x.lineTo(a+tw,b+h);x.stroke();return}
      const D=Math.max(12,h*.09),k=D*.55,face=()=>{x.beginPath();x.moveTo(cx-D/2,b+k);x.lineTo(cx+D/2,b);x.lineTo(cx+D/2,b+h-k);x.lineTo(cx-D/2,b+h);x.closePath()};ground(x,cx,b+h+1,D*1.6);
      face();x.fillStyle=kind===1?lin(x,cx-D/2,0,cx+D/2,0,[0,'#ffffff',1,'#e9ecec']):lin(x,cx-D/2,b,cx+D/2,b+h,[0,'#f4f6f8',.3,'#aab4bc',.55,'#e6eaed',1,'#7d8891']);x.fill();
      if(kind===1){P.save.call(x);face();x.clip();x.strokeStyle='rgba(90,130,170,.3)';x.lineWidth=.7;x.beginPath();for(let y=b+k+10;y<b+h;y+=9){x.moveTo(cx-D/2,y);x.lineTo(cx+D/2,y-k)}x.stroke();P.restore.call(x)}
      face();x.strokeStyle=kind===1?'rgba(110,122,128,.9)':'rgba(52,62,70,.9)';x.lineWidth=kind===1?.9:1.2;x.stroke();
      if(kind===2){x.strokeStyle='#5d6a73';x.lineWidth=2;x.beginPath();x.moveTo(cx-D/2,b+k);x.lineTo(cx-D/2,b+h);x.stroke()}})},
    /* a radiation counter a,b,w,h: a case with a window toward the beam and a slot for the bar the model draws */
    counter(x,a,b,w,h){quiet(x,()=>{ground(x,a+w/2,b+h+2,w*.8);x.shadowColor='rgba(11,31,26,.3)';x.shadowBlur=8;x.shadowOffsetY=3;rr(x,a,b,w,h,6);
      x.fillStyle=DK?lin(x,a,0,a+w,0,[0,'#55636b',1,'#2f393e']):lin(x,a,0,a+w,0,[0,'#fbfcfc',.5,'#e6ebee',1,'#c3ccd2']);x.fill();x.shadowColor='transparent';x.strokeStyle=DK?'#141a1d':'#5b6870';x.lineWidth=1.2;x.stroke();
      rr(x,a-11,b+h*.36,12,h*.28,2.5);x.fillStyle=lin(x,0,b+h*.36,0,b+h*.64,[0,'#8b979e',.3,'#e6ebee',1,'#59666e']);x.fill();x.strokeStyle='#2c353a';x.lineWidth=.9;x.stroke();x.fillStyle='#1f262a';x.fillRect(a-11.5,b+h*.39,2.4,h*.22);
      rr(x,a+w*.25-2.5,b+h*.05-2.5,w*.5+5,h*.9+5,3);x.fillStyle=lin(x,0,b,0,b+h,[0,'#141b1e',1,'#263035']);x.fill();x.strokeStyle='#0c1012';x.lineWidth=.8;x.stroke();
      x.strokeStyle=DK?'rgba(255,255,255,.4)':'rgba(60,72,80,.6)';x.lineWidth=.8;x.beginPath();for(let i=0;i<=4;i++){const y=b+h*.95-i*h*.9/4;x.moveTo(a+w*.82,y);x.lineTo(a+w*.93,y)}x.stroke()})},
    /* a patient lying on their back, seen from the side: the head at bx,cy and the trunk from there bl long and bh high, in
       a gown, the legs running on under a sheet to the edge W */
    patient(x,bx,cy,bl,bh,W2){quiet(x,()=>{const r=bh*.42,tx=bx+bh*.5,sk=[0,'#f0cdb0',1,'#d3a07e'],sko='rgba(124,84,58,.85)';
      rr(x,bx-r*1.45,cy+r*.5,r*2.7,r*.62,r*.28);x.fillStyle=DK?'#dfe6ea':'#ffffff';x.fill();x.strokeStyle='rgba(120,134,142,.8)';x.lineWidth=1;x.stroke();
      /* the legs under a sheet, then the neck, the trunk and the arm */
      const lx=tx+bl-bh*.3;x.beginPath();x.moveTo(lx,cy-bh*.34);x.quadraticCurveTo(lx+(W2-lx)*.4,cy-bh*.42,W2+4,cy-bh*.2);x.lineTo(W2+4,cy+bh*.46);x.lineTo(lx,cy+bh*.46);x.closePath();
      x.fillStyle=DK?lin(x,0,cy-bh*.4,0,cy+bh*.46,[0,'#7fa3b8',1,'#557488']):lin(x,0,cy-bh*.4,0,cy+bh*.46,[0,'#c4dbe7',1,'#93b4c6']);x.fill();x.strokeStyle='rgba(60,96,116,.8)';x.lineWidth=1;x.stroke();
      x.fillStyle=lin(x,0,cy-bh*.2,0,cy+bh*.25,sk);x.fillRect(bx+r*.7,cy-bh*.15,tx-bx-r*.7+6,bh*.36);
      rr(x,tx,cy-bh/2,bl,bh,bh*.35);x.fillStyle=DK?lin(x,0,cy-bh/2,0,cy+bh/2,[0,'#cfe0e6',1,'#9db7c2']):lin(x,0,cy-bh/2,0,cy+bh/2,[0,'#f4fafc',1,'#cfe2ea']);x.fill();x.strokeStyle='rgba(84,116,132,.85)';x.lineWidth=1.2;x.stroke();
      rr(x,tx+bl*.1,cy+bh*.1,bl*.5,bh*.24,bh*.12);x.fillStyle=lin(x,0,cy+bh*.1,0,cy+bh*.34,sk);x.fill();x.strokeStyle=sko;x.lineWidth=.9;x.stroke();
      rr(x,tx+bl*.06,cy+bh*.04,bl*.16,bh*.34,bh*.1);x.fillStyle=DK?'#b9ced7':'#e3eff4';x.fill();x.strokeStyle='rgba(84,116,132,.7)';x.stroke();
      /* the head: face up, hair at the crown */
      x.beginPath();x.arc(bx,cy,r,0,TAU);x.fillStyle=rad(x,bx-r*.2,cy-r*.4,bx,cy,r*1.1,[0,'#f6d8c0',1,'#d3a07e']);x.fill();x.strokeStyle=sko;x.lineWidth=1.1;x.stroke();
      x.beginPath();x.moveTo(bx+r*.14,cy-r*.97);x.lineTo(bx+r*.34,cy-r*1.2);x.lineTo(bx+r*.5,cy-r*.86);x.closePath();x.fillStyle='#e2b594';x.fill();x.stroke();
      x.beginPath();x.arc(bx,cy,r,Math.PI*.62,Math.PI*1.42);x.quadraticCurveTo(bx-r*.5,cy-r*.3,bx-r*.42,cy+r*.5);x.closePath();x.fillStyle='#5b4636';x.fill();
      x.strokeStyle='rgba(84,56,40,.8)';x.lineWidth=1;x.beginPath();x.moveTo(bx+r*.18,cy-r*.5);x.lineTo(bx+r*.4,cy-r*.42);x.stroke()})},
    /* the detector head of a camera a,b,w,h: its face (dir 1 down, -1 up) toward the patient */
    camera(x,a,b,w,h,dir){quiet(x,()=>{rr(x,a,b,w,h,2.5);x.fillStyle=DK?lin(x,0,b,0,b+h,[0,'#c5d0d6',1,'#8e9aa2']):lin(x,0,b,0,b+h,[0,'#5a676f',1,'#2c353a']);x.fill();x.strokeStyle=DK?'#5d6a73':'#161c20';x.lineWidth=1;x.stroke();
      const fy=dir>0?b+h-2.2:b+.6;x.fillStyle=DK?'#3a454c':'#aeb9bf';x.fillRect(a+3,fy,w-6,1.6);x.strokeStyle=DK?'rgba(20,28,34,.6)':'rgba(255,255,255,.35)';x.lineWidth=.7;x.beginPath();for(let u=a+7;u<a+w-4;u+=5){x.moveTo(u,fy);x.lineTo(u,fy+1.6)}x.stroke()})},
    /* the shielded head of a treatment machine a,b,w,h, its opening at the middle of its lower edge */
    beamHead(x,a,b,w,h){quiet(x,()=>{const cx=a+w/2;x.beginPath();x.moveTo(a,b+3);x.quadraticCurveTo(a,b,a+3,b);x.lineTo(a+w-3,b);x.quadraticCurveTo(a+w,b,a+w,b+3);x.lineTo(a+w,b+h*.62);x.lineTo(cx+w*.16,b+h);x.lineTo(cx-w*.16,b+h);x.lineTo(a,b+h*.62);x.closePath();
      x.fillStyle=lin(x,a,0,a+w,0,[0,'#8f989f',.35,'#c9d0d5',1,'#5d656c']);x.fill();x.strokeStyle='rgba(30,36,40,.85)';x.lineWidth=1.1;x.stroke();
      x.fillStyle='#1b2125';x.fillRect(cx-w*.07,b+h*.55,w*.14,h*.45);x.beginPath();x.arc(cx,b+h*.5,w*.1,0,TAU);x.fillStyle=rad(x,cx,b+h*.5,cx,b+h*.5,w*.1,[0,'#ffd9a0',.6,'#f08a3c',1,'#8a3a18']);x.fill();
      x.fillStyle=W(.4);x.fillRect(a+3,b+2,w-6,1.4)})},
    /* ----- 7.4 bath, 7.4 tire, 8.5 soap scum (fourth pass) ----- */
    /* a car wheel seen side on, R to the tread: tire, alloy rim with five spokes, lug nuts and the valve; frost: ice on the tread */
    wheel(x,cx,cy,R,frost){quiet(x,()=>{ground(x,cx,cy+R+2,R*.9);
      x.beginPath();x.arc(cx,cy,R,0,TAU);x.fillStyle=rad(x,cx-R*.35,cy-R*.45,cx,cy,R,[0,'#50575d',.55,'#2b2f33',1,'#131517']);x.fill();x.strokeStyle=DK?'rgba(190,205,212,.6)':'#0b0c0d';x.lineWidth=1.2;x.stroke();
      x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=Math.max(1,R*.024);for(let i=0;i<60;i++){const t=i/60*TAU;x.beginPath();x.moveTo(cx+Math.cos(t)*R*.925,cy+Math.sin(t)*R*.925);x.lineTo(cx+Math.cos(t+.035)*R*.995,cy+Math.sin(t+.035)*R*.995);x.stroke()}
      x.strokeStyle='rgba(255,255,255,.11)';x.lineWidth=1;[.915,.8,.69].forEach(k=>{x.beginPath();x.arc(cx,cy,R*k,0,TAU);x.stroke()});
      x.lineCap='round';x.strokeStyle='rgba(255,255,255,.17)';x.lineWidth=R*.05;x.beginPath();x.arc(cx,cy,R*.855,Math.PI*1.1,Math.PI*1.42);x.stroke();
      x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=R*.03;x.beginPath();x.arc(cx,cy,R*.75,Math.PI*.15,Math.PI*.4);x.stroke();x.lineCap='butt';
      const r=R*.64,met=(k)=>lin(x,cx-r*k,cy-r*k,cx+r*k,cy+r*k,[0,'#fbfcfd',.5,'#b3bcc3',1,'#69727a']);
      x.beginPath();x.arc(cx,cy,r,0,TAU);x.fillStyle=met(1);x.fill();x.strokeStyle='#32393e';x.lineWidth=1;x.stroke();
      x.beginPath();x.arc(cx,cy,r*.89,0,TAU);x.fillStyle='#1a1e21';x.fill();
      x.beginPath();x.arc(cx,cy,r*.62,0,TAU);x.fillStyle=rad(x,cx,cy,cx,cy,r*.62,[0,'#99a2a8',.72,'#737c82',.74,'#565e63',1,'#454c51']);x.fill();
      for(let i=0;i<5;i++){const t=-Math.PI/2+i*TAU/5,c=Math.cos(t),s=Math.sin(t),px=-s,py=c,a0=r*.115,a1=r*.21;
        x.beginPath();x.moveTo(cx+px*a1,cy+py*a1);x.lineTo(cx+c*r*.9+px*a0,cy+s*r*.9+py*a0);x.lineTo(cx+c*r*.9-px*a0,cy+s*r*.9-py*a0);x.lineTo(cx-px*a1,cy-py*a1);x.closePath();
        x.fillStyle=lin(x,cx+c*r*.5+px*a1,cy+s*r*.5+py*a1,cx+c*r*.5-px*a1,cy+s*r*.5-py*a1,[0,'#fdfdfe',.45,'#c9d0d6',1,'#7b848b']);x.fill();x.strokeStyle='rgba(44,52,58,.75)';x.lineWidth=.8;x.stroke()}
      x.beginPath();x.arc(cx,cy,r*.945,0,TAU);x.strokeStyle=met(1);x.lineWidth=r*.1;x.stroke();x.beginPath();x.arc(cx,cy,r*.895,0,TAU);x.strokeStyle='rgba(44,52,58,.6)';x.lineWidth=.8;x.stroke();
      x.beginPath();x.arc(cx,cy,r*.3,0,TAU);x.fillStyle=met(.3);x.fill();x.strokeStyle='rgba(44,52,58,.75)';x.lineWidth=.8;x.stroke();
      for(let i=0;i<5;i++){const t=-Math.PI/2+TAU/10+i*TAU/5;x.beginPath();x.arc(cx+Math.cos(t)*r*.2,cy+Math.sin(t)*r*.2,Math.max(1.3,r*.04),0,TAU);x.fillStyle='#3e454a';x.fill()}
      x.beginPath();x.arc(cx,cy,r*.11,0,TAU);x.fillStyle=rad(x,cx-r*.04,cy-r*.04,cx,cy,r*.11,[0,'#ffffff',1,'#737d85']);x.fill();
      const vt=2.25,vc=Math.cos(vt),vs=Math.sin(vt);x.lineCap='round';x.strokeStyle='#0d0e0f';x.lineWidth=Math.max(2,R*.035);x.beginPath();x.moveTo(cx+vc*r*.98,cy+vs*r*.98);x.lineTo(cx+vc*r*.8,cy+vs*r*.8);x.stroke();
      x.strokeStyle='#b99a4a';x.lineWidth=Math.max(1.6,R*.028);x.beginPath();x.moveTo(cx+vc*r*.83,cy+vs*r*.83);x.lineTo(cx+vc*r*.78,cy+vs*r*.78);x.stroke();x.lineCap='butt';
      if(frost){let s=5;const rnd=()=>(s=(s*9301+49297)%233280)/233280;x.lineCap='round';
        x.strokeStyle='rgba(236,246,255,.8)';x.lineWidth=R*.06;x.beginPath();x.arc(cx,cy,R*.965,Math.PI*1.06,Math.PI*1.94);x.stroke();
        x.strokeStyle='rgba(236,246,255,.16)';x.lineWidth=R*.2;x.beginPath();x.arc(cx,cy,R*.8,Math.PI*1.1,Math.PI*1.9);x.stroke();x.lineCap='butt';
        for(let i=0;i<70;i++){const t=Math.PI+rnd()*Math.PI,k=.68+rnd()*.3;x.fillStyle='rgba(255,255,255,'+(.35+rnd()*.5).toFixed(2)+')';x.beginPath();x.arc(cx+Math.cos(t)*R*k,cy+Math.sin(t)*R*k,.6+rnd()*1.3,0,TAU);x.fill()}}})},
    /* the dashboard's low tire pressure lamp around cx,cy, r tall: the tire's cross-section with its tread and an exclamation mark */
    tpms(x,cx,cy,r,lit){quiet(x,()=>{const a=cx-r*1.75,b=cy-r*1.3,w=r*3.5,h=r*2.34,k=r*.8;x.save();rr(x,a,b,w,h,r*.32);x.fillStyle=lin(x,0,b,0,b+h,[0,'#2b3034',1,'#101214']);x.fill();x.strokeStyle=DK?'rgba(190,205,212,.45)':'#050607';x.lineWidth=1;x.stroke();x.clip();
      if(lit){x.fillStyle=rad(x,cx,cy,cx,cy,r*1.7,[0,'rgba(255,176,32,.4)',1,'rgba(255,176,32,0)']);x.fillRect(a,b,w,h)}
      x.fillStyle='rgba(255,255,255,.07)';x.fillRect(a,b,w,h*.42);x.restore();
      const c=lit?'#ffb020':'#49505a';x.strokeStyle=c;x.fillStyle=c;x.lineCap='round';x.lineJoin='round';x.lineWidth=Math.max(1.6,r*.13);
      x.beginPath();x.moveTo(cx-k*.5,cy-k*.95);x.bezierCurveTo(cx-k*1.2,cy-k*.5,cx-k*1.15,cy+k*.4,cx-k*.72,cy+k*.6);x.lineTo(cx+k*.72,cy+k*.6);x.bezierCurveTo(cx+k*1.15,cy+k*.4,cx+k*1.2,cy-k*.5,cx+k*.5,cy-k*.95);x.stroke();
      for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(cx+i*k*.3,cy+k*.6);x.lineTo(cx+i*k*.3,cy+k*.86);x.stroke()}
      x.lineWidth=Math.max(2,r*.17);x.beginPath();x.moveTo(cx,cy-k*.55);x.lineTo(cx,cy+k*.04);x.stroke();x.beginPath();x.arc(cx,cy+k*.33,Math.max(1.3,r*.1),0,TAU);x.fill()})},
    /* open water a,b,w,h seen from the side, its surface at b; hard: the greyer tint of hard water */
    water(x,a,b,w,h,hard){quiet(x,()=>{const g=DK?(hard?['rgba(120,150,165,.32)','rgba(58,82,94,.5)']:['rgba(86,148,200,.34)','rgba(36,80,126,.52)']):(hard?['rgba(200,216,223,.6)','rgba(134,160,173,.52)']:['rgba(182,218,242,.62)','rgba(104,162,214,.5)']);
      x.fillStyle=lin(x,0,b,0,b+h,[0,g[0],1,g[1]]);x.fillRect(a,b,w,h);const d=Math.min(30,h*.16);x.fillStyle=lin(x,0,b,0,b+d,[0,W(.5),1,W(0)]);x.fillRect(a,b,w,d);
      for(let i=0;i<3;i++){x.fillStyle=lin(x,a,0,a+w,0,[0,W(0),.25+.2*i,W(.08),.8,W(.03),1,W(0)]);x.fillRect(a,b+h*(.32+.2*i),w,h*.045)}
      x.fillStyle=DK?'rgba(204,228,240,.6)':'rgba(52,104,146,.6)';x.fillRect(a,b-.7,w,1.4);x.fillStyle=W(.85);x.fillRect(a,b+.9,w,1.5)})},
    /* soap scum: a soft, lumpy curd rx by ry around cx,cy; al from 0 to 1 as it gathers. What the model draws in it stays in view */
    scum(x,cx,cy,rx,ry,al){quiet(x,()=>{let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280,lumps=[];x.globalAlpha=Math.max(0,Math.min(1,al));
      for(let i=0;i<24;i++){const t=i/24*TAU,k=.7+rnd()*.16;lumps.push([cx+Math.cos(t)*rx*k,cy+Math.sin(t)*ry*k,Math.min(rx,ry)*(.24+rnd()*.18)])}
      const body=(dy)=>{x.beginPath();x.ellipse(cx,cy+dy,rx*.9,ry*.9,0,0,TAU);lumps.forEach(l=>{x.moveTo(l[0]+l[2],l[1]+dy);x.arc(l[0],l[1]+dy,l[2],0,TAU)})};
      body(ry*.14);x.fillStyle=DK?'rgba(0,0,0,.25)':'rgba(40,62,74,.17)';x.fill();
      body(0);x.fillStyle=DK?'rgba(206,200,180,.42)':'rgba(243,239,226,.82)';x.fill();
      x.save();body(0);x.clip();x.fillStyle=rad(x,cx-rx*.3,cy-ry*.6,cx,cy,Math.max(rx,ry)*1.15,[0,W(.65),.5,W(.08),1,DK?'rgba(0,0,0,.2)':'rgba(120,108,76,.26)']);x.fillRect(cx-rx*1.4,cy-ry*1.5,rx*2.8,ry*3);
      for(let i=0;i<80;i++){const t=rnd()*TAU,k=Math.sqrt(rnd())*.95;x.fillStyle=i%3?W(.5):'rgba(146,134,100,.24)';x.beginPath();x.arc(cx+Math.cos(t)*rx*k,cy+Math.sin(t)*ry*k,.7+rnd()*1.9,0,TAU);x.fill()}
      x.restore()})},
    /* a block of metal a,b,w,h in the color col (the model's color for its temperature); dk: how deep it is drawn */
    block(x,a,b,w,h,col,dk){quiet(x,()=>{const d=Math.min(w,h)*(dk||.22);x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w+d,b+h-d*.6);x.lineTo(a+w,b+h);x.lineTo(a,b+h);x.closePath();x.fillStyle=col;x.fill();
      x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(a+w,b);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w+d,b+h-d*.6);x.lineTo(a+w,b+h);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w,b);x.closePath();x.fill();
      x.fillStyle=lin(x,a,b,a+w,b+h,[0,'rgba(255,255,255,.34)',.3,'rgba(255,255,255,.04)',.5,'rgba(255,255,255,.2)',.62,'rgba(255,255,255,0)',1,'rgba(0,0,0,.22)']);x.fillRect(a,b,w,h);
      x.strokeStyle='rgba(30,26,24,.8)';x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*.6);x.lineTo(a+w+d,b-d*.6);x.lineTo(a+w+d,b+h-d*.6);x.lineTo(a+w,b+h);x.lineTo(a,b+h);x.closePath();x.moveTo(a,b);x.lineTo(a+w,b);x.lineTo(a+w,b+h);x.moveTo(a+w,b);x.lineTo(a+w+d,b-d*.6);x.stroke()})}};
  const fit0=U2.fit;
  U2.fit=function(c){const o=fit0(c);try{if(!c.closest('.v3')&&!window.U2NOFIN){tokens();const S=o.x._fin||dress(o.x,c);S.w=o.w;S.h=o.h;S.n=0;S.lq=null;S.off=0}}catch(e){}return o};
  U2.fit._fin=1;
})();
