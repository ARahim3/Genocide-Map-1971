#!/usr/bin/env python3
"""
Regression tests for the geocoder's match rules (scripts/geocode_sites.py).

Every case is a real false pin that once had to be corrected by hand, or a true
match that must keep working. Run: python3 scripts/test_geocode_rules.py
Zero third-party dependencies (Python 3 standard library only).
"""

from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import geocode_sites as g  # noqa: E402

LOOKUP = json.loads((ROOT / "data/admin-lookup.json").read_text(encoding="utf-8"))
UPA = {(u["adm2Pcode"], u["name"]): u["adm3Pcode"] for u in LOOKUP["upazilas"]}
DIST = {d["name"]: d["adm2Pcode"] for d in LOOKUP["districts"]}
# Place names normally come from cached OSM place results; these are the ones the cases need.
PLACE_HITS = {"q": [{"name": n, "osm_key": "place", "osm_value": "suburb"} for n in ("Mirpur", "মিরপুর", "Pragpur")]}


def site(district: str, upazila: str, name: str, name_bn: str, location: str = "", location_bn: str = "") -> dict:
    return {"name": name, "nameBn": name_bn, "location": location, "locationBn": location_bn,
            "district": district, "adm3Pcode": UPA[(DIST[district], upazila)]}


def hit(name: str, key: str, value: str) -> dict:
    return {"name": name, "osm_key": key, "osm_value": value}


def judge(s: dict, h: dict):
    res = g.evaluate_hit(s, g.site_profile(s), h)
    return res[0] if res else None


