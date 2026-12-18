import { fetchProducts, fetchCategories } from "./api.js";
const CACHE="rabtech_task05_products", CART="rabtech_task05_cart", TTL=300000;
const state={products:[],category:"all",query:"",sort:"featured",cart:read(CART,[])};
const $=id=>document.getElementById(id);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{console.warn("Storage unavailable")}}
function money(value){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value)}
async function load(){
  $("errorBanner").hidden=true;$("skeletonGrid").hidden=false;$("productGrid").hidden=true;
  try{
    const cache=read(CACHE,null);
    if(cache&&Date.now()-cache.time<TTL&&Array.isArray(cache.items)) state.products=cache.items;
    else {
      const [products,categories]=await Promise.all([fetchProducts(),fetchCategories()]);
      if(!Array.isArray(products)||!Array.isArray(categories))throw new Error("Unexpected API response format.");
      state.products=products;save(CACHE,{time:Date.now(),items:products});renderCategories(categories);
    }
    if($("categoryTabs").children.length<=1)renderCategories([...new Set(state.products.map(p=>p.category))].sort());
    $("productTotal").textContent=state.products.length;render();
  }catch(error){$("errorMessage").textContent=error.message;$("errorBanner").hidden=false;$("resultCount").textContent="Products unavailable"}
  finally{$("skeletonGrid").hidden=true}
}
function renderCategories(categories){
  const nav=$("categoryTabs");nav.replaceChildren();
  [["all","All products"],...categories.map(c=>[c,c.replace(/\b\w/g,x=>x.toUpperCase())])].forEach(([value,label])=>{
    const b=document.createElement("button");b.className="tab";b.type="button";b.dataset.category=value;b.textContent=label;b.setAttribute("aria-pressed",String(state.category===value));if(state.category===value)b.classList.add("active");nav.append(b);
  });
}
function visible(){
  let items=state.products.filter(p=>(state.category==="all"||p.category===state.category)&&(`${p.title} ${p.description} ${p.category}`.toLowerCase().includes(state.query)));
  items=[...items];if(state.sort==="price-low")items.sort((a,b)=>a.price-b.price);if(state.sort==="price-high")items.sort((a,b)=>b.price-a.price);if(state.sort==="rating")items.sort((a,b)=>(b.rating?.rate||0)-(a.rating?.rate||0));if(state.sort==="title")items.sort((a,b)=>a.title.localeCompare(b.title));return items;
}
function render(){
  const grid=$("productGrid");grid.replaceChildren();const items=visible();
  items.forEach(p=>{
    const card=document.createElement("article");card.className="product";
    const photo=document.createElement("div");photo.className="photo";const img=document.createElement("img");img.src=p.image;img.alt=p.title;img.loading="lazy";img.onerror=()=>img.removeAttribute("src");photo.append(img);
    const info=document.createElement("div");info.className="info";
    const cat=document.createElement("span");cat.className="category";cat.textContent=p.category;
    const title=document.createElement("h3");title.className="title";title.textContent=p.title;
    const meta=document.createElement("span");meta.className="meta";meta.textContent=`★ ${p.rating?.rate??"—"} · ${p.rating?.count??0} reviews`;
    const price=document.createElement("strong");price.className="price";price.textContent=money(p.price);
    const add=document.createElement("button");add.className="add";add.type="button";add.textContent="Add to cart";add.addEventListener("click",()=>addCart(p));
    info.append(cat,title,meta,price,add);card.append(photo,info);grid.append(card);
  });
  grid.hidden=!items.length;$("emptyState").hidden=!!items.length;$("resultCount").textContent=`${items.length} result${items.length===1?"":"s"}`;
  [...$("categoryTabs").children].forEach(b=>{const active=b.dataset.category===state.category;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
}
function addCart(p){const item=state.cart.find(x=>x.id===p.id);if(item)item.qty++;else state.cart.push({id:p.id,title:p.title,price:p.price,qty:1});save(CART,state.cart);renderCart()}
function renderCart(){
  $("cartCount").textContent=state.cart.reduce((n,x)=>n+x.qty,0);const box=$("cartItems");box.replaceChildren();
  state.cart.forEach(x=>{const row=document.createElement("div");row.className="cart-row";const name=document.createElement("span");name.textContent=`${x.title} × ${x.qty}`;const price=document.createElement("b");price.textContent=money(x.price*x.qty);row.append(name,price);box.append(row)});
  $("cartTotal").textContent=money(state.cart.reduce((n,x)=>n+x.price*x.qty,0));
}
$("searchInput").addEventListener("input",e=>{state.query=e.target.value.trim().toLowerCase();render()});
$("sortSelect").addEventListener("change",e=>{state.sort=e.target.value;render()});
$("categoryTabs").addEventListener("click",e=>{const tab=e.target.closest("[data-category]");if(tab){state.category=tab.dataset.category;render()}});
$("retryButton").addEventListener("click",load);
$("cartButton").addEventListener("click",()=>$("cartPanel").hidden=!$("cartPanel").hidden);
$("closeCart").addEventListener("click",()=>$("cartPanel").hidden=true);
$("clearCart").addEventListener("click",()=>{state.cart=[];save(CART,state.cart);renderCart()});
renderCart();load();
