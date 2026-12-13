# Scars of a Nation: 1971 Bangladesh Genocide Interactive Map

An interactive web map documenting 1971 Liberation War mass killing sites (বধ্যভূমি) across all 64 districts of Bangladesh.

**Live site:** [genocide71.org](https://genocide71.org/)

## Project Structure

```
Genocide-Map-1971/
├── index.html                    # Main page (Bangla default + English toggle)
├── css/
│   └── style.css                 # Styling
├── js/
│   ├── app.js                    # Bilingual UI state, live stats & accessible toolbar fallback
│   ├── map.js                    # Interactive Leaflet + MarkerCluster map (ADM2/ADM3 drill-down, search & cited details)
│   └── data.js                   # Auto-generated frontend bundle (built from data/sites.json)
├── data/
│   ├── divisions.geojson         # 8 Divisions (ADM1) — topology-preserving simplified
│   ├── districts.geojson         # 64 Districts (ADM2) — topology-preserving simplified
│   ├── upazilas.geojson          # 495 Upazilas + 12 City Corporations (ADM3)
│   ├── admin-lookup.json         # Bilingual EN/BN hierarchy, P-codes, BBS codes, centroids & HQ points
│   ├── sites.json                # Canonical extensible dataset (ADM1/2/3 P-codes, coordinates, precision)
│   ├── sites.geojson             # Auto-generated GeoJSON Point layer for WebGIS / GitHub preview
│   ├── sites-index.json          # Auto-generated lightweight flat index for fast map/search loading
│   ├── sources.json              # Canonical bibliography of cited books, encyclopedias & archives
│   ├── details/                  # Lazy-loaded per-district historical narratives & verified citations
│   └── curated-overrides.json    # Human/archival verified GPS coordinates (preserved across geocode runs)
├── scripts/
│   ├── build_boundaries.py       # Rebuild optimized ADM1/2/3 GeoJSON + admin-lookup.json from HDX COD-AB
│   ├── geocode_sites.py          # Spatially verified OSM geocoder (supports --district filtering)
│   ├── verify_details.py         # Citation & anti-hallucination verifier for data/details/*.json
│   └── validate_and_build.py     # Validate sites + citations spatially and rebuild outputs
└── assets/
    ├── favicon.png
    ├── social-preview.png
    └── icons/
```

## Geospatial Data & Attribution

- **Administrative Boundaries (ADM1 / ADM2 / ADM3):** Sourced from [UN OCHA HDX COD-AB (`cod-ab-bgd`)](https://data.humdata.org/dataset/cod-ab-bgd), originally compiled by the **Bangladesh Bureau of Statistics (BBS)** (CC BY-IGO). Includes all **8 Divisions**, **64 Districts**, and **507 ADM3 units** (**495 Upazilas** including newer ones such as Madhyanagar, Eidgaon, and Dasar, plus **12 City Corporations**) with post-2018 official English spellings and canonical P-codes.
- **Bilingual Bangla Names:** Enriched from BBS / [`nuhil/bangladesh-geocode`](https://github.com/nuhil/bangladesh-geocode) with Unicode NFC normalization.
- **Site Coordinates & Precision:** Every site in `data/sites.json` carries a `precision` flag (`exact`, `locality`, or `upazila`) and is spatially verified via point-in-polygon against both its District (ADM2) and Upazila / City Corporation (ADM3) polygon.

## Data Maintenance Pipeline (Python 3 stdlib — zero dependencies)

When adding new sites or updating `data/sites.json`:

```bash
# 1. Geocode any newly added sites missing exact/locality coordinates
python3 scripts/geocode_sites.py

# 2. Validate P-codes, Unicode, and point-in-polygon integrity, then rebuild data/sites.geojson & js/data.js
python3 scripts/validate_and_build.py

# 3. Regenerate the 1200x630 social preview (assets/social-preview.png) from the current data (uses headless Chrome)
python3 scripts/build_og_image.py
```

To add human-verified GPS coordinates that automated geocoding should never overwrite, add an entry by site `id` in `data/curated-overrides.json` and re-run both commands.

---

**Note:** This is sensitive historical content. Please treat it with appropriate respect and solemnity.
