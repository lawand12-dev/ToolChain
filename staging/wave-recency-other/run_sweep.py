#!/usr/bin/env python3
"""DRAFT-ONLY recency inference wave OTHER ecosystems (2026-12-14). Leader reviews before apply.

Rule (unchanged from npm/PyPI passes): record with unknown-status tracked_majors
+ released_at whose spec.package_ecosystem is crates.io / rubygems / hex /
packagist / maven (case-insensitive; "Maven Central" -> maven, "Cargo" ->
crates.io, "Composer" -> packagist). Old major M (not max tracked major) ->
draft status eol ONLY IF registry history shows (a) M last publish >=3y
before 2026-12-14 (<=2023-12-14), (b) some higher registry major first
published >=1y after M's last publish, (c) zero publishes for M in last 3
years. Latest (max) tracked major never drafted. eol_at is NOT set.
Identity from spec.package_name. Cap 250 fetches; maven rows=200.
progress.json every 25 records.

Endpoint deviations from task template (verified live 2026-12-14, see final report):
- crates.io versions endpoint rejects ?page= ("?page= is not supported for
  this request", HTTP 400) and returns ALL versions in one response
  (meta.next_page=null). Single fetch per crate, no pagination params.
  (Task assumed page/100-version paging capped at 3 pages.)
- hex.pm GET /api/packages/<name>/releases returns HTTP 404 (HTML). The
  release list with inserted_at is in GET /api/packages/<name> -> releases[].
- maven solrsearch without core=gav returns 1 doc (latest version only).
  core=gav returns one doc per version (v + timestamp ms).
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
CAP = 250
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")
OUT_PROGRESS = os.path.join(ROOT, "progress.json")

ECO_MAP = {
    "crates.io": "crates",
    "cargo": "crates",
    "rubygems": "rubygems",
    "hex": "hex",
    "packagist": "packagist",
    "composer": "packagist",
    "maven": "maven",
    "maven central": "maven",
}
LABELS = {
    "crates": "crates.io versions",
    "rubygems": "rubygems versions",
    "hex": "hex releases",
    "packagist": "packagist versions",
    "maven": "maven versions",
}


def add_years(d, n):
    try:
        return d.replace(year=d.year + n)
    except ValueError:
        return d.replace(year=d.year + n, day=28)


CUTOFF3 = add_years(OBSERVED, -3)  # 2023-12-14


def parse_major(version):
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


def parse_date(raw):
    if raw is None or (isinstance(raw, str) and len(raw) < 10):
        return None
    try:
        return date.fromisoformat(str(raw)[:10])
    except ValueError:
        return None


def parse_ts_ms(raw):
    if raw is None:
        return None
    try:
        return datetime.fromtimestamp(int(raw) / 1000, tz=timezone.utc).date()
    except (ValueError, TypeError, OSError, OverflowError):
        return None


def fetch_json(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "ToolChain-recency-wave-other/2026-12-14",
            "Accept": "application/json",
            "Accept-Encoding": "gzip",
        },
    )
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = resp.read()
        if resp.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
    return json.loads(data.decode("utf-8"))


def registry_identity(rec):
    spec = rec.get("spec") or {}
    eco_raw = str(spec.get("package_ecosystem") or "").strip().lower()
    pname = spec.get("package_name")
    eco = ECO_MAP.get(eco_raw)
    if eco and pname:
        return (eco, str(pname), spec.get("package_ecosystem"))
    return None


def registry_url(eco, name):
    if eco == "crates":
        return f"https://crates.io/api/v1/crates/{urllib.parse.quote(name, safe='')}/versions"
    if eco == "rubygems":
        return f"https://rubygems.org/api/v1/versions/{urllib.parse.quote(name, safe='')}.json"
    if eco == "hex":
        # /releases list endpoint 404s; package doc carries releases[] w/ inserted_at
        return f"https://hex.pm/api/packages/{urllib.parse.quote(name, safe='')}"
    if eco == "packagist":
        return f"https://repo.packagist.org/p2/{urllib.parse.quote(name, safe='/')}.json"
    if eco == "maven":
        if ":" not in name:
            return None
        group, artifact = name.split(":", 1)
        q = f"g:{urllib.parse.quote(group, safe='.')} +AND+a:{urllib.parse.quote(artifact, safe='.')}"
        q = q.replace(" +AND+", "+AND+")  # no literal spaces allowed in URL
        return f"https://search.maven.org/solrsearch/select?q={q}&core=gav&rows=200&wt=json"
    return None


def agg_add(agg, version, d):
    if d is None:
        return
    m = parse_major(version)
    if m is None:
        return
    if m in agg:
        agg[m][0] = min(agg[m][0], d)
        agg[m][1] = max(agg[m][1], d)
    else:
        agg[m] = [d, d]


def main():
    catalog = json.load(open(CATALOG, encoding="utf-8"))
    population = []
    pop_entries = 0
    for rec in catalog:
        if registry_identity(rec) is None:
            continue
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        n_ur = sum(1 for e in tm if e.get("status") == "unknown" and e.get("released_at"))
        if n_ur:
            population.append(rec)
            pop_entries += n_ur
    print(f"population_records={len(population)} entries={pop_entries}", flush=True)

    drafts, residual = [], []
    fetches = 0
    processed = 0
    per_eco_processed = Counter()
    per_eco_drafted = Counter()

    def write_progress(final=False, stop_reason=None):
        by_reason = Counter(r["reason"] for r in residual)
        drafted_entries = 0
        pop_by_id = {r["id"]: r for r in population}
        for d in drafts:
            orig = pop_by_id[d["record_id"]]["versions"]["tracked_majors"]
            for o, a in zip(orig, d["after_tracked_majors"]):
                if o.get("status") == "unknown" and a.get("status") == "eol":
                    drafted_entries += 1
        obj = {
            "observed_at": OBS_STR,
            "population_records": len(population),
            "population_unknown_released_entries": pop_entries,
            "processed_records": processed,
            "drafted_records": len(drafts),
            "drafted_entries": drafted_entries,
            "residual_records": len(residual),
            "residual_by_reason": dict(sorted(by_reason.items())),
            "processed_by_ecosystem": dict(sorted(per_eco_processed.items())),
            "drafted_by_ecosystem": dict(sorted(per_eco_drafted.items())),
            "fetches_used": fetches,
            "fetches_cap": CAP,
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

    def fetch_agg(eco, name, url):
        """Returns (agg, meta_dict). Raises on fetch failure."""
        nonlocal fetches
        agg = {}
        meta = {}
        if eco == "crates":
            # ?page= rejected (HTTP 400, verified); endpoint returns all versions at once
            fetches += 1
            payload = fetch_json(url)
            versions = payload.get("versions") or []
            meta["versions_seen"] = len(versions)
            meta["crates_total"] = (payload.get("meta") or {}).get("total")
            for v in versions:
                agg_add(agg, v.get("num"), parse_date(v.get("created_at")))
            return agg, meta
        fetches += 1
        payload = fetch_json(url)
        if eco == "rubygems":
            for v in payload or []:
                agg_add(agg, v.get("number"), parse_date(v.get("created_at")))
        elif eco == "hex":
            rels = (payload.get("releases") or []) if isinstance(payload, dict) else (payload or [])
            meta["versions_seen"] = len(rels)
            for v in rels:
                agg_add(agg, v.get("version"), parse_date(v.get("inserted_at")))
        elif eco == "packagist":
            pkgs = payload.get("packages") or {}
            lst = pkgs.get(name) or []
            meta["versions_seen"] = len(lst)
            for v in lst:
                agg_add(agg, v.get("version"), parse_date(v.get("time")))
        elif eco == "maven":
            resp = (payload.get("response") or {})
            meta["numFound"] = resp.get("numFound")
            docs = resp.get("docs") or []
            meta["versions_seen"] = len(docs)
            for doc in docs:
                agg_add(agg, doc.get("v"), parse_ts_ms(doc.get("timestamp")))
        return agg, meta

    write_progress()
    stop_reason = "population-exhausted"
    for rec in population:
        if fetches >= CAP:
            stop_reason = "cap-reached"
            break
        ident = registry_identity(rec)
        eco, name, eco_raw = ident
        url = registry_url(eco, name)
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        rid = rec["id"]
        per_eco_processed[eco] += 1
        processed += 1

        if url is None:
            residual.append({
                "record_id": rid,
                "reason": "no-registry-identity",
                "detail": f"package_ecosystem={eco_raw!r} package_name={name!r} (maven name lacks group:artifact)",
                "registry": eco,
                "package_name": name,
            })
            if processed % 25 == 0:
                write_progress()
            continue
        if len(tm) < 2:
            residual.append({
                "record_id": rid,
                "reason": "single-major",
                "detail": f"tracked_majors count {len(tm)}: {[e.get('major') for e in tm]}",
                "registry": eco,
                "package_name": name,
                "source_url": url,
            })
            if processed % 25 == 0:
                write_progress()
            continue

        try:
            agg, meta = fetch_agg(eco, name, url)
        except Exception as e:
            detail = f"{url}: {type(e).__name__}: {e}"
            # HTTPError str includes code; keep decisive line only
            residual.append({
                "record_id": rid,
                "reason": "fetch-failed",
                "detail": detail[:300],
                "registry": eco,
                "package_name": name,
                "source_url": url,
            })
            if processed % 25 == 0:
                write_progress()
            continue

        tracked_nums = []
        for e in tm:
            mj = parse_major(e.get("major"))
            if mj is not None:
                tracked_nums.append(mj)
        max_tracked = max(tracked_nums) if tracked_nums else None

        qualifying = []
        cand_detail = []
        for idx_e, entry in enumerate(tm):
            if entry.get("status") != "unknown" or not entry.get("released_at"):
                continue
            mj = parse_major(entry.get("major"))
            if mj is None or mj == max_tracked:
                continue
            if mj not in agg:
                cand_detail.append({
                    "major": str(entry.get("major")),
                    "registry_first_published": None,
                    "registry_last_published": None,
                    "higher_major": None,
                    "higher_major_first_published": None,
                    "required_higher_first_on_or_after": None,
                    "fails": ["major-not-in-registry"],
                })
                continue
            first_m, last_m = agg[mj]
            required = add_years(last_m, 1)
            higher_candidates = [
                (h_first, h_major)
                for h_major, (h_first, _h_last) in agg.items()
                if h_major > mj and h_first >= required
            ]
            higher_candidates.sort()
            fails = []
            if last_m > CUTOFF3:
                fails.append(f"last-publish {last_m} after {CUTOFF3} cutoff (a/c)")
            if not higher_candidates:
                fails.append(f"no higher major first published on/after {required} (b)")
            chosen_h = chosen_h_first = None
            if higher_candidates:
                chosen_h_first, chosen_h = higher_candidates[0]
            cand_detail.append({
                "major": str(entry.get("major")),
                "registry_first_published": str(first_m),
                "registry_last_published": str(last_m),
                "higher_major": str(chosen_h) if chosen_h is not None else None,
                "higher_major_first_published": str(chosen_h_first) if chosen_h_first else None,
                "required_higher_first_on_or_after": str(required),
                "fails": fails,
            })
            if not fails:
                qualifying.append((mj, idx_e, last_m, chosen_h, chosen_h_first))

        if qualifying:
            after = copy.deepcopy(tm)
            segments = []
            label = LABELS[eco]
            for mj, idx_e, last_m, h_major, h_first in qualifying:
                after[idx_e]["status"] = "eol"
                segments.append(
                    f"{label}: major {mj} last published {last_m}; "
                    f"major {h_major} first published {h_first}; zero publishes since"
                )
            drafts.append({
                "record_id": rid,
                "observed_at": OBS_STR,
                "source_url": url,
                "evidence_note": " || ".join(segments),
                "after_tracked_majors": after,
            })
            per_eco_drafted[eco] += 1
        else:
            if cand_detail:
                bits = []
                for c in cand_detail:
                    bits.append(
                        f"major {c['major']}: last={c['registry_last_published']} "
                        f"higher_major={c['higher_major']} higher_first={c['higher_major_first_published']} "
                        f"fails={','.join(c['fails'])}"
                    )
                detail = f"{eco} {name}: cutoff {CUTOFF3}; " + "; ".join(bits)
                if meta.get("versions_seen") is not None and eco == "crates":
                    detail += f"; crates versions_seen={meta.get('versions_seen')} total={meta.get('crates_total')}"
                if meta.get("numFound") is not None:
                    detail += f"; maven numFound={meta.get('numFound')} docs_seen={meta.get('versions_seen')}"
                detail = detail[:800]
            else:
                detail = f"{eco} {name}: no non-maximum unknown+released_at major candidates"
            residual.append({
                "record_id": rid,
                "reason": "rule-not-met",
                "detail": detail,
                "registry": eco,
                "package_name": name,
                "source_url": url,
                "majors": cand_detail,
            })

        print(f"processed={processed} rid={rid} eco={eco} drafts={len(drafts)} residual={len(residual)} fetches={fetches}", flush=True)
        if processed % 25 == 0:
            write_progress()

    if fetches >= CAP and processed < len(population):
        stop_reason = "cap-reached"

    # Validation: deep-equal except status unknown->eol only, no new keys, no eol_at added
    pop_by_id = {r["id"]: r for r in population}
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
            if o["status"] != a["status"]:
                assert o["status"] == "unknown" and a["status"] == "eol", (d["record_id"], o, a)
                assert "eol_at" not in a or "eol_at" in o
                changed += 1
        assert changed >= 1, d["record_id"]
        nums = [(parse_major(e["major"]), i) for i, e in enumerate(orig)]
        max_i = max(nums)[1]
        assert orig[max_i]["status"] == after[max_i]["status"], d["record_id"]
    assert len(drafts) + len(residual) == processed, (len(drafts), len(residual), processed)

    atomic_write(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write(OUT_RESIDUAL, residual)
    write_progress(final=True, stop_reason=stop_reason)
    drafted_entries = sum(
        1
        for d in drafts
        for o, a in zip(pop_by_id[d["record_id"]]["versions"]["tracked_majors"], d["after_tracked_majors"])
        if o.get("status") == "unknown" and a.get("status") == "eol"
    )
    print(json.dumps({
        "population_records": len(population),
        "population_entries": pop_entries,
        "processed": processed,
        "fetches": fetches,
        "drafted_records": len(drafts),
        "drafted_entries": drafted_entries,
        "processed_by_ecosystem": dict(sorted(per_eco_processed.items())),
        "drafted_by_ecosystem": dict(sorted(per_eco_drafted.items())),
        "residual_by_reason": dict(sorted(Counter(r["reason"] for r in residual).items())),
        "stop_reason": stop_reason,
    }, indent=2))


if __name__ == "__main__":
    main()