class RejectsKnownFalsePins(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        g.init_name_tables(LOOKUP, PLACE_HITS)

    def test_own_upazila_in_another_spelling(self):        # HDX "Baralekha" vs posts' "Barlekha"
        s = site("Moulvibazar", "Baralekha", "Daser Bazar Killing Field", "দাসের বাজার বধ্যভূমি",
                 "Beside the mosque adjoining Daser Bazar, Barlekha")
        self.assertIsNone(judge(s, hit("BURO Bangladesh - Barlekha Branch", "office", "ngo")))

    def test_another_districts_name(self):
        s = site("Jashore", "Sharsha", "Jamtala Mass Grave", "জামতলার গণকবর",
                 "Beside the Jashore–Satkhira highway near Jamtala Bazar, Sharsha")
        self.assertIsNone(judge(s, hit("Navaran Satkhira Mor Bus Station", "amenity", "bus_station")))

    def test_shared_prefix_is_not_a_match(self):           # Kulbati vs Kulbaria
        s = site("Meherpur", "Meherpur Sadar", "Terghoria (Bil Kulbati) Killing Field", "তেড়ঘড়িয়া বধ্যভূমি",
                 "Bil Kulbati, Terghoria village, border area, Meherpur Sadar")
        self.assertIsNone(judge(s, hit("Kulbaria High School", "amenity", "school")))

    def test_reference_landmark_does_not_validate(self):   # "north of the memorial"
        s = site("Dhaka", "Dhaka North City Corporation", "Shirnirtek Killing Field", "শিরনিরটেক বধ্যভূমি",
                 "Shirnirtek beside Beribadh (north of Mirpur Martyred Intellectuals Memorial), Mirpur",
                 "শিরনিরটেক (মিরপুর শহীদ বুদ্ধিজীবী স্মৃতিসৌধের উত্তরে বেড়িবাঁধ সংলগ্ন), মিরপুর")
        self.assertIsNone(judge(s, hit("শহীদ বুদ্ধিজীবী স্মৃতিসৌধ", "historic", "monument")))

    def test_same_type_different_facility(self):           # Mirpur College is not Bangla College
        s = site("Dhaka", "Dhaka North City Corporation", "Mirpur Bangla College Killing Field",
                 "মিরপুর বাংলা কলেজ বধ্যভূমি", "Behind Govt. Bangla College (mango orchard and deep pit), Mirpur")
        self.assertIsNone(judge(s, hit("মিরপুর কলেজ", "amenity", "college")))

    def test_boys_school_is_not_girls_school(self):
        s = site("Dhaka", "Dhaka South City Corporation", "Dhanmondi Girls High School Torture & Killing Center",
                 "ধানমন্ডি বালিকা বিদ্যালয় নির্যাতন ও হত্যাকেন্দ্র", "Dhanmondi Government Girls High School, Dhanmondi")
        self.assertIsNone(judge(s, hit("Dhanmondi Govt. Boys' High School", "amenity", "school")))

    def test_conflicting_numbers(self):                    # Mirpur 2 vs Sections 11-12
        s = site("Dhaka", "Dhaka North City Corporation", "Mirpur 30 January 1972 Battle & Massacre",
                 "মিরপুর ৩০ জানুয়ারি ১৯৭২ যুদ্ধ ও গণহত্যা", "Mirpur (Sections 11–12 & Bihari-held enclaves)")
        self.assertIsNone(judge(s, hit("Mirpur Road No.14", "highway", "residential")))

    def test_river_line_is_not_a_pin(self):
        s = site("Kishoreganj", "Kishoreganj Sadar", "Manipurghat Killing Field", "মণিপুরঘাট বধ্যভূমি",
                 "Manipurghat on the Narsunda River, Kishoreganj town", "নরসুন্দা নদীর মণিপুরঘাট, কিশোরগঞ্জ শহর")
        self.assertIsNone(judge(s, hit("নরসুন্দা নদী", "waterway", "river")))

    def test_connector_road_between_two_places(self):
        s = site("Cumilla", "Laksam", "Muzaffarganj (Mudaffarganj) Mass Grave", "মুজাফফরগঞ্জ গণকবর",
                 "Muzaffarganj (Mudaffarganj), Laksam")
        self.assertIsNone(judge(s, hit("Laksam - Mudafarganj Rd", "highway", "secondary")))

    def test_wrong_direction(self):                        # West Hinguli is not East Hinguli
        s = site("Chattogram", "Mirsarai", "West Hinguli Killing Field", "পশ্চিম হিঙ্গুলী বধ্যভূমি", "West Hinguli, Mirsarai")
        self.assertIsNone(judge(s, hit("East Hinguli Bazar", "amenity", "marketplace")))

    def test_national_slogan_is_not_a_place_name(self):   # a campus "Joy Bangla Chattar" is not Joy Bangla Pond
        s = site("Gopalganj", "Gopalganj Sadar", "Joy Bangla Pond Killing Field", "জয়বাংলা পুকুর বধ্যভূমি",
                 "Pond beside Gopalganj Sadar Upazila Parishad")
        self.assertIsNone(judge(s, hit("Joy Bangla Chattar", "historic", "memorial")))

    def test_upazila_name_run_together(self):              # "FaridpurUpazila Health Complex"
        s = site("Pabna", "Faridpur", "Hadol Killing Field", "হাদল বধ্যভূমি", "Hadol village, Faridpur Upazila")
        self.assertIsNone(judge(s, hit("FaridpurUpazila Health Complex", "amenity", "hospital")))

    def test_junction_is_not_the_ferry_ghat(self):
        s = site("Khulna", "Khulna City Corporation", "Ferry Ghat (Ferighat) Killing Field", "ফেরিঘাট বধ্যভূমি",
                 "Ferry ghat area, Khulna city")
        self.assertIsNone(judge(s, hit("ফেরিঘাট মোড়", "junction", "yes")))


class KeepsTrueMatches(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        g.init_name_tables(LOOKUP, PLACE_HITS)

    def test_named_facility_is_exact(self):
        s = site("Kushtia", "Daulatpur", "Pragpur High School Mass Grave", "প্রাগপুর উচ্চ বিদ্যালয় গণকবর",
                 "Pragpur High School grounds, Daulatpur")
        self.assertEqual(judge(s, hit("Pragpur High School", "amenity", "school")), "exact")

    def test_spelling_variant_of_the_site_itself(self):    # Rajarbag / RajarBagh
        s = site("Dhaka", "Dhaka South City Corporation", "Rajarbag Police Line Torture Center & Killing Field",
                 "রাজারবাগ পুলিশ লাইন্স নির্যাতনকেন্দ্র ও বধ্যভূমি", "Rajarbag Police Lines, Shantinagar–Malibagh area")
        self.assertEqual(judge(s, hit("RajarBagh Police Line", "amenity", "police")), "exact")

    def test_town_facility_rule(self):                     # "<district> Stadium"
        s = site("Gaibandha", "Gaibandha Sadar", "Stadium Killing Field", "স্টেডিয়াম বধ্যভূমি", "Gaibandha town")
        self.assertEqual(judge(s, hit("Gaibandha Stadium", "leisure", "stadium")), "exact")

    def test_ferry_ghat_rule(self):
        s = site("Khulna", "Khulna City Corporation", "Ferry Ghat (Ferighat) Killing Field", "ফেরিঘাট বধ্যভূমি",
                 "Ferry ghat area, Khulna city")
        self.assertEqual(judge(s, hit("Rupsha Ferry Ghat", "amenity", "ferry_terminal")), "exact")

    def test_bilingual_name_one_script_suffices(self):     # "Pomara" (EN) vs site "Pomra"; Bangla half matches
        s = site("Chattogram", "Rangunia", "Pomra Mass Grave", "পোমরা গণকবর", "Pomra, Rangunia")
        self.assertEqual(judge(s, hit("Pomara High School পোমরা উচ্চ বিদ্যালয়", "amenity", "school")), "locality")

    def test_area_feature_is_locality(self):
        s = site("Habiganj", "Chunarughat", "Lalchand Tea Garden Killing Field", "লালচাঁদ চা বাগান বধ্যভূমি",
                 "Lalchand Tea Garden, Chunarughat")
        self.assertEqual(judge(s, hit("Lalchand Tea Estate", "landuse", "industrial")), "locality")

    def test_airport_is_never_exact(self):
        s = site("Moulvibazar", "Kamalganj", "Shamshernagar Airbase Killing Field", "শমশেরনগর বিমানঘাঁটি বধ্যভূমি",
                 "Shamshernagar airbase, Kamalganj")
        self.assertEqual(judge(s, hit("শমশেরনগর বিমানবন্দর", "aeroway", "aerodrome")), "locality")

    def test_shared_acronym(self):                         # MC College
        s = site("Sylhet", "Sylhet City Corporation", "MC College Killing Field", "এমসি কলেজ বধ্যভূমি", "MC College, Sylhet")
        self.assertEqual(judge(s, hit("MC College Sports Field", "leisure", "pitch")), "locality")

    def test_village_place_is_locality(self):
        s = site("Dhaka", "Dhaka North City Corporation", "Golartek Killing Field & Mass Grave", "গোলারটেক বধ্যভূমি",
                 "Golartek Eidgah Field well, Mirpur")
        self.assertEqual(judge(s, hit("গোলারটেক", "place", "quarter")), "locality")

    def test_no_number_for_named_numbers(self):            # "১ নং খেয়া ঘাট" is a name, not a section
        s = site("Narayanganj", "Bandar", "Bandar Ferry Ghat Killing Field", "বন্দর খেয়াঘাট বধ্যভূমি", "Bandar ferry ghat")
        self.assertIsNotNone(judge(s, hit("১ নং খেয়া ঘাট, বন্দর", "amenity", "ferry_terminal")))


if __name__ == "__main__":
    unittest.main(verbosity=1)
