#!/usr/bin/env python3
"""
Validate `data/sites.json`, `data/sources.json`, and `data/details/*.json`
against the official Bangladesh administrative boundaries (`data/admin-lookup.json`,
`data/districts.geojson`, `data/upazilas.geojson`) and build downstream outputs:
  - `data/sites.geojson`     (GeoJSON Point FeatureCollection for WebGIS / GitHub preview)
  - `data/sites-index.json`  (Lightweight flat array for fast V2 map & search indexing)
  - `js/data.js`             (Browser & Node-compatible dataset grouped by the 64 districts)

Run after adding or editing sites or details:
  python3 scripts/validate_and_build.py

Zero third-party dependencies (Python 3 standard library only).
"""

from __future__ import annotations

import argparse
import json
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geocode_sites import SpatialIndex  # noqa: E402
from verify_details import verify_all as verify_details_all  # noqa: E402

VALID_PRECISIONS = {"exact", "locality", "upazila"}
REQUIRED_FIELDS = (
    "id",
    "name",
    "nameBn",
    "location",
    "locationBn",
    "adm1Pcode",
    "division",
    "divisionBn",
    "adm2Pcode",
    "district",
    "districtBn",
    "adm3Pcode",
    "upazila",
    "upazilaBn",
    "coordinates",
    "precision",
)


def load_all_details(details_dir: Path) -> dict[str, dict[str, Any]]:
    merged: dict[str, dict[str, Any]] = {}
    if not details_dir.exists():
        return merged
    for fpath in sorted(details_dir.glob("*.json")):
        doc = json.loads(fpath.read_text(encoding="utf-8"))
        for sid, detail in doc.get("sites", {}).items():
            merged[sid] = detail
    return merged


def sync_detail_metadata(sites_doc: dict[str, Any], details_by_id: dict[str, dict[str, Any]]) -> None:
    """Sync summary index metadata from data/details/*.json into data/sites.json."""
    for s in sites_doc.get("sites", []):
        detail = details_by_id.get(s["id"])
        if detail:
            cits = detail.get("citations") or []
            s["hasDetails"] = True
            s["citationCount"] = len(cits)
            s["sources"] = list(dict.fromkeys(c["sourceId"] for c in cits if c.get("sourceId")))
            dt = detail.get("date")
            if isinstance(dt, dict) and dt.get("iso"):
                s["date"] = dt["iso"]
                s["dateDisplayBn"] = dt.get("displayBn")
                s["dateDisplayEn"] = dt.get("displayEn")
            cas = detail.get("casualties") or {}
            if cas.get("displayBn"):
                s["casualtiesDisplayBn"] = cas["displayBn"]
            if cas.get("displayEn"):
                s["casualtiesDisplayEn"] = cas["displayEn"]
            if cas.get("min") is not None:
                # A cited minimum always wins over an unsourced legacy figure.
                s["casualties"] = cas["min"]
        else:
            s["hasDetails"] = False
            s["citationCount"] = 0


