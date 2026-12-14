/* ============ UrbanCart — page renderers ============ */
const PAGE = document.body.dataset.page;
const qs = new URLSearchParams(location.search);

/* ---------- HOME ---------- */
function renderHome(){
  // Premium category tiles (Men / Women get dedicated tiles) — real photography
  const tiles = [
    { label:"Men", sub:"Sharp essentials", href:"category.html?cat=fashion&sub=Men's%20Clothing",
      img: U("photo-1489987707025-afc232f7bdaf", 900), grad:["#3a3835","#17161a"] },
    { label:"Women", sub:"New silhouettes", href:"category.html?cat=fashion&sub=Women's%20Clothing",
      img: U("photo-1483985988355-763728e1935b", 900), grad:["#4a4038","#221d19"] },
    { label:"Shoes & Sneakers", sub:"Step up", href:"category.html?cat=shoes",
      img: U("photo-1542291026-7eec264c27ff", 900), grad:["#57503f","#26221b"] },
    { label:"Bags & Accessories", sub:"Carry it well", href:"category.html?cat=bags",
      img: U("photo-1553062407-98eeb64c6a62", 900), grad:["#6a5a41","#2e2619"] },
    { label:"Beauty & Skincare", sub:"Glow routine", href:"category.html?cat=beauty",
      img: U("photo-1596462502278-27bfdc403348", 900), grad:["#7a5c54","#33241f"] },
    { label:"Mobiles & Technology", sub:"Everyday tech", href:"category.html?cat=tech",
      img: U("photo-1511707171634-5f897ff02aa9", 900), grad:["#3a4149","#12151a"] }
  ];
  document.getElementById("home-cats").innerHTML = tiles.map(t => `
    <a class="cat-tile" href="${t.href}">
      <span class="tile-bg" style="background:linear-gradient(150deg,${t.grad[0]},${t.grad[1]})">
        <img src="${t.img}" alt="${t.label} collection" loading="lazy" width="900" height="1000"
          onerror="this.style.display='none'">
      </span>
      <span class="tile-label"><h3>${t.label}</h3><span class="tile-explore">Explore Now</span></span>
    </a>`).join("");
  const fill = (id, tag) => {
    document.getElementById(id).innerHTML =
      PRODUCTS.filter(p => (p.tags||[]).includes(tag)).slice(0, 4).map(cardHTML).join("");
  };
  fill("home-trending","trend"); fill("home-best","best"); fill("home-new","new");
  // deals strip: biggest discounts
  const deals = [...PRODUCTS].sort((a,b) => pct(b) - pct(a)).slice(0, 4);
  document.getElementById("home-deals-wrap").innerHTML =
    `<section class="section"><div class="section-head"><div><p class="section-kicker">While it lasts</p><h2>Special Discounts</h2></div></div>
     <div class="prod-grid">${deals.map(cardHTML).join("")}</div></section>`;
  document.getElementById("home-testi").innerHTML = TESTIMONIALS.map(t => `
    <article class="testi"><div class="stars">${"★".repeat(t.stars)}${"☆".repeat(5-t.stars)}</div>
      <blockquote>“${t.text}”</blockquote><footer>${t.name}<small>${t.city}</small></footer></article>`).join("");
  // countdown (resets daily midnight)
  const tick = () => {
    const now = new Date(), end = new Date(now); end.setHours(24,0,0,0);
    let s = Math.max(0, Math.floor((end - now)/1000));
    const set = (id,v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2,"0"); };
    set("dd", Math.floor(s/86400)); set("dh", Math.floor(s%86400/3600));
    set("dm", Math.floor(s%3600/60)); set("ds", s%60);
  };
  tick(); setInterval(tick, 1000);
  // newsletter
  const form = document.getElementById("newsletter-form"), msg = document.getElementById("nl-msg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("nl-email").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)){ msg.textContent = "Please enter a valid email address."; msg.className = "form-msg err"; return; }
    UC.set("uc_news_" + email, true);
    msg.textContent = "You're in! Check your inbox for your 10% code."; msg.className = "form-msg ok";
    form.reset();
  });
}

