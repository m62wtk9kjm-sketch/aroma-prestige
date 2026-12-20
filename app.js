const RAW_CATALOG = [
  ['Lattafa','Para ella','Yara|Yara Tous|Yara Moi|Yara Candy|Mayar|Mayar Natural Intense|Eclaire|Haya|Fakhar Rose|Ana Abiyedh Poudree|Bade’e Al Oud Sublime|Bade’e Al Oud Amethyst|Sehr|Affection|Qaed Al Fursan Unlimited|Hayaati Florence|Hayaati Gold Elixir|Al Nashama|Lail Maleki|Rouat Al Musk'],
  ['Lattafa','Para él','Asad|Asad Bourbon|Asad Zanzibar|Qaed Al Fursan Untamed|Liam Blue Shine|Musamam Black Intense|Oud Najdia|Al Nashama Caprice|Al Qiam Silver|Raghba Wood Intense|Fakhar Black|Najdia Tribute|Al Dur Al Maknoon Silver|Al Dur Al Maknoon Gold|Tharwah Silver|Tharwah Gold|Hayaati|Ameer Al Oudh Intense Oud|Qaa’ed|Ra’ed Luxe'],
  ['Lattafa','Unisex','Khamrah|Khamrah Qahwa|Khamrah Dukhan|Nebras|Teriaq|Teriaq Intense|Angham|Vintage Radio|Liam Grey|Honor & Glory|Ajwad|Musamam White Intense|Atlas|Ishq Al Shuyukh Silver|Oud Mood|Ajayeb Dubai Portrait|Al Qiam Gold|Art of Arabia I|Art of Arabia II|Art of Arabia III'],
  ['Maison Alhambra','Para ella','Delilah|Leonie|Lovely Cherie|Bright Peach|Infini Rose|Narissa Rouge|La Vita Bella|Opera Noir|Glacier Bella|Kismet for Women|Rose Petals|Glossy|Chants Tenderina|Como Moiselle|Victorioso Legend for Her|Jean Lowe Vibe|Jean Lowe Matiere|Very Velvet Orchid|Versencia Crystal|Pink Velvet'],
  ['Maison Alhambra','Para él','Amber & Leather|Tobacco Touch|Woody Oud|Jean Lowe Immortel|The Tux|Hercules|Glacier Pour Homme|Kismet for Men|Smoky Touch|Sceptre Bronzite|Sceptre Malachite|Victorioso|Victorioso Nero|Victorioso Legend|Perseus|Galatea|Salvo|Salvo Intense|Signatures No. I|Signatures No. II'],
  ['Maison Alhambra','Unisex','Kismet Magic|Porto Neroli|Fabulo Intense|Jean Lowe Nouveau|Baroque Rouge 540|Baroque Satin Oud|Exclusif Tabac|Exclusif Oud|Exclusif Rose|Exclusif Saffron|Chants Tropical|Lovely Cherie Intense|Fortnight|Victorioso Myth|Jorge Di Profumo Deep Blue|Flaming Elixir|Avant|Avant Silk|Sceptre Oceana|Glacier Le Noir'],
  ['Armaf','Para ella','Club de Nuit White Imperiale|Club de Nuit Maleka|Club de Nuit Woman|Club de Nuit Intense Woman|Club de Nuit Sillage Femme|Club de Nuit Milestone Femme|Hunter Woman|Tag Her|Le Parfait Pour Femme|Odyssey Candee|Odyssey Limoni Fresh|Aura Fresh Femme|El Cielo|Tres Nuit Valentina|Niche Pink Coral|Niche Oud|Niche Bucephalus X|Niche Red Ruby|Niche Sapphire|Le Parfait Mon Amour'],
  ['Armaf','Para él','Club de Nuit Intense Man|Club de Nuit Intense Man Limited Edition|Club de Nuit Urban Man Elixir|Club de Nuit Iconic|Club de Nuit Precieux I|Club de Nuit Precieux IV|Odyssey Homme|Odyssey Homme White Edition|Odyssey Mandarin Sky|Odyssey Mega|Odyssey Wild One|Odyssey Tyrant|Hunter Intense|Ventana|Tag Him|Le Parfait Pour Homme|Craze|Craze Noir|Radical Blue|Radical Brown|Tres Nuit|Legesi Homme|Derby Club House|Aura Fresh Man|Club de Nuit Sillage|Club de Nuit Milestone|Club de Nuit Untold|Club de Nuit Blue Iconic|Club de Nuit Urban Man|Niche Oud|Niche Black Onyx|Niche Platinum'],
  ['Armaf','Unisex','Club de Nuit Milestone|Club de Nuit Sillage|Club de Nuit Untold|Odyssey Limoni|Odyssey Aoud|Odyssey Candee|Niche Oud|Niche Gold|Niche White Imperiale|Niche Sapphire'],
  ['Afnan','Para ella','Souvenir Floral Bouquet|Souvenir Desert Rose|Supremacy Pink|Rare Tiffany|Mystique Bouquet|9AM Pour Femme|9AM Dive Pour Femme|Turathi Electric|Historic Olmeda|Modest Deux|Ornament Pour Femme|Mirsaal With Love'],
  ['Afnan','Para él','9PM|9PM Rebel|9PM Dive|9AM Dive|Supremacy Silver|Supremacy Collector’s Edition|Supremacy Not Only Intense|Supremacy Incense|Supremacy In Oud|Turathi Blue|Turathi Brown|Modest Une|Rare Carbon|Historic Doria|Tribute Blue|Highness III|Mirsaal Of Trust|Supremacy In Heaven|Rare Reef|Souvenir Floral Bouquet'],
  ['Afnan','Unisex','Supremacy In Oud|Supremacy In Heaven|Supremacy Incense|Musk Abiyad|Ornament Pour Homme|Ornament Pour Femme|Souvenir Floral Bouquet|Souvenir Desert Rose'],
  ['Rasasi','Para ella','Hawas for Her|La Yuqawam Jasmine Wisp|Shuhrah Pour Femme|Sotoor Waaw|Qasamat Ebhar|Daarej Pour Women|Chastity Women|Emotion Women|Al Hobb Al Abady|Musk Hareer|Junoon Velvet'],
  ['Rasasi','Para él','Hawas for Him|Hawas Ice|Hawas Black|Hawas Elixir|La Yuqawam Homme|Shuhrah Pour Homme|Fattan|Sotoor Taa|Qasamat Rasana|Daarej Pour Homme|Al Wisam Day|Egra|Kun Mukhtalifan|Chastity Men|Emotion Men|Al Hobb Al Hakiki|Musk Naqaya|Khaltat Al Khasa'],
  ['Rasasi','Unisex','Hawas Ice|La Yuqawam Ambergris Showers|Qasamat Bareeq|Qasamat Morhaf|Mukhallat Oudh Al Mubakhar|Oudh Al Misk|Al Ward Al Musk|Musk Hareer'],
  ['Swiss Arabian','Para ella','Shaghaf for Women|Shaghaf Oud Tonka|Layali|Amaali|Gharaam|Inara|Sehr Al Sheila|Casablanca Lily|Wisal|Wisal Dhahab|Raaqi|Hayaam'],
  ['Swiss Arabian','Para él','Edge Intense|Pure Instinct|Shaghaf for Men|Intense Pride|Gharaam|Valencia|Musk Malaki|Classic|Hayaam|Intense Pride Sport'],
  ['Swiss Arabian','Unisex','Shaghaf Oud|Shaghaf Oud Azraq|Shaghaf Oud Aswad|Casablanca|Shaghaf Oud Abyad|Shaghaf Oud Ahmar|Shaghaf Oud Elixir|Shaghaf Oud Tonka|Oud 07|Musk 01'],
  ['Al Haramain','Para ella','L’Aventure Femme|Junoon Noir|Junoon Rose|Portfolio Neroli Canvas|Portfolio Royale Stallion|Musk Maliki|Opulent Saffron|Amber Oud Ruby Edition|Amber Oud Rose Edition|L’Aventure Rose'],
  ['Al Haramain','Para él','L’Aventure Intense|Detour Noir|Detour Eco|Detour Rouge|Amber Oud Tobacco Edition|Amber Oud Carbon Edition|Amber Oud Aqua Dubai|Amber Oud Dubai Night|Portfolio Neroli Canvas|Portfolio Royale Stallion|Oud Cambodi|Oud Cambodi Intense|Musk Maliki|Amber Oud Private Edition|L’Aventure Knight'],
  ['Al Haramain','Unisex','Amber Oud Gold Edition|Amber Oud Aqua Dubai|Amber Oud Dubai Night|Amber Oud Ruby Edition|Amber Oud Tobacco Edition|Amber Oud Carbon Edition|Amber Oud Exclusif Bleu|Amber Oud Exclusif Emerald|Oud 36|Portfolio Floral Sculpture'],
  ['Paris Corner','Para ella','Khair Pistachio|Khair Confection|Khair Felicity|Qissa Delicious|Qissa Pink|Qissa Blue|Taskeen Marina|Taskeen Lactea Divina|December Vanilla|Pear Potion|North Stag Expressions Deux|Emir Vibrant Orange & Neroli'],
  ['Paris Corner','Para él','Emir Voux Elegante|Emir Celestial|Emir Rich Santal|Emir Wild and Tobacco|North Stag Neuf|North Stag Deux|North Stag Expressions IV Quatre|Rifaaqat|Rifaaqat Adorn|Mawj Moscow Mule|Mawj Appletini|Emir Super Crush|Emir Frenetic Homme Intense|Emir Fire Your Desire'],
  ['Paris Corner','Unisex','Khair Fusion|Emir Fire Your Desire|Emir Vibrant Vetiver Delight|Nouf|Mawj|Mawj Cognac Blaze|Mawj London|Mawj Moscow Mule|Qissa Delicious|December Vanilla|Tiramisu Caramel|A Chaos In The Ocean|A Chaos In The Beautiful Mind|Jardin De La Rose'],
  ['Fragrance World','Para ella','Elysia Femme|Elysia Vanilla|Elysia Musk|Barakkat Gentle Gold|Barakkat Aqua Stellar|Barakkat Ambre Eve|Proud Of You For Her|La Uno Million|Just Azraq Pour Femme|Mayar Cherry Intense'],
  ['Fragrance World','Para él','Imperium|Intro Aftermath|Proud Of You Absolute|Just Azraq|Jack Of Clubs|Suits|Apex|Tobacco Myth|Aether|Barakkat Aqua Aevum|Barakkat Rouge 540 Extrait|John Gustav Homme|Star Men Nebula|Frenetic Homme Intense'],
  ['Fragrance World','Unisex','Barakkat Rouge 540|Barakkat Satin Oud|Barakkat Gentle Gold|Barakkat Ambre Eve|Royal Blend|Royal Blend Nero|Moonlit Night|Cocktail Intense|After Effect|Oud Wonder|Aether|French Portrait'],
  ['Ard Al Zaafaran','Para ella','Dirham Wardi|Bint Hooran|Hayaati|Shams Al Emarat Khususi|Hareem Al Sultan Gold|Hareem Al Sultan Blue|Jazzab Gold|Al Ibdaa Gold|Ahlam Al Arab|Mousuf Wardi'],
  ['Ard Al Zaafaran','Para él','Dirham|Dirham Gold|Midnight Oud|Oud 24 Hours|Al Dirgham Limited Edition|Jazzab Silver|Al Ibdaa Silver|Al Sayaad|Mousuf|Oud Romancea'],
  ['Ard Al Zaafaran','Unisex','Mousuf|Oud 24 Hours Majestic Gold|Shams Al Emarat Khususi|Hareem Al Sultan|Bakhour Rose Oud|Oud Romancea|Midnight Oud|Dirham Oud'],
  ['Ajmal','Para ella','Aristocrat for Her|Evoke Silver Edition for Her|Shadow for Her|Sacrifice for Her|Raindrops|Wisal|Wisal Dhahab|Sacred Love|Cerise|Violet Musc'],
  ['Ajmal','Para él','Aristocrat for Him|Evoke Gold for Him|Kuro|Shadow for Him|Sacrifice for Him|Blu|Chivalry|Carbon|Silver Shade|Zeal'],
  ['Ajmal','Unisex','Amber Wood|Mukhallat Dahn Al Oudh Moattaq|Oud Touch|Wisal Dhahab|Wisal Layl|Musk Silk Supreme|Amber Musc|Musk Rose'],
  ['Khadlaj','Para ella','Hareem Al Sultan Gold|Hareem Al Sultan Silver|Hareem Al Sultan Blue|Hareem Al Sultan Velvet Musk|Shiyaaka Gold|Nuha|Nuha Vanilla|Nuha Pink|Karus Secret Musk|Empire Victor'],
  ['Khadlaj','Para él','Karus Blu Spice|Stellar Oud|Shiyaaka Blue|Empire Crown|Empire Victor|Island Dreams|Musk Al Sabah|Oud Pour Noble|Valor Enigma|Luminous Waves'],
  ['Khadlaj','Unisex','Hareem Al Sultan|Karus Amber Gold|Karus Secret Musk|Oud Pour Noble|Musk Al Sabah|Island Dreams|Shiyaaka Gold|Shiyaaka Blue'],
  ['Al Wataniah','Para ella','Tiara|Sabah Al Ward|Rose Mystery|Durrat Al Aroos|Kayaan Gold|Kayaan Now|Watani Noir|Watani Intense'],
  ['Al Wataniah','Para él','Kayaan Classic|Kayaan Terra|Kayaan Gold Edition|Oud Mystery Intense|Kayaan Now|Watani Intense|Al Layl|Ghala'],
  ['Al Wataniah','Unisex','Oud Mystery Intense|Sabah Al Ward|Kayaan Gold|Kayaan Terra'],
  ['Zimaya','Para ella','Fatima Pink|Fatima Velvet Love|Tiramisu Caramel|Zukhruf Cherry|A La Rose|Rabab Gems|Mazaaj Infused|Mazaaj Rhythm'],
  ['Zimaya','Para él','Sharaf Blend|Rabab|Mazaaj|Mazaaj Oud|Zukhruf Black|Zukhruf Heart|Ghyoom|Magma Love'],
  ['Zimaya','Unisex','Sharaf Divine|Rabab Gems|Oud Is Great|Mazaaj Infused|Mazaaj|Zukhruf|Sharaf Blend|Tiramisu Caramel'],
  ['Rayhaan','Para ella','Divine|Velvet|Crimson|Flame|Imperial Rose|Jungle Vibe for Her'],
  ['Rayhaan','Para él','Imperia|Jungle Vibe|Ocean Rush|Obsidian|Terra|Nocturno|Crimson|Flame|Bold|Pacific'],
  ['Rayhaan','Unisex','Velvet|Mystic|Oud|Amber|Jungle Vibe'],
  ['Gulf Orchid','Para ella','Vanilla Addiction|Sweet Heaven|Pink Breeze|Sama Dubai|Blueberry Musk'],
  ['Gulf Orchid','Para él','Musk Addiction|Woody Oud|Santal|Blue Oud|Oud Al Layl'],
  ['Gulf Orchid','Unisex','White Musk|Rose Musk|Vanilla Addiction|Sama Dubai|Musk Addiction'],
  ['Nusuk','Para ella','Ana Al Awwal|Ana Al Awwal Rose|Maa Arwaak|Ana Al Awwal Pink|Wasm Al Musk'],
  ['Nusuk','Para él','Ana Al Awwal Black|Ana Al Awwal Blue|Wasm Al Musk|Maa Arwaak Black|Safari'],
  ['Nusuk','Unisex','Ana Al Awwal|Maa Arwaak|Wasm Al Musk|Safari'],
  ['Arabiyat Prestige','Para ella','Marwa|La Di Da|Nyla|Al Noor|Haifa|Signature Rose'],
  ['Arabiyat Prestige','Para él','Marwa|Mahd Al Dhahab|Ishq|Nayel|Signature Blue'],
  ['Arabiyat Prestige','Unisex','Mahd Al Dhahab|Ishq|Nyla|Signature Musk'],
  ['Ahmed Al Maghribi','Para ella','Marj|Oud & Roses|Ignite Oud|Summer Oud'],
  ['Ahmed Al Maghribi','Para él','Kaaf|Blue Oud|Leather|Bin Shaikh'],
  ['Ahmed Al Maghribi','Unisex','Red Oud|Oud & Roses|Marj|Bin Shaikh']
];

