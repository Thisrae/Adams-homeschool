{
const CAT={sheet:['Sheet pan','#d4a843'],mex:['Mexican','#b0532f'],soup:['Soup','#6f7f52'],pasta:['Pasta','#9a6a6f'],asian:['Asian','#2f74a8'],spec:['Special','#7a6788'],left:['Leftovers','#a39a8c'],out:['Eating out','#5f8a82']};
const DAYS=[['Mon','Monday','sheet'],['Tue','Tuesday','mex'],['Wed','Wednesday','soup'],['Thu','Thursday','pasta'],['Fri','Friday','asian'],['Sat','Saturday','spec'],['Sun','Sunday','left']];
const SEC={M:'Meat to buy fresh',P:'Produce',D:'Dairy, eggs & deli',B:'Bread & tortillas',G:'Pasta, rice & grains',C:'Cans, jars & snacks',F:'Frozen',W:'Wine & broth'};
const FRIDGE='Move to the fridge the night before.';
const STORES=['Costco','Kroger','Publix'],SCOL={Costco:'#a8402a',Kroger:'#2f5f8f',Publix:'#5f7a3e'};
const M={
carn:{n:'Carnitas tacos',c:'mex',s:'Serious Eats',u:'https://www.seriouseats.com/recipes/2010/07/no-waste-tacos-de-carnitas-with-salsa-verde-recipe.html',f:'Shredded pork with its fat; salsa verde.',t:FRIDGE,h:'Broil the pork 4 inches from the heat about 6 minutes, stir, then 6 more until crisp. Warm the tortillas.',b:[['Corn tortillas',30,'ct','B'],['White onion',1,'','P'],['Cilantro',1,'bunch','P'],['Limes',3,'','P'],['Queso fresco',10,'oz','D'],['Black beans (side)',2,'cans','C']]},
asada:{n:'Carne asada street tacos',c:'mex',s:'Serious Eats',u:'https://www.seriouseats.com/recipes/2015/09/carne-asada-food-lab-recipe-kenji.html',f:'Skirt steak in its marinade; reserved salsa.',t:'Move to the fridge the day before, so it marinates as it thaws.',h:'Wipe off the marinade and sear over very high heat until charred and 110 in the center, 5 to 10 minutes. Rest 5 minutes and slice thin against the grain.',b:[['Corn tortillas',30,'ct','B'],['White onion',1,'','P'],['Cilantro',1,'bunch','P'],['Limes',4,'','P'],['Avocados',3,'','P'],['Pinto beans (side)',2,'cans','C']]},
tinga:{n:'Chicken tinga rice bowls',c:'mex',s:"America's Test Kitchen",u:'https://www.pbssocal.org/food-discovery/food/weekend-recipe-shredded-chicken-tacos-tinga-de-pollo',f:'Finished tinga.',t:FRIDGE,h:'Reheat the tinga and serve over rice with the toppings.',b:[['Basmati rice',3,'cups dry','G'],['Avocados',3,'','P'],['Cotija',8,'oz','D'],['Scallions',1,'bunch','P'],['Cilantro',1,'bunch','P'],['Limes',3,'','P'],['Black beans (side)',2,'cans','C']]},
beef:{n:'Ground beef tacos',c:'mex',s:'Alton Brown',u:'https://altonbrown.com/recipes/all-american-beef-taco/',f:'Cooked taco meat.',t:FRIDGE,h:'Reheat the meat; warm the shells and set out toppings.',b:[['Taco shells',24,'ct','B'],['Iceberg lettuce',1,'head','P'],['Roma tomatoes',4,'','P'],['Mexican-style shredded cheese',8,'oz','D'],['Pickled jalapeños',1,'jar','C'],['Cilantro',1,'bunch','P']]},
spag:{n:'Spaghetti & meat sauce',c:'pasta',s:"Rae's family recipe",f:'Meat sauce.',t:FRIDGE,h:'Reheat the sauce while the spaghetti boils. Salad and garlic bread on the side.',b:[['Spaghetti',2,'lb','G'],['Parmesan',4,'oz','D'],['Romaine hearts',3,'','P'],['French bread',1,'loaf','B']]},
lasag:{n:"Lindsay's lasagna",c:'pasta',s:'Lindsay Woodward',f:'Assembled 9x13, unbaked, wrapped in foil.',t:'Move to the fridge a full day ahead (24 hours to thaw).',h:'Bake covered at 350 until the center is hot, about 60 to 75 minutes from the fridge. Uncover and bake 15 more. Salad and bread on the side.',b:[['Romaine hearts',3,'','P'],['French bread',1,'loaf','B']]},
ziti:{n:'Baked ziti',c:'pasta',s:'Southern Living',u:'https://www.southernliving.com/baked-ziti-8412072',f:"Meat sauce, 8 servings' worth.",t:FRIDGE,h:'Boil the ziti, layer with the sauce and cheese, and bake as the recipe says. Check the cheese amounts on the recipe page.',b:[['Ziti',2,'lb','G'],['Mozzarella',16,'oz','D'],['Ricotta',15,'oz','D'],['Parmesan',4,'oz','D'],['Broccoli (side)',2,'crowns','P']]},
alf:{n:'Chicken Alfredo casserole',c:'pasta',s:'Southern Living',u:'https://www.southernliving.com/recipes/creamy-chicken-alfredo-casserole-recipe',f:'Assembled 9x13, unbaked; cheese bagged on the side.',t:'Move to the fridge the night before; it needs a full thaw.',h:'Bake covered at 375 until hot in the center (longer than the recipe, since it starts cold), then add the cheese for 5 minutes. Top with basil and paprika.',b:[['Fresh basil',1,'pack','P'],['Broccoli (side)',2,'crowns','P']]},
frice:{n:'Chicken fried rice',c:'asian',s:'Valerie Bertinelli',u:'https://www.foodnetwork.com/recipes/valerie-bertinelli/chicken-fried-rice-7085666',f:'Cubed chicken and cooked rice, bagged separately.',t:FRIDGE,h:'Stir-fry the carrots, ginger and garlic, add the rice, peas and scallions and let it crisp, then the eggs and chicken. About 20 minutes.',b:[['Carrots',4,'','P'],['Fresh ginger',1,'knob','P'],['Scallions',2,'bunch','P'],['Eggs',4,'','D'],['Frozen peas',2,'cups','F'],['Edamame (side)',1,'bag','F']]},
bibim:{n:'Bibimbap',c:'asian',s:'Serious Eats',u:'https://www.seriouseats.com/bibimbap-recipe-7094731',f:'Sliced flank steak in its marinade.',t:FRIDGE,h:'Cook the rice and vegetables (a good job for a helper), sear the beef in a hot skillet, fry the eggs, and build the bowls.',b:[['Basmati rice',4,'cups dry','G'],['Fresh spinach',20,'oz','P'],['Bean sprouts',14,'oz','P'],['Carrots',4,'','P'],['Zucchini',2,'','P'],['Shiitake mushrooms',14,'oz','P'],['Eggs',8,'','D'],['Gochujang',1,'tub','C']]},
eggroll:{n:'Egg roll bowls',c:'asian',s:'Ree Drummond',u:'https://www.foodnetwork.com/recipes/ree-drummond/egg-roll-bowls-13623713',f:'Nothing frozen: made fresh this winter.',t:'',h:'Start the rice. Brown the ground pork with ginger and garlic, stir in the sauce, then the slaw until just wilted. Serve over rice with scallions and wonton strips. About 25 minutes.',b:[['Ground pork, fresh',2,'lb','M'],['Fresh ginger',1,'knob','P'],['Tri-color slaw mix',2,'10-oz bags','P'],['Basmati rice',3,'cups dry','G'],['Scallions',1,'bunch','P'],['Wonton strips',1,'bag','C']]},
ramen:{n:'Chicken ramen',c:'asian',s:'Food Network Kitchen',u:'https://www.foodnetwork.com/recipes/food-network-kitchen/ramen-with-charred-pork-7442635',f:'Nothing frozen: made fresh this winter.',t:'',h:'Simmer the store broth with sliced ginger, smashed garlic, soy sauce and the scallion whites for 20 to 30 minutes, then strain. Shred the rotisserie chicken and warm it in the broth. Boil eggs 6 1/2 minutes, cook the noodles, and wilt the spinach in the broth. About 45 minutes.',b:[['Rotisserie chicken',1,'','M'],['Low-sodium chicken broth',3,'32-oz cartons','W'],['Fresh ginger',1,'knob','P'],['Fresh ramen noodles',3,'lb','G'],['Baby spinach',10,'oz','P'],['Eggs',4,'','D'],['Scallions',1,'bunch','P']]},
chili:{n:"Rae's chili",c:'soup',s:"Rae's family recipe",f:'Finished chili.',t:'Fridge the night before, or reheat from frozen in a covered pot.',h:'Reheat and set out the toppings: chips, cheese, cilantro, sliced shallots and jalapeños.',b:[['Tortilla chips',1,'bag','C'],['Cilantro',1,'bunch','P'],['Shredded cheddar',8,'oz','D'],['Shallots',2,'','P'],['Jalapeños',2,'','P']]},
chix:{n:'Creamy chicken soup',c:'soup',s:'The Cookie Rookie',u:'https://www.thecookierookie.com/chicken-soup/',f:'Finished soup.',t:FRIDGE,h:'Reheat gently and stir in a splash of cream.',b:[['Heavy cream',1,'half-pint','D'],['Crusty bread',1,'loaf','B'],['Bagged salad (side)',1,'bag','P']]},
zuppa:{n:'Zuppa toscana',c:'soup',s:'Food Network Kitchen',u:'https://www.foodnetwork.com/recipes/food-network-kitchen/copycat-zuppa-toscana-5565099',f:'Onion-and-broth base; bacon and sausage bagged together.',t:FRIDGE,h:'Simmer the potatoes in the base 12 to 15 minutes, add the kale, cream, bacon and sausage for 5 minutes, then the vinegar.',b:[['Russet potatoes',2.5,'lb','P'],['Curly kale',1,'large bunch','P'],['Heavy cream',1,'half-pint','D'],['Crusty bread',1,'loaf','B']]},
tts:{n:'Turkey taco soup',c:'soup',s:"Rae's family recipe",f:'Finished soup.',t:'Fridge the night before, or reheat from frozen in a covered pot.',h:'Reheat and top with chips, cheese, avocado and sour cream.',b:[['Tortilla chips',1,'bag','C'],['Avocados',2,'','P'],['Shredded cheddar',8,'oz','D'],['Sour cream',16,'oz','D']]},
lemon:{n:'Lemon-thyme chicken & potatoes',c:'sheet',s:'Ree Drummond',u:'https://www.foodnetwork.com/recipes/ree-drummond/lemon-thyme-sheet-pan-chicken-and-potatoes-12252918',f:'9 thighs in the lemon-thyme marinade.',t:FRIDGE,h:'Oven to 425. Spread thighs, potatoes, onion and lemon wedges on two pans, toss with the marinade, skin up, roast 45 to 50 minutes to 165. Finish with parsley.',b:[['Red potatoes',3,'lb','P'],['Red onion',2,'','P'],['Lemons',2,'','P'],['Parsley',1,'bunch','P'],['Bagged salad (side)',1,'bag','P']]},
greek:{n:'Greek sheet pan chicken',c:'sheet',s:'Food Network Kitchen',u:'https://www.foodnetwork.com/recipes/food-network-kitchen/greek-sheet-pan-chicken-22117700',f:'9 thighs in lemon, oregano and paprika.',t:FRIDGE,h:'Oven to 450. Toss the vegetables with lemon, oil and spices, top with the chicken, bake 40 to 45 minutes to 165. Spoon the feta-cucumber topping over.',b:[['Yukon gold potatoes',2.5,'lb','P'],['Cherry tomatoes',12,'oz','P'],['Orange bell peppers',3,'','P'],['Red onion',2,'','P'],['Lemons',3,'','P'],['Persian cucumbers',3,'','P'],['Fresh dill',1,'bunch','P'],['Feta',9,'oz','D'],['Tzatziki',16,'oz','D'],['Kalamata olives',1,'jar','C'],['Pita',2,'packs','B']]},
saus:{n:'Roasted sausages & peppers',c:'sheet',s:'Ina Garten',u:'https://www.thatskinnychickcanbake.com/sheet-pan-sausage-and-peppers/',f:'Raw sausage links.',t:FRIDGE,h:'Oven to 400. Roast the vegetables and sausages on separate pans 20 minutes, combine, add tomatoes and a splash of white wine, roast 25 to 30 more. Top with basil and Parmesan.',b:[['Yellow onions',2,'large','P'],['Bell peppers',4,'','P'],['Poblano peppers',2,'','P'],['Grape tomatoes',1,'pint','P'],['Fresh basil',1,'pack','P'],['Parmesan',4,'oz','D'],['Hoagie rolls (optional)',8,'ct','B']]},
pork:{n:'Honey mustard pork tenderloin',c:'sheet',s:'Jo Cooks',u:'https://www.jocooks.com/recipes/honey-mustard-pork-tenderloin/',f:'Tenderloins coated in the sauce.',t:FRIDGE,h:'Oven to 450. Green beans down the middle, potatoes on the sides, pork on the beans. Bake 25 to 30 minutes to 145, rest 15 and slice.',b:[['Baby potatoes',3,'lb','P'],['Green beans',1.5,'lb','P']]},
burg:{n:'Hamburgers',c:'spec',s:'Family favorite',f:'Patties.',t:FRIDGE,h:'Grill or griddle the patties; fries in the oven.',b:[['Hamburger buns',8,'ct','B'],['Green leaf lettuce',1,'head','P'],['Tomatoes',2,'','P'],['Red onion',1,'','P'],['Sliced cheese',8,'slices','D'],['Frozen fries',2,'lb','F']]},
pizza:{n:'Pizza night',c:'spec',s:"Brad's Dough Guy dough",u:'https://doughguy.co/pages/dough',f:'Dough plan still with Brad.',t:'Brad mixes the dough 3 days ahead (3-day cold ferment).',h:'Bake four 16-inch pies. Salad on the side.',b:[['Mozzarella (low-moisture)',2,'lb','D'],['Crushed tomatoes',1,'28-oz can','C'],['Pepperoni',6,'oz','D'],['Salad kit (side)',2,'bags','P']]},
steak:{n:'Steak night',c:'spec',s:'Family favorite',f:'Nothing: steaks are bought fresh, not frozen.',t:'No thawing. Buy the steaks fresh at Costco this week.',h:'Grill the steaks; baked potatoes and roasted asparagus.',b:[['Steaks, fresh from Costco',4,'lb','M'],['Baking potatoes',8,'','P'],['Asparagus',2,'bunches','P'],['Sour cream',8,'oz','D']]},
bourg:{n:'Beef bourguignon',c:'spec',s:'Cafe Delites',u:'https://cafedelites.com/beef-bourguignon/',f:'Seared beef, bacon, carrot, onion and garlic. No pearl onions in the bag: add them tonight.',t:'Move to the fridge the night before. Allow 2 to 3 hours in the oven, or 8 on low in the slow cooker.',h:'Add flour, wine, stock, tomato paste, bouillon, herbs and about 12 frozen pearl onions; braise at 350 for 2 to 3 hours. Saute the mushrooms in butter and stir in. Serve over mashed potatoes with crusty bread.',b:[['Frozen pearl onions',1,'bag','F'],['Mushrooms',1,'lb','P'],['Fresh thyme',1,'pack','P'],['Parsley',1,'bunch','P'],['Yukon gold potatoes (mash)',4,'lb','P'],['Crusty bread',1,'loaf','B'],['Dry red wine',1,'bottle','W'],['Beef stock',1,'32-oz carton','W']]},
left:{n:'Leftovers',c:'left',s:'',f:'',t:'',h:'Clean out the fridge, or lunch-for-dinner.',b:[]},
out:{n:'Eating out',c:'out',s:'',f:'',t:'',h:'No cooking tonight. The freezer meal stays in the freezer for another night.',b:[]}
};
const ORDER={sheet:['lemon','greek','saus','pork'],mex:['carn','asada','tinga','beef'],soup:['chili','chix','zuppa','tts'],pasta:['spag','lasag','ziti','alf'],asian:['frice','bibim','left','ramen'],spec:['burg','pizza','steak','bourg']};
const defTpl=()=>[0,1,2,3].map(w=>DAYS.map(d=>d[2]==='left'?'left':ORDER[d[2]][w]));
const fresh=()=>({start:'2026-12-21',tpl:defTpl(),ov:{},chk:{},store:'Costco',st:{},was:{}});
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const md=d=>(d.getMonth()+1)+'/'+d.getDate();
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const long=d=>MON[d.getMonth()]+' '+d.getDate();

function clean(x){
  const s=fresh(); if(!x||typeof x!=='object')return s;
  if(typeof x.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.start))s.start=x.start;
  if(Array.isArray(x.tpl)&&x.tpl.length===4&&x.tpl.every(r=>Array.isArray(r)&&r.length===7&&r.every(id=>M[id])))s.tpl=x.tpl.map(r=>r.slice());
  if(x.ov&&typeof x.ov==='object')for(const k in x.ov){const i=+k;if(i>=0&&i<12&&x.ov[k]&&typeof x.ov[k]==='object'){const o={};for(const d in x.ov[k]){if(+d>=0&&+d<7&&M[x.ov[k][d]])o[d]=x.ov[k][d]}s.ov[i]=o}}
  if(x.chk&&typeof x.chk==='object')for(const k in x.chk){if(+k>=0&&+k<12&&Array.isArray(x.chk[k]))s.chk[+k]=x.chk[k].filter(v=>typeof v==='string')}
  s.tpl=s.tpl.map(r=>r.map(id=>id==='eggroll'?'left':id));
  for(const i in s.ov)for(const d in s.ov[i])if(s.ov[i][d]==='eggroll')s.ov[i][d]='left';
  if(STORES.includes(x.store))s.store=x.store;
  if(x.st&&typeof x.st==='object')for(const k in x.st){if(k.length<200&&STORES.includes(x.st[k]))s.st[k]=x.st[k]}
  if(x.was&&typeof x.was==='object')for(const k in x.was){if(/^\d+-\d$/.test(k)&&M[x.was[k]]&&x.was[k]!=='out')s.was[k]=x.was[k]==='eggroll'?'left':x.was[k]}
  return s;
}
let S; try{S=clean(JSON.parse(localStorage.getItem('rae-meal-board')||'null'))}catch(e){S=fresh()}
let cur=0, view='week', swap=null, ref=null, wTimer=null, writing=false, again=false, dirty=false;

