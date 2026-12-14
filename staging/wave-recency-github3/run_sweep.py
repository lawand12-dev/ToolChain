#!/usr/bin/env python3
"""DRAFT-ONLY recency inference wave GITHUB3 releases (2026-12-14). Leader reviews before apply.
Pass 3: same logic as wave-recency-github2/run_sweep.py, pool recomputed from
current generated/catalog.json EXCLUDING ids drafted/residual in passes 1 and 2.

Rule (identical strictness to npm/PyPI/other passes): old major M (not max
tracked major; record has >=2 tracked majors) with status unknown +
released_at -> draft status eol ONLY IF source history shows (a) M's last
publish >=3y before 2026-12-14 (last <= 2023-12-14), (b) some higher major's
first publish >=1y after M's last publish, (c) zero publishes for M in last
3 years. Latest (max) tracked major never drafted. eol_at is NOT set.

Channel: GitHub Releases only. GET /repos/<slug>/releases?per_page=100&page=N
(max 3 pages, stop early on a short page), published_at per release tag_name.
Tags without a release are skipped (list-tags endpoint not used, per task).
Identity guard: slug from external_ids.github_repo, else links.repository
parsed as a github.com owner/repo URL.

Tag -> major: strip one leading lowercase "v", then the tag must be fully
dotted-numeric (regex ^\\d+(\\.\\d+)*$); major = first component. All other
tags ignored. Tracked-major parsing (catalog side) mirrors prior waves.

Pool: catalog records with >=1 unknown tracked major with released_at, a
github slug present, and NO exhausted-registry identity -- i.e.
spec.package_ecosystem (lowercased) is none/empty or unmatched to the seven
exhausted ecosystems (npm, pypi, crates/cargo, rubygems, hex, packagist/
composer, maven/"maven central"), or spec.package_name is absent. The strict
subcount with no package_name at all is reported in progress.json; the
unmatched-ecosystem remainder (source/GitHub/pub/c/PostgreSQL extension in
the 2026-12-14 catalog) is included and flagged per record in residual
detail/drafts source fields. Records are processed in catalog order.

Cap: 300 HTTP fetches (one fetch = one releases page request, failures
counted). Releases results are cached per slug (case-insensitive) across
records; cache hits cost no fetch. progress.json is rewritten every 25
processed records. Auth token, if any, is read from GITHUB_TOKEN/GH_TOKEN
env at runtime and never printed or logged.
"""
import copy
import gzip
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import date, datetime, timezone

OBSERVED = date(2026, 12, 14)
OBS_STR = "2026-12-14"
CAP = 300
MAX_PAGES = 3
PER_PAGE = 100
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")
OUT_PROGRESS = os.path.join(ROOT, "progress.json")
PASS1_DIR = os.path.join(REPO, "staging", "wave-recency-github")
PASS1_DRAFTS = os.path.join(PASS1_DIR, "2026-12-14.json")
PASS1_RESIDUAL = os.path.join(PASS1_DIR, "residual.json")
PASS2_DIR = os.path.join(REPO, "staging", "wave-recency-github2")
PASS2_DRAFTS = os.path.join(PASS2_DIR, "2026-12-14.json")
PASS2_RESIDUAL = os.path.join(PASS2_DIR, "residual.json")

EXHAUSTED = {
    "npm", "pypi", "crates.io", "cargo", "crates",
    "rubygems", "hex", "packagist", "composer", "maven", "maven central",
}

TAG_RE = re.compile(r"^(\d+)(\.\d+)*$")
SLUG_RE = re.compile(r"^[^/\s]+/[^/\s]+$")
GH_URL_RE = re.compile(
    r"^https?://github\.com/([^/]+)/([^/#?]+?)(?:\.git)?/?(?:[#?].*)?$"
)


def add_years(d, n):
    try:
        return d.replace(year=d.year + n)
    except ValueError:
        return d.replace(year=d.year + n, day=28)


CUTOFF3 = add_years(OBSERVED, -3)  # 2023-12-14


