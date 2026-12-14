#!/usr/bin/env python3
"""
Build web-optimized Bangladesh administrative boundary GeoJSON files
(Divisions ADM1, Districts ADM2, Upazilas & City Corporations ADM3)
and a unified bilingual lookup table (`data/admin-lookup.json`)
from the official UN OCHA HDX COD-AB (`cod-ab-bgd`) GeoJSON archive
and BBS/bangladesh-geocode Bangla name tables.

Zero third-party dependencies (Python 3 standard library only).
Uses topology-preserving shared-arc Douglas-Peucker simplification so
adjacent districts and upazilas share identical boundary vertices with
no hairline gaps or slivers.
"""

from __future__ import annotations

import argparse
import json
import math
import re
import unicodedata
import zipfile
from collections import defaultdict
from pathlib import Path
from typing import Any

CITY_CORPORATION_BN = {
    "Barishal City Corporation": "বরিশাল সিটি কর্পোরেশন",
    "Chattogram City Corporation": "চট্টগ্রাম সিটি কর্পোরেশন",
    "Cumilla City Corporation": "কুমিল্লা সিটি কর্পোরেশন",
    "Dhaka North City Corporation": "ঢাকা উত্তর সিটি কর্পোরেশন",
    "Dhaka South City Corporation": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
    "Gazipur City Corporation": "গাজীপুর সিটি কর্পোরেশন",
    "Khulna City Corporation": "খুলনা সিটি কর্পোরেশন",
    "Mymensingh City Corporation": "ময়মনসিংহ সিটি কর্পোরেশন",
    "Narayanganj City Corporation": "নারায়ণগঞ্জ সিটি কর্পোরেশন",
    "Rajshahi City Corporation": "রাজশাহী সিটি কর্পোরেশন",
    "Rangpur City Corporation": "রংপুর সিটি কর্পোরেশন",
    "Sylhet City Corporation": "সিলেট সিটি কর্পোরেশন",
}

DISTRICT_ALIASES = {
    "barisal": "barishal",
    "bogra": "bogura",
    "chittagong": "chattogram",
    "comilla": "cumilla",
    "jessore": "jashore",
    "chapainawabganj": "chapainababganj",
    "nawabganj": "chapainababganj",
    "jhalakathi": "jhalokati",
    "netrokona": "netrakona",
    "maulvibazar": "moulvibazar",
    "brahamanbaria": "brahmanbaria",
    "khagrachari": "khagrachhari",
}


def norm_en(text: str) -> str:
    return re.sub(r"[^a-z0-9]", "", text.lower().strip())


def norm_bn(text: str) -> str:
    return unicodedata.normalize("NFC", text.strip())


def load_geocode_table(path: Path) -> list[dict[str, Any]]:
    raw = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(raw, list):
        for entry in raw:
            if isinstance(entry, dict) and entry.get("type") == "table":
                return entry["data"]
    return raw


def perp_dist_sq(p: tuple[float, float], a: tuple[float, float], b: tuple[float, float]) -> float:
    ax, ay = a
    bx, by = b
    px, py = p
    dx = bx - ax
    dy = by - ay
    if dx == 0.0 and dy == 0.0:
        return (px - ax) ** 2 + (py - ay) ** 2
    t = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)
    if t < 0.0:
        t = 0.0
    elif t > 1.0:
        t = 1.0
    cx = ax + t * dx
    cy = ay + t * dy
    return (px - cx) ** 2 + (py - cy) ** 2


def douglas_peucker(pts: list[tuple[float, float]], tol: float) -> list[tuple[float, float]]:
    """Iterative Douglas-Peucker polyline simplification."""
    n = len(pts)
    if n <= 2 or tol <= 0:
        return pts
    tol_sq = tol * tol
    keep = bytearray(n)
    keep[0] = 1
    keep[n - 1] = 1
    stack = [(0, n - 1)]
    while stack:
        start, end = stack.pop()
        a = pts[start]
        b = pts[end]
        max_d = -1.0
        max_i = -1
        for i in range(start + 1, end):
            d = perp_dist_sq(pts[i], a, b)
            if d > max_d:
                max_d = d
                max_i = i
        if max_d > tol_sq and max_i != -1:
            keep[max_i] = 1
            stack.append((start, max_i))
            stack.append((max_i, end))
    return [pts[i] for i in range(n) if keep[i]]


