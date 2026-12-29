"""Writes the six invitation pages (Mehndi, Barat, Walima; English and Urdu) from one template.

English: mehndi/, barat/, walima/      Urdu: mehndi-urdu/, barat-urdu/, walima-urdu/
Change event details (times, venues) here, then run:  python tools/make_pages.py
"""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Where the cards are online; the WhatsApp preview picture must be a full address.
BASE = "https://abmanan1994.github.io/ahmad-bushra"

FONTS = ("https://fonts.googleapis.com/css2?family=Amiri&family=Cinzel:wght@500;600"
         "&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Pinyon+Script"
         "&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap")

T12 = {"en": "12:00 PM", "ur": "دوپہر بارہ بجے"}
T1 = {"en": "1:00 PM", "ur": "دوپہر ایک بجے"}
FROM12 = {"en": "From 12:00 PM", "ur": "دوپہر بارہ بجے سے"}

EVENTS = {
    "mehndi": {
        "theme": "mehndi", "themeColor": "#2f3a26", "music": "mehndi.m4a", "hours": 4,
        "event": {"en": "Mehndi", "ur": "مہندی", "kicker": "The Henna Night", "kickerUr": "رسمِ حنا"},
        "names": {"en": "Ahmad, Iram & Ayesha", "ur": "احمد، ارم اور عائشہ"},  # Bushra's Mehndi is at her own home
        "welcome": {"en": "With joy in our hearts, we invite you to the Mehndi of Ahmad, Iram and Ayesha, an evening of henna, songs and love.",
                    "ur": "دلوں میں خوشی لیے ہم آپ کو احمد، ارم اور عائشہ کی مہندی میں مدعو کرتے ہیں، مہندی، گیتوں اور محبت بھری ایک شام۔"},
        "dateIso": "2027-03-17", "dayEn": "Wednesday", "dayUr": "بدھ", "dateEn": "17 March 2027", "dateUr": "۱۷ مارچ ۲۰۲۷",
        "time": {"iso": "2027-03-17T20:00:00+05:00"}, "coverTime": {"en": "8:00 PM", "ur": "رات آٹھ بجے"},
        "program": [{"t": {"en": "8:00 PM", "ur": "رات آٹھ بجے"}, "e": {"en": "Mehndi Starts", "ur": "مہندی کا آغاز"}},
                    {"t": {"en": "8:30 PM", "ur": "رات ساڑھے آٹھ بجے"}, "e": {"en": "Mehndi Ceremony", "ur": "رسمِ مہندی"}},
                    {"t": {"en": "9:00 PM", "ur": "رات نو بجے"}, "e": {"en": "Songs & Dance", "ur": "گیت اور رقص"}}],
        "venue": None,  # the Mehndi card has no venue
    },
    "barat": {
        "theme": "barat", "themeColor": "#4a2c30", "music": "barat.m4a", "hours": 5,
        "event": {"en": "Barat", "ur": "بارات", "kicker": "The Wedding Day", "kickerUr": "شادی کا دن"},
        "welcome": {"en": "With the blessings of Allah, we request the honour of your presence at the Barat of Ahmad and Bushra, as they begin their journey together in faith and love.",
                    "ur": "اللہ تعالیٰ کے فضل و کرم سے احمد اور بشریٰ کی بارات میں آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی، جب وہ ایمان اور محبت کے ساتھ اپنے نئے سفر کا آغاز کر رہے ہیں۔"},
        "dateIso": "2027-03-18", "dayEn": "Thursday", "dayUr": "جمعرات", "dateEn": "18 March 2027", "dateUr": "۱۸ مارچ ۲۰۲۷",
        "time": {"iso": "2027-03-18T12:00:00+05:00"}, "coverTime": FROM12,
        "program": [{"t": T12, "e": {"en": "Sehra Bandi", "ur": "سہرا بندی"}},
                    {"t": {"en": "1:30 PM", "ur": "دوپہر ڈیڑھ بجے"}, "e": {"en": "Barat Departure", "ur": "بارات کی روانگی"}},
                    {"t": {"en": "2:00 PM", "ur": "دوپہر دو بجے"}, "e": {"en": "Nikkah", "ur": "نکاح"}}],
        "venue": {"name": None, "nameUr": None, "en": "Bahawalnagar", "ur": "بہاولنگر",
                  "query": "Bahawalnagar, Punjab, Pakistan",
                  "map": "https://www.google.com/maps/search/?api=1&query=Bahawalnagar"},
    },
    "walima": {
        "theme": "walima", "themeColor": "#1f2a3f", "music": "walima.m4a", "hours": 4,
        "event": {"en": "Walima", "ur": "ولیمہ", "kicker": "The Wedding Reception", "kickerUr": "شادی کی خوشی میں"},
        "welcome": {"en": "With grateful hearts, we invite you to the Walima of Ahmad and Bushra, and to the weddings of Iram and Ayesha.",
                    "ur": "شکر گزار دلوں کے ساتھ ہم آپ کو احمد اور بشریٰ کے ولیمے اور ارم اور عائشہ کی شادی کی تقریب میں مدعو کرتے ہیں۔"},
        "dateIso": "2027-03-19", "dayEn": "Friday", "dayUr": "جمعہ", "dateEn": "19 March 2027", "dateUr": "۱۹ مارچ ۲۰۲۷",
        "time": {"iso": "2027-03-19T12:00:00+05:00"}, "coverTime": FROM12,
        "program": [{"t": T12, "e": {"en": "Guest Arrival", "ur": "مہمانوں کی آمد"}},
                    {"t": T1, "e": {"en": "Barat Arrival", "ur": "بارات کی آمد"}, "note": {"en": "Iram & Ayesha", "ur": "ارم اور عائشہ"}},
                    {"t": {"en": "1:30 PM", "ur": "دوپہر ڈیڑھ بجے"}, "e": {"en": "Nikkah Ceremony", "ur": "تقریبِ نکاح"}},
                    {"t": {"en": "2:00 PM", "ur": "دوپہر دو بجے"}, "e": {"en": "Lunch", "ur": "ظہرانہ"}}],
        "venue": {"name": None, "nameUr": None, "en": "Dunga Bunga", "ur": "ڈونگہ بونگہ",
                  "query": "Dunga Bunga, Punjab, Pakistan",
                  "map": "https://www.google.com/maps/search/?api=1&query=Dunga+Bunga"},
    },
}