def parse_tracked_major(version):
    """Catalog-side major parsing, mirroring prior waves."""
    s = str(version).strip()
    if len(s) > 1 and s[0] == "v" and s[1].isdigit():
        s = s[1:]
    core = re.split(r"[-+]", s, maxsplit=1)[0]
    if not core:
        return None
    parts = core.split(".")
    for p in parts:
        if not re.fullmatch(r"\d+[A-Za-z0-9]*", p):
            return None
    if not parts[0].isdigit():
        return None
    return int(parts[0])


def parse_tag_major(tag):
    """GitHub tag -> major: strip one leading lowercase v; dotted-numeric only."""
    if not isinstance(tag, str):
        return None
    s = tag.strip()
    if s.startswith("v"):
        s = s[1:]
    m = TAG_RE.match(s)
    if not m:
        return None
    return int(m.group(1))


def parse_date(raw):
    if raw is None or (isinstance(raw, str) and len(raw) < 10):
        return None
    try:
        return date.fromisoformat(str(raw)[:10])
    except ValueError:
        return None


def github_slug(rec):
    ext = rec.get("external_ids") or {}
    eid = ext.get("github_repo") if isinstance(ext, dict) else None
    if isinstance(eid, str) and SLUG_RE.match(eid.strip()):
        return eid.strip()
    link = (rec.get("links") or {}).get("repository")
    if isinstance(link, str):
        m = GH_URL_RE.match(link.strip())
        if m:
            return f"{m.group(1)}/{m.group(2)}"
    return None


def has_exhausted_identity(rec):
    spec = rec.get("spec") or {}
    eco = str(spec.get("package_ecosystem") or "").strip().lower()
    if spec.get("package_name") and eco in EXHAUSTED:
        return True
    return False


def releases_url(slug, page):
    return (
        f"https://api.github.com/repos/{urllib.parse.quote(slug, safe='/')}"
        f"/releases?per_page={PER_PAGE}&page={page}"
    )


class CapReached(Exception):
    pass