def validate(
    sites_doc: dict[str, Any],
    lookup: dict[str, Any],
    spatial: SpatialIndex,
) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    divs = {d["adm1Pcode"]: d for d in lookup["divisions"]}
    dists = {d["adm2Pcode"]: d for d in lookup["districts"]}
    upas = {u["adm3Pcode"]: u for u in lookup["upazilas"]}

    seen_ids: set[str] = set()
    exact_coords: dict[tuple[float, float], list[str]] = defaultdict(list)

    for idx, s in enumerate(sites_doc.get("sites", [])):
        sid = s.get("id") or f"index-{idx}"
        for field in REQUIRED_FIELDS:
            if s.get(field) is None or s.get(field) == "":
                errors.append(f"[{sid}] Missing required field: {field}")

        if sid in seen_ids:
            errors.append(f"[{sid}] Duplicate site id")
        seen_ids.add(sid)

        for bn_field in ("nameBn", "locationBn", "divisionBn", "districtBn", "upazilaBn"):
            val = s.get(bn_field)
            if isinstance(val, str):
                if "অা" in val:
                    errors.append(f"[{sid}] Decomposed Bangla vowel 'অা' in {bn_field}: {val}")
                if val != unicodedata.normalize("NFC", val):
                    warnings.append(f"[{sid}] Non-NFC Bangla string in {bn_field}")

        a1, a2, a3 = s.get("adm1Pcode"), s.get("adm2Pcode"), s.get("adm3Pcode")
        if a1 not in divs:
            errors.append(f"[{sid}] Invalid adm1Pcode: {a1}")
        if a2 not in dists:
            errors.append(f"[{sid}] Invalid adm2Pcode: {a2}")
        elif dists[a2]["adm1Pcode"] != a1:
            errors.append(f"[{sid}] adm2Pcode {a2} belongs to {dists[a2]['adm1Pcode']}, not {a1}")
        if a3 not in upas:
            errors.append(f"[{sid}] Invalid adm3Pcode: {a3}")
        else:
            u = upas[a3]
            if u["adm2Pcode"] != a2:
                errors.append(f"[{sid}] adm3Pcode {a3} ({u['name']}) belongs to {u['adm2Pcode']}, not {a2}")
            if s.get("district") != u["district"]:
                errors.append(f"[{sid}] district '{s.get('district')}' != canonical '{u['district']}'")
            if s.get("upazila") != u["name"]:
                errors.append(f"[{sid}] upazila '{s.get('upazila')}' != canonical '{u['name']}'")

        prec = s.get("precision")
        if prec not in VALID_PRECISIONS:
            errors.append(f"[{sid}] Invalid precision: {prec}")

        coords = s.get("coordinates") or {}
        lat, lng = coords.get("lat"), coords.get("lng")
        if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)):
            errors.append(f"[{sid}] Invalid coordinates: {coords}")
        else:
            if not (20.4 <= lat <= 26.8 and 87.9 <= lng <= 92.8):
                errors.append(f"[{sid}] Coordinates outside Bangladesh bounds: ({lat}, {lng})")
            elif a2 in dists and not spatial.in_district(lng, lat, a2):
                errors.append(
                    f"[{sid}] Point ({lat}, {lng}) falls OUTSIDE district {a2} ({s.get('district')})"
                )
            elif a3 in upas and not spatial.in_upazila(lng, lat, a3):
                actual = spatial.find_adm3_in_district(lng, lat, a2)
                actual_label = f"{actual['adm3Pcode']} ({actual['name']})" if actual else "none"
                errors.append(
                    f"[{sid}] Point ({lat}, {lng}) falls OUTSIDE upazila {a3} ({s.get('upazila')}); "
                    f"falls in {actual_label}"
                )

            if prec == "exact":
                exact_coords[(round(lat, 5), round(lng, 5))].append(sid)

    for coord, sids in exact_coords.items():
        if len(sids) > 1:
            warnings.append(f"Shared exact coordinate {coord}: {', '.join(sids)}")

    return errors, warnings


def build_sites_geojson(sites_doc: dict[str, Any]) -> dict[str, Any]:
    features = []
    for s in sites_doc["sites"]:
        props = {k: v for k, v in s.items() if k != "coordinates" and v is not None and v != []}
        features.append(
            {
                "type": "Feature",
                "properties": props,
                "geometry": {
                    "type": "Point",
                    "coordinates": [s["coordinates"]["lng"], s["coordinates"]["lat"]],
                },
            }
        )
    return {
        "type": "FeatureCollection",
        "name": "genocide-1971-sites",
        "metadata": sites_doc.get("metadata", {}),
        "features": features,
    }


