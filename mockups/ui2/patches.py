"""Declared changes to a unit's own model code. A lesson page carries its models' code word for word, and the audit
checks that. Where the picture a model draws is refined, the change is written here as one exact piece of the code and
what takes its place; convert.py makes the replacement when it writes the page and audit.py makes the same one before it
compares, so the page still has to equal the unit's code, with only these pieces different. A piece must be in a file at
most once, and in at least one file of its unit: if the unit's code changes so that it is gone, the build stops.

Nothing here touches what a model computes, shows as numbers or accepts as an answer: only how its drawing looks. Two
kinds of piece: the shading of a model's own renderer (Unit 4), and a scene's plain lines and boxes handed to the scene
library (U2.sc in finish2d.js: glassware, liquids, instruments), which draws them from the model's own sizes and values."""

PATCHES = {
    # Unit 1's GHS pictograms (lesson 1.1's chart and sample data sheet): the nine symbols are drawn again, each inside the
    # white field of its diamond with room to the red border, and the diamond has square corners, as on a real label. The
    # names, the order and the function that writes a pictogram are the unit's.
    '1': [
        ('pictograms: the nine symbols',
         'const SYM={\n  flame:`<path d="${FLAME}"/><rect x="31" y="70" width="38" height="4"/>`,\n  oxidizer:`<path d="M50 20c2 6 9 9 9 17 0 3-1 5-2 6 0-4-2-6-4-8 0 4-2 6-4 7-1-3-2-5-4-6 0 4-4 6-4 9 0 2 1 3 2 4-5-1-8-5-8-9 0-8 8-11 10-17 1 2 3 4 4 5 1-3 1-5 1-8z"/><circle cx="50" cy="57" r="11" style="fill:none;stroke:#000;stroke-width:5"/><rect x="31" y="72" width="38" height="4"/>`,\n  exclam:\'<rect x="45" y="24" width="10" height="34" rx="3"/><circle cx="50" cy="69" r="6"/>\',\n  skull:\'<ellipse cx="50" cy="40" rx="15" ry="14"/><rect x="42" y="49" width="16" height="9" rx="2"/><circle cx="44" cy="40" r="4" style="fill:#fff"/><circle cx="56" cy="40" r="4" style="fill:#fff"/><path d="M28 62 L72 78 M72 62 L28 78" style="stroke:#000;stroke-width:6;stroke-linecap:round"/>\',\n  health:\'<circle cx="50" cy="26" r="6"/><path d="M38 76 L40 46 Q50 38 60 46 L62 76 Z"/><path d="M50 50 l3 7 7 0 -6 4 2 7 -6-4 -6 4 2-7 -6-4 7 0z" style="fill:#fff"/>\',\n  gas:\'<rect x="28" y="44" width="44" height="20" rx="10" transform="rotate(-20 50 54)"/><rect x="66" y="34" width="8" height="8" transform="rotate(-20 70 38)"/>\',\n  bomb:\'<circle cx="46" cy="58" r="13"/><path d="M54 46 L62 36" style="stroke:#000;stroke-width:4"/><path d="M64 22 l3 8 8-3 -5 7 7 4 -8 1 1 8 -5-6 -6 5 1-8 -8-2 7-3z"/>\',\n  corrosion:\'<path d="M30 30 h14 v10 h-14z M56 30 h14 v10 h-14z"/><path d="M37 42 q-3 6 0 9 q3-3 0-9z M63 42 q-3 6 0 9 q3-3 0-9z"/><path d="M26 62 h22 l-3 6 h-19z"/><path d="M54 60 h20 v8 h-20z"/><path d="M58 60 l3-3 3 3 3-3 3 3" style="fill:none;stroke:#fff;stroke-width:2"/>\',\n  env:\'<path d="M30 70 L30 40 M30 48 L22 40 M30 52 L38 44" style="stroke:#000;stroke-width:4;fill:none"/><path d="M48 66 q12-9 24 0 q-12 9-24 0z"/><path d="M72 66 l7-5 v10z"/><rect x="20" y="72" width="60" height="3"/>\'};',
         'const SYM={\n  flame:\'<g transform="translate(50 46) scale(0.96) translate(-50 -46)"><path d="M51 20C52.5 29 63 34 64.5 46C65.6 55 60 62.5 50 62.5C40 62.5 34.5 56.5 34.5 48.5C34.5 42 38 38 40.5 33.5C41 37.5 42.5 40 45.5 41.5C44.5 34 46.5 26 51 20Z"/><path d="M50.5 62.5C45.6 62.5 42.6 59.6 42.6 55.4C42.6 51 46.2 48.6 47.6 43.6C48.6 47.6 51.2 49 53.2 51.4C54.4 49.6 54.6 48.2 54.4 46.2C57.4 49.4 58.4 52.6 58.4 55.4C58.4 59.6 55.4 62.5 50.5 62.5Z" style="fill:#fff"/><rect x="34" y="66" width="32" height="5" rx=".6"/></g>\',\n  oxidizer:\'<g transform="translate(50 46) scale(.66) translate(-50 -62.5)"><path d="M51 20C52.5 29 63 34 64.5 46C65.6 55 60 62.5 50 62.5C40 62.5 34.5 56.5 34.5 48.5C34.5 42 38 38 40.5 33.5C41 37.5 42.5 40 45.5 41.5C44.5 34 46.5 26 51 20Z"/></g><circle cx="50" cy="55.5" r="10.2" style="fill:#fff;stroke:#000;stroke-width:5"/><rect x="36" y="68.6" width="28" height="4.4" rx=".6"/>\',\n  exclam:\'<path d="M43 29.5a7 7 0 0 1 14 0L53.8 55.6a3.8 3.8 0 0 1-7.6 0Z"/><circle cx="50" cy="69" r="6.4"/>\',\n  skull:\'<g transform="translate(50 48) scale(0.83) translate(-50 -48)"><path d="M29 58L71 73" style="stroke:#000;stroke-width:5.2;stroke-linecap:round"/><circle cx="27.4" cy="60.4" r="3.5"/><circle cx="30.6" cy="55.6" r="3.5"/><circle cx="69.4" cy="75.4" r="3.5"/><circle cx="72.6" cy="70.6" r="3.5"/><path d="M71 58L29 73" style="stroke:#000;stroke-width:5.2;stroke-linecap:round"/><circle cx="72.6" cy="60.4" r="3.5"/><circle cx="69.4" cy="55.6" r="3.5"/><circle cx="30.6" cy="75.4" r="3.5"/><circle cx="27.4" cy="70.6" r="3.5"/><path d="M50 22C39.5 22 33 29 33 38.5C33 43.5 35 47 38.5 49.4V55.5C38.5 57.4 40 59 42 59H58C60 59 61.5 57.4 61.5 55.5V49.4C65 47 67 43.5 67 38.5C67 29 60.5 22 50 22Z" style="stroke:#fff;stroke-width:2.4;paint-order:stroke"/><path d="M38.6 39.5C38.6 36.4 41 34.6 43.8 34.6C46.6 34.6 48 36.6 48 39.2C48 42.2 45.8 44 43 44C40.4 44 38.6 42.2 38.6 39.5Z M61.4 39.5C61.4 36.4 59 34.6 56.2 34.6C53.4 34.6 52 36.6 52 39.2C52 42.2 54.2 44 57 44C59.6 44 61.4 42.2 61.4 39.5Z M50 44.6L52.6 49.6H47.4Z" style="fill:#fff"/><path d="M45 53.4V59M50 53.4V59M55 53.4V59" style="stroke:#fff;stroke-width:1.7"/></g>\',\n  health:\'<g transform="translate(50 49) scale(0.9) translate(-50 -50)"><circle cx="50" cy="26.5" r="7.8"/><path d="M50 36.5C41 36.5 33.5 41 33 49.5L32.2 73.5H67.8L67 49.5C66.5 41 59 36.5 50 36.5Z"/><path d="M50 38.5 L51.6 50.1 L57.4 46.6 L53.3 52.6 L64.5 54 L53.9 55.6 L57.8 61.8 L51.4 57.3 L50 69.5 L48.4 57.9 L42.6 61.4 L46.7 55.4 L35.5 54 L46.1 52.4 L42.2 46.2 L48.6 50.7Z" style="fill:#fff"/></g>\',\n  gas:\'<g transform="translate(50 50) scale(0.9) translate(-50 -50)"><g transform="rotate(-27 50 52)"><path d="M26 44.2C26 42.4 27.4 41 29.2 41H60C65.5 41 68 44.5 70 47.4H73.6V45.4H79V58.6H73.6V56.6H70C68 59.5 65.5 63 60 63H29.2C27.4 63 26 61.6 26 59.8Z"/><path d="M31 45.4H57" style="stroke:#fff;stroke-width:1.8;stroke-linecap:round"/></g></g>\',\n  bomb:\'<g transform="translate(52 48) scale(0.9) translate(-50 -48)"><circle cx="42.5" cy="60" r="13.5"/><path d="M65 42.4 L58.5 48 L64 51.7 L57 51.4 L59.4 59.5 L54 53.5 L50.4 58.5 L50.6 52 L42 54.6 L48.5 49 L43 45.3 L50 45.6 L47.9 37.9 L53 43.5 L56.6 38.5 L56.4 45Z" style="fill:#fff"/><path d="M61.1 44.5 L56.7 48.2 L60.6 50.7 L55.8 50.4 L57.4 55.9 L53.8 51.7 L51.5 55.2 L51.6 50.8 L45.9 52.5 L50.3 48.8 L46.4 46.3 L51.2 46.6 L49.7 41.4 L53.2 45.3 L55.5 41.8 L55.4 46.2Z"/><path d="M60 36 L63.5 27 L66.5 35.5Z"/><path d="M66.5 41.5 L75.5 36 L72 45Z"/><path d="M68 51 L77 52.5 L70.5 57Z"/><path d="M53 33.5 L52 24.5 L58 31Z"/><path d="M45 37 L40.5 30 L49 33Z"/><path d="M64.5 60.5 L71 66 L63 65.5Z"/></g>\',\n  corrosion:\'<g transform="translate(50 52) scale(.93) translate(-50 -50)"><path d="M44.5 24.5L35 35" style="stroke:#000;stroke-width:6.4;stroke-linecap:round"/><path d="M31.6 31.9L38.4 38.1" style="stroke:#000;stroke-width:2.4;stroke-linecap:round"/><path d="M55.5 24.5L65 35" style="stroke:#000;stroke-width:6.4;stroke-linecap:round"/><path d="M61.6 38.1L68.4 31.9" style="stroke:#000;stroke-width:2.4;stroke-linecap:round"/><path d="M33 38.5c-2.28 3.8 -2.66 4.94 -2.66 6.08a2.66 2.66 0 0 0 5.32 0c0 -1.14 -0.38 -2.28 -2.66 -6.08z"/><path d="M67 38.5c-2.28 3.8 -2.66 4.94 -2.66 6.08a2.66 2.66 0 0 0 5.32 0c0 -1.14 -0.38 -2.28 -2.66 -6.08z"/><path d="M33 49c-1.44 2.4 -1.68 3.12 -1.68 3.84a1.68 1.68 0 0 0 3.36 0c0 -0.72 -0.24 -1.44 -1.68 -3.84z"/><path d="M67 49c-1.44 2.4 -1.68 3.12 -1.68 3.84a1.68 1.68 0 0 0 3.36 0c0 -0.72 -0.24 -1.44 -1.68 -3.84z"/><path d="M25 58H29.5L31.5 61.5L33.5 58.2L35.5 61.5L37.5 58H46V64.5H25Z"/><path d="M54 60.2C54 58.6 55.2 57.6 57 57.6H62.5L64.5 61L66.5 57.8L68.5 61L70.5 57.6H73.5C75 57.6 76 58.4 76 59.5C76 60.6 75 61.2 73.5 61.2H70.5V62.2H74.5V64.5H58C55.5 64.5 54 63 54 61Z"/></g>\',\n  env:\'<g transform="translate(50 52) scale(0.84) translate(-50 -54)"><path d="M22 70.5C30 66.5 38 65.5 46 67.5C55 69.7 66 70.5 78 68V72.5H22Z"/><path d="M35.5 68V37M35.5 50L27.5 41.5M35.5 45L43 37.5M35.5 56.5L43.5 50M31.3 45.5L26.5 46.5M39.5 41L40 35.5M35.5 39.5L31.5 34" style="fill:none;stroke:#000;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/><path d="M49.5 61C54 55.5 63.5 54.8 69.5 60.2L76 55.5V66.5L69.5 62C63.5 67.2 54 66.5 49.5 61Z"/><path d="M53.5 59.2l2.2 2.2m0-2.2l-2.2 2.2" style="stroke:#fff;stroke-width:1.1;stroke-linecap:round"/><path d="M59 58.2q1.5 2.8 0 5.6" style="fill:none;stroke:#fff;stroke-width:1.1;stroke-linecap:round"/></g>\'};'),
        ('pictograms: the diamond', '<path d="M50 4 L96 50 L50 96 L4 50 Z" style="fill:#fff;stroke:#d8231f;stroke-width:7;stroke-linejoin:round"/><g style="fill:#000">${s}</g>', '<path d="M50 6.5L93.5 50L50 93.5L6.5 50Z" style="fill:#fff;stroke:#d8231f;stroke-width:7.5;stroke-linejoin:miter"/><g style="fill:#000">${s}</g>'),
    ],
    # Unit 4's own ray-caster (zscene) draws its atoms and bonds. The light is softened: it wraps a little past the edge of
    # the lit side, the top of an atom takes more of the sky's light than the underside, the highlight is a small bright
    # point inside a wide faint sheen, the rim catches a little light instead of going dark, and the brightest values roll
    # off instead of clipping to flat white. The dark outline is thinner in effect.
    '4': [
        ('light',
         "const ao=1-.62*Math.min(1,OCC),sp=LIT*h32*h8*h4*.55*255,rim=nz<.3?.72+.93*nz:1,sh=(amb+dif*df*(.15+.85*LIT))*ao*rim;R=R*sh+sp;G=G*sh+sp;B=B*sh+sp}",
         "const ao=1-.56*Math.min(1,OCC),dw=Math.max(0,(nx*lx+ny*ly+nz*lz)*.8+.2),sky=.5-.5*ny,fr=(1-nz)*(1-nz)*(1-nz),sp=(LIT*(h32*h32*.5+h8*.09)+fr*.15*ao)*255,"
         "sh=(amb*(.74+.5*sky)+dif*dw*(.2+.8*LIT))*ao,kn=v=>v>196?196+(v-196)*.42:v;R=kn(R*sh+sp);G=kn(G*sh+sp);B=kn(B*sh+sp)}"),
        ('outline',
         "let a=out?.42:0;if(gap>thr)a=Math.max(a,Math.min(.62,.3+(gap-thr)/(thr*6)));",
         "let a=out?.24:0;if(gap>thr)a=Math.max(a,Math.min(.5,.2+(gap-thr)/(thr*6)));"),
        ('outer edge', "for(let n=0;n<3;n++){const v=s.col[n]*.42;d[o4+n]=v+(bg[n]-v)*f}", "for(let n=0;n<3;n++){const v=s.col[n]*.58;d[o4+n]=v+(bg[n]-v)*f}"),
    ],
    # Unit 6's electrolysis model (6.6): the Hofmann apparatus, its platinum electrodes, the two leads and the supply drawn
    # as the real objects. Tube positions, levels, graduations and readings are the model's.
    '6': [
        ('electrolysis: the glass', 'x.strokeStyle=glass;x.lineWidth=2;\n    TX.forEach(X=>{x.strokeRect(X,TOP,TW,BOT-TOP);x.beginPath();x.moveTo(X+TW/2,TOP);x.lineTo(X+TW/2,TOP-16);x.stroke();\n      x.fillStyle=mut;x.fillRect(X+TW/2-9,TOP-14,18,6)});\n    x.strokeRect(TX[0],BOT,TX[1]+TW-TX[0],22);x.strokeRect(285,58,30,BOT-58);x.beginPath();x.arc(300,38,26,0,Math.PI*2);x.stroke();',
         'U2.sc.hofmann(x,TX,TW,TOP,BOT);x.strokeStyle=glass;x.lineWidth=2;x.fillStyle=mut;'),
        ('electrolysis: electrodes', 'x.fillStyle=ink;TX.forEach(X=>x.fillRect(X+TW/2-4,BOT-26,8,22));',
         'TX.forEach(X=>U2.sc.plate(x,X+TW/2-4,BOT-26,8,22));x.fillStyle=ink;'),
        ('electrolysis: wires', 'x.strokeStyle=ink;x.lineWidth=1.5;x.beginPath();x.moveTo(TX[0]+TW/2,BOT+22);x.lineTo(TX[0]+TW/2,316);x.lineTo(262,316);x.moveTo(TX[1]+TW/2,BOT+22);x.lineTo(TX[1]+TW/2,316);x.lineTo(338,316);x.stroke();',
         "U2.sc.wire(x,[[TX[0]+TW/2,BOT+2],[TX[0]+TW/2,316],[262,316]],'#22282c',2.6);U2.sc.wire(x,[[TX[1]+TW/2,BOT+2],[TX[1]+TW/2,316],[338,316]],'#c8372d',2.6);x.strokeStyle=ink;x.lineWidth=1.5;"),
        ('electrolysis: supply', "x.fillStyle=css('--paper');x.strokeStyle=line;x.lineWidth=1.5;x.fillRect(262,302,76,30);x.strokeRect(262,302,76,30);\n    x.fillStyle=ink;x.textAlign='center';x.font=F(11,800,'--mono');x.fillText('6 V DC',300,317);",
         "U2.sc.supply(x,262,302,76,30,'6 V DC',F(11,800,'--mono'));x.strokeStyle=line;x.lineWidth=1.5;x.fillStyle=ink;x.textAlign='center';x.font=F(11,800,'--mono');"),
    ],
    # Unit 7's water-bath model (bathSim, lesson 7.4): the beaker, its water, the thermometer, the flask with its balloon and
    # the steel bulb with its sensor are drawn by the scene library (U2.sc in finish2d.js) in place of plain lines and boxes.
    # Sizes, positions, the balloon's size from the volume and every reading are the model's own.
    '7': [
        ('bath: beaker and thermometer', "x.fillStyle=b.col;x.fillRect(bx,wl,bw,by+bh-wl);\n    if(bi===0){x.fillStyle='rgba(255,255,255,.75)';x.strokeStyle=mut;x.lineWidth=1;[[.12,.02],[.7,.05],[.38,0]].forEach(([a,d])=>{x.fillRect(bx+bw*a,wl+bh*d,bw*.14,bw*.1);x.strokeRect(bx+bw*a,wl+bh*d,bw*.14,bw*.1)})}\n    x.strokeStyle=ink;x.lineWidth=1.8;x.beginPath();x.moveTo(bx,by);x.lineTo(bx,by+bh);x.lineTo(bx+bw,by+bh);x.lineTo(bx+bw,by);x.stroke();\n    const tx=bx+bw*.9;x.lineWidth=1.4;x.strokeRect(tx-3,by-h*.06,6,bh*.95+h*.06);x.fillStyle=acc;x.fillRect(tx-2,by+bh*.75-(r.t+10)/100*bh*.6,4,(r.t+10)/100*bh*.6+bh*.2);",
         'U2.sc.beaker(x,bx,by,bw,bh,wl,b.col,bi===0);\n    const tx=bx+bw*.9;U2.sc.thermo(x,tx,by-h*.06,by+bh*.95,by+bh*.75-(r.t+10)/100*bh*.6);'),
        ('bath: flask and balloon', "const R=Math.min(bw*.28,bh*.3);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(fx,fy,R,0,Math.PI*2);x.fill();x.strokeStyle=ink;x.lineWidth=1.8;x.stroke();\n      const nw=R*.32,ny=fy-R*.95,nt=fy-R*1.65;x.fillStyle=paper;x.fillRect(fx-nw/2,nt,nw,ny-nt);x.strokeRect(fx-nw/2,nt,nw,ny-nt);\n      const bv=Math.max(0,r.v-250),br=Math.max(R*.2,R*Math.cbrt(bv/250/.7225));x.fillStyle='rgba(200,60,60,.75)';x.beginPath();x.ellipse(fx,nt-br*.95,br*.85,br,0,0,Math.PI*2);x.fill();x.strokeStyle='#7a2020';x.lineWidth=1.4;x.stroke();",
         'const R=Math.min(bw*.28,bh*.3);const nw=R*.32,nt=fy-R*1.65;\n      const bv=Math.max(0,r.v-250),br=Math.max(R*.2,R*Math.cbrt(bv/250/.7225));U2.sc.balloon(x,fx,nt-br*.95,br*.85,br);U2.sc.flask(x,fx,fy,R,nw,nt);U2.sc.arm(x,bx+bw*.1,fy-R*1.3,fx,nw);U2.sc.wash(x,bx,by,bw,bh,wl,b.col);'),
        ('bath: steel bulb and sensor', "const R=Math.min(bw*.24,bh*.26);const g=x.createRadialGradient(fx-R*.3,fy-R*.3,R*.1,fx,fy,R);g.addColorStop(0,'#d8dde2');g.addColorStop(1,'#7d8790');\n      x.fillStyle=g;x.beginPath();x.arc(fx,fy,R,0,Math.PI*2);x.fill();x.strokeStyle=ink;x.lineWidth=1.8;x.stroke();\n      /* the sensor's box is as wide as its reading; on a narrow canvas it sits straight above the bulb, clear of the plot */\n      x.font=F(14,700);const sw=Math.max(bw*.5,x.measureText('000.0'+NB+'kPa').width+12),nar=w<440,sx=nar?Math.max(bx,fx-sw/2):fx+bw*.18,sh=h*.13,sy=by-h*.27;\n      x.lineWidth=3;x.beginPath();x.moveTo(fx,fy-R);if(nar)x.lineTo(fx,sy+sh);else{x.lineTo(fx,sy+sh/2);x.lineTo(sx,sy+sh/2)}x.stroke();\n      x.fillStyle=paper;x.lineWidth=1.8;x.fillRect(sx,sy,sw,sh);x.strokeRect(sx,sy,sw,sh);\n      x.fillStyle=ink;x.font=F(14,700);x.textAlign='center';x.textBaseline='middle';x.fillText(r.v.toFixed(1)+NB+'kPa',sx+sw/2,sy+sh/2)}",
         "const R=Math.min(bw*.24,bh*.26);\n      x.font=F(14,700);const sw=Math.max(bw*.5,x.measureText('000.0'+NB+'kPa').width+12),nar=w<440,sx=nar?Math.max(bx,fx-sw/2):fx+bw*.18,sh=h*.13,sy=by-h*.27;\n      U2.sc.stem(x,nar?[[fx,fy-R],[fx,sy+sh]]:[[fx,fy-R],[fx,sy+sh/2],[sx,sy+sh/2]]);U2.sc.arm(x,bx+bw*.1,by-h*.045,fx,5);U2.sc.steel(x,fx,fy,R);U2.sc.wash(x,bx,by,bw,bh,wl,b.col);\n      U2.sc.sensor(x,sx,sy,sw,sh,r.v.toFixed(1)+NB+'kPa',F(14,700))}"),
        ('syringe: barrel and plunger', "x.fillStyle='rgba(120,160,210,.18)';x.fillRect(sx,sy,X(r.V)-sx,sh);\n    x.strokeStyle=ink;x.lineWidth=1.8;x.strokeRect(sx,sy,sw,sh);\n    x.fillStyle=css('--sunk');x.fillRect(X(r.V),sy+2,6,sh-4);x.strokeRect(X(r.V),sy+2,6,sh-4);\n    x.beginPath();x.moveTo(X(r.V)+6,sy+sh/2);x.lineTo(thumb,sy+sh/2);x.lineWidth=4;x.stroke();x.lineWidth=1.8;\n    x.strokeRect(thumb,sy-sh*.15,8,sh*1.3);",
         "U2.sc.syringe(x,sx,sy,sw,sh,X(r.V),X(r.V)+6,thumb,'rgba(120,160,210,.3)',true);x.strokeStyle=ink;x.lineWidth=1.8;"),
        ('syringe: tube to the sensor', 'x.strokeStyle=ink;x.lineWidth=3;x.beginPath();x.moveTo(sx,ty);x.lineTo(sx-tg,ty);x.lineTo(sx-tg,h*.8);x.lineTo(sx+w*.06,h*.8);x.stroke();',
         'U2.sc.tube(x,[[sx,ty],[sx-tg,ty],[sx-tg,h*.8],[sx+w*.06,h*.8]],3.6);x.strokeStyle=ink;x.lineWidth=3;'),
        ('syringe: sensor', "x.fillStyle=paper;x.strokeStyle=ink;x.lineWidth=1.8;x.fillRect(bx,by,bw,bh);x.strokeRect(bx,by,bw,bh);\n    x.fillStyle=ink;x.font=F(15,700);x.textAlign='center';x.textBaseline='middle';x.fillText(r.P.toFixed(1)+NB+'kPa',bx+bw/2,by+bh*.45);\n    x.fillStyle=mut;x.font=F(11,600);x.fillText('pressure sensor',bx+bw/2,by+bh*.82);",
         "U2.sc.sensor(x,bx,by,bw,bh,r.P.toFixed(1)+NB+'kPa',F(15,700),'pressure sensor',F(11,600));x.strokeStyle=ink;x.lineWidth=1.8;x.fillStyle=mut;x.font=F(11,600);x.textAlign='center';x.textBaseline='middle';"),
        ('gas collection: flask', "x.fillStyle='rgba(180,210,230,.45)';x.beginPath();x.arc(fx,fy,R,0,Math.PI);x.fill();\n    x.strokeStyle=ink;x.lineWidth=1.8;x.beginPath();x.arc(fx,fy,R,0,Math.PI*2);x.stroke();x.strokeRect(fx-R*.25,fy-R*1.6,R*.5,R*.62);",
         "U2.sc.flask(x,fx,fy,R,R*.5,fy-R*1.6,'rgba(150,195,225,.6)');x.strokeStyle=ink;x.lineWidth=1.8;x.fillStyle='rgba(180,210,230,.45)';"),
        ('gas collection: tube', 'x.lineWidth=2.4;x.beginPath();x.moveTo(fx,fy-R*1.2);x.lineTo(fx,sy-h*.12);x.lineTo(sx-w*.03,sy-h*.12);x.lineTo(sx-w*.03,sy+sh/2);x.lineTo(sx,sy+sh/2);x.stroke();',
         'U2.sc.tube(x,[[fx,fy-R*1.2],[fx,sy-h*.12],[sx-w*.03,sy-h*.12],[sx-w*.03,sy+sh/2],[sx,sy+sh/2]],3.4);x.lineWidth=2.4;'),
        ('gas collection: syringe', "x.fillStyle='rgba(120,160,220,.3)';x.fillRect(sx,sy,gx-sx,sh);\n    x.lineWidth=1.8;x.strokeStyle=ink;x.strokeRect(sx,sy,sw,sh);\n    x.fillStyle=paper;x.fillRect(gx-3,sy+2,6,sh-4);x.strokeRect(gx-3,sy+2,6,sh-4);x.beginPath();x.moveTo(gx,sy+sh/2);x.lineTo(sx+sw+w*.05,sy+sh/2);x.stroke();",
         "U2.sc.syringe(x,sx,sy,sw,sh,gx-3,gx+3,sx+sw+w*.05,'rgba(120,160,220,.34)');x.lineWidth=1.8;x.strokeStyle=ink;x.fillStyle=paper;"),
    ],
    # Unit 8: the volumetric flask its dilution and molarity models share, and the two test tubes of 8.1: the model's own
    # outline, drawn as glass, and depth on the liquid it fills.
    '8': [
        ('volumetric flask: liquid', 'x.fillStyle=tint;x.fillRect(cx-R*1.5,level,R*3,base-level+2);',
         'x.fillStyle=tint;x.fillRect(cx-R*1.5,level,R*3,base-level+2);U2.sc.depth(x,cx-R*1.5,level,R*3,base-level+2);'),
        ('volumetric flask: glass', "path();x.strokeStyle=css('--ink');x.lineWidth=1.6;x.stroke();",
         "U2.sc.shape(x,path,cx-R*1.2,neckTop,R*2.4,base-neckTop);x.strokeStyle=css('--ink');x.lineWidth=1.6;"),
        ('test tubes: liquid', 'x.fillStyle=fill;x.fillRect(x0,top,tw,bot-top);',
         'x.fillStyle=fill;x.fillRect(x0,top,tw,bot-top);U2.sc.depth(x,x0,top,tw,bot-top);'),
        ('test tubes: glass', "x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();x.moveTo(x0,ty);x.lineTo(x0,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(x0+tw,ty);x.stroke();",
         "U2.sc.shape(x,()=>{x.beginPath();x.moveTo(x0,ty);x.lineTo(x0,bot-tw/2);x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(x0+tw,ty)},x0,ty,tw,bot-ty);x.strokeStyle=css('--ink');x.lineWidth=1.6;"),
        ('ion drift: electrodes', "x.fillStyle='#6b7280';x.fillRect(e1-ew/2,ey,ew,eb-ey);x.fillRect(e2-ew/2,ey,ew,eb-ey);",
         "U2.sc.electrode(x,e1,ey,eb,ew);U2.sc.electrode(x,e2,ey,eb,ew);x.fillStyle='#6b7280';"),
        ('ion drift: wires and battery', "x.strokeStyle=css('--ink');x.lineWidth=1.5;const sy=h*.07;x.beginPath();x.moveTo(e1,ey);x.lineTo(e1,sy);x.lineTo(w/2-14,sy);x.moveTo(w/2+14,sy);x.lineTo(e2,sy);x.lineTo(e2,ey);x.stroke();\n    /* the short plate is the negative terminal, wired to the left electrode */\n    x.lineWidth=2.5;x.beginPath();x.moveTo(w/2-6,sy-5);x.lineTo(w/2-6,sy+5);x.moveTo(w/2+6,sy-9);x.lineTo(w/2+6,sy+9);x.stroke();",
         "const sy=h*.07;U2.sc.wire(x,[[e1,ey-8],[e1,sy],[w/2-14,sy]],'#22282c');U2.sc.wire(x,[[w/2+14,sy],[e2,sy],[e2,ey-8]],'#c8372d');U2.sc.clip(x,e1,ey,'#22282c');U2.sc.clip(x,e2,ey,'#c8372d');U2.sc.battery(x,w/2,sy,46*sc,17*sc);x.strokeStyle=css('--ink');x.lineWidth=2.5;"),
        ('dilution bench: stock beaker', "x.fillStyle='rgba(47,125,140,.45)';x.fillRect(bx,by+bh*.3,bw,bh*.7);x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(bx,by,bw,bh);",
         "U2.sc.beaker(x,bx,by,bw,bh,by+bh*.3,'rgba(47,125,140,.5)');x.fillStyle='rgba(47,125,140,.45)';x.strokeStyle=css('--ink');x.lineWidth=1.5;"),
        ('dilution bench: pipet', "x.strokeStyle=css('--ink');x.lineWidth=1.3;x.beginPath();x.moveTo(px,pt);x.lineTo(px,pt+(pb-pt)*.35);x.moveTo(px,pb);x.lineTo(px,pb-(pb-pt)*.3);x.stroke();\n      x.beginPath();x.ellipse(px,pt+(pb-pt)*.5,7,(pb-pt)*.15,0,0,6.29);x.fillStyle='rgba(47,125,140,.45)';x.fill();x.stroke();",
         "U2.sc.pipet(x,px,pt,pb,'rgba(47,125,140,.55)');x.strokeStyle=css('--ink');x.lineWidth=1.3;x.fillStyle='rgba(47,125,140,.45)';"),
        ('conductivity bench: the bench top',
         "/* bench */\n    x.fillStyle=css('--line');x.fillRect(0,h*.9,w,h*.1);",
         '/* bench */\n    U2.sc.bench(x,0,h*.9,w,h*.1);'),
        ('conductivity bench: the probe',
         "x.strokeStyle=css('--ink');x.lineWidth=7*sc;x.lineCap='round';x.beginPath();x.moveTo(px,h*.12);x.lineTo(px,by+bh*.78);x.stroke();x.lineCap='butt';\n    x.fillStyle='#b8bec6';x.fillRect(px-5*sc,by+bh*.7,3*sc,bh*.1);x.fillRect(px+2*sc,by+bh*.7,3*sc,bh*.1);",
         'U2.sc.probe(x,px,h*.12,by+bh*.8,sc);'),
        ('conductivity bench: the cable',
         "x.strokeStyle=css('--muted');x.lineWidth=2;x.beginPath();x.moveTo(px,h*.12);x.bezierCurveTo(px,h*.04,mx-20,h*.04,mx,my+mh*.3);x.stroke();",
         'U2.sc.cable(x,[px,h*.125,px,h*.03,mx-26,h*.03,mx+1,my+mh*.3]);'),
        ('conductivity bench: the meter',
         "x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();if(x.roundRect)x.roundRect(mx,my,mw,mh,8);else x.rect(mx,my,mw,mh);x.fill();x.stroke();\n    x.fillStyle='#1f2a1f';x.fillRect(mx+mw*.07,my+mh*.14,mw*.86,mh*.5);",
         'U2.sc.meter(x,mx,my,mw,mh,h*.9);'),
        ('test tubes: the rack',
         "x.fillText(i?'hexane':'water',cx,bot+6)});",
         "x.fillText(i?'hexane':'water',cx,bot+6)});U2.sc.rack(x,w*.15,w*.85,ty+th*.045,Math.min(h-14,ty+th+27),xs,tw);"),
    ],
    # Unit 9's titration (9.5): the buret, its tip and the flask drawn as glass. The level in the buret and the flask's
    # indicator color are the model's.
    '9': [
        ('titration: buret', "x.fillStyle='rgba(120,180,230,.3)';x.fillRect(bx,Yb(v/100),bw,bb-Yb(v/100));x.strokeStyle=css('--ink');x.lineWidth=1.3;x.strokeRect(bx,bt,bw,bb-bt);",
         "U2.sc.stand(x,bx+bw+w*.108,bt-h*.03,h*.945,bx-w*.08,bx+bw+w*.14);U2.sc.buret(x,bx,bt,bw,bb-bt,Yb(v/100),'rgba(120,180,230,.45)');U2.sc.arm(x,bx+bw+w*.108,bt+(bb-bt)*.4,bx+bw/2,bw);x.fillStyle='rgba(120,180,230,.3)';x.strokeStyle=css('--ink');x.lineWidth=1.3;"),
        ('titration: tip', 'x.beginPath();x.moveTo(bx+bw*.35,bb);x.lineTo(bx+bw*.35,bb+h*.06);x.lineTo(bx+bw*.65,bb+h*.06);x.lineTo(bx+bw*.65,bb);x.stroke();',
         'U2.sc.tip(x,bx+bw*.35,bb,bw*.3,h*.06);'),
        ('titration: liquid in the flask', 'x.fillStyle=col.rgba;x.fillRect(fx-fw,fy+fh*.45,2*fw,fh);x.restore();',
         'x.fillStyle=col.rgba;x.fillRect(fx-fw,fy+fh*.45,2*fw,fh);U2.sc.depth(x,fx-fw,fy+fh*.45,2*fw,fh*.55);x.restore();'),
        ('titration: flask', "flask();x.strokeStyle=css('--ink');x.lineWidth=1.5;x.stroke();",
         "U2.sc.shape(x,flask,fx-fw,fy,2*fw,fh);x.strokeStyle=css('--ink');x.lineWidth=1.5;"),
    ],
    # Unit 10's foam cup and thermometer (10.3, both calorimeter models), same geometry and the same temperature scale.
    '10': [
        ('foam cup', "function cup(x,X,Y,W,H,T,lid,lo=15,hi=35){x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*.1,Y+H);x.lineTo(X+W*.9,Y+H);x.lineTo(X+W,Y);x.closePath();x.fill();x.stroke();\n  x.fillStyle=U10.tcol(T,lo,hi);x.globalAlpha=.45;x.beginPath();x.moveTo(X+W*.04,Y+H*.3);x.lineTo(X+W*.1+2,Y+H-2);x.lineTo(X+W*.9-2,Y+H-2);x.lineTo(X+W*.96,Y+H*.3);x.closePath();x.fill();x.globalAlpha=1;\n  if(lid){x.fillStyle=css('--line');x.fillRect(X-6,Y-8,W+12,9);x.strokeRect(X-6,Y-8,W+12,9)}}",
         "function cup(x,X,Y,W,H,T,lid,lo=15,hi=35){U2.sc.foamCup(x,X,Y,W,H,U10.tcol(T,lo,hi),lid);x.strokeStyle=css('--ink');x.lineWidth=1.5;x.fillStyle=lid?css('--line'):U10.tcol(T,lo,hi);x.globalAlpha=1}"),
        ('thermometer', "function thermo(x,X,Y,H,T,lo,hi,fs){x.strokeStyle=css('--ink');x.lineWidth=1.3;x.fillStyle=css('--paper');x.beginPath();x.rect(X-4,Y,8,H);x.fill();x.stroke();x.beginPath();x.arc(X,Y+H+5,7,0,7);x.fillStyle=RED;x.fill();x.stroke();\n  const k=Math.max(0,Math.min(1,(T-lo)/(hi-lo)));x.fillStyle=RED;x.fillRect(X-2,Y+H-k*H,4,k*H+2);",
         "function thermo(x,X,Y,H,T,lo,hi,fs){const k=Math.max(0,Math.min(1,(T-lo)/(hi-lo)));U2.sc.thermo(x,X,Y,Y+H+12,Y+H-k*H,RED,1.3);x.strokeStyle=css('--ink');x.lineWidth=1.3;x.fillStyle=RED;"),
        ('calorimeter: the metal block',
         "x.fillStyle=U10.tcol(S.Tm,20,100);x.fillRect(bx,by,bs,bs*.7);x.strokeStyle=css('--ink');x.strokeRect(bx,by,bs,bs*.7);",
         "U2.sc.block(x,bx,by,bs,bs*.7,U10.tcol(S.Tm,20,100));x.strokeStyle=css('--ink');"),
    ],
}


