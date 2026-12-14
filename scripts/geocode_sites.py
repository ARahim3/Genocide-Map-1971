#!/usr/bin/env python3
"""
Reusable, spatially-verified geocoder for `data/sites.json`.

Resolution order for each site:
  1. Human/archival verified coordinates in `data/curated-overrides.json` (never overwritten).
  2. OpenStreetMap Photon lookups (optional Nominatim fallback) constrained to the site's
     official District bounding box. A hit is kept only if it lies inside the site's own
     Upazila polygon and passes `evaluate_hit`: every distinctive word must belong to the
     site (in any Bangla/Latin spelling), the facility type must agree, and landmarks named
     only as references, connector roads and river lines never count as the site.
     Regression cases: scripts/test_geocode_rules.py.
  3. Clean fallback to the official HDX ADM3 headquarters or interior centroid
     with honest `precision: "upazila"`.

Every output coordinate is mathematically verified via pure-Python ray-casting
point-in-polygon against the official HDX District (ADM2) and Upazila / City
Corporation (ADM3) polygons.

Zero third-party dependencies (Python 3 standard library only).
"""

from __future__ import annotations

import argparse
import json
import math
import re
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

USER_AGENT = "GenocideMap1971-Geocoder/1.1 (https://github.com/ARahim3/Genocide-Map-1971)"

# OSM commercial/irrelevant noise values to reject unless explicitly matching site
NOISE_OSM_KEYS = {"shop"}
NOISE_OSM_VALUES = {
    "atm", "bank", "cafe", "internet_cafe", "fast_food", "restaurant",
    "supermarket", "convenience", "clothes", "mobile_phone", "electronics",
    "pharmacy", "car_repair", "car", "motorcycle", "fuel", "lawyer",
    "travel_agency", "telecom", "hairdresser", "beauty", "bakery",
    "confectionery", "jewelry", "hardware", "furniture", "optician",
    "veterinary", "post_office",
}
NOISE_NAME_RE = re.compile(
    r"\b(bank|atm|telecom|teletalk|internet cafe|auto mobiles?|automobile|sweets|"
    r"barristers?|advocates?|variety store|goods store|tea store|oil pump|"
    r"plan international|scouts|brta|road transport authority|livestock|veterinary|"
    r"fisheries|পোস্ট অফিস|টেলিটক|প্রাণিসম্পদ|মৎস্য অফিস|সার গুদাম|প্রাইম ব্যাংক|এটিএম|"
    r"মিষ্টি|ফল ভান্ডার|চক্ষু হাসপাতাল|ব্যাপটিস্ট চার্চ|ইন্টারনেট ক্যাফে|ওয়েলফেয়ার)\b",
    re.IGNORECASE,
)

# Generic words that MUST NOT alone validate a geocoder hit
GENERIC_EN = {
    "killing", "field", "mass", "grave", "massacre", "boddhobhumi", "badhyabhumi",
    "memorial", "shaheed", "shahid", "upazila", "thana", "district", "sadar",
    "division", "bangladesh", "area", "various", "locations", "near", "behind",
    "under", "banks", "bank", "beside", "adjacent", "inside", "outside", "around",
    "surroundings", "slightly", "south", "north", "east", "west", "central",
    "center", "old", "new", "notun", "puratan", "main", "largest", "one", "the",
    "of", "in", "and", "on", "to", "from", "at", "a", "an", "city", "town",
    "suburb", "union", "village", "para", "ward", "currently", "office", "pits",
    "ground", "bodies", "burned", "boilers", "guards", "killed", "people",
    "road", "rd", "street", "highway", "bridge", "br", "bazar", "bazaar",
    "market", "hat", "haat", "school", "college", "university", "madrasa", "hospital",
    "clinic", "mosque", "masjid", "temple", "mandir", "mazar", "church",
    "graveyard", "crematorium", "colony", "estate", "housing", "line", "station",
    "junction", "rail", "railway", "bus", "stop", "stand", "ghat", "ferry",
    "launch", "steamer", "river", "khal", "canal", "bil", "beel", "char", "lake",
    "pond", "dighi", "hill", "park", "garden", "tea", "bagan", "stadium", "jail",
    "prison", "court", "judge", "police", "cantonment", "camp", "hostel", "hall",
    "house", "bari", "home", "rest", "circuit", "dakbangla", "mill", "mills",
    "jute", "sugar", "rice", "factory", "workshop", "depot", "warehouse",
    "airport", "silo", "tower", "tank", "water", "power", "board", "wapda",
    "pti", "food", "post", "store", "shop", "center", "centre", "complex",
    "gate", "mor", "more", "circle", "square", "chowrasta", "point", "model",
    "pilot", "government", "govt", "primary", "high", "girls", "boys", "degree",
    "technical", "institute", "building", "campus", "playground", "kitchen",
    "alley", "well", "tree", "border", "island", "sandbar", "cinema",
    "telephone", "exchange", "custom", "forest", "municipal", "cement", "dairy",
    "farm", "aluminum", "cigarette", "newsprint", "locoshed", "signal",
    "quarter", "quarters", "bahini", "pargana", "parishad", "corporation",
    "nursery", "agro", "bhuiyan", "chowdhury", "sarkar", "sardar", "bepari",
    "mandal", "mondol", "patwari", "majumdar", "howlader", "khan", "mia", "ali",
    "lines", "cda", "bangladesh", "complex", "bhaban", "foot", "former", "front",
    "grounds", "nearby", "now", "opposite", "compound", "residential",
}

GENERIC_BN = {
    "সড়ক", "মহাসড়ক", "রোড", "সেতু", "ব্রিজ", "পুল", "বাজার", "হাট", "মার্কেট",
    "স্কুল", "বিদ্যালয়", "কলেজ", "বিশ্ববিদ্যালয়", "মাদ্রাসা", "হাসপাতাল", "মসজিদ", "মন্দির",
    "মাজার", "কবরস্থান", "শ্মশান", "শ্মশানঘাট", "পাড়া", "গ্রাম", "ইউনিয়ন",
    "ওয়ার্ড", "শহর", "এলাকা", "শহরতলী", "কলোনি", "আবাসিক", "লাইন", "অফিস",
    "দপ্তর", "স্টেশন", "ষ্টেশন", "জংশন", "রেল", "রেলওয়ে", "বাস", "স্টপ", "ঘাট",
    "খেয়াঘাট", "ফেরিঘাট", "লঞ্চঘাট", "নদী", "নদীর", "নদ", "নদের", "খাল", "বিল",
    "চর", "লেক", "পুকুর", "দিঘি", "পাহাড়", "পার্ক", "বাগান", "মাঠ", "স্টেডিয়াম",
    "জেলখানা", "কারাগার", "কোর্ট", "জজকোর্ট", "পুলিশ", "থানা", "সেনানিবাস",
    "ক্যান্টনমেন্ট", "ক্যাম্প", "হোস্টেল", "ছাত্রাবাস", "হল", "বাড়ি", "হাউজ",
    "হাউস", "ডাকবাংলো", "মিল", "কারখানা", "ফ্যাক্টরি", "ডিপো", "গুদাম",
    "মালগুদাম", "বিমানবন্দর", "সাইলো", "ট্যাঙ্ক", "পানি", "ওয়াপদা", "পিটিআই",
    "পোস্ট", "ব্যাংক", "স্টোর", "দোকান", "কেন্দ্র", "গেট", "মোড়", "চৌরাস্তা",
    "চত্বর", "পুরাতন", "পুরনো", "নতুন", "দক্ষিণ", "উত্তর", "পূর্ব", "পশ্চিম",
    "কেন্দ্রীয়", "প্রধান", "মডেল", "পাইলট", "সরকারি", "প্রাথমিক", "উচ্চ",
    "বালিকা", "বালক", "ডিগ্রি", "টেকনিক্যাল", "ইনস্টিটিউট", "ভবন", "সিনেমা",
    "পৌর", "পৌরসভা", "জেলা", "উপজেলা", "সদর", "বাংলাদেশ", "বধ্যভূমি", "গণকবর",
    "গণহত্যা", "স্মৃতিসৌধ", "শহীদ", "মুক্তিযুদ্ধ", "তীরে", "পাড়", "পাড়ে", "নিচে",
    "পেছনে", "পিছনে", "সামনে", "ভেতরে", "বাইরে", "পাশে", "সংলগ্ন", "আশপাশ",
    "সিটি", "কর্পোরেশন", "মহাশ্মশান", "জুট", "সুগার", "চিনি", "সিমেন্ট",
    "নার্সারি", "খেলার", "ভূঁইয়া", "চৌধুরী", "সরকার", "সর্দার", "ব্যাপারী",
    "মণ্ডল", "মন্ডল", "পাটোয়ারী", "মজুমদার", "হাওলাদার", "খান", "মিয়া", "আলী",
    "বাড়ী", "মহানগর", "সিডিএ", "কমপ্লেক্স", "ভবন", "পাদদেশ", "নিকটবর্তী",
    "বর্তমানে", "পাশের", "সামনের", "সংলগ্ন", "প্রাঙ্গণ", "মাঠ", "পুকুরপাড়",
    "জমিদার", "মাধ্যমিক", "নির্যাতন", "কেন্দ্র", "টর্চার", "সেল",
}