def fetch_json(url, token):
    headers = {
        "User-Agent": "ToolChain-recency-wave-github/2026-12-14",
        "Accept": "application/vnd.github+json",
        "Accept-Encoding": "gzip",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = resp.read()
        if resp.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
    return json.loads(data.decode("utf-8"))


def agg_add(agg, tag, d):
    if d is None:
        return False
    m = parse_tag_major(tag)
    if m is None:
        return False
    cur = agg.get(m)
    if cur is None:
        agg[m] = {"first": d, "first_tag": tag, "last": d, "last_tag": tag, "count": 1}
    else:
        cur["count"] += 1
        if d < cur["first"]:
            cur["first"] = d
            cur["first_tag"] = tag
        if d > cur["last"]:
            cur["last"] = d
            cur["last_tag"] = tag
    return True


def main():
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
    cat_stat = os.stat(CATALOG)
    catalog_mtime_utc_start = datetime.fromtimestamp(cat_stat.st_mtime, timezone.utc).isoformat()
    catalog_size_start = cat_stat.st_size
    catalog = json.load(open(CATALOG, encoding="utf-8"))

    def _load_ids(paths):
        out = set()
        for _p in paths:
            _doc = json.load(open(_p, encoding="utf-8"))
            _items = _doc.get("drafts", []) if isinstance(_doc, dict) else _doc
            for _it in _items:
                if isinstance(_it, dict) and _it.get("record_id"):
                    out.add(_it["record_id"])
        return out

    pass1_excluded_ids = _load_ids((PASS1_DRAFTS, PASS1_RESIDUAL))
    pass2_excluded_ids = _load_ids((PASS2_DRAFTS, PASS2_RESIDUAL))
    prior_excluded_ids = pass1_excluded_ids | pass2_excluded_ids
    pass1_ids_total = len(pass1_excluded_ids)
    pass2_ids_total = len(pass2_excluded_ids)
    pass1_excluded_ids = prior_excluded_ids
    print(f"pass1_ids={pass1_ids_total} pass2_ids={pass2_ids_total} prior_union_ids={len(prior_excluded_ids)} catalog_mtime_utc_start={catalog_mtime_utc_start} size={catalog_size_start}", flush=True)

    population = []
    pop_entries = 0
    strict_no_pname = 0
    pool_before_exclusion = 0
    excluded_in_pool = 0
    for rec in catalog:
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        n_ur = sum(1 for e in tm if e.get("status") == "unknown" and e.get("released_at"))
        if not n_ur:
            continue
        if has_exhausted_identity(rec):
            continue
        slug = github_slug(rec)
        if not slug:
            continue
        pool_before_exclusion += 1
        if rec.get("id") in pass1_excluded_ids:
            excluded_in_pool += 1
            continue
        population.append(rec)
        pop_entries += n_ur
        spec = rec.get("spec") or {}
        if not spec.get("package_name"):
            strict_no_pname += 1
    distinct_slugs = len({github_slug(r).lower() for r in population})
    print(
        f"pool_records={len(population)} entries={pop_entries} "
        f"strict_no_package_name_records={strict_no_pname} distinct_slugs={distinct_slugs}",
        flush=True,
    )

    drafts, residual = [], []
    fetches = 0
    processed = 0
    cache_hits = 0
    slug_cache = {}  # slug_lower -> (agg, meta) or ("error", detail_str)
    pop_by_id = {r["id"]: r for r in population}

    def write_progress(stop_reason=None):
        by_reason = Counter(r["reason"] for r in residual)
        drafted_entries = 0
        for d in drafts:
            orig = pop_by_id[d["record_id"]]["versions"]["tracked_majors"]
            for o, a in zip(orig, d["after_tracked_majors"]):
                if o.get("status") == "unknown" and a.get("status") == "eol":
                    drafted_entries += 1
        obj = {
            "observed_at": OBS_STR,
            "catalog_mtime_utc_at_sweep_start": catalog_mtime_utc_start,
            "catalog_size_at_sweep_start": catalog_size_start,
            "pass1_excluded_ids_total": pass1_ids_total,
            "pass2_excluded_ids_total": pass2_ids_total,
            "prior_passes_excluded_ids_total": len(prior_excluded_ids),
            "pool_before_prior_exclusion_records": pool_before_exclusion,
            "excluded_prior_ids_in_pool": excluded_in_pool,
            "pool_records": len(population),
            "pool_unknown_released_entries": pop_entries,
            "pool_strict_no_package_name_records": strict_no_pname,
            "pool_distinct_github_slugs": distinct_slugs,
            "processed_records": processed,
            "drafted_records": len(drafts),
            "drafted_entries": drafted_entries,
            "residual_records": len(residual),
            "residual_by_reason": dict(sorted(by_reason.items())),
            "fetches_used": fetches,
            "fetches_cap": CAP,
            "cache_hits": cache_hits,
            "cached_slugs": len(slug_cache),
            "next_unprocessed_record_id": (
                population[processed]["id"] if processed < len(population) else None
            ),
            "stop_reason": stop_reason,
        }
        tmp = OUT_PROGRESS + ".tmp"
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(obj, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
        os.replace(tmp, OUT_PROGRESS)

    def atomic_write(path, obj):
        tmp = path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(obj, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
        os.replace(tmp, path)

    def fetch_agg(slug):
        """Returns (agg, meta). Raises CapReached or a fetch exception."""
        nonlocal fetches
        key = slug.lower()
        if key in slug_cache:
            cached = slug_cache[key]
            if cached[0] == "error":
                raise RuntimeError(cached[1])
            return cached[0], cached[1]
        agg = {}
        meta = {"releases_seen": 0, "dated_numeric_releases": 0, "pages_fetched": 0}
        try:
            for page in range(1, MAX_PAGES + 1):
                if fetches >= CAP:
                    raise CapReached()
                url = releases_url(slug, page)
                fetches += 1
                payload = fetch_json(url, token)
                if not isinstance(payload, list):
                    raise RuntimeError(f"unexpected payload type {type(payload).__name__} at {url}")
                meta["pages_fetched"] += 1
                meta["releases_seen"] += len(payload)
                for rel in payload:
                    if agg_add(agg, rel.get("tag_name"), parse_date(rel.get("published_at"))):
                        meta["dated_numeric_releases"] += 1
                meta["truncated_at_max_pages"] = page == MAX_PAGES and len(payload) == PER_PAGE
                if len(payload) < PER_PAGE:
                    break
        except CapReached:
            raise
        except Exception as e:
            slug_cache[key] = ("error", f"{type(e).__name__}: {e}")
            raise
        slug_cache[key] = (agg, meta)
        return agg, meta

    write_progress()
    stop_reason = "pool-exhausted"
    for rec in population:
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        rid = rec["id"]
        slug = github_slug(rec)
        spec = rec.get("spec") or {}
        url = releases_url(slug, 1)
        if slug.lower() in slug_cache:
            cache_hits += 1
        if len(tm) < 2:
            residual.append({
                "record_id": rid,
                "reason": "single-major",
                "detail": f"tracked_majors count {len(tm)}: {[e.get('major') for e in tm]}",
                "github_repo": slug,
                "package_ecosystem": spec.get("package_ecosystem"),
                "package_name": spec.get("package_name"),
                "source_url": url,
            })
            processed += 1
            if processed % 25 == 0:
                write_progress()
            continue

        try:
            agg, meta = fetch_agg(slug)
        except CapReached:
            stop_reason = "cap-reached"
            break
        except Exception as e:
            processed += 1
            residual.append({
                "record_id": rid,
                "reason": "fetch-failed",
                "detail": f"{url}: {type(e).__name__}: {e}"[:300],
                "github_repo": slug,
                "package_ecosystem": spec.get("package_ecosystem"),
                "package_name": spec.get("package_name"),
                "source_url": url,
            })
            if processed % 25 == 0:
                write_progress()
            continue
        processed += 1

        tracked_nums = []
        for e in tm:
            mj = parse_tracked_major(e.get("major"))
            if mj is not None:
                tracked_nums.append(mj)
        max_tracked = max(tracked_nums) if tracked_nums else None

        qualifying = []
        cand_detail = []
        for idx_e, entry in enumerate(tm):
            if entry.get("status") != "unknown" or not entry.get("released_at"):
                continue
            mj = parse_tracked_major(entry.get("major"))
            if mj is None or mj == max_tracked:
                continue
            if mj not in agg:
                cand_detail.append({
                    "major": str(entry.get("major")),
                    "github_first_published": None,
                    "github_last_published": None,
                    "last_tag": None,
                    "higher_major": None,
                    "higher_major_first_published": None,
                    "higher_major_first_tag": None,
                    "required_higher_first_on_or_after": None,
                    "fails": ["major-not-in-releases"],
                })
                continue
            first_m = agg[mj]["first"]
            last_m = agg[mj]["last"]
            required = add_years(last_m, 1)
            higher_candidates = [
                (h_first, h_major)
                for h_major, h in agg.items()
                for h_first in [h["first"]]
                if h_major > mj and h_first >= required
            ]
            higher_candidates.sort()
            fails = []
            if last_m > CUTOFF3:
                fails.append(f"last-publish {last_m} after {CUTOFF3} cutoff (a/c)")
            if not higher_candidates:
                fails.append(f"no higher major first published on/after {required} (b)")
            chosen_h = chosen_h_first = chosen_h_tag = None
            if higher_candidates:
                chosen_h_first, chosen_h = higher_candidates[0]
                chosen_h_tag = agg[chosen_h]["first_tag"]
            cand_detail.append({
                "major": str(entry.get("major")),
                "github_first_published": str(first_m),
                "github_last_published": str(last_m),
                "last_tag": agg[mj]["last_tag"],
                "higher_major": str(chosen_h) if chosen_h is not None else None,
                "higher_major_first_published": str(chosen_h_first) if chosen_h_first else None,
                "higher_major_first_tag": chosen_h_tag,
                "required_higher_first_on_or_after": str(required),
                "fails": fails,
            })
            if not fails:
                qualifying.append(
                    (mj, idx_e, last_m, agg[mj]["last_tag"], chosen_h, chosen_h_first, chosen_h_tag)
                )

        if qualifying:
            after = copy.deepcopy(tm)
            segments = []
            for mj, idx_e, last_m, last_tag, h_major, h_first, h_tag in qualifying:
                after[idx_e]["status"] = "eol"
                segments.append(
                    f"github releases {slug}: major {mj} last tag {last_tag} "
                    f"published {last_m}; major {h_major} first tag {h_tag} "
                    f"published {h_first}; zero publishes since"
                )
            drafts.append({
                "record_id": rid,
                "observed_at": OBS_STR,
                "source_url": url,
                "evidence_note": " || ".join(segments),
                "after_tracked_majors": after,
            })
        else:
            if cand_detail:
                bits = []
                for c in cand_detail:
                    bits.append(
                        f"major {c['major']}: last={c['github_last_published']} "
                        f"last_tag={c['last_tag']} "
                        f"higher_major={c['higher_major']} "
                        f"higher_first={c['higher_major_first_published']} "
                        f"fails={','.join(c['fails'])}"
                    )
                detail = f"github {slug}: cutoff {CUTOFF3}; " + "; ".join(bits)
                detail += (
                    f"; releases_seen={meta['releases_seen']} "
                    f"dated_numeric={meta['dated_numeric_releases']} "
                    f"pages={meta['pages_fetched']} "
                    f"truncated_at_3_pages={meta.get('truncated_at_max_pages', False)}"
                )
                detail = detail[:900]
            else:
                detail = f"github {slug}: no non-maximum unknown+released_at major candidates"
            residual.append({
                "record_id": rid,
                "reason": "rule-not-met",
                "detail": detail,
                "github_repo": slug,
                "package_ecosystem": spec.get("package_ecosystem"),
                "package_name": spec.get("package_name"),
                "source_url": url,
                "majors": cand_detail,
            })

        print(
            f"processed={processed} rid={rid} slug={slug} "
            f"drafts={len(drafts)} residual={len(residual)} fetches={fetches}",
            flush=True,
        )
        if processed % 25 == 0:
            write_progress()

    if stop_reason == "cap-reached" or fetches >= CAP:
        stop_reason = "cap-reached" if processed < len(population) else "pool-exhausted"

    # Validation: deep-equal except status unknown->eol only, no new keys, no eol_at added
    for d in drafts:
        orig = pop_by_id[d["record_id"]]["versions"]["tracked_majors"]
        after = d["after_tracked_majors"]
        assert len(orig) == len(after), d["record_id"]
        changed = 0
        for o, a in zip(orig, after):
            assert set(o.keys()) == set(a.keys()), (d["record_id"], o, a)
            for k in o:
                if k == "status":
                    continue
                assert o[k] == a[k], (d["record_id"], k, o, a)
            assert "eol_at" not in a or "eol_at" in o, d["record_id"]
            if o["status"] != a["status"]:
                assert o["status"] == "unknown" and a["status"] == "eol", (d["record_id"], o, a)
                changed += 1
        assert changed >= 1, d["record_id"]
        nums = [(parse_tracked_major(e["major"]), i) for i, e in enumerate(orig)]
        max_i = max(nums)[1]
        assert orig[max_i]["status"] == after[max_i]["status"], d["record_id"]
    assert len(drafts) + len(residual) == processed, (len(drafts), len(residual), processed)

    atomic_write(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write(OUT_RESIDUAL, residual)
    write_progress(stop_reason=stop_reason)
    drafted_entries = sum(
        1
        for d in drafts
        for o, a in zip(
            pop_by_id[d["record_id"]]["versions"]["tracked_majors"],
            d["after_tracked_majors"],
        )
        if o.get("status") == "unknown" and a.get("status") == "eol"
    )
    print(json.dumps({
        "catalog_mtime_utc_at_sweep_start": catalog_mtime_utc_start,
        "pool_before_prior_exclusion_records": pool_before_exclusion,
        "excluded_prior_ids_in_pool": excluded_in_pool,
        "pass1_excluded_ids_total": pass1_ids_total,
        "pass2_excluded_ids_total": pass2_ids_total,
        "prior_passes_excluded_ids_total": len(prior_excluded_ids),
        "pool_records": len(population),
        "pool_entries": pop_entries,
        "strict_no_package_name_records": strict_no_pname,
        "processed": processed,
        "fetches": fetches,
        "cache_hits": cache_hits,
        "drafted_records": len(drafts),
        "drafted_entries": drafted_entries,
        "residual_by_reason": dict(sorted(Counter(r["reason"] for r in residual).items())),
        "stop_reason": stop_reason,
        "next_unprocessed_record_id": (
            population[processed]["id"] if processed < len(population) else None
        ),
    }, indent=2))


if __name__ == "__main__":
    main()