# Unit 1's safety scene (lesson 1.1, "Spot the safety equipment and the hazards"): the model's drawing of the laboratory
# gives way to a path-traced picture of the same room with the same eight things in the same order
# (units/1/img/u11-lab.webp, made by mockups/render/scenes/u11lab.py). The drawing's frame, its description and the
# model's code stay; only what is inside the frame changes, and each numbered spot moves to where its thing stands in
# the picture (the points the scene script wrote into u11-lab.json). Without the picture the drawing stays as written.
LAB_DRAWING = ' <rect width="640" height="320" style="fill:var(--sunk)"/><rect y="270" width="640" height="50" style="fill:#b7ad9c;opacity:.55"/>\n <rect x="12" y="10" width="87.2" height="17" rx="8.5" style="fill:var(--paper);stroke:var(--line)"/><text x="55.6" y="22.2" text-anchor="middle" style="font:700 10.5px var(--mono);fill:var(--muted)">ILLUSTRATION</text>\n <g style="stroke:#6f7378;stroke-width:4;fill:none"><path d="M58 0 V44"/><path d="M58 52 V150"/></g>\n <path d="M36 56 Q58 36 80 56 Z" style="fill:#2f9a4d;stroke:#1f6b35;stroke-width:1.5"/><path d="M50 150 h16 l-8 12 z" style="fill:#2f9a4d"/>\n <rect x="20" y="262" width="76" height="8" rx="3" style="fill:#2f9a4d;opacity:.6"/>\n <rect x="118" y="146" width="22" height="62" rx="9" style="fill:#d8231f;stroke:#8f1512"/><rect x="122" y="136" width="14" height="12" style="fill:#2f3337"/><path d="M136 140 q16 8 8 40" style="fill:none;stroke:#2f3337;stroke-width:3"/>\n <g><path d="M358 196 L360 152 Q362 139 376 137 H392 Q406 139 408 152 L410 196 Z" style="fill:#f4f6f8;stroke:#9aa2ab;stroke-width:1.2"/><path d="M378 137 L384 151 L390 137 Z" style="fill:#5b7fa6"/>\n  <rect x="379" y="127" width="10" height="11" style="fill:#a8754f"/><ellipse cx="384" cy="116" rx="12" ry="14" style="fill:#bb8760"/><path d="M371 116 Q369 98 384 97 Q400 98 397 116 Q394 105 384 106 Q375 105 371 116 Z" style="fill:#3b2a20"/>\n  <g style="fill:rgba(200,225,255,.75);stroke:#2f3337;stroke-width:1.5"><rect x="372" y="99" width="11" height="8" rx="3.5"/><rect x="385" y="99" width="11" height="8" rx="3.5"/></g><path d="M383 103 h2 M372 103 q-3 3 -1 7 M396 103 q3 3 1 7" style="fill:none;stroke:#2f3337;stroke-width:1.5"/>\n  <circle cx="379" cy="119" r="1.4" style="fill:#2a2a2a"/><circle cx="389" cy="119" r="1.4" style="fill:#2a2a2a"/><path d="M380 125 q4 2 8 0" style="fill:none;stroke:#6b4a35;stroke-width:1.2"/>\n  <path d="M366 148 Q352 150 349 158" style="fill:none;stroke:#9aa2ab;stroke-width:9;stroke-linecap:round"/><path d="M366 148 Q352 150 349 158" style="fill:none;stroke:#f4f6f8;stroke-width:7;stroke-linecap:round"/>\n  <path d="M336 152 l11 -7 l5 7 l-11 7 z" style="fill:rgba(200,225,255,.65);stroke:#6f8aa3;stroke-width:1.2"/><circle cx="349" cy="158" r="3.6" style="fill:#bb8760"/>\n  <path d="M337 158 q-2 6 -1 10" style="fill:none;stroke:#3b82c4;stroke-width:2;opacity:.75"/></g>\n <rect x="150" y="196" width="320" height="14" style="fill:#3f454c"/><rect x="156" y="210" width="308" height="60" style="fill:#8a7a62;stroke:#6d604c"/>\n <g style="stroke:#5b6670;stroke-width:1.2"><line x1="258" y1="214" x2="258" y2="266"/><line x1="362" y1="214" x2="362" y2="266"/></g>\n <path d="M172 196 V172 q0 -8 8 -8 h6" style="fill:none;stroke:#6f7378;stroke-width:4"/><rect x="168" y="160" width="34" height="9" rx="4" style="fill:#2f9a4d"/><circle cx="176" cy="160" r="4" style="fill:#2f9a4d"/><circle cx="194" cy="160" r="4" style="fill:#2f9a4d"/>\n <rect x="216" y="182" width="44" height="14" rx="2" style="fill:#d9dce0;stroke:#6f7378"/><rect x="221" y="178" width="34" height="5" style="fill:#c0392b;opacity:.75"/>\n <path d="M266 196 V160 h4 v-8 h10 v8 h4 V196 Z" style="fill:rgba(200,225,255,.45);stroke:#6f8aa3;stroke-width:1.5"/><rect x="267" y="168" width="16" height="16" style="fill:#fff;stroke:#bbb"/>\n <path d="M275 169 L282 176 L275 183 L268 176 Z" style="fill:#fff;stroke:#d8231f;stroke-width:1.4"/><path d="M275 171 q3 3 1 8 q-3 -1 -2 -4 q-2 2 -1 4 q-3 -3 2 -8" style="fill:#000"/>\n <path d="M326 196 L330 166 H356 L360 196 Z" style="fill:rgba(200,225,255,.35);stroke:#6f8aa3;stroke-width:1.5"/><path d="M328 196 L331 178 H355 L358 196 Z" style="fill:#3b82c4;opacity:.45"/>\n  <path d="M412 196 L414 170 H428 L430 196 Z" style="fill:#e9e4da;stroke:#8a7a62"/><rect x="411" y="166" width="20" height="5" rx="2" style="fill:#c0392b"/><path d="M424 166 L430 148" style="stroke:#c0392b;stroke-width:2.5"/>\n <path d="M282 300 q-4 -34 18 -36 q22 2 18 36 Z" style="fill:#4a6fa5;stroke:#2f4a73"/><rect x="290" y="278" width="20" height="12" rx="3" style="fill:#3d5d8c"/>\n <rect x="492" y="40" width="136" height="230" style="fill:#c9ccd0;stroke:#6f7378"/><rect x="502" y="58" width="116" height="120" style="fill:rgba(200,225,255,.45);stroke:#6f8aa3;stroke-width:2"/><rect x="502" y="178" width="116" height="14" style="fill:#7d8288"/>\n <rect x="510" y="44" width="100" height="10" style="fill:#7d8288"/><rect x="502" y="196" width="116" height="74" style="fill:#a9adb2"/>'
LAB_SPOTS = ['e:1,x:58,y:62,', 'e:1,x:128,y:132,', 'e:1,x:178,y:150,', 'e:0,x:262,y:138,', 'e:0,x:406,y:100,', 'e:0,x:420,y:150,', 'e:0,x:300,y:262,', 'e:1,x:560,y:104,']
LAB_FRAME = 'const LAB=`<svg viewBox="0 0 640 320" role="img" aria-label="Illustration: a school chemistry lab.'
LAB_ROWS = "b.style.top=(s.y/320*100)+'%'"
LAB_NUDGE = {}   # spot number: (dx, dy) in the frame's units (640 wide), where a spot should sit beside its anchor


