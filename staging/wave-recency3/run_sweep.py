#!/usr/bin/env python3
"""DRAFT-ONLY recency inference wave (2026-12-14). Leader reviews before apply.

Rule: npm/PyPI record with >=2 tracked majors; non-maximum tracked major M
(status unknown, released_at present) -> draft status eol ONLY IF registry
history shows (a) M last publish >=3y before 2026-12-14 (<=2023-12-14),
(b) some higher registry major first published >=1y after M's last publish,
(c) zero publishes for M in last 3 years. Latest tracked major never drafted.
eol_at is NOT set. Process catalog order until 600 registry fetches used.
"""
import copy
import gzip
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import date

OBSERVED = date(2026, 12, 14)
OBS_STR = "2026-12-14"
CAP = 600
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")
OUT_PROGRESS = os.path.join(ROOT, "progress.json")


def add_years(d, n):
    try:
        return d.replace(year=d.year + n)
    except ValueError:  # Feb 29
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
    if not raw or len(str(raw)) < 10:
        return None
    try:
        return date.fromisoformat(str(raw)[:10])
    except ValueError:
        return None


def fetch_json(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "ToolChain-recency-wave/2026-12-14",
            "Accept": "application/json",
            "Accept-Encoding": "gzip",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
        if resp.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
    return json.loads(data.decode("utf-8"))


def registry_identity(rec):
    spec = rec.get("spec") or {}
    ext = rec.get("external_ids") or {}
    eco = str(spec.get("package_ecosystem") or "").strip().lower()
    pname = spec.get("package_name")
    if eco == "npm" and pname:
        return ("npm", str(pname))
    if eco == "pypi" and pname:
        return ("pypi", str(pname))
    if ext.get("npm_package"):
        return ("npm", str(ext["npm_package"]))
    if ext.get("pypi_package"):
        return ("pypi", str(ext["pypi_package"]))
    return None


def registry_url(eco, name):
    q = urllib.parse.quote(name, safe="")
    if eco == "npm":
        return f"https://registry.npmjs.org/{q}"
    return f"https://pypi.org/pypi/{q}/json"


def major_dates_npm(payload):
    time_map = payload.get("time") or {}
    agg = {}  # major -> [first, last]
    for ver, raw in time_map.items():
        if ver in ("created", "modified"):
            continue
        m = parse_major(ver)
        if m is None:
            continue
        d = parse_date(raw)
        if d is None:
            continue
        if m in agg:
            agg[m][0] = min(agg[m][0], d)
            agg[m][1] = max(agg[m][1], d)
        else:
            agg[m] = [d, d]
    return agg


def major_dates_pypi(payload):
    releases = payload.get("releases") or {}
    agg = {}
    for ver, files in releases.items():
        m = parse_major(ver)
        if m is None or not files:
            continue
        for f in files:
            d = parse_date((f or {}).get("upload_time"))
            if d is None:
                continue
            if m in agg:
                agg[m][0] = min(agg[m][0], d)
                agg[m][1] = max(agg[m][1], d)
            else:
                agg[m] = [d, d]
    return agg


def atomic_write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.replace(tmp, path)


def main():
    catalog = json.load(open(CATALOG, encoding="utf-8"))
    population = []  # records with >=1 unknown+released_at entry, catalog order
    pop_entries = 0
    for rec in catalog:
        tm = rec.get("versions", {}).get("tracked_majors") or []
        n_ur = sum(1 for e in tm if e.get("status") == "unknown" and e.get("released_at"))
        if n_ur:
            population.append(rec)
            pop_entries += n_ur

    # Skip records already processed by recency passes 1-2 (draft or residual).
    done = set()
    for fn in (
        "staging/wave-recency/2026-12-14.json",
        "staging/wave-recency/residual.json",
        "staging/wave-recency2/2026-12-14.json",
        "staging/wave-recency2/residual.json",
    ):
        obj = json.load(open(os.path.join(REPO, fn), encoding="utf-8"))
        items = obj.get("drafts", []) if isinstance(obj, dict) else obj
        done.update(d["record_id"] for d in items)
    population = [r for r in population if r["id"] not in done]
    pop_entries = sum(
        1
        for r in population
        for e in (r.get("versions", {}).get("tracked_majors") or [])
        if e.get("status") == "unknown" and e.get("released_at")
    )
    print(f"skip-processed={len(done)} remaining_population={len(population)} entries={pop_entries}", flush=True)
    drafts, residual = [], []
    next_idx, fetches = 0, 0
    # Resume from checkpoint if present
    if os.path.exists(OUT_PROGRESS):
        try:
            prog = json.load(open(OUT_PROGRESS, encoding="utf-8"))
            ck = prog.get("checkpoint")
            if ck and prog.get("stop_reason") is None:
                drafts = ck["drafts"]
                residual = ck["residual"]
                next_idx = int(ck["next_ur_index"])
                fetches = int(ck["fetches_used"])
                print(f"resume: next_idx={next_idx} fetches={fetches}", flush=True)
        except Exception as e:
            print(f"checkpoint unreadable, fresh start: {e}", flush=True)

    def write_progress(final=False, stop_reason=None):
        by_reason = Counter(r["reason"] for r in residual)
        drafted_entries = sum(
            1
            for d in drafts
            for a, b in zip(
                next(
                    r["versions"]["tracked_majors"]
                    for r in population
                    if r["id"] == d["record_id"]
                ),
                d["after_tracked_majors"],
            )
            if a.get("status") == "unknown" and b.get("status") == "eol"
        )
        obj = {
            "observed_at": OBS_STR,
            "population_records": len(population),
            "population_unknown_released_entries": pop_entries,
            "processed_records": next_idx,
            "drafted_records": len(drafts),
            "drafted_entries": drafted_entries,
            "residual_records": len(residual),
            "residual_by_reason": dict(sorted(by_reason.items())),
            "fetches_used": fetches,
            "fetches_cap": CAP,
            "next_ur_index": next_idx,
            "next_unprocessed_record_id": (
                population[next_idx]["id"] if next_idx < len(population) else None
            ),
            "stop_reason": stop_reason,
        }
        if not final:
            obj["checkpoint"] = {
                "next_ur_index": next_idx,
                "fetches_used": fetches,
                "drafts": drafts,
                "residual": residual,
            }
        atomic_write_json(OUT_PROGRESS, obj)

    last_checkpoint_fetch = (fetches // 50) * 50
    while next_idx < len(population):
        if fetches >= CAP:
            break
        rec = population[next_idx]
        rid = rec["id"]
        tm = rec.get("versions", {}).get("tracked_majors") or []
        next_idx += 1  # this record is being processed; checkpoint next_idx is post-record

        if len(tm) < 2:
            residual.append(
                {
                    "record_id": rid,
                    "reason": "single-major",
                    "detail": f"tracked_majors count {len(tm)}: {[e.get('major') for e in tm]}",
                }
            )
            continue

        ident = registry_identity(rec)
        if ident is None:
            spec = rec.get("spec") or {}
            ext = rec.get("external_ids") or {}
            residual.append(
                {
                    "record_id": rid,
                    "reason": "no-registry-identity",
                    "detail": (
                        f"package_ecosystem={spec.get('package_ecosystem')!r} "
                        f"package_name={spec.get('package_name')!r} "
                        f"npm_package={ext.get('npm_package')!r} "
                        f"pypi_package={ext.get('pypi_package')!r}"
                    ),
                }
            )
            continue

        eco, name = ident
        url = registry_url(eco, name)
        fetches += 1
        try:
            payload = fetch_json(url)
            agg = major_dates_npm(payload) if eco == "npm" else major_dates_pypi(payload)
        except Exception as e:
            residual.append(
                {
                    "record_id": rid,
                    "reason": "fetch-failed",
                    "detail": f"{url}: {type(e).__name__}: {e}"[:300],
                    "registry": eco,
                    "package_name": name,
                }
            )
            if fetches % 50 == 0 and fetches != last_checkpoint_fetch:
                last_checkpoint_fetch = fetches
                write_progress()
            continue

        # candidate tracked majors: unknown + released_at + not maximum tracked major
        tracked_nums = []
        for e in tm:
            mj = parse_major(e.get("major"))
            if mj is not None:
                tracked_nums.append(mj)
        max_tracked = max(tracked_nums) if tracked_nums else None

        qualifying = []  # (entry_major_int, entry_index, last_date, higher_major, higher_first)
        cand_detail = []
        for idx_e, entry in enumerate(tm):
            if entry.get("status") != "unknown" or not entry.get("released_at"):
                continue
            mj = parse_major(entry.get("major"))
            if mj is None or mj == max_tracked:
                continue
            if mj not in agg:
                cand_detail.append(
                    {
                        "major": str(entry.get("major")),
                        "registry_first_published": None,
                        "registry_last_published": None,
                        "higher_major": None,
                        "higher_major_first_published": None,
                        "required_higher_first_on_or_after": None,
                        "fails": ["major-not-in-registry"],
                    }
                )
                continue
            first_m, last_m = agg[mj]
            required = add_years(last_m, 1)
            higher_candidates = [
                (h_first, h_major)
                for h_major, (h_first, _h_last) in agg.items()
                if h_major > mj and h_first >= required
            ]
            higher_candidates.sort()  # earliest first-publish, then smallest major
            fails = []
            if last_m > CUTOFF3:
                fails.append(f"last-publish {last_m} after {CUTOFF3} cutoff (a/c)")
            # (c) explicit: any publish for M after cutoff == last_m > cutoff (redundant)
            if not higher_candidates:
                fails.append(
                    f"no higher major first published on/after {required} (b)"
                )
            chosen_h = None
            chosen_h_first = None
            if higher_candidates:
                chosen_h_first, chosen_h = higher_candidates[0]
            cand_detail.append(
                {
                    "major": str(entry.get("major")),
                    "registry_first_published": str(first_m),
                    "registry_last_published": str(last_m),
                    "higher_major": str(chosen_h) if chosen_h is not None else None,
                    "higher_major_first_published": (
                        str(chosen_h_first) if chosen_h_first else None
                    ),
                    "required_higher_first_on_or_after": str(required),
                    "fails": fails,
                }
            )
            if not fails:
                qualifying.append((mj, idx_e, last_m, chosen_h, chosen_h_first))

        if qualifying:
            after = copy.deepcopy(tm)
            segments = []
            label = "npm time" if eco == "npm" else "pypi releases"
            for mj, idx_e, last_m, h_major, h_first in qualifying:
                after[idx_e]["status"] = "eol"
                segments.append(
                    f"{label}: major {mj} last published {last_m}; "
                    f"major {h_major} first published {h_first}; zero publishes since"
                )
            drafts.append(
                {
                    "record_id": rid,
                    "observed_at": OBS_STR,
                    "source_url": url,
                    "evidence_note": " || ".join(segments),
                    "after_tracked_majors": after,
                }
            )
        else:
            if cand_detail:
                bits = []
                for c in cand_detail:
                    bits.append(
                        f"major {c['major']}: last={c['registry_last_published']} "
                        f"higher_major={c['higher_major']} higher_first={c['higher_major_first_published']} "
                        f"fails={','.join(c['fails'])}"
                    )
                detail = (
                    f"{eco} {name}: cutoff {CUTOFF3}; " + "; ".join(bits)
                )[:800]
            else:
                detail = f"{eco} {name}: no non-maximum unknown+released_at major candidates"
            residual.append(
                {
                    "record_id": rid,
                    "reason": "rule-not-met",
                    "detail": detail,
                    "registry": eco,
                    "package_name": name,
                    "source_url": url,
                    "majors": cand_detail,
                }
            )

        if fetches % 50 == 0 and fetches != last_checkpoint_fetch:
            last_checkpoint_fetch = fetches
            write_progress()
            print(
                f"checkpoint fetches={fetches} processed={next_idx} "
                f"drafts={len(drafts)} residual={len(residual)}",
                flush=True,
            )

    stop_reason = "cap-reached" if fetches >= CAP else "population-exhausted"

    # --- Validation: deep-equal except status (unknown->eol only, no new keys) ---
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
                assert o["status"] == "unknown" and a["status"] == "eol", (
                    d["record_id"],
                    o,
                    a,
                )
                assert "eol_at" not in a or "eol_at" in o
                changed += 1
        assert changed >= 1, d["record_id"]
        # latest (max) tracked major never changed
        nums = [(parse_major(e["major"]), i) for i, e in enumerate(orig)]
        max_i = max(nums)[1]
        assert orig[max_i]["status"] == after[max_i]["status"], d["record_id"]
    assert len(drafts) + len(residual) == next_idx, (
        len(drafts),
        len(residual),
        next_idx,
    )

    atomic_write_json(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write_json(OUT_RESIDUAL, residual)
    write_progress(final=True, stop_reason=stop_reason)
    print(
        json.dumps(
            {
                "population_records": len(population),
                "population_entries": pop_entries,
                "processed": next_idx,
                "fetches": fetches,
                "drafted_records": len(drafts),
                "drafted_entries": sum(
                    1
                    for d in drafts
                    for o, a in zip(
                        pop_by_id[d["record_id"]]["versions"]["tracked_majors"],
                        d["after_tracked_majors"],
                    )
                    if o["status"] == "unknown" and a["status"] == "eol"
                ),
                "residual_by_reason": dict(
                    sorted(Counter(r["reason"] for r in residual).items())
                ),
                "stop_reason": stop_reason,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