PAGE = """<!DOCTYPE html>
<html lang="{lang}" dir="{dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="{themeColor}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{base}/{slug}/preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="{base}/{slug}/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{fonts}">
<link rel="stylesheet" href="{up}assets/card.css?v={ver}">
</head>
<body>
<div id="app"></div>
<script>window.CARD = {card};</script>
<script src="{up}assets/card.js?v={ver}"></script>
</body>
</html>
"""

import hashlib
# a new version number whenever the style or script changes, so phones do not keep an old copy
VER = hashlib.md5((ROOT / "assets/card.css").read_bytes() + (ROOT / "assets/card.js").read_bytes()).hexdigest()[:8]

# a third Mehndi design: the same card with the rangoli filled in light colours
EVENTS["mehndi-rangoli"] = dict(EVENTS["mehndi"], rangoli=True)
# round 5: three new designs (kind = which event; theme = which design)
EVENTS["mehndi-mela"] = dict(EVENTS["mehndi"], theme="mela", kind="mehndi", rangoli=True, themeColor="#3a2414")
EVENTS["barat-royal"] = dict(EVENTS["barat"], theme="royal", kind="barat", themeColor="#3a0a10")
EVENTS["walima-ivory"] = dict(EVENTS["walima"], theme="ivory", kind="walima", themeColor="#2e2a22")
# round 7: the picked Walima, the blue-ink design, now on the main engine (two folders deep)
EVENTS["classic/walima"] = dict(EVENTS["walima"], theme="ink", kind="walima", themeColor="#1f2a3f")

for key, card in EVENTS.items():
    for lang in ("en", "ur"):
        e, t = card["event"], card["coverTime"]
        if lang == "en":
            slug, other = key, key + "-urdu"
            title = f"{e['en']} · {card.get('names', {}).get('en', 'Ahmad & Bushra')} · {card['dateEn']}"
            desc = f"You are invited · {card['dayEn']}, {card['dateEn']}, {t['en']}"
        else:
            slug, other = key + "-urdu", key
            title = f"{e['ur']} · {card.get('names', {}).get('ur', 'احمد و بشریٰ')} · {card['dateUr']}"
            desc = f"آپ مدعو ہیں · {card['dayUr']}، {card['dateUr']}، {t['ur']}"
        up = "../" * (slug.count("/") + 1)
        data = dict(card, lang=lang, other=other, root=up)
        out = ROOT / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(PAGE.format(
            lang=lang, dir="rtl" if lang == "ur" else "ltr",
            title=html.escape(title), desc=html.escape(desc), themeColor=card["themeColor"],
            base=BASE, slug=slug, fonts=html.escape(FONTS), ver=VER, up=up,
            card=json.dumps(data, ensure_ascii=False).replace("</", "<\\/"),
        ), encoding="utf-8")
        print("wrote", out.relative_to(ROOT))