const INSTAGRAM_IMAGES = new Map([
  ['Valentino|Born in Roma Eau de Parfum','valentino-born-in-roma.jpg'],
  ['Jean Paul Gaultier|Le Beau','jpg-le-beau.jpg'],
  ['Dior|Sauvage Eau de Toilette','dior-sauvage.jpg'],
  ['Jean Paul Gaultier|Scandal','jpg-scandal.jpg'],
  ['Azzaro|The Most Wanted Eau de Parfum Intense','azzaro-most-wanted.jpg'],
  ['ROMASS|Eau de Parfum','romass.jpg'],
  ['Rabanne|Invictus Victory Elixir','invictus-victory-elixir.jpg'],
  ['Bond No. 9|New York Nights','bond-no-9-new-york-nights.jpg']
]);
const INSTAGRAM_FEATURED = new Set(INSTAGRAM_IMAGES.keys());
const BESTSELLERS = new Set(INSTAGRAM_FEATURED);
RAW_CATALOG.unshift(
  ['Valentino','Para él','Born in Roma Eau de Parfum'],
  ['Jean Paul Gaultier','Para él','Le Beau|Scandal'],
  ['Dior','Para él','Sauvage Eau de Toilette'],
  ['Azzaro','Para él','The Most Wanted Eau de Parfum Intense'],
  ['ROMASS','Unisex','Eau de Parfum'],
  ['Rabanne','Para él','Invictus Victory Elixir'],
  ['Bond No. 9','Unisex','New York Nights']
);
const COLORWAYS = [['#201b16','#c5a45e','#80622d','#dfc77f','#80662f'],['#18191b','#b99a5a','#735b32','#d4bd78','#7b6233'],['#241c18','#b88a4d','#72512b','#d9ba70','#815d2f'],['#201e19','#d1b35f','#80602b','#e2cf87','#80602e']];
const slugify = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const GENERATED_PRODUCTS = RAW_CATALOG.flatMap(([brand,category,names],groupIndex) => names.split('|').map((name,index) => {
  const colors = COLORWAYS[(groupIndex + index) % COLORWAYS.length];
  const key = `${brand}|${name}`;
  return {id:`${slugify(brand)}-${slugify(name)}-${category.toLowerCase().replaceAll(' ','-')}`,name,brand,category,family:INSTAGRAM_FEATURED.has(key)?'En Instagram':'Perfume árabe',notes:'Consulta disponibilidad por WhatsApp',price:null,badge:BESTSELLERS.has(key)?'MÁS VENDIDO':INSTAGRAM_FEATURED.has(key)?'EN INSTAGRAM':'',image:INSTAGRAM_IMAGES.get(key)||null,colors,fill:`${62 + (index % 4) * 5}%`};
}));
const PRODUCTS_BY_KEY = new Map();
for (const product of GENERATED_PRODUCTS) {
  PRODUCTS_BY_KEY.set(`${product.brand}|${product.name}`.toLocaleLowerCase('es'), product);
}
for (const item of (window.EXTRA_PRODUCTS || [])) {
  const key = `${item.brand}|${item.name}`.toLocaleLowerCase('es');
  const current = PRODUCTS_BY_KEY.get(key);
  if (current) {
    if (!current.image) current.image = item.image;
  } else {
    const colors = COLORWAYS[PRODUCTS_BY_KEY.size % COLORWAYS.length];
    PRODUCTS_BY_KEY.set(key, {
      id: `${slugify(item.brand)}-${slugify(item.name)}-${item.category.toLowerCase().replaceAll(' ','-')}`,
      brand: item.brand,
      name: item.name,
      category: item.category,
      family: 'Fragancia de catálogo',
      notes: 'Consulta disponibilidad por WhatsApp',
      price: null,
      badge: '',
      image: item.image,
      colors,
      fill: '70%'
    });
  }
}
const PRODUCTS = [...PRODUCTS_BY_KEY.values()];

