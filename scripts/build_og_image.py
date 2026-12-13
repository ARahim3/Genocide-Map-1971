#!/usr/bin/env python3
"""
Build the social-preview (Open Graph / Twitter card) image from the project's
real data and write it to `assets/social-preview.png` (1200 x 630).

  * Map: every district polygon from `data/districts.geojson` (equirectangular
    projection scaled by cos(mean latitude)) and one dot per site from
    `data/sites.json`.
  * Stats: documented sites and verified citations are floored to the nearest
    10 with a "+" so a stale image never overstates; districts are exact.

The page is composed as HTML + inline SVG and rasterized with headless Chrome.

Usage:
    python3 scripts/build_og_image.py [--chrome PATH] [--out PATH] [--keep-html PATH]

Zero third-party dependencies (Python 3 standard library only). If Pillow
happens to be installed it is used for an optional lossless re-compression.
"""

from __future__ import annotations

import argparse
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DEFAULT_OUT = ROOT / "assets" / "social-preview.png"
DEFAULT_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

W, H = 1200, 630

# Map frame (px) — Bangladesh is taller than wide, so it sits on the right.
MAP_TOP, MAP_BOTTOM = 30, 600
MAP_RIGHT = 1150

BN_DIGITS = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")

COLORS = {
    "page": "#f6f3ee",
    "ink": "#23201d",
    "secondary": "#5c564f",
    "muted": "#7b746c",
    "border_soft": "#e2dbd0",
    "border_strong": "#c9bfb0",
    "crimson": "#8b0000",
    "terracotta": "#b8541f",
    "land": "#fdfbf7",
    "outline": "#8f857a",
}

GOOGLE_FONTS = (
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700"
    "&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap"
)


# --------------------------------------------------------------------------- data


def load_json(path: Path):
    with path.open(encoding="utf-8") as fh:
        return json.load(fh)


def compute_stats() -> dict:
    sites = load_json(DATA / "sites.json")["sites"]
    points = []
    for s in sites:
        c = s.get("coordinates") or {}
        if c.get("lat") is not None and c.get("lng") is not None:
            points.append((float(c["lng"]), float(c["lat"]), s.get("precision", "")))
    districts_with_sites = {s["adm2Pcode"] for s in sites if s.get("adm2Pcode")}

    citations = 0
    detail_files = sorted((DATA / "details").glob("*.json"))
    for p in detail_files:
        for site in load_json(p).get("sites", {}).values():
            citations += len(site.get("citations") or [])

    sources = load_json(DATA / "sources.json").get("sources", {})
    return {
        "sites": len(sites),
        "plotted": len(points),
        "points": points,
        "districts": len(districts_with_sites),
        "detailDistricts": len(detail_files),
        "citations": citations,
        "sources": len(sources),
    }


def floor10_plus(n: int) -> str:
    if n < 10:
        return str(n)
    return f"{n // 10 * 10}+"


def bn(s) -> str:
    return str(s).translate(BN_DIGITS)


# ------------------------------------------------------------------------ geometry


def iter_rings(geom):
    if geom["type"] == "Polygon":
        yield from geom["coordinates"]
    elif geom["type"] == "MultiPolygon":
        for poly in geom["coordinates"]:
            yield from poly


class Projection:
    """Equirectangular projection with x scaled by cos(mean latitude)."""

    def __init__(self, features):
        xs, ys = [], []
        for f in features:
            for ring in iter_rings(f["geometry"]):
                for lng, lat in ring:
                    xs.append(lng)
                    ys.append(lat)
        self.min_lng, self.max_lng = min(xs), max(xs)
        self.min_lat, self.max_lat = min(ys), max(ys)
        self.kx = math.cos(math.radians((self.min_lat + self.max_lat) / 2))
        height = MAP_BOTTOM - MAP_TOP
        self.scale = height / (self.max_lat - self.min_lat)
        self.width = (self.max_lng - self.min_lng) * self.kx * self.scale
        self.left = MAP_RIGHT - self.width

    def __call__(self, lng: float, lat: float):
        x = self.left + (lng - self.min_lng) * self.kx * self.scale
        y = MAP_TOP + (self.max_lat - lat) * self.scale
        return x, y