# Specific facility pairs allowed to match when the site itself names that exact facility
FACILITY_RULES: list[tuple[re.Pattern[str], re.Pattern[str]]] = [
    (re.compile(r"\bjail\b|জেলখানা", re.I), re.compile(r"\b(jail|prison)\b|জেলখানা|কারাগার", re.I)),
    (re.compile(r"\bstadium\b|স্টেডিয়াম", re.I), re.compile(r"\bstadium\b|স্টেডিয়াম", re.I)),
    (re.compile(r"\btown hall\b|টাউন হল", re.I), re.compile(r"\btown hall\b|টাউন হল", re.I)),
    (re.compile(r"\bcircuit house\b|সার্কিট হাউজ", re.I), re.compile(r"\bcircuit house\b|সার্কিট হাউ", re.I)),
    (re.compile(r"\bcadet college\b|ক্যাডেট কলেজ", re.I), re.compile(r"\bcadet college\b|ক্যাডেট কলেজ", re.I)),
    (re.compile(r"\bpti\b|পিটিআই", re.I), re.compile(r"\bpti\b|primary teachers? training|পিটিআই", re.I)),
    (re.compile(r"\bsadar hospital\b|সদর হাসপাতাল", re.I), re.compile(r"\bsadar hospital\b|সদর হাসপাতাল", re.I)),
    (re.compile(r"\brailway station\b|রেল\s*স্টেশন|রেলওয়ে", re.I), re.compile(r"\brailway station\b|রেলওয়ে স্টেশন|রেল স্টেশন|রেলওয়ে ষ্টেশন", re.I)),
    (re.compile(r"\bpolice line\b|পুলিশ\s*লাইন", re.I), re.compile(r"\bpolice line\b|পুলিশ\s*লাইন", re.I)),
    (re.compile(r"\bcantonment\b|সেনানিবাস|ক্যান্টনমেন্ট", re.I), re.compile(r"\bcantonment\b|সেনানিবাস|ক্যান্টনমেন্ট", re.I)),
    (re.compile(r"\bagricultural university\b|কৃষি বিশ্ববিদ্যালয়", re.I), re.compile(r"\bagricultural university\b|কৃষি বিশ্ববিদ্যালয়", re.I)),
    (re.compile(r"\bjute mill\b|জুট মিল", re.I), re.compile(r"\bjute mills?\b|জুট মিল", re.I)),
    (re.compile(r"\bsugar mill\b|সুগার\s*মিল|চিনি কল", re.I), re.compile(r"\bsugar mills?\b|সুগার\s*মিল|চিনি কল", re.I)),
    (re.compile(r"\bcement factory\b|সিমেন্ট ফ্যাক্টরি", re.I), re.compile(r"\bcement\b|সিমেন্ট", re.I)),
    (re.compile(r"\bferry ghat\b|খেয়াঘাট", re.I), re.compile(r"\b(ferry ghat|kheya ghat)\b|খেয়া\s*ঘাট|ফেরি\s*ঘাট", re.I)),
    (re.compile(r"\bcinema hall\b|সিনেমা হল", re.I), re.compile(r"\bcinema\b|সিনেমা", re.I)),
    (re.compile(r"\bwater tank\b|পানির ট্যাঙ্ক", re.I), re.compile(r"\bwater tank\b|পানির ট্যাঙ্ক", re.I)),
    (re.compile(r"\bdairy farm\b|ডেইরি ফার্ম", re.I), re.compile(r"\bdairy farm\b|ডেইরি ফার্ম", re.I)),
    (re.compile(r"\btechnical\b|টেকনিক্যাল", re.I), re.compile(r"\btechnical\b|টেকনিক্যাল", re.I)),
    (re.compile(r"\bghat\b|ঘাট", re.I), re.compile(r"\briver ?port\b|\bferry terminal\b|\blaunch ghat\b|লঞ্চঘাট|নৌবন্দর", re.I)),
    # one-per-town facilities: "<town> Government College", bus stand, thana, dak bungalow
    (re.compile(r"\bcollege\b|কলেজ", re.I), re.compile(r"\b(government|govt\.?) college\b|সরকারি কলেজ", re.I)),
    (re.compile(r"\bbus (stand|terminal)\b|বাস\s*স্ট্যান্ড|বাসস্ট্যান্ড", re.I), re.compile(r"\bbus (stand|terminal|station)\b|বাস\s*স্ট্যান্ড|বাসস্ট্যান্ড|বাস টার্মিনাল", re.I)),
    (re.compile(r"\bthana\b|\bpolice station\b|থানা", re.I), re.compile(r"\bpolice station\b|\bthana\b|থানা", re.I)),
    (re.compile(r"\bdak ?bungalow\b|dakbangla|ডাকবাংলো", re.I), re.compile(r"\bdak ?(bungalow|banglo)\b|ডাকবাংলো", re.I)),
]


# ---------------------------------------------------------------------------
# Pure-Python geometry helpers (bbox + ray-casting point-in-polygon)
# ---------------------------------------------------------------------------

def geom_bbox(geom: dict[str, Any]) -> tuple[float, float, float, float]:
    min_x = min_y = float("inf")
    max_x = max_y = float("-inf")

    def walk(c: Any) -> None:
        nonlocal min_x, min_y, max_x, max_y
        if isinstance(c[0], (int, float)):
            x, y = c[0], c[1]
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y
        else:
            for item in c:
                walk(item)

    walk(geom["coordinates"])
    return (min_x, min_y, max_x, max_y)


def point_in_ring(lng: float, lat: float, ring: list[list[float]]) -> bool:
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, yi = ring[i][0], ring[i][1]
        xj, yj = ring[j][0], ring[j][1]
        if ((yi > lat) != (yj > lat)) and (
            lng < (xj - xi) * (lat - yi) / (yj - yi + 1e-18) + xi
        ):
            inside = not inside
        j = i
    return inside


def point_in_polygon_coords(lng: float, lat: float, rings: list[list[list[float]]]) -> bool:
    if not rings or not point_in_ring(lng, lat, rings[0]):
        return False
    for hole in rings[1:]:
        if point_in_ring(lng, lat, hole):
            return False
    return True


def point_in_geom(lng: float, lat: float, geom: dict[str, Any]) -> bool:
    gtype = geom["type"]
    coords = geom["coordinates"]
    if gtype == "Polygon":
        return point_in_polygon_coords(lng, lat, coords)
    if gtype == "MultiPolygon":
        return any(point_in_polygon_coords(lng, lat, poly) for poly in coords)
    return False