const STORAGE_CART = 'aroma_prestige_cart_v1';
const STORAGE_ORDERS = 'aroma_prestige_orders_v1';
// Add the shop's WhatsApp number here in international format, digits only.
const SHOP_WHATSAPP = '18298382310';
const formatter = new Intl.NumberFormat('es-DO', {maximumFractionDigits:0});
let activeCategory = 'Todos';
let shownProductCount = 24;
let cart = readStorage(STORAGE_CART, {});
const validProductIds = new Set(PRODUCTS.map(product => product.id));
cart = Object.fromEntries(Object.entries(cart).filter(([id, quantity]) => validProductIds.has(id) && Number.isInteger(quantity) && quantity > 0));
let toastTimer;

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast('No pudimos guardar los cambios en este dispositivo.');
    return false;
  }
}

function money(value) {
  if (value == null) return 'Precio por consultar';
  return `RD$ ${formatter.format(value)}`;
}

function escapeSvgText(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
}

function generatedProductImage(product) {
  const [halo, liquid, liquidDark, metal, metalDark] = product.colors;
  const brand = escapeSvgText(product.brand.slice(0,25));
  const name = escapeSvgText(product.name.slice(0,26));
  const variant = [...product.id].reduce((value, char) => value + char.charCodeAt(0), 0) % 3;
  const body = variant === 0
    ? '<rect x="96" y="142" width="208" height="280" rx="44"/>'
    : variant === 1
      ? '<path d="M120 140 Q120 116 145 108 L165 96 L165 72 L235 72 L235 96 L255 108 Q280 116 280 140 L280 378 Q280 420 238 420 L162 420 Q120 420 120 378Z"/>'
      : '<path d="M116 135 Q116 112 140 106 L158 96 L158 68 L242 68 L242 96 L260 106 Q284 112 284 135 L300 368 Q304 420 250 420 L150 420 Q96 420 100 368Z"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#211d17"/><stop offset="1" stop-color="#11100e"/></linearGradient><radialGradient id="glow"><stop stop-color="${halo}" stop-opacity=".62"/><stop offset="1" stop-color="#171511" stop-opacity="0"/></radialGradient><linearGradient id="glass" x2="1"><stop stop-color="${liquidDark}"/><stop offset=".25" stop-color="${liquid}"/><stop offset=".58" stop-color="${metal}"/><stop offset="1" stop-color="${liquidDark}"/></linearGradient><linearGradient id="cap" x2="1"><stop stop-color="${metalDark}"/><stop offset=".45" stop-color="${metal}"/><stop offset="1" stop-color="${metalDark}"/></linearGradient><filter id="shadow" x="-30%" y="-20%" width="160%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="16" flood-color="#000" flood-opacity=".55"/></filter></defs><rect width="400" height="520" fill="url(#bg)"/><circle cx="200" cy="276" r="190" fill="url(#glow)"/><text x="200" y="40" text-anchor="middle" fill="#d1b86d" font-family="Arial,sans-serif" font-size="13" letter-spacing="4">AROMA_PRESTIGE</text><g filter="url(#shadow)"><rect x="156" y="77" width="88" height="55" rx="7" fill="url(#cap)"/><rect x="145" y="128" width="110" height="24" rx="4" fill="url(#cap)"/>${body.replace(/\/>$/, ' fill="url(#glass)" stroke="'+metal+'" stroke-opacity=".65" stroke-width="3"/>')}<path d="M139 164 Q126 172 126 192 L126 361 Q126 397 158 405" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="9" stroke-linecap="round"/><rect x="129" y="239" width="142" height="112" rx="5" fill="#171511" fill-opacity=".84" stroke="${metal}" stroke-opacity=".9"/><text x="200" y="271" text-anchor="middle" fill="#d7c27e" font-family="Arial,sans-serif" font-size="11" letter-spacing="1.3">${brand}</text><path d="M151 284H249" stroke="${metal}" stroke-opacity=".55"/><text x="200" y="313" text-anchor="middle" fill="#f6f0df" font-family="Georgia,serif" font-size="${name.length>20?12:15}">${name}</text><text x="200" y="336" text-anchor="middle" fill="#c9c0aa" font-family="Arial,sans-serif" font-size="8" letter-spacing="2">EAU DE PARFUM</text></g><text x="200" y="486" text-anchor="middle" fill="#c9c1ad" font-family="Arial,sans-serif" font-size="10" letter-spacing="2">DISEÑO REFERENCIAL</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallbacks(container) {
  container.querySelectorAll('img[data-fallback-src]').forEach(image => {
    const useFallback = () => {
      if (image.dataset.fallbackApplied) return;
      image.dataset.fallbackApplied = 'true';
      image.src = image.dataset.fallbackSrc;
      image.classList.add('generated-product-image');
    };
    image.addEventListener('error', useFallback, {once:true});
    if (image.complete && image.naturalWidth === 0) useFallback();
  });
}

