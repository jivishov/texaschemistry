// Step 02: run the 6.3 chem.js with the deck opened in the dark theme (test-time wrapper, no part changed).
// usage (from tools/slides-kit): DECK=<deck> OUT=<folder> node <this file> <kit folder>
const path=require('path'),kit=process.argv[2];
const L=require(path.join(kit,'audits/lib'));const open=L.open;
L.open=async(opts={})=>{const r=await open(Object.assign({theme:'dark'},opts));console.log('theme of the page chem.js opened: '+await r.page.evaluate(()=>document.documentElement.dataset.theme));return r};
require(path.join(kit,'parts/lessons/6-3/chem.js'));
