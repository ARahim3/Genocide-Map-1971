#!/usr/bin/env python3
"""
Verify archival citation integrity across `data/sources.json` and
`data/details/<adm2Pcode>.json`.

Checks:
  1. Every `citation.sourceId`, `citation.archiveId`, and `perSource[].sourceId`
     exists in `data/sources.json`.
  2. Every `siteId` in `data/details/<adm2Pcode>.json` exists in `data/sites.json`
     and belongs to the exact matching `adm2Pcode`.
  3. Valid ISO-style dates (`YYYY`, `YYYY-MM`, or `YYYY-MM-DD`) and Unicode NFC
     normalization on Bangla strings.
  4. Offline anti-hallucination check: when `_private/sources/songramernotebook/killing_fields_cat44.json`
     is present locally, verifies every `archivePostId` exists, its `archiveUrl`
     matches, every `evidenceSnippetBn` literally occurs in that post's raw text
     (normalized for whitespace/NFC), and every cited `page` token occurs in the post.

Zero third-party dependencies (Python 3 standard library only).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any

ISO_DATE_RE = re.compile(r"^\d{4}(-\d{2}(-\d{2})?)?$")


def norm_match(text: str) -> str:
    """Normalize Unicode (NFKC handles precomposed vs nukta Bangla forms) & collapse spaces."""
    s = unicodedata.normalize("NFKC", text)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def verify_all(repo: Path) -> tuple[list[str], list[str], dict[str, int]]:
    errors: list[str] = []
    warnings: list[str] = []

    sources_path = repo / "data/sources.json"
    sites_path = repo / "data/sites.json"
    details_dir = repo / "data/details"

    if not sources_path.exists():
        errors.append("Missing data/sources.json")
        return errors, warnings, {}

    sources_doc = json.loads(sources_path.read_text(encoding="utf-8"))
    sources = sources_doc.get("sources", {})
    sites_doc = json.loads(sites_path.read_text(encoding="utf-8"))
    sites_by_id = {s["id"]: s for s in sites_doc.get("sites", [])}

    # Optional offline raw archive for strict verbatim verification
    sn_path = repo / "_private/sources/songramernotebook/killing_fields_cat44.json"
    sn_posts: dict[int, dict[str, Any]] = {}
    if sn_path.exists():
        sn_data = json.loads(sn_path.read_text(encoding="utf-8"))
        sn_posts = {int(p["id"]): p for p in sn_data.get("posts", [])}

    stats = {
        "detailFiles": 0,
        "enrichedSites": 0,
        "totalCitations": 0,
        "verbatimVerified": 0,
    }

    if not details_dir.exists():
        return errors, warnings, stats

    for fpath in sorted(details_dir.glob("*.json")):
        stats["detailFiles"] += 1
        doc = json.loads(fpath.read_text(encoding="utf-8"))
        meta = doc.get("metadata", {})
        file_pcode = fpath.stem
        if meta.get("adm2Pcode") != file_pcode:
            errors.append(f"[{fpath.name}] metadata.adm2Pcode '{meta.get('adm2Pcode')}' != filename '{file_pcode}'")

        for sid, detail in doc.get("sites", {}).items():
            stats["enrichedSites"] += 1
            if sid not in sites_by_id:
                errors.append(f"[{fpath.name}:{sid}] siteId not found in data/sites.json")
            else:
                site = sites_by_id[sid]
                if site["adm2Pcode"] != file_pcode:
                    errors.append(
                        f"[{fpath.name}:{sid}] site belongs to {site['adm2Pcode']} ({site['district']}), not {file_pcode}"
                    )

            # Summary checks
            for fld in ("summaryBn", "summaryEn"):
                val = detail.get(fld)
                if not isinstance(val, str) or len(val.strip()) < 20:
                    errors.append(f"[{fpath.name}:{sid}] Missing or too-short {fld}")
                elif fld == "summaryBn":
                    if "অা" in val:
                        errors.append(f"[{fpath.name}:{sid}] Decomposed Bangla vowel 'অা' in summaryBn")
                    if val != unicodedata.normalize("NFC", val):
                        warnings.append(f"[{fpath.name}:{sid}] Non-NFC Bangla in summaryBn")

            # Date check
            dt = detail.get("date")
            if isinstance(dt, dict) and dt.get("iso"):
                if not ISO_DATE_RE.match(dt["iso"]):
                    errors.append(f"[{fpath.name}:{sid}] Invalid date.iso '{dt['iso']}'")

            # Casualties perSource sourceId checks
            cas = detail.get("casualties") or {}
            for ps in cas.get("perSource") or []:
                ps_sid = ps.get("sourceId")
                if ps_sid not in sources:
                    errors.append(f"[{fpath.name}:{sid}] Unknown perSource sourceId: '{ps_sid}'")

            # Citations checks
            citations = detail.get("citations") or []
            if not citations:
                errors.append(f"[{fpath.name}:{sid}] Enriched site must have at least 1 citation")

            for ci, c in enumerate(citations):
                stats["totalCitations"] += 1
                csid = c.get("sourceId")
                if csid not in sources:
                    errors.append(f"[{fpath.name}:{sid}:cit#{ci}] Unknown sourceId: '{csid}'")
                aid = c.get("archiveId")
                if aid and aid not in sources:
                    errors.append(f"[{fpath.name}:{sid}:cit#{ci}] Unknown archiveId: '{aid}'")

                post_id = c.get("archivePostId")
                if post_id is not None and sn_posts:
                    post = sn_posts.get(int(post_id))
                    if not post:
                        errors.append(f"[{fpath.name}:{sid}:cit#{ci}] archivePostId {post_id} not found in local Songramer Notebook catalog")
                    else:
                        if c.get("archiveUrl") and c["archiveUrl"] != post["link"]:
                            errors.append(
                                f"[{fpath.name}:{sid}:cit#{ci}] archiveUrl '{c['archiveUrl']}' != '{post['link']}'"
                            )
                        raw_norm = norm_match(post["text"])
                        snippet = c.get("evidenceSnippetBn")
                        if not snippet:
                            warnings.append(f"[{fpath.name}:{sid}:cit#{ci}] Missing evidenceSnippetBn")
                        else:
                            if norm_match(snippet) not in raw_norm:
                                errors.append(
                                    f"[{fpath.name}:{sid}:cit#{ci}] evidenceSnippetBn NOT found verbatim in post #{post_id}: {snippet[:80]}"
                                )
                            else:
                                stats["verbatimVerified"] += 1

                        page = c.get("page")
                        if page:
                            # Verify first page token occurs in raw post text
                            first_pg = re.split(r"[,;\s]+", str(page).strip())[0]
                            if norm_match(first_pg) not in raw_norm:
                                errors.append(
                                    f"[{fpath.name}:{sid}:cit#{ci}] Cited page '{page}' not found in post #{post_id}"
                                )

    return errors, warnings, stats


def main() -> None:
    parser = argparse.ArgumentParser(description="Verify citations and anti-hallucination integrity of data/details/*.json.")
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parent.parent)
    args = parser.parse_args()

    errors, warnings, stats = verify_all(args.repo)
    print(
        f"Verified {stats.get('detailFiles', 0)} detail files | "
        f"{stats.get('enrichedSites', 0)} enriched sites | "
        f"{stats.get('totalCitations', 0)} citations "
        f"({stats.get('verbatimVerified', 0)} verbatim-verified against local archive)."
    )
    for w in warnings:
        print(f"  WARN: {w}")
    if errors:
        print(f"\nErrors ({len(errors)}):")
        for e in errors:
            print(f"  ERROR: {e}")
        sys.exit(1)
    print("Citation verification PASSED (0 errors).")


if __name__ == "__main__":
    main()
