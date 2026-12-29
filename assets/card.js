/* Ahmad & Bushra: one invitation page, built from window.CARD (set in each page's index.html).
   CARD.theme: mehndi (garden doors) | barat (envelope and sehra) | walima (vintage blue ink); CARD.lang: en | ur. */
(function () {
  'use strict';

  var C = window.CARD || {};
  var UR = C.lang === 'ur';
  var ART = '../assets/art/';
  function L(o) { return o == null ? '' : (typeof o === 'string' ? o : (UR ? o.ur : o.en)); }

  /* ---------------- people ---------------- */
  var P = {
    groom: { en: 'Ahmad', full: 'Ahmad Talib', parent: 'son of Haji Talib Hussain', ur: 'احمد طالب', urFirst: 'احمد', urParent: 'ولد حاجی طالب حسین' },
    bride: { en: 'Bushra', full: 'Bushra Saleem', parent: 'daughter of Malik Saleem', ur: 'بشریٰ سلیم', urFirst: 'بشریٰ', urParent: 'بنت ملک سلیم' }
  };
  var MEHNDI = [
    P.groom,
    { en: 'Iram', full: 'Iram Talib', parent: 'daughter of Haji Talib Hussain', ur: 'ارم طالب', urFirst: 'ارم', urParent: 'بنت حاجی طالب حسین' },
    { en: 'Ayesha', full: 'Ayesha Talib', parent: 'daughter of Haji Talib Hussain', ur: 'عائشہ طالب', urFirst: 'عائشہ', urParent: 'بنت حاجی طالب حسین' }
  ];
  var IS_MEHNDI = C.theme === 'mehndi';
  var HOSTS = [{ en: 'Mr & Mrs Haji Talib Hussain', ur: 'جناب و بیگم حاجی طالب حسین' }, { en: 'Mr & Mrs Abdul Mannan', ur: 'جناب و بیگم عبدالمنان' }];
  var SISTERS = [
    { en: 'Hafsa Sabir', ur: 'حفصہ صابر' }, { en: 'Iqra Talib', ur: 'اقرا طالب' }, { en: 'Maryam Talib', ur: 'مریم طالب' },
    { en: 'Asma Talib', ur: 'اسماء طالب' }, { en: 'Areen Fatima', ur: 'عرین فاطمہ' }
  ];
  var DAUGHTERS = [
    { bride: { en: 'Iram Talib', ur: 'ارم طالب' }, bp: { en: 'daughter of Haji Talib Hussain', ur: 'بنت حاجی طالب حسین' },
      groom: { en: 'Malik Mudassir', ur: 'ملک مدثر' }, gp: { en: 'son of Malik Nisar', ur: 'ولد ملک نثار' } },
    { bride: { en: 'Ayesha Talib', ur: 'عائشہ طالب' }, bp: { en: 'daughter of Haji Talib Hussain', ur: 'بنت حاجی طالب حسین' },
      groom: { en: 'Malik Azhar', ur: 'ملک اظہر' }, gp: { en: 'son of Malik Makki', ur: 'ولد ملک مکی' } }
  ];

  var T = UR ? {
    tap: 'کھولنے کے لیے چھوئیں', invited: 'آپ مدعو ہیں', couple: 'احمد و بشریٰ', and: 'و', scroll: 'نیچے دیکھیں',
    welcome: 'خوش آمدید', scratch: 'کھرچ کر دیکھیں', scratchHint: 'دل کو انگلی سے کھرچیں', youre: 'آپ مدعو ہیں!',
    forever: 'ہمارے نئے سفر کا آغاز', save: 'تاریخ محفوظ کریں', google: 'گوگل کیلنڈر', ics: 'فون کا کیلنڈر',
    cd: 'خوشی کی گھڑیاں', units: ['دن', 'گھنٹے', 'منٹ', 'سیکنڈ'], today: 'تقریب آج ہے!', thanks: 'ہماری خوشی میں شرکت کا شکریہ',
    prog: 'پروگرام', venue: 'مقام', maps: 'گوگل میپس پر راستہ دیکھیں', with: 'ہمراہ', alsoTitle: 'اور شادی کی تقریب',
    hosts: 'منتظر', sisters: 'بہنیں آپ کی منتظر ہیں', end: 'آپ کے ساتھ خوشیاں منانے کا بے صبری سے انتظار ہے',
    music: 'موسیقی', lang: 'English'
  } : {
    tap: 'Tap to open', invited: 'You are invited', couple: 'Ahmad & Bushra', and: '&', scroll: 'Scroll down',
    welcome: 'Welcome', scratch: 'Scratch to Reveal', scratchHint: 'Scratch the heart with your finger', youre: "You're invited!",
    forever: 'Our forever begins', save: 'Save the date', google: 'Google Calendar', ics: 'Phone calendar',
    cd: 'Counting Down to Forever', units: ['Days', 'Hours', 'Minutes', 'Seconds'], today: 'The celebration is today!', thanks: 'Thank you for celebrating with us',
    prog: 'Programme', venue: 'Venue', maps: 'Open in Google Maps', with: 'with', alsoTitle: 'And the Weddings of',
    hosts: 'Awaiting Your Arrival', sisters: 'The sisters are waiting for you', end: "We can't wait to celebrate with you!",
    music: 'Music', lang: 'اردو'
  };

  if (IS_MEHNDI) T.couple = UR ? 'احمد، ارم اور عائشہ' : 'Ahmad, Iram & Ayesha';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function toUr(s) { return String(s).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }
  function img(name, cls, extra) { return '<img class="' + cls + '" src="' + ART + name + '.webp" alt="" decoding="async"' + (extra || '') + '>'; }
  // words that appear one by one
  function words(text) {
    return String(text).split(/\s+/).filter(Boolean).map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + esc(w) + '</span>'; }).join(' ');
  }

  /* ---------------- textures ---------------- */
  function paperTexture() {
    var c = document.createElement('canvas'); c.width = c.height = 200;
    var x = c.getContext('2d'), r = rng(7);
    for (var i = 0; i < 2600; i++) {
      var a = r() * .05;
      x.fillStyle = r() < .5 ? 'rgba(110,90,60,' + a + ')' : 'rgba(255,255,255,' + (a * 1.6) + ')';
      x.fillRect(r() * 200, r() * 200, 1 + r() * 1.5, 1 + r() * 1.5);
    }
    x.strokeStyle = 'rgba(110,90,60,.035)';
    for (var j = 0; j < 40; j++) { x.beginPath(); var sx = r() * 200, sy = r() * 200; x.moveTo(sx, sy); x.quadraticCurveTo(sx + r() * 30 - 15, sy + r() * 30 - 15, sx + r() * 40 - 20, sy + r() * 40 - 20); x.stroke(); }
    return c.toDataURL('image/png');
  }
  function embossTile() {
    function motif(dx, dy, col) {
      var s = '<g transform="translate(' + dx + ' ' + dy + ')" fill="none" stroke="' + col + '" stroke-width="1.1" stroke-linecap="round">';
      for (var i = 0; i < 5; i++) s += '<path transform="rotate(' + (i * 72) + ')" d="M0 0 C5 -4 6 -11 0 -15 C-6 -11 -5 -4 0 0Z"/>';
      return s + '<circle r="2.2"/><path d="M14 10 C24 16 34 16 44 10 M24 15 C26 9 32 7 36 8 M30 14 C30 20 36 23 40 22"/></g>';
    }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140">';
    [[35, 35], [105, 105]].forEach(function (p) { s += motif(p[0] - .8, p[1] - .8, 'rgba(255,255,255,.6)') + motif(p[0] + .8, p[1] + .8, 'rgba(120,70,60,.09)'); });
    return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")';
  }
  var HEART_D = 'M50 90 C20 68 2 50 2 28 C2 12 14 2 28 2 C38 2 46 8 50 16 C54 8 62 2 72 2 C86 2 98 12 98 28 C98 50 80 68 50 90Z';
  var HEART = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 92"><path d="' + HEART_D + '"/></svg>') + '")';

  /* ---------------- small drawings ---------------- */
  var sealN = 0;
  function sealSVG(letters) {
    var id = 'wax' + (sealN++), pts = [], n = 60;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, r = 46 + Math.sin(i * 2.3) * 1.7 + Math.sin(i * .9 + 1) * 1.5 + (i % 7 === 0 ? 1.9 : 0);
      pts.push(f(50 + r * Math.cos(a)) + ',' + f(50 + r * Math.sin(a)));
    }
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="36%" cy="30%" r="78%">' +
      '<stop offset="0" style="stop-color:var(--seal-hi)"/><stop offset=".55" style="stop-color:var(--seal)"/><stop offset="1" style="stop-color:var(--seal-dark)"/></radialGradient></defs>' +
      '<polygon points="' + pts.join(' ') + '" fill="url(#' + id + ')"/>' +
      '<circle cx="50" cy="50" r="34" fill="none" style="stroke:var(--seal-dark)" stroke-width="2.4" opacity=".55"/>' +
      '<circle cx="50" cy="50" r="30" style="fill:var(--seal-dark)" opacity=".15"/>' +
      '<text x="50.8" y="61.2" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" style="fill:var(--seal-dark)" opacity=".95">' + (letters || 'A&amp;B') + '</text>' +
      '<text x="49.6" y="60" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" fill="#fff" opacity=".45">' + (letters || 'A&amp;B') + '</text>' +
      '<ellipse cx="34" cy="26" rx="12" ry="6" transform="rotate(-30 34 26)" fill="#fff" opacity=".22"/></svg>';
  }
  function ornament() {
    return '<svg class="orn" viewBox="0 0 150 18" aria-hidden="true"><path d="M4 9 H55 M95 9 H146" style="stroke:var(--gold-soft)" stroke-width="1"/>' +
      '<path d="M75 1 L83 9 L75 17 L67 9Z" fill="none" style="stroke:var(--gold)" stroke-width="1.2"/><circle cx="75" cy="9" r="2.2" style="fill:var(--gold)"/>' +
      '<path d="M65 9 C61 4 57 4 55 9 C57 14 61 14 65 9Z M85 9 C89 4 93 4 95 9 C93 14 89 14 85 9Z" style="fill:var(--gold-soft)"/></svg>';
  }
  var ICON = {
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    clock: '<svg class="s-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg class="s-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    heart: '<svg class="s-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
  };

  // marigold strings hanging from the top (Mehndi)
  function toran(w, maxLen, seed) {
    var R = rng(seed || 3), s = '<svg class="layer toran" viewBox="0 0 ' + w + ' ' + (maxLen + 30) + '" aria-hidden="true"><defs>' +
      '<radialGradient id="mg1" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd77a"/><stop offset=".6" stop-color="#f0a43a"/><stop offset="1" stop-color="#d0731e"/></radialGradient>' +
      '<radialGradient id="mg2" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff0a6"/><stop offset=".6" stop-color="#ecc24f"/><stop offset="1" stop-color="#c99a2c"/></radialGradient></defs>' +
      '<path d="M0 3 H' + w + '" stroke="#7d8a4f" stroke-width="2"/>';
    var n = Math.round(w / 26), mid = (n - 1) / 2;
    for (var k = 0; k < n; k++) {
      var x = 13 + k * (w - 26) / (n - 1), t = Math.abs(k - mid) / mid;
      var balls = Math.round(3 + t * t * (maxLen / 10 - 3));
      var g = '<g class="sway" style="transform-origin:' + f(x) + 'px 3px;animation-delay:-' + f(R() * 4) + 's"><path d="M' + f(x) + ' 3 V' + (balls * 9.5 + 6) + '" stroke="#7d8a4f" stroke-width=".9"/>';
      for (var j = 0; j < balls; j++) {
        var cy = 10 + j * 9.5;
        g += '<circle cx="' + f(x) + '" cy="' + cy + '" r="5.2" fill="url(#mg' + (j % 2 ? 1 : 2) + ')"/><circle cx="' + f(x) + '" cy="' + cy + '" r="5.2" fill="none" stroke="#b8681c" stroke-width=".5" stroke-dasharray="1.2 1.4" opacity=".6"/>';
      }
      var by = 10 + balls * 9.5;
      g += '<ellipse cx="' + f(x) + '" cy="' + (by + 3) + '" rx="2.4" ry="5" fill="#7d8a4f"/></g>';
      s += g;
    }
    return s + '</svg>';
  }
  function diyasSVG() {
    var s = '<svg class="layer diyas" viewBox="0 0 200 64" aria-hidden="true"><defs>' +
      '<linearGradient id="dG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc95"/><stop offset=".5" stop-color="#b8862b"/><stop offset="1" stop-color="#8a6420"/></linearGradient>' +
      '<radialGradient id="dF" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd04a"/><stop offset="1" stop-color="#ff7a10"/></radialGradient>' +
      '<radialGradient id="dW" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>';
    [[50, .85], [100, 1.05], [150, .85]].forEach(function (d, i) {
      s += '<g transform="translate(' + d[0] + ' 46) scale(' + d[1] + ')"><circle cx="0" cy="-16" r="26" fill="url(#dW)" class="pulse" style="animation-delay:-' + i * .7 + 's"/>' +
        '<path d="M-20 0 Q0 18 20 0 Z" fill="url(#dG)"/><ellipse cx="0" cy="0" rx="20" ry="4" fill="#8a4b1c"/>' +
        '<path class="flicker" style="animation-delay:-' + i * .4 + 's" d="M0 -24 C5 -14 6 -6 0 -2 C-6 -6 -5 -14 0 -24Z" fill="url(#dF)"/></g>';
    });
    return s + '</svg>';
  }
  function mandalaSVG() {
    var s = '<svg class="layer mandala" viewBox="-150 -150 300 300" aria-hidden="true"><g class="spin">', i;
    // light colours of the rangoli, filled in after the lines draw
    var COL = ['#f8c9c6', '#fde3a7', '#cfe8c8', '#f6cfe0', '#fddcc0', '#d6e6f5'];
    if (C.rangoli) s += '<g class="rang"><circle r="140" fill="#fff7e8" opacity=".55"/>';
    if (C.rangoli) for (i = 0; i < 32; i++) { var sa = i / 32 * Math.PI * 2; s += '<circle cx="' + f(Math.cos(sa) * 134) + '" cy="' + f(Math.sin(sa) * 134) + '" r="6.5" fill="' + COL[i % 6] + '"/>'; }
    if (C.rangoli) {
      for (i = 0; i < 16; i++) s += '<path transform="rotate(' + (i * 22.5) + ')" d="M0 -66 C17 -84 17 -108 0 -126 C-17 -108 -17 -84 0 -66Z" fill="' + COL[i % 4] + '"/>';
      s += '<circle r="64" fill="#fff4dc"/>';
      for (i = 0; i < 8; i++) s += '<path transform="rotate(' + (i * 45 + 11) + ')" d="M0 -28 C15 -38 15 -53 0 -63 C-15 -53 -15 -38 0 -28Z" fill="' + (i % 2 ? '#f6cfe0' : '#fde3a7') + '"/>';
      s += '<circle r="22" fill="#ffe3a3"/><circle r="11" fill="#f6b8c4"/></g>';
    }
    s += '<g fill="none" stroke="#a0703a" stroke-width="1">';
    s += '<circle class="draw" pathLength="1" r="140"/><circle r="130" stroke-dasharray="2 5"/>';
    for (i = 0; i < 16; i++) s += '<path class="draw" pathLength="1" transform="rotate(' + (i * 22.5) + ')" d="M0 -66 C17 -84 17 -108 0 -126 C-17 -108 -17 -84 0 -66Z"/>';
    for (i = 0; i < 8; i++) s += '<path class="draw" pathLength="1" transform="rotate(' + (i * 45 + 11) + ')" d="M0 -28 C15 -38 15 -53 0 -63 C-15 -53 -15 -38 0 -28Z"/>';
    for (i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2; s += '<circle cx="' + f(Math.cos(a) * 96) + '" cy="' + f(Math.sin(a) * 96) + '" r="1.6" fill="#8a5a2a" stroke="none"/>'; }
    return s + '<circle class="draw" pathLength="1" r="22"/></g></g></svg>';
  }
  // strings of jasmine buds and small roses (Barat sehra)
  function sehraSVG(cls, w, h, n, short) {
    var R = rng(short ? 17 : 29), s = '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">';
    for (var k = 0; k < n; k++) {
      var x = (k + .5) * w / n, len = short ? 40 + Math.abs(Math.sin(k * 1.3)) * 70 + (Math.abs(k - n / 2) / (n / 2)) * 40 : h + 20;
      var dx = (x - w / 2) * 1.25, rot = (x - w / 2) / (w / 2) * 16;
      var g = '<g class="strand' + (short ? ' sway' : '') + '" style="transform-origin:' + f(x) + 'px 0px;--dx:' + f(dx) + 'px;--rot:' + f(rot) + 'deg;animation-delay:-' + f(R() * 4) + 's">' +
        '<path d="M' + f(x) + ' 0 V' + f(len) + '" stroke="#b9a06a" stroke-width=".8" vector-effect="non-scaling-stroke"/>';
      var gap = 11 + R() * 4, y0 = 4 + R() * 12, j = Math.floor(R() * 5);
      for (var y = y0; y < len; y += gap, j++) {
        if (j % 5 === 0) g += '<circle cx="' + f(x) + '" cy="' + y + '" r="4.2" fill="#c9566a"/><circle cx="' + f(x - 1) + '" cy="' + (y - 1) + '" r="1.6" fill="#f2a1ad"/>';
        else if (j % 5 === 3) g += '<circle cx="' + f(x) + '" cy="' + y + '" r="2" fill="#d6b56a"/>';
        else g += '<ellipse cx="' + f(x) + '" cy="' + y + '" rx="2.6" ry="5" fill="#fffdf6" stroke="#e8dcc4" stroke-width=".6"/>';
      }
      if (short) g += '<circle cx="' + f(x) + '" cy="' + f(len + 3) + '" r="2.6" fill="#d6b56a"/>';
      s += g + '</g>';
    }
    return s + '</svg>';
  }
  function archLines() {
    var d = function (i) {
      var xL = 10 + i, xR = 326 - i, top = 20 + i * 1.2;
      return 'M' + xL + ' 800 V250 C' + xL + ' 160 70 120 120 96 C150 82 162 60 168 ' + top + ' C174 60 186 82 216 96 C266 120 ' + xR + ' 160 ' + xR + ' 250 V800';
    };
    return '<svg class="layer arch" viewBox="0 0 336 800" preserveAspectRatio="none" aria-hidden="true" fill="none" style="stroke:var(--gold)">' +
      '<path d="' + d(0) + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path d="' + d(7) + '" stroke-width=".8" stroke-dasharray="2 4" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cornerFlourish(pos) {
    var t = { tl: '', tr: 'scale(-1 1)', bl: 'scale(1 -1)', br: 'scale(-1 -1)' }[pos];
    var place = { tl: 'left:6px;top:6px', tr: 'right:6px;top:6px', bl: 'left:6px;bottom:6px', br: 'right:6px;bottom:6px' }[pos];
    return '<svg class="layer" style="' + place + ';width:70px;height:70px" viewBox="0 0 70 70" aria-hidden="true"><g transform="' + (t ? 'translate(70 0) ' : '') + '" fill="none" style="stroke:var(--ink)" stroke-width="1"><g transform="' + t + '" style="transform-origin:35px 35px">' +
      '<path d="M4 66 V14 Q4 4 14 4 H66"/><path d="M10 60 V20 Q10 10 20 10 H60" opacity=".6"/><path d="M14 30 C14 20 20 14 30 14 C24 18 20 24 22 30 C24 36 32 34 30 28"/><circle cx="14" cy="14" r="2.5" style="fill:var(--ink)"/></g></g></svg>';
  }

  /* ---------------- drawings for the Barat stage ---------------- */
  function chandelier() {
    var s = '<svg class="layer chandelier" viewBox="0 0 220 250" aria-hidden="true"><defs>' +
      '<linearGradient id="chG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#d4a640"/><stop offset="1" stop-color="#8f6a1c"/></linearGradient>' +
      '<radialGradient id="chF" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" stop-color="#ff8a1c"/></radialGradient>' +
      '<radialGradient id="chH" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="110" cy="150" r="108" fill="url(#chH)" class="pulse"/>' +
      '<path d="M110 0 V62" stroke="url(#chG)" stroke-width="2"/>';
    for (var y = 6; y < 60; y += 9) s += '<ellipse cx="110" cy="' + y + '" rx="2.6" ry="4" fill="none" stroke="url(#chG)" stroke-width="1.2"/>';
    s += '<path d="M98 62 Q110 52 122 62 L118 74 H102Z" fill="url(#chG)"/>';
    // arms on an ellipse: the back ones first, fainter
    function tier(cy, rx, ry, n, armTop, cls) {
      var out = '', pts = [];
      for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2 + .3; pts.push([110 + rx * Math.cos(a), cy + ry * Math.sin(a), Math.sin(a)]); }
      pts.sort(function (p, q) { return p[2] - q[2]; });
      pts.forEach(function (p, i) {
        var back = p[2] < 0, op = back ? .55 : 1;
        out += '<g opacity="' + op + '"><path d="M110 ' + armTop + ' C' + f(110 + (p[0] - 110) * .2) + ' ' + f(p[1] + 26) + ' ' + f(p[0]) + ' ' + f(p[1] + 20) + ' ' + f(p[0]) + ' ' + f(p[1]) + '" fill="none" stroke="url(#chG)" stroke-width="2.4"/>' +
          '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="7" ry="2.4" fill="url(#chG)"/><rect x="' + f(p[0] - 2.4) + '" y="' + f(p[1] - 14) + '" width="4.8" height="14" rx="1" fill="#fffaf0"/>' +
          '<path class="flicker" style="animation-delay:-' + f(i * .37) + 's" d="M' + f(p[0]) + ' ' + f(p[1] - 25) + ' C' + f(p[0] + 4) + ' ' + f(p[1] - 19) + ' ' + f(p[0] + 4) + ' ' + f(p[1] - 15) + ' ' + f(p[0]) + ' ' + f(p[1] - 13.5) + ' C' + f(p[0] - 4) + ' ' + f(p[1] - 15) + ' ' + f(p[0] - 4) + ' ' + f(p[1] - 19) + ' ' + f(p[0]) + ' ' + f(p[1] - 25) + 'Z" fill="url(#chF)"/>';
        for (var k = 0; k < 3; k++) out += '<path class="twinkle" style="animation-delay:-' + f((i + k) * .4) + 's" d="M' + f(p[0]) + ' ' + f(p[1] + 6 + k * 8) + ' l2.6 3.6 -2.6 3.6 -2.6 -3.6Z" fill="#fffdf2" opacity=".9"/>';
        out += '</g>';
      });
      return out;
    }
    s += tier(122, 80, 16, 8, 96, '') + '<path d="M104 74 Q96 100 104 128 Q110 140 116 128 Q124 100 116 74Z" fill="url(#chG)"/>' + tier(92, 46, 9, 6, 82, '');
    for (var i = 0; i < 9; i++) { var x = 60 + i * 12.5, len = 10 + Math.sin(i / 8 * Math.PI) * 26; s += '<path d="M' + x + ' 138 Q' + (x + 2) + ' ' + (138 + len / 2) + ' 110 ' + (150 + len / 3) + '" fill="none" stroke="#fff4d4" stroke-width=".8" stroke-dasharray="1.5 3" opacity=".8"/>'; }
    s += '<path d="M110 136 V170" stroke="url(#chG)" stroke-width="1.6"/><path d="M110 170 l5 8 -5 10 -5 -10Z" fill="#fffdf2" class="twinkle"/>';
    return s + '</svg>';
  }
  function candelabra(cls) {
    var s = '<svg class="layer ' + cls + '" viewBox="0 0 80 170" aria-hidden="true"><defs><radialGradient id="cbH" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>';
    [[16, 52], [40, 36], [64, 52]].forEach(function (c, i) {
      s += '<circle cx="' + c[0] + '" cy="' + (c[1] - 16) + '" r="16" fill="url(#cbH)" class="pulse" style="animation-delay:-' + i * .5 + 's"/>' +
        '<rect x="' + (c[0] - 3) + '" y="' + (c[1] - 14) + '" width="6" height="16" rx="1" fill="#fffaf0"/>' +
        '<path class="flicker" style="animation-delay:-' + i * .3 + 's" d="M' + c[0] + ' ' + (c[1] - 27) + ' C' + (c[0] + 4) + ' ' + (c[1] - 21) + ' ' + (c[0] + 4) + ' ' + (c[1] - 17) + ' ' + c[0] + ' ' + (c[1] - 15) + ' C' + (c[0] - 4) + ' ' + (c[1] - 17) + ' ' + (c[0] - 4) + ' ' + (c[1] - 21) + ' ' + c[0] + ' ' + (c[1] - 27) + 'Z" fill="url(#chF)"/>' +
        '<ellipse cx="' + c[0] + '" cy="' + (c[1] + 2) + '" rx="7" ry="2.2" fill="url(#chG)"/>';
    });
    s += '<path d="M16 54 Q16 78 40 80 Q64 78 64 54 M40 38 V150 M28 150 H52 L56 162 H24Z" fill="none" stroke="url(#chG)" stroke-width="3"/><circle cx="40" cy="96" r="5" fill="url(#chG)"/><circle cx="40" cy="122" r="4" fill="url(#chG)"/>';
    return s + '</svg>';
  }
  function valance() {
    var s = '<svg class="layer valance" viewBox="0 0 390 96" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<linearGradient id="vlR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e0a14"/><stop offset=".6" stop-color="#9c1626"/><stop offset="1" stop-color="#6e0c18"/></linearGradient></defs>' +
      '<rect width="390" height="30" fill="#5e0a14"/>';
    for (var i = 0; i < 5; i++) {
      var x = i * 78;
      s += '<path d="M' + x + ' 20 Q' + (x + 39) + ' 92 ' + (x + 78) + ' 20 V0 H' + x + 'Z" fill="url(#vlR)"/>' +
        '<path d="M' + x + ' 20 Q' + (x + 39) + ' 92 ' + (x + 78) + ' 20" fill="none" stroke="#d4a640" stroke-width="2.4"/>' +
        '<path d="M' + (x + 6) + ' 26 Q' + (x + 39) + ' 84 ' + (x + 72) + ' 26" fill="none" stroke="#d4a640" stroke-width="5" stroke-dasharray="1.2 2.6" opacity=".8"/>' +
        '<path d="M' + x + ' 18 V44 M' + (x - 4) + ' 44 Q' + x + ' 56 ' + (x + 4) + ' 44Z" stroke="#d4a640" stroke-width="2" fill="#d4a640"/>';
    }
    return s + '</svg>';
  }
  function stageFrame() {
    var d = 'M18 900 V230 C18 150 70 112 120 94 C150 84 172 62 180 34 C188 62 210 84 240 94 C290 112 342 150 342 230 V900';
    return '<svg class="layer stage-frame" viewBox="0 0 360 900" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#d4a640">' +
      '<path d="' + d + '" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
      '<path d="' + d.replace(/18 /g, '26 ').replace(/342/g, '334') + '" stroke-width="1" stroke-dasharray="2 4" vector-effect="non-scaling-stroke" opacity=".8"/></svg>';
  }
  // red rose garland across a section edge
  function garland(seed) {
    var R = rng(seed || 41), s = '<svg class="garland-band" viewBox="0 0 390 60" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<radialGradient id="grR' + seed + '" cx=".5" cy=".95" r="1.05"><stop offset="0" stop-color="#5a0812"/><stop offset=".55" stop-color="#a3182a"/><stop offset="1" stop-color="#e0606c"/></radialGradient>' +
      '<linearGradient id="grL' + seed + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fae6a"/><stop offset="1" stop-color="#3d6232"/></linearGradient></defs>';
    function petal(l, w) { return 'M0 0 C' + f(w) + ' ' + f(-l * .25) + ' ' + f(w * .95) + ' ' + f(-l * .85) + ' 0 ' + f(-l) + ' C' + f(-w * .95) + ' ' + f(-l * .85) + ' ' + f(-w) + ' ' + f(-l * .25) + ' 0 0Z'; }
    for (var x = 4; x < 390; x += 13 + R() * 10) {
      var y = 30 + Math.sin(x / 40) * 8 + (R() - .5) * 8;
      s += '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(R() * 360) + ')"><path d="M0 0 C6 -6 16 -6 22 0 C16 6 6 6 0 0Z" fill="url(#grL' + seed + ')"/></g>';
    }
    for (x = 8; x < 390; x += 22 + R() * 14) {
      var yy = 30 + Math.sin(x / 40) * 8 + (R() - .5) * 6, r = 8 + R() * 6, g = '<g transform="translate(' + f(x) + ' ' + f(yy) + ') rotate(' + f(R() * 360) + ')">';
      for (var i = 0; i < 6; i++) g += '<path d="' + petal(r, r * .78) + '" transform="rotate(' + i * 60 + ')" fill="url(#grR' + seed + ')"/>';
      for (i = 0; i < 4; i++) g += '<path d="' + petal(r * .5, r * .45) + '" transform="rotate(' + (i * 90 + 20) + ')" fill="url(#grR' + seed + ')"/>';
      s += g + '<circle r="' + f(r * .18) + '" fill="#4a0610"/></g>';
      if (R() < .5) s += '<circle cx="' + f(x + 11) + '" cy="' + f(yy - 9) + '" r="2" fill="#f2d18a"/>';
    }
    return s + '</svg>';
  }

  /* ---------------- drawings for the Walima garden ---------------- */
  function fountain() {
    var s = '<svg class="layer fountain" viewBox="0 0 260 230" aria-hidden="true"><defs>' +
      '<linearGradient id="ftS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e4d8cc"/></linearGradient>' +
      '<linearGradient id="ftW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f6fb"/><stop offset="1" stop-color="#a9d4e4"/></linearGradient></defs>' +
      // lower basin
      '<ellipse cx="130" cy="196" rx="124" ry="24" fill="#d8ccc0"/><path d="M6 192 V206 Q130 236 254 206 V192" fill="url(#ftS)"/>' +
      '<ellipse cx="130" cy="192" rx="122" ry="22" fill="url(#ftS)"/><ellipse cx="130" cy="193" rx="112" ry="17" fill="url(#ftW)"/>';
    for (var i = 0; i < 3; i++) s += '<ellipse class="ripple" style="animation-delay:-' + i * 1.1 + 's" cx="130" cy="194" rx="30" ry="6" fill="none" stroke="#fff" stroke-width="1.2"/>';
    // pedestal and upper bowl
    s += '<path d="M118 192 Q114 160 122 128 H138 Q146 160 142 192Z" fill="url(#ftS)"/><path d="M118 186 H142" stroke="#d8ccc0"/>' +
      '<ellipse cx="130" cy="126" rx="56" ry="11" fill="#d8ccc0"/><path d="M74 122 Q80 140 130 142 Q180 140 186 122" fill="url(#ftS)"/>' +
      '<ellipse cx="130" cy="121" rx="55" ry="9" fill="url(#ftS)"/><ellipse cx="130" cy="122" rx="48" ry="6.5" fill="url(#ftW)"/>' +
      '<path d="M124 121 Q122 96 128 80 H132 Q138 96 136 121Z" fill="url(#ftS)"/><ellipse cx="130" cy="78" rx="12" ry="3.4" fill="url(#ftS)"/>' +
      '<path d="M130 76 Q126 66 130 58 Q134 66 130 76Z" fill="url(#ftS)"/>';
    // water: the jet, and streams falling from the bowl
    var jets = ['M130 58 Q130 26 130 18', 'M130 22 Q112 26 104 60 Q100 84 98 118', 'M130 22 Q148 26 156 60 Q160 84 162 118',
      'M78 124 Q66 150 60 190', 'M182 124 Q194 150 200 190', 'M100 128 Q92 160 90 192', 'M160 128 Q168 160 170 192'];
    jets.forEach(function (d, k) { s += '<path class="flow" style="animation-delay:-' + f(k * .23) + 's" d="' + d + '" fill="none" stroke="#e9f7fc" stroke-width="' + (k ? 2.2 : 3) + '" stroke-linecap="round" stroke-dasharray="6 9" opacity=".9"/>'; });
    for (i = 0; i < 10; i++) { var x = 70 + i * 13; s += '<circle class="twinkle" style="animation-delay:-' + f(i * .3) + 's" cx="' + x + '" cy="' + (186 + (i % 3) * 4) + '" r="1.4" fill="#fff"/>'; }
    return s + '</svg>';
  }
  function cypress(cls, h) {
    return '<svg class="layer ' + cls + '" viewBox="0 0 40 ' + h + '" aria-hidden="true"><path d="M20 0 C34 ' + h * .3 + ' 36 ' + h * .75 + ' 28 ' + (h - 8) + ' H12 C4 ' + h * .75 + ' 6 ' + h * .3 + ' 20 0Z" fill="#5f7d52"/>' +
      '<path d="M20 4 C30 ' + h * .32 + ' 31 ' + h * .7 + ' 25 ' + (h - 10) + '" fill="none" stroke="#86a274" stroke-width="2" opacity=".6"/><rect x="17" y="' + (h - 10) + '" width="6" height="10" fill="#7a6248"/></svg>';
  }
  function butterflySVG(id, c1, c2) {
    return '<svg class="layer bfly" id="' + id + '" viewBox="0 0 60 50" aria-hidden="true" style="opacity:0"><defs><radialGradient id="' + id + 'g" cx=".3" cy=".4" r=".8"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></radialGradient></defs>' +
      '<g class="wing-l"><path d="M30 25 C18 2 2 4 4 18 C6 28 18 28 30 25Z M30 26 C20 32 10 44 18 46 C24 48 28 36 30 26Z" fill="url(#' + id + 'g)" stroke="#8a4a5c" stroke-width=".7"/></g>' +
      '<g class="wing-r"><path d="M30 25 C42 2 58 4 56 18 C54 28 42 28 30 25Z M30 26 C40 32 50 44 42 46 C36 48 32 36 30 26Z" fill="url(#' + id + 'g)" stroke="#8a4a5c" stroke-width=".7"/></g>' +
      '<ellipse cx="30" cy="27" rx="1.6" ry="9" fill="#5e3440"/><path d="M30 18 Q27 10 24 8 M30 18 Q33 10 36 8" fill="none" stroke="#5e3440" stroke-width=".7"/></svg>';
  }
  function birds() {
    var s = '';
    [[0, 0, 1], [26, 10, .8], [12, -14, .7]].forEach(function (b, i) {
      s += '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ')"><path class="wingbeat" style="animation-delay:-' + i * .2 + 's" d="M0 0 Q8 -8 16 0 Q24 -8 32 0" fill="none" stroke="#8a5a66" stroke-width="2" stroke-linecap="round"/></g>';
    });
    return '<svg class="layer birds" viewBox="-4 -24 70 40" aria-hidden="true">' + s + '</svg>';
  }
  // glowing gold lace on the Walima envelope
  function filigree(x, y, rot, scale) {
    var leaves = '';
    for (var i = 0; i < 7; i++) {
      var t = i / 7, px = 0, py = -t * 110;
      leaves += '<path d="M' + px + ' ' + py + ' C' + (14 - t * 6) + ' ' + (py - 6) + ' ' + (20 - t * 8) + ' ' + (py - 18) + ' ' + (10 - t * 4) + ' ' + (py - 22) + '"/>' +
        '<path d="M' + px + ' ' + py + ' C' + (-14 + t * 6) + ' ' + (py - 6) + ' ' + (-20 + t * 8) + ' ' + (py - 18) + ' ' + (-10 + t * 4) + ' ' + (py - 22) + '"/>' +
        '<circle cx="' + (12 - t * 5) + '" cy="' + (py - 12) + '" r="1.6"/><circle cx="' + (-12 + t * 5) + '" cy="' + (py - 12) + '" r="1.6"/>';
    }
    var g = '<path d="M0 0 C-4 -40 4 -80 0 -118"/>' + leaves + '<path d="M0 -118 C10 -128 6 -140 -2 -138 C-8 -136 -6 -128 0 -126"/>' +
      '<path d="M0 0 C20 6 34 0 40 -10 M0 0 C-20 6 -34 0 -40 -10"/>';
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + scale + ')">' + g + '</g>';
  }
  function envelopeLace() {
    var parts = filigree(195, 210, 180, .9) + filigree(195, 640, 0, 1) + filigree(70, 420, 90, .8) + filigree(320, 420, -90, .8) +
      filigree(70, 760, 20, .55) + filigree(320, 760, -20, .55) + filigree(60, 90, 160, .5) + filigree(330, 90, -160, .5);
    return '<svg class="lace" viewBox="0 0 390 844" preserveAspectRatio="none" aria-hidden="true">' +
      '<g class="lace-emboss" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.4">' + parts + '</g>' +
      '<g class="lace-emboss" fill="none" stroke="rgba(150,110,90,.16)" stroke-width="1.4" transform="translate(1 1)">' + parts + '</g>' +
      '<g class="lace-lit" fill="none" stroke="#ffd86b" stroke-width="1.8">' + parts + '</g>' +
      '<path class="seam-lit" d="M0 0 L195 470 L390 0 M0 844 L195 380 L390 844" fill="none" stroke="#ffe08a" stroke-width="2.5"/></svg>';
  }

  /* ---------------- openings ---------------- */
  function opening() {
    var E = C.event;
    if (C.theme === 'mehndi') {
      var tag = '<svg viewBox="0 0 200 236" aria-hidden="true"><path d="M100 4 C112 4 116 14 126 16 C140 18 150 10 160 18 C170 26 164 38 172 48 C182 60 196 62 196 80 V196 C196 214 182 216 172 226 C164 232 150 228 140 232 C126 236 112 232 100 232 C88 232 74 236 60 232 C50 228 36 232 28 226 C18 216 4 214 4 196 V80 C4 62 18 60 28 48 C36 38 30 26 40 18 C50 10 60 18 74 16 C84 14 88 4 100 4Z" fill="#f7ecd2" stroke="#c9a454" stroke-width="2"/>' +
        '<path d="M100 14 C110 14 114 22 124 24 C136 26 146 19 154 26 C162 33 157 43 164 52 C173 62 186 65 186 82 V194 C186 208 174 210 166 218 C158 224 146 220 138 224 C126 227 112 224 100 224 C88 224 74 227 62 224 C54 220 42 224 34 218 C26 210 14 208 14 194 V82 C14 65 27 62 36 52 C43 43 38 33 46 26 C54 19 64 26 76 24 C86 22 90 14 100 14Z" fill="none" stroke="#c9a454" stroke-width=".8" stroke-dasharray="2 3"/>' +
        '<circle cx="100" cy="4" r="6" fill="#c9a454"/><circle cx="100" cy="4" r="2.6" fill="#f7ecd2"/></svg>';
      return '<div class="op op-doors" id="op"><div class="op-box">' +
        '<div class="curtain l"></div><div class="curtain r"></div>' +
        '<div class="door l"><i></i><span class="knob"></span></div><div class="door r"><i></i><span class="knob"></span></div>' +
        toran(390, 90, 5).replace('class="layer toran"', 'class="garland"') +
        '<button class="tag" id="opener" type="button" aria-label="' + esc(T.tap) + '"><div class="tag-swing" style="position:absolute;inset:0">' + tag +
          '<div class="tag-text"><span class="t1">' + esc(L(E)) + '</span><span class="t2">' + esc(T.couple) + '</span><span class="t3">' + esc(T.tap) + '</span></div></div></button>' +
      '</div></div>';
    }
    if (C.theme === 'barat') {
      return '<div class="op op-stage" id="op"><div class="op-box"><div class="slit"></div>' +
        '<button class="stage-tap" id="opener" type="button" aria-label="' + esc(T.tap) + '">' +
          '<span class="st0 caps">' + esc(L(E)) + '</span><span class="st1">' + esc(T.couple) + '</span>' + ornament() + '<span class="st2">' + esc(T.tap) + '</span></button>' +
      '</div></div>';
    }
    return '<div class="op op-env op-glow" id="op"><div class="op-box">' +
      '<div class="env-in"></div>' +
      '<div class="flap l"><i></i></div><div class="flap r"><i></i></div><div class="flap b"><i></i></div><div class="flap t"><i></i></div>' +
      envelopeLace() +
      '<p class="env-word" style="top:73%;color:var(--ink)"><span class="big">' + esc(T.invited) + '</span><span class="names">' + esc(T.couple) + '</span></p>' +
      '<button class="wax" id="opener" type="button" aria-label="' + esc(T.tap) + '">' + sealSVG() + '</button>' +
      '<p class="tap-hint" style="top:calc(56% + 72px);color:var(--ink)">' + esc(T.tap) + '</p>' +
      '<div class="flash"></div>' +
    '</div></div>';
  }

  /* ---------------- cover ---------------- */
  function cover() {
    var E = C.event, t = C.theme;
    var dateLine = UR ? C.dayUr + '، ' + C.dateUr : C.dayEn + ' · ' + C.dateEn;
    var text = '<div class="cover-text">' +
      '<p class="c-bism ar" lang="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>' +
      '<p class="c-kicker">' + esc(UR ? E.kickerUr : E.kicker) + '</p>' +
      '<h1 class="c-title">' + esc(L(E)) + '</h1>' +
      (IS_MEHNDI
        ? '<p class="c-names three"><span class="n">' + esc(UR ? MEHNDI[0].urFirst : MEHNDI[0].en) + '</span><span class="n">' + esc(UR ? MEHNDI[1].urFirst : MEHNDI[1].en) + '</span><span class="amp">' + esc(T.and) + '</span><span class="n">' + esc(UR ? MEHNDI[2].urFirst : MEHNDI[2].en) + '</span></p>'
        : '<p class="c-names"><span class="n">' + esc(UR ? P.groom.urFirst : P.groom.en) + '</span><span class="amp">' + esc(T.and) + '</span><span class="n">' + esc(UR ? P.bride.urFirst : P.bride.en) + '</span></p>') +
      (t === 'walima' ? '<p class="c-also">' + esc(UR ? 'ہمراہ ارم اور عائشہ کی شادی' : 'with the weddings of Iram & Ayesha') + '</p>' : '') +
      '<p class="c-date caps">' + esc(dateLine) + '</p>' +
      '<p class="c-time">' + esc(L(C.coverTime)) + '</p>' +
    '</div><p class="c-scroll">' + esc(T.scroll) + '<i></i></p>';
    if (t === 'mehndi') {
      return '<section class="cover mehndi" id="cover"><div class="layer glow"></div>' + mandalaSVG() + toran(390, 110, 9) +
        img('mehndi-marigold', 'layer marigold bloom d2') + img('mehndi-carnation', 'layer carnation bloom d1 breeze') + img('mehndi-geranium', 'layer geranium bloom d3 breeze2') +
        diyasSVG() + text + '</section>';
    }
    if (t === 'barat') {
      return '<section class="cover barat closed" id="cover"><div class="layer stage-bg"></div>' + stageFrame() +
        '<div class="layer chand-wrap"><div class="chand-swing">' + chandelier() + '</div></div>' + candelabra('cand l') + candelabra('cand r') +
        img('barat-rose-red', 'layer rosebed c bloom d3') + img('barat-rose-red', 'layer rosebed l bloom d1') + img('barat-rose-red', 'layer rosebed r bloom d2') +
        text +
        '<div class="drape l"><i></i><span class="tie"></span></div><div class="drape r"><i></i><span class="tie"></span></div>' + valance() + '</section>';
    }
    return '<section class="cover walima" id="cover"><div class="layer sky"></div><div class="layer sun"></div>' +
      '<svg class="layer hedge" viewBox="0 0 390 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 Q20 8 40 26 Q60 6 82 24 Q104 4 128 22 Q150 6 172 24 Q196 2 220 22 Q244 6 266 24 Q290 4 312 22 Q336 6 358 24 Q376 10 390 26 V80 H0Z" fill="#a7bb93"/><path d="M0 44 Q24 26 48 42 Q74 24 100 40 Q126 24 152 40 Q178 22 204 40 Q230 24 256 40 Q282 22 308 40 Q334 24 360 40 Q378 30 390 40 V80 H0Z" fill="#8aa47a"/></svg>' +
      cypress('cyp l1', 200) + cypress('cyp l2', 150) + cypress('cyp r1', 200) + cypress('cyp r2', 150) +
      birds().replace('class="layer birds"', 'class="layer birds b1"') + birds().replace('class="layer birds"', 'class="layer birds b2"') +
      fountain() +
      img('barat-lemoyne', 'layer wtop l bloom d3') + img('barat-erica', 'layer wtop r bloom d3') +
      img('barat-tulips-l', 'layer wrose r bloom d2 breeze2') + img('barat-rose', 'layer wrose l bloom d1 breeze') +
      butterflySVG('bf1', '#e99aab', '#fde4ea') + butterflySVG('bf2', '#d9a35c', '#fff1cf') +
      text + '</section>';
  }

  /* ---------------- sections ---------------- */
  function corner(name, style) { return img(name, 'corner-art', ' style="' + style + '"'); }
  var CORNERS = {
    mehndi: [corner('mehndi-geranium', 'width:120px;right:-34px;top:-20px;transform:rotate(-12deg)'), corner('mehndi-carnation', 'width:96px;left:-52px;bottom:-60px'), corner('mehndi-marigold', 'width:180px;right:-50px;bottom:-40px;opacity:.75')],
    barat: [corner('barat-rose-red', 'width:120px;right:-40px;top:30px;transform:rotate(-20deg)'), '', corner('barat-rose-red', 'width:120px;right:-34px;bottom:-30px;transform:scaleX(-1)')],
    walima: [corner('barat-tulips-l', 'width:130px;right:-40px;top:-20px;transform:rotate(-10deg)'), corner('barat-erica', 'width:76px;left:-40px;bottom:-56px'), corner('barat-lemoyne', 'width:120px;right:-36px;bottom:-30px;transform:scaleX(-1)')]
  }[C.theme];

  function sections() {
    var E = C.event, dateLine = UR ? C.dayUr + '، ' + C.dateUr : C.dayEn + ', ' + C.dateEn;
    var person = function (p) {
      return '<p class="person rv"><span class="n">' + esc(UR ? p.ur : p.en) + '</span>' + (UR ? '' : '<span class="full caps">' + esc(p.full) + '</span>') +
        '<span class="parent">' + esc(UR ? p.urParent : p.parent) + '</span></p>';
    };
    var GL = C.theme === 'barat' ? garland : function () { return ''; };
    var welcome = '<section class="s s-welcome">' + GL(41) + CORNERS[0] +
      '<h2 class="s-title write rv">' + esc(T.welcome) + '</h2>' + ornament() +
      '<p class="p rv">' + words(L(C.welcome)) + '</p>' +
      (IS_MEHNDI ? MEHNDI.map(person).join(ornament())
        : person(P.groom) + '<p class="with rv">' + esc(T.with) + '</p>' + person(P.bride)) +
      (C.theme === 'walima' ? '<h3 class="s-title write rv" style="font-size:' + (UR ? '22px' : '34px') + ';margin-top:36px">' + esc(T.alsoTitle) + '</h3>' +
        DAUGHTERS.map(function (d) {
          return '<div class="couple-sm rv"><span class="n">' + esc(L(d.bride)) + '</span><span class="parent">' + esc(L(d.bp)) + '</span>' +
            '<p class="with">' + esc(T.with) + '</p><span class="n">' + esc(L(d.groom)) + '</span><span class="parent">' + esc(L(d.gp)) + '</span></div>';
        }).join('') : '') +
    '</section>';

    var under = '<div class="under"><span class="a">' + esc(T.youre) + '</span><span class="b">' + esc(UR ? C.dayUr : C.dayEn) + '</span>' +
      '<span class="c">' + esc(UR ? C.dateUr : C.dateEn) + '</span><span class="d">' + esc(L(C.coverTime)) + '</span></div>';
    var scratch = '<section class="s s-scratch">' +
      '<h2 class="s-title write rv">' + esc(T.scratch) + '</h2>' + ornament() +
      '<p class="forever" id="forever">' + esc(T.forever) + '</p>' +
      '<div class="heart-wrap rv" id="heart">' + under + '<canvas></canvas><svg class="outline" viewBox="-7 -7 114 106" aria-hidden="true"><path d="' + HEART_D + '" fill="none" style="stroke:var(--gold)" stroke-width="1.4"/></svg></div>' +
      '<p class="hint" id="hint">' + esc(T.scratchHint) + '</p>' +
      '<button class="save" id="save" type="button">' + ICON.cal + '<span>' + esc(T.save) + '</span></button>' +
      '<div class="cal" id="cal"><a id="gcal" target="_blank" rel="noopener">' + esc(T.google) + '</a><a id="ics" download="ahmad-bushra-' + C.theme + '.ics">' + esc(T.ics) + '</a></div>' +
    '</section>';

    var unit = function (k, l) { return '<div class="u"><span class="num" data-k="' + k + '">--</span><span class="lbl">' + esc(l) + '</span></div>'; };
    var countdown = '<section class="s s-cd">' + GL(52) + CORNERS[1] +
      '<h2 class="s-title write rv">' + esc(T.cd) + '</h2>' + ornament() +
      '<div class="cd rv" id="cd">' + unit('d', T.units[0]) + unit('h', T.units[1]) + unit('m', T.units[2]) + unit('s', T.units[3]) + '</div>' +
      '<p class="cd-done" id="cdDone" hidden></p></section>';

    var prog = '<section class="s s-prog">' + GL(63) + ICON.clock +
      '<h2 class="s-title write rv">' + esc(T.prog) + '</h2>' + ornament() +
      '<p class="p soft rv">' + esc(dateLine) + '</p>' +
      '<ul class="prog">' + C.program.map(function (it) {
        return '<li class="rv"><span class="t">' + esc(L(it.t)) + '</span><span class="e">' + esc(L(it.e)) + '</span>' + (it.note ? '<span class="note">' + esc(L(it.note)) + '</span>' : '') + '</li>';
      }).join('') + '</ul></section>';

    var V = C.venue, venue = '';
    if (V) {
      venue = '<section class="s s-venue">' + ICON.pin +
        '<h2 class="s-title write rv">' + esc(T.venue) + '</h2>' + ornament() +
        '<p class="venue-name rv">' + esc(V.name ? L({ en: V.name, ur: V.nameUr || V.name }) : L(V)) + '</p>' +
        (V.name ? '<p class="p soft rv">' + esc(L(V)) + '</p>' : '') +
        '<div class="map rv"><iframe title="' + esc(T.venue) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(V.query) + '&z=12&output=embed"></iframe></div>' +
        '<a class="save on rv" href="' + esc(V.map) + '" target="_blank" rel="noopener">' + ICON.go + '<span>' + esc(T.maps) + '</span></a></section>';
    }

    var who = C.theme === 'mehndi'
      ? '<h2 class="s-title write rv">' + esc(T.sisters) + '</h2>' + ornament() + SISTERS.map(function (s) { return '<p class="host sm rv">' + esc(L(s)) + '</p>'; }).join('')
      : '<h2 class="s-title write rv">' + esc(T.hosts) + '</h2>' + ornament() + HOSTS.map(function (h) { return '<p class="host rv">' + esc(L(h)) + '</p>'; }).join('');
    var closing = '<section class="s s-close" style="padding-bottom:110px">' + GL(74) + CORNERS[2] + ICON.heart + who +
      '<p class="big-script rv">' + esc(T.end) + '</p>' +
      (IS_MEHNDI ? '' : '<span class="end-seal rv">' + sealSVG() + '</span>') + '<p class="signoff rv">' + esc(T.couple) + '</p></section>';
    return welcome + scratch + countdown + prog + venue + closing;
  }

  function build() {
    var other = C.other ? '<a class="lang" id="lang" href="../' + C.other + '/" hidden><span class="' + (UR ? 'en' : 'ur') + '">' + esc(T.lang) + '</span></a>' : '';
    var music = C.music ? '<audio id="music" src="../assets/music/' + C.music + '" loop preload="auto"></audio>' +
      '<button class="lang" id="mute" type="button" aria-label="' + esc(T.music) + '" style="left:auto;right:max(14px,calc(50% - 226px));bottom:auto;top:14px;padding:9px;width:40px;height:40px;border:0;display:none">' + ICON.sound + '</button>' : '';
    document.getElementById('app').innerHTML = opening() +
      '<main class="stage" id="stage"><div class="sides"></div>' + cover() + sections() + '</main>' + other + music +
      '<canvas id="fx" aria-hidden="true"></canvas>';
  }

  /* ---------------- effects: petals, sparkles, ink dots ---------------- */
  var FX = (function () {
    var cv, ctx, w, h, parts = [], last = 0, running = false, ambientOn = false, timers = {}, R = Math.random, cols = [];
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var GOLD = ['#f1d58c', '#e2c06a', '#fff1c8', '#c9a050'];
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function resize() { var d = Math.min(window.devicePixelRatio || 1, 2); w = cv.clientWidth || window.innerWidth; h = window.innerHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    function petal(x, y, vx, vy) { parts.push({ k: 'p', x: x, y: y, vx: vx, vy: vy, r: 5 + R() * 5, rot: R() * 6.3, vr: (R() - .5) * 2.5, sw: R() * 6.3, c: pick(cols), life: 0, max: 30 }); }
    function sparkle(x, y, max) { parts.push({ k: 's', x: x, y: y, life: 0, max: max || .8 + R() * 1.4, r: 1.6 + R() * 2.6, c: pick(GOLD) }); }
    function dot(x, y, vx, vy, c, r) { parts.push({ k: 'd', x: x, y: y, vx: vx, vy: vy, r: r || 1.5 + R() * 3, c: c, life: 0, max: 3 + R() * 2 }); }
    function firefly() { parts.push({ k: 'f', x: R() * w, y: h * (.2 + R() * .7), vx: (R() - .5) * 14, vy: (R() - .5) * 10, r: 1.4 + R() * 1.6, ph: R() * 6.3, life: 0, max: 9 + R() * 6 }); }
    function bokeh() { parts.push({ k: 'b', x: R() * w, y: h + 20, vy: -(10 + R() * 16), vx: (R() - .5) * 6, r: 8 + R() * 18, a: .14 + R() * .2, c: R() < .5 ? '255,214,222' : '255,236,200', life: 0, max: 60 }); }
    function mote() { parts.push({ k: 'm', x: R() * w, y: h + 10, vy: -(8 + R() * 14), vx: (R() - .5) * 6, r: 1 + R() * 2.2, life: 0, max: 50 }); }
    function count(k) { var n = 0; for (var i = 0; i < parts.length; i++) if (parts[i].k === k) n++; return n; }
    function ambient(dt) {
      function every(name, ms, fn) { timers[name] = (timers[name] || 0) + dt * 1000; if (timers[name] > ms) { timers[name] = 0; fn(); } }
      if (C.theme === 'mehndi') {
        every('p', 520, function () { if (count('p') < 26) petal(R() * w, -20, (R() - .5) * 16, 26 + R() * 24); });
        every('f', 300, function () { if (count('f') < 22) firefly(); });
      }
      if (C.theme === 'barat') {
        every('p', 820, function () { if (count('p') < 18) petal(R() * w, -20, (R() - .5) * 16, 24 + R() * 22); });
        every('s', 260, function () { if (count('s') < 26) sparkle(R() * w, R() * h); });
      }
      if (C.theme === 'walima') {
        every('b', 520, function () { if (count('b') < 20) bokeh(); });
        every('p', 900, function () { if (count('p') < 16) petal(R() * w, -20, (R() - .5) * 14, 22 + R() * 20); });
      }
    }
    function step(now) {
      if (!running) return;
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (document.hidden) { requestAnimationFrame(step); return; }
      if (ambientOn) ambient(dt);
      ctx.clearRect(0, 0, w, h);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.life += dt;
        if (p.k === 'p') {
          p.sw += dt * 2; p.x += (p.vx + Math.sin(p.sw) * 16) * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.vx *= .99; if (p.vy < 34) p.vy += 30 * dt;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .55 + .45 * Math.abs(Math.sin(p.sw)));
          ctx.globalAlpha = .82; ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .62, 0, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = .3; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-p.r * .25, -p.r * .15, p.r * .45, p.r * .22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          if (p.y > h + 30 || p.life > p.max) parts.splice(i, 1);
        } else if (p.k === 's') {
          var q = p.life / p.max, a = Math.sin(q * Math.PI), r = p.r * (.6 + a * .6);
          ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha = a; ctx.fillStyle = p.c; ctx.beginPath();
          ctx.moveTo(0, -r * 2); ctx.lineTo(r * .35, -r * .35); ctx.lineTo(r * 2, 0); ctx.lineTo(r * .35, r * .35); ctx.lineTo(0, r * 2); ctx.lineTo(-r * .35, r * .35); ctx.lineTo(-r * 2, 0); ctx.lineTo(-r * .35, -r * .35); ctx.closePath(); ctx.fill(); ctx.restore();
          if (q >= 1) parts.splice(i, 1);
        } else if (p.k === 'd') {
          p.vy += 240 * dt; p.vx *= .98; p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.globalAlpha = Math.max(0, 1 - p.life / p.max); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          if (p.life > p.max || p.y > h + 20) parts.splice(i, 1);
        } else if (p.k === 'f') {
          p.ph += dt * 3; p.vx += (R() - .5) * 20 * dt; p.vy += (R() - .5) * 20 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          var fa = Math.max(0, Math.sin(p.ph)) * Math.min(1, p.life, p.max - p.life);
          var fg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          fg.addColorStop(0, 'rgba(255,240,170,' + fa + ')'); fg.addColorStop(.3, 'rgba(255,214,110,' + fa * .5 + ')'); fg.addColorStop(1, 'rgba(255,200,90,0)');
          ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2); ctx.fill();
          if (p.life > p.max) parts.splice(i, 1);
        } else if (p.k === 'b') {
          p.y += p.vy * dt; p.x += p.vx * dt;
          var bg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r), ba = p.a * Math.min(1, p.life / 2);
          bg.addColorStop(0, 'rgba(' + p.c + ',' + ba + ')'); bg.addColorStop(1, 'rgba(' + p.c + ',0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          if (p.y < -40 || p.life > p.max) parts.splice(i, 1);
        } else if (p.k === 'm') {
          p.y += p.vy * dt; p.x += p.vx * dt;
          ctx.globalAlpha = Math.min(.5, p.life / 3) * (1 - p.life / p.max); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          if (p.y < -10 || p.life > p.max) parts.splice(i, 1);
        }
      }
      requestAnimationFrame(step);
    }
    return {
      init: function () {
        cv = document.getElementById('fx'); ctx = cv.getContext('2d'); resize(); window.addEventListener('resize', resize);
        var cs = getComputedStyle(document.documentElement);
        cols = ['--petal1', '--petal2', '--petal3'].map(function (v) { return cs.getPropertyValue(v).trim() || '#f0b'; });
        if (reduced) return; running = true; requestAnimationFrame(step);
      },
      ambient: function () { ambientOn = !reduced; },
      burst: function (x, y, big) {
        if (reduced) return;
        x -= cv.getBoundingClientRect().left;
        var n = big ? 60 : 24, i, a, sp;
        for (i = 0; i < n; i++) {
          a = -Math.PI / 2 + (R() - .5) * Math.PI * 1.5; sp = (big ? 200 : 130) + R() * (big ? 220 : 110);
          petal(x, y, Math.cos(a) * sp * .75, Math.sin(a) * sp * .75);
        }
        for (i = 0; i < (big ? 26 : 8); i++) sparkle(x + (R() - .5) * 160, y + (R() - .5) * 140, .6 + R() * .8);
      },
      rain: function (x0, x1, y) {  // dots falling over the heart ("our forever begins")
        if (reduced) return;
        var off = cv.getBoundingClientRect().left, c = C.theme === 'walima' ? '#c97a8c' : '#c9a050';
        for (var i = 0; i < 46; i++) (function (k) { setTimeout(function () { dot(x0 - off + R() * (x1 - x0), y - 30 + R() * 30, (R() - .5) * 20, 20 + R() * 40, k % 3 ? c : (C.theme === 'barat' ? '#b81f38' : '#e8a8b2'), 1.2 + R() * 2.6); }, k * 45); })(i);
      }
    };
  })();

  /* ---------------- behaviour ---------------- */
  var opened = false;
  function startMusic() {
    var a = document.getElementById('music'), b = document.getElementById('mute');
    if (!a) return;
    a.volume = .75;
    var p = a.play(); if (p && p.catch) p.catch(function () {});
    b.style.display = 'grid'; b.style.placeItems = 'center';
    b.addEventListener('click', function () { if (a.paused) { a.play(); b.style.opacity = .92; } else { a.pause(); b.style.opacity = .5; } });
  }
  function revealPage() {
    document.getElementById('cover').classList.add('show');
    FX.ambient();
    var lang = document.getElementById('lang'); if (lang) lang.hidden = false;
    if (C.theme === 'walima') flyButterflies();
  }
  function openCard() {
    if (opened) return; opened = true;
    startMusic();
    var op = document.getElementById('op'), r = document.getElementById('opener').getBoundingClientRect();
    FX.burst(r.left + r.width / 2, r.top + r.height / 2, true);
    if (C.theme === 'mehndi') {
      op.classList.add('open');
      setTimeout(revealPage, 900);
      setTimeout(function () { op.classList.add('gone'); document.body.classList.remove('locked'); }, 3000);
      setTimeout(function () { op.remove(); }, 3900);
      return;
    }
    if (C.theme === 'barat') {
      op.classList.add('opening');
      setTimeout(function () { document.getElementById('cover').classList.remove('closed'); op.classList.add('part'); }, 700);
      setTimeout(revealPage, 1300);
      setTimeout(function () { op.remove(); document.body.classList.remove('locked'); }, 2600);
      return;
    }
    op.classList.add('opening', 'lit');
    setTimeout(function () { op.classList.add('flap-open'); }, 1100);
    setTimeout(function () { op.classList.add('part'); revealPage(); }, 2000);
    setTimeout(function () { op.classList.add('gone'); document.body.classList.remove('locked'); }, 2700);
    setTimeout(function () { op.remove(); }, 3700);
  }
  // butterflies fly in and settle by the title (Walima)
  function flyButterflies() {
    var cover = document.getElementById('cover'), W = cover.clientWidth, H = cover.clientHeight;
    [['bf1', [[-80, H * .62], [W * .3, H * .45], [W * .1, H * .3], [W * .16, H * .2]], 0],
     ['bf2', [[W + 80, H * .7], [W * .72, H * .5], [W * .9, H * .34], [W * .82, H * .24]], 600]].forEach(function (b) {
      var el = document.getElementById(b[0]); if (!el || !el.animate) return;
      var kf = b[1].map(function (p, i) { return { transform: 'translate(' + f(p[0] - 30) + 'px,' + f(p[1] - 30) + 'px) rotate(' + (i % 2 ? -12 : 10) + 'deg)', opacity: i === 0 ? 0 : 1 }; });
      setTimeout(function () {
        el.style.opacity = 1; el.style.left = 0; el.style.top = 0;
        el.animate(kf, { duration: 4200, easing: 'ease-in-out', fill: 'forwards' });
        el.classList.add('flying');
      }, 300 + b[2]);
    });
  }

  function startScratch() {
    var el = document.getElementById('heart'), cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
    var d = Math.min(window.devicePixelRatio || 1, 2), w = el.clientWidth, h = el.clientHeight, finished = false, moves = 0, drawing = false, lx = 0, ly = 0;
    cv.width = w * d; cv.height = h * d; ctx.scale(d, d);
    var cs = getComputedStyle(document.documentElement), f1 = cs.getPropertyValue('--foil1').trim(), f2 = cs.getPropertyValue('--foil2').trim(), f3 = cs.getPropertyValue('--foil3').trim();
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, f1); g.addColorStop(.3, f2); g.addColorStop(.55, f3); g.addColorStop(.8, f2); g.addColorStop(1, f1);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 420; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * .7) + ')'; var s = Math.random() < .08 ? 2.2 : 1.1; ctx.fillRect(Math.random() * w, Math.random() * h, s, s); }
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = (UR ? '15px "Noto Nastaliq Urdu"' : 'italic 17px "Cormorant Garamond"'); ctx.textAlign = 'center';
    ctx.fillText(UR ? 'یہاں کھرچیں' : 'scratch here', w / 2, h * .42);
    function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function scratchTo(x, y) {
      ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 34; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill();
      lx = x; ly = y; if (++moves % 6 === 0) check();
    }
    function check() {
      if (finished) return;
      var data = ctx.getImageData(0, 0, cv.width, cv.height).data, clear = 0, total = 0;
      for (var i = 3; i < data.length; i += 4 * 16) { total++; if (data[i] < 40) clear++; }
      if (clear / total > .45) done();
    }
    function done() {
      finished = true; cv.classList.add('done');
      var r = el.getBoundingClientRect();
      FX.burst(r.left + r.width / 2, r.top + r.height / 2, true);
      document.getElementById('hint').style.visibility = 'hidden';
      setTimeout(function () {
        document.getElementById('forever').classList.add('on');
        var f = document.getElementById('forever').getBoundingClientRect();
        FX.rain(f.left, f.right, f.top);
        document.getElementById('save').classList.add('on');
      }, 500);
    }
    cv.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); lx = p[0]; ly = p[1]; scratchTo(p[0] + .1, p[1]); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) { if (drawing) { var p = pos(e); scratchTo(p[0], p[1]); } });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drawing = false; check(); }); });
    window.__revealHeart = done;  // used only for test pictures
  }

  function startCalendar() {
    var start = new Date(C.time.iso), end = new Date(start.getTime() + (C.hours || 3) * 3600000);
    function z(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
    var title = (UR ? C.event.ur : C.event.en) + ' · ' + T.couple;
    var where = C.venue ? C.venue.query : '';
    var page = location.href.split('?')[0];
    document.getElementById('gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
      '&dates=' + z(start) + '/' + z(end) + '&details=' + encodeURIComponent(page) + (where ? '&location=' + encodeURIComponent(where) : '');
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ahmad and Bushra//Invitation//EN', 'BEGIN:VEVENT', 'UID:' + C.theme + '-ahmad-bushra-2027@invitation',
      'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(start), 'DTEND:' + z(end), 'SUMMARY:' + title, where ? 'LOCATION:' + where : '', 'DESCRIPTION:' + page, 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
    document.getElementById('ics').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
    document.getElementById('save').addEventListener('click', function () { document.getElementById('cal').classList.toggle('on'); });
  }

  function startCountdown() {
    var target = new Date(C.time.iso).getTime(), end = new Date(C.dateIso + 'T23:59:59+05:00').getTime();
    var box = document.getElementById('cd'), done = document.getElementById('cdDone'), nums = {};
    box.querySelectorAll('.num').forEach(function (n) { nums[n.getAttribute('data-k')] = n; });
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var now = Date.now(), left = target - now;
      if (left <= 0) { box.hidden = true; done.hidden = false; done.textContent = now <= end ? T.today : T.thanks; return; }
      var s = Math.floor(left / 1000), v = [Math.floor(s / 86400), pad(Math.floor(s % 86400 / 3600)), pad(Math.floor(s % 3600 / 60)), pad(s % 60)];
      ['d', 'h', 'm', 's'].forEach(function (k, i) { nums[k].textContent = UR ? toUr(v[i]) : v[i]; });
      setTimeout(tick, 1000 - (now % 1000));
    }
    tick();
  }

  function startReveal() {
    var items = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .2 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- start ---------------- */
  var TEX = paperTexture();
  window.CardArt = { seal: sealSVG, tex: TEX, toran: toran, sehra: sehraSVG, chandelier: chandelier, candelabra: candelabra, valance: valance, fountain: fountain, cypress: cypress, garland: garland };
  if (window.CARD_ART_ONLY) return;

  document.documentElement.setAttribute('data-theme', C.theme);
  if (C.rangoli) document.documentElement.classList.add('rangoli');
  var root = document.documentElement.style;
  root.setProperty('--tex-img', 'url(' + TEX + ')');
  root.setProperty('--emboss', embossTile());
  root.setProperty('--heart', HEART);

  build();
  var ch = /[?&]ch=(\d+)/.exec(location.search);  // test pictures only: cover at a phone's height
  if (ch) document.getElementById('cover').style.height = ch[1] + 'px';
  FX.init();
  document.body.classList.add('locked');
  document.getElementById('opener').addEventListener('click', openCard);
  document.getElementById('op').addEventListener('click', openCard);
  startCountdown();
  startReveal();
  startScratch();
  startCalendar();

  // ?open skips the opening (for checking pages and making preview pictures)
  if (/[?&]open\b/.test(location.search)) {
    opened = true;
    document.getElementById('op').remove();
    document.body.classList.remove('locked');
    document.getElementById('cover').classList.remove('closed');
    revealPage();
    if (/[?&]all\b/.test(location.search)) document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    if (/[?&]scratched\b/.test(location.search)) window.__revealHeart();
  }
})();