def _lab():
    import base64, json
    from pathlib import Path
    shot = Path(__file__).resolve().parent / 'units' / '1' / 'img' / 'u11-lab.webp'
    if not shot.exists(): return []
    meta = json.loads(shot.with_suffix('.json').read_text(encoding='utf8')); at = meta['anchors']
    H = round(640 * meta['size'][1] / meta['size'][0])   # the frame takes the picture's shape: 640 wide, as tall as the picture asks
    new = (f' <image href="data:image/webp;base64,{base64.b64encode(shot.read_bytes()).decode()}" x="0" y="0" width="640" height="{H}" preserveAspectRatio="xMidYMid slice"/>\n'
           f' <rect x="524" y="{H - 25}" width="104" height="17" rx="8.5" style="fill:var(--paper);stroke:var(--line)"/><text x="576" y="{H - 12.8}" text-anchor="middle" style="font:700 10.5px var(--mono);fill:var(--muted)">RENDERED IMAGE</text>')   # bottom right: the top left is the shower's
    out = [('safety scene: the picture', LAB_DRAWING, new)]
    if H != 320:
        out += [('safety scene: the frame', LAB_FRAME, LAB_FRAME.replace('0 0 640 320', f'0 0 640 {H}')),
                ('safety scene: the spots\' rows', LAB_ROWS, LAB_ROWS.replace('320', str(H)))]
    for i, piece in enumerate(LAB_SPOTS):
        x, y = at[f's{i + 1}']; dx, dy = LAB_NUDGE.get(i + 1, (0, 0))
        out.append((f'safety scene: spot {i + 1}', piece, piece[:4] + f'x:{round(640 * x + dx)},y:{round(H * y + dy)},'))
    return out


