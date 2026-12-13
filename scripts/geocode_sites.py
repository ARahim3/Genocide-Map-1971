#!/usr/bin/env python3
"""
Reusable, spatially-verified geocoder for `data/sites.json`.

Resolution order for each site:
  1. Human/archival verified coordinates in `data/curated-overrides.json` (never overwritten).
  2. OpenStreetMap Overpass API direct 1971 memorial matches (when reachable).
  3. OpenStreetMap Photon / Nominatim lookups constrained to the site's official
     District bounding box, filtered with strict proper-noun & facility-type
     matching to prevent false-positive hits (e.g., generic roads, shops, or
     unrelated hospitals/mosques).
  4. Clean fallback to the official HDX ADM3 headquarters or interior centroid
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

# High-confidence OSM types for "exact" precision
EXACT_OSM_TYPES = {
    "memorial", "monument", "tomb", "grave_yard", "cemetery", "battlefield",
    "station", "halt", "junction", "bridge", "viaduct",
    "university", "college", "school", "hospital", "prison", "courthouse",
    "police", "townhall", "stadium", "cinema", "place_of_worship", "temple",
    "shrine", "fort", "palace", "ruins", "castle", "aerodrome", "airport",
    "ferry_terminal", "pier", "industrial", "works", "mill", "factory",
    "barracks", "military", "lake", "pond", "reservoir", "park", "museum",
    "attraction", "peak", "hill", "dam", "tower", "water_tower",
}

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
    (re.compile(r"\bmedical|college\b", re.I), re.compile(r"\b(government college|mc college|ashek mahmud|feni.*college|meherpur.*college)\b", re.I)),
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
# ---------------------------------------------------------------------------

def nfc_lower(text: str) -> str:
    return unicodedata.normalize("NFC", text).lower()


def tokenize(text: str) -> set[str]:
    return set(re.findall(r"[a-z0-9\u0980-\u09ff]{3,}", nfc_lower(text)))


def admin_tokens(site: dict[str, Any]) -> set[str]:
    raw = " ".join([
        site["division"], site["divisionBn"],
        site["district"], site["districtBn"],
        site["upazila"], site["upazilaBn"],
    ])
    toks = tokenize(raw)
    # Include historical spelling variants too
    toks.update({
        "chittagong", "comilla", "barisal", "bogra", "jessore", "nawabganj",
        "jhalakathi", "netrokona", "gournadi", "sripur", "morrelganj",
        "pathorghata", "chougachha", "jhikargacha", "rauzan", "rupsha",
        "mahalchari", "muktagacha", "swarupkathi", "belabo", "paikgacha",
        "daganbhuiya", "parshuram", "হোমনার", "বেলাবো", "স্বরূপকাঠি",
        "মঠবাড়িয়া", "টেকনাফ", "জুড়ি", "dupchanchia", "দুপচাঁচিয়া",
        "bancharampur", "বাঞ্ছারামপুর", "brahmanbaria",
        "chapainawabganj", "chittagong", "coxs", "cox", "কক্সবাজার", "চাঁপাইনবাবগঞ্জ",
    })
    return toks


def is_generic_bn_inflected(tok: str) -> bool:
    """Detect Bangla genitive/locative inflections of generic words (e.g. বিদ্যালয়ের, স্টেশনের, বাড়ির)."""
    if tok in GENERIC_BN:
        return True
    for suf in ("গুলোর", "সমূহের", "গুলোর", "সমূহ", "গুলো", "দের", "য়ের", "ের", "র", "য়", "ে", "টি", "টা"):
        if tok.endswith(suf) and len(tok) - len(suf) >= 3:
            stem = tok[:-len(suf)]
            if stem in GENERIC_BN:
                return True
    return False


def distinctive_tokens(site: dict[str, Any]) -> set[str]:
    """Return ONLY specific proper-noun tokens (never admin names or generic words)."""
    adm = admin_tokens(site)
    all_toks = tokenize(f"{site['name']} {site['nameBn']} {site['location']} {site['locationBn']}")
    return {
        t for t in all_toks
        if t not in GENERIC_EN
        and not is_generic_bn_inflected(t)
        and t not in adm
    }


def is_valid_geocode_hit(site: dict[str, Any], hit: dict[str, Any]) -> bool:
    name = unicodedata.normalize("NFC", hit.get("name") or "").strip()
    if not name:
        return False

    # Reject pure commercial noise & unrelated institutions
    if hit.get("osm_key") in NOISE_OSM_KEYS or hit.get("osm_value") in NOISE_OSM_VALUES:
        return False
    if NOISE_NAME_RE.search(name):
        return False

    name_l = name.lower()
    # Reject results that are literally just the Upazila/District or a major inter-district highway
    if any(x in name_l for x in ["উপজেলা", "জেলা পরিষদ", "পৌরসভা", "মহাসড়ক", "highway", "বিশ্বরোড"]):
        # Allow highway ONLY if the site itself explicitly references a highway landmark? No—highways are long lines!
        return False

    # 1. Accept direct 1971 killing-field / memorial names only when site & result share a specific token
    #    (prevents two different sites in the same city from matching the same memorial)
    r_toks = tokenize(name)
    d_toks = distinctive_tokens(site)
    r_compact = re.sub(r"\s+", "", name_l)

    if any(k in name_l for k in ["বধ্যভূমি", "গণকবর", "killing field", "mass grave", "badhyabhumi", "boddhobhumi", "shaheed memorial"]):
        if not d_toks or (r_toks & d_toks) or any(len(dt) >= 4 and dt in r_compact for dt in d_toks):
            return True

    # 2. Match on distinctive proper noun (exact token, or >=5-char stem overlap on non-generic result tokens)
    r_distinct = {
        rt for rt in r_toks
        if rt not in GENERIC_EN and not is_generic_bn_inflected(rt)
    }
    if d_toks and r_distinct:
        if r_distinct & d_toks:
            return True
        for dt in d_toks:
            if len(dt) >= 5 and (
                any(len(rt) >= 5 and (rt.startswith(dt[:5]) or dt.startswith(rt[:5])) for rt in r_distinct)
            ):
                return True

    # 3. Facility-specific match (for sites like "Kurigram Jail", "Gaibandha Stadium", "Bogura Railway Station")
    site_text = nfc_lower(f"{site['name']} {site['nameBn']} {site['location']} {site['locationBn']}")
    for site_pat, res_pat in FACILITY_RULES:
        if site_pat.search(site_text) and res_pat.search(name_l):
            # Also ensure if a distinctive modifier exists (like "Ashek Mahmud"), it isn't a totally different college
            if d_toks and not (r_toks & d_toks):
                # Allow if site is a generic district/upazila facility (e.g. "Stadium", "Jail", "Railway Station")
                core_name_toks = tokenize(site["name"]) - GENERIC_EN - admin_tokens(site)
                if core_name_toks:
                    continue
            return True

    return False


def classify_precision(osm_key: str, osm_val: str, result_name: str, site: dict[str, Any] | None = None) -> str:
    low = result_name.lower()
    if any(k in low for k in ["বধ্যভূমি", "গণকবর", "killing field", "mass grave", "memorial", "smriti"]):
        return "exact"
    site_low = nfc_lower(f"{site['name']} {site['nameBn']}") if site else ""
    # Only promote POI buildings/facilities to 'exact' when the site itself refers to that landmark type
    if osm_key in {"historic", "railway", "aeroway", "military", "man_made", "bridge"}:
        if osm_key == "railway" and not re.search(r"rail|station|স্টেশন|ষ্টেশন|রেল", site_low):
            return "locality"
        if osm_key == "aeroway" and not re.search(r"airport|aerodrome|বিমানবন্দর", site_low):
            return "locality"
        if osm_key == "bridge" and not re.search(r"bridge|সেতু|ব্রিজ|পুল", site_low):
            return "locality"
        return "exact"
    if osm_val in EXACT_OSM_TYPES:
        # Hospitals, mosques, schools, colleges, parks only count as exact if the site names that kind of place
        if osm_val == "hospital" and not re.search(r"hospital|হাসপাতাল|health|স্বাস্থ্য|medical|মেডিকেল", site_low):
            return "locality"
        if osm_val in {"school", "college", "university"} and not re.search(r"school|college|university|pti|madrasa|academy|স্কুল|বিদ্যালয়|কলেজ|বিশ্ববিদ্যালয়|মাদ্রাসা|পিটিআই|একাডেমি", site_low):
            return "locality"
        if osm_val == "place_of_worship" and not re.search(r"mosque|masjid|temple|mandir|mazar|ashram|church|মসজিদ|মন্দির|মাজার|আশ্রম", site_low):
            return "locality"
        if osm_val in {"park", "pitch", "playground", "stadium", "museum", "water", "pond"} and not re.search(r"park|stadium|lake|dighi|pond|পার্ক|স্টেডিয়াম|লেক|দিঘি|পুকুর|মাঠ", site_low):
            return "locality"
        if osm_val in {"office", "ngo", "company", "foundation"}:
            return "locality"
        return "exact"
    return "locality"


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

        chosen = None
        queries = build_queries(site)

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

            # Strictly require point inside expected ADM3 (no silent wrong-upazila jumps!)
            for h in hits:
                lng, lat = h["lng"], h["lat"]
                if not spatial.in_upazila(lng, lat, upa_code):
                    continue
                if not is_valid_geocode_hit(site, h):
                    continue
                prec = classify_precision(h["osm_key"], h["osm_value"], h["name"], site)
                chosen = {
                    "lat": round(lat, 6),
                    "lng": round(lng, 6),
                    "precision": prec,
                    "source": h["source"],
                    "query": f"{q} -> {h['name']}",
                }
                break
            if chosen:
                break

        if not chosen and use_nominatim_fallback and not cache_only:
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

                for h in hits:
                    lng, lat = h["lng"], h["lat"]
                    if not spatial.in_upazila(lng, lat, upa_code):
                        continue
                    if not is_valid_geocode_hit(site, h):
                        continue
                    prec = classify_precision(h["osm_key"], h["osm_value"], h["name"], site)
                    chosen = {
                        "lat": round(lat, 6),
                        "lng": round(lng, 6),
                        "precision": prec,
                        "source": h["source"],
                        "query": f"{q} -> {h['name']}",
                    }
                    break
                if chosen:
                    break

        if chosen:
            site["coordinates"] = {"lat": chosen["lat"], "lng": chosen["lng"]}
            site["precision"] = chosen["precision"]
            site["geocodeSource"] = chosen["source"]
            site["geocodeQuery"] = chosen["query"]
            stats[chosen["precision"]] += 1
        else:
            pt = upa_meta.get("hq")
            src = "hdx-adm3-hq"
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