/* ---------- CATEGORY / LISTING ---------- */
function renderCategory(){
  const cat = catBySlug(qs.get("cat")) || CATS[0];
  let sub = qs.get("sub") || "All";
  const state = { brands:[], sizes:[], colors:[], min:null, max:null, sort:"new", sub };
  const grid = document.getElementById("cat-grid"), empty = document.getElementById("cat-empty");
  document.title = `${cat.name} — UrbanCart`;
  document.getElementById("cat-title").textContent = cat.name;
  document.getElementById("crumbs").innerHTML =
    `<a href="index.html">Home</a><span>/</span><a href="category.html?cat=${cat.slug}">${cat.name}</a>` +
    (sub !== "All" ? `<span>/</span>${sub}` : "");
  // subcategory chips
  const chipsEl = document.getElementById("sub-chips");
  chipsEl.innerHTML = ["All", ...cat.subs].map(s =>
    `<button class="chip ${s===sub?"active":""}" data-sub="${s}">${s}</button>`).join("");
  chipsEl.addEventListener("click", e => {
    const c = e.target.closest("[data-sub]"); if (!c) return;
    state.sub = c.dataset.sub;
    chipsEl.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === c));
    apply();
  });
  // filters sidebar
  const brands = [...new Set(PRODUCTS.filter(p => p.cat === cat.slug).map(p => p.brand))].sort();
  const sizes = [...new Set(PRODUCTS.filter(p => p.cat === cat.slug).flatMap(p => p.sizes))];
  const colors = [...new Set(PRODUCTS.filter(p => p.cat === cat.slug).flatMap(p => p.colors))];
  const f = document.getElementById("filters");
  f.innerHTML = `
    <button class="clear-filters" id="clear-filters" type="button">✕ Clear all filters</button>
    <fieldset><h3>Price (Rs.)</h3>
      <div class="price-fields">
        <label class="sr-only" for="f-min">Minimum price</label>
        <input id="f-min" type="number" placeholder="Min" min="0">
        <span>–</span>
        <label class="sr-only" for="f-max">Maximum price</label>
        <input id="f-max" type="number" placeholder="Max" min="0">
      </div></fieldset>
    <fieldset><h3>Brand</h3>${brands.map(b =>
      `<label><input type="checkbox" value="${b}" data-f="brand">${b}</label>`).join("")}</fieldset>
    <fieldset><h3>Size</h3>${sizes.map(s =>
      `<label><input type="checkbox" value="${s}" data-f="size">${s}</label>`).join("")}</fieldset>
    <fieldset><h3>Colour</h3>${colors.map(c =>
      `<label><input type="checkbox" value="${c}" data-f="color"><span class="swatch" style="background:${COLOR_MAP[c]||"#ccc"}"></span>${c}</label>`).join("")}</fieldset>`;
  f.addEventListener("change", () => {
    state.min = document.getElementById("f-min").value ? +document.getElementById("f-min").value : null;
    state.max = document.getElementById("f-max").value ? +document.getElementById("f-max").value : null;
    const pick = name => [...f.querySelectorAll(`input[data-f="${name}"]:checked`)].map(i => i.value);
    state.brands = pick("brand"); state.sizes = pick("size"); state.colors = pick("color");
    apply();
  });
  document.getElementById("clear-filters").addEventListener("click", () => {
    f.querySelectorAll("input[type=checkbox]").forEach(i => i.checked = false);
    document.getElementById("f-min").value = ""; document.getElementById("f-max").value = "";
    state.brands = []; state.sizes = []; state.colors = []; state.min = state.max = null;
    apply();
  });
  document.getElementById("filter-toggle").addEventListener("click", () => f.classList.toggle("open"));
  document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; apply(); });

  function apply(){
    let list = PRODUCTS.filter(p => p.cat === cat.slug);
    if (state.sub !== "All") list = list.filter(p => p.sub === state.sub);
    if (state.brands.length) list = list.filter(p => state.brands.includes(p.brand));
    if (state.sizes.length) list = list.filter(p => p.sizes.some(s => state.sizes.includes(s)));
    if (state.colors.length) list = list.filter(p => p.colors.some(c => state.colors.includes(c)));
    if (state.min !== null) list = list.filter(p => p.price >= state.min);
    if (state.max !== null) list = list.filter(p => p.price <= state.max);
    const sorters = {
      "new": (a,b) => b.id - a.id,
      "price-asc": (a,b) => a.price - b.price,
      "price-desc": (a,b) => b.price - a.price,
      "rating": (a,b) => b.rating - a.rating,
      "discount": (a,b) => pct(b) - pct(a)
    };
    list.sort(sorters[state.sort]);
    document.getElementById("result-count").textContent = `${list.length} product${list.length !== 1 ? "s" : ""}`;
    grid.innerHTML = list.map(cardHTML).join("");
    empty.hidden = list.length > 0;
  }
  apply();
}