def ring_path(ring, proj) -> str:
    out, last = [], None
    for lng, lat in ring:
        x, y = proj(lng, lat)
        pt = (round(x, 1), round(y, 1))
        if pt != last:
            out.append(pt)
            last = pt
    if len(out) < 3:
        return ""
    head = f"M{out[0][0]:g} {out[0][1]:g}"
    rest = "L" + " ".join(f"{x:g} {y:g}" for x, y in out[1:])
    return head + rest + "Z"


def build_map_svg(stats: dict) -> tuple[str, Projection]:
    features = load_json(DATA / "districts.geojson")["features"]
    proj = Projection(features)
    paths = []
    for f in features:
        d = "".join(ring_path(r, proj) for r in iter_rings(f["geometry"]))
        if d:
            paths.append(d)
    all_d = "".join(paths)

    dots = "".join(
        f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3"/>'
        for x, y in (proj(lng, lat) for lng, lat, _ in stats["points"])
    )

    # The national outline is drawn as a thick stroke under opaque district
    # fills: only the outer half survives, so internal borders stay hairline.
    svg = f"""
<svg class="map" width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
  <path d="{all_d}" fill="none" stroke="{COLORS['outline']}" stroke-width="2.6" stroke-linejoin="round"/>
  <g fill="{COLORS['land']}" stroke="{COLORS['border_strong']}" stroke-width="0.6" stroke-linejoin="round">
    {''.join(f'<path d="{d}"/>' for d in paths)}
  </g>
  <g fill="{COLORS['crimson']}" fill-opacity="0.6">{dots}</g>
</svg>"""
    return svg, proj


# ---------------------------------------------------------------------------- html


