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

EVENTS = {
    "mehndi": {
        "theme": "mehndi", "themeColor": "#0d2416",
        "event": {
            "en": "Mehndi", "ur": "مہندی", "kicker": "The Henna Night", "kickerUr": "رسمِ حنا",
            "inviteEn": "We request the pleasure of your company at the Mehndi of",
            "inviteUr": "تقریبِ مہندی میں آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی",
        },
        "dateIso": "2027-03-18", "dayEn": "Thursday", "dayUr": "جمعرات",
        "dateEn": "18 March 2027", "dateUr": "۱۸ مارچ ۲۰۲۷",
        "dayNum": "18", "monthEn": "March", "monthUr": "مارچ", "year": "2027", "yearUr": "۲۰۲۷",
        "time": {"en": "8:00 PM", "ur": "رات آٹھ بجے", "iso": "2027-03-18T20:00:00+05:00"},
        "venue": None,  # the Mehndi card has no venue
    },
    "barat": {
        "theme": "barat", "themeColor": "#2a050c",
        "event": {
            "en": "Barat", "ur": "بارات", "kicker": "The Wedding Day", "kickerUr": "شادی کا دن",
            "inviteEn": "We request the honour of your presence at the Barat of",
            "inviteUr": "بارات کی تقریب میں آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی",
        },
        "dateIso": "2027-03-19", "dayEn": "Friday", "dayUr": "جمعہ",
        "dateEn": "19 March 2027", "dateUr": "۱۹ مارچ ۲۰۲۷",
        "dayNum": "19", "monthEn": "March", "monthUr": "مارچ", "year": "2027", "yearUr": "۲۰۲۷",
        "time": {"en": "1:00 PM", "ur": "دوپہر ایک بجے", "iso": "2027-03-19T13:00:00+05:00"},
        "venue": {"name": None, "nameUr": None, "en": "Bahawalnagar", "ur": "بہاولنگر",
                  "query": "Bahawalnagar, Punjab, Pakistan",
                  "map": "https://www.google.com/maps/search/?api=1&query=Bahawalnagar"},
    },
    "walima": {
        "theme": "walima", "themeColor": "#3b2a2d",
        "event": {
            "en": "Walima", "ur": "ولیمہ", "kicker": "The Wedding Reception", "kickerUr": "شادی کی خوشی میں",
            "inviteEn": "We request the pleasure of your company at the Walima of",
            "inviteUr": "دعوتِ ولیمہ میں آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی",
        },
        "dateIso": "2027-03-20", "dayEn": "Saturday", "dayUr": "ہفتہ",
        "dateEn": "20 March 2027", "dateUr": "۲۰ مارچ ۲۰۲۷",
        "dayNum": "20", "monthEn": "March", "monthUr": "مارچ", "year": "2027", "yearUr": "۲۰۲۷",
        "time": {"en": "1:00 PM", "ur": "دوپہر ایک بجے", "iso": "2027-03-20T13:00:00+05:00"},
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
<link rel="stylesheet" href="../assets/card.css">
</head>
<body>
<div id="app"></div>
<script>window.CARD = {card};</script>
<script src="../assets/card.js"></script>
</body>
</html>
"""

for key, card in EVENTS.items():
    for lang in ("en", "ur"):
        e, t = card["event"], card["time"]
        if lang == "en":
            slug = key
            title = f"{e['en']} · Ahmad & Bushra · {card['dateEn']}"
            desc = f"You are invited · {card['dayEn']}, {card['dateEn']}" + (f", {t['en']}" if t else "")
        else:
            slug = key + "-urdu"
            title = f"{e['ur']} · احمد و بشریٰ · {card['dateUr']}"
            desc = f"آپ مدعو ہیں · {card['dayUr']}، {card['dateUr']}" + (f"، {t['ur']}" if t else "")
        data = dict(card, lang=lang)
        out = ROOT / slug / "index.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(PAGE.format(
            lang=lang, dir="rtl" if lang == "ur" else "ltr",
            title=html.escape(title), desc=html.escape(desc), themeColor=card["themeColor"],
            base=BASE, slug=slug, fonts=html.escape(FONTS),
            card=json.dumps(data, ensure_ascii=False).replace("</", "<\\/"),
        ), encoding="utf-8")
        print("wrote", out.relative_to(ROOT))