const storeOf=e=>S.st[e.key]||'';
const eff=(i,d)=>(S.ov[i]&&S.ov[i][d])||S.tpl[i%4][d];
const monday=i=>add(pd(S.start),7*i);
function todayWeek(){const t=new Date();t.setHours(0,0,0,0);const wd=t.getDay();const n=Math.floor((t-pd(S.start))/864e5/7)+((wd===5||wd===6)?1:0);return Math.max(0,Math.min(11,n))}
function renderTonight(){
  const t=new Date();t.setHours(0,0,0,0);const days=Math.round((t-pd(S.start))/864e5);
  let i=Math.floor(days/7),k=((days%7)+7)%7,pre=false;
  if(days<0){i=0;k=0;pre=true}
  if(i>11){$('tonight').innerHTML='<div><p class="k">Winter rotation</p><h2>All 12 weeks are done. Time for the spring board.</h2></div>';return}
  const x=M[eff(i,k)];const ni=k===6?i+1:i,nk=(k+1)%7;const nx=ni<12?M[eff(ni,nk)]:null;
  const steps=(x.h||'').split(/(?<=\.)\s+/).filter(Boolean);
  const day=pre?'First dinner, '+DAYS[0][1]+' '+long(pd(S.start)):'Tonight, '+DAYS[k][1]+' '+long(t);
  $('tonight').innerHTML='<div><p class="k">'+esc(day)+' · '+CAT[x.c][0]+'</p><h2>'+esc(x.n)+'</h2>'+(x.c==='left'||x.c==='out'?'<p>'+esc(x.h)+'</p>':'<ol>'+steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>')+'</div>'+
   (pre?'<div class="tm"><p class="k">Before then</p><b>'+esc(x.n)+'</b>'+esc(x.t||'')+'</div>':(nx&&nx.t?'<div class="tm"><p class="k">Before bed: for tomorrow</p><b>'+esc(nx.n)+'</b>'+esc(nx.t)+'</div>':'<div class="tm"><p class="k">Before bed</p><b>Nothing to pull tonight</b>Tomorrow is '+esc(nx?nx.n.toLowerCase():'open')+'.</div>'));
}

function save(){
  try{localStorage.setItem('rae-meal-board',JSON.stringify(S))}catch(e){}
  if(!ref)return; dirty=true; clearTimeout(wTimer); wTimer=setTimeout(push,700);
}
async function push(){
  if(writing){again=true;return}
  writing=true; dirty=false;
  try{await ref.set({state:JSON.parse(JSON.stringify(S))});$('status').textContent='Saved. Your dinner plan strip and the girls\' cooking cards follow along.'}
  catch(e){$('status').textContent='Saved on this device only (shared save failed).'}
  writing=false; if(again){again=false;push()}
}

function tagH(c){return '<span class="tag" style="background:'+CAT[c][1]+'33">'+CAT[c][0]+'</span>'}

function renderWeek(){
  const m=monday(cur), r=cur%4, cyc=Math.floor(cur/4)+1;
  $('wklabel').textContent='Week of '+long(m);
  $('wksub').textContent='Rotation week '+(r+1)+' · time '+cyc+' of 3 · '+long(m)+' to '+long(add(m,6));
  $('prev').disabled=cur===0;$('next').disabled=cur===11;
  $('days').innerHTML=DAYS.map((d,k)=>{
    const id=eff(cur,k),x=M[id],moved=S.ov[cur]&&S.ov[cur][k]&&S.ov[cur][k]!==S.tpl[r][k]&&id!=='out';
    const isT=swap&&swap.ctx==='week'&&!(swap.d===k);
    return '<div class="day'+(isT?' target':'')+'" data-d="'+k+'"><div class="dn">'+d[0]+'<small>'+md(add(m,k))+'</small></div>'+
      '<button class="meal'+(moved?' moved':'')+'" data-open="'+k+'">'+tagH(x.c)+'<div class="nm">'+esc(x.n)+'</div>'+(x.t?'<div class="th">'+(k===0?'Sun':DAYS[k-1][0])+' night: '+esc(x.t.replace(/^Move to the fridge the night before\.$/,'move to the fridge.'))+'</div>':'')+'</button>'+
      '<button class="sw" data-sw="'+k+'" aria-label="Drag or tap to swap '+esc(x.n)+' with another day">⇅</button></div>';
  }).join('');
  $('ghead').textContent=(new Date().getDay()>=5||new Date().getDay()===0)&&cur===todayWeek()?'Friday shop for the week of '+long(m):'Produce & sides for this week';
  renderList();
}
function items(i){
  const map=new Map();
  for(let k=0;k<7;k++){const x=M[eff(i,k)];for(const[n,q,u,s]of x.b){const key=n+'|'+u;const e=map.get(key)||{key,n,q:0,u,s,fr:[]};e.q+=q;const lab=x.n+' ('+DAYS[k][0]+')';if(!e.fr.includes(lab))e.fr.push(lab);map.set(key,e)}}
  return [...map.values()];
}
const qty=e=>(Math.round(e.q*2)/2)+(e.u?' '+e.u:'');
function renderList(){
  const its=items(cur),ck=new Set(S.chk[cur]||[]);
  $('list').innerHTML=['',...STORES].map(st=>{const mine=its.filter(e=>storeOf(e)===st);if(!mine.length)return'';
    const left=mine.filter(e=>!ck.has(e.key)).length;
    return '<div class="stc"><h3 class="sh"><span><i class="dot" style="background:'+(st?SCOL[st]:'var(--head)')+'"></i>'+(st||'No store picked yet')+'</span><small>'+left+' of '+mine.length+' left</small></h3>'+
      Object.keys(SEC).map(s=>{const g=mine.filter(e=>e.s===s).sort((a,b)=>a.n.localeCompare(b.n));if(!g.length)return'';
      return '<div class="sec"><h3>'+SEC[s]+'</h3>'+g.map(e=>'<div class="it'+(ck.has(e.key)?' done':'')+'"><label class="lt"><input type="checkbox" data-k="'+esc(e.key)+'"'+(ck.has(e.key)?' checked':'')+'><span class="t"><span class="q">'+esc(qty(e))+'</span> '+esc(e.n)+'<span class="fr">For '+esc(e.fr.join(', '))+'</span></span></label>'+
        '<select class="ist'+(st?'':' none')+'" data-st="'+esc(e.key)+'" aria-label="Store for '+esc(e.n)+'"><option value=""'+(st?'':' selected')+'>Select store</option>'+STORES.map(o=>'<option'+(o===st?' selected':'')+'>'+o+'</option>').join('')+'</select></div>').join('')+'</div>'}).join('')+'</div>'}).join('');
}
function renderBoard(){
  let h='<thead><tr><th class="wk">Week</th>'+DAYS.map(d=>'<th>'+d[1]+'<small>'+CAT[d[2]][0]+'</small></th>').join('')+'</tr></thead>';
  for(let w=0;w<4;w++){
    h+='<tbody class="b'+(w+1)+'"><tr class="band"><th colspan="8">Week '+(w+1)+'</th></tr><tr><td class="dates">'+[0,1,2].map(c=>md(monday(c*4+w))).join('<br>')+'</td>'+
      DAYS.map((d,k)=>{const x=M[S.tpl[w][k]];const isT=swap&&swap.ctx==='board'&&!(swap.w===w&&swap.d===k);
        return '<td class="'+(isT?'target':'')+'"><button class="cell" data-bw="'+w+'" data-bd="'+k+'">'+esc(x.n)+'<small>'+(x.c===d[2]?'':CAT[x.c][0])+'</small></button></td>'}).join('')+'</tr></tbody>';
  }
  $('board').innerHTML=h;
}
let mon=null,fd=null,lay='list';
try{lay=localStorage.getItem('rae-meal-lay')==='cal'?'cal':'list'}catch(e){}
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const dayIdx=dt=>Math.round((dt-pd(S.start))/864e5);
const dOf=n=>add(pd(S.start),n);
const inR=n=>n>=0&&n<84;
const mealAt=n=>eff(Math.floor(n/7),n%7);
function todayIdx(){const t=new Date();t.setHours(0,0,0,0);return Math.max(0,Math.min(83,dayIdx(t)))}
function isToday(dt){const t=new Date();t.setHours(0,0,0,0);return +dt===+t}
function movedAt(n){const i=Math.floor(n/7),k=n%7;return !!(S.ov[i]&&S.ov[i][k]&&S.ov[i][k]!==S.tpl[i%4][k]&&S.ov[i][k]!=='out')}
function wasOf(i,k){return S.was[i+'-'+k]||S.tpl[i%4][k]}
function skipDay(i,k){S.was[i+'-'+k]=eff(i,k);S.ov[i]=S.ov[i]||{};S.ov[i][k]='out';swap=null;save();render()}
function unskipDay(i,k){const p=wasOf(i,k);delete S.was[i+'-'+k];S.ov[i]=S.ov[i]||{};if(p===S.tpl[i%4][k])delete S.ov[i][k];else S.ov[i][k]=p;swap=null;save();render()}
const attr=n=>' data-i="'+Math.floor(n/7)+'" data-k="'+(n%7)+'"';
const tgtCls=n=>swap&&swap.ctx==='month'&&!(swap.i===Math.floor(n/7)&&swap.d===n%7)?' target':'';
const thawTxt=x=>x.t?'Night before: '+(x.t===FRIDGE?'move to the fridge.':x.t):'';
function monRange(){const a=pd(S.start),b=add(a,83);return[new Date(a.getFullYear(),a.getMonth(),1),new Date(b.getFullYear(),b.getMonth(),1)]}
function mbtn(n){const x=M[mealAt(n)];return '<button class="mmeal" style="background:'+CAT[x.c][1]+'22;border-color:'+CAT[x.c][1]+'" aria-label="'+esc(DAYS[n%7][1]+' '+long(dOf(n))+': '+x.n)+'">'+esc(x.n)+'<small>'+(movedAt(n)?'moved':CAT[x.c][0])+'</small></button>'}
function cell(n,cls,thaw,out){
  const dt=dOf(n),r=inR(n);
  let inner='<div class="dt">'+(cls?DAYS[n%7][0]+' '+md(dt):(dt.getDate()===1?MON[dt.getMonth()]+' ':'')+dt.getDate())+'</div>';
  if(r){inner+=mbtn(n);const x=M[mealAt(n)];if(thaw&&x.t)inner+='<div class="th2">'+esc(thawTxt(x))+'</div>'}
  return '<div class="mc'+(cls?' '+cls:'')+(r?' slot':'')+(out?' out':'')+(isToday(dt)?' today':'')+(r?tgtCls(n):'')+'"'+(r?attr(n):'')+'>'+inner+'</div>';
}
function lrow(n){const dt=dOf(n),x=M[mealAt(n)];
  return '<div class="lrow slot'+(isToday(dt)?' today':'')+tgtCls(n)+'"'+attr(n)+'><div class="dt">'+DAYS[n%7][0]+'<small>'+md(dt)+'</small></div><div>'+mbtn(n)+(x.t?'<span class="th2">'+esc(thawTxt(x))+'</span>':'')+'</div></div>'}
function renderSpan(){
  if(view==='board'||(view==='week'&&lay==='list'))return;
  if(fd===null)fd=todayIdx();
  let h='',lab='',pv=true,nx=true;
  $('spannote').style.display=(view==='day'&&lay==='list')?'none':'';
  if(view==='day'){
    const dt=dOf(fd),x=M[mealAt(fd)],w0=fd-fd%7;lab=DAYS[fd%7][1]+', '+long(dt);pv=fd>0;nx=fd<83;
    if(lay==='list'){
      const nn=fd<83?M[mealAt(fd+1)]:null,steps=(x.h||'').split(/(?<=\.)\s+/).filter(Boolean);
      h='<div class="dayd"><div class="dcard">'+tagH(x.c)+(isToday(dt)?' <span class="tag" style="background:var(--acc);color:#fff">Tonight</span>':'')+'<h2>'+esc(x.n)+'</h2>'+
        (x.s?'<p>'+(x.u?'<a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.s)+'</a>':esc(x.s))+'</p>':'')+
        (x.f?'<h3>In the freezer</h3><p>'+esc(x.f)+'</p>':'')+
        '<h3>Night of</h3>'+(x.c==='left'||x.c==='out'?'<p>'+esc(x.h)+'</p>':'<ol>'+steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>')+'<div class="acts"><button class="btn" id="dskip">'+(mealAt(fd)==='out'?'Put '+esc(M[wasOf(Math.floor(fd/7),fd%7)].n)+' back':'Remove: we\'re eating out')+'</button></div></div>'+
        '<div class="dcard"><h3 style="margin-top:0">Before bed: for tomorrow</h3><p>'+(nn?(nn.t?'<b>'+esc(nn.n)+'.</b> '+esc(nn.t):'Nothing to pull. Tomorrow is '+esc(nn.n.toLowerCase())+'.'):'Last night of the rotation.')+'</p>'+
        (x.b.length?'<h3>Buy for this meal</h3><ul>'+x.b.map(b=>'<li>'+esc(b[1]+(b[2]?' '+b[2]:''))+' '+esc(b[0])+'</li>').join('')+'</ul>':'')+'</div></div>';
    }else{
      h='<div class="cal one">'+cell(fd,'big',true)+'</div><h3 class="strip">The rest of this week: drag onto a day to swap</h3><div class="cal">'+[0,1,2,3,4,5,6].map(j=>cell(w0+j,'',false)).join('')+'</div>';
    }
  }else if(view==='week'){
    const w0=cur*7;lab='Week of '+long(dOf(w0));pv=cur>0;nx=cur<11;
    h='<div class="cal wkcal">'+[0,1,2,3,4,5,6].map(j=>cell(w0+j,'tall',true)).join('')+'</div>';
  }else{
    const[a,b]=monRange();
    if(!mon){const d=dOf(fd);mon=new Date(d.getFullYear(),d.getMonth(),1)}
    if(mon<a)mon=a;if(mon>b)mon=b;
    lab=MONL[mon.getMonth()]+' '+mon.getFullYear();pv=+mon>+a;nx=+mon<+b;
    const last=new Date(mon.getFullYear(),mon.getMonth()+1,0);
    if(lay==='cal'){
      const sw=pd(S.start).getDay();let dt=new Date(mon);while(dt.getDay()!==sw)dt=add(dt,-1);
      const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      h='<div class="cal">';for(let j=0;j<7;j++)h+='<div class="dh">'+WD[(sw+j)%7]+'</div>';
      for(let c=0;dt<=last||c%7!==0;c++,dt=add(dt,1)){const n=dayIdx(dt);
        h+=inR(n)?cell(n,'',false,dt.getMonth()!==mon.getMonth()):'<div class="mc out"><div class="dt">'+dt.getDate()+'</div></div>'}
      h+='</div>';
    }else{
      let wk=-1,open=false;h='<div class="mlist">';
      for(let dt=new Date(mon);dt<=last;dt=add(dt,1)){const n=dayIdx(dt);if(!inR(n))continue;
        const i=Math.floor(n/7);if(i!==wk){wk=i;h+='<h3>Week of '+long(dOf(i*7))+' · rotation week '+(i%4+1)+'</h3>';open=true}
        h+=lrow(n)}
      h+='</div>';if(!open)h='<p class="bnote">No freezer dinners planned this month.</p>';
    }
  }
  $('mlabel').textContent=lab;$('mprev').disabled=!pv;$('mnext').disabled=!nx;$('cal').innerHTML=h;
}
function swapAny(i1,k1,i2,k2){const a=eff(i1,k1),b=eff(i2,k2);S.ov[i1]=S.ov[i1]||{};S.ov[i2]=S.ov[i2]||{};S.ov[i1][k1]=b;S.ov[i2][k2]=a;swap=null;save();render()}
function render(){$('start').value=S.start;renderTonight();renderWeek();renderBoard();renderSpan();
  $('swapbar').classList.toggle('on',!!swap);
  if(swap)$('swaptxt').textContent='Tap another '+(swap.ctx==='week'?'day this week':swap.ctx==='month'?'day on the calendar':'spot on the board')+' to swap with '+M[swap.id].n;
}

function openSheet(id,ctx){
  const x=M[id];
  const ik=ctx&&ctx.ctx==='week'?[cur,ctx.d]:ctx&&ctx.ctx==='month'?[ctx.i,ctx.d]:null;
  $('sheet').innerHTML=tagH(x.c)+'<h2 id="sh-name">'+esc(x.n)+'</h2>'+
    (x.s?'<p>'+(x.u?'<a href="'+x.u+'" target="_blank" rel="noopener">'+esc(x.s)+'</a>':esc(x.s))+'</p>':'')+
    (x.f?'<h3>In the freezer</h3><p>'+esc(x.f)+'</p>':'')+
    (x.t?'<h3>Thaw</h3><p>'+esc(x.t)+'</p>':'')+
    '<h3>Night of</h3><p>'+esc(x.h)+'</p>'+
    (x.b.length?'<h3>Buy for this meal</h3><ul>'+x.b.map(b=>'<li>'+esc((b[1])+(b[2]?' '+b[2]:''))+' '+esc(b[0])+'</li>').join('')+'</ul>':'')+
    '<div class="acts">'+(ik?'<button class="btn'+(id==='out'?' pri':'')+'" id="sh-skip">'+(id==='out'?'Put '+esc(M[wasOf(ik[0],ik[1])].n)+' back':'Remove: we\'re eating out')+'</button>':'')+(ctx?'<button class="btn'+(id==='out'?'':' pri')+'" id="sh-swap">'+(ctx.ctx==='week'?'Swap with another day this week':ctx.ctx==='month'?'Swap with another day':'Swap with another spot')+'</button>':'')+'<button class="btn" id="sh-close">Close</button></div>';
  $('ov').classList.add('on');
  $('sh-close').onclick=closeSheet; $('sh-close').focus();
  if(ik)$('sh-skip').onclick=()=>{closeSheet();if(id==='out')unskipDay(ik[0],ik[1]);else skipDay(ik[0],ik[1])};
  if(ctx)$('sh-swap').onclick=()=>{swap=Object.assign({id},ctx);closeSheet();render()};
}
function closeSheet(){$('ov').classList.remove('on')}

function swapWeek(a,b){const x=eff(cur,a),y=eff(cur,b);S.ov[cur]=S.ov[cur]||{};S.ov[cur][a]=y;S.ov[cur][b]=x;swap=null;save();render()}
function swapBoard(w1,d1,w2,d2){const a=S.tpl[w1][d1];S.tpl[w1][d1]=S.tpl[w2][d2];S.tpl[w2][d2]=a;swap=null;save();render()}
function doSwapWeek(k){swapWeek(swap.d,k)}
function doSwapBoard(w,k){swapBoard(swap.w,swap.d,w,k)}

let D=null,P=null,T=null,noClick=false;
function srcOf(el){
  const row=el.closest('#days .day');
  if(row&&el.closest('[data-open],[data-sw]')){const d=+row.dataset.d;return{ctx:'week',d,el:row,id:eff(cur,d)}}
  const mc=el.closest('#cal .slot[data-i]');
  if(mc&&el.closest('.mmeal')){const i=+mc.dataset.i,d=+mc.dataset.k;return{ctx:'month',i,d,el:mc,id:eff(i,d)}}
  const c=el.closest('#board .cell');
  if(c){const w=+c.dataset.bw,d=+c.dataset.bd;return{ctx:'board',w,d,el:c.closest('td'),id:S.tpl[w][d]}}
  return null;
}
function tgtAt(x,y){
  const el=document.elementFromPoint(x,y);if(!el||!D)return null;
  if(D.ctx==='week'){const r=el.closest('#days .day');if(r&&+r.dataset.d!==D.d)return{el:r,d:+r.dataset.d}}
  else if(D.ctx==='month'){const c=el.closest('#cal .slot[data-i]');if(c){const i=+c.dataset.i,d=+c.dataset.k;if(!(i===D.i&&d===D.d))return{el:c,i,d}}}
  else{const td=el.closest('#board td');const c=td&&td.querySelector('.cell');if(c){const w=+c.dataset.bw,d=+c.dataset.bd;if(!(w===D.w&&d===D.d))return{el:td,w,d}}}
  return null;
}
function beginDrag(s,x,y){
  swap=null;$('swapbar').classList.remove('on');document.querySelectorAll('.target').forEach(e=>e.classList.remove('target'));
  D=Object.assign({},s,{x,y,t:null});
  s.el.classList.add('dragsrc');
  const g=document.createElement('div');g.className='ghost';g.textContent=M[s.id].n;document.body.appendChild(g);D.g=g;
  document.body.classList.add('dragging');
  try{if(navigator.vibrate)navigator.vibrate(15)}catch(e){}
  moveDrag(x,y);D.raf=requestAnimationFrame(autoScroll);
}
function moveDrag(x,y){
  D.x=x;D.y=y;D.g.style.left=x+'px';D.g.style.top=y+'px';
  const t=tgtAt(x,y);
  if(D.t&&(!t||t.el!==D.t.el))D.t.el.classList.remove('drop');
  if(t)t.el.classList.add('drop');
  D.t=t;
}
function autoScroll(){
  if(!D)return;const e=70,sp=12;
  if(D.y<e)window.scrollBy(0,-sp);else if(D.y>innerHeight-e)window.scrollBy(0,sp);
  if(D.ctx==='board'){const sc=document.querySelector('#v-board .scroll'),r=sc.getBoundingClientRect();if(D.x<r.left+e)sc.scrollLeft-=sp;else if(D.x>r.right-e)sc.scrollLeft+=sp}
  moveDrag(D.x,D.y);D.raf=requestAnimationFrame(autoScroll);
}
function endDrag(drop){
  if(!D)return;const d=D;D=null;cancelAnimationFrame(d.raf);d.g.remove();d.el.classList.remove('dragsrc');
  if(d.t)d.t.el.classList.remove('drop');document.body.classList.remove('dragging');
  noClick=true;setTimeout(()=>{noClick=false},400);
  if(drop&&d.t){if(d.ctx==='week')swapWeek(d.d,d.t.d);else if(d.ctx==='month')swapAny(d.i,d.d,d.t.i,d.t.d);else swapBoard(d.w,d.d,d.t.w,d.t.d)}
}
document.addEventListener('click',e=>{if(noClick){e.stopPropagation();e.preventDefault();noClick=false}},true);
document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  const s=srcOf(e.target);if(s)P={s,x:e.clientX,y:e.clientY};
});
document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  if(D){moveDrag(e.clientX,e.clientY);return}
  if(P&&Math.hypot(e.clientX-P.x,e.clientY-P.y)>6){const s=P.s;P=null;beginDrag(s,e.clientX,e.clientY)}
});
document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')return;P=null;if(D)endDrag(true)});
document.addEventListener('touchstart',e=>{
  if(T){clearTimeout(T.tm);T=null}
  if(e.touches.length!==1)return;
  const s=srcOf(e.target);if(!s)return;const p=e.touches[0];
  T={s,x:p.clientX,y:p.clientY,handle:!!e.target.closest('[data-sw]')};
  if(!T.handle)T.tm=setTimeout(()=>{if(T){const t=T;T=null;beginDrag(t.s,t.x,t.y)}},350);
},{passive:true});
document.addEventListener('touchmove',e=>{
  const p=e.touches[0];
  if(D){e.preventDefault();moveDrag(p.clientX,p.clientY);return}
  if(T){const m=Math.hypot(p.clientX-T.x,p.clientY-T.y);
    if(T.handle&&m>6){e.preventDefault();const s=T.s;T=null;beginDrag(s,p.clientX,p.clientY)}
    else if(!T.handle&&m>10){clearTimeout(T.tm);T=null}}
},{passive:false});
document.addEventListener('touchend',e=>{if(T){clearTimeout(T.tm);T=null}if(D){e.preventDefault();endDrag(true)}},{passive:false});
document.addEventListener('touchcancel',()=>{if(T){clearTimeout(T.tm);T=null}endDrag(false)});
document.addEventListener('contextmenu',e=>{if(D||T)e.preventDefault()});