def haversine_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lng2 - lng1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(min(1.0, a)))


class SpatialIndex:
    def __init__(self, districts_gj: dict[str, Any], upazilas_gj: dict[str, Any]) -> None:
        self.districts: dict[str, tuple[tuple[float, float, float, float], dict[str, Any], dict[str, Any]]] = {}
        for f in districts_gj["features"]:
            pcode = f["properties"]["adm2Pcode"]
            self.districts[pcode] = (geom_bbox(f["geometry"]), f["geometry"], f["properties"])

        self.upazilas: dict[str, tuple[tuple[float, float, float, float], dict[str, Any], dict[str, Any]]] = {}
        self.upazilas_by_dist: dict[str, list[str]] = {}
        for f in upazilas_gj["features"]:
            pcode = f["properties"]["adm3Pcode"]
            dcode = f["properties"]["adm2Pcode"]
            self.upazilas[pcode] = (geom_bbox(f["geometry"]), f["geometry"], f["properties"])
            self.upazilas_by_dist.setdefault(dcode, []).append(pcode)

    def in_district(self, lng: float, lat: float, adm2_pcode: str) -> bool:
        bbox, geom, _ = self.districts[adm2_pcode]
        if not (bbox[0] <= lng <= bbox[2] and bbox[1] <= lat <= bbox[3]):
            return False
        return point_in_geom(lng, lat, geom)

    def in_upazila(self, lng: float, lat: float, adm3_pcode: str) -> bool:
        bbox, geom, _ = self.upazilas[adm3_pcode]
        if not (bbox[0] <= lng <= bbox[2] and bbox[1] <= lat <= bbox[3]):
            return False
        return point_in_geom(lng, lat, geom)

    def find_adm3_in_district(self, lng: float, lat: float, adm2_pcode: str) -> dict[str, Any] | None:
        for ucode in self.upazilas_by_dist.get(adm2_pcode, []):
            if self.in_upazila(lng, lat, ucode):
                return self.upazilas[ucode][2]
        return None


# ---------------------------------------------------------------------------
# Strict token & facility validation
#
# Every rule below exists because the earlier matcher produced a wrong pin that a
# human had to correct (see curated-overrides.json labels "automated match was ...").
# ---------------------------------------------------------------------------

def nfc_lower(text: str) -> str:
    return unicodedata.normalize("NFC", text).lower()


def tokenize(text: str) -> set[str]:
    return set(re.findall(r"[a-z0-9\u0980-\u09ff]{3,}", nfc_lower(text)))


# The national slogan names monuments everywhere (a "Joy Bangla Chattar" stands on many campuses),
# so it never identifies a place: "Joy Bangla Pond" must not match a university's Joy Bangla memorial.
SLOGAN_RE = re.compile(unicodedata.normalize("NFC", r"\bj(?:oy|ai|ay)\s*bangla\b|জয়\s*বাংলা"), re.I)


def name_tokens(text: str) -> set[str]:
    """tokenize() for names: slogans removed."""
    return tokenize(SLOGAN_RE.sub(" ", unicodedata.normalize("NFC", text)))


EXTRA_GENERIC_EN = {
    "land", "club", "northern", "southern", "eastern", "western", "uttar", "uttor", "dakshin", "dokkhin",
    "dakkhin", "purba", "purbo", "paschim", "poschim", "international", "limited", "ltd", "health", "branch",
    "organization", "organisation", "governmental", "non", "service", "services", "fire", "port", "main",
    "teachers", "teacher", "training", "side", "moor", "mission", "jame", "jama", "jamia", "block", "section",
    "sector", "lane", "goli", "gali", "over", "bridge", "dr", "muhammad", "mohammad", "mohammed", "md",
    "sheikh", "shaikh", "hazrat", "hajrat", "sri", "sree", "shri", "shree", "babu", "bir", "shaheed", "shahid",
    "memorial", "smriti", "soudho", "sodhou", "academic", "administrative", "cum", "dept", "department",
    "upazila", "zila", "zilla", "union", "pourashava", "municipality", "ward", "village", "para", "tola",
    "bazaar", "shop", "office", "council", "road", "rd", "street", "highway", "way",
    "academy", "adarsha", "adarsho", "authority", "badminton", "bill", "check", "chottor", "chottar", "chattar",
    "chowmohani", "chowmohoni", "chourasta", "eidgah", "idgah", "graveyeard", "graveyards", "intermediate",
    "khea", "kheya", "koborsthan", "kabarsthan", "gorsthan", "gorosthan", "gorasthan", "kabristan", "morh",
    "mosjid", "moshjid", "museum", "public", "secondary", "sports", "sport", "tinshed", "toll", "plaza", "oil",
    "plant", "minar", "link", "foundation", "boro", "choto", "chhoto", "hindu", "muslim", "jubilee", "remodeling",
    "shaheen", "torture", "cell", "battle", "martyr", "martyrs", "freedom", "fighter", "fighters", "guerrilla",
    "guerrillas", "ambush", "genocide", "site", "sites", "victim", "victims", "burial", "skull", "skulls",
    "skeleton", "skeletons", "family", "families", "workers", "labourers", "staff", "army", "razakar",
    "razakars", "albadr", "badr", "bihari", "biharis", "pakistani", "pakistan", "pak", "dak", "bungalow",
    "banglo", "airbase", "base", "ahle", "hadis", "hadith", "graves", "fields", "grounds", "killings", "massacres",
    "camps", "centres", "centers",
}
EXTRA_GENERIC_BN = {
    "জামে", "স্বাস্থ্য", "ফায়ার", "সার্ভিস", "শাখা", "ব্লক", "সেকশন", "লেন", "গলি", "মিশন", "শিল্প",
    "বাসস্ট্যান্ড", "স্ট্যান্ড", "টার্মিনাল", "ইউনিয়ন", "পরিষদ", "স্মৃতিস্তম্ভ", "স্মারক", "ভাস্কর্য",
    "শহীদ", "হযরত", "হজরত", "শাহ", "শ্রী", "বীর", "মুক্তিযোদ্ধা", "স্মৃতি", "সৌধ",
    "গোলচত্বর", "স্টাণ্ড", "স্ট্যান্ড", "মিনার", "দৃষ্টিনন্দন", "টোল", "প্লাজা", "মধ্যপাড়া", "বড়", "ছোট", "হিন্দু",
    "ট্যাংকি", "ট্যাংক", "খেয়া", "ঈদগাহ", "গোরস্তান", "গোরস্থান", "নং", "নম্বর",
    "রেলস্টেশন", "রেলসেতু", "রেলব্রিজ", "রেলপথ", "রেললাইন", "স্টিমারঘাট", "নদীতীর", "বিমানঘাঁটি", "ঘাঁটি",
    "আহলে", "হাদিস",
}

# Bangla letters that vary between sources; Latin aspirates/vowels that vary between transliterations.
BN_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")
_BN_FOLD = str.maketrans({"ী": "ি", "ূ": "ু", "ঈ": "ই", "ঊ": "উ", "ণ": "ন", "ষ": "স", "শ": "স", "ৎ": "ত",
                          "ঙ": "ং", "ৰ": "র", "ৱ": "ব", "ঁ": None, "ঃ": None, "্": None, "়": None,
                          "খ": "ক", "ঘ": "গ", "ছ": "চ", "ঝ": "জ", "ঠ": "ট", "ঢ": "ড", "থ": "ত", "ধ": "দ",
                          "ফ": "প", "ভ": "ব"})
_BN_VOWEL_SIGNS = re.compile(r"[\u09be-\u09cc\u09d7]")
_LATIN_DIGRAPHS = (("ph", "f"), ("bh", "b"), ("dh", "d"), ("th", "t"), ("kh", "k"), ("gh", "g"),
                   ("ch", "c"), ("sh", "s"), ("jh", "j"), ("zh", "j"), ("ee", "i"), ("oo", "u"), ("x", "ks"))


