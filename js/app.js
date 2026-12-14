/* ============ UrbanCart — shared shell, cart & wishlist core ============ */
const UC = {
  get(k, fb){ try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch(e){ return fb; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){ console.error(e); } },
  user(){ return UC.get("uc_user", null); }
};
const money = n => "Rs. " + n.toLocaleString("en-PK");
const pct = p => Math.round((1 - p.price / p.old) * 100);
const byId = id => PRODUCTS.find(x => x.id === id);
const catBySlug = s => CATS.find(c => c.slug === s);
const stars = r => {
  const full = Math.round(r);
  return "★".repeat(full) + "☆".repeat(5 - full) + `<small>${r.toFixed(1)}</small>`;
};
/* Product photo: category image pool (cycles by id) with gradient fallback */
function productImg(p){
  const pool = IMG_POOL[p.cat] || IMG_POOL.fashion;
  return pool[(p.id - 1) % pool.length];
}
function phHTML(p, cls){
  const c = catBySlug(p.cat) || CATS[0];
  return `<div class="ph ${cls||""}" style="background:linear-gradient(160deg,${c.grad[0]},${c.grad[1]})">
    <img src="${productImg(p)}" alt="${p.name}" loading="lazy" width="800" height="800"
      onerror="this.style.display='none'">
  </div>`;
}
function toast(msg){
  let t = document.querySelector(".toast");
  if (!t){ t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2400);
}
/* ---- Cart & wishlist ---- */
const Cart = {
  items(){ return UC.get("uc_cart", []); },
  save(items){ UC.set("uc_cart", items); updateBadges(); },
  add(id, color, size, qty){
    const items = Cart.items();
    const key = `${id}|${color}|${size}`;
    const ex = items.find(i => i.key === key);
    if (ex) ex.qty += qty; else items.push({ key, id, color, size, qty });
    Cart.save(items); toast("Added to cart");
  },
  count(){ return Cart.items().reduce((s,i) => s + i.qty, 0); },
  subtotal(){ return Cart.items().reduce((s,i) => { const p = byId(i.id); return p ? s + p.price * i.qty : s; }, 0); }
};
const Wish = {
  ids(){ return UC.get("uc_wish", []); },
  toggle(id){
    let ids = Wish.ids();
    const on = ids.includes(id);
    ids = on ? ids.filter(x => x !== id) : [...ids, id];
    UC.set("uc_wish", ids); updateBadges();
    toast(on ? "Removed from wishlist" : "Saved to wishlist");
    return !on;
  }
};
function updateBadges(){
  const c = document.getElementById("cart-badge"), w = document.getElementById("wish-badge");
  if (c) c.textContent = Cart.count();
  if (w) w.textContent = Wish.ids().length;
}
/* ---- Product card (premium) ---- */
function cardHTML(p){
  const on = Wish.ids().includes(p.id) ? "on" : "";
  const isSale = p.old > p.price;
  const flags = (p.tags||[]).includes("deal") ? `<span class="flag sale">Sale</span>` :
    (p.tags||[]).includes("new") ? `<span class="flag new">New</span>` : "";
  const swatches = (p.colors || []).filter(c => c !== "One Size").slice(0, 4)
    .map(c => `<span class="swatch-dot" style="background:${COLOR_MAP[c]||"#ccc"}" title="${c}"></span>`).join("");
  return `<article class="card" data-id="${p.id}">
    <div class="card-media">${phHTML(p)}
      <div class="card-badges">${flags}</div>
      <button class="wish-btn ${on}" data-wish="${p.id}" aria-label="Toggle wishlist for ${p.name}">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.6 2.4 5 6 5c2.2 0 3.6 1.2 6 3.6C14.4 6.2 15.8 5 18 5c3.6 0 5.6 3.6 4 6.7C19.5 16.3 12 21 12 21z"/></svg>
      </button>
    </div>
    <div class="card-body">
      <span class="card-brand">${p.brand}</span>
      <a class="card-name" href="product.html?id=${p.id}">${p.name}</a>
      <div class="stars">${stars(p.rating)}</div>
      ${swatches ? `<div class="swatch-row" aria-label="Available colours">${swatches}</div>` : ""}
      <div class="price-row"><span class="price ${isSale ? "sale-price" : ""}">${money(p.price)}</span>
        ${isSale ? `<span class="old-price">${money(p.old)}</span><span class="off">-${pct(p)}%</span>` : ""}</div>
    </div>
    <button class="btn btn-ghost add-cart" data-add="${p.id}">Quick Add to Cart</button>
  </article>`;
}
/* Delegated card actions (works for every page) */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add){
    const p = byId(+add.dataset.add);
    Cart.add(p.id, p.colors[0], p.sizes[0], 1);
    return;
  }
  const w = e.target.closest("[data-wish]");
  if (w){
    const on = Wish.toggle(+w.dataset.wish);
    w.classList.toggle("on", on);
    if (document.body.dataset.page === "wishlist") renderWishlistPage();
  }
});
/* ---- Header & footer ---- */
function renderHeader(){
  const user = UC.user();
  const el = document.getElementById("header");
  el.innerHTML = `
  <div class="announce">Free delivery on orders over <b>Rs. 5,000</b> · Mid-season sale — up to 40% off</div>
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">
        <svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <a class="logo" href="index.html">Urban<span>Cart</span></a>
      <div class="nav-links" id="nav-links">
        <a href="index.html">Home</a>
        <a href="category.html?cat=fashion&sub=Men's%20Clothing">Men</a>
        <a href="category.html?cat=fashion&sub=Women's%20Clothing">Women</a>
        <a href="category.html?cat=shoes">Shoes</a>
        <a href="category.html?cat=bags">Bags &amp; Accessories</a>
        <a href="category.html?cat=beauty">Beauty &amp; Skincare</a>
        <a href="category.html?cat=tech">Mobiles &amp; Tech</a>
      </div>
      <div class="nav-search">
        <svg class="search-ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <label class="sr-only" for="q">Search products</label>
        <input id="q" type="search" placeholder="Search products, brands…" autocomplete="off">
        <div class="search-drop" id="search-drop" hidden></div>
      </div>
      <div class="nav-icons">
        <a class="icon-btn" href="login.html" aria-label="Account">
          <svg viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>
          ${user ? `<span class="badge" style="background:var(--success)">${user.name[0].toUpperCase()}</span>` : ""}
        </a>
        <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.6 2.4 5 6 5c2.2 0 3.6 1.2 6 3.6C14.4 6.2 15.8 5 18 5c3.6 0 5.6 3.6 4 6.7C19.5 16.3 12 21 12 21z"/></svg>
          <span class="badge" id="wish-badge">0</span>
        </a>
        <a class="icon-btn" href="cart.html" aria-label="Shopping cart">
          <svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12L5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
          <span class="badge" id="cart-badge">0</span>
        </a>
      </div>
    </nav>
  </header>`;
  // active link
  const page = document.body.dataset.page;
  el.querySelectorAll(".nav-links a").forEach(a => {
    if ((page === "home" && a.getAttribute("href") === "index.html") ||
        (page !== "home" && location.search && a.getAttribute("href").includes(location.search.split("&")[0].replace("?","?"))))
      a.classList.add("active");
  });
  // mobile menu
  const t = document.getElementById("menu-toggle"), links = document.getElementById("nav-links");
  t.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    t.setAttribute("aria-expanded", open);
  });
  // search
  const q = document.getElementById("q"), drop = document.getElementById("search-drop");
  q.addEventListener("input", () => {
    const term = q.value.trim().toLowerCase();
    if (term.length < 2){ drop.hidden = true; return; }
    const res = PRODUCTS.filter(p => (p.name + " " + p.brand + " " + p.sub).toLowerCase().includes(term)).slice(0, 6);
    drop.innerHTML = res.length
      ? res.map(p => `<a href="product.html?id=${p.id}">${phHTML(p,"sd-ph")}<span>${p.name}<br><small>${money(p.price)}</small></span></a>`).join("")
      : `<a href="category.html?cat=fashion"><span>No matches — browse the store</span></a>`;
    drop.hidden = false;
  });
  document.addEventListener("click", e => { if (!e.target.closest(".nav-search")) drop.hidden = true; });
  updateBadges();
}
function renderFooter(){
  document.getElementById("footer").innerHTML = `
  <footer class="site-footer">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="logo" href="index.html">Urban<span>Cart</span></a>
        <p>Everything You Love, All in One Place. Pakistan's premium multi-category shopping destination.</p>
      </div>
      <div><h4>Shop</h4><ul>
        <li><a href="category.html?cat=fashion">Fashion</a></li>
        <li><a href="category.html?cat=shoes">Shoes &amp; Sneakers</a></li>
        <li><a href="category.html?cat=bags">Bags &amp; Accessories</a></li>
        <li><a href="category.html?cat=beauty">Beauty &amp; Skincare</a></li>
        <li><a href="category.html?cat=tech">Mobiles &amp; Tech</a></li>
      </ul></div>
      <div><h4>Account</h4><ul>
        <li><a href="login.html">Login / Sign up</a></li>
        <li><a href="cart.html">Shopping Cart</a></li>
        <li><a href="wishlist.html">Wishlist</a></li>
      </ul></div>
      <div><h4>Support</h4><ul>
        <li>hello@urbancart.pk</li>
        <li>+92 300 000 0000</li>
        <li>Mon–Sat, 9am–9pm</li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} UrbanCart. Demo store — photography via Unsplash (free license); replace with your own images anytime.</span>
      <span>Prices in PKR · Cash on Delivery available</span>
    </div>
  </footer>`;
}
/* Shared toast styling (injected once) */
const toastStyle = document.createElement("style");
toastStyle.textContent = `.toast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);background:var(--ink);color:#fff;
  padding:12px 22px;border-radius:999px;font-size:.9rem;opacity:0;pointer-events:none;transition:.3s ease-out;z-index:100;box-shadow:var(--shadow-md)}
  .toast.show{opacity:1;transform:translate(-50%,0)}
  .ph{width:100%;height:100%;display:grid;place-items:center}.sd-ph{width:38px;height:38px}`;
document.head.appendChild(toastStyle);
renderHeader();
renderFooter();