$('days').addEventListener('click',e=>{
  const row=e.target.closest('.day');if(!row)return;const k=+row.dataset.d;
  if(swap&&swap.ctx==='week'){if(k!==swap.d)doSwapWeek(k);else{swap=null;render()}return}
  if(e.target.closest('[data-sw]')){swap={id:eff(cur,k),ctx:'week',d:k};render();return}
  if(e.target.closest('[data-open]'))openSheet(eff(cur,k),{ctx:'week',d:k});
});
$('board').addEventListener('click',e=>{
  const c=e.target.closest('.cell');if(!c)return;const w=+c.dataset.bw,k=+c.dataset.bd;
  if(swap&&swap.ctx==='board'){if(!(w===swap.w&&k===swap.d))doSwapBoard(w,k);else{swap=null;render()}return}
  openSheet(S.tpl[w][k],{ctx:'board',w,d:k});
});
$('cal').addEventListener('click',e=>{
  if(e.target.closest('#dskip')){const i=Math.floor(fd/7),k=fd%7;if(mealAt(fd)==='out')unskipDay(i,k);else skipDay(i,k);return}
  const c=e.target.closest('.slot[data-i]');if(!c)return;const i=+c.dataset.i,k=+c.dataset.k;
  if(swap&&swap.ctx==='month'){if(!(i===swap.i&&k===swap.d))swapAny(swap.i,swap.d,i,k);else{swap=null;render()}return}
  if(e.target.closest('.mmeal'))openSheet(eff(i,k),{ctx:'month',i,d:k});
});
function step(s){swap=null;
  if(view==='day')fd=Math.max(0,Math.min(83,fd+s));
  else if(view==='week'){cur=Math.max(0,Math.min(11,cur+s));fd=cur*7}
  else{mon=new Date(mon.getFullYear(),mon.getMonth()+s,1);fd=Math.max(0,Math.min(83,dayIdx(mon)))}
  render()}