function productArt(product) {
  const imageAlt = product.image
    ? `${product.brand} ${product.name}, foto de producto`
    : `Ilustración de frasco AROMA_PRESTIGE para ${product.brand} ${product.name}`;
  const fallbackImage = generatedProductImage(product);
  const productVisual = product.image
    ? `<img class="product-photo" src="${product.image}" data-fallback-src="${fallbackImage}" alt="${imageAlt}" loading="lazy">`
    : `<img class="product-photo generated-product-image" src="${fallbackImage}" alt="${imageAlt}" loading="lazy">`;
  return `<div class="product-visual${product.image?' instagram-image':''}" style="--halo:${halo};--liquid:${liquid};--liquid-dark:${liquidDark};--metal:${metal};--metal-dark:${metalDark};--fill:${product.fill}">
    ${product.badge ? `<span class="visual-badge">${product.badge}</span>` : ''}
    ${productVisual}
    <button class="quick-add" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">＋ Agregar al carrito</button>
  </div>`;
}

function visibleProducts() {
  const query = document.getElementById('searchInput').value.trim().toLocaleLowerCase('es');
  let products = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const searchable = `${product.name} ${product.brand} ${product.category} ${product.family} ${product.notes}`.toLocaleLowerCase('es');
    return matchesCategory && searchable.includes(query);
  });

  const sort = document.getElementById('sortSelect').value;
  if (sort === 'price-up') products = [...products].sort((a,b) => a.price - b.price);
  if (sort === 'price-down') products = [...products].sort((a,b) => b.price - a.price);
  return products;
}