def build_html(stats: dict) -> str:
    map_svg, proj = build_map_svg(stats)
    c = COLORS
    sites_lbl = bn(floor10_plus(stats["sites"]))
    cites_lbl = bn(floor10_plus(stats["citations"]))
    dist_lbl = bn(stats["districts"])

    def stat(value, label_bn, label_en, dot=False):
        marker = '<span class="dot"></span>' if dot else ""
        return f"""
      <div class="stat">
        <div class="num">{escape(value)}</div>
        <div class="lbl">{marker}{escape(label_bn)}</div>
        <div class="en">{escape(label_en)}</div>
      </div>"""

    # Caption sits in the Bay of Bengal, west of the Chattogram coast.
    cap_x, cap_y = proj(88.05, 21.05)

    return f"""<!doctype html>
<html lang="bn">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="{GOOGLE_FONTS}">
<style>
  @font-face {{
    font-family: "Noto Sans Bengali Local";
    src: local("Noto Sans Bengali"), local("NotoSansBengali-Regular"),
         local("Noto Sans Bengali Regular");
    font-weight: 100 900;
  }}
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: {c['page']}; }}
  body {{
    position: relative;
    color: {c['ink']};
    font-family: "Inter", "Noto Sans Bengali", "Noto Sans Bengali Local", sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .bn {{ font-family: "Noto Sans Bengali", "Noto Sans Bengali Local", sans-serif; }}
  .map {{ position: absolute; left: 0; top: 0; }}
  .text {{
    position: absolute; left: 64px; top: 0; width: 620px; height: {H}px;
    display: flex; flex-direction: column; justify-content: center;
  }}
  .over {{
    display: flex; align-items: center; gap: 12px;
    color: {c['crimson']}; font-size: 19px; font-weight: 600;
  }}
  .over .rule {{ width: 34px; height: 2px; background: {c['crimson']}; }}
  .over .sep {{ color: {c['border_strong']}; font-weight: 400; }}
  .over .en {{ font-family: "Inter", sans-serif; font-size: 15px; letter-spacing: 0.14em; text-transform: uppercase; }}
  h1 {{
    margin-top: 22px;
    font-size: 74px; line-height: 1.16; font-weight: 700; letter-spacing: -0.005em;
  }}
  .sub {{
    margin-top: 14px; font-family: "Inter", sans-serif;
    font-size: 29px; font-weight: 500; color: {c['secondary']}; letter-spacing: -0.01em;
  }}
  .stats {{
    margin-top: 40px; display: flex; gap: 0;
    border-top: 1px solid {c['border_strong']};
    padding-top: 22px;
  }}
  .stat {{ padding-right: 34px; margin-right: 34px; border-right: 1px solid {c['border_soft']}; }}
  .stat:last-child {{ border-right: 0; margin-right: 0; padding-right: 0; }}
  .stat .num {{ font-family: "Noto Sans Bengali", "Noto Sans Bengali Local", sans-serif;
               font-size: 46px; font-weight: 700; line-height: 1.05; color: {c['ink']}; }}
  .stat .lbl {{ margin-top: 6px; font-family: "Noto Sans Bengali", "Noto Sans Bengali Local", sans-serif;
               font-size: 19px; font-weight: 500; color: {c['secondary']};
               display: flex; align-items: center; gap: 8px; }}
  .stat .en {{ margin-top: 1px; font-family: "Inter", sans-serif; font-size: 13.5px; font-weight: 500;
              color: {c['muted']}; letter-spacing: 0.06em; text-transform: uppercase; }}
  .dot {{ width: 10px; height: 10px; border-radius: 50%; background: {c['crimson']}; opacity: 0.75; }}
  .foot {{
    margin-top: 40px; font-size: 19px; color: {c['secondary']};
    display: flex; align-items: baseline; gap: 10px;
  }}
  .foot .sep {{ color: {c['border_strong']}; }}
  .foot .en {{ font-family: "Inter", sans-serif; font-size: 16px; color: {c['muted']}; }}
  .url {{
    position: absolute; left: 64px; bottom: 34px;
    font-family: "Inter", sans-serif; font-size: 15px; font-weight: 500;
    color: {c['muted']}; letter-spacing: 0.02em;
  }}
  .cap {{
    position: absolute; left: {cap_x:.0f}px; top: {cap_y:.0f}px; width: 260px;
    font-size: 14.5px; line-height: 1.35; color: {c['secondary']};
  }}
  .cap .en {{ display: block; font-family: "Inter", sans-serif; font-size: 12.5px; color: {c['muted']}; }}
</style>
</head>
<body>
{map_svg}
<div class="text">
  <div class="over">
    <span class="rule"></span><span class="bn">মুক্তিযুদ্ধ ১৯৭১</span><span class="sep">·</span><span class="en">Liberation War 1971</span>
  </div>
  <h1 class="bn">১৯৭১ সালের<br>গণহত্যার মানচিত্র</h1>
  <div class="sub">1971 Genocide Map of Bangladesh</div>
  <div class="stats">{stat(sites_lbl, "নথিভুক্ত বধ্যভূমি", "Documented sites", dot=True)}{stat(dist_lbl, "জেলা", "Districts")}{stat(cites_lbl, "যাচাইকৃত তথ্যসূত্র", "Verified citations")}
  </div>
  <div class="foot">
    <span class="bn">শহীদদের স্মরণে</span><span class="sep">·</span><span class="en">In memory of the martyrs of 1971</span>
  </div>
</div>
<div class="cap bn">বিন্দুগুলো নথিভুক্ত বধ্যভূমির অবস্থান<span class="en">Dots mark locations of documented sites</span></div>
<div class="url">arahim.dev/Genocide-Map-1971</div>
<script>
  document.fonts.ready.then(() => {{
    const seen = new Set();
    document.fonts.forEach(f => {{ if (f.status === "loaded") seen.add(f.family.replace(/["']/g, "") + " " + f.weight); }});
    document.documentElement.setAttribute("data-fonts", Array.from(seen).sort().join("; "));
  }});
</script>
</body>
</html>
"""


