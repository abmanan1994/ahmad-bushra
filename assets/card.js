/* Ahmad & Bushra: builds one full-screen invitation from window.CARD (set in each page's index.html).
   CARD.theme = mehndi | barat | walima, CARD.lang = en | ur. */
(function () {
  'use strict';

  var C = window.CARD || {};
  var UR = C.lang === 'ur';

  /* ---------------- words ---------------- */
  var P = {
    groom: { en: 'Ahmad', full: 'Ahmad Talib', parent: 'son of Haji Talib Hussain', ur: 'احمد طالب', urFirst: 'احمد', urParent: 'ولد حاجی طالب حسین' },
    bride: { en: 'Bushra', full: 'Bushra Saleem', parent: 'daughter of Malik Saleem', ur: 'بشریٰ سلیم', urFirst: 'بشریٰ', urParent: 'بنت ملک سلیم' }
  };
  var HOSTS = [
    { en: 'Mr & Mrs Haji Talib Hussain', ur: 'جناب و بیگم حاجی طالب حسین' },
    { en: 'Mr & Mrs Abdul Mannan', ur: 'جناب و بیگم عبدالمنان' }
  ];
  var T = UR ? {
    tap: 'کھولنے کے لیے مہر کو چھوئیں', couple: 'احمد و بشریٰ', and: 'و', scroll: 'نیچے دیکھیں',
    scratchTitle: 'تاریخ محفوظ کیجیے', scratchSub: 'تاریخ دیکھنے کے لیے دلوں کو کھرچیں', scratchHint: 'انگلی سے کھرچیں',
    cdTitle: 'خوشی کی گھڑیاں', cdSub: 'تقریب میں باقی وقت', units: ['دن', 'گھنٹے', 'منٹ', 'سیکنڈ'],
    today: 'تقریب آج ہے!', thanks: 'ہماری خوشی میں شرکت کا شکریہ',
    blessing: 'اللہ تعالیٰ کے فضل و کرم سے', with: 'ہمراہ',
    details: 'تقریب کی تفصیل', date: 'تاریخ', time: 'وقت', venue: 'مقام',
    location: 'مقام', maps: 'گوگل میپس پر کھولیں',
    hosts: 'منتظر', dua: 'آپ کی شرکت اور دعائیں ہمارے لیے بہترین تحفہ ہیں'
  } : {
    tap: 'Tap the seal to open', couple: 'Ahmad & Bushra', and: '&', scroll: 'Scroll down',
    scratchTitle: 'Save the Date', scratchSub: 'Scratch the hearts to reveal the date', scratchHint: 'Use your finger to scratch',
    cdTitle: 'Counting the Moments', cdSub: 'The celebration begins in', units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    today: 'The celebration is today!', thanks: 'Thank you for celebrating with us',
    blessing: 'With the blessings of Allah', with: 'with',
    details: 'When & Where', date: 'Date', time: 'Time', venue: 'Venue',
    location: 'Location', maps: 'Open in Google Maps',
    hosts: 'Awaiting Your Arrival', dua: 'Your presence and prayers are the best gift for us.'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function rng(seed) {
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  function f(n) { return Math.round(n * 10) / 10; }

  /* ---------------- textures made once ---------------- */

  // Paper grain as a small picture, used as a repeating background.
  function paperTexture() {
    var c = document.createElement('canvas'); c.width = c.height = 200;
    var x = c.getContext('2d'), r = rng(7);
    for (var i = 0; i < 2600; i++) {
      var a = r() * .05;
      x.fillStyle = r() < .5 ? 'rgba(120,90,60,' + a + ')' : 'rgba(255,255,255,' + (a * 1.6) + ')';
      x.fillRect(r() * 200, r() * 200, 1 + r() * 1.5, 1 + r() * 1.5);
    }
    x.strokeStyle = 'rgba(120,90,60,.035)';
    for (var j = 0; j < 40; j++) {
      x.beginPath(); var sx = r() * 200, sy = r() * 200;
      x.moveTo(sx, sy); x.quadraticCurveTo(sx + r() * 30 - 15, sy + r() * 30 - 15, sx + r() * 40 - 20, sy + r() * 40 - 20); x.stroke();
    }
    return c.toDataURL('image/png');
  }

  // Embossed flowers pressed into the envelope paper.
  function embossTile() {
    function motif(dx, dy, col) {
      var s = '<g transform="translate(' + dx + ' ' + dy + ')" fill="none" stroke="' + col + '" stroke-width="1.1" stroke-linecap="round">';
      for (var i = 0; i < 5; i++) {
        s += '<path transform="rotate(' + (i * 72) + ')" d="M0 0 C5 -4 6 -11 0 -15 C-6 -11 -5 -4 0 0Z"/>';
      }
      s += '<circle r="2.2"/><path d="M14 10 C24 16 34 16 44 10 M24 15 C26 9 32 7 36 8 M30 14 C30 20 36 23 40 22"/></g>';
      return s;
    }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140">';
    [[35, 35], [105, 105]].forEach(function (p) {
      s += motif(p[0] - .8, p[1] - .8, 'rgba(255,255,255,.55)') + motif(p[0] + .8, p[1] + .8, 'rgba(90,60,20,.10)');
    });
    [[105, 35], [35, 105]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="rgba(255,255,255,.5)"/><circle cx="' + (p[0] + .8) + '" cy="' + (p[1] + .8) + '" r="2" fill="rgba(90,60,20,.08)"/>';
    });
    return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")';
  }

  var HEART = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 92"><path d="M50 90 C20 68 2 50 2 28 C2 12 14 2 28 2 C38 2 46 8 50 16 C54 8 62 2 72 2 C86 2 98 12 98 28 C98 50 80 68 50 90Z"/></svg>') + '")';

  /* ---------------- shared drawing parts ---------------- */

  function defsSVG(tex) {
    function petalGrad(id, v) {
      return '<radialGradient id="' + id + '" cx=".5" cy=".95" r="1.05">' +
        '<stop offset="0" style="stop-color:var(--' + v + '-dark)"/><stop offset=".5" style="stop-color:var(--' + v + ')"/>' +
        '<stop offset="1" style="stop-color:var(--' + v + '-light)"/></radialGradient>';
    }
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      petalGrad('gA', 'f1') + petalGrad('gB', 'f2') + petalGrad('gC', 'f3') +
      '<linearGradient id="gL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--leaf-light)"/><stop offset="1" style="stop-color:var(--leaf-dark)"/></linearGradient>' +
      '<linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc95"/><stop offset=".45" stop-color="#b8862b"/><stop offset=".7" stop-color="#f2d58a"/><stop offset="1" stop-color="#9a6e1f"/></linearGradient>' +
      '<radialGradient id="gGlow" cx=".5" cy=".42" r=".75"><stop offset="0" style="stop-color:var(--glow1)"/><stop offset=".6" style="stop-color:var(--glow1)"/><stop offset="1" style="stop-color:var(--glow2)"/></radialGradient>' +
      '<linearGradient id="gF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--frame1)"/><stop offset=".5" style="stop-color:var(--frame2)"/><stop offset="1" style="stop-color:var(--frame1)"/></linearGradient>' +
      '<radialGradient id="gWash" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--f2-light)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--f2-light)" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="gFlame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd04a"/><stop offset="1" stop-color="#ff7a10"/></radialGradient>' +
      '<radialGradient id="gWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="gBulb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffdf0"/><stop offset=".35" stop-color="#fff0b8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>' +
      '<pattern id="jaali" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 0 L22 11 L11 22 L0 11Z M11 6 L16 11 L11 16 L6 11Z" fill="none" style="stroke:var(--frame-line)" stroke-width=".7" opacity=".35"/></pattern>' +
      (tex ? '<pattern id="tex" width="200" height="200" patternUnits="userSpaceOnUse"><image href="' + tex + '" width="200" height="200"/></pattern>' : '') +
      '<filter id="wc" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>' +
      '</defs></svg>';
  }

  function petalD(l, w) {
    return 'M0 0 C' + f(w) + ' ' + f(-l * .25) + ' ' + f(w * .95) + ' ' + f(-l * .85) + ' 0 ' + f(-l) +
      ' C' + f(-w * .95) + ' ' + f(-l * .85) + ' ' + f(-w) + ' ' + f(-l * .25) + ' 0 0Z';
  }
  function rose(x, y, r, g, rot, dark) {
    var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')">';
    var i;
    for (i = 0; i < 6; i++) s += '<path d="' + petalD(r, r * .78) + '" transform="rotate(' + (i * 60) + ')" fill="url(#' + g + ')"/>';
    for (i = 0; i < 5; i++) s += '<path d="' + petalD(r * .72, r * .6) + '" transform="rotate(' + (i * 72 + 30) + ')" fill="url(#' + g + ')"/>';
    for (i = 0; i < 4; i++) s += '<path d="' + petalD(r * .46, r * .42) + '" transform="rotate(' + (i * 90 + 12) + ')" fill="url(#' + g + ')"/>';
    s += '<circle r="' + f(r * .2) + '" style="fill:var(--' + dark + '-dark)" opacity=".75"/>' +
      '<path d="M' + f(-r * .14) + ' 0 A' + f(r * .14) + ' ' + f(r * .14) + ' 0 1 1 ' + f(r * .1) + ' ' + f(r * .12) +
      ' M' + f(-r * .3) + ' ' + f(r * .05) + ' A' + f(r * .3) + ' ' + f(r * .3) + ' 0 0 1 ' + f(r * .22) + ' ' + f(-r * .22) + '" fill="none" style="stroke:var(--' + dark + '-dark)" stroke-width="' + f(r * .05) + '" opacity=".45"/>';
    return s + '</g>';
  }
  function marigold(x, y, r, g, rot) {
    var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')">', i;
    for (i = 0; i < 18; i++) s += '<path d="' + petalD(r, r * .3) + '" transform="rotate(' + (i * 20) + ')" fill="url(#' + g + ')"/>';
    for (i = 0; i < 14; i++) s += '<path d="' + petalD(r * .72, r * .28) + '" transform="rotate(' + (i * 25.7 + 9) + ')" fill="url(#' + g + ')"/>';
    for (i = 0; i < 10; i++) s += '<path d="' + petalD(r * .45, r * .24) + '" transform="rotate(' + (i * 36 + 4) + ')" fill="url(#' + g + ')"/>';
    return s + '<circle r="' + f(r * .16) + '" style="fill:var(--f1-dark)"/></g>';
  }
  function leaf(x, y, l, w, a) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')"><path d="M0 0 C' + f(l * .3) + ' ' + f(-w) + ' ' + f(l * .7) + ' ' + f(-w) + ' ' + f(l) + ' 0 C' + f(l * .7) + ' ' + f(w) + ' ' + f(l * .3) + ' ' + f(w) + ' 0 0Z" fill="url(#gL)"/>' +
      '<path d="M2 0 H' + f(l * .9) + '" style="stroke:var(--leaf-dark)" stroke-width=".8" opacity=".45"/></g>';
  }
  function bud(x, y, r, g, a) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')"><path d="' + petalD(r * 1.6, r * .9) + '" fill="url(#' + g + ')"/>' +
      '<path d="M0 0 C' + f(r * .6) + ' ' + f(-r * .4) + ' ' + f(r * .7) + ' ' + f(-r) + ' ' + f(r * .5) + ' ' + f(-r * 1.2) + ' M0 0 C' + f(-r * .6) + ' ' + f(-r * .4) + ' ' + f(-r * .7) + ' ' + f(-r) + ' ' + f(-r * .5) + ' ' + f(-r * 1.2) + '" fill="none" style="stroke:var(--leaf-dark)" stroke-width="1.4"/></g>';
  }
  function filler(x, y, r) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = i / 5 * Math.PI * 2;
      s += '<circle cx="' + f(x + Math.cos(a) * r) + '" cy="' + f(y + Math.sin(a) * r) + '" r="' + f(r * .55) + '" fill="#fff" opacity=".9"/>';
    }
    return s + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .45) + '" style="fill:var(--gold-soft)"/>';
  }
  function bloom(kind, x, y, r, rot) {
    var mehndi = C.theme === 'mehndi';
    if (kind === 'A') return mehndi ? marigold(x, y, r, 'gA', rot) : rose(x, y, r, 'gA', rot, 'f1');
    if (kind === 'C') return mehndi ? marigold(x, y, r, 'gC', rot) : rose(x, y, r, 'gC', rot, 'f3');
    return rose(x, y, r, 'gB', rot, 'f2');
  }

  // A painted bunch of flowers and leaves, drawn around (0,0) within about 100 units.
  function cluster(seed) {
    var R = rng(seed), s = '<g filter="url(#wc)">', i;
    s += '<ellipse cx="0" cy="0" rx="92" ry="70" fill="url(#gWash)" opacity=".7"/>';
    for (i = 0; i < 12; i++) {
      var a = -175 + i * 16 + R() * 10;
      s += leaf(R() * 10 - 5, R() * 10 - 5, 44 + R() * 30, 9 + R() * 5, a);
    }
    s += '<path d="M-10 6 C-40 -10 -60 -40 -86 -52" fill="none" style="stroke:var(--leaf-dark)" stroke-width="1.4" opacity=".7"/>';
    for (i = 0; i < 6; i++) s += '<circle cx="' + f(-30 - i * 10) + '" cy="' + f(-14 - i * 7.5 + (i % 2 ? 5 : -5)) + '" r="4.2" fill="url(#gL)" opacity=".9"/>';
    s += bud(56, -36, 7, 'gB', 40) + bud(-64, 30, 6, 'gA', -120) + bud(18, -58, 6, 'gC', 10);
    s += bloom('B', -42, 16, 23, R() * 360);
    s += bloom('C', 36, 24, 20, R() * 360);
    s += bloom('B', -14, -34, 17, R() * 360);
    s += bloom('C', 30, -26, 14, R() * 360);
    s += bloom('A', 0, 2, 30, R() * 360);
    for (i = 0; i < 7; i++) s += filler(-70 + R() * 140, -50 + R() * 100, 2.4 + R() * 1.6);
    return s + '</g>';
  }
  function clusterSVG(seed, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="-100 -100 200 200" aria-hidden="true">' + cluster(seed) + '</svg>';
  }

  // Wax seal with the couple's initials.
  var sealN = 0;
  function sealSVG() {
    var id = 'wax' + (sealN++), pts = [], n = 60;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      var r = 46 + Math.sin(i * 2.3) * 1.7 + Math.sin(i * .9 + 1) * 1.5 + (i % 7 === 0 ? 1.9 : 0);
      pts.push(f(50 + r * Math.cos(a)) + ',' + f(50 + r * Math.sin(a)));
    }
    var dots = '';
    for (var k = 0; k < 30; k++) {
      var b = k / 30 * Math.PI * 2;
      dots += '<circle cx="' + f(50 + 38.5 * Math.cos(b)) + '" cy="' + f(50 + 38.5 * Math.sin(b)) + '" r=".9" style="fill:var(--seal-dark)" opacity=".5"/>';
    }
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="36%" cy="30%" r="78%">' +
      '<stop offset="0" style="stop-color:var(--seal-hi)"/><stop offset=".55" style="stop-color:var(--seal)"/><stop offset="1" style="stop-color:var(--seal-dark)"/></radialGradient></defs>' +
      '<polygon points="' + pts.join(' ') + '" fill="url(#' + id + ')"/>' +
      '<circle cx="50" cy="50" r="34" fill="none" style="stroke:var(--seal-dark)" stroke-width="2.4" opacity=".55"/>' +
      '<circle cx="50" cy="50" r="31" fill="none" style="stroke:var(--seal-hi)" stroke-width=".8" opacity=".6"/>' + dots +
      '<circle cx="50" cy="50" r="30" style="fill:var(--seal-dark)" opacity=".16"/>' +
      '<text x="50.8" y="61.2" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" style="fill:var(--seal-dark)" opacity=".95">A&amp;B</text>' +
      '<text x="49.6" y="60" text-anchor="middle" font-family="Great Vibes, cursive" font-size="32" fill="#fff" opacity=".45">A&amp;B</text>' +
      '<ellipse cx="34" cy="26" rx="12" ry="6" transform="rotate(-30 34 26)" fill="#fff" opacity=".22"/></svg>';
  }

  function ornament() {
    return '<svg class="orn" viewBox="0 0 170 20" aria-hidden="true"><path d="M4 10 H62 M108 10 H166" style="stroke:var(--gold-soft)" stroke-width="1"/>' +
      '<path d="M85 1 L94 10 L85 19 L76 10Z" fill="none" style="stroke:var(--gold)" stroke-width="1.2"/><circle cx="85" cy="10" r="2.4" style="fill:var(--gold)"/>' +
      '<path d="M74 10 C70 4 64 4 62 10 C64 16 70 16 74 10Z M96 10 C100 4 106 4 108 10 C106 16 100 16 96 10Z" style="fill:var(--gold-soft)"/></svg>';
  }
  function edge(where, colour) {
    return '<svg class="edge ' + where + '" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 0 H400 V9 C360 22 330 2 290 12 C250 22 220 4 180 13 C140 22 110 3 70 12 C40 19 20 8 0 13Z" style="fill:' + colour + '"/></svg>';
  }

  /* ---------------- the cover drawing ---------------- */

  var W = 390, SH = 300, TOP = 78;
  function archD(i, H) {
    var xL = 46 + i, xR = 344 - i, top = TOP + i * 1.15;
    return 'M' + xL + ' ' + H + ' V' + SH + ' C' + xL + ' ' + f(SH - 85 + i * .3) + ' ' + f(100 + i * .6) + ' ' + f(SH - 128 + i * .2) + ' ' + f(150 + i * .3) + ' ' + f(SH - 152 + i * .6) +
      ' C175 ' + f(SH - 165 + i) + ' ' + f(190 - i * .1) + ' ' + f(top + 26) + ' 195 ' + f(top) +
      ' C' + f(200 + i * .1) + ' ' + f(top + 26) + ' 215 ' + f(SH - 165 + i) + ' ' + f(240 - i * .3) + ' ' + f(SH - 152 + i * .6) +
      ' C' + f(290 - i * .6) + ' ' + f(SH - 128 + i * .2) + ' ' + xR + ' ' + f(SH - 85 + i * .3) + ' ' + xR + ' ' + SH + ' V' + H;
  }
  // y of the arch's inner edge at x (sampled from the curve above)
  var archPts = null;
  function archY(x) {
    if (!archPts) {
      archPts = [];
      var segs = [[[46, SH], [46, SH - 85], [100, SH - 128], [150, SH - 152]], [[150, SH - 152], [175, SH - 165], [190, TOP + 26], [195, TOP]]];
      segs.forEach(function (p) {
        for (var t = 0; t <= 1; t += .01) {
          var u = 1 - t;
          archPts.push([u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
            u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]);
        }
      });
    }
    var xx = x > 195 ? 390 - x : x, best = archPts[0];
    archPts.forEach(function (p) { if (Math.abs(p[0] - xx) < Math.abs(best[0] - xx)) best = p; });
    return best[1];
  }

  function rosette(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2;
      s += '<circle cx="' + f(x + r * Math.cos(a)) + '" cy="' + f(y + r * Math.sin(a)) + '" r="' + f(r * .45) + '" fill="none" style="stroke:var(--frame-line)" stroke-width=".9"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * .42) + '" style="fill:var(--frame-line)"/>';
  }

  function pilaster(x, H) {
    var s = '<g style="stroke:var(--frame-line)" fill="none" stroke-width="1">';
    s += '<path d="M' + (x - 14) + ' ' + (SH + 16) + ' V' + (H - 46) + ' M' + (x + 14) + ' ' + (SH + 16) + ' V' + (H - 46) + '" opacity=".8"/>';
    s += '<path d="M' + (x - 5) + ' ' + (SH + 26) + ' V' + (H - 56) + ' M' + (x + 5) + ' ' + (SH + 26) + ' V' + (H - 56) + '" opacity=".35"/>';
    s += '</g><rect x="' + (x - 19) + '" y="' + SH + '" width="38" height="7" rx="1.5" style="fill:var(--frame-line)"/>' +
      '<rect x="' + (x - 16) + '" y="' + (SH + 8) + '" width="32" height="3" style="fill:var(--frame-line)" opacity=".7"/>' +
      '<rect x="' + (x - 19) + '" y="' + (H - 44) + '" width="38" height="7" rx="1.5" style="fill:var(--frame-line)"/>' +
      '<rect x="' + (x - 16) + '" y="' + (H - 50) + '" width="32" height="3" style="fill:var(--frame-line)" opacity=".7"/>';
    return s;
  }

  function mandala(cx, cy) {
    var s = '<g class="spin" opacity=".3" fill="none" style="stroke:var(--henna)" stroke-width="1.1">', i;
    s += '<circle class="draw" pathLength="1" cx="' + cx + '" cy="' + cy + '" r="128"/><circle class="draw" pathLength="1" cx="' + cx + '" cy="' + cy + '" r="118" stroke-dasharray="2 5"/>';
    for (i = 0; i < 16; i++) s += '<path class="draw" pathLength="1" transform="translate(' + cx + ' ' + cy + ') rotate(' + (i * 22.5) + ')" d="M0 -62 C16 -78 16 -100 0 -116 C-16 -100 -16 -78 0 -62Z"/>';
    for (i = 0; i < 8; i++) s += '<path class="draw" pathLength="1" transform="translate(' + cx + ' ' + cy + ') rotate(' + (i * 45 + 11) + ')" d="M0 -26 C14 -36 14 -50 0 -60 C-14 -50 -14 -36 0 -26Z"/>';
    s += '<circle class="draw" pathLength="1" cx="' + cx + '" cy="' + cy + '" r="22"/>';
    for (i = 0; i < 24; i++) {
      var a = i / 24 * Math.PI * 2;
      s += '<circle cx="' + f(cx + Math.cos(a) * 90) + '" cy="' + f(cy + Math.sin(a) * 90) + '" r="1.6" style="fill:var(--henna)" stroke="none"/>';
    }
    return s + '</g>';
  }

  function toran(H) {
    var s = '', R = rng(11), xs = [62, 88, 114, 140, 166, 195, 224, 250, 276, 302, 328];
    xs.forEach(function (x, k) {
      var y = archY(x) + 4, centre = Math.abs(x - 195) < 40;
      var n = centre ? 3 + (k % 2) : 5 + (k % 3);
      var g = '<g class="sway" style="transform-origin:' + x + 'px ' + f(y) + 'px;animation-delay:-' + f(R() * 4) + 's">';
      g += '<path d="M' + x + ' ' + f(y) + ' V' + f(y + n * 9.5 + 4) + '" style="stroke:var(--leaf-dark)" stroke-width="1"/>';
      for (var j = 0; j < n; j++) {
        var cy = y + 7 + j * 9.5;
        g += marigold(x, cy, 5.6, j % 2 ? 'gA' : 'gC', j * 30);
      }
      var by = y + 7 + n * 9.5;
      g += '<path d="M' + (x - 3.5) + ' ' + f(by) + ' Q' + x + ' ' + f(by - 4) + ' ' + (x + 3.5) + ' ' + f(by) + ' L' + x + ' ' + f(by + 7) + 'Z" fill="url(#gG)"/>';
      s += g + '</g>';
    });
    // the green rope along the arch
    var rope = 'M62 ' + f(archY(62) + 4);
    for (var x = 70; x <= 328; x += 8) rope += ' L' + x + ' ' + f(archY(x) + 4);
    return '<path d="' + rope + '" fill="none" style="stroke:var(--leaf-dark)" stroke-width="2"/>' + s;
  }

  function diyas(H) {
    var s = '', y = H - 150;
    s += '<ellipse cx="195" cy="' + (y + 14) + '" rx="78" ry="5" style="fill:var(--henna)" opacity=".18"/>';
    [[150, .85], [195, 1.05], [240, .85]].forEach(function (d, i) {
      var x = d[0], k = d[1];
      s += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
        '<circle cx="0" cy="-16" r="26" fill="url(#gWarm)" class="pulse" style="animation-delay:-' + i * .7 + 's"/>' +
        '<path d="M-20 0 Q0 18 20 0 Z" fill="url(#gG)"/><ellipse cx="0" cy="0" rx="20" ry="4" style="fill:var(--henna)"/>' +
        '<path d="M-14 3 Q0 13 14 3" fill="none" stroke="#fff3c4" stroke-width="1" opacity=".6"/>' +
        '<path class="flicker" style="animation-delay:-' + i * .4 + 's" d="M0 -24 C5 -14 6 -6 0 -2 C-6 -6 -5 -14 0 -24Z" fill="url(#gFlame)"/></g>';
    });
    return s;
  }

  function lantern(x, y0, len, scale, delay) {
    var y = y0 + len;
    return '<g class="sway" style="transform-origin:' + x + 'px ' + f(y0) + 'px;animation-delay:-' + delay + 's">' +
      '<path d="M' + x + ' ' + f(y0) + ' V' + f(y) + '" stroke="url(#gG)" stroke-width="1.2" stroke-dasharray="3 2"/>' +
      '<g transform="translate(' + x + ' ' + f(y) + ') scale(' + scale + ')">' +
      '<circle cx="0" cy="26" r="34" fill="url(#gWarm)" class="pulse" style="animation-delay:-' + delay + 's"/>' +
      '<path d="M-8 0 H8 L12 8 H-12Z" fill="url(#gG)"/>' +
      '<path d="M-12 8 L-15 14 V40 L-12 46 H12 L15 40 V14 L12 8Z" fill="#ffe6a6" opacity=".9"/>' +
      '<path d="M-12 8 L-15 14 V40 L-12 46 H12 L15 40 V14 L12 8Z M-5 8 V46 M5 8 V46 M-15 27 H15" fill="none" stroke="url(#gG)" stroke-width="1.6"/>' +
      '<path d="M-12 46 H12 L6 52 H-6Z" fill="url(#gG)"/><path d="M0 52 V60" stroke="url(#gG)" stroke-width="1.4"/><circle cx="0" cy="62" r="2.2" fill="url(#gG)"/>' +
      '</g></g>';
  }

  function palace(cls) {
    var d = [
      'M10 140 H290', 'M30 140 V128 H270 V140', 'M70 128 V78 H230 V128',
      'M86 128 V100 Q86 86 100 82 Q114 86 114 100 V128', 'M136 128 V96 Q136 80 150 74 Q164 80 164 96 V128', 'M186 128 V100 Q186 86 200 82 Q214 86 214 100 V128',
      'M66 78 H234', 'M120 78 V68 H180 V78', 'M120 68 C110 52 128 38 150 22 C172 38 190 52 180 68', 'M150 22 V10',
      'M76 78 V70 H100 V78 M76 70 C74 60 84 54 88 50 C92 54 102 60 100 70', 'M200 78 V70 H224 V78 M200 70 C198 60 208 54 212 50 C216 54 226 60 224 70',
      'M39 128 V58 M51 128 V58 M36 100 H54 M36 76 H54 M38 58 C38 48 45 42 45 38 C45 42 52 48 52 58',
      'M249 128 V58 M261 128 V58 M246 100 H264 M246 76 H264 M248 58 C248 48 255 42 255 38 C255 42 262 48 262 58',
      'M30 128 V100 H39 M261 100 H270 V128'
    ];
    var s = '<g fill="none" stroke="url(#gG)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">';
    d.forEach(function (p) { s += '<path class="' + (cls || '') + '" pathLength="1" d="' + p + '"/>'; });
    return s + '<circle cx="150" cy="7" r="2.4" fill="url(#gG)"/><circle cx="45" cy="35" r="1.8" fill="url(#gG)"/><circle cx="255" cy="35" r="1.8" fill="url(#gG)"/></g>';
  }

  function fairyCurtain(x, y1, y2, seed) {
    var R = rng(seed), s = '';
    for (var k = 0; k < 3; k++) {
      var xx = x + k * 7, path = 'M' + xx + ' ' + y1, pts = [];
      for (var y = y1; y <= y2; y += 14) {
        var wob = Math.sin(y / 30 + k) * 2.5;
        path += ' L' + f(xx + wob) + ' ' + y;
        pts.push([xx + wob, y]);
      }
      s += '<path d="' + path + '" fill="none" stroke="#c9a46a" stroke-width=".5" opacity=".6"/>';
      pts.forEach(function (p, i) {
        if (i % 2 !== k % 2) return;
        s += '<circle class="twinkle" style="animation-delay:-' + f(R() * 2.2) + 's" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="5" fill="url(#gBulb)"/>' +
          '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.1" fill="#fffef4"/>';
      });
    }
    return s;
  }
  function fairySwag(H) {
    var R = rng(5), s = '', x1 = 104, x2 = 286, y1 = archY(104) + 2, sag = 46, n = 14;
    s += '<path d="M' + x1 + ' ' + f(y1) + ' Q195 ' + f(y1 + sag * 2) + ' ' + x2 + ' ' + f(y1) + '" fill="none" stroke="#c9a46a" stroke-width=".6" opacity=".7"/>';
    for (var i = 0; i <= n; i++) {
      var t = i / n, u = 1 - t;
      var x = u * u * x1 + 2 * u * t * 195 + t * t * x2, y = u * u * y1 + 2 * u * t * (y1 + sag * 2) + t * t * y1;
      s += '<circle class="twinkle" style="animation-delay:-' + f(R() * 2.2) + 's" cx="' + f(x) + '" cy="' + f(y + 3) + '" r="6" fill="url(#gBulb)"/><circle cx="' + f(x) + '" cy="' + f(y + 3) + '" r="1.3" fill="#fffef4"/>';
    }
    return s;
  }

  function stars(H, seed, n) {
    var R = rng(seed), s = '';
    for (var i = 0; i < n; i++) {
      var x = 70 + R() * 250, y = 120 + R() * (H * .5);
      var r = 2 + R() * 3;
      s += '<path class="twinkle" style="animation-delay:-' + f(R() * 2.2) + 's" transform="translate(' + f(x) + ' ' + f(y) + ')" d="M0 -' + r + ' L' + f(r * .25) + ' -' + f(r * .25) + ' L' + r + ' 0 L' + f(r * .25) + ' ' + f(r * .25) + ' L0 ' + r + ' L-' + f(r * .25) + ' ' + f(r * .25) + ' L-' + r + ' 0 L-' + f(r * .25) + ' -' + f(r * .25) + 'Z" fill="#f6d98a" opacity=".8"/>';
    }
    return s;
  }

  function coverScene(H) {
    var t = C.theme, s = '<svg class="scene" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#gF)"/><rect width="' + W + '" height="' + H + '" fill="url(#jaali)"/>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#tex)" opacity=".8"/>';
    // opening
    s += '<path d="' + archD(0, H) + 'Z" fill="url(#gGlow)"/><path d="' + archD(0, H) + 'Z" fill="url(#tex)"/>';
    // floor glow
    s += '<ellipse cx="195" cy="' + (H - 20) + '" rx="230" ry="150" style="fill:var(--glow2)" opacity=".35" filter="url(#wc)"/>';
    if (t === 'mehndi') s += mandala(195, Math.round(H * .5));
    if (t === 'barat') s += '<g opacity=".25" transform="translate(45 ' + (H - 300) + ')">' + palace('') + '</g>' + stars(H, 9, 14);
    // gold lines of the arch
    s += '<path d="' + archD(-7, H) + '" fill="none" style="stroke:var(--frame-line)" stroke-width="1" opacity=".6"/>';
    s += '<path d="' + archD(0, H) + '" fill="none" style="stroke:var(--frame-line)" stroke-width="2.6"/>';
    s += '<path d="' + archD(8, H) + '" fill="none" style="stroke:var(--frame-line)" stroke-width="1" opacity=".75"/>';
    s += pilaster(23, H) + pilaster(367, H);
    s += rosette(195, 40, 7) + rosette(70, 150, 5) + rosette(320, 150, 5);
    s += '<path d="M195 ' + (TOP - 6) + ' C191 ' + (TOP - 14) + ' 195 ' + (TOP - 22) + ' 195 ' + (TOP - 26) + ' C195 ' + (TOP - 22) + ' 199 ' + (TOP - 14) + ' 195 ' + (TOP - 6) + 'Z" style="fill:var(--frame-line)"/>';
    // event pieces
    if (t === 'mehndi') s += toran(H) + diyas(H);
    if (t === 'barat') s += lantern(195, TOP + 4, 64, 1, 0) + lantern(108, archY(108), 34, .82, 1.3) + lantern(282, archY(282), 34, .82, 2.1);
    if (t === 'walima') s += fairySwag(H) + fairyCurtain(56, SH + 10, H - 200, 3) + fairyCurtain(320, SH + 10, H - 200, 4);
    // flowers
    s += '<g transform="translate(28 ' + (H - 34) + ') scale(1.5)">' + cluster(21) + '</g>';
    s += '<g transform="translate(362 ' + (H - 34) + ') scale(-1.5 1.5)">' + cluster(34) + '</g>';
    s += '<g transform="translate(34 ' + (SH - 6) + ') scale(.62)">' + cluster(45) + '</g>';
    s += '<g transform="translate(356 ' + (SH - 6) + ') scale(-.62 .62)">' + cluster(56) + '</g>';
    if (t !== 'mehndi') s += '<g transform="translate(195 ' + (TOP - 8) + ') scale(.42)">' + cluster(67) + '</g>';
    // soft edge into the page below
    s += '<path d="M0 ' + (H - 16) + ' C60 ' + (H - 4) + ' 110 ' + (H - 24) + ' 170 ' + (H - 12) + ' C230 ' + (H - 2) + ' 290 ' + (H - 22) + ' 390 ' + (H - 10) + ' V' + H + ' H0Z" style="fill:var(--paper)"/>';
    return s + '</svg>';
  }

  /* ---------------- page ---------------- */

  var ICON = {
    date: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    place: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>'
  };

  function build() {
    var E = C.event, V = C.venue, TM = C.time;
    var dateLine = UR ? C.dayUr + '، ' + C.dateUr : C.dayEn + ' · ' + C.dateEn;
    var timeLine = TM ? (UR ? TM.ur : TM.en) : '';
    var corner = function (pos, seed) { return clusterSVG(seed, 'corner ' + pos); };

    var envelope =
      '<div class="env" id="env"><div class="env-box">' +
        '<div class="env-inside"></div>' +
        '<div class="flap left"><i></i></div><div class="flap right"><i></i></div>' +
        '<div class="flap bottom"><i></i></div><div class="flap top"><i></i></div>' +
        '<button class="wax" id="wax" type="button" aria-label="' + esc(T.tap) + '">' + sealSVG() + '</button>' +
        '<p class="env-hint">' + esc(T.tap) + '</p>' +
        '<p class="env-to"><span class="n">' + esc(T.couple) + '</span><span class="e caps">' + esc(UR ? E.ur : E.en) + ' · ' + esc(UR ? C.dateUr : C.dateEn) + '</span></p>' +
      '</div></div>';

    var cover =
      '<section class="cover" id="cover"><div class="scene-wrap" id="sceneWrap"></div>' +
        '<div class="cover-text">' +
          '<p class="c-bism ar" lang="ar">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</p>' +
          '<p class="c-kicker">' + esc(UR ? E.kickerUr : E.kicker) + '</p>' +
          '<h1 class="c-title">' + esc(UR ? E.ur : E.en) + '</h1>' +
          '<p class="c-names"><span class="n">' + esc(UR ? P.groom.urFirst : P.groom.en) + '</span><span class="amp">' + esc(T.and) + '</span><span class="n">' + esc(UR ? P.bride.urFirst : P.bride.en) + '</span></p>' +
          '<p class="c-date caps">' + esc(dateLine) + '</p>' +
          (timeLine ? '<p class="c-time">' + esc(timeLine) + '</p>' : '') +
        '</div>' +
        '<p class="c-scroll">' + esc(T.scroll) + '<i></i></p>' +
      '</section>';

    var revealDate = UR ? [C.dayNum ? toUr(C.dayNum) : '', C.monthUr, C.yearUr] : [C.dayNum, C.monthEn, C.year];
    var scratch =
      '<section class="s paper paper-tex">' + corner('tr', 71) +
        '<h2 class="s-title rv">' + esc(T.scratchTitle) + '</h2>' + ornament() +
        '<p class="s-sub rv">' + esc(T.scratchSub) + '</p>' +
        '<div class="scratch-row rv" id="scratch">' +
          revealDate.map(function (v, i) {
            return '<div class="heart"><div class="under"><b class="' + (i === 1 ? 'word' : '') + '">' + esc(v) + '</b></div><canvas></canvas>' +
              '<svg class="outline" viewBox="-6 -6 112 104" aria-hidden="true"><path d="M50 90 C20 68 2 50 2 28 C2 12 14 2 28 2 C38 2 46 8 50 16 C54 8 62 2 72 2 C86 2 98 12 98 28 C98 50 80 68 50 90Z" fill="none" style="stroke:var(--gold)" stroke-width="1.6"/></svg></div>';
          }).join('') +
        '</div>' +
        '<p class="scratch-hint" id="scratchHint">' + esc(T.scratchHint) + '</p>' +
        '<p class="revealed" id="revealed">' + esc(dateLine + (timeLine ? (UR ? '، ' : ' · ') + timeLine : '')) + '</p>' +
      '</section>';

    var unitHTML = function (k, label) {
      return '<div class="u"><svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="46"/><circle class="bar" data-k="' + k + '" cx="50" cy="50" r="46" stroke-dasharray="289" stroke-dashoffset="289"/></svg>' +
        '<div class="in-ring"><span class="num" data-k="' + k + '">--</span><span class="lbl">' + esc(label) + '</span></div></div>';
    };
    var countdown =
      '<section class="s band">' + edge('top', 'var(--paper)') +
        '<h2 class="s-title rv">' + esc(T.cdTitle) + '</h2>' +
        '<p class="s-sub rv">' + esc(T.cdSub) + '</p>' +
        '<div class="cd rv" id="cd">' + unitHTML('d', T.units[0]) + unitHTML('h', T.units[1]) + unitHTML('m', T.units[2]) + unitHTML('s', T.units[3]) + '</div>' +
        '<p class="cd-done" id="cdDone" hidden></p>' +
        edge('bottom', 'var(--paper)') +
      '</section>';

    var person = function (p) {
      return '<p class="person rv"><span class="n">' + esc(UR ? p.ur : p.en) + '</span>' +
        (UR ? '' : '<span class="full caps">' + esc(p.full) + '</span>') +
        '<span class="parent">' + esc(UR ? p.urParent : p.parent) + '</span></p>';
    };
    var couple =
      '<section class="s paper paper-tex">' + corner('tl', 81) + corner('br', 82) +
        '<h2 class="s-title rv">' + esc(T.blessing) + '</h2>' + ornament() +
        '<p class="s-sub rv">' + esc(UR ? E.inviteUr : E.inviteEn) + '</p>' +
        person(P.groom) + '<p class="with rv">' + esc(T.with) + '</p>' + person(P.bride) +
      '</section>';

    var items = [
      [ICON.date, T.date, dateLine],
      [ICON.time, T.time, timeLine || (UR ? 'جلد بتایا جائے گا' : 'To be announced')]
    ];
    if (V) items.push([ICON.place, T.venue, (V.name ? (UR ? V.nameUr || V.name : V.name) + (UR ? '، ' : ', ') : '') + (UR ? V.ur : V.en)]);
    var details =
      '<section class="s paper paper-tex">' + corner('tr', 91) +
        '<h2 class="s-title rv">' + esc(T.details) + '</h2>' + ornament() +
        '<ul class="timeline">' + items.map(function (it) {
          return '<li class="rv"><span class="ic">' + it[0] + '</span><span><span class="k caps">' + esc(it[1]) + '</span><span class="v">' + esc(it[2]) + '</span></span></li>';
        }).join('') + '</ul>' +
      '</section>';

    var venue = '';
    if (V) {
      venue =
        '<section class="s paper paper-tex">' + corner('tl', 101) +
          '<h2 class="s-title rv">' + esc(T.location) + '</h2>' + ornament() +
          '<svg class="venue-art rv" viewBox="0 0 300 150" aria-hidden="true">' + palace('draw') + '</svg>' +
          '<p class="venue-name rv">' + esc(V.name ? (UR ? V.nameUr || V.name : V.name) : (UR ? V.ur : V.en)) + '</p>' +
          (V.name ? '<p class="s-sub rv">' + esc(UR ? V.ur : V.en) + '</p>' : '') +
          '<div class="map rv"><iframe title="' + esc(T.location) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(V.query) + '&z=12&output=embed"></iframe></div>' +
          '<a class="btn rv" href="' + esc(V.map) + '" target="_blank" rel="noopener">' + ICON.go + '<span>' + esc(T.maps) + '</span></a>' +
        '</section>';
    }

    var closing =
      '<section class="s band">' + edge('top', 'var(--paper)') +
        '<h2 class="s-title rv">' + esc(T.hosts) + '</h2>' +
        HOSTS.map(function (h) { return '<p class="host rv">' + esc(UR ? h.ur : h.en) + '</p>'; }).join('') +
        '<p class="dua rv" style="color:inherit;opacity:.85">' + esc(T.dua) + '</p>' +
        '<span class="end-seal rv">' + sealSVG() + '</span>' +
        '<p class="signoff rv" style="color:inherit">' + esc(T.couple) + '</p>' +
      '</section>';

    document.getElementById('app').innerHTML =
      defsSVG(TEX) + envelope +
      '<main class="stage" id="stage">' + cover + scratch + countdown + couple + details + venue + closing + '</main>' +
      '<canvas id="fx" aria-hidden="true"></canvas>';
  }

  function toUr(s) { return String(s).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }

  /* ---------------- cover sizing ---------------- */

  function drawCover() {
    var cover = document.getElementById('cover');
    var w = cover.clientWidth, h = cover.clientHeight;
    var H = Math.max(700, Math.round(W * h / w));
    var scale = w / W;
    if (W * h / w < 700) scale = h / 700;  // very wide screens: the drawing is cropped at the sides
    cover.style.setProperty('--u', scale + 'px');
    document.getElementById('sceneWrap').innerHTML = coverScene(H);
  }

  /* ---------------- effects: petals, sparkles, lights, fireworks ---------------- */

  var FX = (function () {
    var cv, ctx, w, h, parts = [], last = 0, running = false, ambientOn = false, timers = {}, R = Math.random;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var COLORS = {
      mehndi: ['#f39a1e', '#ffc531', '#e4621a', '#ffd76b', '#f6b33c'],
      barat: ['#b81f38', '#d4374f', '#8e1427', '#e98a98', '#c62d46'],
      walima: ['#f2b6bf', '#f7cfd2', '#e8a0ab', '#fff0ee', '#f3c2b4']
    };
    var GOLD = ['#f6d98a', '#e9c46a', '#fff2c8', '#c99a3e'];
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function resize() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth || window.innerWidth; h = window.innerHeight;
      cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    function petal(x, y, vx, vy) {
      parts.push({ k: 'p', x: x, y: y, vx: vx, vy: vy, r: 5 + R() * 6, rot: R() * 6.3, vr: (R() - .5) * 3, sw: R() * 6.3, c: pick(COLORS[C.theme]), life: 0, max: 30 });
    }
    function sparkle(x, y, max) { parts.push({ k: 's', x: x, y: y, life: 0, max: max || .8 + R() * 1.4, r: 2 + R() * 3.5, c: pick(GOLD) }); }
    function bokeh() { parts.push({ k: 'b', x: R() * w, y: h + 30, vy: -(12 + R() * 22), vx: (R() - .5) * 8, r: 6 + R() * 20, a: .12 + R() * .22, c: R() < .5 ? '255,228,200' : '255,206,214', life: 0, max: 60 }); }
    function confetti(x, y, vx, vy, cols) { parts.push({ k: 'c', x: x, y: y, vx: vx, vy: vy, w: 4 + R() * 5, h: 6 + R() * 6, rot: R() * 6.3, vr: (R() - .5) * 12, c: pick(cols), life: 0, max: 4 }); }
    function rocket(x, ty) { parts.push({ k: 'r', x: x, y: h + 10, vy: -(h - ty) * 1.25, ty: ty, c: pick(GOLD.concat(['#ff8fa3', '#ffd1dc'])), life: 0, max: 3 }); }
    function explode(x, y, c) {
      var n = 46;
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2, sp = 70 + R() * 90;
        parts.push({ k: 'e', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: R() < .3 ? '#fff6dc' : c, life: 0, max: 1.3 + R() * .6 });
      }
    }
    function count(k) { var n = 0; for (var i = 0; i < parts.length; i++) if (parts[i].k === k) n++; return n; }

    function ambient(dt) {
      var t = C.theme;
      function every(name, ms, fn) { timers[name] = (timers[name] || 0) + dt * 1000; if (timers[name] > ms) { timers[name] = 0; fn(); } }
      if (t === 'mehndi') every('p', 520, function () { if (count('p') < 30) petal(R() * w, -20, (R() - .5) * 20, 30 + R() * 30); });
      if (t === 'barat') {
        every('p', 800, function () { if (count('p') < 20) petal(R() * w, -20, (R() - .5) * 20, 34 + R() * 28); });
        every('s', 260, function () { if (count('s') < 26) sparkle(R() * w, R() * h); });
        every('fw', 9000, function () { if (window.scrollY < h * .6) { rocket(w * (.25 + R() * .5), h * (.12 + R() * .15)); } });
      }
      if (t === 'walima') {
        every('b', 520, function () { if (count('b') < 22) bokeh(); });
        every('p', 1500, function () { if (count('p') < 10) petal(R() * w, -20, (R() - .5) * 16, 26 + R() * 22); });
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
          p.sw += dt * 2.2; p.x += (p.vx + Math.sin(p.sw) * 18) * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          p.vx *= .99; if (p.vy < 40) p.vy += 30 * dt;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .55 + .45 * Math.abs(Math.sin(p.sw)));
          ctx.globalAlpha = .88; ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .62, 0, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = .35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-p.r * .25, -p.r * .15, p.r * .45, p.r * .22, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          if (p.y > h + 30 || p.life > p.max) parts.splice(i, 1);
        } else if (p.k === 's') {
          var q = p.life / p.max, a = Math.sin(q * Math.PI);
          ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha = a; ctx.fillStyle = p.c;
          var r = p.r * (.6 + a * .6);
          ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.lineTo(r * .35, -r * .35); ctx.lineTo(r * 2, 0); ctx.lineTo(r * .35, r * .35);
          ctx.lineTo(0, r * 2); ctx.lineTo(-r * .35, r * .35); ctx.lineTo(-r * 2, 0); ctx.lineTo(-r * .35, -r * .35); ctx.closePath(); ctx.fill();
          ctx.restore();
          if (q >= 1) parts.splice(i, 1);
        } else if (p.k === 'b') {
          p.y += p.vy * dt; p.x += p.vx * dt;
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          var fade = Math.min(1, p.life / 2);
          g.addColorStop(0, 'rgba(' + p.c + ',' + (p.a * fade) + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          if (p.y < -40 || p.life > p.max) parts.splice(i, 1);
        } else if (p.k === 'c') {
          p.vy += 260 * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
          ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.rot * 2)), p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + .5); ctx.restore();
          if (p.life > p.max || p.y > h + 30) parts.splice(i, 1);
        } else if (p.k === 'r') {
          p.y += p.vy * dt; p.vy *= .985;
          ctx.fillStyle = p.c; ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = .4; ctx.fillRect(p.x - .7, p.y, 1.4, 16); ctx.globalAlpha = 1;
          if (p.y <= p.ty || p.life > p.max) { explode(p.x, p.y, p.c); parts.splice(i, 1); }
        } else if (p.k === 'e') {
          p.vy += 60 * dt; p.vx *= .97; p.vy *= .97; p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.globalAlpha = Math.max(0, 1 - p.life / p.max); ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          if (p.life > p.max) parts.splice(i, 1);
        }
      }
      requestAnimationFrame(step);
    }

    return {
      init: function () {
        cv = document.getElementById('fx'); ctx = cv.getContext('2d'); resize();
        window.addEventListener('resize', resize);
        if (reduced) return;
        running = true; requestAnimationFrame(step);
      },
      ambient: function () { ambientOn = !reduced; },
      burst: function (x, y, big) {
        if (reduced) return;
        x -= cv.getBoundingClientRect().left;
        var t = C.theme, n = big ? 70 : 26, i, a, sp;
        for (i = 0; i < n; i++) {
          a = -Math.PI / 2 + (R() - .5) * Math.PI * 1.6; sp = (big ? 220 : 140) + R() * (big ? 260 : 120);
          if (t === 'barat') confetti(x, y, Math.cos(a) * sp, Math.sin(a) * sp, GOLD.concat(COLORS.barat));
          else petal(x, y, Math.cos(a) * sp * .8, Math.sin(a) * sp * .8);
        }
        for (i = 0; i < (big ? 24 : 10); i++) sparkle(x + (R() - .5) * 160, y + (R() - .5) * 160, .6 + R() * .8);
        if (t === 'barat' && big) {
          [[.3, .18, 300], [.7, .14, 900], [.5, .1, 1500], [.2, .22, 2300], [.8, .2, 2900]].forEach(function (f) {
            setTimeout(function () { rocket(w * f[0], h * f[1]); }, f[2]);
          });
        }
      }
    };
  })();

  /* ---------------- behaviour ---------------- */

  function openEnvelope() {
    var env = document.getElementById('env');
    if (!env || env.classList.contains('opening')) return;
    var seal = document.getElementById('wax').getBoundingClientRect();
    env.classList.add('opening');
    FX.burst(seal.left + seal.width / 2, seal.top + seal.height / 2, true);
    setTimeout(function () { env.classList.add('flap-open'); }, 250);
    setTimeout(function () {
      env.classList.add('part');
      document.getElementById('cover').classList.add('show');
      FX.ambient();
    }, 1150);
    setTimeout(function () {
      env.remove();
      document.body.classList.remove('locked');
    }, 2400);
  }

  function startScratch() {
    var hearts = document.querySelectorAll('#scratch .heart'), done = 0;
    hearts.forEach(function (el) {
      var cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), d = Math.min(window.devicePixelRatio || 1, 2);
      var w = el.clientWidth, h = el.clientHeight, finished = false, moves = 0, drawing = false, lx = 0, ly = 0;
      cv.width = w * d; cv.height = h * d; ctx.scale(d, d);
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#b8862b'); g.addColorStop(.25, '#f7e2a0'); g.addColorStop(.5, '#c9973a'); g.addColorStop(.75, '#fff1c4'); g.addColorStop(1, '#a87a26');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 160; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * .5) + ')'; ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2); }
      ctx.fillStyle = 'rgba(110,70,10,.5)'; ctx.font = '18px serif'; ctx.textAlign = 'center'; ctx.fillText('✦', w / 2, h / 2 + 2);
      function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      function scratchTo(x, y) {
        ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 26; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
        lx = x; ly = y;
        if (++moves % 6 === 0) check();
      }
      function check() {
        var data = ctx.getImageData(0, 0, cv.width, cv.height).data, clear = 0, total = 0;
        for (var i = 3; i < data.length; i += 4 * 16) { total++; if (data[i] < 40) clear++; }
        if (!finished && clear / total > .5) {
          finished = true; cv.classList.add('done');
          var r = el.getBoundingClientRect();
          FX.burst(r.left + r.width / 2, r.top + r.height / 2, false);
          if (++done === hearts.length) {
            document.getElementById('revealed').classList.add('on');
            document.getElementById('scratchHint').style.visibility = 'hidden';
            setTimeout(function () { var row = document.getElementById('scratch').getBoundingClientRect(); FX.burst(row.left + row.width / 2, row.top, true); }, 350);
          }
        }
      }
      cv.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); lx = p[0]; ly = p[1]; scratchTo(p[0] + .1, p[1]); cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', function (e) { if (drawing) { var p = pos(e); scratchTo(p[0], p[1]); } });
      ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drawing = false; check(); }); });
    });
  }

  function startCountdown() {
    var target = new Date(C.time ? C.time.iso : C.dateIso + 'T00:00:00+05:00').getTime();
    var end = new Date(C.dateIso + 'T23:59:59+05:00').getTime();
    var box = document.getElementById('cd'), done = document.getElementById('cdDone'), nums = {}, bars = {};
    box.querySelectorAll('.num').forEach(function (n) { nums[n.getAttribute('data-k')] = n; });
    box.querySelectorAll('.bar').forEach(function (n) { bars[n.getAttribute('data-k')] = n; });
    var startDays = Math.max(1, Math.ceil((target - Date.now()) / 86400000));
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function show(k, v, frac) { nums[k].textContent = UR ? toUr(v) : v; bars[k].style.strokeDashoffset = (289 * (1 - frac)).toFixed(1); }
    function tick() {
      var now = Date.now(), left = target - now;
      if (left <= 0) {
        box.hidden = true; done.hidden = false;
        done.textContent = now <= end ? T.today : T.thanks;
        return;
      }
      var s = Math.floor(left / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      show('d', dd, dd / startDays); show('h', pad(hh), hh / 24); show('m', pad(mm), mm / 60); show('s', pad(ss), ss / 60);
      setTimeout(tick, 1000 - (now % 1000));
    }
    tick();
  }

  function startReveal() {
    var items = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .2 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- start ---------------- */

  var TEX = paperTexture();
  window.CardArt = { defs: defsSVG, cluster: cluster, clusterSVG: clusterSVG, seal: sealSVG, tex: TEX };
  if (window.CARD_ART_ONLY) return;

  document.documentElement.setAttribute('data-theme', C.theme);
  var root = document.documentElement.style;
  root.setProperty('--tex-img', 'url(' + TEX + ')');
  root.setProperty('--emboss', embossTile());
  root.setProperty('--heart', HEART);

  build();
  var ch = /[?&]ch=(\d+)/.exec(location.search);  // test pictures only: cover at a phone's height
  if (ch) document.getElementById('cover').style.height = ch[1] + 'px';
  drawCover();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(drawCover, 200); });
  FX.init();
  document.body.classList.add('locked');
  document.getElementById('wax').addEventListener('click', openEnvelope);
  document.getElementById('env').addEventListener('click', openEnvelope);
  startCountdown();
  startReveal();
  startScratch();

  // ?open skips the envelope (for checking pages and making preview pictures)
  if (/[?&]open\b/.test(location.search)) {
    document.getElementById('env').remove();
    document.body.classList.remove('locked');
    document.getElementById('cover').classList.add('show');
    if (/[?&]all\b/.test(location.search)) document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    FX.ambient();
  }
})();