/* ---------- PRODUCT DETAIL ---------- */
function renderProduct(){
  const p = byId(+qs.get("id")) || PRODUCTS[0];
  const main = document.getElementById("product-main");
  document.title = `${p.name} — UrbanCart`;
  const cat = catBySlug(p.cat);
  let color = p.colors[0], size = p.sizes[0], qty = 1;
  main.innerHTML = `
  <nav class="crumbs"><a href="index.html">Home</a><span>/</span>
    <a href="category.html?cat=${p.cat}">${cat.name}</a><span>/</span>${p.name}</nav>
  <div class="pd">
    <div class="pd-media">${phHTML(p)}
      <div class="card-badges">${p.old > p.price ? `<span class="flag sale">-${pct(p)}% Off</span>` : ""}</div>
    </div>
    <div class="pd-info">
      <span class="card-brand">${p.brand} · ${p.sub}</span>
      <h1>${p.name}</h1>
      <div class="stars">${stars(p.rating)} <small>(${p.reviews} reviews)</small></div>
      <div class="pd-price">
        <span class="price">${money(p.price)}</span>
        ${p.old > p.price ? `<span class="old-price">${money(p.old)}</span><span class="off">Save ${pct(p)}%</span>` : ""}
      </div>
      <div class="pd-block"><h3>Colour</h3><div id="pd-colors">
        ${p.colors.map(c => `<button class="color-opt ${c===color?"active":""}" data-c="${c}">
          <span class="swatch" style="background:${COLOR_MAP[c]||"#ccc"}"></span>${c}</button>`).join("")}
      </div></div>
      <div class="pd-block"><h3>Size</h3><div id="pd-sizes">
        ${p.sizes.map(s => `<button class="size-opt ${s===size?"active":""}" data-s="${s}">${s}</button>`).join("")}
      </div></div>
      <div class="pd-block"><h3>Quantity</h3>
        <div class="qty"><button id="q-minus" aria-label="Decrease quantity">−</button>
        <span id="q-val">1</span><button id="q-plus" aria-label="Increase quantity">+</button></div>
      </div>
      <div class="pd-actions">
        <button class="btn btn-primary" id="pd-add">Add to Cart</button>
        <button class="btn btn-ghost" id="pd-wish">♡ Add to Wishlist</button>
      </div>
      <div class="pd-meta">
        <span><b>Free delivery</b> on orders over Rs. 5,000</span>
        <span><b>7-day returns</b> · <b>Cash on Delivery</b> available</span>
        <span><b>Category:</b> ${cat.name} → ${p.sub}</span>
      </div>
    </div>
  </div>
  <div class="section"><div class="section-head"><div><p class="section-kicker">Complete the look</p><h2>You May Also Like</h2></div></div>
    <div class="prod-grid" id="pd-related"></div></div>`;
  // interactions
  main.querySelector("#pd-colors").addEventListener("click", e => {
    const b = e.target.closest("[data-c]"); if (!b) return;
    color = b.dataset.c;
    main.querySelectorAll(".color-opt").forEach(x => x.classList.toggle("active", x === b));
  });
  main.querySelector("#pd-sizes").addEventListener("click", e => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    size = b.dataset.s;
    main.querySelectorAll(".size-opt").forEach(x => x.classList.toggle("active", x === b));
  });
  const qv = main.querySelector("#q-val");
  main.querySelector("#q-minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); qv.textContent = qty; });
  main.querySelector("#q-plus").addEventListener("click", () => { qty = Math.min(99, qty + 1); qv.textContent = qty; });
  main.querySelector("#pd-add").addEventListener("click", () => Cart.add(p.id, color, size, qty));
  main.querySelector("#pd-wish").addEventListener("click", e => {
    const on = Wish.toggle(p.id);
    e.target.textContent = on ? "♥ Saved to Wishlist" : "♡ Add to Wishlist";
  });
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  document.getElementById("pd-related").innerHTML = related.map(cardHTML).join("");
}

/* ---------- CART ---------- */
function renderCartPage(){
  const root = document.getElementById("cart-layout");
  const items = Cart.items();
  if (!items.length){
    root.innerHTML = `<p class="empty" style="grid-column:1/-1">Your cart is empty.<br><br>
      <a class="btn btn-primary" href="index.html">Start Shopping</a></p>`;
    return;
  }
  const sub = Cart.subtotal();
  const ship = sub >= 5000 ? 0 : 250;
  root.innerHTML = `
  <div>
    ${items.map(i => { const p = byId(i.id); if (!p) return ""; return `
      <div class="cart-item">
        <a class="thumb" href="product.html?id=${p.id}">${phHTML(p)}</a>
        <div><h3>${p.name}</h3>
          <p class="ci-meta">${p.brand} · Colour: ${i.color} · Size: ${i.size}</p>
          <div class="qty" style="margin-top:8px">
            <button data-cq="-1" data-key="${i.key}" aria-label="Decrease">−</button>
            <span>${i.qty}</span><button data-cq="1" data-key="${i.key}" aria-label="Increase">+</button></div>
        </div>
        <div class="ci-right"><strong>${money(p.price * i.qty)}</strong>
          <button class="remove-link" data-rm="${i.key}">Remove</button></div>
      </div>`; }).join("")}
  </div>
  <aside class="summary">
    <h2>Order Summary</h2>
    <div class="row"><span>Subtotal</span><span>${money(sub)}</span></div>
    <div class="row"><span>Delivery</span><span>${ship === 0 ? "Free" : money(ship)}</span></div>
    <div class="row total"><span>Total</span><span>${money(sub + ship)}</span></div>
    ${ship > 0 ? `<p class="free-note">Add ${money(5000 - sub)} more for free delivery</p>` : `<p class="free-note">🎉 You've unlocked free delivery</p>`}
    <a class="btn btn-primary" href="checkout.html">Proceed to Checkout</a>
  </aside>`;
  root.addEventListener("click", e => {
    const q = e.target.closest("[data-cq]"), rm = e.target.closest("[data-rm]");
    if (q){
      const items = Cart.items().map(i => i.key === q.dataset.key ? { ...i, qty: Math.max(1, i.qty + +q.dataset.cq) } : i);
      Cart.save(items); renderCartPage();
    }
    if (rm){
      Cart.save(Cart.items().filter(i => i.key !== rm.dataset.rm));
      toast("Removed from cart"); renderCartPage();
    }
  }, { once:true });
}

/* ---------- WISHLIST ---------- */
function renderWishlistPage(){
  const ids = Wish.ids(), grid = document.getElementById("wish-grid");
  const list = ids.map(byId).filter(Boolean);
  grid.innerHTML = list.map(cardHTML).join("");
  document.getElementById("wish-empty").hidden = list.length > 0;
}

/* ---------- CHECKOUT ---------- */
function renderCheckout(){
  const root = document.getElementById("checkout-root");
  if (!Cart.items().length){
    root.innerHTML = `<p class="empty">Your cart is empty — add something you love first.<br><br>
      <a class="btn btn-primary" href="index.html">Continue Shopping</a></p>`;
    return;
  }
  const sub = Cart.subtotal(), ship = sub >= 5000 ? 0 : 250;
  const user = UC.user();
  root.innerHTML = `
  <div class="checkout-grid">
    <form id="co-form" novalidate>
      <h2 style="font-size:1.15rem;margin-bottom:16px">Delivery Details</h2>
      <div class="field"><label for="co-name">Full name</label>
        <input id="co-name" required value="${user ? user.name : ""}"><p class="err-msg"></p></div>
      <div class="field"><label for="co-email">Email</label>
        <input id="co-email" type="email" required value="${user ? user.email : ""}"><p class="err-msg"></p></div>
      <div class="field"><label for="co-phone">Phone</label>
        <input id="co-phone" required placeholder="03XX XXXXXXX"><p class="err-msg"></p></div>
      <div class="field"><label for="co-addr">Street address</label>
        <textarea id="co-addr" rows="2" required></textarea><p class="err-msg"></p></div>
      <div class="field"><label for="co-city">City</label>
        <input id="co-city" required><p class="err-msg"></p></div>
      <h2 style="font-size:1.15rem;margin:26px 0 16px">Payment Method</h2>
      <label class="pay-opt active"><input type="radio" name="pay" value="Cash on Delivery" checked> Cash on Delivery</label>
      <label class="pay-opt"><input type="radio" name="pay" value="Debit / Credit Card"> Debit / Credit Card</label>
      <label class="pay-opt"><input type="radio" name="pay" value="Bank Transfer"> Bank Transfer</label>
    </form>
    <aside class="summary">
      <h2>Your Order</h2>
      ${Cart.items().map(i => { const p = byId(i.id); return p ? `
        <div class="row"><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>` : ""; }).join("")}
      <div class="row"><span>Delivery</span><span>${ship === 0 ? "Free" : money(ship)}</span></div>
      <div class="row total"><span>Total</span><span>${money(sub + ship)}</span></div>
      <button class="btn btn-primary" id="place-order" form="co-form" type="submit">Place Order</button>
      <p class="form-msg" id="co-msg" role="status"></p>
    </aside>
  </div>`;
  root.querySelectorAll(".pay-opt").forEach(o => o.addEventListener("click", () => {
    root.querySelectorAll(".pay-opt").forEach(x => x.classList.toggle("active", x === o));
    o.querySelector("input").checked = true;
  }));
  document.getElementById("co-form").addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const need = [["co-name","Please enter your name"],["co-email","Enter a valid email"],["co-phone","Enter your phone"],
                  ["co-addr","Enter your address"],["co-city","Enter your city"]];
    need.forEach(([id, msg]) => {
      const inp = document.getElementById(id), f = inp.closest(".field"), err = f.querySelector(".err-msg");
      const bad = !inp.value.trim() || (id === "co-email" && !/^\S+@\S+\.\S+$/.test(inp.value));
      f.classList.toggle("invalid", bad); err.textContent = bad ? msg : ""; if (bad) ok = false;
    });
    const msg = document.getElementById("co-msg");
    if (!ok){ msg.textContent = "Please fix the highlighted fields."; msg.className = "form-msg err"; return; }
    const order = {
      id: "UC" + Date.now().toString().slice(-8),
      items: Cart.items(), total: sub + ship,
      name: document.getElementById("co-name").value.trim(),
      city: document.getElementById("co-city").value.trim(),
      pay: root.querySelector("input[name=pay]:checked").value,
      date: new Date().toISOString()
    };
    const orders = UC.get("uc_orders", []); orders.push(order); UC.set("uc_orders", orders);
    Cart.save([]);
    root.innerHTML = `<div class="order-success"><div class="tick">✓</div>
      <h2 style="font-size:1.4rem">Thank you, ${order.name}!</h2>
      <p style="color:var(--grey-500);margin:10px 0 4px">Order <b>${order.id}</b> confirmed — ${money(order.total)} via ${order.pay}.</p>
      <p style="color:var(--grey-500)">A confirmation email is on its way (demo store — no real email is sent).</p>
      <br><a class="btn btn-primary" href="index.html">Continue Shopping</a></div>`;
    updateBadges();
  });
}

/* ---------- AUTH ---------- */
function renderAuth(){
  const root = document.getElementById("auth-root");
  const user = UC.user();
  if (user){
    root.innerHTML = `<div class="logged-in">
      <div class="avatar">${user.name[0].toUpperCase()}</div>
      <h1>Welcome back, ${user.name}</h1>
      <p style="color:var(--grey-500)">${user.email}</p>
      <a class="btn btn-ghost" href="wishlist.html">My Wishlist</a>
      <button class="btn btn-primary" id="logout">Log Out</button>
      <p style="font-size:.8rem;color:var(--grey-500)">Demo auth — accounts are stored in this browser only.</p>
    </div>`;
    root.querySelector("#logout").addEventListener("click", () => {
      localStorage.removeItem("uc_user"); toast("Logged out"); location.reload();
    });
    return;
  }
  let mode = "login";
  root.innerHTML = `
    <div class="auth-tabs"><button data-m="login" class="active">Login</button><button data-m="signup">Sign Up</button></div>
    <h1 id="auth-title">Welcome Back</h1>
    <p>Log in to shop faster and track your orders.</p>
    <form id="auth-form" novalidate>
      <div class="field" id="name-field" hidden><label for="a-name">Full name</label>
        <input id="a-name"><p class="err-msg"></p></div>
      <div class="field"><label for="a-email">Email</label><input id="a-email" type="email"><p class="err-msg"></p></div>
      <div class="field"><label for="a-pass">Password</label><input id="a-pass" type="password" minlength="6"><p class="err-msg"></p></div>
      <button class="btn btn-primary" style="width:100%" type="submit" id="auth-btn">Login</button>
      <p class="form-msg" id="auth-msg" role="status"></p>
    </form>
    <p class="auth-alt"><span id="auth-alt-text">New to UrbanCart?</span> <button id="auth-switch" type="button">Create an account</button></p>`;
  const setMode = m => {
    mode = m;
    root.querySelectorAll(".auth-tabs button").forEach(b => b.classList.toggle("active", b.dataset.m === m));
    document.getElementById("name-field").hidden = m !== "signup";
    document.getElementById("auth-title").textContent = m === "login" ? "Welcome Back" : "Create Your Account";
    document.getElementById("auth-btn").textContent = m === "login" ? "Login" : "Sign Up";
    document.getElementById("auth-alt-text").textContent = m === "login" ? "New to UrbanCart?" : "Already have an account?";
    document.getElementById("auth-switch").textContent = m === "login" ? "Create an account" : "Log in instead";
  };
  root.querySelector(".auth-tabs").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) setMode(b.dataset.m); });
  document.getElementById("auth-switch").addEventListener("click", () => setMode(mode === "login" ? "signup" : "login"));
  document.getElementById("auth-form").addEventListener("submit", e => {
    e.preventDefault();
    const msg = document.getElementById("auth-msg");
    const email = document.getElementById("a-email").value.trim().toLowerCase();
    const pass = document.getElementById("a-pass").value;
    const name = document.getElementById("a-name").value.trim();
    const users = UC.get("uc_users", {});
    if (!/^\S+@\S+\.\S+$/.test(email)){ msg.textContent = "Please enter a valid email."; msg.className = "form-msg err"; return; }
    if (pass.length < 6){ msg.textContent = "Password must be at least 6 characters."; msg.className = "form-msg err"; return; }
    if (mode === "signup"){
      if (!name){ msg.textContent = "Please enter your name."; msg.className = "form-msg err"; return; }
      if (users[email]){ msg.textContent = "An account with this email already exists — try logging in."; msg.className = "form-msg err"; return; }
      users[email] = { name, pass }; UC.set("uc_users", users);
    } else if (!users[email] || users[email].pass !== pass){
      msg.textContent = "Wrong email or password. Sign up if you're new."; msg.className = "form-msg err"; return;
    }
    UC.set("uc_user", { name: users[email].name, email });
    toast("Welcome, " + users[email].name + "!");
    setTimeout(() => location.href = "index.html", 700);
  });
}

/* ---------- Router ---------- */
const routes = { home: renderHome, category: renderCategory, product: renderProduct,
                 cart: renderCartPage, wishlist: renderWishlistPage, checkout: renderCheckout, auth: renderAuth };
if (routes[PAGE]) routes[PAGE]();