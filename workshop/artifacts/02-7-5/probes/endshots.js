// end-state shots (reduced motion: plays at their end states, live stages as their snapshots) of chosen frames in one theme:
// DECK=... THEME=dark OUTD=dir FR="2.2,3.3,..." node endshots.js  -> JPEGs and list.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});await p.emulateMedia({reducedMotion:'reduce'});
await p.goto('file://'+process.env.DECK+'?theme='+process.env.THEME);await p.waitForFunction(()=>window.Deck&&Deck.slides.length);await p.waitForTimeout(400);
const list=[];for(const x of process.env.FR.split(',')){const [s,f]=x.split('.').map(Number);await p.evaluate(([s,f])=>Deck.go(s-1,f),[s,f]);await p.waitForTimeout(900);
 const fn=process.env.OUTD+'/'+process.env.THEME+'-s'+String(s).padStart(2,'0')+'f'+f+'.jpg';await p.screenshot({path:fn,type:'jpeg',quality:85});list.push({file:fn,cap:process.env.THEME+' '+s+'.'+f})}
fs.writeFileSync(process.env.OUTD+'/list-'+process.env.THEME+'.json',JSON.stringify(list));console.log(list.length);await b.close()})();
