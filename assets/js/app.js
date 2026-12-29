(function () {
  'use strict';
  var D = window.BELLA, S = D.store;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lang = root.lang === 'en' ? 'en' : 'ar';
  var IMG = 'assets/img/';

  /* ---------- text ---------- */
  var T = {
    ar: { skip: 'تخطي', heroTitle: 'حيثُ يسكُن الطِّيب', heroLead: '8 عطور من إيوان، 30 مل بـ 250 و50 مل بـ 390 جنيه. اطلب من هنا والطلب يوصل على واتساب، والشحن لكل المحافظات.',
      search: 'دوّر على عطر أو ريحة', newBadge: 'الأكثر طلبًا', from: 'من', egp: 'ج',
      items: 'عطر', home: 'الرئيسية', menu: 'العطور', cart: 'السلة', contact: 'تواصل', add: 'أضف', addToCart: 'أضف للسلة', choose: 'الحجم',
      note: 'ملاحظة', notePh: 'مثلاً: تغليف هدية', qty: 'الكمية', added: 'اتضاف للسلة', emptyCart: 'السلة فاضية لسه',
      browse: 'شوف العطور', subtotal: 'المجموع', deliveryFee: 'الشحن', feeNote: 'بيتأكد على واتساب', total: 'الإجمالي', checkout: 'كمّل الطلب',
      yourOrder: 'طلبك', checkoutTitle: 'بيانات الطلب', deliver: 'شحن', pickup: 'استلام من الفرع', name: 'الاسم', phone: 'رقم الموبايل', address: 'العنوان بالتفصيل',
      addressPh: 'المحافظة، المدينة، الشارع، أقرب علامة', orderNote: 'ملاحظات للطلب', pay: 'طريقة الدفع', cod: 'كاش عند الاستلام', instapay: 'إنستاباي', vf: 'فودافون كاش',
      results: 'نتايج البحث', maybe: 'مالقيناش "%s" بالظبط، يمكن تقصد:', noMatch: 'مالقيناش "%s". دي عطور ممكن تعجبك:', sent: 'الطلب اتبعت', backCart: 'ارجع للسلة', keepNote: 'السلة محفوظة لحد ما تدوس «الطلب اتبعت».', needName: 'اكتب الاسم', needPhone: 'اكتب رقم موبايل من 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015', waHello: 'السلام عليكم، عايز أسأل على عطور إيوان',
      payHint: 'بعد ما تبعت الطلب، إيوان هتبعتلك بيانات التحويل على واتساب، وانت تبعت صورة التحويل.', payTo: 'حوّل على', send: 'ابعت الطلب على واتساب',
      need: 'محتاجين الاسم ورقم الموبايل', needAddr: 'محتاجين العنوان للشحن', thanks: 'طلبك اتجهز', thanksP: 'لو واتساب ما فتحش، دوس على الزرار تاني أو كلّم إيوان.',
      orderNo: 'رقم الطلب', waAgain: 'افتح واتساب تاني', callNow: 'اتصل بإيوان', copy: 'انسخ الطلب', copied: 'اتنسخ', backMenu: 'رجوع للعطور', orderWa: 'اطلب على واتساب',
      askWa: 'اسأل على واتساب', branch: 'إيوان · ساوث هاب', map: 'افتح الخريطة', noResults: 'مفيش نتيجة، جرّب كلمة تانية', remove: 'شيل', close: 'اقفل',
      footer: 'نسخة تجريبية من متجر إيوان. الأسعار من رد إيوان على فيسبوك يوم 23 ديسمبر 2026، وبتتأكد مع إيوان عند الطلب.', theme: 'نهار وليل', priceNote: '',
      pickHint: 'هتستلم من فرع إيوان في ساوث هاب، كورنيش النيل، أسيوط',
      settings: 'الإعدادات', lang: 'اللغة', install: 'نزّل التطبيق', installSub: 'يفتح أسرع من على الشاشة الرئيسية', themes: 'الشكل', themesSub: 'اختار شكل للنهار وشكل لليل، وزرار النهار والليل فوق بيبدّل بينهم.',
      dayT: 'النهار', nightT: 'الليل', paper: 'ورق وزيتوني', night: 'ليل إيوان', amber: 'كهرمان وشريطة',
      boxT: 'كوّن بوكس الـ3', boxS: 'اختار 3 عطور وادفع تمن اتنين، لحد 1 يناير', box0: 'دوس + على أي عطر يتحط في البوكس', box1: 'اختار عطرين كمان', box2: 'اختار التالت، وهو هدية مننا', box3: 'البوكس كامل، والتالت هدية', boxOff: 'هدية البوكس',
      gift: 'هدية', giftsT: 'توزيعات لكل مناسباتكم', giftsP: 'فرح، حنة، خطوبة، تخرج أو سبوع. ابعتلنا تاريخ المناسبة والعدد، وإيوان تجهزلك التوزيعات.', giftsWa: 'السلام عليكم، عايز أسأل على توزيعات مناسبة. التاريخ: ، العدد: ',
      shipping: 'الشحن متاح لكل المحافظات', sizes: '30 مل · 50 مل', star: 'الأكثر طلبًا', winter: 'للشتا' },
    en: { skip: 'Skip', heroTitle: 'Where scent resides', heroLead: '8 Ewan perfumes: 30 ml for 250 and 50 ml for 390 EGP. Order here and it reaches Ewan on WhatsApp, with shipping to every governorate.',
      search: 'Search a perfume or a note', newBadge: 'Most loved', from: 'from', egp: 'EGP',
      items: 'perfumes', home: 'Home', menu: 'Perfumes', cart: 'Cart', contact: 'Contact', add: 'Add', addToCart: 'Add to cart', choose: 'Size',
      note: 'Note', notePh: 'e.g. gift wrap', qty: 'Quantity', added: 'Added to cart', emptyCart: 'Your cart is empty',
      browse: 'Browse perfumes', subtotal: 'Subtotal', deliveryFee: 'Shipping', feeNote: 'confirmed on WhatsApp', total: 'Total', checkout: 'Checkout',
      yourOrder: 'Your order', checkoutTitle: 'Order details', deliver: 'Shipping', pickup: 'Pickup', name: 'Name', phone: 'Mobile number', address: 'Full address',
      addressPh: 'Governorate, city, street, landmark', orderNote: 'Order notes', pay: 'Payment', cod: 'Cash on delivery', instapay: 'InstaPay', vf: 'Vodafone Cash',
      results: 'Search results', maybe: 'We couldn’t find "%s" exactly. Did you mean:', noMatch: 'No match for "%s". You might like these:', sent: 'Order sent', backCart: 'Back to cart', keepNote: 'Your cart stays saved until you tap “Order sent”.', needName: 'Please add your name', needPhone: 'Enter an 11-digit mobile number starting with 010, 011, 012 or 015', waHello: 'Hi Ewan, I have a question about your perfumes',
      payHint: 'After you send the order, Ewan will send you the transfer details on WhatsApp, and you send back a screenshot of the transfer.', payTo: 'Transfer to', send: 'Send order on WhatsApp',
      need: 'Please add your name and mobile number', needAddr: 'Please add your address for shipping', thanks: 'Your order is ready', thanksP: "If WhatsApp didn't open, tap the button again or call Ewan.",
      orderNo: 'Order no.', waAgain: 'Open WhatsApp again', callNow: 'Call Ewan', copy: 'Copy order', copied: 'Copied', backMenu: 'Back to perfumes', orderWa: 'Order on WhatsApp',
      askWa: 'Ask on WhatsApp', branch: 'Ewan · South Hub', map: 'Open map', noResults: 'No results, try another word', remove: 'Remove', close: 'Close',
      footer: "Ewan store demo. Prices are from Ewan's reply on Facebook (23 Dec 2026) and are confirmed with Ewan when you order.", theme: 'Day and night', priceNote: '',
      pickHint: 'Pick up from the Ewan kiosk at South Hub, Nile Corniche, Assiut',
      settings: 'Settings', lang: 'Language', install: 'Install the app', installSub: 'Opens faster from your home screen', themes: 'Look', themesSub: 'Choose one look for day and one for night. The day/night button at the top switches between them.',
      dayT: 'Day', nightT: 'Night', paper: 'Paper & Olive', night: 'Ewan Night', amber: 'Amber & Ribbon',
      boxT: 'Build your box of 3', boxS: 'Pick 3 perfumes, pay for 2, until 1 January', box0: 'Tap + on any perfume to add it to the box', box1: 'Pick two more', box2: 'Pick the third one, it is on us', box3: 'Box complete, the third one is free', boxOff: 'Box gift',
      gift: 'Free', giftsT: 'Giveaways for every occasion', giftsP: 'Weddings, henna, engagements, graduations or a sebou. Send the date and how many, and Ewan prepares the giveaways.', giftsWa: 'Hi Ewan, I would like to ask about giveaways. Date: , count: ',
      shipping: 'Shipping to all governorates', sizes: '30 ml · 50 ml', star: 'Most loved', winter: 'Winter pick' }
  };
  var t = function (k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; };
  var L = function (o) { return o ? (o[lang] || o.ar || '') : ''; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (n) { return lang === 'en' ? n + ' EGP' : n + ' ج'; };

  /* ---------- icons ---------- */
  var I = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9.5 9.5c0 3 2 5 5 5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".8" fill="currentColor"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"/></svg>',
    bottle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6z"/><path d="M8.5 12h7"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18V6.5H3zM12 6.5V20"/><path d="M12 6.5C10.5 3.5 7 3.5 7 5.5S10 6.5 12 6.5c2 0 5 1 5-1s-3.5-2-5 1"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.5 2.3 4 5 4"/></svg>'
  };
  var LVB = document.querySelector('#logo').getAttribute('viewBox');
  var logoSvg = function (st) { return '<svg viewBox="' + LVB + '" aria-hidden="true"' + (st ? ' style="' + st + '"' : '') + '><use href="#logo"/></svg>'; };
  var mono = function () { return '<span class="mono" aria-hidden="true">' + logoSvg() + '</span>'; };

  /* ---------- data helpers ---------- */
  // Items with no price stay in data.js but are hidden; add price or options and they show up.
  D.categories.forEach(function (c) { c.items = c.items.filter(function (p) { return p.price != null || p.options; }); });
  // "New" needs at least 3 items to be its own section; until then they lead the desserts.
  D.categories = D.categories.filter(function (c) {
    if (c.id !== 'new' || c.items.length > 2) return c.items.length > 0;
    var d = D.categories.filter(function (x) { return x.id === 'desserts'; })[0]; d.items = c.items.concat(d.items); return false;
  });
  var ALL = []; D.categories.forEach(function (c) { c.items.forEach(function (p) { p.cat = c.id; ALL.push(p); }); });
  var byId = {}; ALL.forEach(function (p) { byId[p.id] = p; });
  var catById = {}; D.categories.forEach(function (c) { catById[c.id] = c; });
  var SYNONYMS = [['فانيليا','فانيلا','vanilla'],['قرفه','cinnamon'],['خشب','اخشاب','خشبي','woody','wood'],['زعفران','saffron'],['جلد','جلدي','leather'],
    ['كراميل','caramel'],['بندق','hazelnut'],['ورد','وردي','rose'],['توت','berries','berry'],['كرز','cherry'],['نعناع','نعناء','mint'],['تبغ','دخان','tobacco'],['عسل','honey'],
    ['حريمي','نسائي','بنات','انثوي','women','feminine'],['شتوي','شتا','شتاء','winter'],['فريش','منعش','fresh'],['شرقي','oriental'],['حلو','مسكر','sweet'],['فاكهي','فواكه','fruity'],
    ['بربري','burberry'],['هديه','هدايا','gift'],['برفان','برفيوم','عطر','perfume']];
  var search = SmartSearch(ALL.map(function (p) {
    var c = catById[p.cat];
    return { item: p, title: [p.name.ar, p.name.en],
      more: [p.desc.ar, p.desc.en, p.fam ? p.fam.ar : '', p.fam ? p.fam.en : '', c.name.ar, c.name.en].concat((p.options || []).reduce(function (a, o) { return a.concat([o.ar, o.en]); }, [])) };
  }), SYNONYMS);
  var minPrice = function (p) { return p.options ? Math.min.apply(null, p.options.map(function (o) { return o.price; })) : p.price; };
  var priceHtml = function (p) {
    if (p.options) {
      var ps = p.options.map(function (o) { return o.price; }); var mn = Math.min.apply(null, ps), mx = Math.max.apply(null, ps);
      return '<span class="price">' + (mn === mx ? '' : '<small>' + t('from') + ' </small>') + money(mn) + '</span>';
    }
    return '<span class="price">' + money(p.price) + '</span>';
  };
  var extrasFor = function () { return []; };
  var EX_SAUCE = -1;

  /* ---------- cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('ewan-cart') || '[]').filter(function (l) { return byId[l.id]; }); } catch (e) { cart = []; }
  var saveCart = function () { try { localStorage.setItem('ewan-cart', JSON.stringify(cart)); } catch (e) {} updateCounts(); };
  var lineUnit = function (l) { var p = byId[l.id]; var base = p.options ? p.options[l.opt || 0].price : p.price; return base + (l.extras || []).reduce(function (s, i) { return s + D.extras[i].price; }, 0); };
  var cartCount = function () { return cart.reduce(function (s, l) { return s + l.qty; }, 0); };
  var cartSub = function () { return cart.reduce(function (s, l) { return s + lineUnit(l) * l.qty; }, 0); };
  // Buy 2 get 1: in every 3 perfumes, the cheapest one is free (while the offer runs).
  var offerOn = function () { return D.offer && Date.now() < Date.parse(D.offer.until); };
  var units = function () { var u = []; cart.forEach(function (l) { for (var i = 0; i < l.qty; i++) u.push({ id: l.id, price: lineUnit(l) }); }); return u; };
  var boxDiscount = function () {
    if (!offerOn()) return 0;
    var p = units().map(function (x) { return x.price; }).sort(function (a, b) { return b - a; }), d = 0;
    for (var i = 2; i < p.length; i += 3) d += p[i];
    return d;
  };
  var cartTotal = function () { return cartSub() - boxDiscount(); };
  var lineDesc = function (l) {
    var p = byId[l.id], bits = [];
    if (p.options) bits.push(L(p.options[l.opt || 0]));
    if (l.sauce != null) bits.push(L(D.sauces[l.sauce]));
    (l.extras || []).forEach(function (i) { bits.push('+ ' + L(D.extras[i]) + (i === EX_SAUCE && l.exSauce != null ? ': ' + L(D.sauces[l.exSauce]) : '')); });
    if (l.note) bits.push('«' + l.note + '»');
    return bits.join(' · ');
  };
  var addLine = function (l) {
    var key = JSON.stringify([l.id, l.opt || 0, l.sauce, (l.extras || []).slice().sort(), l.exSauce, l.note || '']);
    var ex = cart.filter(function (c) { return JSON.stringify([c.id, c.opt || 0, c.sauce, (c.extras || []).slice().sort(), c.exSauce, c.note || '']) === key; })[0];
    if (ex) ex.qty += l.qty; else cart.push(l);
    saveCart(); toast(t('added')); bump();
  };
  var bump = function () { $$('.count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); };
  var updateCounts = function () {
    var n = cartCount(); renderBox();
    $$('[data-count]').forEach(function (el) { el.innerHTML = n ? '<span class="count">' + n + '</span>' : ''; });
  };

  /* ---------- box of 3 ---------- */
  var lastBoxN = 0;
  function renderBox() {
    var el = $('#box3'); if (!el) return;
    if (!offerOn()) { el.hidden = true; return; }
    var u = units(), inBox = u.length % 3 === 0 && u.length ? 3 : u.length % 3, start = u.length - inBox, html = '';
    for (var i = 0; i < 3; i++) {
      var x = u[start + i], p = x && byId[x.id];
      html += '<span class="slot' + (p ? ' full' : '') + (p && i === inBox - 1 && u.length > lastBoxN ? ' pop' : '') + '">' + (p ? '<img src="' + IMG + p.img + '" alt="' + esc(L(p.name)) + '">' : i === 2 ? t('gift') : '') + '</span>';
    }
    var boxes = Math.floor(u.length / 3);
    el.innerHTML = '<span class="t"><b>' + t('boxT') + '</b><small>' + t('boxS') + '</small></span><span class="slots">' + html + '</span>' +
      '<span class="msg">' + t('box' + inBox) + (boxes && boxDiscount() ? ' · <b>' + t('boxOff') + ': ' + money(boxDiscount()) + '</b>' : '') + '</span>';
    lastBoxN = u.length;
  }

  /* ---------- render ---------- */
  var waLink = function (text) { return 'https://wa.me/' + S.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); };
  var telLink = 'tel:' + S.call;
  var featured = function (p, label) {
    return '<div class="feature glass"><img class="bt" src="' + IMG + p.img + '" alt=""><div class="t"><small>' + esc(label || L(p.fam)) + '</small><b>' + esc(L(p.name)) + '</b>' +
      '<span class="pr">' + t('from') + ' ' + money(minPrice(p)) + '</span>' + '</div>' +
      '<button class="add" data-open="' + p.id + '" aria-label="' + esc(t('addToCart') + ': ' + L(p.name)) + '">' + I.plus + '</button></div>';
  };
  var skinNow = function () { return root.dataset.skin || 'paper'; };
  function heroHtml() {
    var sk = skinNow();
    var main = sk === 'night'
      ? '<div class="hero-card night rv"><img src="' + IMG + 'hero-night.webp" alt="' + esc(L({ ar: 'وردة كالا قدام اسم إيوان', en: 'A calla lily before the Ewan name' })) + '" fetchpriority="high">'
      : '<div class="hero-card rv"><img src="' + IMG + (sk === 'amber' ? 'hero-amber.webp' : 'hero-paper.webp') + '" alt="' + esc(sk === 'amber' ? L({ ar: 'تلات عطور إيوان وجد وهيبة ورحيق بشريطة حمرا', en: 'Three Ewan perfumes with a red ribbon' }) : L({ ar: 'شنطة إيوان السودا وتلات عطور وجد ورحيق وهيبة', en: 'Black Ewan bag with Wajd, Raheeq and Hayba' })) + '" fetchpriority="high">';
    main += '<div class="hero-pills"><span class="pill glass">' + t('shipping') + '</span></div>' + (sk === 'night' ? featured(byId.rawnaq, L({ ar: 'مستوحى من Burberry Her', en: 'Inspired by Burberry Her' })) : featured(byId.hayba)) + '</div>';
    return main + '<div class="hero-side"><div class="side-card rv">' + (sk === 'night' ? '<img src="' + IMG + 'hero-paper.webp" alt="" loading="lazy">' + featured(byId.hayba) : '<img src="' + IMG + 'rawnaq-scene.webp" alt="" loading="lazy">' + featured(byId.rawnaq, L({ ar: 'مستوحى من Burberry Her', en: 'Inspired by Burberry Her' }))) + '</div>' +
      '<div class="side-card rv"><img src="' + IMG + 'branch.webp" alt="" loading="lazy" style="object-position:50% 35%">' + featured(byId.athar, t('winter')) + '</div></div>';
  }
  function renderStatic() {
    document.title = lang === 'en' ? 'Ewan Perfumes | Where scent resides' : 'إيوان للعطور | حيثُ يسكُن الطِّيب';
    $$('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    $('#q').placeholder = t('search'); $('#qIcon').innerHTML = I.search;
    $('#setBtn').innerHTML = I.gear + (seenSettings() ? '' : '<span class="set-dot"></span>'); $('#setBtn').setAttribute('aria-label', t('settings'));
    paintMode();
    $('#cartTop').innerHTML = I.bag + '<span data-count></span>'; $('#cartTop').setAttribute('aria-label', t('cart'));
    $('#heroGrid').innerHTML = heroHtml();
    $('#chips').innerHTML = D.categories.map(function (c, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-go="' + c.id + '">' + esc(L(c.name)) + '</button>'; }).join('');
    $('#chips').setAttribute('aria-label', t('menu'));
    $('#menu').hidden = D.categories.length < 2;
    $('#tabs').innerHTML = [['home', I.home], ['menu', I.bottle], ['cart', I.bag + '<span data-count></span>'], ['contact', I.phone]].map(function (x, i) {
      return '<button class="tab' + (i === 0 ? ' on' : '') + '" data-tab="' + x[0] + '">' + x[1] + '<span>' + t(x[0]) + '</span></button>'; }).join('');
    $('#gifts').innerHTML = '<div class="g-card rv"><img src="' + IMG + 'hero-amber.webp" alt="" loading="lazy"><div class="b"><h2>' + t('giftsT') + '</h2><p>' + t('giftsP') + '</p>' +
      '<div class="btns"><a class="btn btn-wa" href="' + waLink(t('giftsWa')) + '" target="_blank" rel="noopener">' + I.wa + t('askWa') + '</a><a class="btn btn-call" href="' + telLink + '">' + I.phone + t('callNow') + '</a></div></div></div>';
    $('#contact').innerHTML =
      '<div class="c-photo rv"><img src="' + IMG + 'dispensers.webp" alt="' + esc(lang === 'en' ? 'Ewan kiosk at South Hub on the Nile' : 'فرع إيوان في ساوث هاب على النيل') + '" loading="lazy" style="object-position:50% 40%"></div>' +
      '<div class="c-card rv"><h2>' + t('branch') + '</h2><p>' + esc(L(S.address)) + '<br>' + esc(L(S.shipping)) + '</p>' +
      '<div class="btns"><a class="btn btn-wa" href="' + waLink(t('waHello')) + '" target="_blank" rel="noopener">' + I.wa + t('orderWa') + '</a>' +
      '<a class="btn btn-call" href="' + telLink + '">' + I.phone + t('callNow') + '</a></div>' +
      '<div class="btns" style="margin-top:10px"><a class="btn btn-ghost" href="' + S.maps + '" target="_blank" rel="noopener">' + I.pin + t('map') + '</a></div>' +
      '<div class="socials"><a href="' + S.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a><a href="' + S.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a></div></div>';
    $('#foot').innerHTML = logoSvg('height:34px;color:var(--acc);margin:0 auto 8px') + esc(t('footer'));
    updateCounts();
  }
  function cardHtml(p) {
    var tag = p.tag ? '<span class="tag glass">' + t(p.tag) + '</span>' : '';
    return '<button class="card rv" data-open="' + p.id + '" aria-label="' + esc(L(p.name)) + '"><span class="ph">' + (p.img ? '<img src="' + IMG + p.img + '" alt="" loading="lazy">' : mono()) + tag + '</span>' +
      '<span class="bd"><span class="nm">' + esc(L(p.name)) + '<i>' + esc(p.name.en) + '</i></span>' + (p.fam ? '<span class="fam">' + esc(L(p.fam)) + '</span>' : '') + '<span class="ds">' + esc(L(p.desc)) + '</span>' +
      '<span class="ft">' + priceHtml(p) + '<span class="add" aria-hidden="true">' + I.plus + '</span>' + '</span></span></button>';
  }
  function rowHtml(p) {
    return '<button class="row" data-open="' + p.id + '"><span class="nm">' + esc(L(p.name)) + (p.options ? ' <small style="color:var(--mute)">(' + p.options.map(function (o) { return L(o) + ' ' + o.price; }).join(' / ') + ')</small>' : '') + '</span>' +
      priceHtml(p) + '<span class="add" aria-hidden="true">' + I.plus + '</span>' + '</button>';
  }
  function gridHtml(items) {
    var withImg = items.filter(function (p) { return p.img; }), noImg = items.filter(function (p) { return !p.img; });
    return (withImg.length ? '<div class="grid">' + withImg.map(cardHtml).join('') + '</div>' : '') +
      (noImg.length ? '<div class="list rv">' + noImg.map(rowHtml).join('') + '</div>' : '');
  }
  function renderSearch(query) {
    var r = search(query), q = esc(query.trim()), html;
    if (r.items.length) {
      html = '<section class="sec" id="c-results"><div class="sec-h"><h2>' + t('results') + '</h2><span>' + r.items.length + ' ' + t('items') + '</span></div>' +
        (r.exact ? '' : '<p class="sec-note">' + t('maybe').replace('%s', q) + '</p>') +
        '<div class="grid">' + r.items.map(cardHtml).join('') + '</div></section>';
    } else {
      var pop = ALL.filter(function (p) { return p.img; }).slice(0, 6);
      html = '<section class="sec" id="c-results"><p class="sec-note" style="margin-top:4px">' + t('noMatch').replace('%s', q) + '</p><div class="grid">' + pop.map(cardHtml).join('') + '</div></section>';
    }
    $('#sections').innerHTML = html;
    observeReveal(); observeSections();
  }
  function renderMenu(query) {
    if ((query || '').trim()) return renderSearch(query);
    var q = '', html = '', any = false;
    D.categories.forEach(function (c) {
      var items = c.items.filter(function (p) { return !q || (p.name.ar + ' ' + p.name.en + ' ' + (p.desc.ar || '') + ' ' + (p.desc.en || '')).toLowerCase().indexOf(q) > -1; });
      if (!items.length) return; any = true;
      html += '<section class="sec" id="c-' + c.id + '"><div class="sec-h"><h2>' + esc(L(c.name)) + '</h2><span>' + items.length + ' ' + t('items') + '</span></div>' +
        (L(c.note) ? '<p class="sec-note">' + esc(L(c.note)) + '</p>' : '') +
        (c.banner && !q ? '<div class="banner rv"><img src="' + IMG + c.banner + '" alt="" loading="lazy"></div>' : '') +
        (c.layout === 'list' ? '<div class="list rv">' + items.map(rowHtml).join('') + '</div>' : gridHtml(items)) + '</section>';
    });
    $('#sections').innerHTML = any ? html : '<p class="empty">' + t('noResults') + '</p>';
    observeReveal(); observeSections();
  }

  /* ---------- sheets ---------- */
  var layer = $('#layer'), lastFocus = null;
  function openSheet(title, body, foot, onReady) {
    closeSheet(true); lastFocus = document.activeElement;
    layer.innerHTML = '<div class="scrim" data-close></div><div class="sheet" tabindex="-1" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab"></div>' +
      '<div class="sh-h"><h3>' + esc(title) + '</h3><button class="x" data-close aria-label="' + t('close') + '">' + I.x + '</button></div><div class="sh-b">' + body + '</div>' + (foot ? '<div class="sh-f">' + foot + '</div>' : '') + '</div>';
    requestAnimationFrame(function () { $('.scrim', layer).classList.add('show'); $('.sheet', layer).classList.add('show'); var f = $('.sheet', layer); if (f) f.focus({ preventScroll: true }); });
    document.body.style.overflow = 'hidden';
    // The phone's Back button closes the sheet instead of leaving the app.
    if (!(history.state && history.state.sheet)) history.pushState({ sheet: 1 }, '');
    dragToClose($('.sheet', layer));
    if (onReady) onReady($('.sheet', layer));
  }
  function closeSheet(instant) {
    var sh = $('.sheet', layer), sc = $('.scrim', layer);
    document.body.style.overflow = '';
    if (!sh) return;
    if (instant) { layer.innerHTML = ''; return; }
    if (history.state && history.state.sheet) history.back();
    sh.classList.remove('show'); sc.classList.remove('show');
    setTimeout(function () { if (!$('.sheet.show', layer)) layer.innerHTML = ''; }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    setTab(currentTab());
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (history.state && history.state.sheet) history.replaceState(null, '');
  window.addEventListener('popstate', function () { if ($('.sheet.show', layer) && !(history.state && history.state.sheet)) closeSheet(); });
  function dragToClose(sh) {
    var y0 = 0, dy = 0, t0 = 0, on = false;
    ['.grab', '.sh-h'].forEach(function (s) {
      var h = $(s, sh);
      h.addEventListener('touchstart', function (e) { if (window.innerWidth > 899 || e.target.closest('.x')) return; on = true; y0 = e.touches[0].clientY; dy = 0; t0 = e.timeStamp; sh.classList.add('drag'); }, { passive: true });
      h.addEventListener('touchmove', function (e) { if (!on) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translate(-50%,' + dy + 'px)'; }, { passive: true });
      ['touchend', 'touchcancel'].forEach(function (n) { h.addEventListener(n, function (e) {
        if (!on) return; on = false; sh.classList.remove('drag'); void sh.offsetWidth; sh.style.transform = '';
        if (n === 'touchend' && (dy > 110 || (dy > 30 && dy / (e.timeStamp - t0) > 0.5))) closeSheet();
      }); });
    });
  }
  function optGroup(name, list, checkedIdx, type) {
    return '<div class="opts">' + list.map(function (o, i) {
      return '<label class="opt"><input type="' + (type || 'radio') + '" name="' + name + '" value="' + i + '"' + (i === checkedIdx ? ' checked' : '') + '><span>' + esc(L(o)) + (o.price != null ? ' <em>' + (type === 'checkbox' ? '+' : '') + money(o.price) + '</em>' : '') + '</span></label>';
    }).join('') + '</div>';
  }
  function openProduct(id) {
    var p = byId[id]; if (!p) return;
    var img = p.img ? '<div class="p-img"><img src="' + IMG + p.img + '" alt="' + esc(L(p.name)) + '"></div>' : '';
    var body = img + (p.fam ? '<span class="p-fam">' + esc(L(p.fam)) + '</span>' : '') + (L(p.desc) ? '<p class="p-desc">' + esc(L(p.desc)) + '</p>' : '');
    if (p.options) body += '<div class="grp"><h4>' + t('choose') + '</h4>' + optGroup('opt', p.options, 0) + '</div>';
    if (p.sauce) body += '<div class="grp"><h4>' + t('sauce') + '</h4>' + optGroup('sauce', D.sauces, 0) + '</div>';
    var ex = extrasFor(p);
    if (ex.length) body += '<div class="grp"><h4>' + t('extras') + '</h4><div class="opts">' + ex.map(function (e) { var i = D.extras.indexOf(e); return '<label class="opt"><input type="checkbox" name="ex" value="' + i + '"><span>' + esc(L(e)) + ' <em>+' + money(e.price) + '</em></span></label>'; }).join('') + '</div>' +
      (ex.indexOf(D.extras[EX_SAUCE]) > -1 ? '<div class="exsauce" id="exs" hidden><h4>' + t('exSauce') + '</h4>' + optGroup('exsauce', D.sauces, -1) + '<span class="err" id="exsErr"></span></div>' : '') + '</div>';
    body += '<div class="grp"><h4>' + t('qty') + '</h4><div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><output id="pq">1</output><button type="button" data-q="1" aria-label="+">+</button></div></div>' +
      '<div class="field"><label for="pn">' + t('note') + '</label><input id="pn" maxlength="80" placeholder="' + esc(t('notePh')) + '"></div>';
    var foot2 = '<button class="btn btn-acc" id="padd" style="width:100%">' + I.bag + '<span id="ptot"></span></button>';
    openSheet(L(p.name) + ' · ' + p.name.en.toUpperCase(), body, foot2, function (sh) {
      var qty = 1;
      var sel = function () {
        var o = $('input[name=opt]:checked', sh), s = $('input[name=sauce]:checked', sh);
        var opt = o ? +o.value : 0;
        var sauceOk = !!p.sauce && (!p.options || /أي صوص|any sauce/i.test(p.options[opt].ar + ' ' + p.options[opt].en));
        var sg = $('input[name=sauce]', sh); if (sg) sg.closest('.grp').style.display = sauceOk ? '' : 'none';
        var extras = $$('input[name=ex]:checked', sh).map(function (x) { return +x.value; });
        var exs = $('#exs', sh), es = $('input[name=exsauce]:checked', sh), wantEx = extras.indexOf(EX_SAUCE) > -1;
        if (exs) { exs.hidden = !wantEx; if (!wantEx) $('#exsErr', sh).textContent = ''; }
        return { id: p.id, opt: opt, sauce: sauceOk && s ? +s.value : null, extras: extras, exSauce: wantEx && es ? +es.value : null, note: ($('#pn', sh).value || '').trim(), qty: qty };
      };
      var upd = function () { var l = sel(); $('#ptot', sh).textContent = t('addToCart') + ' · ' + money(lineUnit(l) * qty); };
      sh.addEventListener('change', upd);
      $$('[data-q]', sh).forEach(function (b) { b.addEventListener('click', function () { qty = Math.max(1, Math.min(20, qty + +b.getAttribute('data-q'))); $('#pq', sh).textContent = qty; upd(); }); });
      $('#padd', sh).addEventListener('click', function () {
        var l = sel();
        if (l.extras.indexOf(EX_SAUCE) > -1 && l.exSauce == null) { $('#exsErr', sh).textContent = t('needExSauce'); $('#exs', sh).scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        addLine(l); closeSheet();
      });
      upd();
    });
  }
  function openCart() {
    setTab('cart');
    if (!cart.length) {
      return openSheet(t('yourOrder'), '<div class="done"><div class="ok">' + I.bag + '</div><p class="p-desc">' + t('emptyCart') + '</p></div>', '<button class="btn btn-acc" data-close style="width:100%" data-gomenu>' + t('browse') + '</button>');
    }
    var body = cart.map(function (l, i) {
      var p = byId[l.id];
      return '<div class="cl">' + (p.img ? '<img src="' + IMG + p.img + '" alt="">' : '<span class="ci">' + logoSvg() + '</span>') +
        '<div class="t"><b>' + esc(L(p.name)) + '</b><small>' + esc(lineDesc(l)) + '</small><small>' + money(lineUnit(l) * l.qty) + '</small></div>' +
        '<div class="qty"><button type="button" data-cq="' + i + '" data-d="-1" aria-label="' + (l.qty === 1 ? t('remove') : '-') + '">' + (l.qty === 1 ? '×' : '−') + '</button><output>' + l.qty + '</output><button type="button" data-cq="' + i + '" data-d="1" aria-label="+">+</button></div></div>';
    }).join('') +
      '<div style="margin-top:12px"><div class="sum"><span>' + t('subtotal') + '</span><b>' + money(cartSub()) + '</b></div>' + (boxDiscount() ? '<div class="sum" style="color:var(--gold)"><span>' + t('boxOff') + '</span><b>− ' + money(boxDiscount()) + '</b></div><div class="sum total"><span>' + t('total') + '</span><span>' + money(cartTotal()) + '</span></div>' : '') + '<div class="sum"><span>' + t('deliveryFee') + '</span><span style="color:var(--mute)">' + t('feeNote') + '</span></div></div>';
    openSheet(t('yourOrder'), body, '<button class="btn btn-acc" id="goCheckout" style="width:100%">' + t('checkout') + ' · ' + money(cartTotal()) + '</button>', function (sh) {
      $$('[data-cq]', sh).forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-cq'); cart[i].qty += +b.getAttribute('data-d'); if (cart[i].qty <= 0) cart.splice(i, 1); saveCart(); openCart(); }); });
      $('#goCheckout', sh).addEventListener('click', openCheckout);
    });
  }
  var form = { mode: 'deliver', name: '', phone: '', address: '', note: '', pay: 0 };
  try { var sv = JSON.parse(localStorage.getItem('ewan-form') || 'null'); if (sv) { form.name = sv.name || ''; form.phone = sv.phone || ''; form.address = sv.address || ''; } } catch (e) {}
  function openCheckout() {
    var pays = [{ ar: t('cod'), en: t('cod') }, { ar: t('instapay'), en: t('instapay') }, { ar: t('vf'), en: t('vf') }];
    var body = '<div class="seg" id="mode"><button type="button" data-m="deliver">' + t('deliver') + '</button><button type="button" data-m="pickup">' + t('pickup') + '</button></div>' +
      '<p class="hint" id="pickHint">' + t('pickHint') + '</p>' +
      '<div class="field" id="fnF"><label for="fn">' + t('name') + '</label><input id="fn" autocomplete="name" value="' + esc(form.name) + '"><span class="err" id="fnE"></span></div>' +
      '<div class="field" id="fpF"><label for="fp">' + t('phone') + '</label><input id="fp" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" value="' + esc(form.phone) + '"><span class="err" id="fpE"></span></div>' +
      '<div class="field" id="addrF"><label for="fa">' + t('address') + '</label><textarea id="fa" rows="2" autocomplete="street-address" placeholder="' + esc(t('addressPh')) + '">' + esc(form.address) + '</textarea><span class="err" id="faE"></span></div>' +
      '<div class="field"><label for="fo">' + t('orderNote') + '</label><input id="fo" maxlength="140" value="' + esc(form.note) + '"></div>' +
      '<div class="grp"><h4>' + t('pay') + '</h4><div class="pay">' + optGroup('pay', pays, form.pay).replace('<div class="opts">', '').replace(/<\/div>$/, '') + '</div><p class="hint" id="payHint"></p></div>' +
      '<div style="margin-top:12px"><div class="sum total"><span>' + t('total') + '</span><span>' + money(cartTotal()) + '</span></div><p class="hint">' + t('deliveryFee') + ': ' + t('feeNote') + '</p></div>';
    openSheet(t('checkoutTitle'), body, '<button class="btn btn-wa" id="send" style="width:100%">' + I.wa + t('send') + '</button>', function (sh) {
      var setMode = function (m) { form.mode = m; $$('[data-m]', sh).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === m); }); $('#addrF', sh).style.display = m === 'deliver' ? '' : 'none'; $('#pickHint', sh).style.display = m === 'pickup' ? '' : 'none'; };
      var setPay = function () {
        var v = +($('input[name=pay]:checked', sh) || { value: 0 }).value; form.pay = v;
        var acct = v === 1 ? S.instapay : v === 2 ? S.vodafoneCash : '';
        $('#payHint', sh).textContent = v === 0 ? '' : (acct ? t('payTo') + ': ' + acct + '. ' : '') + t('payHint');
      };
      $$('[data-m]', sh).forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-m')); }); });
      sh.addEventListener('change', setPay); setMode(form.mode); setPay();
      $('#send', sh).addEventListener('click', function () {
        form.name = $('#fn', sh).value.trim(); form.address = $('#fa', sh).value.trim(); form.note = $('#fo', sh).value.trim();
        form.phone = normPhone($('#fp', sh).value); $('#fp', sh).value = form.phone;
        var errs = {};
        if (!form.name) errs.fn = t('needName');
        if (!/^01[0125]\d{8}$/.test(form.phone)) errs.fp = t('needPhone');
        if (form.mode === 'deliver' && !form.address) errs.fa = t('needAddr');
        ['fn', 'fp', 'fa'].forEach(function (k) { $('#' + k + 'E', sh).textContent = errs[k] || ''; $('#' + k, sh).closest('.field').classList.toggle('bad', !!errs[k]); });
        var first = ['fn', 'fp', 'fa'].filter(function (k) { return errs[k]; })[0];
        if (first) { $('#' + first, sh).focus(); return; }
        if (window.BellaUI.online === false) return;
        try { localStorage.setItem('ewan-form', JSON.stringify({ name: form.name, phone: form.phone, address: form.address })); } catch (e) {}
        var no = orderNo();
        var msg = buildMsg(no);
        window.open(waLink(msg), '_blank', 'noopener');
        // Keep the cart until the customer confirms the order was sent.
        openDone(no, msg);
      });
    });
  }
  function normPhone(v) {
    return String(v || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[\s\-()]/g, '').replace(/^(\+?20)(?=1)/, '0');
  }
  // Same unchanged cart keeps its order number; a changed cart gets a new one.
  function orderNo() {
    var sig = JSON.stringify(cart.map(function (l) { return [l.id, l.opt || 0, l.sauce, l.extras || [], l.exSauce, l.note || '', l.qty]; }));
    var prev = null; try { prev = JSON.parse(localStorage.getItem('ewan-order') || 'null'); } catch (e) {}
    var no = prev && prev.sig === sig ? prev.no : 'EW-' + Date.now().toString(36).toUpperCase().slice(-6);
    try { localStorage.setItem('ewan-order', JSON.stringify({ sig: sig, no: no })); } catch (e) {}
    return no;
  }
  function buildMsg(no) {
    var ar = lang !== 'en', pays = [t('cod'), t('instapay'), t('vf')];
    var lines = [ar ? 'السلام عليكم، طلب جديد من موقع إيوان' : 'Hello Ewan, new order from the website', (ar ? 'رقم الطلب: ' : 'Order no.: ') + no,
      (ar ? 'الاسم: ' : 'Name: ') + form.name + ' - ' + form.phone,
      form.mode === 'deliver' ? (ar ? 'شحن إلى: ' : 'Ship to: ') + form.address : (ar ? 'استلام من الفرع' : 'Pickup from the branch'), ar ? 'الطلب:' : 'Order:'];
    cart.forEach(function (l) { var p = byId[l.id]; var d = lineDesc(l); lines.push('- ' + l.qty + ' × ' + L(p.name) + (d ? ' (' + d + ')' : '') + ' = ' + money(lineUnit(l) * l.qty)); });
    if (boxDiscount()) lines.push((ar ? 'عرض 2 + 1 هدية: - ' : 'Buy 2 get 1: - ') + money(boxDiscount()));
    lines.push((ar ? 'الإجمالي: ' : 'Total: ') + money(cartTotal()) + (form.mode === 'deliver' ? (ar ? ' + الشحن' : ' + shipping') : ''));
    lines.push((ar ? 'الدفع: ' : 'Payment: ') + pays[form.pay]);
    if (form.note) lines.push((ar ? 'ملاحظات: ' : 'Notes: ') + form.note);
    return lines.join('\n');
  }
  function openDone(no, msg) {
    var body = '<div class="done"><div class="ok">' + I.check + '</div><h4 class="p-name">' + t('thanks') + '</h4><p class="p-desc">' + t('orderNo') + ': <b dir="ltr" class="selectable">' + no + '</b></p><p class="p-desc">' + t('thanksP') + '</p></div>';
    var foot = '<div class="btns"><a class="btn btn-wa" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + I.wa + t('waAgain') + '</a><a class="btn btn-call" href="' + telLink + '">' + I.phone + t('callNow') + '</a></div>' +
      '<div class="btns" style="margin-top:10px"><button class="btn btn-acc" id="sentO">' + t('sent') + '</button><button class="btn btn-ghost" id="backO">' + t('backCart') + '</button></div>' +
      '<div class="btns" style="margin-top:10px"><button class="btn btn-ghost" id="copyO">' + t('copy') + '</button></div><p class="hint" style="text-align:center">' + t('keepNote') + '</p>';
    openSheet(t('yourOrder'), body, foot, function (sh) {
      $('#sentO', sh).addEventListener('click', function () { cart = []; saveCart(); try { localStorage.removeItem('ewan-order'); } catch (e) {} closeSheet(); toast(t('sent')); });
      $('#backO', sh).addEventListener('click', openCart);
      $('#copyO', sh).addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(function () { toast(t('copied')); }, function () {}); });
    });
  }

  /* ---------- settings: language, install, looks ---------- */
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function seenSettings() { return get('ewan-set-seen') === '1'; }
  var META = { paper: '#F2ECE4', night: '#121110', amber: '#EFE6DB' };
  function applyMode(first) {
    var dark = root.dataset.mode === 'dark';
    var sk = dark ? (get('ewan-night') || 'night') : (get('ewan-day') || 'paper');
    var changed = root.dataset.skin !== sk; root.dataset.skin = sk;
    $('meta[name=theme-color]').content = META[sk] || META.paper;
    paintMode();
    if (changed && !first) { $('#heroGrid').innerHTML = heroHtml(); observeReveal(); }
  }
  function paintMode() { var b = $('#themeBtn'); if (!b) return; b.innerHTML = root.dataset.mode === 'dark' ? I.sun : I.moon; b.setAttribute('aria-label', t('theme')); }
  function skinPicker(slot) {
    var cur = get('ewan-' + slot) || (slot === 'day' ? 'paper' : 'night');
    return '<div class="skins" role="radiogroup" aria-label="' + t(slot + 'T') + '">' + ['paper', 'night', 'amber'].map(function (k) {
      var dots = { paper: ['#F2ECE4', '#2F3A26', '#8A5F12'], night: ['#121110', '#E6DCC8', '#E2B04A'], amber: ['#EFE6DB', '#7E1F26', '#F7E9D5'] }[k];
      return '<button class="skin' + (k === cur ? ' on' : '') + '" role="radio" aria-checked="' + (k === cur) + '" data-skin-pick="' + slot + ':' + k + '"><span class="sw sk-' + k + '">' + logoSvg() +
        '<i>' + dots.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join('') + '</i></span><span class="nm">' + t(k) + '</span><span class="ok">' + I.check + '</span></button>';
    }).join('') + '</div>';
  }
  function openSettings(keep) {
    save('ewan-set-seen', '1'); var dot = $('#setBtn .set-dot'); if (dot) dot.remove();
    var inst = window.EwanInstall, showInst = inst && !inst.installed();
    var body = '<div class="st-grp"><h4>' + t('lang') + '</h4><div class="seg"><button type="button" data-lang="ar"' + (lang === 'ar' ? ' class="on"' : '') + '>العربية</button><button type="button" data-lang="en"' + (lang === 'en' ? ' class="on"' : '') + '>English</button></div></div>' +
      (showInst ? '<div class="st-grp"><button class="st-row" data-install><span class="ico">' + I.dl + '</span><span class="t"><b>' + t('install') + '</b><small>' + t('installSub') + '</small></span></button></div>' : '') +
      '<div class="st-grp"><h4>' + t('themes') + '</h4><p>' + t('themesSub') + '</p><h4 style="font-size:13px;margin-top:10px">' + I.sun.replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px;margin-inline-end:4px"') + t('dayT') + '</h4>' + skinPicker('day') +
      '<h4 style="font-size:13px;margin-top:14px">' + I.moon.replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px;margin-inline-end:4px"') + t('nightT') + '</h4>' + skinPicker('night') + '</div>';
    var sh = $('.sheet.show', layer);
    if (keep && sh && sh.getAttribute('aria-label') === t('settings')) { $('.sh-b', sh).innerHTML = body; return; }
    if (keep && sh) { $('.sh-h h3', sh).textContent = t('settings'); sh.setAttribute('aria-label', t('settings')); $('.sh-b', sh).innerHTML = body; return; }
    openSheet(t('settings'), body, '');
  }

  /* ---------- toast ---------- */
  var tt;
  function toast(m) { var el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('show'); }, 1600); }

  /* ---------- dock (liquid glass) ---------- */
  var tabs = ['home', 'menu', 'cart', 'contact'];
  var activeTab = 'home';
  function currentTab() { return activeTab === 'cart' ? scrollTab() : activeTab; }
  function setTab(name) {
    activeTab = name;
    var idx = tabs.indexOf(name); var btns = $$('.tab'); if (!btns.length) return;
    btns.forEach(function (b, i) { b.classList.toggle('on', i === idx); });
    var lens = $('#lens');
    lens.style.transform = 'translate3d(' + (root.dir === 'ltr' ? 1 : -1) * idx * 100 + '%,0,0)';
  }
  function scrollTab() {
    var y = window.scrollY, h = window.innerHeight;
    var c = $('#contact'), m = $('#sections');
    if (c && c.getBoundingClientRect().top < h * 0.55) return 'contact';
    if (m && m.getBoundingClientRect().top < h * 0.6) return 'menu';
    return 'home';
  }
  // While a tab tap is scrolling the page, the lens stays on the tapped tab.
  var navLock = false, lockT;
  function unlockSoon() { clearTimeout(lockT); lockT = setTimeout(function () { navLock = false; }, 140); }
  function lockNav() { navLock = true; unlockSoon(); }
  ['touchstart', 'wheel'].forEach(function (n) { window.addEventListener(n, function () { navLock = false; }, { passive: true }); });
  var lastY = 0, ticking = false;
  function onScroll() {
    if (navLock) unlockSoon();
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, dock = $('#dock');
      $('#top').classList.toggle('scrolled', y > 10);
      if (y > lastY + 8 && y > 220) dock.classList.add('compact'); else if (y < lastY - 8) dock.classList.remove('compact');
      lastY = y;
      if (!navLock && !$('.sheet.show', layer)) { var s = scrollTab(); if (s !== activeTab) setTab(s); }
      ticking = false;
    });
  }
  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    if (window._secObs) window._secObs.disconnect();
    window._secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var id = e.target.id.slice(2);
        $$('.chip').forEach(function (c) { var on = c.getAttribute('data-go') === id; c.classList.toggle('on', on); if (on) { var bar = $('#chips'); var cl = c.offsetLeft - bar.clientWidth / 2 + c.clientWidth / 2; bar.scrollTo({ left: cl, behavior: reduce.matches ? 'auto' : 'smooth' }); } });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    $$('.sec').forEach(function (s) { window._secObs.observe(s); });
  }
  function observeReveal() {
    if (reduce.matches || !('IntersectionObserver' in window)) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    if (window._rvObs) window._rvObs.disconnect();
    window._rvObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); window._rvObs.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv:not(.in)').forEach(function (e) { window._rvObs.observe(e); });
  }

  /* ---------- intro ---------- */
  function runIntro() {
    var intro = $('#intro');
    var seen = false; try { seen = sessionStorage.getItem('ewan-intro') === '1'; } catch (e) {}
    if (reduce.matches || seen) { intro.remove(); return; }
    try { sessionStorage.setItem('ewan-intro', '1'); } catch (e) {}
    document.body.style.overflow = 'hidden';
    var W = 2200, Dl = 450;
    $$('#strokes path').forEach(function (p) {
      var Ln = p.getTotalLength(), s = parseFloat(p.getAttribute('data-s')), d = parseFloat(p.getAttribute('data-d'));
      p.style.strokeDasharray = Ln + ' ' + (Ln + 20);
      if (p.animate) p.animate([{ strokeDashoffset: Ln, opacity: 0 }, { strokeDashoffset: Ln, opacity: 1, offset: 0.02 }, { strokeDashoffset: 0, opacity: 1 }], { delay: Dl + s * W, duration: Math.max(60, d * W), fill: 'both', easing: 'ease-in-out' });
    });
    var done = false;
    var finish = function () { if (done) return; done = true; intro.classList.add('out'); document.body.style.overflow = ''; setTimeout(function () { intro.remove(); }, 900); observeReveal(); };
    $('#skip').addEventListener('click', finish);
    setTimeout(finish, 5000);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-open],[data-close],[data-go],[data-tab],#cartTop,#setBtn,#themeBtn,[data-lang],[data-skin-pick]');
    if (!el) return;
    if (el.hasAttribute('data-open')) { openProduct(el.getAttribute('data-open')); return; }
    if (el.hasAttribute('data-close')) { closeSheet(); if (el.hasAttribute('data-gomenu')) setTimeout(function () { $('#menu').scrollIntoView(); }, 50); return; }
    if (el.hasAttribute('data-go')) { var s = $('#c-' + el.getAttribute('data-go')); if (s) s.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
    if (el.hasAttribute('data-tab')) {
      var tb = el.getAttribute('data-tab'); setTab(tb); if (tb !== 'cart') lockNav();
      if (tb === 'home') window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'menu') $('#menu').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'contact') $('#contact').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'cart') openCart();
      return;
    }
    if (el.id === 'cartTop') { openCart(); return; }
    if (el.id === 'setBtn') { openSettings(); return; }
    if (el.hasAttribute('data-lang')) { var nl = el.getAttribute('data-lang'); if (nl !== lang) { lang = nl; root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl'; save('ewan-lang', lang); renderStatic(); renderMenu($('#q').value); setTab('home'); openSettings(true); } return; }
    if (el.hasAttribute('data-skin-pick')) { var pr = el.getAttribute('data-skin-pick').split(':'); save('ewan-' + pr[0], pr[1]); applyMode(); openSettings(true); return; }
    if (el.id === 'themeBtn') { root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'; save('ewan-mode', root.dataset.mode); applyMode(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.sheet', layer)) closeSheet(); });
  $('#q').addEventListener('input', function () { renderMenu(this.value); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { setTab(activeTab); });

  applyMode(true);
  // Long press on a photo must not open the browser menu.
  document.addEventListener('contextmenu', function (e) { if (window.matchMedia('(pointer:coarse)').matches && !e.target.closest('input,textarea,.selectable')) e.preventDefault(); });
  renderStatic(); renderMenu(''); setTab('home'); runIntro();
  window.BellaUI = { openSheet: openSheet, closeSheet: closeSheet, openSettings: openSettings, toast: toast, online: true };
})();