def is_latin(tok: str) -> bool:
    return bool(re.match(r"[a-z0-9]", tok))


def norm_token(tok: str) -> str:
    """Spelling-variant-insensitive form (Latin consonant skeleton / folded Bangla)."""
    if is_latin(tok):
        t = tok
        for a, b in _LATIN_DIGRAPHS:
            t = t.replace(a, b)
        t = t.replace("h", "").translate(str.maketrans("zqvwy", "jkboi"))
        t = t[:1] + re.sub(r"[aeiou]", "", t[1:])
        return re.sub(r"(.)\1+", r"\1", t)
    return tok.replace("ঙ্গ", "ঙ").translate(_BN_FOLD)


def bn_skeleton(tok: str) -> str:
    return _BN_VOWEL_SIGNS.sub("", norm_token(tok))


def strong_norm(tok: str) -> bool:
    """Is the normalized form specific enough to equate two different spellings?"""
    n = norm_token(tok)
    return (len(n) >= 4 or (len(n) >= 3 and len(tok) >= 7)) if is_latin(tok) else len(n) >= 3


_BN_SUFFIXES = ("গুলোর", "সমূহের", "সমূহ", "গুলো", "দের", "য়ের", "ের", "এর", "র", "য়", "ে", "টি", "টা")


def bn_stem_variants(tok: str) -> list[str]:
    out = [tok]
    for suf in _BN_SUFFIXES:
        if tok.endswith(suf) and len(tok) - len(suf) >= 3:
            out.append(tok[: -len(suf)])
    return out


def is_generic_bn_inflected(tok: str) -> bool:
    """Detect Bangla genitive/locative inflections of generic words (e.g. বিদ্যালয়ের, স্টেশনের, বাড়ির)."""
    return any(v in GENERIC_BN or v in EXTRA_GENERIC_BN for v in bn_stem_variants(tok))


def is_generic(tok: str) -> bool:
    if is_latin(tok):
        return tok in GENERIC_EN or tok in EXTRA_GENERIC_EN or tok.isdigit()
    return is_generic_bn_inflected(tok)


# Admin names: every district & division nationwide, plus the site's own upazila (in any spelling).
_ADMIN_RAW: set[str] = set()
_ADMIN_NORM: set[str] = set()
_UPAZILA_TOKENS: dict[str, set[str]] = {}
HISTORICAL_ADMIN_VARIANTS = {
    "chittagong", "comilla", "barisal", "bogra", "jessore", "nawabganj", "jhalakathi", "netrokona", "coxs",
    "chapainawabganj", "chapai", "চাঁপাই", "brahmanbaria", "কক্সবাজার", "চাঁপাইনবাবগঞ্জ", "bangladesh", "বাংলাদেশ",
    # HDX spells some upazilas differently from common usage (e.g. "Dupchachia")
    "gournadi", "sripur", "morrelganj", "pathorghata", "chougachha", "jhikargacha", "rauzan", "rupsha",
    "mahalchari", "muktagacha", "swarupkathi", "belabo", "paikgacha", "daganbhuiya", "parshuram", "dupchanchia",
    "bancharampur", "হোমনার", "বেলাবো", "স্বরূপকাঠি", "মঠবাড়িয়া", "টেকনাফ", "জুড়ি", "দুপচাঁচিয়া", "বাঞ্ছারামপুর",
}

# Place names learned from cached OSM place/boundary results (village, suburb, union ...).
_PLACE_NORM: set[str] = set()


def init_name_tables(lookup: dict[str, Any], cache: dict[str, Any] | None = None) -> None:
    for table in (_ADMIN_RAW, _ADMIN_NORM, _UPAZILA_TOKENS, _PLACE_NORM):
        table.clear()
    names = [x[k] for grp in ("divisions", "districts") for x in lookup[grp] for k in ("name", "nameBn")]
    for n in names + list(HISTORICAL_ADMIN_VARIANTS):
        for t in tokenize(n):
            if not is_generic(t):
                _ADMIN_RAW.add(t)
                if strong_norm(t):
                    _ADMIN_NORM.add(norm_token(t))
    for u in lookup["upazilas"]:
        _UPAZILA_TOKENS[u["adm3Pcode"]] = {t for t in tokenize(f"{u['name']} {u['nameBn']}") if not is_generic(t)}
    for hits in (cache or {}).values():
        for h in hits or []:
            learn_place(h)


def learn_place(hit: dict[str, Any]) -> None:
    if hit_kind(hit) == "place":
        for t in tokenize(hit.get("name") or ""):
            if not is_generic(t):
                _PLACE_NORM.add(norm_token(t))


def is_admin_token(tok: str, site: dict[str, Any] | None = None) -> bool:
    cands = bn_stem_variants(tok) if not is_latin(tok) else [tok]
    for c in cands:
        if c in _ADMIN_RAW or (strong_norm(c) and norm_token(c) in _ADMIN_NORM):
            return True
        if site is not None:
            own = _UPAZILA_TOKENS.get(site["adm3Pcode"], set())
            if c in own or (strong_norm(c) and norm_token(c) in {norm_token(o) for o in own if strong_norm(o)}):
                return True
    return False


# Reference phrases: a landmark named only to say where the site is RELATIVE to it must never
# validate a match ("north of the memorial", "beside the highway", "X-এর পাশে", "X থেকে ৫ কিমি").
REF_EN = re.compile(
    r"\b(?:(?:north|south|east|west)(?:[- ]?(?:east|west))?(?:ern)?(?:\s+side)?\s+of|behind|besides?|near(?:by)?|"
    r"next\s+to|opposite(?:\s+to)?|adjacent\s+to|in\s+front\s+of|across(?:\s+from)?|beyond|between|from|towards?|facing|"
    r"close\s+to|on\s+the\s+way\s+(?:to|into)|bordering|alongside|along|linked\s+in|"
    r"\d+(?:[.,]\d+)?\s*(?:km|kilomet(?:er|re)s?|m|met(?:er|re)s?|yards?))\b",
    re.I,
)
REF_BN = re.compile(
    r"(?:উত্তর-পূর্বে|উত্তর-পশ্চিমে|দক্ষিণ-পূর্বে|দক্ষিণ-পশ্চিমে|উত্তরে|দক্ষিণে|পূর্বে|পশ্চিমে|পেছনে|পিছনে|পাশে|"
    r"কাছে|নিকটে|নিকট|অদূরে|বিপরীতে|সামনে|থেকে|দূরে|অভিমুখে|ধারে|সংলগ্ন|কোল ঘেঁষে|মাঝামাঝি|মধ্যবর্তী|মাঝখানে)"
)


# "Chhatak–Gobindaganj road": the towns are the road's ends, not the site ("Gobindaganj Bazar" must not match).
CONNECTOR_EN = re.compile(r"[^\s,;()]+(?:\s+[^\s,;()]+)?\s*[-–—]\s*[^\s,;()]+(?:\s+[^\s,;()]+)?\s+(?:road|rd\.?|highway|hwy)\b", re.I)
CONNECTOR_BN = re.compile(unicodedata.normalize("NFC", r"[\u0980-\u09ff]+(?:\s+[\u0980-\u09ff]+)?\s*[-–—]\s*[\u0980-\u09ff]+(?:\s+[\u0980-\u09ff]+)?\s+(?:মহাসড়ক|সড়ক|রোড|রাস্তা)[\u0980-\u09ff]*"))