PATCHES['1'] = PATCHES.get('1', []) + _lab()
# --- third pass: begin ---
# The apparatus the earlier passes left schematic, handed to the scene library the same way: a balloon on a flask, a can,
# a hot plate, a dish of mercury, a dial gauge, a sealed pouch, a well plate, a test tube rack, a foam box, a house and
# its outdoor unit, a lead block, charged plates, a screen, shields, a counter, a patient and a camera.
PASS3 = {
    '6': [
        ('flasks and balloons: a balloon on each neck',
         "x.lineWidth=1.5;x.strokeStyle=css('--muted');x.fillStyle='rgba(225,80,90,.85)';x.beginPath();\n      if(rb<rmax*.25)x.ellipse(cx,nk-top*.06,nw*1.1,top*.06,0,0,Math.PI*2);else x.ellipse(cx,nk-rb*1.05,rb*.92,rb*1.05,0,0,Math.PI*2);\n      x.fill();x.stroke();",
         'if(rb<rmax*.25)U2.sc.neckBalloon(x,cx,nk,nw,0,0,top*.12);else U2.sc.neckBalloon(x,cx,nk,nw,rb*.92,rb*1.05);'),
        ('flasks and balloons: the glass',
         "x.lineTo(cx+bw,bt);x.lineTo(cx-bw,bt);x.closePath();x.fillStyle='rgba(90,150,220,.30)';x.fill();",
         "x.lineTo(cx+bw,bt);x.lineTo(cx-bw,bt);x.closePath();x.fillStyle='rgba(90,150,220,.30)';x.fill();U2.sc.erlen(x,cx,nk,nk+NH,nw,bw,bt,lv);"),
    ],
    '7': [
        ('crushed can: the hot plate',
         "x.fillStyle='#b5534a';x.fillRect(cx-cw*.9,bot+4,cw*1.8,h*.05);",
         'U2.sc.hotplate(x,cx-cw*.9,bot+4,cw*1.8,h*.05);'),
        ('crushed can: the tub of water',
         "x.fillStyle='rgba(80,140,220,.22)';x.fillRect(cx-cw*1.25,wy,cw*2.5,h-wy-6);x.strokeStyle=line;x.lineWidth=1.4;x.strokeRect(cx-cw*1.25,top+ch*.25,cw*2.5,h-top-ch*.25-6);",
         "U2.sc.liquid(x,cx-cw*1.25,top+ch*.25,cw*2.5,h-top-ch*.25-6,wy,'rgba(80,140,220,.22)',true);U2.sc.glass(x,cx-cw*1.25,top+ch*.25,cw*2.5,h-top-ch*.25-6,true,false,false);"),
        ('crushed can: the can',
         "x.fillStyle=paper;x.fill();x.strokeStyle='#7f93a8';x.lineWidth=2.4;x.stroke();",
         'U2.sc.can(x,lpts,rpts);'),
        ('barometer: the dish of mercury',
         'x.fillStyle=HG;x.fillRect(bx-tw*2.2,y0,tw*4.4,h*.08);x.strokeStyle=GLASS;x.lineWidth=2;x.strokeRect(bx-tw*2.2,y0-h*.02,tw*4.4,h*.1);',
         'U2.sc.dish(x,bx-tw*2.2,y0-h*.02,tw*4.4,h*.1,y0);'),
        ('barometer: light on the tube',
         'x.arc(bx,y1+tw/2,tw/2,Math.PI,0);x.lineTo(bx+tw/2,y0+h*.02);x.stroke();',
         'x.arc(bx,y1+tw/2,tw/2,Math.PI,0);x.lineTo(bx+tw/2,y0+h*.02);x.stroke();U2.sc.sheen(x,bx-tw/2,y1+tw/2,tw,y0-y1-tw/2);'),
        ('manometer: light on the glass',
         'x.lineTo(lx-tw/2,yb);x.lineTo(lx-tw/2,fy+th/2);x.lineTo(tx,fy+th/2);x.stroke();',
         'x.lineTo(lx-tw/2,yb);x.lineTo(lx-tw/2,fy+th/2);x.lineTo(tx,fy+th/2);x.stroke();U2.sc.bulb(x,fx,fy,fr);U2.sc.sheen(x,rx-tw/2,yt,tw,yb-yt-tw);U2.sc.sheen(x,lx-tw/2,fy+th,tw,yb-fy-th-tw);'),
        ('tire gauge: the dial',
         'x.fillStyle=paper;x.strokeStyle=ink;x.lineWidth=2.4;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.stroke();',
         'U2.sc.dial(x,cx,cy,r);'),
    ],
    '8': [
        ('hand warmer: the pouch',
         "x.fillStyle=st==='clear'?'rgba(120,180,230,.22)':'rgba(120,180,230,.22)';x.strokeStyle=css('--ink');x.lineWidth=1.6;x.beginPath();if(x.roundRect)x.roundRect(px,py,pw,ph,18);else x.rect(px,py,pw,ph);x.fill();x.stroke();",
         'U2.sc.pouch(x,px,py,pw,ph);'),
        ('hand warmer: the disc',
         "x.fillStyle='#b8bec6';x.strokeStyle='#6b7280';x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,Math.min(pw,ph)*.08,0,7);x.fill();x.stroke();",
         'U2.sc.gloss(x,px,py,pw,ph);U2.sc.clicker(x,cx,cy,Math.min(pw,ph)*.08);'),
        ('well plate: the plate and its wells',
         "R.forEach((row,i)=>row.forEach((cell,j)=>{const cx=g.left+g.cw*(j+.5),cy=g.top+g.ch*(i+.5);\n      x.beginPath();x.arc(cx,cy,g.r,0,2*Math.PI);x.fillStyle='rgba(120,180,230,.28)';x.fill();",
         'U2.sc.tray(x,g.left+g.cw*.5-g.r*1.3,g.top+g.ch*.5-g.r*1.3,g.cw*3+g.r*2.6,g.ch*3+g.r*2.6);R.forEach((row,i)=>row.forEach((cell,j)=>{const cx=g.left+g.cw*(j+.5),cy=g.top+g.ch*(i+.5);\n      U2.sc.well(x,cx,cy,g.r);'),
        ('dilution particles: the two vessels',
         "x.fillStyle='rgba(120,180,230,.28)';x.fillRect(x0,y0,side,side);x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(x0,y0,side,side);",
         "U2.sc.liquid(x,x0,y0-Math.min(9,side*.1),side,side+Math.min(9,side*.1),y0,'rgba(120,180,230,.28)',true);U2.sc.glass(x,x0,y0-Math.min(9,side*.1),side,side+Math.min(9,side*.1),true,false,true);"),
    ],
    '9': [
        ('indicator tubes: the rack behind them',
         "x.fillStyle=css('--line');x.fillRect(pad*.5,h*.46,w-pad,6);",
         'U2.sc.shelf(x,pad*.5,w-pad*.5,h*.46,bot,0);'),
        ('indicator tubes: the glass',
         'x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(cx+tw/2,top);x.stroke();',
         'x.arc(cx,bot-tw/2,tw/2,Math.PI,0,true);x.lineTo(cx+tw/2,top);x.stroke();U2.sc.tubeLight(x,cx,tw,top,bot,top+(bot-top)*.25);'),
        ('indicator tubes: the shelf in front',
         "x.fillText((t.approx?'≈':'')+(t.calc?t.pH.toFixed(2):t.pH),cx,bot+31*sc)});",
         "x.fillText((t.approx?'≈':'')+(t.calc?t.pH.toFixed(2):t.pH),cx,bot+31*sc)});U2.sc.shelf(x,pad*.5,w-pad*.5,h*.46,bot,1,T.map((t,i)=>pad+gap*(i+.5)),tw);"),
    ],
    '10': [
        ('two blocks: the insulation',
         "x.setLineDash([5,4]);x.strokeStyle=css('--muted');x.lineWidth=1.5;x.strokeRect(x0-10,yt-26,tot+20,bh+26+fs+16);x.setLineDash([]);\n      x.fillStyle=css('--muted');x.font=F(fs-2,600);x.textAlign='left';x.textBaseline='bottom';x.fillText('insulated',x0-8,yt-28)}",
         "U2.sc.foamBox(x,x0-10,yt-26,tot+20,bh+26+fs+16);\n      x.fillStyle=css('--muted');x.font=F(fs-2,600);x.textAlign='left';x.textBaseline='bottom';x.fillText('insulated',x0-15,Math.max(fs,yt-35))}"),
        ('two blocks: the blocks',
         "x.fillStyle=U10.tcol(T,15,85);x.fillRect(bx,yt,bw,bh);\n      x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(bx,yt,bw,bh);",
         'U2.sc.block(x,bx,yt,bw,bh,U10.tcol(T,15,85),.1);\n      '),
        ('air conditioner: the house',
         "x.strokeStyle=css('--ink');x.lineWidth=2;x.strokeRect(hx,hy,hw,hh);x.beginPath();x.moveTo(hx-8,hy);x.lineTo(hx+hw/2,hy-h*.2);x.lineTo(hx+hw+8,hy);x.stroke();",
         "U2.sc.house(x,hx,hy,hw,hh,h*.2);x.strokeStyle=css('--ink');x.lineWidth=2;"),
        ('air conditioner: the outdoor unit',
         "x.fillStyle=css('--paper');x.fillRect(ux,uy,uw,uh);x.strokeRect(ux,uy,uw,uh);\n    x.beginPath();x.arc(ux+uw/2,uy+uh/2,Math.min(uw,uh)*.32,0,7);x.stroke();",
         'U2.sc.condenser(x,ux,uy,uw,uh);'),
        ('heat bench: the sample',
         "x.fillStyle=U10.tcol(Tf,0,100);x.globalAlpha=.85;x.fillRect(sx,sy,sw,sh2);x.globalAlpha=1;x.strokeStyle=css('--ink');x.lineWidth=1.5;x.strokeRect(sx,sy,sw,sh2);",
         "if(sp==='water'||sp==='ethanol')U2.sc.beaker(x,sx,sy-sh2*.22,sw,sh2*1.22,sy,U10.tcol(Tf,0,100));else U2.sc.block(x,sx,sy,sw,sh2,U10.tcol(Tf,0,100),.1);"),
    ],
    '11': [
        ('field: the two plates',
         "x.fillStyle=css('--neg');x.fillRect(a,h*.12,b-a,6*s);x.fillStyle=css('--pos');x.fillRect(a,h*.88-6*s,b-a,6*s);\n    if(!on){x.fillStyle=css('--line');x.fillRect(a,h*.12,b-a,6*s);x.fillRect(a,h*.88-6*s,b-a,6*s)}",
         "U2.sc.eplate(x,a,h*.12,b-a,6*s,on?css('--neg'):'',-1,0);U2.sc.eplate(x,a,h*.88-6*s,b-a,6*s,on?css('--pos'):'',1,h);"),
        ('field: the source in its lead block',
         "x.fillStyle=css('--neu');x.fillRect(w*.05,y0-h*.16,w*.08,h*.32);x.fillStyle=css('--sunk');x.fillRect(w*.09,y0-3*s,w*.04,6*s);\n    x.fillStyle=css('--pos');x.beginPath();x.arc(w*.085,y0,5*s,0,7);x.fill();",
         'U2.sc.leadBlock(x,w*.05,y0-h*.16,w*.08,h*.32,y0,7*s,w*.085);'),
        ('field: the screen',
         "x.strokeStyle=css('--ink');x.lineWidth=3*s;x.beginPath();x.moveTo(sx,h*.1);x.lineTo(sx,h*.9);x.stroke();",
         'U2.sc.screen(x,sx,h*.1,h*.8,3*s);'),
        ('shields: the source in its lead block',
         "x.fillStyle=css('--neu');x.fillRect(src-w*.05,y0-h*.18,w*.06,h*.36);x.fillStyle=css('--pos');x.beginPath();x.arc(src-w*.02,y0,5*s,0,7);x.fill();",
         'U2.sc.leadBlock(x,src-w*.05,y0-h*.18,w*.06,h*.36,y0,7*s,src-w*.02,h*.13);'),
        ('shields: the shield',
         "x.fillStyle=css(sh===1?'--paper':sh===2?'--line':'--neu');x.strokeStyle=css('--ink');x.lineWidth=1;x.fillRect(shx-tw/2,h*.12,tw,h*.72);x.strokeRect(shx-tw/2,h*.12,tw,h*.72);",
         'U2.sc.shield(x,shx,h*.12,tw,h*.72,sh);'),
        ('shields: the detector',
         "x.fillStyle=css('--paper');x.strokeStyle=css('--ink');x.lineWidth=1.5;x.fillRect(det,y0-h*.2,w*.08,h*.4);x.strokeRect(det,y0-h*.2,w*.08,h*.4);",
         'U2.sc.counter(x,det,y0-h*.2,w*.08,h*.4);'),
        ('medicine: the patient',
         "x.fillStyle=css('--paper');x.strokeStyle=css('--muted');x.lineWidth=1.5;\n    x.beginPath();x.arc(bx,cy,bh*.42,0,7);x.fill();x.stroke();\n    x.beginPath();x.roundRect?x.roundRect(bx+bh*.5,cy-bh/2,bl,bh,bh*.35):x.rect(bx+bh*.5,cy-bh/2,bl,bh);x.fill();x.stroke();",
         'U2.sc.patient(x,bx,cy,bl,bh,w);'),
        ('medicine: the camera',
         "x.fillStyle=css('--ink');x.fillRect(bx+bh*.3,h*.08,bl+bh*.4,8*s);",
         'U2.sc.camera(x,bx+bh*.3,h*.08,bl+bh*.4,8*s,1);'),
        ('medicine: the second detector',
         "x.fillStyle=css('--ink');x.fillRect(bx+bh*.3,h*.95-4,bl+bh*.4,6*s);",
         'U2.sc.camera(x,bx+bh*.3,h*.95-4,bl+bh*.4,6*s,-1);'),
        ('medicine: the beam source',
         "x.fillStyle=css('--neu');x.fillRect(bx-bh*.3,h*.04,bh*.6,h*.14);",
         'U2.sc.beamHead(x,bx-bh*.3,h*.04,bh*.6,h*.14);'),
    ],
}
for _u, _l in PASS3.items():
    PATCHES[_u] = PATCHES.get(_u, []) + _l