def ring_area_abs(ring: list[tuple[float, float]]) -> float:
    """Unsigned planar ring area (deg^2) via shoelace formula."""
    area = 0.0
    for i in range(len(ring) - 1):
        x1, y1 = ring[i]
        x2, y2 = ring[i + 1]
        area += x1 * y2 - x2 * y1
    return abs(area) * 0.5


def simplify_ring_closed(ring: list[tuple[float, float]], tol: float) -> list[tuple[float, float]]:
    """Simplify a closed ring with no shared junctions."""
    pts = ring[:-1] if ring and ring[0] == ring[-1] else list(ring)
    if len(pts) <= 3:
        return ring
    # Split at farthest point from pts[0] so DP handles closed loops cleanly
    p0 = pts[0]
    far_i = max(range(1, len(pts)), key=lambda i: (pts[i][0] - p0[0]) ** 2 + (pts[i][1] - p0[1]) ** 2)
    a = douglas_peucker(pts[: far_i + 1], tol)
    b = douglas_peucker(pts[far_i:] + [p0], tol)
    out = a[:-1] + b
    if len(out) < 4:
        return ring
    if out[0] != out[-1]:
        out.append(out[0])
    return out


def extract_polygons(geom: dict[str, Any]) -> list[list[list[tuple[float, float]]]]:
    gtype = geom["type"]
    coords = geom["coordinates"]
    if gtype == "Polygon":
        polys = [coords]
    elif gtype == "MultiPolygon":
        polys = coords
    else:
        raise ValueError(f"Unsupported geometry type: {gtype}")
    result = []
    for poly in polys:
        rings = []
        for ring in poly:
            # Quantize to 5 decimals (~1.1m) and collapse consecutive duplicates
            q = []
            for pt in ring:
                c = (round(pt[0], 5), round(pt[1], 5))
                if not q or q[-1] != c:
                    q.append(c)
            if len(q) >= 3:
                if q[0] != q[-1]:
                    q.append(q[0])
                if len(q) >= 4:
                    rings.append(q)
        if rings:
            result.append(rings)
    return result


def simplify_feature_collection_topology(
    features: list[dict[str, Any]],
    tol: float,
    min_island_area: float,
    decimals: int = 4,
) -> list[dict[str, Any]]:
    """
    Topology-preserving simplification across all polygons in a FeatureCollection.
    Shared edges between neighboring features are identified as canonical arcs,
    simplified once, and reassembled identically in both neighbors.
    """
    # Step 1: Parse and quantize all polygons
    parsed = [extract_polygons(f["geometry"]) for f in features]

    # Step 2: Build vertex adjacency across all rings to find topological junctions
    neighbors: dict[tuple[float, float], set[tuple[float, float]]] = defaultdict(set)
    feat_touch: dict[tuple[float, float], set[int]] = defaultdict(set)

    for fi, polys in enumerate(parsed):
        for poly in polys:
            for ring in poly:
                pts = ring[:-1]
                n = len(pts)
                for i, p in enumerate(pts):
                    neighbors[p].add(pts[(i - 1) % n])
                    neighbors[p].add(pts[(i + 1) % n])
                    feat_touch[p].add(fi)

    junctions: set[tuple[float, float]] = set()
    for p, nbrs in neighbors.items():
        if len(nbrs) != 2:
            junctions.add(p)
        else:
            # Also mark junction if feature membership changes across neighbors
            ft = feat_touch[p]
            if any(feat_touch[nb] != ft for nb in nbrs):
                junctions.add(p)

    # Step 3: Cache simplified canonical arcs
    arc_cache: dict[tuple[tuple[float, float], ...], list[tuple[float, float]]] = {}

    def simplify_arc(arc: list[tuple[float, float]]) -> list[tuple[float, float]]:
        if len(arc) <= 2:
            return arc
        rev = arc[0] > arc[-1] or (arc[0] == arc[-1] and len(arc) > 2 and arc[1] > arc[-2])
        canon = tuple(reversed(arc)) if rev else tuple(arc)
        simp = arc_cache.get(canon)
        if simp is None:
            simp = douglas_peucker(list(canon), tol)
            arc_cache[canon] = simp
        return list(reversed(simp)) if rev else list(simp)

    def simplify_ring(ring: list[tuple[float, float]]) -> list[tuple[float, float]]:
        pts = ring[:-1]
        n = len(pts)
        j_indices = [i for i, p in enumerate(pts) if p in junctions]
        if not j_indices:
            return simplify_ring_closed(ring, tol)
        # Rotate so ring starts at a junction
        start = j_indices[0]
        rot = pts[start:] + pts[:start]
        rot_j = [i for i, p in enumerate(rot) if p in junctions]
        rot_j.append(n)  # close loop back to index 0
        out: list[tuple[float, float]] = []
        for idx in range(len(rot_j) - 1):
            a = rot_j[idx]
            b = rot_j[idx + 1]
            arc = rot[a:b] + [rot[0]] if b == n else rot[a : b + 1]
            simp = simplify_arc(arc)
            if out:
                out.extend(simp[1:])
            else:
                out.extend(simp)
        if len(out) < 4:
            return ring
        if out[0] != out[-1]:
            out.append(out[0])
        return out

    # Step 4: Reassemble simplified geometries
    out_geoms: list[dict[str, Any]] = []
    for polys in parsed:
        # Sort polygons by outer ring area descending so we always keep the main polygon
        polys_with_area = [(ring_area_abs(poly[0]), poly) for poly in polys]
        polys_with_area.sort(key=lambda x: x[0], reverse=True)

        kept_polys = []
        for idx, (area, poly) in enumerate(polys_with_area):
            if idx > 0 and area < min_island_area:
                continue
            new_rings = []
            for r_idx, ring in enumerate(poly):
                if r_idx > 0 and ring_area_abs(ring) < min_island_area:
                    continue
                sring = simplify_ring(ring)
                # Round final output coordinates
                rounded = []
                for x, y in sring:
                    pt = [round(x, decimals), round(y, decimals)]
                    if not rounded or rounded[-1] != pt:
                        rounded.append(pt)
                if len(rounded) >= 3:
                    if rounded[0] != rounded[-1]:
                        rounded.append(rounded[0])
                    if len(rounded) >= 4:
                        new_rings.append(rounded)
            if new_rings:
                kept_polys.append(new_rings)

        if len(kept_polys) == 1:
            out_geoms.append({"type": "Polygon", "coordinates": kept_polys[0]})
        else:
            out_geoms.append({"type": "MultiPolygon", "coordinates": kept_polys})

    return out_geoms