def primary_location_text(loc_en: str, loc_bn: str) -> str:
    loc_en = CONNECTOR_EN.sub(" ", unicodedata.normalize("NFC", loc_en or ""))
    loc_bn = CONNECTOR_BN.sub(" ", unicodedata.normalize("NFC", loc_bn or ""))
    keep = []
    for clause in re.split(r"[,;()\[\]]", loc_en or ""):
        m = REF_EN.search(clause)
        keep.append(clause[: m.start()] if m else clause)
    for clause in re.split(r"[,;।()\[\]]", loc_bn or ""):
        parts = REF_BN.split(clause)          # Bangla: the landmark PRECEDES the postposition
        keep.append(parts[-1] if len(parts) > 1 else clause)
    return " ".join(keep)


DIRECTIONS = {
    "e": r"\b(?:east|purba|purbo)\b|পূর্ব", "w": r"\b(?:west|paschim|poschim)\b|পশ্চিম",
    "n": r"\b(?:north|uttar|uttor)\b|উত্তর", "s": r"\b(?:south|dakshin|dokkhin|dakkhin)\b|দক্ষিণ",
}


def directions_in(text: str) -> set[str]:
    return {d for d, pat in DIRECTIONS.items() if re.search(pat, text, re.I)}


FEMALE_RE = re.compile(r"\b(?:girls?|girl's|women|women's|womens|mohila|mahila|balika)\b|বালিকা|মহিলা", re.I)
MALE_RE = re.compile(r"\b(?:boys?|boy's|balok|balak)\b|বালক(?!া)", re.I)
KILLING_WORDS = ("বধ্যভূমি", "গণকবর", "killing field", "mass grave", "badhyabhumi", "boddhobhumi", "memorial",
                 "smriti", "স্মৃতিসৌধ", "স্মৃতিস্তম্ভ", "স্মারক")
LARGE_FEATURES = {"aerodrome", "airport", "military"}

SITE_CLASS_PATTERNS = {
    "education": r"school|college|university|madrasa|academy|institute|\bpti\b|স্কুল|বিদ্যালয়|কলেজ|বিশ্ববিদ্যালয়|মাদ্রাসা|পিটিআই|ইনস্টিটিউট|ইন্সটিটিউট|একাডেমি",
    "worship": r"mosque|masjid|temple|mandir|church|mazar|akhra|ashram|kalibari|shrine|মসজিদ|মন্দির|গির্জা|মাজার|আখড়া|আশ্রম|কালীবাড়ি|কালিবাড়ি",
    "health": r"hospital|clinic|health|medical|হাসপাতাল|স্বাস্থ্য|মেডিকেল|ক্লিনিক",
    "cemetery": r"graveyard|cemetery|crematorium|kabarsthan|gorosthan|কবরস্থান|গোরস্থান|গোরস্তান|শ্মশান",
    "rail": r"rail(?:way)?\s*station|\bstation\b(?<!police station)|\bhalt\b|junction|রেলস্টেশন|রেলওয়ে স্টেশন|স্টেশন|ষ্টেশন|জংশন",
    "road-transport": r"bus stand|bus terminal|bus stop|বাসস্ট্যান্ড|বাস স্ট্যান্ড|বাস টার্মিনাল",
    "waterway": r"\bghat\b|ferry|launch|steamer|\bport\b|ঘাট|নৌবন্দর|লঞ্চ|স্টিমার",
    "air": r"airport|aerodrome|airbase|airfield|air base|বিমানবন্দর|বিমানঘাঁটি",
    "security": r"cantonment|barrack|police|thana|jail|prison|\bcamp\b|\bbdr\b|\bepr\b|\bbgb\b|সেনানিবাস|ক্যান্টনমেন্ট|পুলিশ|থানা|জেল|কারাগার|ক্যাম্প",
    "government": r"circuit house|dak ?bungalow|dakbangla|office|parishad|court|townhall|town hall|সার্কিট হাউজ|ডাকবাংলো|অফিস|পরিষদ|আদালত|কোর্ট",
    "industrial": r"\bmills?\b|factory|works|industr|power ?house|power station|depot|godown|warehouse|silo|জুট|মিল|কারখানা|ফ্যাক্টরি|ডিপো|গুদাম|সাইলো",
    "recreation": r"stadium|park|club|cinema|playground|maidan|moydan|ময়দান|স্টেডিয়াম|পার্ক|ক্লাব|সিনেমা",
    "bridge": r"bridge|culvert|সেতু|ব্রিজ|কালভার্ট",
    "water": r"pond|dighi|lake|\bbeel\b|\bbil\b|পুকুর|দিঘি|লেক",
    "market": r"bazar|bazaar|market|\bhaa?t\b|বাজার|মার্কেট",
}
HIT_CLASS = {
    "school": "education", "college": "education", "university": "education", "kindergarten": "education",
    "educational_institution": "education", "place_of_worship": "worship", "shrine": "worship", "religious": "worship",
    "hospital": "health", "clinic": "health", "doctors": "health", "health_post": "health",
    "grave_yard": "cemetery", "cemetery": "cemetery", "crematorium": "cemetery",
    "station": "rail", "halt": "rail", "bus_station": "road-transport", "bus_stop": "road-transport",
    "ferry_terminal": "waterway", "pier": "waterway", "aerodrome": "air", "airport": "air",
    "terminal": "air", "boatyard": "waterway", "military": "security", "barracks": "security",
    "police": "security", "prison": "security", "government": "government", "townhall": "government",
    "courthouse": "government", "industrial": "industrial", "works": "industrial", "factory": "industrial",
    "mill": "industrial", "stadium": "recreation", "park": "recreation", "pitch": "recreation",
    "playground": "recreation", "sports_centre": "recreation", "cinema": "recreation", "bridge": "bridge",
    "pond": "water", "lake": "water", "water": "water", "reservoir": "water", "marketplace": "market",
    "memorial": "memorial", "monument": "memorial",
}
_ROAD_VALUES = {"primary", "secondary", "tertiary", "trunk", "motorway", "residential", "unclassified", "service",
                "footway", "pedestrian", "path", "track", "living_street", "road", "steps", "cycleway", "bridleway",
                "primary_link", "secondary_link", "tertiary_link", "trunk_link", "construction"}
_AREA_LANDUSE = {"industrial", "residential", "commercial", "retail", "farmland", "military", "meadow", "forest",
                 "orchard", "plantation", "construction", "brownfield", "greenfield", "farmyard", "grass"}


def hit_kind(hit: dict[str, Any]) -> str:
    k, v = hit.get("osm_key", ""), hit.get("osm_value", "")
    if k == "waterway":
        return "river" if v in {"river", "stream", "canal", "drain", "ditch", "riverbank"} else "facility"
    if k == "highway":
        return "road" if v in _ROAD_VALUES else "facility"
    if k == "railway" and v in {"rail", "construction", "abandoned", "disused", "narrow_gauge", "light_rail"}:
        return "road"
    if k == "place":
        return "admin" if v in {"state", "country", "region", "province", "county", "district"} else "place"
    if k == "junction" or v in {"junction", "roundabout", "crossing", "traffic_signals"}:
        return "place"                                # a named junction marks a neighbourhood, not a facility
    if k == "boundary":
        return "place"
    if k == "landuse" and v in _AREA_LANDUSE:
        return "area"
    return "facility"


NAMED_NUMBER_RE = re.compile(r"\d+\s*(?:no\.?|নং|নম্বর|dag)|(?:no\.?|নং)\s*\d+|\broad\s*(?:no\.?)?\s*\d+")


def numbers_in(text: str) -> set[int]:
    nums = {int(n) for n in re.findall(r"\d+", text.translate(BN_DIGITS))}
    return {n for n in nums if not 1900 <= n <= 2099}