# --- third pass: end ---
# --- fourth pass: begin ---
# 7.4: the bath stands on a hot plate (lit for the warm and hot baths) with the flask or the bulb held by a clamp on a
# stand, the tire is a wheel with its rim, spokes and valve, and the warning is the dashboard lamp. 8.5: the soap sketch's
# water, its curd of scum and the tails of the soap ions.
PASS4 = {
    '7': [
        ('bath: room for a hot plate and a stand',
         'const bx=w*.05,bw=w*.34,by=h*.3,bh=h*.58,wl=by+bh*.18;',
         'const bx=w*.05,bw=w*.34,by=h*.3,bh=h*.5,wl=by+bh*.18;\n    U2.sc.stand(x,bx+bw*.1,h*.06,by+bh+h*.075-7,bx-w*.035,bx+bw*.5);U2.sc.hotplate(x,bx-bw*.07,by+bh+1,bw*1.14,h*.075,Math.max(0,Math.min(1,(r.t-25)/40)));'),
        ('bath: the temperature under the hot plate',
         "x.fillText(r.t.toFixed(1)+NB+'°C',bx+bw,by+bh+3);",
         "x.fillText(r.t.toFixed(1)+NB+'°C',bx+bw,by+bh+h*.08+3);"),
        ('tire: the wheel',
         "x.fillStyle='#2b2f33';x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill();x.strokeStyle=mut;x.lineWidth=2;x.stroke();\n    x.strokeStyle=css('--line');x.lineWidth=1.5;x.beginPath();x.arc(cx,cy,R*.9,0,Math.PI*2);x.stroke();x.fillStyle='#8a939b';x.beginPath();x.arc(cx,cy,R*.55,0,Math.PI*2);x.fill();\n    x.fillStyle='#5f676e';x.beginPath();x.arc(cx,cy,R*.18,0,Math.PI*2);x.fill();\n    if(NIGHT[ti].f<=30){x.strokeStyle='rgba(235,245,255,.8)';x.lineWidth=2;for(let a=0;a<12;a++){const t=a/12*Math.PI*2;x.beginPath();x.moveTo(cx+Math.cos(t)*R*.8,cy+Math.sin(t)*R*.8);x.lineTo(cx+Math.cos(t)*R*.95,cy+Math.sin(t)*R*.95);x.stroke()}}",
         'U2.sc.wheel(x,cx,cy,R,NIGHT[ti].f<=30);'),
        ('tire: the warning lamp',
         "x.lineWidth=2.4;x.strokeStyle=lit?warnC:mut;x.globalAlpha=lit?1:.45;\n    x.beginPath();x.arc(wx,wy,wr,Math.PI*.15,Math.PI*.85,true);x.stroke();x.beginPath();x.moveTo(wx-wr*.95,wy+wr*.55);x.lineTo(wx+wr*.95,wy+wr*.55);x.stroke();\n    x.fillStyle=lit?warnC:mut;x.font=F(Math.max(12,wr*1.1),800);x.textAlign='center';x.textBaseline='middle';x.fillText('!',wx,wy-wr*.05);x.globalAlpha=1;",
         "U2.sc.tpms(x,wx,wy,wr,lit);x.textAlign='center';x.textBaseline='middle';"),
    ],
    '8': [
        ('soap scum: the water',
         "x.fillStyle=hard?'rgba(150,180,200,.22)':'rgba(120,180,230,.22)';x.fillRect(0,wl,w,h-wl);x.strokeStyle=css('--ink');x.lineWidth=1.2;x.beginPath();x.moveTo(0,wl);x.lineTo(w,wl);x.stroke();",
         'U2.sc.water(x,0,wl,w,h-wl,hard);'),
        ('soap scum: the solid',
         "x.globalAlpha=Math.min(1,(u-.6)/.4)*.5;x.fillStyle='#e9e4d6';x.beginPath();x.ellipse(cx,cy,(Math.max(...xs)-Math.min(...xs))/2+L0*1.1,(Math.max(...ys)-Math.min(...ys))/2+L0*.8,0,0,6.29);x.fill();x.globalAlpha=1",
         'U2.sc.scum(x,cx,cy,(Math.max(...xs)-Math.min(...xs))/2+L0*1.1,(Math.max(...ys)-Math.min(...ys))/2+L0*.8,Math.min(1,(u-.6)/.4))'),
        ("soap scum: a soap ion's tail, begun",
         "x.strokeStyle='#8a6a2a';x.lineWidth=2;x.beginPath();x.moveTo(px,py);",
         "x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(px,py);"),
        ("soap scum: a soap ion's tail, drawn",
         "}x.stroke();\n      x.beginPath();x.arc(px,py,5,0,6.29);x.fillStyle='#d64541';x.fill();",
         "}x.strokeStyle='#5c4313';x.lineWidth=3.6;x.stroke();x.strokeStyle='#c8a35a';x.lineWidth=1.8;x.stroke();x.lineJoin='miter';x.lineCap='butt';\n      x.beginPath();x.arc(px,py,5,0,6.29);x.fillStyle='#d64541';x.fill();"),
    ],
}
for _u, _l in PASS4.items():
    PATCHES[_u] = PATCHES.get(_u, []) + _l