function productCardMarkup(product) {
  return `
    <article class="product-card">
      ${productArt(product)}
      <div class="product-info">
        <div class="product-meta"><span>${product.brand}</span><span>${product.category}</span></div>
        <h3>${product.name}</h3>
        <p class="product-note">${product.family} · ${product.notes}</p>
        <button class="availability-button" data-inquire="${product.id}" aria-label="Consultar disponibilidad de ${product.name}">Consultar por WhatsApp <span>↗</span></button>
        <div class="product-bottom"><span class="price">${money(product.price)}</span><button class="add-mobile" data-add="${product.id}" aria-label="Agregar ${product.name}">＋</button></div>
      </div>
    </article>`;
}

function renderInstagramBestSellers() {
  const bestSellers = PRODUCTS.filter(product => BESTSELLERS.has(`${product.brand}|${product.name}`));
  const grid = document.getElementById('bestsellerGrid');
  grid.innerHTML = bestSellers.map(productCardMarkup).join('');
  attachImageFallbacks(grid);
}

function renderProducts() {
  const products = visibleProducts();
  const shown = products.slice(0, shownProductCount);
  const grid = document.getElementById('productGrid');
  grid.innerHTML = shown.map(productCardMarkup).join('');
  attachImageFallbacks(grid);
  document.getElementById('emptyState').classList.toggle('hidden', products.length !== 0);
  document.getElementById('catalogProgress').textContent = products.length ? `Mostrando ${shown.length} de ${products.length} fragancias` : '';
  document.getElementById('showMore').classList.toggle('hidden', shown.length >= products.length);
}