def count_vertices(geom: dict[str, Any]) -> int:
    def walk(c: Any) -> int:
        if isinstance(c[0], (int, float)):
            return 1
        return sum(walk(x) for x in c)

    return walk(geom["coordinates"])


def build(
    hdx_zip: Path,
    hdx_meta_path: Path | None,
    geocode_dir: Path,
    out_dir: Path,
) -> None:
    divs_bg = load_geocode_table(geocode_dir / "bd_geocode_divisions.json")
    dists_bg = load_geocode_table(geocode_dir / "bd_geocode_districts.json")
    upas_bg = load_geocode_table(geocode_dir / "bd_geocode_upazilas.json")

    div_bn_map: dict[str, str] = {}
    for d in divs_bg:
        k = norm_en(d["name"])
        bn = norm_bn(d["bn_name"])
        div_bn_map[k] = bn
        if k in DISTRICT_ALIASES:
            div_bn_map[DISTRICT_ALIASES[k]] = bn

    dist_id_to_en = {d["id"]: d["name"] for d in dists_bg}
    dist_bn_map: dict[str, str] = {}
    for d in dists_bg:
        k = norm_en(d["name"])
        bn = norm_bn(d["bn_name"])
        dist_bn_map[k] = bn
        if k in DISTRICT_ALIASES:
            dist_bn_map[DISTRICT_ALIASES[k]] = bn

    upa_bn_map: dict[tuple[str, str], str] = {}
    for u in upas_bg:
        dn = dist_id_to_en.get(u["district_id"], "")
        dk = norm_en(dn)
        dk_canon = DISTRICT_ALIASES.get(dk, dk)
        uk = norm_en(u["name"])
        bn = norm_bn(u["bn_name"])
        upa_bn_map[(dk, uk)] = bn
        upa_bn_map[(dk_canon, uk)] = bn

    with zipfile.ZipFile(hdx_zip) as z:
        raw_adm1 = json.loads(z.read("bgd_admin1.geojson"))
        raw_adm2 = json.loads(z.read("bgd_admin2.geojson"))
        raw_adm3 = json.loads(z.read("bgd_admin3.geojson"))
        raw_points = json.loads(z.read("bgd_adminpoints.geojson"))
        raw_capitals = json.loads(z.read("bgd_admincapitals.geojson"))

    # Interior representative points keyed by pcode (ADM1/2/3)
    interior_pts: dict[str, list[float]] = {}
    for f in raw_points["features"]:
        pcode = f["properties"].get("pcode")
        coords = f["geometry"]["coordinates"]
        if pcode and coords:
            interior_pts[pcode] = [round(coords[0], 5), round(coords[1], 5)]

    # Upazila HQ/capital points keyed by BBS srcid
    hq_pts: dict[str, list[float]] = {}
    for f in raw_capitals["features"]:
        p = f["properties"]
        srcid = p.get("adm3_pcode")
        x = p.get("x_coord")
        y = p.get("y_coord")
        if srcid and x is not None and y is not None:
            hq_pts[srcid] = [round(float(x), 5), round(float(y), 5)]

    # Dataset provenance metadata
    meta = {
        "source": "UN OCHA HDX COD-AB (Bangladesh Bureau of Statistics / BBS)",
        "datasetSlug": "cod-ab-bgd",
        "datasetUrl": "https://data.humdata.org/dataset/cod-ab-bgd",
        "license": "CC BY-IGO",
        "validFrom": raw_adm2["features"][0]["properties"].get("valid_from"),
        "bilingualSource": "Bangladesh Bureau of Statistics / nuhil/bangladesh-geocode",
    }
    if hdx_meta_path and hdx_meta_path.exists():
        hdx_res = json.loads(hdx_meta_path.read_text(encoding="utf-8")).get("result", {})
        meta["hdxLastModified"] = hdx_res.get("last_modified")
        meta["datasetDate"] = hdx_res.get("dataset_date")

    def resolve_div_bn(name: str) -> str:
        k = norm_en(name)
        k = DISTRICT_ALIASES.get(k, k)
        if k in div_bn_map:
            return div_bn_map[k]
        raise KeyError(f"Missing Bangla name for division: {name}")

    def resolve_dist_bn(name: str) -> str:
        k = norm_en(name)
        k = DISTRICT_ALIASES.get(k, k)
        if k in dist_bn_map:
            return dist_bn_map[k]
        raise KeyError(f"Missing Bangla name for district: {name}")

    def resolve_upa_bn(dist_name: str, upa_name: str) -> str:
        if upa_name in CITY_CORPORATION_BN:
            return norm_bn(CITY_CORPORATION_BN[upa_name])
        dk = norm_en(dist_name)
        dk_canon = DISTRICT_ALIASES.get(dk, dk)
        uk = norm_en(upa_name)
        bn = upa_bn_map.get((dk_canon, uk)) or upa_bn_map.get((dk, uk))
        if bn:
            return bn
        raise KeyError(f"Missing Bangla name for upazila: {dist_name} / {upa_name}")

    # Simplify topologies
    # Tolerances tuned for crisp web visuals and compact size:
    # ADM1: ~250m (0.0022 deg), ADM2: ~180m (0.0016 deg), ADM3: ~110m (0.0010 deg)
    specs = [
        ("divisions.geojson", raw_adm1["features"], 0.0022, 0.00015, 4, 1),
        ("districts.geojson", raw_adm2["features"], 0.0016, 0.00010, 4, 2),
        ("upazilas.geojson", raw_adm3["features"], 0.0010, 0.00004, 4, 3),
    ]

    lookup_divisions: list[dict[str, Any]] = []
    lookup_districts: list[dict[str, Any]] = []
    lookup_upazilas: list[dict[str, Any]] = []

    out_dir.mkdir(parents=True, exist_ok=True)

    for filename, raw_feats, tol, min_island, decimals, level in specs:
        geoms = simplify_feature_collection_topology(raw_feats, tol=tol, min_island_area=min_island, decimals=decimals)
        out_feats = []
        total_v = 0
        for feat, geom in zip(raw_feats, geoms):
            p = feat["properties"]
            total_v += count_vertices(geom)
            if level == 1:
                pcode = p["adm1_pcode"]
                name = p["adm1_name"]
                name_bn = resolve_div_bn(name)
                props = {
                    "adm1Pcode": pcode,
                    "bbsCode": p["adm1_srcid"],
                    "name": name,
                    "nameBn": name_bn,
                    "areaSqkm": round(float(p["area_sqkm"]), 2),
                }
                pt = interior_pts.get(pcode)
                lookup_divisions.append({**props, "centroid": {"lng": pt[0], "lat": pt[1]} if pt else None})
            elif level == 2:
                pcode = p["adm2_pcode"]
                name = p["adm2_name"]
                name_bn = resolve_dist_bn(name)
                div_name = p["adm1_name"]
                div_bn = resolve_div_bn(div_name)
                props = {
                    "adm2Pcode": pcode,
                    "bbsCode": p["adm2_srcid"],
                    "name": name,
                    "nameBn": name_bn,
                    "adm1Pcode": p["adm1_pcode"],
                    "division": div_name,
                    "divisionBn": div_bn,
                    "areaSqkm": round(float(p["area_sqkm"]), 2),
                }
                pt = interior_pts.get(pcode)
                lookup_districts.append({**props, "centroid": {"lng": pt[0], "lat": pt[1]} if pt else None})
            else:
                pcode = p["adm3_pcode"]
                name = p["adm3_name"]
                dist_name = p["adm2_name"]
                div_name = p["adm1_name"]
                name_bn = resolve_upa_bn(dist_name, name)
                dist_bn = resolve_dist_bn(dist_name)
                div_bn = resolve_div_bn(div_name)
                unit_type = "city_corporation" if "City Corporation" in name else "upazila"
                props = {
                    "adm3Pcode": pcode,
                    "bbsCode": p["adm3_srcid"],
                    "name": name,
                    "nameBn": name_bn,
                    "type": unit_type,
                    "adm2Pcode": p["adm2_pcode"],
                    "district": dist_name,
                    "districtBn": dist_bn,
                    "adm1Pcode": p["adm1_pcode"],
                    "division": div_name,
                    "divisionBn": div_bn,
                    "areaSqkm": round(float(p["area_sqkm"]), 2),
                }
                pt = interior_pts.get(pcode)
                hq = hq_pts.get(p["adm3_srcid"])
                lookup_upazilas.append(
                    {
                        **props,
                        "centroid": {"lng": pt[0], "lat": pt[1]} if pt else None,
                        "hq": {"lng": hq[0], "lat": hq[1]} if hq else None,
                    }
                )
            out_feats.append({"type": "Feature", "properties": props, "geometry": geom})

        fc = {
            "type": "FeatureCollection",
            "name": filename.replace(".geojson", ""),
            "metadata": meta,
            "features": out_feats,
        }
        out_path = out_dir / filename
        out_path.write_text(json.dumps(fc, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        size_kb = out_path.stat().st_size / 1024
        print(f"Wrote {out_path.name:20s}: {len(out_feats):3d} features | {total_v:6,d} vertices | {size_kb:7.1f} KB")

    # Sort lookup arrays cleanly
    lookup_divisions.sort(key=lambda x: x["adm1Pcode"])
    lookup_districts.sort(key=lambda x: x["adm2Pcode"])
    lookup_upazilas.sort(key=lambda x: x["adm3Pcode"])

    # HDX gives Sadar upazilas and city corporations no capital of their own (they share the district's), so
    # fill those HQ points from data/hq-supplement.json: OpenStreetMap town/HQ features inside each unit.
    supplement = out_dir / "hq-supplement.json"
    if supplement.exists():
        extra = json.loads(supplement.read_text(encoding="utf-8")).get("hq", {})
        for u in lookup_upazilas:
            e = extra.get(u["adm3Pcode"])
            if e and not u.get("hq"):
                u["hq"] = {"lng": e["lng"], "lat": e["lat"]}
                u["hqSource"] = "osm"

    lookup = {
        "metadata": meta,
        "counts": {
            "divisions": len(lookup_divisions),
            "districts": len(lookup_districts),
            "adm3Total": len(lookup_upazilas),
            "upazilas": sum(1 for u in lookup_upazilas if u["type"] == "upazila"),
            "cityCorporations": sum(1 for u in lookup_upazilas if u["type"] == "city_corporation"),
        },
        "divisions": lookup_divisions,
        "districts": lookup_districts,
        "upazilas": lookup_upazilas,
    }
    lookup_path = out_dir / "admin-lookup.json"
    lookup_path.write_text(json.dumps(lookup, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {lookup_path.name:20s}: {lookup_path.stat().st_size / 1024:7.1f} KB")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build optimized Bangladesh GeoJSON & admin lookup.")
    parser.add_argument("--hdx-zip", required=True, type=Path, help="Path to bgd_admin_boundaries.geojson.zip")
    parser.add_argument("--hdx-meta", type=Path, default=None, help="Optional HDX package_show JSON metadata")
    parser.add_argument("--geocode-dir", required=True, type=Path, help="Directory with bd_geocode_*.json files")
    parser.add_argument("--out-dir", type=Path, default=Path("data"), help="Output directory (default: data)")
    args = parser.parse_args()
    build(args.hdx_zip, args.hdx_meta, args.geocode_dir, args.out_dir)


if __name__ == "__main__":
    main()