# --- fourth pass: end ---
_hits = {}


def apply(unit, text):
    """text with the unit's declared replacements made."""
    for name, old, new in PATCHES.get(str(unit), []):
        n = text.count(old)
        if n > 1:
            raise SystemExit(f'patches: Unit {unit}, piece "{name}" is in one file {n} times; a piece must name one place')
        if n:
            text = text.replace(old, new)
            _hits[(str(unit), name)] = _hits.get((str(unit), name), 0) + 1
    return text


def check(unit):
    """Every declared piece of the unit was found in at least one file this run."""
    gone = [name for name, _, _ in PATCHES.get(str(unit), []) if not _hits.get((str(unit), name))]
    if gone:
        raise SystemExit(f'patches: Unit {unit} no longer has the piece(s) {gone}. Its code has changed: read patches.py against it.')
    return len(PATCHES.get(str(unit), []))


# The drawing finish in the reading (app.js): every drawing gets it with the flags in FIN_DEFAULT. c: a dot or ball gets a
# highlight and a darker edge (cLO-HI limits it to circles of that radius, in the drawing's own units); v: any other
# filled shape gets a soft light; s: a soft shadow under the shape; p: a card or box in a paper color with an outline
# gets a faint light, and a shadow when it stands alone; t: a tinted tile with an outline in its own color gets a light;
# l: a thick colored line gets a soft shadow. FIN changes that for one drawing. Key: lesson; then
# the figure (0 is the opener drawing, n the nth figure of the sections) and its flags, or 'off' for a drawing that is
# better flat. The drawing itself stays on the page as written: the light is laid over it when it comes into view.
FIN_DEFAULT = 'c v s p t l'
FIN = {
}


def fin(lesson, n, photo=False):
    """The attribute that marks figure n of a lesson for the drawing finish. A rendered picture gets none."""
    return '' if photo else f' data-fin="{FIN.get(lesson, {}).get(n, FIN_DEFAULT)}"'
