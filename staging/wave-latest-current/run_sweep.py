#!/usr/bin/env python3
"""DRAFT-ONLY latest-current inference wave (2026-12-14). Leader reviews before apply.

Rule (strict, tier2 registry evidence): for an npm/PyPI record, draft the
max tracked major unknown -> "current" ONLY IF the registry's current
latest version (npm dist-tags.latest / PyPI info.version, numeric-dotted)
has that same major. Non-max majors are never touched in this wave.
Records whose max tracked major already has a status are skipped
(residual already-statused, no fetch). Registry latest that is
prerelease-looking or unparseable is skipped. Identity comes from
spec.package_name / external_ids npm/pypi names in generated/catalog.json.
Cap 400 registry fetches; progress.json checkpoint every 50 fetches and
every 50 processed cohort records.

Cohort (processed universe): catalog-order records whose tracked_majors
contain at least one status "unknown" entry (the remaining unknowns after
the recency waves). Population reported separately as records whose MAX
tracked major is unknown (a subset of the cohort). Draft and residual
record_ids partition the processed cohort prefix.

Inference for leader review, not verified support statements.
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

OBS_STR = "2026-12-14"
CAP = 400
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")
OUT_PROGRESS = os.path.join(ROOT, "progress.json")


def parse_major(value):
    """Major int from a tracked-major string ('5', 'v5', '3.2' -> 5/5/3)."""
    s = str(value).strip()
    if len(s) > 1 and s[0] == "v" and s[1].isdigit():
        s = s[1:]
    core = re.split(r"[-+]", s, maxsplit=1)[0]
    if not core:
        return None
    parts = core.split(".")
    if not parts[0].isdigit():
        return None
    return int(parts[0])


NUMERIC_DOTTED = re.compile(r"^v?\d+(?:\.\d+)*$")
PRERELEASEISH = re.compile(
    r"(alpha|beta|rc|pre|preview|dev|snapshot|nightly|experimental|next)",
    re.IGNORECASE,
)


def classify_latest(raw):
    """Return (kind, major_int_or_None): kind numeric|prerelease|unparseable."""
    if raw is None:
        return ("unparseable", None)
    s = str(raw).strip()
    if not s:
        return ("unparseable", None)
    if NUMERIC_DOTTED.match(s):
        core = s[1:] if s[0] == "v" else s
        return ("numeric", int(core.split(".")[0]))
    if ("-" in s or "+" in s) or PRERELEASEISH.search(s) or re.search(
        r"\d+(?:a|b|rc)\d*", s
    ):
        return ("prerelease", None)
    return ("unparseable", None)


def fetch_json(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "ToolChain-latest-current-wave/2026-12-14",
            "Accept": "application/json",
            "Accept-Encoding": "gzip",
        },
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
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


def max_tracked(tm):
    """(max_int, max_index) for first entry achieving the max major, else (None,None)."""
    nums = []
    for i, e in enumerate(tm):
        mj = parse_major(e.get("major"))
        if mj is not None:
            nums.append((mj, i))
    if not nums:
        return (None, None)
    mj, idx = max(nums, key=lambda x: x[0])
    # max() picks first maximal pair on ties by index order of appearance? No:
    # it returns the first encountered maximum when scanning; make explicit:
    first_idx = min(i for m, i in nums if m == mj)
    return (mj, first_idx)


def atomic_write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.replace(tmp, path)


def main():
    catalog = json.load(open(CATALOG, encoding="utf-8"))

    # Population per task definition: max tracked major unknown.
    population = []
    for rec in catalog:
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        if not tm:
            continue
        mj, idx = max_tracked(tm)
        if mj is not None and tm[idx].get("status") == "unknown":
            population.append(rec)

    # Cohort processed: any unknown tracked-major entry, catalog order.
    cohort = []
    for rec in catalog:
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        if any(e.get("status") == "unknown" for e in tm):
            cohort.append(rec)

    pop_by_id = {r["id"]: r for r in cohort}
    print(
        f"population_max_major_unknown={len(population)} cohort_any_unknown={len(cohort)}",
        flush=True,
    )

    drafts, residual = [], []
    next_idx, fetches = 0, 0
    if os.path.exists(OUT_PROGRESS):
        try:
            prog = json.load(open(OUT_PROGRESS, encoding="utf-8"))
            ck = prog.get("checkpoint")
            if ck and prog.get("stop_reason") is None:
                drafts = ck["drafts"]
                residual = ck["residual"]
                next_idx = int(ck["next_cohort_index"])
                fetches = int(ck["fetches_used"])
                print(f"resume: next_idx={next_idx} fetches={fetches}", flush=True)
        except Exception as e:
            print(f"checkpoint unreadable, fresh start: {e}", flush=True)

    def write_progress(final=False, stop_reason=None):
        by_reason = Counter(r["reason"] for r in residual)
        tgt = {
            "observed_at": OBS_STR,
            "population_records": len(population),
            "population_definition": "records whose max tracked major status is unknown",
            "cohort_records": len(cohort),
            "cohort_definition": "records with at least one tracked_major status unknown, catalog order",
            "processed_records": next_idx,
            "drafted_records": len(drafts),
            "residual_records": len(residual),
            "residual_by_reason": dict(sorted(by_reason.items())),
            "fetches_used": fetches,
            "fetches_cap": CAP,
            "next_cohort_index": next_idx,
            "next_ur_index": next_idx,
            "next_unprocessed_record_id": (
                cohort[next_idx]["id"] if next_idx < len(cohort) else None
            ),
            "stop_reason": stop_reason,
        }
        if not final:
            tgt["checkpoint"] = {
                "next_cohort_index": next_idx,
                "fetches_used": fetches,
                "drafts": drafts,
                "residual": residual,
            }
        atomic_write_json(OUT_PROGRESS, tgt)

    last_fetch_checkpoint = (fetches // 50) * 50
    stop_reason = None

    while next_idx < len(cohort):
        if fetches >= CAP:
            stop_reason = "cap-reached"
            break
        rec = cohort[next_idx]
        rid = rec["id"]
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        next_idx += 1

        max_int, max_idx = max_tracked(tm)
        if max_int is None:
            residual.append(
                {
                    "record_id": rid,
                    "reason": "latest-unparseable",
                    "detail": f"no parseable tracked major: {[(e.get('major'), e.get('status')) for e in tm]}",
                }
            )
            continue

        max_entry = tm[max_idx]
        if max_entry.get("status") != "unknown":
            ident = registry_identity(rec)
            residual.append(
                {
                    "record_id": rid,
                    "reason": "already-statused",
                    "detail": (
                        f"max tracked major {max_entry.get('major')} status="
                        f"{max_entry.get('status')!r} (not unknown); "
                        f"non-max majors never touched in this wave"
                    ),
                    "max_tracked_major": str(max_entry.get("major")),
                    "max_tracked_major_int": max_int,
                    "max_status": max_entry.get("status"),
                    **(
                        {"registry": ident[0], "package_name": ident[1]}
                        if ident
                        else {}
                    ),
                }
            )
            if next_idx % 50 == 0:
                write_progress()
            continue

        ident = registry_identity(rec)
        if ident is None:
            spec = rec.get("spec") or {}
            ext = rec.get("external_ids") or {}
            residual.append(
                {
                    "record_id": rid,
                    "reason": "identity-missing",
                    "detail": (
                        f"package_ecosystem={spec.get('package_ecosystem')!r} "
                        f"package_name={spec.get('package_name')!r} "
                        f"npm_package={ext.get('npm_package')!r} "
                        f"pypi_package={ext.get('pypi_package')!r}"
                    ),
                    "max_tracked_major": str(max_entry.get("major")),
                    "max_tracked_major_int": max_int,
                }
            )
            if next_idx % 50 == 0:
                write_progress()
            continue

        eco, name = ident
        url = registry_url(eco, name)
        fetches += 1
        try:
            payload = fetch_json(url)
        except Exception as e:
            residual.append(
                {
                    "record_id": rid,
                    "reason": "fetch-failed",
                    "detail": f"{url}: {type(e).__name__}: {e}"[:400],
                    "registry": eco,
                    "package_name": name,
                    "source_url": url,
                    "max_tracked_major": str(max_entry.get("major")),
                    "max_tracked_major_int": max_int,
                }
            )
            if fetches % 50 == 0 and fetches != last_fetch_checkpoint:
                last_fetch_checkpoint = fetches
                write_progress()
            elif next_idx % 50 == 0:
                write_progress()
            continue

        if eco == "npm":
            latest_raw = ((payload.get("dist-tags") or {}).get("latest")) if isinstance(payload, dict) else None
            latest_src = "npm dist-tags.latest"
        else:
            latest_raw = ((payload.get("info") or {}).get("version")) if isinstance(payload, dict) else None
            latest_src = "pypi info.version"

        kind, latest_major = classify_latest(latest_raw)
        if kind != "numeric":
            reason = "latest-prerelease" if kind == "prerelease" else "latest-unparseable"
            residual.append(
                {
                    "record_id": rid,
                    "reason": reason,
                    "detail": (
                        f"{eco} {name}: {latest_src}={latest_raw!r} is {kind}-looking; "
                        f"max tracked major {max_int} not drafted"
                    ),
                    "registry": eco,
                    "package_name": name,
                    "source_url": url,
                    "registry_latest_version": None if latest_raw is None else str(latest_raw),
                    "max_tracked_major": str(max_entry.get("major")),
                    "max_tracked_major_int": max_int,
                }
            )
        elif latest_major != max_int:
            residual.append(
                {
                    "record_id": rid,
                    "reason": "latest-major-mismatch",
                    "detail": (
                        f"{eco} {name}: {latest_src}={latest_raw} major {latest_major} "
                        f"!= max tracked major {max_int}"
                    ),
                    "registry": eco,
                    "package_name": name,
                    "source_url": url,
                    "registry_latest_version": str(latest_raw),
                    "registry_latest_major": latest_major,
                    "max_tracked_major": str(max_entry.get("major")),
                    "max_tracked_major_int": max_int,
                }
            )
        else:
            after = copy.deepcopy(tm)
            after[max_idx]["status"] = "current"
            drafts.append(
                {
                    "record_id": rid,
                    "observed_at": OBS_STR,
                    "source_url": url,
                    "evidence_note": (
                        f"{latest_src}={latest_raw}; major {max_int} is max tracked major"
                    ),
                    "after_tracked_majors": after,
                }
            )

        if fetches % 50 == 0 and fetches != last_fetch_checkpoint:
            last_fetch_checkpoint = fetches
            write_progress()
            print(
                f"checkpoint fetches={fetches} processed={next_idx} "
                f"drafts={len(drafts)} residual={len(residual)}",
                flush=True,
            )
        elif next_idx % 50 == 0:
            write_progress()

    if stop_reason is None:
        stop_reason = "cap-reached" if fetches >= CAP and next_idx < len(cohort) else "population-exhausted" if next_idx >= len(cohort) else "cap-reached"

    # --- Validation: deep-equal except that one status (max unknown->current) ---
    for d in drafts:
        orig = pop_by_id[d["record_id"]]["versions"]["tracked_majors"]
        after = d["after_tracked_majors"]
        assert len(orig) == len(after), d["record_id"]
        mj, midx = max_tracked(orig)
        changed = []
        for i, (o, a) in enumerate(zip(orig, after)):
            assert set(o.keys()) == set(a.keys()), (d["record_id"], o, a)
            for k in o:
                if k == "status":
                    continue
                assert o[k] == a[k], (d["record_id"], k, o, a)
            if o.get("status") != a.get("status"):
                changed.append(i)
        assert changed == [midx], (d["record_id"], changed, midx)
        assert orig[midx].get("status") == "unknown", d["record_id"]
        assert after[midx].get("status") == "current", d["record_id"]
        assert f"major {mj} is max tracked major" in d["evidence_note"], d["record_id"]
    assert len(drafts) + len(residual) == next_idx, (len(drafts), len(residual), next_idx)
    draft_ids = [d["record_id"] for d in drafts]
    residual_ids = [r["record_id"] for r in residual]
    assert len(set(draft_ids)) == len(draft_ids)
    assert len(set(residual_ids)) == len(residual_ids)
    assert not (set(draft_ids) & set(residual_ids))

    atomic_write_json(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write_json(OUT_RESIDUAL, residual)
    write_progress(final=True, stop_reason=stop_reason)
    print(
        json.dumps(
            {
                "population_records_max_major_unknown": len(population),
                "cohort_records_any_unknown": len(cohort),
                "processed": next_idx,
                "fetches": fetches,
                "drafted_records": len(drafts),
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