def build_sites_index(sites_doc: dict[str, Any]) -> dict[str, Any]:
    """Compact flat index for fast V2 map rendering and instant client-side search."""
    items = []
    for s in sites_doc["sites"]:
        entry: dict[str, Any] = {
            "id": s["id"],
            "name": s["name"],
            "nameBn": s["nameBn"],
            "adm1Pcode": s["adm1Pcode"],
            "adm2Pcode": s["adm2Pcode"],
            "adm3Pcode": s["adm3Pcode"],
            "district": s["district"],
            "districtBn": s["districtBn"],
            "upazila": s["upazila"],
            "upazilaBn": s["upazilaBn"],
            "lat": s["coordinates"]["lat"],
            "lng": s["coordinates"]["lng"],
            "precision": s["precision"],
            "category": s.get("category", "killing_field"),
            "hasDetails": bool(s.get("hasDetails")),
            "citationCount": int(s.get("citationCount", 0)),
        }
        if s.get("date"):
            entry["date"] = s["date"]
        if s.get("casualties") is not None:
            entry["casualties"] = s["casualties"]
        items.append(entry)
    return {
        "metadata": sites_doc.get("metadata", {}),
        "totalSites": len(items),
        "enrichedSites": sum(1 for x in items if x["hasDetails"]),
        "sites": items,
    }


