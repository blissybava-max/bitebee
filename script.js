const DISHES=[
 {id:1,name:'Classic Burger',cat:'Burgers',e:'🍔',p:149,r:4.9,d:'Fresh bun, cheese & patty.',b:'Bestseller'},
 {id:2,name:'Italian Pizza',cat:'Pizza',e:'🍕',p:249,r:4.8,d:'Rich cheese & herbs.',b:'Popular',g:1},
 {id:3,name:'Chicken Biryani',cat:'Biryani',e:'🍛',p:199,r:4.9,d:'Aromatic and flavourful.',b:'Chef’s pick',g:1},
 {id:4,name:'Chocolate Cake',cat:'Desserts',e:'🍰',p:129,r:4.7,d:'Rich chocolate delight.'},
 {id:5,name:'Cheese Burger',cat:'Burgers',e:'🍔',p:169,r:4.7,d:'Double cheese, extra juicy.'},
 {id:6,name:'Veg Biryani',cat:'Biryani',e:'🍚',p:169,r:4.6,d:'Garden veggies & saffron rice.'},
 {id:7,name:'Mint Lime Cooler',cat:'Drinks',e:'🥤',p:79,r:4.8,d:'Cool, zesty and fresh.',g:1},
 {id:8,name:'Margherita Pizza',cat:'Pizza',e:'🍕',p:219,r:4.6,d:'Basil, tomato & mozzarella.'}
];
[4,6,7,8].forEach(i=>DISHES.find(d=>d.id===i).v=1);
const CATS=[['Burgers','🍔','Juicy bites'],['Pizza','🍕','Cheesy love'],['Biryani','🍛','Indian magic'],['Desserts','🍰','Sweet treats'],['Drinks','🥤','Cool sips']];
const $=s=>document.querySelector(s); let cart={}, filter=null, query='', veg=false, coupon=false, likes=new Set();
function save(){try{localStorage.setItem('bb',JSON.stringify({cart,coupon}))}catch(e){}}
try{const s=JSON.parse(localStorage.getItem('bb')||'{}');cart=s.cart||{};coupon=!!s.coupon}catch(e){}

const slug=n=>n.toLowerCase().replace(/\W+/g,'-');
const pic=d=>`<img src="images/${slug(d.name)}.png" alt="${d.name}" loading="lazy" data-e="${d.e}" onerror="fb(this)">`;
function renderCats(){
  $('#cats').innerHTML=CATS.map(c=>`<button class="cat ${filter===c[0]?'on':''}" data-c="${c[0]}"><i><img src="images/cat-${slug(c[0])}.png" alt="" data-e="${c[1]}" onerror="fb(this)"></i><strong>${c[0]}</strong><span>${c[2]}</span></button>`).join('');
}
function renderPicks(){
  let list=DISHES.filter(d=>(!filter||d.cat===filter)&&(!query||(d.name+d.cat).toLowerCase().includes(query))&&(!veg||d.v));
  if(!filter&&!query&&!veg) list=list.slice(0,4);
  $('#menuSub').textContent=filter?`Showing ${filter.toLowerCase()} — tap a category again to clear.`:query?`Results for “${query}”.`:'Handpicked favourites you’ll love.';
  $('#picks').innerHTML=list.length?list.map(d=>`<article class="dish"><div class="pic"><i class="vd ${d.v?'v':'n'}" title="${d.v?'Veg':'Non-veg'}"></i>${pic(d)}${d.b?`<span class="badge ${d.g?'g':''}">${d.b}</span>`:''}<button class="heart" data-h="${d.id}" aria-pressed="${likes.has(d.id)}" aria-label="Save ${d.name}">${likes.has(d.id)?'♥':'♡'}</button></div><div class="info"><h3><span>${d.name}</span><small>★ ${d.r}</small></h3><p>${d.d}</p><div class="price">₹${d.p}<button class="add" data-a="${d.id}" aria-label="Add ${d.name} to basket">+</button></div></div></article>`).join(''):'<p class="empty">Nothing matched. Try “burger”, “pizza” or “cake”.</p>';
}
function renderCart(){
  const ids=Object.keys(cart); let total=0,n=0;
  $('#items').innerHTML=ids.length?ids.map(id=>{const d=DISHES.find(x=>x.id==id),q=cart[id];total+=d.p*q;n+=q;return `<div class="line-item"><span class="em">${pic(d)}</span><div><strong>${d.name}</strong><br><small>₹${d.p}</small><div class="qty"><button data-m="${id}" aria-label="Fewer">−</button>${q}<button data-p="${id}" aria-label="More">+</button></div></div><button data-x="${id}" aria-label="Remove ${d.name}">🗑️</button></div>`}).join(''):'<p class="empty">Your basket is empty.<br>Add something tasty from the menu.</p>';
  const disc=coupon?Math.round(total*.2):0, del=total&&total<399?30:0, pay='₹'+(total-disc+del);
  $('#sub').textContent='₹'+total; $('#discRow').hidden=!disc; $('#disc').textContent='−₹'+disc; $('#del').textContent=del?'₹'+del:'Free';
  $('#total').textContent=pay; $('#payAmt').textContent=pay; $('#count').textContent=n; save();
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),1800)}
function cartOpen(o){$('#basket').classList.toggle('open',o);$('#scrim').classList.toggle('open',o);$('#basket').setAttribute('aria-hidden',!o)}
function searchFood(q){query=q.trim().toLowerCase();filter=null;renderCats();renderPicks();$('#menu').scrollIntoView()}

