/* ==========================================================================
   Kameleon – sklep zoologiczny (sandbox Akademii Integratora)
   Wspólny skrypt: katalog, koszyk, atrybucja UTM, dataLayer (GA4 e-commerce),
   nagłówek, stopka i pasek „Tryb Demo Akademii”.
   ========================================================================== */
(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  var K = (window.Kameleon = {});

  /* ---------- Katalog produktów ---------- */
  K.CURRENCY = 'PLN';
  K.PRODUCTS = [
    {
      id: 'KAM-PIES-001', slug: 'karma-natural-adult-12kg',
      name: 'Karma sucha Natural Adult z jagnięciną 12 kg', brand: 'Kameleon Natural',
      category: 'Pies', category2: 'Karma sucha', price: 189.99, oldPrice: 219.99, badge: 'Promocja',
      img: 'img/karma-pies.jpg', alt: 'Zielony worek suchej karmy dla psa z sylwetką psa, przed nim garść granulek',
      short: 'Karma dla dorosłych psów średnich i dużych ras. 60% mięsa, bez pszenicy i kukurydzy.',
      features: ['Jagnięcina i ryż jako pierwsze składniki', 'Bez pszenicy, kukurydzy i soi', 'Glukozamina na stawy', 'Starcza psu 25 kg na około 6 tygodni'],
      desc: 'Granulki średniej wielkości, które pies rozgryza zamiast połykać w całości. Jagnięcina jest łatwo strawna, więc karma sprawdza się u psów z wrażliwym brzuchem. Worek ma zamknięcie strunowe, karma nie wietrzeje do ostatniej porcji.'
    },
    {
      id: 'KAM-PIES-002', slug: 'legowisko-otulina-m',
      name: 'Legowisko ortopedyczne Otulina M', brand: 'Kameleon Home',
      category: 'Pies', category2: 'Legowiska', price: 159.00, badge: 'Nowość',
      img: 'img/legowisko.jpg', alt: 'Okrągłe legowisko z beżowego materiału bouclé z oliwkową poduszką w środku',
      short: 'Okrągłe legowisko z pianką z pamięcią kształtu. Średnica 70 cm, dla psów do 20 kg.',
      features: ['Pianka z pamięcią kształtu 6 cm', 'Zdejmowany pokrowiec, pranie w 30°C', 'Antypoślizgowy spód', 'Średnica 70 cm'],
      desc: 'Wysoki brzeg daje psu podpórkę pod głowę, a pianka rozkłada nacisk na stawy. Pokrowiec z bouclé zdejmiesz w minutę i wypierzesz w pralce. Dobre dla starszych psów i tych, które lubią spać zwinięte w kłębek.'
    },
    {
      id: 'KAM-KOT-001', slug: 'drapak-wieza-brzoza-150',
      name: 'Drapak Wieża Brzoza 150 cm', brand: 'Kameleon Home',
      category: 'Kot', category2: 'Drapaki', price: 289.00,
      img: 'img/drapak.jpg', alt: 'Wysoki drapak z brzozowymi półkami, słupkami z sizalu, oliwkowymi poduszkami i domkiem',
      short: 'Pięć poziomów, domek i słupki z naturalnego sizalu. Stabilna podstawa 50 × 50 cm.',
      features: ['Wysokość 150 cm, pięć poziomów', 'Sklejka brzozowa i sizal', 'Domek z wejściem 20 cm', 'Zestaw do mocowania do ściany'],
      desc: 'Drapak, który nie wygląda jak drapak. Brzozowe półki pasują do skandynawskich wnętrz, a dwie poduszki zdejmuje się do prania. Kot ma gdzie się wspiąć, schować i podrapać, zamiast korzystać z kanapy.'
    },
    {
      id: 'KAM-TER-001', slug: 'terrarium-szklane-60x45x45',
      name: 'Terrarium szklane 60 × 45 × 45 cm z dekoracją', brand: 'TerraGlass',
      category: 'Terrarystyka', category2: 'Terraria', price: 549.00, badge: 'Bestseller',
      img: 'img/terrarium.jpg', alt: 'Szklane terrarium z czarną ramą, korkowym tłem, gałęzią i roślinami',
      short: 'Gotowe terrarium dla kameleona, gekona lub agamy. Tło z korka, gałąź i miska w zestawie.',
      features: ['Drzwi otwierane od frontu z zamkiem', 'Siatkowy dach pod oświetlenie', 'Tło z naturalnego korka', 'Wymiary 60 × 45 × 45 cm'],
      desc: 'Wentylacja przez dach i dolną kratkę utrzymuje stabilną wilgotność bez zaparowanych szyb. Drzwi otwierają się od frontu, więc zwierzę nie widzi ręki wchodzącej z góry i mniej się stresuje. Na siatkę od razu położysz lampę UVB.'
    },
    {
      id: 'KAM-AKW-001', slug: 'zestaw-akwarium-60l-led',
      name: 'Zestaw akwarium 60 l z oświetleniem LED', brand: 'AquaLine',
      category: 'Akwarystyka', category2: 'Zestawy akwariowe', price: 399.00,
      img: 'img/akwarium.jpg', alt: 'Bezramowe akwarium z roślinami, korzeniem, kamieniami i ławicą neonków',
      short: 'Bezramowe akwarium ze szkła optiwhite, lampą LED i filtrem kaskadowym. Start w jeden weekend.',
      features: ['Szkło optiwhite 5 mm', 'Lampa LED 18 W z timerem', 'Filtr kaskadowy 300 l/h', 'Wymiary 60 × 30 × 36 cm'],
      desc: 'Wszystko, czego potrzebujesz na początek, w jednym kartonie. Lampa ma wbudowany timer, więc rośliny dostają 8 godzin światła bez pamiętania o włączniku. Do zestawu dodajemy instrukcję zakładania i listę roślin dla początkujących.'
    },
    {
      id: 'KAM-TER-002', slug: 'zestaw-uvb-t5-lampa-grzewcza',
      name: 'Zestaw oświetlenia UVB T5 + lampa grzewcza', brand: 'TerraGlass',
      category: 'Terrarystyka', category2: 'Oświetlenie', price: 149.00,
      img: 'img/lampa-uvb.jpg', alt: 'Biała świetlówka UVB w czarnej oprawie z kablem i ceramiczna lampa grzewcza',
      short: 'Świetlówka UVB 6% w oprawie z odbłyśnikiem i ceramiczny promiennik 50 W.',
      features: ['Świetlówka T5 UVB 6%, 45 cm', 'Oprawa z odbłyśnikiem', 'Promiennik ceramiczny 50 W', 'Pasuje do terrarium 60 cm'],
      desc: 'Gady potrzebują UVB, żeby przyswajać wapń. Świetlówka T5 daje go dwa razy więcej niż starsze T8, a odbłyśnik kieruje światło w dół. Promiennik grzeje, ale nie świeci, więc możesz go zostawić na noc.'
    }
  ];

  K.getProduct = function (key) {
    return K.PRODUCTS.find(function (p) { return p.id === key || p.slug === key; }) || null;
  };

  K.SHIPPING = {
    paczkomat: { label: 'Paczkomat InPost', price: 12.99, note: 'jutro w paczkomacie' },
    kurier: { label: 'Kurier DPD', price: 16.99, note: 'dostawa w 1–2 dni robocze' },
    odbior: { label: 'Odbiór w sklepie (Poznań)', price: 0, note: 'gotowe do odbioru w 2 godziny' }
  };
  K.PAYMENTS = {
    blik: 'BLIK',
    karta: 'Karta płatnicza',
    przelew: 'Szybki przelew',
    pobranie: 'Płatność przy odbiorze'
  };
  K.FREE_SHIPPING_FROM = 199;
  K.COUPONS = { KAMELEON10: 0.10 };

  /* ---------- Formatowanie ---------- */
  var money = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' });
  K.fmt = function (n) { return money.format(n); };
  K.round = function (n) { return Math.round(n * 100) / 100; };
  K.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };

  /* ---------- Bezpieczny storage ---------- */
  function read(store, key, fallback) {
    try { var v = JSON.parse(store.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function write(store, key, val) {
    try { store.setItem(key, JSON.stringify(val)); } catch (e) { /* tryb prywatny itp. */ }
  }
  K.local = { get: function (k, f) { return read(localStorage, k, f); }, set: function (k, v) { write(localStorage, k, v); } };
  K.session = { get: function (k, f) { return read(sessionStorage, k, f); }, set: function (k, v) { write(sessionStorage, k, v); } };

  /* ---------- 1. Atrybucja: UTM i click ID ---------- */
  K.TRACKING_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
  var ATTR_KEY = 'kameleon_attribution';

  K.attribution = (function () {
    var params = new URLSearchParams(window.location.search);
    var stored = K.session.get(ATTR_KEY, {});
    var fromUrl = {};
    K.TRACKING_KEYS.forEach(function (key) { var v = params.get(key); if (v) fromUrl[key] = v; });
    // Nowe parametry w URL nadpisują zapisaną sesję (nowe kliknięcie w reklamę).
    var merged = Object.keys(fromUrl).length ? Object.assign({}, stored, fromUrl) : stored;
    K.session.set(ATTR_KEY, merged);
    return merged;
  })();

  K.fillHiddenFields = function () {
    document.querySelectorAll('form').forEach(function (form) {
      K.TRACKING_KEYS.forEach(function (key) {
        var input = form.querySelector('input[type="hidden"][name="' + key + '"]');
        if (input) input.value = K.attribution[key] || '';
      });
    });
  };
  K.attributionPayload = function () {
    var out = {};
    K.TRACKING_KEYS.forEach(function (key) { out[key] = K.attribution[key] || undefined; });
    return out;
  };

  /* ---------- 2. Koszyk (localStorage) ---------- */
  var CART_KEY = 'kameleon_cart';
  var COUPON_KEY = 'kameleon_coupon';

  K.cart = {
    lines: function () {
      return K.local.get(CART_KEY, []).filter(function (l) { return K.getProduct(l.id) && l.qty > 0; });
    },
    save: function (lines) { K.local.set(CART_KEY, lines); K.updateCartBadge(true); },
    qtyOf: function (id) { var l = this.lines().find(function (x) { return x.id === id; }); return l ? l.qty : 0; },
    add: function (id, qty) {
      var lines = this.lines();
      var line = lines.find(function (l) { return l.id === id; });
      if (line) line.qty = Math.min(99, line.qty + qty); else lines.push({ id: id, qty: qty });
      this.save(lines);
    },
    setQty: function (id, qty) {
      var lines = this.lines().map(function (l) { return l.id === id ? { id: id, qty: qty } : l; })
        .filter(function (l) { return l.qty > 0; });
      this.save(lines);
    },
    clear: function () { this.save([]); K.local.set(COUPON_KEY, null); },
    count: function () { return this.lines().reduce(function (s, l) { return s + l.qty; }, 0); },
    coupon: function () { var c = K.local.get(COUPON_KEY, null); return c && K.COUPONS[c] ? c : null; },
    setCoupon: function (code) { K.local.set(COUPON_KEY, code); }
  };

  // Podsumowanie koszyka. shippingKey: paczkomat / kurier / odbior (opcjonalnie).
  K.totals = function (shippingKey) {
    var lines = K.cart.lines();
    var subtotal = lines.reduce(function (s, l) { return s + K.getProduct(l.id).price * l.qty; }, 0);
    var coupon = K.cart.coupon();
    var discount = coupon ? K.round(subtotal * K.COUPONS[coupon]) : 0;
    var afterDiscount = K.round(subtotal - discount);
    var shipping = 0;
    if (shippingKey && K.SHIPPING[shippingKey]) {
      shipping = afterDiscount >= K.FREE_SHIPPING_FROM ? 0 : K.SHIPPING[shippingKey].price;
    }
    var total = K.round(afterDiscount + shipping);
    return {
      lines: lines, subtotal: K.round(subtotal), coupon: coupon, discount: discount,
      value: afterDiscount, shipping: shipping, total: total,
      tax: K.round(total * 23 / 123) // VAT zawarty w cenie brutto
    };
  };

  /* ---------- 3. dataLayer: GA4 e-commerce ---------- */
  var LOG_KEY = 'kameleon_dl_log';

  // Obiekt `items[]` w formacie GA4.
  K.gaItem = function (p, qty, extra) {
    var item = {
      item_id: p.id,
      item_name: p.name,
      item_brand: p.brand,
      item_category: p.category,
      item_category2: p.category2,
      price: p.price,
      quantity: qty || 1
    };
    if (p.oldPrice) item.discount = K.round(p.oldPrice - p.price);
    var coupon = K.cart.coupon();
    if (coupon) item.coupon = coupon;
    return Object.assign(item, extra || {});
  };
  K.cartItems = function () {
    return K.cart.lines().map(function (l, i) { return K.gaItem(K.getProduct(l.id), l.qty, { index: i }); });
  };

  function logPush(payload) {
    var log = K.session.get(LOG_KEY, []);
    var page = location.pathname.split('/').pop() || 'index.html';
    log.unshift(new Date().toLocaleTimeString('pl-PL') + '  [' + page + ']  dataLayer.push(' + JSON.stringify(payload, null, 2) + ')');
    K.session.set(LOG_KEY, log.slice(0, 40));
    renderLog();
  }

  // Zwykłe zdarzenie (np. formularz newslettera).
  K.push = function (payload) {
    window.dataLayer.push(payload);
    logPush(payload);
    if (window.console) console.log('[Kameleon] dataLayer.push', payload);
  };

  // Zdarzenie e-commerce: najpierw czyścimy poprzedni obiekt ecommerce (zalecenie Google).
  K.pushEcommerce = function (event, ecommerce, extra) {
    window.dataLayer.push({ ecommerce: null });
    var payload = Object.assign({ event: event, ecommerce: Object.assign({ currency: K.CURRENCY }, ecommerce) }, extra || {});
    window.dataLayer.push(payload);
    logPush(payload);
    if (window.console) console.log('[Kameleon] dataLayer.push', payload);
  };

  K.trackAddToCart = function (p, qty, listExtra) {
    K.pushEcommerce('add_to_cart', {
      value: K.round(p.price * qty),
      items: [K.gaItem(p, qty, listExtra)]
    });
  };
  K.trackRemoveFromCart = function (p, qty) {
    K.pushEcommerce('remove_from_cart', {
      value: K.round(p.price * qty),
      items: [K.gaItem(p, qty)]
    });
  };

  /* ---------- 4. Wspólny wygląd: pasek, nagłówek, stopka ---------- */
  var LOGO =
    '<svg viewBox="0 0 40 40" class="w-9 h-9" aria-hidden="true">' +
    '<rect width="40" height="40" rx="12" fill="#1F6B45"/>' +
    '<path d="M27 25.5a6 6 0 1 1-6-6c2.2 0 3.6 1.6 3.6 3.4 0 1.4-1 2.4-2.3 2.4-1 0-1.7-.7-1.7-1.6" fill="none" stroke="#C8E66B" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M27 25.5V17c0-4.4-3.6-8-8-8h-6" fill="none" stroke="#C8E66B" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="16" cy="13.5" r="1.6" fill="#C8E66B"/></svg>';

  var TICKER_ITEMS = [
    'Darmowa dostawa od <b class="text-lime font-semibold">199 zł</b>',
    'Zamówienia do 14:00 wysyłamy tego samego dnia',
    'Kod <b class="text-lime font-semibold">KAMELEON10</b> obniża koszyk o 10%',
    '30 dni na zwrot bez podawania przyczyny',
    'Odbiór w sklepie w Poznaniu po 2 godzinach'
  ];

  function tickerHTML() {
    var row = function (hidden) {
      return '<div class="flex gap-10 pr-10 shrink-0"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        TICKER_ITEMS.map(function (t) { return '<span>' + t + '</span><span class="text-lime">✦</span>'; }).join('') + '</div>';
    };
    return '<div class="bg-ink text-paper text-[13px] overflow-hidden whitespace-nowrap py-2" aria-label="Najważniejsze informacje"><div class="ticker">' + row(false) + row(true) + '</div></div>';
  }

  function headerHTML() {
    return tickerHTML() +
      '<header class="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-sand">' +
      '<nav class="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">' +
      '<a href="index.html" class="flex items-center gap-2.5 shrink-0" aria-label="Kameleon, strona główna">' + LOGO +
      '<span class="leading-none"><span class="block font-display text-[1.35rem] font-bold tracking-tight">Kameleon</span>' +
      '<span class="hidden sm:block text-[11px] text-moss/70 mt-0.5">sklep zoologiczny</span></span></a>' +
      '<div class="hidden md:flex items-center gap-1 text-[15px] font-medium">' +
      '<a href="index.html#produkty" class="px-3.5 py-2 rounded-full hover:bg-mint transition">Produkty</a>' +
      '<a href="index.html#o-nas" class="px-3.5 py-2 rounded-full hover:bg-mint transition">O sklepie</a>' +
      '<a href="index.html#newsletter" class="px-3.5 py-2 rounded-full hover:bg-mint transition">Kod -10%</a>' +
      '</div>' +
      '<a href="koszyk.html" id="nav-cart" class="relative inline-flex items-center gap-2 rounded-full bg-ink hover:bg-moss text-paper text-sm font-semibold pl-4 pr-5 py-2.5 transition">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>' +
      'Koszyk <span id="cart-count" class="min-w-[22px] h-[22px] px-1.5 rounded-full bg-lime text-ink text-xs font-bold grid place-items-center">0</span></a>' +
      '</nav></header>';
  }

  function footerHTML() {
    return '<footer class="bg-ink text-paper/70 mt-0">' +
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">' +
      '<p class="font-display font-bold text-paper text-[18vw] sm:text-[12vw] lg:text-[9rem] leading-[.85] tracking-[-0.03em]">Kameleon<span class="text-lime">.</span></p>' +
      '<div class="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm mt-10 border-t border-white/10 pt-8">' +
      '<div class="leading-relaxed"><p class="text-paper font-semibold">Kameleon Sp. z o.o.</p><p>ul. Przykładowa 7, 60-000 Poznań</p><p>NIP: 000-000-00-00</p></div>' +
      '<div class="leading-relaxed"><p class="text-paper font-semibold">Sklep stacjonarny</p><p>pn–pt 10–19, sob 9–15</p><p>+48 61 000 00 00</p></div>' +
      '<div class="leading-relaxed"><p class="text-paper font-semibold">Zakupy</p><p>Dostawa od 12,99 zł</p><p>Darmowa od 199 zł</p><p>30 dni na zwrot</p></div>' +
      '<div id="polityka" class="leading-relaxed"><p class="text-paper font-semibold">Polityka prywatności</p><p>Dane z formularzy służą tylko do realizacji zamówienia i wysyłki newslettera.</p></div>' +
      '</div>' +
      '<p class="mt-10 text-xs text-paper/45">© 2026 Kameleon. Sklep, produkty, ceny i opinie są fikcyjne, zdjęcia wygenerowało AI. Strona demonstracyjna Akademii Integratora: nic tu nie kupisz, formularze nie wysyłają danych na serwer, a zamówienia zostają w Twojej przeglądarce.</p>' +
      '</div></footer>';
  }

  function demoBarHTML(extraButtons) {
    return '<div id="demo-bar" class="fixed bottom-0 inset-x-0 z-50 bg-[#0d1511]/95 backdrop-blur text-[#d3d8d2] text-xs border-t border-white/10">' +
      '<div id="dl-log" class="hidden max-w-7xl mx-auto px-4 sm:px-6 pt-3">' +
      '<div class="rounded-lg bg-black/50 border border-white/10 p-3 max-h-64 overflow-auto font-mono text-[11px] leading-relaxed text-[#d4ecb0]">' +
      '<pre id="dl-log-content"></pre></div></div>' +
      '<div class="max-w-7xl mx-auto px-3 sm:px-6 min-h-12 py-2 flex items-center gap-2 sm:gap-3 [&_button]:whitespace-nowrap [&_button]:px-2 sm:[&_button]:px-3 [&_button]:text-[11px] sm:[&_button]:text-xs">' +
      '<span class="flex items-center gap-2 font-medium text-white shrink-0"><span class="w-2 h-2 rounded-full bg-lime animate-pulse"></span><span class="hidden sm:inline">Tryb Demo Akademii</span><span class="sm:hidden">Demo</span></span>' +
      '<span id="utm-status" class="hidden lg:inline truncate text-[#8e978f] max-w-[40ch]"></span>' +
      '<div class="ml-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto">' +
      '<button type="button" id="dl-toggle" class="rounded-md border border-white/15 px-3 py-1.5 hover:bg-white/10 transition"><span class="sm:hidden">dataLayer</span><span class="hidden sm:inline">Podgląd dataLayer</span></button>' +
      '<button type="button" id="demo-clear" class="rounded-md border border-white/15 px-3 py-1.5 hover:bg-white/10 transition"><span class="sm:hidden">Wyczyść</span><span class="hidden sm:inline">Wyczyść koszyk</span></button>' +
      (extraButtons || '') +
      '</div></div></div>';
  }

  function renderLog() {
    var el = document.getElementById('dl-log-content');
    if (!el) return;
    var log = K.session.get(LOG_KEY, []);
    el.textContent = log.length ? log.join('\n\n') : '// Tu pojawią się zdarzenia wysłane do window.dataLayer (także z poprzednich podstron w tej sesji)';
  }

  K.updateCartBadge = function (animate) {
    var el = document.getElementById('cart-count');
    if (!el) return;
    el.textContent = K.cart.count();
    if (animate) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  };

  /* ---------- Toast „dodano do koszyka” ---------- */
  K.toast = function (html) {
    var t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.setAttribute('role', 'status');
      t.className = 'hide fixed z-[60] left-4 right-4 sm:left-auto sm:right-6 bottom-20 sm:w-[360px] bg-white border border-sand rounded-2xl shadow-2xl p-4 text-sm';
      document.body.appendChild(t);
    }
    t.innerHTML = html;
    t.classList.remove('hide');
    clearTimeout(K._toastTimer);
    K._toastTimer = setTimeout(function () { t.classList.add('hide'); }, 4200);
  };
  K.addedToast = function (p, qty) {
    K.toast(
      '<div class="flex gap-3 items-center"><img src="' + p.img + '" alt="" class="w-14 h-14 rounded-xl object-cover bg-mint">' +
      '<div class="min-w-0"><p class="font-semibold text-leaf">Dodano do koszyka</p><p class="truncate">' + K.esc(p.name) + ' × ' + qty + '</p></div></div>' +
      '<div class="flex gap-2 mt-3"><a href="koszyk.html" class="flex-1 text-center rounded-xl bg-ink text-paper font-semibold py-2.5">Przejdź do koszyka</a>' +
      '<button type="button" onclick="this.closest(\'#toast\').classList.add(\'hide\')" class="rounded-xl border border-sand px-4">Dalej kupuję</button></div>'
    );
  };

  /* ---------- Karta produktu (lista) ---------- */
  K.productCard = function (p, index, list) {
    var price = '<b class="font-display text-xl">' + K.fmt(p.price) + '</b>' +
      (p.oldPrice ? ' <s class="text-sm text-moss/50 ml-1">' + K.fmt(p.oldPrice) + '</s>' : '');
    var badge = p.badge
      ? '<span class="absolute top-3 left-3 text-xs font-bold rounded-full px-3 py-1 ' +
        (p.oldPrice ? 'bg-coral text-white' : 'bg-lime text-ink') + '">' + p.badge + '</span>'
      : '';
    return '<article class="product-card reveal group bg-white rounded-[24px] border border-sand overflow-hidden flex flex-col" data-item-id="' + p.id + '" data-index="' + index + '">' +
      '<a href="produkt.html?id=' + p.slug + '" class="product-link relative block overflow-hidden aspect-square bg-mint" data-item-id="' + p.id + '">' +
      '<img src="' + p.img + '" alt="' + K.esc(p.alt) + '" class="w-full h-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" width="1200" height="1200">' + badge + '</a>' +
      '<div class="p-5 flex flex-col flex-1">' +
      '<p class="text-xs font-semibold text-leaf uppercase tracking-wide">' + p.category + ' · ' + p.category2 + '</p>' +
      '<h3 class="font-display text-lg font-semibold leading-snug mt-1.5"><a href="produkt.html?id=' + p.slug + '" class="product-link hover:text-leaf" data-item-id="' + p.id + '">' + K.esc(p.name) + '</a></h3>' +
      '<p class="text-sm text-moss/75 mt-2 leading-relaxed">' + K.esc(p.short) + '</p>' +
      '<div class="mt-auto pt-5 flex items-center justify-between gap-3">' +
      '<p>' + price + '</p>' +
      '<button type="button" class="add-to-cart rounded-full bg-leaf hover:bg-leaf-dark text-white text-sm font-semibold px-4 py-2.5 transition" data-item-id="' + p.id + '" data-list-id="' + list.id + '">Do koszyka</button>' +
      '</div></div></article>';
  };

  // Podpina select_item i add_to_cart pod siatkę produktów.
  K.bindProductGrid = function (container, list) {
    container.addEventListener('click', function (e) {
      var card = e.target.closest('.product-card');
      if (!card) return;
      var p = K.getProduct(card.dataset.itemId);
      var listExtra = { item_list_id: list.id, item_list_name: list.name, index: Number(card.dataset.index) };

      if (e.target.closest('.add-to-cart')) {
        K.cart.add(p.id, 1);
        K.trackAddToCart(p, 1, listExtra);
        K.addedToast(p, 1);
        return;
      }
      if (e.target.closest('.product-link')) {
        // Kontekst listy przechodzi na stronę produktu (view_item / add_to_cart).
        K.session.set('kameleon_list_ctx', listExtra);
        K.pushEcommerce('select_item', {
          item_list_id: list.id, item_list_name: list.name,
          items: [K.gaItem(p, 1, listExtra)]
        });
      }
    });
  };

  K.trackItemList = function (products, list) {
    K.pushEcommerce('view_item_list', {
      item_list_id: list.id, item_list_name: list.name,
      items: products.map(function (p, i) { return K.gaItem(p, 1, { item_list_id: list.id, item_list_name: list.name, index: i }); })
    });
  };

  /* ---------- Animacja wjazdu ---------- */
  K.initReveal = function () {
    var els = document.querySelectorAll('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---------- Start: wstawienie wspólnych elementów ---------- */
  K.init = function (opts) {
    opts = opts || {};
    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.outerHTML = headerHTML();
    if (f) f.outerHTML = footerHTML();
    document.body.insertAdjacentHTML('beforeend', demoBarHTML(opts.demoButtons));

    K.updateCartBadge(false);
    K.fillHiddenFields();
    renderLog();

    var keys = Object.keys(K.attribution);
    document.getElementById('utm-status').textContent = keys.length
      ? '· Atrybucja: ' + keys.map(function (k) { return k + '=' + K.attribution[k]; }).join(' · ')
      : '· Brak UTM w sesji (dodaj np. ?utm_source=facebook&utm_medium=cpc do adresu)';

    document.getElementById('dl-toggle').addEventListener('click', function () {
      document.getElementById('dl-log').classList.toggle('hidden');
    });
    document.getElementById('demo-clear').addEventListener('click', function () {
      K.cart.clear();
      if (typeof opts.onCartCleared === 'function') opts.onCartCleared();
      K.toast('<p class="font-semibold">Koszyk wyczyszczony</p><p class="text-moss/70 mt-1">Bez zdarzenia remove_from_cart: to przycisk testowy, nie akcja klienta.</p>');
    });
  };
})();