def site_profile(site: dict[str, Any]) -> dict[str, Any]:
    name_text = f"{site['name']} {site['nameBn']}"
    prim = primary_location_text(site.get("location") or "", site.get("locationBn") or "")
    full = nfc_lower(f"{name_text} {site.get('location') or ''} {site.get('locationBn') or ''}")

    def distinct(text: str) -> set[str]:
        return {t for t in name_tokens(text) if not is_generic(t) and not is_admin_token(t, site)}

    name_t, loc_t = distinct(name_text), distinct(prim)
    core_name = re.sub(r"\([^)]*\)", " ", name_text)
    acronyms = {w.lower() for w in re.findall(r"\b[A-Z]{2,6}\b", name_text)}
    specific_t = distinct(core_name) - acronyms
    return {
        "name": name_t,
        "all": name_t | loc_t,
        "name_compact": compact(name_text),
        "all_compact": compact(f"{name_text} {prim}"),
        "classes": {c for c, pat in SITE_CLASS_PATTERNS.items() if re.search(pat, nfc_lower(name_text))},
        "female": bool(FEMALE_RE.search(full)),
        "male": bool(MALE_RE.search(full)),
        "numbers": numbers_in(full),
        "directions": directions_in(nfc_lower(name_text)),
        "composite": bool(re.search(r"\b(?:killing fields|mass graves|graves|fields|killing grounds|massacres)\b",
                                    nfc_lower(site["name"]))),
        "core_name_en": distinct(re.sub(r"\([^)]*\)", " ", site["name"])) - acronyms,
        "acronyms": {a for a in acronyms if a not in GENERIC_EN and a not in EXTRA_GENERIC_EN},
        "specific": specific_t,
        "name_text": nfc_lower(name_text),
        "prim_text": nfc_lower(f"{name_text} {prim}"),
        "text": full,
    }


def compact(text: str) -> tuple[str, str]:
    """(latin, folded-bangla) run-together forms of a text, for substring matching across word breaks."""
    low = nfc_lower(text)
    bn = re.sub(r"[^\u0980-\u09ff]", "", low).replace("ঙ্গ", "ঙ").translate(_BN_FOLD)
    return re.sub(r"[^a-z]", "", low), bn


def explained(tok: str, pool: set[str], pool_compact: tuple[str, str]) -> bool:
    """Is a hit token accounted for by the site's own words (any spelling)?"""
    if tok in pool:
        return True
    if strong_norm(tok):
        nt = norm_token(tok)
        if any(strong_norm(p) and norm_token(p) == nt for p in pool):
            return True
    if is_latin(tok):
        if len(tok) >= 4 and tok in pool_compact[0]:
            return True
    else:
        nt = norm_token(tok)
        if len(nt) >= 4 and nt in pool_compact[1]:
            return True
        sk = bn_skeleton(tok)
        if len(sk) >= 4 and any(not is_latin(p) and bn_skeleton(p) == sk for p in pool):
            return True
    for p in pool:  # compound = site word + generic tail (মল্লিকবাড়ি = মল্লিক + বাড়ি)
        if len(p) >= 3 and tok.startswith(p) and (len(tok) == len(p) or is_generic(tok[len(p):])):
            return True
    return False


def covers(site_tok: str, hit_toks: set[str], hit_compact: tuple[str, str]) -> bool:
    """Does the hit name contain this site word (any spelling)?"""
    return explained(site_tok, hit_toks, hit_compact)


def evaluate_hit(
    site: dict[str, Any], sp: dict[str, Any], hit: dict[str, Any], why: list[str] | None = None
) -> tuple[str, int, str] | None:
    """Return (precision, rank, reason) when the hit is a trustworthy pin for the site, else None.

    Pass a list as `why` to collect the reason a hit was rejected (for debugging / audits).
    """
    def no(reason: str) -> None:
        if why is not None:
            why.append(reason)
        return None

    name = unicodedata.normalize("NFC", hit.get("name") or "").strip()
    if not name:
        return no("empty name")
    if hit.get("osm_key") in NOISE_OSM_KEYS or hit.get("osm_value") in NOISE_OSM_VALUES or NOISE_NAME_RE.search(name):
        return no("commercial / noise feature")
    low = name.lower()
    if any(x in low for x in ("উপজেলা", "জেলা পরিষদ", "পৌরসভা", "মহাসড়ক", "highway", "বিশ্বরোড")):
        return no("administrative unit or highway")
    kind = hit_kind(hit)
    if kind == "admin":
        return no("region-level place")
    hnums = numbers_in(low)
    if hnums and not hnums <= sp["numbers"]:
        named = numbers_in(" ".join(NAMED_NUMBER_RE.findall(low.translate(BN_DIGITS))))
        if sp["numbers"] or not hnums <= named:      # only "No. 3" / "৩ নং" style labels may be unmatched
            return no("conflicting numbers ('Mirpur 2' is not 'Mirpur Section 12')")
    hcls = HIT_CLASS.get(hit.get("osm_value", ""))
    female, male = bool(FEMALE_RE.search(low)), bool(MALE_RE.search(low))
    if (female != sp["female"] and (female or hcls == "education")) or (male and sp["female"]):
        return no("conflicting gender qualifier (boys' vs girls')")

    hdirs = directions_in(low)
    if hdirs and sp["directions"] and not hdirs & sp["directions"]:
        return no("conflicting direction (East vs West Hinguli)")

    name = re.sub(r"([a-z])([A-Z])", r"\1 \2", name)   # "FaridpurUpazila" -> "Faridpur Upazila"
    low = name.lower()
    acr = {w.lower() for w in re.findall(r"\b[A-Z]{2,6}\b", name)}   # BIWTA, BRTC, BURO ... (organisation acronyms)
    H = {t for t in name_tokens(name) if not is_generic(t) and t not in acr and not is_admin_token(t, site)}
    shared_acr = acr & sp["acronyms"]
    H |= shared_acr                                   # "MC College", "BDR camp": the acronym IS the name
    pool_all, pool_name = sp["all"] | shared_acr, sp["name"] | shared_acr
    hit_compact = compact(low)
    memorial = any(k in low for k in KILLING_WORDS) or hcls == "memorial"

    if not H:
        # '<district/upazila> <facility>' sites, e.g. "Kurigram Jail", "Gaibandha Stadium", "PTI Manikganj"
        if kind == "facility" and not sp["core_name_en"]:
            for site_pat, res_pat in FACILITY_RULES:
                if res_pat.search(low) and site_pat.search(sp["name_text"]):
                    # plural "Killing Fields / Mass Graves" names several places: a facility matched on its type
                    # alone ("Nazirpur Thana Killing Fields" -> the police station) is at best their neighbourhood
                    if (hcls is None or hcls in sp["classes"]) and hit.get("osm_value") not in LARGE_FEATURES \
                            and hit.get("osm_key") != "military" and not sp["composite"]:
                        return ("exact", 3, "facility-rule")
                    return ("locality", 2, "facility-rule-landmark")
        return no("no distinctive words left after removing generic and admin words")

    # "মেনাগ্রাম জামে মসজিদ, Panchpir, Boda": the part after the first comma is an address, not a translation, so
    # every address word must be explained and only the name itself may use the one-script allowance below.
    head_text = name.split(",", 1)[0]
    head = name_tokens(head_text) | {a for a in shared_acr if re.search(rf"\b{re.escape(a)}\b", head_text.lower())}
    H_eval = H & head if "," in name and H & head else H
    if any(not explained(t, pool_all, sp["all_compact"]) for t in H - H_eval):
        return no("the address names a place the site does not")
    groups = [g for g in ({t for t in H_eval if is_latin(t)}, {t for t in H_eval if not is_latin(t)}) if g]
    ok_groups = [g for g in groups if all(explained(t, pool_all, sp["all_compact"]) for t in g)]
    if not ok_groups:
        return no("the hit names something the site does not")
    H = ok_groups[0] if len(ok_groups) == 1 else H_eval    # bilingual names: one fully-explained script suffices
    name_hit = any(explained(t, pool_name, sp["name_compact"]) for t in H)
    hit_toks = name_tokens(name)
    specific = {t for t in sp["specific"] if not (strong_norm(t) and norm_token(t) in _PLACE_NORM)}
    covers_specific = any(                           # either script of the hit names the site's specific words
        all(covers(t, hit_toks, hit_compact) for t in specific if is_latin(t) == script)
        for script in {is_latin(t) for t in hit_toks}
    )

    if kind == "river":                               # a river is a line: usable only for that riverbank site
        if "bridge" in sp["classes"]:
            return no("a river line does not mark the bridge")
        if re.search(r"river|riverbank|\bkhal\b|canal|নদী|নদ|খাল", sp["name_text"]) and \
                all(explained(t, pool_name, sp["name_compact"]) for t in H):
            return ("locality", 1, "riverbank site")
        return no("river is not the site's own riverbank")

    if kind == "road":
        if re.search(r"[-–—]|\bto\b", low) and len({t for t in tokenize(name) if not is_generic(t)}) > 1:
            return no("connector road between two places")
        # a road named after a different facility ("Maijdee Station Road" for the Maijdee PTI) marks that facility
        other_facility = bool(sp["classes"]) and \
            any(re.search(pat, low) for c, pat in SITE_CLASS_PATTERNS.items() if c not in sp["classes"]) and \
            not any(re.search(SITE_CLASS_PATTERNS[c], low) for c in sp["classes"])
        if all(explained(t, pool_name, sp["name_compact"]) for t in H) and not other_facility:
            return ("locality", 1, "road named after the site")
        return no("road is not named after the site")
    if kind == "place":
        return ("locality", 2, kind)

    if kind == "area":
        if hcls and hcls in sp["classes"] and not covers_specific:
            return no("same kind of place, different facility")
        return ("locality", 2, kind)

    # facility / water body / memorial
    if memorial:
        if name_hit and covers_specific:
            return ("exact", 3, "memorial")
        return no("memorial of a different site")
    if hcls and hcls in sp["classes"]:
        if name_hit and covers_specific:
            if hit.get("osm_value") in LARGE_FEATURES:
                return ("locality", 2, f"large facility:{hcls}")
            return ("exact", 3, f"facility:{hcls}")
        return no("same kind of place, different facility")
    if hcls in {"industrial", "security", "air"} or hit.get("osm_value") == "university":
        return no("large site (industrial/military/campus/airport) is not a neighbourhood anchor")
    return ("locality", 2, f"landmark:{hcls or hit.get('osm_value')}")