function addToCart(id) {
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;
  cart[id] = (cart[id] || 0) + 1;
  saveStorage(STORAGE_CART, cart);
  renderCart();
  showToast(`${product.name} se agregó a tu carrito.`);
}

function openAvailabilityInquiry(id) {
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;
  const dialog = document.getElementById('availabilityDialog');
  document.getElementById('availabilityProduct').textContent = `${product.brand} · ${product.name}`;
  dialog.dataset.product = product.name;
  dialog.showModal();
}

function sendAvailabilityInquiry(status) {
  const dialog = document.getElementById('availabilityDialog');
  if (!SHOP_WHATSAPP) {
    showToast('Estamos configurando el WhatsApp de la tienda. Escríbenos por Instagram.');
    window.open('https://ig.me/m/____shop.aromaprestige', '_blank', 'noopener');
    return;
  }
  const message = `Hola, quisiera consultar si el perfume ${dialog.dataset.product} está ${status}.`;
  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  dialog.close();
}

function cartQuantity() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function renderCart() {
  const items = PRODUCTS.filter(product => cart[product.id] > 0);
  const count = cartQuantity();
  const cartCount = document.getElementById('cartCount');
  cartCount.textContent = count;
  cartCount.setAttribute('aria-label', `${count} productos en el carrito`);
  document.getElementById('drawerCount').textContent = `(${count})`;
  document.getElementById('cartEmpty').classList.toggle('hidden', items.length > 0);
  document.getElementById('cartFooter').classList.toggle('hidden', items.length === 0);

  document.getElementById('cartItems').innerHTML = items.map(product => `
    <div class="cart-line">
      <div class="cart-thumb" style="--mini:${product.colors[1]}"><div class="mini-bottle"></div></div>
      <div><small>${product.brand}</small><h4>${product.name}</h4><strong>${money(product.price)}</strong>
        <div class="quantity"><button data-qty="${product.id}" data-change="-1" aria-label="Quitar una unidad de ${product.name}">−</button><span>${cart[product.id]}</span><button data-qty="${product.id}" data-change="1" aria-label="Agregar una unidad de ${product.name}">＋</button><button class="remove-item" data-remove="${product.id}">Eliminar</button></div>
      </div><strong>${product.price == null ? 'A consultar' : money(product.price * cart[product.id])}</strong>
    </div>`).join('');

  const total = items.reduce((sum, product) => sum + product.price * cart[product.id], 0);
  document.getElementById('subtotal').textContent = items.some(product => product.price == null) ? 'Precio por consultar' : money(total);
}

