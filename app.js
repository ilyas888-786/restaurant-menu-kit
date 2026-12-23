const $=id=>document.getElementById(id);
let M=JSON.parse(localStorage.getItem('menu-items')||'null')||[
{n:'Grilled Chicken',c:'Mains',p:18,d:'Char-grilled with herbs and seasonal vegetables',t:'Chef special'},
{n:'Garden Salad',c:'Starters',p:9,d:'Fresh greens, tomato, cucumber, house dressing',t:'Vegetarian'},
{n:'Spicy Noodles',c:'Mains',p:14,d:'Wok noodles with chili garlic sauce',t:'Spicy'},
{n:'Chocolate Cake',c:'Desserts',p:7,d:'Warm cake with vanilla cream',t:''}];
function render(){const q=$('q').value.toLowerCase();const cats=[...new Set(M.map(x=>x.c))];
 $('menu').innerHTML='<h2 style="color:#f3d27a">'+$('rname').value+'</h2>'+cats.map(c=>{
  const rows=M.filter(x=>x.c===c&&(x.n+' '+x.d).toLowerCase().includes(q));
  return rows.length?'<h3>'+c+'</h3>'+rows.map(x=>`<div class="item"><b>${x.n}</b> ${x.t?'<span class="tag">'+x.t+'</span>':''}<span style="float:right" class="kpi">$${x.p}</span><br>${x.d}</div>`).join(''):'';}).join('');}
function addDish(){const n=$('dname').value.trim();if(!n)return alert('Dish name required.');
 M.push({n,c:$('dcat').value||'Mains',p:+$('dprice').value||0,d:$('ddesc').value,t:$('dtag').value});
 localStorage.setItem('menu-items',JSON.stringify(M));render();}
$('q').addEventListener('input',render);$('rname').addEventListener('input',render);render();