def build_data_js(sites_doc: dict[str, Any], lookup: dict[str, Any]) -> str:
    sites_by_dist: dict[str, list[dict[str, Any]]] = defaultdict(list)
    prec_counts = Counter()
    adm3_set: set[str] = set()
    enriched_count = 0

    for s in sites_doc["sites"]:
        sites_by_dist[s["adm2Pcode"]].append(s)
        prec_counts[s["precision"]] += 1
        adm3_set.add(s["adm3Pcode"])
        if s.get("hasDetails"):
            enriched_count += 1

    districts_out = []
    for idx, d in enumerate(sorted(lookup["districts"], key=lambda x: x["nameBn"]), 1):
        d_sites = sites_by_dist.get(d["adm2Pcode"], [])
        clean_sites = []
        for s in d_sites:
            item: dict[str, Any] = {
                "id": s["id"],
                "name": s["name"],
                "nameBn": s["nameBn"],
                "location": s["location"],
                "locationBn": s["locationBn"],
                "adm3Pcode": s["adm3Pcode"],
                "upazila": s["upazila"],
                "upazilaBn": s["upazilaBn"],
                "adm3Type": s.get("adm3Type", "upazila"),
                "coordinates": s["coordinates"],
                "precision": s["precision"],
                "category": s.get("category", "killing_field"),
                "hasDetails": bool(s.get("hasDetails")),
                "citationCount": int(s.get("citationCount", 0)),
            }
            for opt in (
                "casualties",
                "casualtiesDisplayBn",
                "casualtiesDisplayEn",
                "date",
                "dateDisplayBn",
                "dateDisplayEn",
                "sector",
                "note",
                "noteBn",
                "sources",
            ):
                val = s.get(opt)
                if val is not None and val != []:
                    item[opt] = val
            clean_sites.append(item)

        districts_out.append(
            {
                "id": idx,
                "adm2Pcode": d["adm2Pcode"],
                "bbsCode": d["bbsCode"],
                "adm1Pcode": d["adm1Pcode"],
                "name": d["name"],
                "nameBn": d["nameBn"],
                "division": d["division"],
                "divisionBn": d["divisionBn"],
                "centroid": d.get("centroid"),
                "siteCount": len(clean_sites),
                "enrichedCount": sum(1 for x in clean_sites if x["hasDetails"]),
                "sites": clean_sites,
            }
        )

    payload = {
        "metadata": {
            **sites_doc.get("metadata", {}),
            "totalSites": len(sites_doc["sites"]),
            "enrichedSites": enriched_count,
        },
        "intro": sites_doc["intro"],
        "stats": {
            "totalDistricts": len(districts_out),
            "documentedSites": len(sites_doc["sites"]),
            "enrichedSites": enriched_count,
            "mappedUpazilas": len(adm3_set),
            "precisionBreakdown": {
                "exact": prec_counts["exact"],
                "locality": prec_counts["locality"],
                "upazila": prec_counts["upazila"],
            },
            "verifiedCitations": sum(int(x.get("citationCount") or 0) for x in sites_doc["sites"]),
            "coverage": "100% of Bangladesh",
        },
        "districts": districts_out,
    }

    header = (
        "// AUTO-GENERATED from data/sites.json, data/details/*.json, and data/admin-lookup.json\n"
        "// Do not edit by hand — update data/sites.json or data/details/ and run:\n"
        "//   python3 scripts/validate_and_build.py\n\n"
    )
    body = f"const genocideData = {json.dumps(payload, ensure_ascii=False, indent=2)};\n\n"
    footer = (
        "// Export for use in Node.js scripts and tests\n"
        "if (typeof module !== 'undefined' && module.exports) {\n"
        "  module.exports = genocideData;\n"
        "}\n"
    )
    return header + body + footer


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Validate data/sites.json + data/details/*.json and build data/sites.geojson, data/sites-index.json & js/data.js."
    )
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument("--check-only", action="store_true", help="Only run validation without writing outputs")
    args = parser.parse_args()

    repo = args.repo
    sites_path = repo / "data/sites.json"
    lookup_path = repo / "data/admin-lookup.json"
    districts_path = repo / "data/districts.geojson"
    upazilas_path = repo / "data/upazilas.geojson"
    details_dir = repo / "data/details"

    sites_doc = json.loads(sites_path.read_text(encoding="utf-8"))
    lookup = json.loads(lookup_path.read_text(encoding="utf-8"))
    districts_gj = json.loads(districts_path.read_text(encoding="utf-8"))
    upazilas_gj = json.loads(upazilas_path.read_text(encoding="utf-8"))

    # Sync detail metadata in memory before validation/build
    details_by_id = load_all_details(details_dir)
    sync_detail_metadata(sites_doc, details_by_id)

    spatial = SpatialIndex(districts_gj, upazilas_gj)
    errors, warnings = validate(sites_doc, lookup, spatial)

    # Also validate details + citations
    d_errors, d_warnings, d_stats = verify_details_all(repo)
    errors.extend(d_errors)
    warnings.extend(d_warnings)

    prec = Counter(s.get("precision") for s in sites_doc.get("sites", []))
    print(f"Validated {len(sites_doc.get('sites', []))} sites across {len(lookup['districts'])} districts.")
    print(
        f"Precision breakdown: exact={prec['exact']}, locality={prec['locality']}, upazila={prec['upazila']}"
    )
    if d_stats:
        print(
            f"Details & citations: {d_stats.get('enrichedSites', 0)} enriched sites across "
            f"{d_stats.get('detailFiles', 0)} detail files | "
            f"{d_stats.get('totalCitations', 0)} citations "
            f"({d_stats.get('verbatimVerified', 0)} verbatim-verified)."
        )

    if warnings:
        print(f"\nWarnings ({len(warnings)}):")
        for w in warnings[:30]:
            print(f"  WARN: {w}")
        if len(warnings) > 30:
            print(f"  ... and {len(warnings) - 30} more warnings")

    if errors:
        print(f"\nErrors ({len(errors)}):")
        for e in errors[:40]:
            print(f"  ERROR: {e}")
        if len(errors) > 40:
            print(f"  ... and {len(errors) - 40} more errors")
        sys.exit(1)

    print("Validation PASSED (0 errors, 100% spatial & citation verified).")
    if args.check_only:
        return

    sites_doc.setdefault("metadata", {})["totalSites"] = len(sites_doc["sites"])
    sites_doc["metadata"]["enrichedSites"] = sum(1 for s in sites_doc["sites"] if s.get("hasDetails"))
    sites_path.write_text(json.dumps(sites_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    sites_gj = build_sites_geojson(sites_doc)
    sites_gj_path = repo / "data/sites.geojson"
    sites_gj_path.write_text(json.dumps(sites_gj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {sites_gj_path} ({sites_gj_path.stat().st_size / 1024:.1f} KB)")

    sites_idx = build_sites_index(sites_doc)
    sites_idx_path = repo / "data/sites-index.json"
    sites_idx_path.write_text(json.dumps(sites_idx, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {sites_idx_path} ({sites_idx_path.stat().st_size / 1024:.1f} KB)")

    data_js_path = repo / "js/data.js"
    data_js_path.write_text(build_data_js(sites_doc, lookup), encoding="utf-8")
    print(f"Wrote {data_js_path} ({data_js_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