$('mprev').onclick=()=>step(-1);$('mnext').onclick=()=>step(1);
$('list').addEventListener('change',e=>{
  if(e.target.dataset.st!==undefined){const key=e.target.dataset.st,v=e.target.value;if(v==='')delete S.st[key];else if(STORES.includes(v))S.st[key]=v;else return;save();renderList();return}
  const k=e.target.dataset.k;if(!k)return;const a=new Set(S.chk[cur]||[]);e.target.checked?a.add(k):a.delete(k);S.chk[cur]=[...a];
  save();renderList();
});
$('clear').onclick=()=>{S.chk[cur]=[];save();renderList()};
$('copy').onclick=async()=>{
  const its=items(cur),ck=new Set(S.chk[cur]||[]);
  const txt='Groceries, week of '+long(monday(cur))+'\n'+['',...STORES].map(st=>{const mine=its.filter(e=>storeOf(e)===st&&!ck.has(e.key));if(!mine.length)return'';
    return '\n'+(st?st.toUpperCase():'NO STORE PICKED YET')+'\n'+Object.keys(SEC).map(s=>{const g=mine.filter(e=>e.s===s);return g.length?SEC[s]+'\n'+g.map(e=>'- '+qty(e)+' '+e.n+' (for '+e.fr.join(', ')+')').join('\n')+'\n':''}).join('')}).join('');
  try{await navigator.clipboard.writeText(txt);$('copy').textContent='Copied'}catch(err){$('copy').textContent='Copy failed'}
  setTimeout(()=>$('copy').textContent='Copy list to send',1800);
};
$('prev').onclick=()=>{if(cur>0){cur--;fd=cur*7;swap=null;render()}};
$('next').onclick=()=>{if(cur<11){cur++;fd=cur*7;swap=null;render()}};
$('swapcancel').onclick=()=>{swap=null;render()};
$('reset').onclick=()=>{S.tpl=defTpl();S.ov={};swap=null;save();render()};
$('start').onchange=e=>{if(/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)){S.start=e.target.value;cur=todayWeek();fd=todayIdx();mon=null;save();render()}};
$('ov').addEventListener('click',e=>{if(e.target.id==='ov')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(D)endDrag(false);else if($('ov').classList.contains('on'))closeSheet();else if(swap){swap=null;render()}}});
function applyView(){
  const span=view==='day'||view==='month'||(view==='week'&&lay==='cal');
  $('v-week').style.display=view==='week'&&lay==='list'?'':'none';
  $('v-span').style.display=span?'block':'none';
  $('v-board').style.display=view==='board'?'block':'none';
  ['day','week','month','board'].forEach(t=>$('t-'+t).setAttribute('aria-selected',view===t));
  $('lay').hidden=view==='board';
  [...$('lay').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lay));
}
function setView(v){
  if(fd===null)fd=todayIdx();
  if(v==='week'&&view!=='week')cur=Math.floor(fd/7);
  if(v==='month'&&view!=='month'){const d=dOf(fd);mon=new Date(d.getFullYear(),d.getMonth(),1)}
  if(v==='day'&&view==='week'&&Math.floor(fd/7)!==cur)fd=cur*7;
  view=v;swap=null;applyView();render()}
