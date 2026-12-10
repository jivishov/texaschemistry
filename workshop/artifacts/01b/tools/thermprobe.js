// thermite scene on a 6.2 scratch deck: per key (start, move, form) the fit, room, box, atoms (pm and px) and each badge's
// one-third ratio and "not between" margin (facts.js badgeGaps, badgeBetween); badge discs as painted (layout instrument)
const KIT='/home/user/texaschemistry/tools/slides-kit';const L=require(KIT+'/audits/lib'),{instrument}=require(KIT+'/audits/layout'),F=require(KIT+'/parts/lessons/6-2/facts');
(async()=>{const {browser,page,errors}=await L.open({reduced:true,init:instrument});
 const list=await page.evaluate(()=>Deck.slides.map((S,i)=>{const h=S.el.querySelector('.sim[data-sim]');return {i,host:h.id,sim:h.dataset.sim,stage:S.frames[0].stage[0].s}}));
 const scenes=(process.env.SCENES||'thermite').split(','),out=[];
 for(const name of scenes)for(const key of F.KEYS){const x=list.find(r=>r.sim==='rxnTypes'&&r.stage===name+'/'+key);if(!x)continue;
  const v=await page.evaluate(([i,id])=>{Deck.go(i,0);const m=Deck.sims[id],B=m.host.__boxes||{shapes:[]};return {meta:m.meta(),discs:B.shapes.filter(s=>s.kind==='badge').map(s=>s.disc)}},[x.i,x.host]);
  const sc=v.meta.scene,o=sc.placed||{ox:0,oy:0},g=F.badgeGaps(sc,v.discs),b=F.badgeBetween(sc,v.discs);
  console.log(`${name}/${key}: fits ${v.meta.fits} room ${v.meta.room} box ${JSON.stringify(sc.placed&&sc.placed.box)} size ${sc.size} gap ${JSON.stringify(sc.gap)} ${sc.gap60?'gap60 '+JSON.stringify(sc.gap60):''} minDisc ${sc.minDisc}`);
  sc.atoms.forEach(a=>{const q=F.proj(a.pos,sc.view,sc.scale);console.log(`  atom ${a.name} ${a.el} pm [${a.pos.map(z=>Math.round(z*10)/10)}] px (${(o.ox+q[0]).toFixed(1)}, ${(o.oy+q[1]).toFixed(1)}) d ${a.px}`)});
  g.forEach((r,n)=>{const d=v.discs[n];out.push({stage:name+'/'+key,id:r.id,own:r.own,other:r.other,nearest:r.nearest,ratio:r.ratio,a:r.pass,margin:b[n].margin,pair:b[n].pair,b:b[n].pass,at:d?[+d.cx.toFixed(1),+d.cy.toFixed(1)]:null});
    console.log(`  badge ${r.id} at (${d?d.cx.toFixed(1):'-'}, ${d?d.cy.toFixed(1):'-'}): own ${r.own} other ${r.other} (${r.nearest}) ratio ${r.ratio} ${r.pass?'a-ok':'A-FAIL'}; not between margin ${b[n].margin} (${b[n].pair}) ${b[n].pass?'b-ok':'B-FAIL'}`)})}
 require('fs').writeFileSync(L.OUT+'/thermprobe.json',JSON.stringify(out,null,1));console.log('errors',errors.length,errors.slice(0,3));await browser.close()})();
