/* Ahmad & Bushra: builds one invitation from window.CARD (set in each event's index.html). */
(function () {
  'use strict';

  var C = window.CARD;

  // Everything that is the same on all three cards.
  var COUPLE = {
    groom: { first: 'Ahmad', full: 'Ahmad Talib', ur: 'احمد طالب', parent: 'son of Haji Talib Hussain', parentUr: 'ولد حاجی طالب حسین' },
    bride: { first: 'Bushra', full: 'Bushra Saleem', ur: 'بشریٰ سلیم', parent: 'daughter of Malik Saleem', parentUr: 'بنت ملک سلیم' },
    seal: 'A&B'
  };
  var HOSTS = [
    { en: 'Mr & Mrs Haji Talib Hussain', ur: 'جناب و بیگم حاجی طالب حسین' },
    { en: 'Mr & Mrs Abdul Mannan', ur: 'جناب و بیگم عبدالمنان' }
  ];

  var SVGNS = 'http://www.w3.org/2000/svg';
  var uid = 0;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- drawings ---------- */

  // A wax seal with an uneven edge and the couple's initials pressed in.
  function sealSVG() {
    var id = 'wax' + (uid++);
    var pts = [], n = 56;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      var r = 46 + Math.sin(i * 2.3) * 1.6 + Math.sin(i * 0.9 + 1) * 1.4 + (i % 7 === 0 ? 1.8 : 0);
      pts.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1));
    }
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '" cx="38%" cy="32%" r="75%">' +
      '<stop offset="0" style="stop-color:var(--seal-hi)"/>' +
      '<stop offset=".55" style="stop-color:var(--seal)"/>' +
      '<stop offset="1" style="stop-color:var(--seal-dark)"/></radialGradient></defs>' +
      '<polygon points="' + pts.join(' ') + '" fill="url(#' + id + ')"/>' +
      '<circle cx="50" cy="50" r="34" fill="none" style="stroke:var(--seal-dark)" stroke-width="2.2" opacity=".55"/>' +
      '<circle cx="50" cy="50" r="31" fill="none" style="stroke:var(--seal-hi)" stroke-width=".8" opacity=".6"/>' +
      dotsRing(50, 50, 38.5, 28) +
      '<circle cx="50" cy="50" r="30" style="fill:var(--seal-dark)" opacity=".18"/>' +
      '<text x="50.8" y="61.2" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" style="fill:var(--seal-dark)" opacity=".95">' + esc(COUPLE.seal) + '</text>' +
      '<text x="49.6" y="60" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" fill="#fff" opacity=".42">' + esc(COUPLE.seal) + '</text>' +
      '</svg>';
  }
  function dotsRing(cx, cy, r, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      s += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r=".9" style="fill:var(--seal-dark)" opacity=".5"/>';
    }
    return s;
  }

  // A Mughal arch in gold lines, with columns and a finial.
  function archSVG() {
    var outer = 'M14 470 L14 178 C14 120 50 88 94 66 C120 53 141 38 150 10 C159 38 180 53 206 66 C250 88 286 120 286 178 L286 470';
    var inner = 'M27 470 L27 182 C27 130 60 101 100 80 C124 67 143 55 150 33 C157 55 176 67 200 80 C240 101 273 130 273 182 L273 470';
    var fill = 'M27 470 L27 182 C27 130 60 101 100 80 C124 67 143 55 150 33 C157 55 176 67 200 80 C240 101 273 130 273 182 L273 470 Z';
    return '<svg viewBox="0 0 300 470" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<path d="' + fill + '" style="fill:var(--paper2)" opacity=".55"/>' +
      '<path d="' + outer + '" fill="none" style="stroke:var(--gold)" stroke-width="2"/>' +
      '<path d="' + inner + '" fill="none" style="stroke:var(--gold-soft)" stroke-width="1"/>' +
      // finial
      '<path d="M150 10 C146 2 150 -6 150 -10 C150 -6 154 2 150 10 Z" style="fill:var(--gold)"/>' +
      '<circle cx="150" cy="-13" r="2.6" style="fill:var(--gold)"/>' +
      // column capitals
      '<rect x="8" y="172" width="25" height="5" rx="1" style="fill:var(--gold)"/>' +
      '<rect x="267" y="172" width="25" height="5" rx="1" style="fill:var(--gold)"/>' +
      '<rect x="11" y="178" width="19" height="2" style="fill:var(--gold-soft)"/>' +
      '<rect x="270" y="178" width="19" height="2" style="fill:var(--gold-soft)"/>' +
      // small rosettes in the spandrels
      rosette(62, 118, 5) + rosette(238, 118, 5) +
      // base line
      '<path d="M2 470 H298" style="stroke:var(--gold)" stroke-width="2"/>' +
      '</svg>';
  }
  function rosette(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2;
      s += '<circle cx="' + (x + r * Math.cos(a)).toFixed(1) + '" cy="' + (y + r * Math.sin(a)).toFixed(1) + '" r="' + (r * .42).toFixed(1) + '" fill="none" style="stroke:var(--gold-soft)" stroke-width=".8"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .4).toFixed(1) + '" style="fill:var(--gold)"/>';
  }

  // A flowering sprig for the corners of the arch.
  function sprigSVG() {
    function leaf(x, y, rot, len) {
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (len * .22).toFixed(1) + '" ry="' + (len / 2).toFixed(1) + '" transform="rotate(' + rot + ' ' + x + ' ' + y + ')" style="fill:var(--leaf)" opacity=".9"/>';
    }
    function flower(x, y, r, colourVar) {
      var s = '';
      for (var i = 0; i < 6; i++) {
        var a = i / 6 * Math.PI * 2;
        s += '<circle cx="' + (x + r * .62 * Math.cos(a)).toFixed(1) + '" cy="' + (y + r * .62 * Math.sin(a)).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '" style="fill:var(' + colourVar + ')"/>';
      }
      return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .35).toFixed(1) + '" style="fill:var(--gold)"/>';
    }
    return '<svg class="sprig-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      '<path d="M8 118 C30 96 46 72 70 52 C84 40 98 34 112 30" fill="none" style="stroke:var(--leaf)" stroke-width="2.2"/>' +
      '<path d="M30 98 C34 80 44 70 52 64" fill="none" style="stroke:var(--leaf)" stroke-width="1.6"/>' +
      leaf(24, 98, -40, 22) + leaf(40, 82, 50, 20) + leaf(56, 70, -30, 20) + leaf(80, 50, 60, 18) + leaf(96, 38, -10, 16) + leaf(46, 92, 20, 16) +
      flower(70, 54, 11, '--flower') + flower(108, 30, 8, '--flower2') + flower(52, 64, 7, '--flower2') + flower(22, 104, 9, '--flower') +
      '</svg>';
  }

  // Marigold garlands (toran) hanging along the top: only on the Mehndi card.
  function toranSVG() {
    var s = '<svg class="toran" viewBox="0 0 300 96" aria-hidden="true"><path d="M0 6 Q75 22 150 6 Q225 22 300 6" fill="none" style="stroke:var(--leaf)" stroke-width="2"/>';
    var n = 11;
    for (var k = 0; k < n; k++) {
      var x = 14 + k * (272 / (n - 1));
      var t = (x % 150) / 150;
      var y0 = 6 + 16 * 4 * t * (1 - t);
      var len = (k % 2 === 0) ? 7 : 5;
      for (var j = 0; j < len; j++) {
        var cy = y0 + 6 + j * 9.5;
        s += '<circle cx="' + x.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" style="fill:var(' + (j % 2 ? '--flower2' : '--flower') + ')"/>' +
          '<circle cx="' + (x - 1.4).toFixed(1) + '" cy="' + (cy - 1.4).toFixed(1) + '" r="1.6" fill="#fff" opacity=".35"/>';
      }
      var ly = y0 + 6 + len * 9.5;
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (ly + 1).toFixed(1) + '" rx="2.6" ry="5.5" style="fill:var(--leaf)"/>';
    }
    return s + '</svg>';
  }

  function dividerSVG() {
    return '<svg class="divider" viewBox="0 0 190 22" aria-hidden="true">' +
      '<path d="M4 11 H72 M118 11 H186" style="stroke:var(--gold-soft)" stroke-width="1"/>' +
      '<path d="M95 2 L104 11 L95 20 L86 11 Z" fill="none" style="stroke:var(--gold)" stroke-width="1.2"/>' +
      '<circle cx="95" cy="11" r="2.4" style="fill:var(--gold)"/>' +
      '<path d="M84 11 C80 5 74 5 72 11 C74 17 80 17 84 11 Z M106 11 C110 5 116 5 118 11 C116 17 110 17 106 11 Z" style="fill:var(--gold-soft)"/>' +
      '</svg>';
  }

  var ICON = {
    date: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    place: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>'
  };

  /* ---------- page ---------- */

  function build() {
    document.documentElement.setAttribute('data-theme', C.theme);
    var E = C.event;

    var envelope =
      '<div class="envelope-screen" id="envelopeScreen">' +
        '<div>' +
          '<p class="for-names">Ahmad &amp; Bushra</p>' +
          '<p class="for-event caps">' + esc(E.en) + ' · ' + esc(C.dateEn) + '</p>' +
          '<p class="for-event-ur ur">' + esc(E.ur) + ' · ' + esc(C.dateUr) + '</p>' +
        '</div>' +
        '<div class="envelope" id="envelope">' +
          '<div class="env-back"></div>' +
          '<div class="env-letter"><span class="mini">' + esc(COUPLE.seal) + '</span></div>' +
          '<div class="env-front"></div>' +
          '<div class="env-flap"></div>' +
          '<button class="seal" id="seal" type="button" aria-label="Open the invitation">' + sealSVG() + '</button>' +
        '</div>' +
        '<p class="tap">Tap the seal to open<span class="ur">کھولنے کے لیے مہر کو چھوئیں</span></p>' +
      '</div>';

    var timeRow = C.time
      ? '<span class="val">' + esc(C.time.en) + '</span><span class="val-ur ur">' + esc(C.time.ur) + '</span>'
      : '<span class="val later">To be announced</span><span class="val-ur ur">وقت کا اعلان جلد کیا جائے گا</span>';

    var venueRow = '';
    var directions = '';
    if (C.venue) {
      venueRow =
        '<li><span class="icon">' + ICON.place + '</span><span>' +
          '<span class="what caps">Venue</span>' +
          (C.venue.name ? '<span class="val">' + esc(C.venue.name) + '</span>' : '') +
          '<span class="val">' + esc(C.venue.en) + '</span>' +
          '<span class="val-ur ur">' + esc(C.venue.ur) + '</span>' +
        '</span></li>';
      directions =
        '<a class="directions" href="' + esc(C.venue.map) + '" target="_blank" rel="noopener">' + ICON.go +
          '<span>Get directions</span><span class="ur">راستہ دیکھیں</span></a>';
    }

    var card =
      '<main class="card" id="card" hidden>' +
        '<section class="cover">' +
          (C.theme === 'mehndi' ? toranSVG() : '') +
          '<div class="arch">' + archSVG() +
            '<div class="sprig left">' + sprigSVG() + '</div>' +
            '<div class="sprig right">' + sprigSVG() + '</div>' +
            '<div class="arch-content">' +
              '<p class="bismillah ar" lang="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>' +
              '<p class="event-kicker caps">' + esc(E.kicker) + '</p>' +
              '<h1 class="event-title"><span class="en">' + esc(E.en) + '</span><span class="ur" lang="ur">' + esc(E.ur) + '</span></h1>' +
              '<div class="names"><span class="script">' + COUPLE.groom.first + '</span><span class="amp">&amp;</span><span class="script">' + COUPLE.bride.first + '</span></div>' +
              '<p class="names-ur ur" lang="ur">' + COUPLE.groom.ur + ' ❦ ' + COUPLE.bride.ur + '</p>' +
              '<p class="cover-date caps">' + esc(C.dayEn) + ' · ' + esc(C.dateEn) + '</p>' +
              '<p class="cover-date-ur ur" lang="ur">' + esc(C.dayUr) + '، ' + esc(C.dateUr) + '</p>' +
            '</div>' +
          '</div>' +
          '<p class="scroll-cue">Scroll down · <span class="ur">نیچے دیکھیں</span><span class="arrow"></span></p>' +
        '</section>' +

        '<section class="invite reveal">' + dividerSVG() +
          '<p class="invite-en">' + esc(E.inviteEn) + '</p>' +
          '<p class="invite-ur ur" lang="ur">' + esc(E.inviteUr) + '</p>' +
          '<p class="person"><span class="script">' + COUPLE.groom.first + '</span>' +
            '<span class="full">' + COUPLE.groom.full + '</span>' +
            '<span class="parent">' + COUPLE.groom.parent + '</span>' +
            '<span class="ur" lang="ur">' + COUPLE.groom.ur + ' · ' + COUPLE.groom.parentUr + '</span></p>' +
          '<p class="with">with<span class="ur" lang="ur">ہمراہ</span></p>' +
          '<p class="person"><span class="script">' + COUPLE.bride.first + '</span>' +
            '<span class="full">' + COUPLE.bride.full + '</span>' +
            '<span class="parent">' + COUPLE.bride.parent + '</span>' +
            '<span class="ur" lang="ur">' + COUPLE.bride.ur + ' · ' + COUPLE.bride.parentUr + '</span></p>' +
        '</section>' +

        '<section class="when reveal">' + dividerSVG() +
          '<p class="section-title caps">The celebration begins in</p>' +
          '<p class="section-title-ur ur" lang="ur">تقریب میں باقی وقت</p>' +
          '<div class="countdown" id="countdown">' +
            unit('d', 'Days', 'دن') + unit('h', 'Hours', 'گھنٹے') + unit('m', 'Minutes', 'منٹ') + unit('s', 'Seconds', 'سیکنڈ') +
          '</div>' +
          '<p class="countdown-done" id="countdownDone" hidden></p>' +
        '</section>' +

        '<section class="where reveal">' + dividerSVG() +
          '<p class="section-title caps">' + esc(E.en) + ' details</p>' +
          '<p class="section-title-ur ur" lang="ur">' + esc(E.detailsUr) + '</p>' +
          '<ul class="details">' +
            '<li><span class="icon">' + ICON.date + '</span><span>' +
              '<span class="what caps">Date</span>' +
              '<span class="val">' + esc(C.dayEn) + ', ' + esc(C.dateEn) + '</span>' +
              '<span class="val-ur ur" lang="ur">' + esc(C.dayUr) + '، ' + esc(C.dateUr) + '</span></span></li>' +
            '<li><span class="icon">' + ICON.time + '</span><span><span class="what caps">Time</span>' + timeRow + '</span></li>' +
            venueRow +
          '</ul>' +
          directions +
        '</section>' +

        '<section class="closing reveal">' + dividerSVG() +
          '<p class="hosts-title caps">Awaiting your arrival</p>' +
          '<p class="hosts-title-ur ur" lang="ur">منتظر</p>' +
          HOSTS.map(function (h) {
            return '<p class="host"><span class="en">' + esc(h.en) + '</span><span class="ur" lang="ur">' + esc(h.ur) + '</span></p>';
          }).join('') +
          '<p class="dua">Your presence and prayers are the best gift for us.</p>' +
          '<p class="dua-ur ur" lang="ur">آپ کی شرکت اور دعائیں ہمارے لیے بہترین تحفہ ہیں</p>' +
          '<span class="closing-seal">' + sealSVG() + '</span>' +
          '<p class="signoff">Ahmad &amp; Bushra</p>' +
        '</section>' +
      '</main>' +
      '<footer>' + esc(E.en) + ' · Ahmad &amp; Bushra · ' + esc(C.dateEn) + '</footer>' +
      '<div class="petals" id="petals" aria-hidden="true"></div>';

    document.getElementById('app').innerHTML = envelope + card;
  }

  function unit(key, en, ur) {
    return '<div class="unit"><span class="num" data-k="' + key + '">--</span><span class="lbl">' + en + '</span><span class="lbl-ur">' + ur + '</span></div>';
  }

  /* ---------- behaviour ---------- */

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function openEnvelope() {
    var env = document.getElementById('envelope');
    var screen = document.getElementById('envelopeScreen');
    var card = document.getElementById('card');
    if (env.classList.contains('opening')) return;
    env.classList.add('opening');
    var t = reduced ? [0, 0, 0] : [350, 1150, 2100];
    setTimeout(function () { env.classList.add('flap-open'); }, t[0]);
    setTimeout(function () { env.classList.add('letter-up'); }, t[1]);
    setTimeout(function () {
      card.hidden = false;
      window.scrollTo(0, 0);
      screen.classList.add('gone');
      document.body.classList.remove('locked');
      startPetals();
      setTimeout(function () { screen.remove(); }, 900);
    }, t[2]);
  }

  function startPetals() {
    if (reduced) return;
    var box = document.getElementById('petals');
    var count = 0;
    var timer = setInterval(function () {
      if (count++ > 26) { clearInterval(timer); return; }
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.setProperty('--drift', ((Math.random() - .5) * 160).toFixed(0) + 'px');
      p.style.setProperty('--spin', ((Math.random() - .5) * 720).toFixed(0) + 'deg');
      var dur = 6 + Math.random() * 5;
      p.style.animationDuration = dur.toFixed(1) + 's';
      var s = .7 + Math.random() * .6;
      p.style.width = (12 * s).toFixed(1) + 'px';
      p.style.height = (16 * s).toFixed(1) + 'px';
      box.appendChild(p);
      setTimeout(function () { p.remove(); }, dur * 1000 + 200);
    }, 380);
  }

  function startCountdown() {
    var target = new Date(C.time ? C.time.iso : C.dateIso + 'T00:00:00+05:00').getTime();
    var end = new Date(C.dateIso + 'T23:59:59+05:00').getTime();
    var box = document.getElementById('countdown');
    var done = document.getElementById('countdownDone');
    var nums = {};
    box.querySelectorAll('.num').forEach(function (n) { nums[n.getAttribute('data-k')] = n; });
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var now = Date.now();
      var left = target - now;
      if (left <= 0) {
        box.hidden = true;
        done.hidden = false;
        done.textContent = now <= end ? 'The celebration is today!' : 'Thank you for celebrating with us.';
        return;
      }
      var s = Math.floor(left / 1000);
      nums.d.textContent = Math.floor(s / 86400);
      nums.h.textContent = pad(Math.floor(s % 86400 / 3600));
      nums.m.textContent = pad(Math.floor(s % 3600 / 60));
      nums.s.textContent = pad(s % 60);
      setTimeout(tick, 1000 - (now % 1000));
    }
    tick();
  }

  function startReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reduced) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .15 });
    items.forEach(function (el) { io.observe(el); });
  }

  window.CardArt = { seal: sealSVG, toran: toranSVG, divider: dividerSVG, sprig: sprigSVG };
  if (window.CARD_ART_ONLY) return;

  build();
  document.body.classList.add('locked');
  document.getElementById('seal').addEventListener('click', openEnvelope);
  document.getElementById('envelope').addEventListener('click', openEnvelope);
  startCountdown();
  startReveal();

  // ?open skips the envelope (used to make the WhatsApp preview picture)
  if (/[?&]open\b/.test(location.search)) {
    document.getElementById('card').hidden = false;
    document.getElementById('envelopeScreen').remove();
    document.body.classList.remove('locked');
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
