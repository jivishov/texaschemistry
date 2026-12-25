// Theme tokens, EL colors and DOM contrast of the built deck, both themes, measured in Chromium.
// Text: every visible element with its own text, on the last frame of every slide: its color (times opacity) against the composited
// background of its ancestors. Shapes: every visible SVG shape (legend icons, word-card icons): fill and stroke against the background.
// Table borders: the cell border color against the cell background. usage: DECK=<html> OUT=<dir> node domcontrast.js > tokens.json
const L=require('/home/user/texaschemistry/tools/slides-kit/audits/lib');
(async()=>{const res={};
  for(const theme of ['light','dark']){const {browser,page}=await L.open({reduced:true,theme,viewport:{width:1920,height:1080}});await L.wait(page,300);
    const tok=await page.evaluate(()=>{const cs=getComputedStyle(document.documentElement),o={};
      for(const n of ['slide','card','card2','ink','muted','line','accent','warm','solvent','ppt','pbi2','temp','cat','an','e','metal','dplus','dminus'])o[n]=cs.getPropertyValue('--'+n).trim();
      let el=null;try{el=Object.assign({},EL)}catch(e){}
      const mix={head:Deck.mix(Deck.tok('an'),Deck.tok('card'),.82),chip:Deck.mix(Deck.tok('muted'),Deck.tok('card'),.9),panel:Deck.mix(Deck.tok('card'),Deck.tok('slide'),.5)};
      return {tok:o,el,mix}});
    const nS=await page.evaluate(()=>Deck.slides.length),text=[],shapes=[],borders=[];
    for(let s=0;s<nS;s++){const r=await page.evaluate(s=>{const S=Deck.slides[s];Deck.go(s,S.frames.length-1);
        const P=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const v=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return [v[0],v[1],v[2],v.length>3?v[3]:1]};
        const over=(top,bot)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1]};
        const bgOf=el=>{const chain=[];for(let e=el;e&&e.nodeType===1;e=e.parentElement)chain.push(e);let c=[255,255,255,1];
          const st=document.getElementById('stage');c=P(getComputedStyle(st).backgroundColor)||c;
          for(const e of chain.reverse()){if(e===document.documentElement||e===document.body)continue;const b=P(getComputedStyle(e).backgroundColor);if(b&&b[3]>0)c=over(b,c)}return c};
        const opa=el=>{let o=1;for(let e=el;e&&e.nodeType===1;e=e.parentElement)o*=+getComputedStyle(e).opacity;return o};
        const lum=c=>{const f=x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
        const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
        const hex=c=>'#'+c.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
        const vis=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none'&&opa(e)>.05&&!e.closest('.notes,script,style')};
        const T=[],SH=[],BO=[];
        for(const e of [...S.el.querySelectorAll('*'),...document.querySelectorAll('#foot *')]){if(!vis(e)||e.closest('svg'))continue;
          const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');if(!own)continue;
          const bg=bgOf(e),fg0=P(getComputedStyle(e).color),o=opa(e),fg=over([fg0[0],fg0[1],fg0[2],fg0[3]*o],bg);
          T.push({o:+o.toFixed(2),cls:(e.className&&e.className.baseVal==null?e.className:'')||e.tagName.toLowerCase(),txt:own.slice(0,40),px:parseFloat(getComputedStyle(e).fontSize),fg:hex(fg),bg:hex(bg),r:+cr(fg,bg).toFixed(2)})}
        for(const e of S.el.querySelectorAll('svg circle,svg rect,svg path,svg ellipse,svg polygon,svg line,svg polyline')){if(!vis(e))continue;const sv=e.closest('svg'),bg=bgOf(sv),cs=getComputedStyle(e);
          const f=P(cs.fill),k=cs.stroke!=='none'?P(cs.stroke):null;const rf=f&&f[3]>0?+cr(over(f,bg),bg).toFixed(2):0,rk=k&&k[3]>0&&parseFloat(cs.strokeWidth)>0?+cr(over(k,bg),bg).toFixed(2):0;
          SH.push({cls:(sv.parentElement&&sv.parentElement.className)||'',el:e.tagName,fill:f?hex(f):'none',stroke:k?hex(k):'none',bg:hex(bg),rf,rk,best:Math.max(rf,rk)})}
        for(const e of S.el.querySelectorAll('td,th')){if(!vis(e))continue;const cs=getComputedStyle(e),bg=bgOf(e);for(const side of ['Top','Bottom','Left','Right']){const w=parseFloat(cs['border'+side+'Width']);if(!w)continue;const b=P(cs['border'+side+'Color']);if(!b||b[3]===0||cs['border'+side+'Style']==='none')continue;
          BO.push({side,w,col:hex(b),bg:hex(bg),r:+cr(over(b,bg),bg).toFixed(2)})}}
        return {T,SH,BO}},s);
      r.T.forEach(x=>text.push(Object.assign({s:s+1},x)));r.SH.forEach(x=>shapes.push(Object.assign({s:s+1},x)));r.BO.forEach(x=>borders.push(Object.assign({s:s+1},x)))}
    res[theme]=Object.assign(tok,{text,shapes,borders});await browser.close()}
  console.log(JSON.stringify(res));process.exit(0)})();
