#!/usr/bin/env python3
"""DRAFT-ONLY wave-latest-current2 (2026-12-14). Leader reviews before apply.

Leader-decision extension of wave-latest-current: draft max tracked major
unknown -> "current" when the FIRST numeric component of the registry latest
(npm dist-tags.latest / PyPI info.version, fetched this session) equals the
max tracked major, even if the latest carries a PyPI .postN suffix or an npm
prerelease suffix. Only the max entry changes; deep-equal except that status.

The 26 wave-latest-current latest-major-mismatch residuals are re-scanned
locally (first component of the prior fetched latest vs max tracked major;
no new fetch -- fetch cap 20 is consumed by the 7 leader-decision re-fetches)
and drafted NONE: each still mismatches.
"""
import copy
import gzip
import json
import os
import re
import urllib.parse
import urllib.request

OBS_STR = "2026-12-14"
CAP = 20
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
PRIOR_RESIDUAL = os.path.join(REPO, "staging", "wave-latest-current", "residual.json")
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")

# (record_id, registry, package_name)
SEVEN = [
    ("tech:espnet", "pypi", "espnet"),
    ("tech:flash-attention", "pypi", "flash-attn"),
    ("tech:mamba", "pypi", "mamba-ssm"),
    ("tech:petals", "pypi", "petals"),
    ("tech:duckdb-node-api", "npm", "@duckdb/node-api"),
    ("tech:testcafe", "npm", "@testcafe/testcafe"),
    ("tech:tsoa", "npm", "tsoa"),
]


def parse_major(value):
    s = str(value).strip()
    if len(s) > 1 and s[0] == "v" and s[1].isdigit():
        s = s[1:]
    core = re.split(r"[-+]", s, maxsplit=1)[0]
    parts = core.split(".")
    if not parts[0].isdigit():
        return None
    return int(parts[0])


def first_numeric_component(raw):
    m = re.match(r"^v?(\d+)", str(raw).strip())
    return int(m.group(1)) if m else None


def max_tracked(tm):
    nums = [(parse_major(e.get("major")), i) for i, e in enumerate(tm)]
    nums = [(m, i) for m, i in nums if m is not None]
    if not nums:
        return (None, None)
    mj = max(m for m, i in nums)
    return (mj, min(i for m, i in nums if m == mj))


def registry_url(eco, name):
    q = urllib.parse.quote(name, safe="")
    if eco == "npm":
        return f"https://registry.npmjs.org/{q}"
    return f"https://pypi.org/pypi/{q}/json"


def fetch_latest(eco, name):
    url = registry_url(eco, name)
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "ToolChain-wave-latest-current2/2026-12-14",
            "Accept": "application/json",
            "Accept-Encoding": "gzip",
        },
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
        if resp.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
    payload = json.loads(data.decode("utf-8"))
    if eco == "npm":
        return str((payload.get("dist-tags") or {}).get("latest")), url, "npm dist-tags.latest"
    return str((payload.get("info") or {}).get("version")), url, "pypi info.version"


def atomic_write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.replace(tmp, path)