# ---------------------------------------------------------------------------
# Querying & main orchestration
# ---------------------------------------------------------------------------

def http_get_json(url: str, timeout: int = 20) -> Any:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def strip_generic_suffix(name: str) -> str:
    s = re.sub(r"\b(Killing Field|Mass Grave|Massacre|Boddhobhumi|Badhyabhumi)\b", "", name, flags=re.I)
    return re.sub(r"\s+", " ", s).strip(" ,;-")


def strip_generic_bn(name_bn: str) -> str:
    s = re.sub(r"(বধ্যভূমি|গণকবর|গণহত্যা)", "", name_bn)
    return re.sub(r"\s+", " ", s).strip(" ,;-")


def build_queries(site: dict[str, Any]) -> list[str]:
    dist = site["district"]
    upa = site["upazila"]
    upa_clean = re.sub(r"\s*(City Corporation|Sadar|\(.*?\))", "", upa).strip() or dist
    name_core = strip_generic_suffix(site["name"])
    name_bn_core = strip_generic_bn(site["nameBn"])
    loc = site["location"]
    loc_bn = site["locationBn"]

    queries: list[str] = []
    seen: set[str] = set()

    def add(q: str) -> None:
        q = re.sub(r"\s+", " ", q).strip(" ,")
        if q and q.lower() not in seen:
            seen.add(q.lower())
            queries.append(q)

    if "বধ্যভূমি" in site["nameBn"] or "গণকবর" in site["nameBn"]:
        add(f"{site['nameBn']}, {site['districtBn']}")
    add(f"{site['name']}, {dist}, Bangladesh")

    if name_core:
        if upa_clean.lower() != dist.lower() and upa_clean.lower() not in name_core.lower():
            add(f"{name_core}, {upa_clean}, {dist}, Bangladesh")
        add(f"{name_core}, {dist}, Bangladesh")

    if name_bn_core and name_bn_core not in {site["districtBn"], site["upazilaBn"]}:
        if site["upazilaBn"] != site["districtBn"] and "সিটি কর্পোরেশন" not in site["upazilaBn"]:
            add(f"{name_bn_core}, {site['upazilaBn']}, {site['districtBn']}")
        add(f"{name_bn_core}, {site['districtBn']}")

    loc_clean = re.sub(r"\(.*?\)", "", loc)
    loc_clean = re.sub(
        r"\b(upazila|thana|area|various locations in|adjacent to|behind the|under the|under|near|banks of|bank of|inside and outside|inside the|beside the|beside|remote areas of|ponds and wells of|center of)\b",
        "",
        loc_clean,
        flags=re.I,
    )
    parts = [p.strip(" ,;-") for p in re.split(r"[,;/]| and ", loc_clean) if len(p.strip(" ,;-")) >= 4]
    for p in parts[:2]:
        if upa_clean.lower() != dist.lower() and upa_clean.lower() not in p.lower():
            add(f"{p}, {upa_clean}, {dist}, Bangladesh")
        add(f"{p}, {dist}, Bangladesh")

    loc_bn_parts = [p.strip() for p in re.split(r"[,।]| ও ", loc_bn) if len(p.strip()) >= 3]
    for p in loc_bn_parts[:1]:
        if p not in {site["districtBn"], site["upazilaBn"], f"{site['districtBn']} শহর", "সদর উপজেলা", "সদর"}:
            add(f"{p}, {site['districtBn']}")

    return queries


def query_photon(q: str, bbox: tuple[float, float, float, float], bias_lat: float, bias_lng: float) -> list[dict[str, Any]]:
    min_x, min_y, max_x, max_y = bbox
    pad = 0.05
    params = urllib.parse.urlencode({
        "q": q,
        "limit": 6,
        "bbox": f"{min_x - pad:.4f},{min_y - pad:.4f},{max_x + pad:.4f},{max_y + pad:.4f}",
        "lat": f"{bias_lat:.4f}",
        "lon": f"{bias_lng:.4f}",
    })
    data = http_get_json(f"https://photon.komoot.io/api/?{params}", timeout=8)
    out = []
    for f in data.get("features", []):
        coords = f.get("geometry", {}).get("coordinates")
        props = f.get("properties", {})
        if not coords or props.get("countrycode", "BD") != "BD":
            continue
        out.append({
            "lng": float(coords[0]),
            "lat": float(coords[1]),
            "name": props.get("name") or props.get("street") or props.get("locality") or "",
            "osm_key": props.get("osm_key", ""),
            "osm_value": props.get("osm_value", ""),
            "source": "osm-photon",
        })
    return out


def query_nominatim(q: str, bbox: tuple[float, float, float, float]) -> list[dict[str, Any]]:
    min_x, min_y, max_x, max_y = bbox
    pad = 0.05
    params = urllib.parse.urlencode({
        "q": q,
        "format": "jsonv2",
        "countrycodes": "bd",
        "viewbox": f"{min_x - pad:.4f},{max_y + pad:.4f},{max_x + pad:.4f},{min_y - pad:.4f}",
        "bounded": "1",
        "limit": 5,
    })
    data = http_get_json(f"https://nominatim.openstreetmap.org/search?{params}", timeout=15)
    return [
        {
            "lng": float(item["lon"]),
            "lat": float(item["lat"]),
            "name": item.get("name") or item.get("display_name", "").split(",")[0],
            "osm_key": item.get("category", ""),
            "osm_value": item.get("type", ""),
            "source": "osm-nominatim",
        }
        for item in data
    ]


