// Step 02: confirm that the page chem.js opens with its first argument "dark" is in the dark theme (scratch check).
const L=require(process.argv[2]+'/audits/lib');
(async()=>{for(const theme of ['light','dark']){const {browser,page}=await L.open({reduced:true,theme});
  const r=await page.evaluate(()=>({attr:document.documentElement.getAttribute('data-theme'),bg:getComputedStyle(document.body).backgroundColor,slide:getComputedStyle(document.documentElement).getPropertyValue('--slide').trim()}));
  console.log(`theme argument ${theme}: data-theme="${r.attr}", --slide ${r.slide}, body ${r.bg}`);await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
