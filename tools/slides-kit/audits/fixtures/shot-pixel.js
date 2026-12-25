// The colour of a walk screenshot at the centre of an animation host: node shot-pixel.js <deck> <png> <slide> <frame> <hostId>
// Opens the deck at the walk's size (1920 x 1080) to find the host's centre on that frame, then reads that pixel of the PNG.
// Prints {"x", "y", "rgb": [r, g, b]} (audits/fixtures/run.py uses it for gap A).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [deck,png,s,f,id]=process.argv.slice(2);
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.goto('file://'+path.resolve(deck));await p.waitForFunction(()=>window.Deck&&Deck.slides.length>0);
  const c=await p.evaluate(([s,f,id])=>{Deck.go(s-1,f);const r=document.getElementById(id).getBoundingClientRect();return {x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)}},[+s,+f,id]);
  const data='data:image/png;base64,'+fs.readFileSync(png).toString('base64');
  const rgb=await p.evaluate(async([data,x,y])=>{const im=new Image();im.src=data;await im.decode();const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
    const g=cv.getContext('2d');g.drawImage(im,0,0);return [...g.getImageData(x,y,1,1).data.slice(0,3)]},[data,c.x,c.y]);
  console.log(JSON.stringify({x:c.x,y:c.y,rgb}));await b.close()})();
