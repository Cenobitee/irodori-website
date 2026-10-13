const menu=window.IRODORI_MENU;
const $=s=>document.querySelector(s);let category='All',cart=[];try{const saved=JSON.parse(localStorage.getItem('irodori-cart')||'[]');if(Array.isArray(saved))cart=saved.filter(x=>menu.some(p=>p.id===x.id&&Number.isInteger(x.option)&&p.options[x.option])&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99)}catch{}
const money=n=>n==null?'Ask for price':'৳'+n.toLocaleString('en-BD');
let menuPage=0;
const pageSize=5;
function renderMenu(){
 const term=$('#search').value.toLowerCase().trim();
 let hint=document.querySelector('.category-hint');if(!hint){hint=document.createElement('p');hint.className='category-hint';hint.textContent='Choose a category to explore its varieties.';$('#menu-grid').before(hint)}hint.hidden=category!=='All'||!!term;
 $('#menu-grid').classList.toggle('varieties-grid',category!=='All'||!!term);
 if(category==='All'&&!term){
 const copy={Sushi:'Rolled rice, nori and your favourite fillings.',Nigiri:'A delicate topping over seasoned rice.',Onigiri:'Rice, savoury fillings and a little comfort.',Sashimi:'Explore salmon, tuna and more.'};
 $('#menu-grid').innerHTML=menu.map(p=>`<article class="food-card category-card"><button class="category-cover" data-open-category="${p.category}" aria-label="View ${p.category} varieties"><div class="food-image"><img src="assets/${p.categoryImage||p.image}" alt="${p.category}" loading="lazy"></div><h3>${p.category}</h3><p>${copy[p.category]}</p><div class="category-explore">View varieties <span>→</span></div></button></article>`).join('');
 const pager=document.querySelector('.menu-pagination');if(pager)pager.hidden=true;
 return;
 }
 const varieties=menu.flatMap(p=>p.options.map((option,optionIndex)=>({product:p,option,optionIndex})));
 const visible=varieties.filter(({product:p,option})=>(category==='All'||p.category===category)&&(option[0]+' '+p.description+' '+p.category).toLowerCase().includes(term));
 const pages=Math.max(1,Math.ceil(visible.length/pageSize));menuPage=Math.min(menuPage,pages-1);
 $('#menu-grid').innerHTML=visible.length?visible.slice(menuPage*pageSize,(menuPage+1)*pageSize).map(({product:p,option,optionIndex})=>{
 const details=p.varieties?.[optionIndex]||{};
 const name=details.name||option[0].split(' · ')[0];
 const serving=option[0].split(' · ').slice(1).join(' · ');
 return `<article class="food-card"><div class="food-image"><img src="assets/${details.image||p.image}" alt="${name}" loading="lazy"><span>${p.jp} · ${p.category.toUpperCase()}</span></div><h3>${name}</h3><p>${details.description||p.description}</p><div class="food-bottom"><div><small>${serving||'PER ORDER'}</small><strong>${details.soldOut?'Sold out':money(option[1])}</strong></div><button data-product="${p.id}" ${details.soldOut?'disabled':''} data-option="${optionIndex}" aria-label="Choose ${name}">+</button></div></article>`;
 }).join(''):'<p class="empty">No bites found. Try another search or category.</p>';
 let pager=document.querySelector('.menu-pagination');
 if(!pager){pager=document.createElement('div');pager.className='menu-pagination';pager.setAttribute('aria-label','Menu pages');$('#menu-grid').after(pager);pager.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(!b)return;menuPage+=Number(b.dataset.page);renderMenu();});}
 pager.hidden=false;pager.innerHTML=`<span>${visible.length} varieties${category==='All'?'':` of ${category.toLowerCase()}`}</span><div><button data-page="-1" aria-label="Previous menu page" ${menuPage===0?'disabled':''}>←</button><span>${menuPage+1} / ${pages}</span><button data-page="1" aria-label="Next menu page" ${menuPage===pages-1?'disabled':''}>→</button></div>`;
}
$('.filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;menuPage=0;document.querySelectorAll('[data-category]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderMenu()});$('#search').addEventListener('input',()=>{menuPage=0;renderMenu()});
let selected,qty=1;$('#menu-grid').addEventListener('click',e=>{const categoryCard=e.target.closest('[data-open-category]');if(categoryCard){openVarieties(categoryCard.dataset.openCategory);return}const b=e.target.closest('[data-product]');if(!b)return;selected=menu.find(p=>p.id===b.dataset.product);if(selected.options[Number(b.dataset.option)][1]==null){document.querySelector('#order-now').click();return}qty=1;$('#product-content').innerHTML=`<img class="modal-img" src="assets/${selected.varieties?.[Number(b.dataset.option)]?.image||selected.image}" alt="${selected.name}"><p class="eyebrow">${selected.jp} · ${selected.category}</p><h2>${selected.name}</h2><p class="modal-desc">${selected.description}</p><label>Choose your bites<select id="option">${selected.options.map((o,i)=>`<option value="${i}">${o[0]} — ${money(o[1])}</option>`).join('')}</select></label><p class="sample-note">Sample menu and prices · Final availability confirmed on Messenger or Instagram.</p><div class="quantity"><button id="minus" aria-label="Decrease quantity">−</button><output id="qty">1</output><button id="plus" aria-label="Increase quantity">+</button></div><button class="button modal-add" id="add">Add to basket <span id="add-price">${money(selected.options[0][1])}</span></button>`;$('#option').value=b.dataset.option||'0';updateAdd();$('#product-dialog').showModal()});
$('#product-content').addEventListener('click',e=>{if(e.target.id==='plus')qty=Math.min(99,qty+1);else if(e.target.id==='minus')qty=Math.max(1,qty-1);else if(e.target.closest('#add')){const option=Number($('#option').value),existing=cart.find(x=>x.id===selected.id&&x.option===option);if(existing)existing.qty=Math.min(99,existing.qty+qty);else cart.push({id:selected.id,option,qty});save();$('#product-dialog').close();$('#toast').textContent=`${selected.name} added to your basket`;$('#toast').classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600);return}$('#qty').textContent=qty;updateAdd()});$('#product-content').addEventListener('change',updateAdd);function updateAdd(){if($('#option'))$('#add-price').textContent=money(selected.options[Number($('#option').value)][1]*qty)}
function save(){try{localStorage.setItem('irodori-cart',JSON.stringify(cart))}catch{}$('#count').textContent=cart.reduce((s,x)=>s+x.qty,0)}
function renderCart(){const box=$('#basket-items');box.replaceChildren();cart.forEach((x,i)=>{const p=menu.find(p=>p.id===x.id);const el=document.createElement('div');el.className='basket-line';el.innerHTML=`<img src="assets/${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.options[x.option][0]}</p><div class="quantity"><button data-action="minus" data-index="${i}" aria-label="Decrease ${p.options[x.option][0]}">−</button><output>${x.qty}</output><button data-action="plus" data-index="${i}" aria-label="Increase ${p.options[x.option][0]}">+</button></div></div><div>${money(p.options[x.option][1]*x.qty)}<br><button class="remove" data-action="remove" data-index="${i}">Remove</button></div>`;box.append(el)});if(!cart.length)box.innerHTML='<p class="empty">Your basket is waiting for a little joy.<br>Explore the menu to add your favourites.</p>';$('#checkout-area').hidden=!cart.length;$('#total').textContent=money(cart.reduce((s,x)=>s+menu.find(p=>p.id===x.id).options[x.option][1]*x.qty,0));$('#order-status').textContent=''}
$('#basket-open').addEventListener('click',()=>{renderCart();$('#basket-dialog').showModal()});$('#basket-items').addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const i=Number(b.dataset.index);if(b.dataset.action==='remove')cart.splice(i,1);else{cart[i].qty+=b.dataset.action==='plus'?1:-1;cart[i].qty=Math.min(99,cart[i].qty);if(cart[i].qty<1)cart.splice(i,1)}save();renderCart()});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close')?.addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});$('.continue').addEventListener('click',()=>$('#basket-dialog').close());
const date=$('input[name="date"]');const today=new Date();const localDay=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;date.min=localDay;
$('select[name="type"]').addEventListener('change',e=>{const delivery=e.target.value==='Delivery request';$('#address-label').hidden=!delivery;$('textarea[name="address"]').required=delivery});
$('#checkout').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#basket-dialog').close();document.querySelector('#social-order-dialog').showModal();});
$('#year').textContent=new Date().getFullYear();save();renderMenu();


