// synthetic decks through U2.run (the new branches): 2.2 (22 slides, 1.5 periods, "Deck: 23 slides"), 2.3 (1 period), 2.4 with 3 periods (bad)
process.chdir('/home/user/texaschemistry/tools/slides-kit');
const U2=require('/home/user/texaschemistry/tools/slides-kit/audits/xcheck-unit2.js');
const covers=(ref,o)=>{const ids=[...ref.matchAll(/(\d+)\.(\d+)\.(\d+)/g)].map(m=>m.slice(1).join('.'));return ids.includes(o)};
function deck(L,n,cut,secs,titlesEnd){const S=[];for(let i=1;i<=n;i++){const p=cut.findIndex(([a,b])=>i>=a&&i<=b)+1;
  S.push({n:i,id:'s'+i,title:'T'+i,period:p,ref:'Reading §'+secs[(i-1)%secs.length],checks:i<=8?1:0,notes:[{w:'text',t:''}]})}
  const RT=['Checkpoint routine','Checkpoint 1','Checkpoint 2','Checkpoint 3','Predictions and exit ticket','Rate your learning','Next'];
  RT.forEach((t,k)=>{S[n-RT.length+k].title=t;S[n-RT.length+k].checks=0});return S}
function go(name,d,S){const res=[];const ok=(n,p,i)=>res.push({n,pass:!!p,i:i===undefined?'':i});U2.run(d,S,ok,covers,{});
  console.log('== '+name);res.forEach(r=>console.log((r.pass?'  PASS  ':'  FAIL  ')+r.n+(r.pass?'':'  ['+r.i+']')))}
const B='../../unit2/blueprint.html';
const s22=['2.2.1','2.2.2','2.2.3','2.2.4','2.2.5'];
go('2.2 (22 slides)',{lesson:'2.2',blueprint:B,section:'l25',next:'case',objectives:s22,teks_rows:{'C.6(B)':s22},checks:8,periods:[[1,13],[14,22]]},deck('2.2',22,[[1,13],[14,22]],s22));
go('2.2 (23 slides: the deck line passes)',{lesson:'2.2',blueprint:B,section:'l25',next:'case',objectives:s22,teks_rows:{'C.6(B)':s22},checks:8,periods:[[1,13],[14,23]]},deck('2.2',23,[[1,13],[14,23]],s22));
const s23=['2.3.1','2.3.2','2.3.3'];
go('2.3 (1 period)',{lesson:'2.3',blueprint:B,section:'l25',next:'case',objectives:s23,teks_rows:{'C.6(D)':s23},checks:8,periods:[[1,21]]},deck('2.3',21,[[1,21]],s23));
go('2.3 (1 period, a slide marked period 2: must FAIL)',{lesson:'2.3',blueprint:B,section:'l25',next:'case',objectives:s23,teks_rows:{'C.6(D)':s23},checks:8,periods:[[1,21]]},deck('2.3',21,[[1,20],[21,21]],s23));
const s24=['2.4.1','2.4.2','2.4.3','2.4.4','2.4.5','2.4.6'];
go('2.4 (3 registry periods against map 2: split passes, map fails)',{lesson:'2.4',blueprint:B,section:'l25',next:'case',objectives:s24,teks_rows:{'C.6(C)':s24},checks:8,periods:[[1,9],[10,17],[18,25]]},deck('2.4',25,[[1,9],[10,17],[18,25]],s24));
go('2.4 (3 periods, a gap: must FAIL)',{lesson:'2.4',blueprint:B,section:'l25',next:'case',objectives:s24,teks_rows:{'C.6(C)':s24},checks:8,periods:[[1,9],[11,17],[18,25]]},deck('2.4',25,[[1,9],[10,17],[18,25]],s24));
const a=['2.5.1','2.5.2','2.5.3','2.5.4'],b=['2.5.5','2.5.6'];
go('2.5 (two matrix rows, chapter cells)',{lesson:'2.5',blueprint:B,section:'l25',next:'case',objectives:[...a,...b],teks_rows:{'C.6(E)':a,'C.5(B)':b},checks:8,periods:[[1,12],[13,23]]},deck('2.5',23,[[1,12],[13,23]],[...a,...b]));
go('2.5 (footers miss §2.5.6: row C.5(B) must FAIL)',{lesson:'2.5',blueprint:B,section:'l25',next:'case',objectives:[...a,...b],teks_rows:{'C.6(E)':a,'C.5(B)':b},checks:8,periods:[[1,12],[13,23]]},deck('2.5',23,[[1,12],[13,23]],[...a,'2.5.5']));