# --------------------------------------------------------------------------- chrome


def chrome_cmd(chrome: str, profile: str, *extra: str) -> list[str]:
    return [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-first-run",
        "--no-default-browser-check",
        f"--user-data-dir={profile}",
        f"--window-size={W},{H}",
        "--force-device-scale-factor=1",
        "--default-background-color=00000000",
        "--virtual-time-budget=8000",
        *extra,
    ]


def render(chrome: str, html_path: Path, out: Path) -> str:
    with tempfile.TemporaryDirectory(prefix="og-chrome-") as profile:
        url = html_path.as_uri()
        dom = subprocess.run(
            chrome_cmd(chrome, profile, "--dump-dom", url),
            capture_output=True, text=True, timeout=120,
        ).stdout
        tmp_png = Path(profile) / "shot.png"
        subprocess.run(
            chrome_cmd(chrome, profile, f"--screenshot={tmp_png}", url),
            capture_output=True, text=True, timeout=120, check=True,
        )
        if not tmp_png.exists():
            raise RuntimeError("Chrome did not produce a screenshot")
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(tmp_png, out)
    m = re.search(r'data-fonts="([^"]*)"', dom)
    return m.group(1) if m else ""


def png_size(path: Path) -> tuple[int, int]:
    head = path.read_bytes()[:24]
    return int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big")


def maybe_optimize(path: Path) -> None:
    try:
        from PIL import Image  # optional; never required
    except ImportError:
        return
    before = path.stat().st_size
    tmp = path.with_suffix(".opt.png")
    Image.open(path).convert("RGB").save(tmp, optimize=True)
    if tmp.stat().st_size < before:
        tmp.replace(path)
    else:
        tmp.unlink()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--chrome", default=DEFAULT_CHROME, help="Chrome/Chromium executable")
    ap.add_argument("--out", type=Path, default=DEFAULT_OUT, help="output PNG path")
    ap.add_argument("--keep-html", type=Path, help="also write the intermediate HTML here")
    args = ap.parse_args()

    chrome = args.chrome if Path(args.chrome).exists() else shutil.which(args.chrome)
    if not chrome:
        print(f"Chrome not found: {args.chrome} (use --chrome PATH)", file=sys.stderr)
        return 1

    stats = compute_stats()
    html = build_html(stats)

    with tempfile.TemporaryDirectory(prefix="og-html-") as tmpdir:
        html_path = Path(tmpdir) / "og.html"
        html_path.write_text(html, encoding="utf-8")
        if args.keep_html:
            args.keep_html.write_text(html, encoding="utf-8")
        fonts = render(chrome, html_path, args.out)

    maybe_optimize(args.out)

    w, h = png_size(args.out)
    size = args.out.stat().st_size
    print("Stats used:")
    print(f"  sites               {stats['sites']} (plotted {stats['plotted']}) -> shown {floor10_plus(stats['sites'])}")
    print(f"  districts w/ sites  {stats['districts']} -> shown {stats['districts']}")
    print(f"  verified citations  {stats['citations']} across {stats['detailDistricts']} district detail files -> shown {floor10_plus(stats['citations'])}")
    print(f"  sources registered  {stats['sources']}")
    print(f"Fonts loaded: {fonts or 'UNKNOWN (could not read font status)'}")
    if "Noto Sans Bengali" not in fonts:
        print("  WARNING: Noto Sans Bengali web font not confirmed; check the output visually.", file=sys.stderr)
    print(f"Wrote {args.out.relative_to(ROOT) if args.out.is_relative_to(ROOT) else args.out}: {w}x{h}, {size:,} bytes ({size / 1024:.0f} KB)")
    if (w, h) != (W, H):
        print(f"  WARNING: expected {W}x{H}", file=sys.stderr)
    if size > 300 * 1024:
        print("  WARNING: larger than 300 KB; some messengers drop large previews.", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