// Marquee links select the requested category and jump straight to its menu controls.
document.querySelectorAll('.ribbon').forEach(ribbon=>ribbon.addEventListener('click',e=>{
 const link=e.target.closest('[data-menu-category]');if(!link)return;
 e.preventDefault();category=link.dataset.menuCategory;$('#search').value='';
 document.querySelectorAll('.filters [data-category]').forEach(button=>{const active=button.dataset.category===category;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
 renderMenu();history.replaceState(null,'','#menu');
 document.querySelector('.menu-tools').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}));

function openVarieties(categoryName){
 const group=menu.find(p=>p.category===categoryName);if(!group)return;
 let dialog=document.querySelector('#varieties-dialog');
 if(!dialog){dialog=document.createElement('dialog');dialog.id='varieties-dialog';dialog.setAttribute('aria-labelledby','varieties-title');document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target.closest('.varieties-close'))dialog.close();const choice=e.target.closest('[data-variety-choice]');if(choice){const sold=groupForDialog.varieties?.[Number(choice.dataset.varietyChoice)]?.soldOut;if(sold)return;dialog.close();document.querySelector('#order-now').click();}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});}
 groupForDialog=group;
 dialog.innerHTML=`<button class="varieties-close" aria-label="Close varieties">×</button><p class="varieties-label">FIND YOUR FAVOURITE</p><h2 id="varieties-title">${categoryName} <em>varieties.</em></h2><p class="varieties-intro">${group.options.length} choices to explore. Message us to order your favourites.</p><div class="varieties-list">${group.options.map((option,i)=>{const item=group.varieties?.[i]||{};return `<article><img src="assets/${item.image||group.image}" alt="${item.name||option[0]}" loading="lazy"><div><h3>${item.name||option[0]}</h3>${item.description?`<p>${item.description}</p>`:''}<strong>${item.soldOut?'Sold out':money(option[1])}</strong></div><button data-variety-choice="${i}" ${item.soldOut?'disabled':''} aria-label="Ask about ${item.name||option[0]}">${item.soldOut?'Unavailable':'Order ↗'}</button></article>`;}).join('')}</div>`;
 dialog.showModal();
 const cursor=document.querySelector('.chopstick-cursor');if(cursor)dialog.append(cursor);
 dialog.addEventListener('close',()=>{const cursor=dialog.querySelector('.chopstick-cursor');if(cursor)document.body.append(cursor);},{once:true});
}
let groupForDialog;