function changeQuantity(id, amount) {
  const next = (cart[id] || 0) + amount;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  saveStorage(STORAGE_CART, cart);
  renderCart();
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','false');
  document.getElementById('overlay').classList.add('open');
  document.body.classList.add('drawer-open');
  document.getElementById('closeCart').focus();
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','true');
  document.getElementById('overlay').classList.remove('open');
  document.body.classList.remove('drawer-open');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function prepareCheckout() {
  const lines = PRODUCTS.filter(product => cart[product.id] > 0)
    .map(product => `${cart[product.id]} × ${product.name} — ${product.price == null ? 'precio a consultar' : money(product.price * cart[product.id])}`);
  const total = PRODUCTS.every(product => product.price != null || !cart[product.id])
    ? PRODUCTS.reduce((sum, product) => sum + (product.price || 0) * (cart[product.id] || 0), 0)
    : null;
  document.getElementById('orderSummary').textContent = `${lines.join('\n')}\nTotal de productos: ${cartQuantity()}\nSubtotal: ${total == null ? 'Precio por confirmar' : money(total)}`;
  closeCart();
  document.getElementById('checkoutDialog').showModal();
}

document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  shownProductCount = 24;
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
  renderProducts();
});

document.getElementById('searchInput').addEventListener('input', () => { shownProductCount = 24; renderProducts(); });
document.getElementById('sortSelect').addEventListener('change', renderProducts);
document.getElementById('showMore').addEventListener('click', () => { shownProductCount += 24; renderProducts(); });
document.getElementById('productGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(button.dataset.add);
  else {
    const inquiry = event.target.closest('[data-inquire]');
    if (inquiry) { openAvailabilityInquiry(inquiry.dataset.inquire); return; }
    const visual = event.target.closest('.product-visual');
    const card = visual?.closest('.product-card');
    const product = card && PRODUCTS.find(item => item.name === card.querySelector('h3')?.textContent && item.brand === card.querySelector('.product-meta span')?.textContent);
    if (product) openAvailabilityInquiry(product.id);
  }
});
document.getElementById('bestsellerGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) { addToCart(button.dataset.add); return; }
  const inquiry = event.target.closest('[data-inquire]');
  if (inquiry) { openAvailabilityInquiry(inquiry.dataset.inquire); return; }
  const visual = event.target.closest('.product-visual');
  const card = visual?.closest('.product-card');
  const product = card && PRODUCTS.find(item => item.name === card.querySelector('h3')?.textContent && item.brand === card.querySelector('.product-meta span')?.textContent);
  if (product) openAvailabilityInquiry(product.id);
});
document.getElementById('availabilityDialog').addEventListener('click', event => {
  const button = event.target.closest('[data-availability]');
  if (button) sendAvailabilityInquiry(button.dataset.availability);
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById('cartItems').addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) changeQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.change));
  if (removeButton) changeQuantity(removeButton.dataset.remove, -(cart[removeButton.dataset.remove] || 0));
});
document.getElementById('openCart').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
document.getElementById('overlay').addEventListener('click', closeCart);
document.getElementById('continueShopping').addEventListener('click', closeCart);
document.getElementById('checkoutButton').addEventListener('click', prepareCheckout);
document.getElementById('orderForm').addEventListener('submit', event => {
  event.preventDefault();
  if (cartQuantity() === 0) {
    document.getElementById('checkoutDialog').close();
    showToast('Tu carrito está vacío. Agrega una fragancia para continuar.');
    return;
  }

  const form = new FormData(event.currentTarget);
  const order = {
    id: `AP-${Date.now()}`,
    createdAt: new Date().toISOString(),
    customer: {name: form.get('name').trim(), phone: form.get('phone').trim(), address: form.get('address').trim()},
    items: PRODUCTS.filter(product => cart[product.id] > 0).map(product => ({id:product.id,name:product.name,price:product.price,quantity:cart[product.id]})),
    total: PRODUCTS.every(product => product.price != null || !cart[product.id])
      ? PRODUCTS.reduce((sum, product) => sum + (product.price || 0) * (cart[product.id] || 0), 0)
      : null
  };
  const previousOrders = readStorage(STORAGE_ORDERS, []);
  const saved = saveStorage(STORAGE_ORDERS, [...previousOrders, order]);
  cart = {};
  saveStorage(STORAGE_CART, cart);
  renderCart();
  event.currentTarget.reset();
  document.getElementById('checkoutDialog').close();
  showToast(saved ? `Pedido ${order.id} guardado en este dispositivo. Escríbenos por Instagram para confirmarlo.` : 'Pedido preparado. Escríbenos por Instagram para confirmarlo.');
});
document.getElementById('checkoutDialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCart();
});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('catalogCount').textContent = `${PRODUCTS.length} FRAGANCIAS · PRECIOS POR CONSULTAR`;
renderProducts();
renderInstagramBestSellers();
renderCart();