def geocode_all(
    sites_path: Path,
    districts_path: Path,
    upazilas_path: Path,
    lookup_path: Path,
    overrides_path: Path | None,
    cache_path: Path,
    force: bool = False,
    cache_only: bool = False,
    use_nominatim_fallback: bool = True,
    only_districts: set[str] | None = None,
) -> None:
    doc = json.loads(sites_path.read_text(encoding="utf-8"))
    districts_gj = json.loads(districts_path.read_text(encoding="utf-8"))
    upazilas_gj = json.loads(upazilas_path.read_text(encoding="utf-8"))
    lookup = json.loads(lookup_path.read_text(encoding="utf-8"))
    upa_lookup = {u["adm3Pcode"]: u for u in lookup["upazilas"]}

    overrides: dict[str, Any] = {}
    if overrides_path and overrides_path.exists():
        overrides = json.loads(overrides_path.read_text(encoding="utf-8")).get("overrides", {})

    spatial = SpatialIndex(districts_gj, upazilas_gj)
    cache: dict[str, Any] = json.loads(cache_path.read_text(encoding="utf-8")) if cache_path.exists() else {}
    init_name_tables(lookup, cache)

    stats = {"override": 0, "exact": 0, "locality": 0, "upazila": 0}
    adm3_updates = []

    for idx, site in enumerate(doc["sites"], 1):
        sid = site["id"]
        if only_districts and site["district"].lower() not in only_districts and site["adm2Pcode"].lower() not in only_districts:
            stats[site.get("precision", "upazila")] += 1
            continue
        dist_code = site["adm2Pcode"]
        upa_code = site["adm3Pcode"]
        upa_meta = upa_lookup[upa_code]
        bias_pt = upa_meta.get("hq") or upa_meta.get("centroid")
        dist_bbox = spatial.districts[dist_code][0]

        # 1. Verified curated override always wins
        if sid in overrides:
            ov = overrides[sid]
            lat, lng = round(float(ov["lat"]), 6), round(float(ov["lng"]), 6)
            assert spatial.in_district(lng, lat, dist_code), f"Override {sid} outside district {dist_code}"
            actual = spatial.find_adm3_in_district(lng, lat, dist_code)
            assert actual is not None, f"Override {sid} not inside any ADM3 of {dist_code}"
            if actual["adm3Pcode"] != site["adm3Pcode"]:
                adm3_updates.append(f"  [override] {sid}: {site['upazila']} -> {actual['name']}")
                site["adm3Pcode"] = actual["adm3Pcode"]
                site["upazila"] = actual["name"]
                site["upazilaBn"] = actual["nameBn"]
                site["adm3Type"] = actual["type"]
            site["coordinates"] = {"lat": lat, "lng": lng}
            site["precision"] = ov.get("precision", "exact")
            site["geocodeSource"] = ov.get("source", "curated-verified")
            site["geocodeQuery"] = ov.get("label") or ov.get("query")
            stats["override"] += 1
            stats[site["precision"]] += 1
            continue

        if not force and site.get("precision") in {"exact", "locality"} and site.get("geocodeSource") != "osm-photon":
            stats[site["precision"]] += 1
            continue

        sp = site_profile(site)
        queries = build_queries(site)
        prev = site.get("geocodeQuery") or ""
        if " -> " in prev and str(site.get("geocodeSource", "")).startswith("osm"):
            pq = prev.split(" -> ")[0].strip()      # keep a previously accepted pin stable across renames/re-runs
            if pq and pq.lower() not in {q.lower() for q in queries}:
                queries.insert(0, pq)

        best = None  # (rank, order, chosen)
        order = 0

        def consider(q: str, hits: list[dict[str, Any]]) -> None:
            nonlocal best, order
            for h in hits:
                learn_place(h)
            for h in hits:
                order += 1
                # Strictly require point inside expected ADM3 (no silent wrong-upazila jumps!)
                if not spatial.in_upazila(h["lng"], h["lat"], upa_code):
                    continue
                ev = evaluate_hit(site, sp, h)
                if not ev:
                    continue
                prec, rank, _reason = ev
                if best is None or rank > best[0]:
                    best = (rank, order, {
                        "lat": round(h["lat"], 6), "lng": round(h["lng"], 6), "precision": prec,
                        "source": h["source"], "query": f"{q} -> {h['name']}",
                    })

        for q in queries:
            cache_key = f"photon|{dist_code}|{q}"
            if cache_key in cache:
                hits = cache[cache_key]
            elif cache_only:
                hits = []
            else:
                try:
                    hits = query_photon(q, dist_bbox, bias_pt["lat"], bias_pt["lng"])
                    cache[cache_key] = hits
                except Exception:
                    hits = []
                time.sleep(0.22)
            consider(q, hits)
            if best and best[0] >= 3:
                break                                  # an exact match for the site itself: stop searching

        if not best and use_nominatim_fallback and not cache_only:
            for q in queries[:2]:
                cache_key = f"nom|{dist_code}|{q}"
                if cache_key in cache:
                    hits = cache[cache_key]
                else:
                    try:
                        hits = query_nominatim(q, dist_bbox)
                        cache[cache_key] = hits
                    except Exception:
                        hits = []
                    time.sleep(1.05)
                consider(q, hits)
                if best:
                    break

        chosen = best[2] if best else None

        if chosen:
            site["coordinates"] = {"lat": chosen["lat"], "lng": chosen["lng"]}
            site["precision"] = chosen["precision"]
            site["geocodeSource"] = chosen["source"]
            site["geocodeQuery"] = chosen["query"]
            stats[chosen["precision"]] += 1
        else:
            pt = upa_meta.get("hq")
            src = "osm-adm3-hq" if upa_meta.get("hqSource") == "osm" else "hdx-adm3-hq"
            if not pt or not spatial.in_upazila(pt["lng"], pt["lat"], upa_code):
                pt = upa_meta.get("centroid")
                src = "hdx-adm3-centroid"
            site["coordinates"] = {"lat": pt["lat"], "lng": pt["lng"]}
            site["precision"] = "upazila"
            site["geocodeSource"] = src
            site["geocodeQuery"] = None
            stats["upazila"] += 1

        if only_districts or idx % 15 == 0:
            if not cache_only:
                cache_path.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
            print(f"  [{site['precision']:8s}] {sid} -> {site.get('geocodeQuery') or site['geocodeSource']}", flush=True)

    if not cache_only:
        cache_path.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
    sites_path.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if adm3_updates:
        print("ADM3 updates from verified overrides:")
        for line in adm3_updates:
            print(line)
    print(
        f"Summary ({len(doc['sites'])} sites): exact={stats['exact']} (overrides={stats['override']}), "
        f"locality={stats['locality']}, upazila={stats['upazila']}"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Spatially verified geocoder for data/sites.json.")
    parser.add_argument("--sites", type=Path, default=Path("data/sites.json"))
    parser.add_argument("--districts", type=Path, default=Path("data/districts.geojson"))
    parser.add_argument("--upazilas", type=Path, default=Path("data/upazilas.geojson"))
    parser.add_argument("--lookup", type=Path, default=Path("data/admin-lookup.json"))
    parser.add_argument("--overrides", type=Path, default=Path("data/curated-overrides.json"))
    parser.add_argument("--cache", type=Path, default=Path("/tmp/genocide_map_geocode_cache.json"))
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--cache-only", action="store_true", help="Re-evaluate strictly from local cache (no network)")
    parser.add_argument("--no-nominatim", action="store_true")
    parser.add_argument("--district", nargs="*", dest="districts_filter", help="Limit geocoding to specific district name(s) or adm2Pcode(s)")
    args = parser.parse_args()
    only_dists = {d.lower() for d in args.districts_filter} if args.districts_filter else None
    geocode_all(
        args.sites,
        args.districts,
        args.upazilas,
        args.lookup,
        args.overrides,
        args.cache,
        force=args.force,
        cache_only=args.cache_only,
        use_nominatim_fallback=not args.no_nominatim,
        only_districts=only_dists,
    )


if __name__ == "__main__":
    main()