def main():
    catalog = {r["id"]: r for r in json.load(open(CATALOG, encoding="utf-8"))}
    catalog_order = [r["id"] for r in json.load(open(CATALOG, encoding="utf-8"))]
    seven_ids = [s[0] for s in SEVEN]
    seven_set = set(seven_ids)

    drafts, residuals = [], []
    fetches = 0

    # --- 7 leader-decision cases: re-fetch this session (cap 20) ---
    for rid in catalog_order:
        if rid not in seven_set:
            continue
        eco, name = next((e, n) for r, e, n in SEVEN if r == rid)
        rec = catalog[rid]
        tm = rec["versions"]["tracked_majors"]
        max_int, max_idx = max_tracked(tm)
        assert tm[max_idx].get("status") == "unknown", (rid, tm[max_idx])
        assert fetches < CAP
        fetches += 1
        latest, url, src = fetch_latest(eco, name)
        first = first_numeric_component(latest)
        suffix_kind = ".postN" if ".post" in latest else "prerelease"
        if first != max_int:
            residuals.append({
                "record_id": rid,
                "reason": "leader-decision-not-drafted",
                "outcome": "not-drafted",
                "detail": (
                    f"{eco} {name}: {src}={latest!r} fetched this session; first numeric "
                    f"component {first} != max tracked major {max_int}; RULE EXTENSION "
                    f"(leader-decision, wave-latest-current2) first-component match fails"
                ),
                "registry": eco,
                "package_name": name,
                "source_url": url,
                "registry_latest_version": latest,
                "registry_latest_first_component": first,
                "max_tracked_major": str(tm[max_idx].get("major")),
                "max_tracked_major_int": max_int,
            })
            continue
        after = copy.deepcopy(tm)
        after[max_idx]["status"] = "current"
        # Deep-equal-except-that-status validation on the max entry only.
        changed = [i for i, (o, a) in enumerate(zip(tm, after)) if o != a]
        assert changed == [max_idx], (rid, changed, max_idx)
        for k in tm[max_idx]:
            if k == "status":
                continue
            assert tm[max_idx][k] == after[max_idx][k]
        evidence = (
            f"{src}={latest}; first numeric component {first} equals max tracked "
            f"major {max_int}; RULE EXTENSION (leader-decision, "
            f"wave-latest-current2): {suffix_kind}-suffixed latest "
            f"{latest!r} counts by its first numeric component"
        )
        drafts.append({
            "record_id": rid,
            "observed_at": OBS_STR,
            "source_url": url,
            "evidence_note": evidence,
            "after_tracked_majors": after,
        })
        residuals.append({
            "record_id": rid,
            "reason": "leader-decision-drafted",
            "outcome": "drafted",
            "detail": (
                f"drafted in 2026-12-14.json: {eco} {name}: {src}={latest!r} fetched "
                f"this session; first numeric component {first} == max tracked major "
                f"{max_int}; RULE EXTENSION (leader-decision, wave-latest-current2): "
                f"{suffix_kind}-suffixed latest counts by first numeric component"
            ),
            "registry": eco,
            "package_name": name,
            "source_url": url,
            "registry_latest_version": latest,
            "registry_latest_first_component": first,
            "max_tracked_major": str(tm[max_idx].get("major")),
            "max_tracked_major_int": max_int,
        })

    assert fetches == 7 and fetches <= CAP, fetches
    assert [d["record_id"] for d in drafts] == [
        r for r in catalog_order if r in seven_set
    ] or len(drafts) == 7

    # --- 26 mismatch residuals: local re-scan, draft NONE, no new fetch ---
    prior = json.load(open(PRIOR_RESIDUAL, encoding="utf-8"))
    mismatches = [x for x in prior if x.get("reason") == "latest-major-mismatch"]
    assert len(mismatches) == 26, len(mismatches)
    for x in mismatches:
        first = first_numeric_component(x["registry_latest_version"])
        max_int = int(x["max_tracked_major_int"])
        assert first != max_int, x["record_id"]
        residuals.append({
            "record_id": x["record_id"],
            "reason": "latest-major-mismatch-confirmed",
            "outcome": "not-drafted",
            "detail": (
                f"re-scan of wave-latest-current latest-major-mismatch (no new fetch; "
                f"fetch cap {CAP} used by 7 leader-decision re-fetches): "
                f"{x['registry']} {x['package_name']}: {x['registry']} latest="
                f"{x['registry_latest_version']!r} first numeric component {first} "
                f"!= max tracked major {max_int}; still mismatches, not drafted"
            ),
            "registry": x["registry"],
            "package_name": x["package_name"],
            "source_url": x["source_url"],
            "registry_latest_version": x["registry_latest_version"],
            "registry_latest_first_component": first,
            "max_tracked_major": x["max_tracked_major"],
            "max_tracked_major_int": max_int,
        })

    for d in drafts:
        assert "RULE EXTENSION" in d["evidence_note"], d["record_id"]
    assert len(residuals) == 33, len(residuals)

    atomic_write_json(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write_json(OUT_RESIDUAL, residuals)
    print(json.dumps({
        "observed_at": OBS_STR,
        "fetches": fetches,
        "fetch_cap": CAP,
        "drafted": len(drafts),
        "drafted_ids": [d["record_id"] for d in drafts],
        "residual_entries": len(residuals),
        "mismatch_confirmed": len(mismatches),
    }, indent=2))


if __name__ == "__main__":
    main()
