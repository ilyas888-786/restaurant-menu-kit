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
/* v0.2.0 Menu pricing calculator */
(function(){var m=document.querySelector('main');if(!m)return;var c=document.createElement('div');c.className='card';
c.innerHTML='<h3>Menu pricing calculator</h3><div class="grid"><div><label>Ingredient cost per dish</label><input id="v2cost" type="number" min="0" step="0.01" placeholder="e.g. 4.50"></div><div><label>Target food-cost %</label><input id="v2pct" type="number" min="5" max="90" value="30"></div></div><button id="v2calc">Suggest price</button><div id="v2out"></div><p><small>Most restaurants aim for food cost around 28–35% of the menu price.</small></p>';
m.appendChild(c);
c.querySelector('#v2calc').onclick=function(){var cost=parseFloat(c.querySelector('#v2cost').value)||0,pct=parseFloat(c.querySelector('#v2pct').value)||30;
if(cost<=0){c.querySelector('#v2out').innerHTML='<p>Enter the ingredient cost first.</p>';return;}
var price=cost/(pct/100),rounded=Math.ceil(price*2)/2;
c.querySelector('#v2out').innerHTML='<div class="item">Suggested menu price: <span class="kpi">'+rounded.toFixed(2)+'</span><br>Exact price at '+pct+'% food cost: '+price.toFixed(2)+' · Gross profit per dish ≈ '+(rounded-cost).toFixed(2)+'</div>';};})();
