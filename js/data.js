/* ============ UrbanCart — demo catalogue data ============ */
/* All prices in PKR. Demo data only — replace with a real backend later. */
const COLOR_MAP = {
  Black:"#16161a", White:"#ffffff", Grey:"#9ca3af", Beige:"#e7d8c1", Navy:"#1e3a5f",
  Olive:"#6b705c", Red:"#c0392b", Pink:"#e8a0bf", Blue:"#2563eb", Brown:"#8b5e3c",
  Gold:"#C6A477", Silver:"#c0c0c0", Green:"#2f5233", Cream:"#f5efe0", Charcoal:"#3a3a3e"
};
const SIZES = {
  fashion: ["S","M","L","XL","XXL"],
  shoes: ["6","7","8","9","10","11"],
  one: ["One Size"]
};
/* Curated Unsplash photo pools per category (free license) — swap URLs for your own photos anytime */
const U = (id, w = 900) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
const IMG_POOL = {
  fashion: [
    U("photo-1489987707025-afc232f7bdaf"), U("photo-1441984904996-e0b6ba687e04"),
    U("photo-1521572163474-6864f9cf17ab"), U("photo-1594633312681-425c7b97ccd1"),
    U("photo-1434389677669-e08b4cac3101"), U("photo-1509631179647-0177331693ae")
  ],
  shoes: [
    U("photo-1542291026-7eec264c27ff"), U("photo-1549298916-b41d501d3772"),
    U("photo-1560343090-f0409e9271a6"), U("photo-1595950653106-6c9ebd614d3a"),
    U("photo-1543163521-1bf539c55dd2")
  ],
  bags: [
    U("photo-1553062407-98eeb64c6a62"), U("photo-1548036328-c9fa89d128fa"),
    U("photo-1584917865442-de89df76afd3"), U("photo-1524592094714-0f0654e20314"),
    U("photo-1524805444758-089113d48a6d"), U("photo-1511499767150-a48c234f7363")
  ],
  beauty: [
    U("photo-1596462502278-27bfdc403348"), U("photo-1522335789203-aabd1fc54bc9"),
    U("photo-1571781926291-c477ebfd024b"), U("photo-1620916566398-39f1143ab7be"),
    U("photo-1631730486572-226d1f595b68")
  ],
  tech: [
    U("photo-1511707171634-5f897ff02aa9"), U("photo-1592750475338-74b7b21085ab"),
    U("photo-1505740420928-5e560c06d30e"), U("photo-1523275335684-37898b6baf30"),
    U("photo-1583394835335-acd82e7dba99"), U("photo-1572569511254-d8f925fe2cbb")
  ]
};
/* Editorial photos for hero & banners */
const HERO_IMG = U("photo-1490481651871-ab68de25d43d", 1800);
const MEN_BANNER_IMG = U("photo-1516257984-b1b4d70fb4ab", 1200);
/* Soft editorial fallback tones per category */
const CATS = [
  { slug:"fashion", name:"Fashion", emoji:"🧥", grad:["#e9e5de","#cfc8bc"],
    subs:["Men's Clothing","Women's Clothing","T-Shirts","Shirts","Jeans & Trousers","Dresses","Hoodies & Sweatshirts","Jackets","Traditional Wear"] },
  { slug:"shoes", name:"Shoes & Sneakers", emoji:"👟", grad:["#e6e1d8","#c4bbaa"],
    subs:["Men's Shoes","Women's Shoes","Sneakers","Casual Shoes","Sports Shoes","Formal Shoes","Sandals & Slippers"] },
  { slug:"bags", name:"Bags & Accessories", emoji:"👜", grad:["#ece6db","#cbb694"],
    subs:["Backpacks","Handbags","Shoulder Bags","Wallets","Watches","Sunglasses","Belts","Jewelry","Fashion Accessories"] },
  { slug:"beauty", name:"Beauty & Skincare", emoji:"🧴", grad:["#f0e7e2","#d3bcb2"],
    subs:["Face Wash","Moisturizers","Serums","Sunscreens","Makeup","Lip Care","Hair Care","Beauty Tools"] },
  { slug:"tech", name:"Mobiles & Technology", emoji:"📱", grad:["#e4e5e7","#b9bdc4"],
    subs:["Smartphones","Mobile Covers","Chargers","Earbuds","Headphones","Smartwatches","Power Banks","Mobile Accessories","Tech Gadgets"] }
];
function p(id,name,brand,cat,sub,price,old,rating,reviews,colors,sizes,tags){
  return { id,name,brand,cat,sub,price,old,rating,reviews,colors,sizes,tags:tags||[] };
}
const PRODUCTS = [
  // ---- Fashion ----
  p(1,"Essential Crew Tee","UrbanBasics","fashion","T-Shirts",1890,2600,4.6,412,["Black","White","Grey"],SIZES.fashion,["trend","best"]),
  p(2,"Oxford Button-Down Shirt","Meridian","fashion","Shirts",4290,5600,4.5,238,["White","Blue","Navy"],SIZES.fashion,["new"]),
  p(3,"Slim-Fit Stretch Jeans","Denham&Co","fashion","Jeans & Trousers",5490,7200,4.7,655,["Blue","Black","Grey"],SIZES.fashion,["best"]),
  p(4,"Floral Midi Dress","Aurelle","fashion","Dresses",6890,9200,4.8,321,["Pink","Cream","Navy"],SIZES.fashion,["trend","new"]),
  p(5,"Heavyweight Pullover Hoodie","NorthLoop","fashion","Hoodies & Sweatshirts",4990,6400,4.6,508,["Charcoal","Olive","Black"],SIZES.fashion,["best"]),
  p(6,"Classic Bomber Jacket","Vantage","fashion","Jackets",9490,12800,4.7,187,["Black","Brown","Olive"],SIZES.fashion,["trend"]),
  p(7,"Men's Kurta — Cotton Silk","Saanjh","fashion","Traditional Wear",5290,6900,4.5,144,["Cream","Navy","Brown"],SIZES.fashion,["new"]),
  p(8,"Women's Embroidered Kurta","Saanjh","fashion","Traditional Wear",6450,8300,4.8,266,["Beige","Green","Pink"],SIZES.fashion,["best"]),
  p(9,"Relaxed Chino Trousers","Denham&Co","fashion","Jeans & Trousers",4190,5400,4.4,158,["Beige","Navy","Olive"],SIZES.fashion,[]),
  p(10,"Linen Summer Shirt","Meridian","fashion","Shirts",3890,4900,4.5,201,["White","Beige","Blue"],SIZES.fashion,["trend"]),
  p(11,"Pleated Maxi Dress","Aurelle","fashion","Dresses",7990,10500,4.9,178,["Black","Navy"],SIZES.fashion,["deal"]),
  p(12,"Zip-Through Track Jacket","NorthLoop","fashion","Jackets",5990,7800,4.3,97,["Grey","Black"],SIZES.fashion,["new"]),
  // ---- Shoes ----
  p(13,"Court Classic Sneakers","Stride Lab","shoes","Sneakers",6990,9200,4.8,934,["White","Black","Grey"],SIZES.shoes,["trend","best"]),
  p(14,"Runner Pro Sports Shoes","Velocity","shoes","Sports Shoes",8490,11200,4.6,611,["Blue","Black","Red"],SIZES.shoes,["trend"]),
  p(15,"Leather Oxford Formal Shoes","Kensrow","shoes","Formal Shoes",9990,13500,4.7,322,["Brown","Black"],SIZES.shoes,["best"]),
  p(16,"Everyday Canvas Sneakers","Stride Lab","shoes","Casual Shoes",4290,5600,4.4,445,["White","Black","Olive"],SIZES.shoes,[]),
  p(17,"Women's Block-Heel Pumps","Aurelle","shoes","Women's Shoes",7490,9800,4.5,203,["Black","Beige","Red"],SIZES.shoes,["new"]),
  p(18,"Comfort Slide Sandals","Coastline","shoes","Sandals & Slippers",2490,3300,4.3,388,["Black","Brown","Blue"],SIZES.shoes,["deal"]),
  p(19,"Men's Loafers — Suede","Kensrow","shoes","Men's Shoes",8790,11500,4.6,167,["Brown","Navy"],SIZES.shoes,["new"]),
  p(20,"Chunky Street Sneakers","Velocity","shoes","Sneakers",7990,10900,4.7,522,["White","Black","Grey"],SIZES.shoes,["trend","deal"]),
  // ---- Bags & Accessories ----
  p(21,"Urban Commuter Backpack","Carryon","bags","Backpacks",5490,7200,4.7,733,["Black","Grey","Navy"],SIZES.one,["best"]),
  p(22,"Structured Tote Handbag","Milano Belle","bags","Handbags",8290,11000,4.8,356,["Brown","Black","Beige"],SIZES.one,["trend"]),
  p(23,"Leather Shoulder Bag","Milano Belle","bags","Shoulder Bags",6990,9400,4.6,244,["Black","Brown"],SIZES.one,["new"]),
  p(24,"Slim Bifold Wallet","Carryon","bags","Wallets",2290,3100,4.5,690,["Black","Brown","Navy"],SIZES.one,["best","deal"]),
  p(25,"Classic Chronograph Watch","Meridian Time","bags","Watches",12900,16800,4.9,411,["Silver","Gold","Black"],SIZES.one,["trend","best"]),
  p(26,"Polarized Aviator Sunglasses","Sunhaus","bags","Sunglasses",3490,4600,4.4,289,["Black","Gold","Silver"],SIZES.one,[]),
  p(27,"Reversible Leather Belt","Kensrow","bags","Belts",1990,2700,4.3,175,["Black","Brown"],SIZES.one,[]),
  p(28,"Minimal Gold Pendant Set","Aurelle Jewels","bags","Jewelry",4590,6200,4.6,132,["Gold","Silver"],SIZES.one,["new"]),
  p(29,"Canvas Belt Bag","Carryon","bags","Fashion Accessories",2990,3900,4.4,208,["Black","Olive","Beige"],SIZES.one,["trend"]),
  // ---- Beauty ----
  p(30,"Gentle Foaming Face Wash","Glowlab","beauty","Face Wash",1290,1700,4.6,845,["One Size"],SIZES.one,["best"]),
  p(31,"Hydra Boost Moisturizer","Glowlab","beauty","Moisturizers",2490,3200,4.7,623,["One Size"],SIZES.one,["trend"]),
  p(32,"Vitamin C Brightening Serum","Pure Radiance","beauty","Serums",3690,4900,4.8,517,["One Size"],SIZES.one,["best","trend"]),
  p(33,"SPF 50 Invisible Sunscreen","Sunhaus","beauty","Sunscreens",2190,2800,4.6,738,["One Size"],SIZES.one,["best"]),
  p(34,"Velvet Matte Lipstick","Lumière","beauty","Makeup",1690,2300,4.5,902,["Red","Pink","Brown"],SIZES.one,["deal"]),
  p(35,"Tinted Lip Balm Trio","Lumière","beauty","Lip Care",1190,1600,4.4,410,["Pink","Red"],SIZES.one,["new"]),
  p(36,"Argan Repair Hair Oil","Pure Radiance","beauty","Hair Care",1890,2500,4.7,366,["One Size"],SIZES.one,[]),
  p(37,"Pro Blending Brush Set","Lumière","beauty","Beauty Tools",2790,3700,4.5,188,["One Size"],SIZES.one,["new"]),
  // ---- Tech ----
  p(38,"Pulse X5 Smartphone","NovaTech","tech","Smartphones",84990,96000,4.7,1240,["Black","Blue","Silver"],SIZES.one,["trend","best"]),
  p(39,"Aurora Buds Pro — ANC","NovaTech","tech","Earbuds",12990,16900,4.6,1832,["Black","White"],SIZES.one,["trend","best"]),
  p(40,"Studio Over-Ear Headphones","NovaTech","tech","Headphones",21990,28000,4.8,764,["Black","Beige"],SIZES.one,["new"]),
  p(41,"FitPulse 2 Smartwatch","Pikewell","tech","Smartwatches",15990,21000,4.5,921,["Black","Silver","Gold"],SIZES.one,["trend"]),
  p(42,"65W GaN Fast Charger","Voltix","tech","Chargers",3490,4600,4.7,1105,["White","Black"],SIZES.one,["best"]),
  p(43,"Slim Armor Mobile Cover","CaseCraft","tech","Mobile Covers",1490,2100,4.4,1580,["Black","Blue","Grey"],SIZES.one,["deal"]),
  p(44,"20,000mAh Power Bank","Voltix","tech","Power Banks",5990,7800,4.6,1341,["Black","White"],SIZES.one,["best"]),
  p(45,"MagSafe Grip Stand","CaseCraft","tech","Mobile Accessories",2790,3600,4.3,267,["Black","Silver"],SIZES.one,["new"]),
  p(46,"Mini Bluetooth Speaker","Pikewell","tech","Tech Gadgets",4990,6600,4.5,745,["Black","Blue","Red"],SIZES.one,["trend","deal"])
];
const TESTIMONIALS = [
  { name:"Ayesha K.", city:"Lahore", stars:5, text:"The quality genuinely surprised me for the price. My order arrived in Lahore within two days, beautifully packed." },
  { name:"Bilal R.", city:"Karachi", stars:5, text:"Bought sneakers and a watch — both original, both flawless. UrbanCart is now my default store." },
  { name:"Sana M.", city:"Islamabad", stars:4, text:"Easy returns and a really smooth checkout. The skincare range is excellent and always fresh stock." }
];