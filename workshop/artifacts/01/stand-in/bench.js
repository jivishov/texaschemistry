// renders every stage of the scratch page to PNG cells: node bench.js light|dark outdir
const fs=require('fs'),path=require('path'),E=require('./env');const K='/home/user/texaschemistry/tools/slides-kit/parts/';const R=p=>fs.readFileSync(K+p,'utf8');
const [,,theme='light',out='/tmp/w81/out',only]=process.argv;fs.mkdirSync(out,{recursive:true});
const html=R('shared/01-head.html').replace('</style>\n</head>',R('lessons/8-1/css.css')+'</style></head>')+R('shared/02-runtime.html')+R('shared/02b-shared.html')+R('lessons/8-1/sims.html')+R('lessons/8-1/scratch.html');
const BH={b10:62,b20:124,b11:106,b12:150,b21:168,b22:210};
function size(e){if(!e.classList)return {w:0,h:0};if(e.classList.contains('ptrow')){const c=[...e.classList].find(x=>BH[x]);return {w:1472,h:BH[c]}}
  if(e.classList.contains('sim')){const s=e.closest('.slide').className;if(/t-hook/.test(s))return {w:1472,h:498};if(/t-launch/.test(s))return {w:1472,h:480};if(/t-example/.test(s))return {w:835,h:687};if(/t-summary/.test(s))return {w:900,h:540};return {w:1472,h:687}}
  if(e.classList.contains('slide'))return {w:1600,h:828};return {w:100,h:40}}
module.exports={html,size,E};
if(require.main===module){const {w,errors}=E.make(html,{theme,size});
 setTimeout(()=>{const D=w.Deck,rep=[];D.slides.forEach((S,i)=>{const h=S.el.querySelector('.sim'),m=D.sims[h.id];D.go(i,0);const st=m.get();if(only&&!(h.dataset.sim+':'+st).startsWith(only))return;const me=m.meta(),c=me.cur||{},u=m.units();
   const cap=[...S.el.querySelectorAll('.simcap')].map(p=>p.textContent).join(' ');
   rep.push([h.dataset.sim,st,'font',m.minFont,'out',m.outText,'shape',c.minShape,'fits',c.fits,'units',u.length].join(' '));
   fs.writeFileSync(path.join(out,String(i+1).padStart(2,'0')+'-'+h.dataset.sim+'-'+st.replace('/','_')+'-'+theme+'.png'),h.querySelector('canvas').__nc.toBuffer('image/png'))});
   console.log(rep.join('\n'));console.log('errors',errors.length,errors.slice(0,4).join('\n'));process.exit(0)},600)}