document.addEventListener('click',e=>{
  const t=e.target.closest('button'); if(!t) return;
  if(t.dataset.c){filter=filter===t.dataset.c?null:t.dataset.c;query='';renderCats();renderPicks();$('#menu').scrollIntoView()}
  if(t.dataset.a){cart[t.dataset.a]=(cart[t.dataset.a]||0)+1;renderCart();toast(DISHES.find(d=>d.id==t.dataset.a).name+' added to basket')}
  if(t.dataset.p){cart[t.dataset.p]++;renderCart()}
  if(t.dataset.m){if(--cart[t.dataset.m]<1)delete cart[t.dataset.m];renderCart()}
  if(t.dataset.x){delete cart[t.dataset.x];renderCart()}
  if(t.dataset.h){const i=+t.dataset.h;likes.has(i)?likes.delete(i):likes.add(i);renderPicks()}
});
$('#openCart').onclick=()=>cartOpen(true);
$('#closeCart').onclick=$('#scrim').onclick=()=>cartOpen(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')cartOpen(false)});
$('#burger').onclick=()=>$('#nav').classList.toggle('show');
$('#nav').addEventListener('click',e=>{if(e.target.tagName==='A'){document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a===e.target));$('#nav').classList.remove('show')}});
$('#checkout').onclick=()=>{if(!Object.keys(cart).length)return toast('Add an item first.');cartOpen(false);$('#coForm').hidden=false;$('#coDone').hidden=true;$('#co').showModal()};
$('#coForm').onsubmit=e=>{e.preventDefault();$('#coName').textContent=$('#fName').value.split(' ')[0];cart={};coupon=false;$('#cmsg').textContent='';renderCart();e.target.reset();$('#coForm').hidden=true;$('#coDone').hidden=false};
$('#coClose').onclick=$('#coClose2').onclick=()=>$('#co').close();
$('#couponForm').onsubmit=e=>{e.preventDefault();coupon=$('#couponIn').value.trim().toUpperCase()==='BEE20';$('#cmsg').textContent=coupon?'BEE20 applied: 20% off.':'That code isn’t valid. Try BEE20.';renderCart()};
$('#vegOnly').onchange=e=>{veg=e.target.checked;renderPicks()};
$('#copyCode').onclick=()=>{try{navigator.clipboard.writeText('BEE20')}catch(e){}$('#couponIn').value='BEE20';toast('Code BEE20 copied');};
renderCats();renderPicks();renderCart();