$('lay').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lay=b.dataset.l;try{localStorage.setItem('rae-meal-lay',lay)}catch(err){}swap=null;applyView();render()};
['day','week','month','board'].forEach(t=>{$('t-'+t).onclick=()=>setView(t)});

cur=todayWeek();fd=todayIdx();applyView();render();

(async()=>{
  if(!window.claude||typeof window.claude.use!=='function')return;
  let db=null;try{db=await window.claude.use('db')}catch(e){}
  if(!db)return;
  try{ref=db.doc('plan/state')}catch(e){return}
  const t=setTimeout(()=>{$('status').textContent='Shared plan not reachable yet; showing this device\'s copy.'},10000);
  let first=true;
  ref.onSnapshot(snap=>{
    if(!snap.metadata.fromCache)clearTimeout(t);
    if(snap.metadata.hasPendingWrites||dirty||writing)return;
    if(snap.exists){const d=snap.data();if(d&&d.state){const was=JSON.stringify(S);S=clean(JSON.parse(JSON.stringify(d.state)));
      if(JSON.stringify(S)!==was){try{localStorage.setItem('rae-meal-board',JSON.stringify(S))}catch(e){}if(first)cur=todayWeek();render()}}
      $('status').textContent='Saved. Your dinner plan strip and the girls\' cooking cards follow along.'}
    else if(!snap.metadata.fromCache&&first){push()}
    if(!snap.metadata.fromCache)first=false;
  },err=>{clearTimeout(t);ref=null;$('status').textContent='Saved on this device only.'});
})();
}
