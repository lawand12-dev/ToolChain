#!/usr/bin/env python3
"""DRAFT-ONLY wave-latest-github (2026-12-14). Leader reviews before apply.

Rule (strict): for a record whose MAX tracked major is status "unknown"
and which has a GitHub slug (links.repository or external_ids.github_repo),
draft max unknown -> "current" ONLY IF
GET /repos/<slug>/releases/latest returns a non-prerelease release whose
tag (strip leading "v") is dotted-numeric clean (^[0-9]+(\\.[0-9]+)*$)
and its first component equals the max tracked major.
Tags with .post/prerelease/other suffixes are NOT dotted-numeric clean and
are excluded this pass (residual tag-not-clean). Non-max majors never touched.
Pool recomputed from generated/catalog.json, excluding ids drafted in
staging/wave-latest-current{,2}/2026-12-14.json. Cap 300 actual HTTP
fetches (slug responses cached within the run); progress every 50 fetches.
Token, if present in env, sent as Authorization header and never printed.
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
CAP = 300
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
CATALOG = os.path.join(REPO, "generated", "catalog.json")
PRIOR = [
    os.path.join(REPO, "staging", "wave-latest-current", "2026-12-14.json"),
    os.path.join(REPO, "staging", "wave-latest-current2", "2026-12-14.json"),
]
OUT_DRAFTS = os.path.join(ROOT, "2026-12-14.json")
OUT_RESIDUAL = os.path.join(ROOT, "residual.json")
OUT_PROGRESS = os.path.join(ROOT, "progress.json")

CLEAN = re.compile(r"^\d+(?:\.\d+)*$")
PRERELEASEISH = re.compile(
    r"(alpha|beta|rc|pre|preview|dev|snapshot|nightly|experimental|next)",
    re.IGNORECASE,
)


def parse_major(value):
    s = str(value).strip()
    if len(s) > 1 and s[0] == "v" and s[1].isdigit():
        s = s[1:]
    core = re.split(r"[-+]", s, maxsplit=1)[0]
    parts = core.split(".")
    if not parts or not parts[0].isdigit():
        return None
    return int(parts[0])


def max_tracked(tm):
    nums = []
    for i, e in enumerate(tm):
        mj = parse_major(e.get("major"))
        if mj is not None:
            nums.append((mj, i))
    if not nums:
        return (None, None)
    mj = max(m for m, _ in nums)
    return (mj, min(i for m, i in nums if m == mj))


def slug_from_url(u):
    if not isinstance(u, str):
        return None
    m = re.match(r"^https?://github\.com/([^/\s]+)/([^/\s]+?)(?:\.git)?/?$", u.strip())
    if not m:
        return None
    owner, repo = m.group(1), m.group(2)
    if owner.lower() in ("www.github.com",) or not repo:
        return None
    return f"{owner}/{repo}"


def github_slug(rec):
    """(slug_or_None, raw_repository, raw_github_repo)."""
    links = rec.get("links") or {}
    ext = rec.get("external_ids") or {}
    rep = links.get("repository")
    gh = ext.get("github_repo")
    for cand in (rep, gh):
        s = slug_from_url(cand)
        if s:
            return s, rep, gh
        if isinstance(cand, str) and re.match(r"^[\w.\-]+/[\w.\-]+$", cand.strip()):
            return cand.strip(), rep, gh
    return None, rep, gh


def atomic_write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.replace(tmp, path)


def fetch_latest(slug):
    """Return (payload_or_None, error_str_or_None, http_status_or_None)."""
    url = f"https://api.github.com/repos/{urllib.parse.quote(slug, safe='/')}/releases/latest"
    headers = {
        "User-Agent": "ToolChain-wave-latest-github/2026-12-14",
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    tok = os.environ.get("GITHUB_TOKEN")
    if tok:
        headers["Authorization"] = f"Bearer {tok}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
            if resp.headers.get("Content-Encoding") == "gzip":
                data = gzip.decompress(data)
            return json.loads(data.decode("utf-8")), None, resp.status
    except urllib.error.HTTPError as e:
        body = ""
        try:
            raw = e.read()
            if raw[:2] == b"\x1f\x8b":
                raw = gzip.decompress(raw)
            body = raw.decode("utf-8", "replace")
        except Exception:
            pass
        msg = body.strip().replace("\n", " ")[:400]
        return None, f"HTTPError {e.code} {e.reason}: {msg}", e.code
    except Exception as e:
        return None, f"{type(e).__name__}: {e}"[:400], None


def main():
    catalog = json.load(open(CATALOG, encoding="utf-8"))
    excluded = set()
    for p in PRIOR:
        excluded.update(d["record_id"] for d in json.load(open(p, encoding="utf-8"))["drafts"])

    pool = []  # (rec, max_int, max_idx) catalog order
    for rec in catalog:
        if rec["id"] in excluded:
            continue
        tm = (rec.get("versions") or {}).get("tracked_majors") or []
        if not tm:
            continue
        mj, idx = max_tracked(tm)
        if mj is not None and tm[idx].get("status") == "unknown":
            pool.append((rec, mj, idx))
    print(f"pool_max_major_unknown_excl_prior_drafted={len(pool)} excluded_prior={len(excluded)}", flush=True)

    drafts, residual = [], []
    fetches = 0
    processed = 0
    cache = {}  # slug_lower -> (payload, error, status)
    stop_reason = "population-exhausted"
    last_fetch_ckpt = 0
    decisive_errors = []

    def write_progress(final=False, stop=None):
        tgt = {
            "observed_at": OBS_STR,
            "pool_records": len(pool),
            "pool_definition": "max tracked major unknown, excluding wave-latest-current{,2} drafted ids, catalog order",
            "processed_records": processed,
            "drafted_records": len(drafts),
            "residual_records": len(residual),
            "residual_by_reason": dict(sorted(Counter(r["reason"] for r in residual).items())),
            "fetches_used": fetches,
            "fetches_cap": CAP,
            "next_unprocessed_record_id": pool[processed][0]["id"] if processed < len(pool) else None,
            "stop_reason": stop,
        }
        if not final:
            tgt["checkpoint"] = {"processed": processed, "fetches": fetches, "drafts": drafts, "residual": residual}
        atomic_write_json(OUT_PROGRESS, tgt)

    for rec, max_int, max_idx in pool:
        if processed >= len(pool):
            break
        # Stop before issuing a fetch beyond cap (cached slugs do not consume).
        slug, raw_rep, raw_gh = github_slug(rec)
        tm = rec["versions"]["tracked_majors"]
        max_entry = tm[max_idx]
        rid = rec["id"]
        api_url = f"https://api.github.com/repos/{slug}/releases/latest" if slug else None

        if slug is None:
            residual.append({
                "record_id": rid,
                "reason": "identity-missing",
                "outcome": "not-drafted",
                "detail": (
                    f"no GitHub slug: links.repository={raw_rep!r} "
                    f"external_ids.github_repo={raw_gh!r}; max tracked major {max_int} not drafted"
                ),
                "github_slug": None,
                "repository_raw": raw_rep,
                "github_repo_raw": raw_gh,
                "max_tracked_major": str(max_entry.get("major")),
                "max_tracked_major_int": max_int,
            })
            processed += 1
            continue

        if slug.lower() not in cache and fetches >= CAP:
            stop_reason = "cap-reached"
            break

        if slug.lower() in cache:
            payload, err, status = cache[slug.lower()]
        else:
            fetches += 1
            payload, err, status = fetch_latest(slug)
            cache[slug.lower()] = (payload, err, status)
            if err:
                decisive_errors.append(f"{rid} {api_url}: {err}")
            if fetches % 50 == 0 and fetches != last_fetch_ckpt:
                last_fetch_ckpt = fetches
                write_progress()
                print(f"progress fetches={fetches} processed={processed} drafts={len(drafts)} residual={len(residual)}", flush=True)

        base = {
            "record_id": rid,
            "github_slug": slug,
            "api_url": api_url,
            "max_tracked_major": str(max_entry.get("major")),
            "max_tracked_major_int": max_int,
        }

        if err is not None:
            if status == 404:
                residual.append({**base,
                    "reason": "no-release", "outcome": "not-drafted",
                    "detail": f"GitHub GET /repos/{slug}/releases/latest returned no latest release: {err}; max tracked major {max_int} not drafted",
                    "source_url": api_url,
                    "http_status": status,
                    "error": err[:400],
                })
            else:
                residual.append({**base,
                    "reason": "fetch-failed", "outcome": "not-drafted",
                    "detail": f"GitHub GET /repos/{slug}/releases/latest failed: {err}; max tracked major {max_int} not drafted",
                    "source_url": api_url,
                    "http_status": status,
                    "error": err[:400],
                })
            processed += 1
            continue

        tag = payload.get("tag_name") if isinstance(payload, dict) else None
        html_url = payload.get("html_url") if isinstance(payload, dict) else None
        is_pre = bool(payload.get("prerelease")) if isinstance(payload, dict) else False
        is_draft = bool(payload.get("draft")) if isinstance(payload, dict) else False
        tag_str = "" if tag is None else str(tag)
        stripped = tag_str[1:] if re.match(r"^v\d", tag_str) else tag_str
        first = None
        mfirst = re.match(r"^(\d+)", stripped)
        if mfirst:
            first = int(mfirst.group(1))

        if is_pre or is_draft:
            residual.append({**base,
                "reason": "prerelease-latest", "outcome": "not-drafted",
                "detail": (
                    f"GitHub GET /repos/{slug}/releases/latest tag_name={tag_str!r} "
                    f"prerelease={is_pre} draft={is_draft}; strict rule requires non-prerelease; "
                    f"max tracked major {max_int} not drafted"
                ),
                "source_url": html_url, "api_url": api_url,
                "github_latest_tag": tag_str, "github_latest_tag_stripped": stripped,
                "github_latest_first_component": first,
            })
        elif not CLEAN.match(stripped):
            if ".post" in stripped.lower():
                suffix = ".post-suffixed"
            elif PRERELEASEISH.search(stripped) or re.match(r"^\d+(?:\.\d+)*[-+]", stripped):
                suffix = "prerelease/suffix-suffixed"
            else:
                suffix = "non-dotted-numeric"
            residual.append({**base,
                "reason": "tag-not-clean", "outcome": "not-drafted",
                "detail": (
                    f"GitHub GET /repos/{slug}/releases/latest tag_name={tag_str!r} stripped={stripped!r} "
                    f"is {suffix}, not dotted-numeric clean; strict wave-latest-github rule includes ONLY "
                    f"dotted-numeric clean tags; first numeric component {first} vs max tracked major {max_int}; not drafted"
                ),
                "source_url": html_url, "api_url": api_url,
                "github_latest_tag": tag_str, "github_latest_tag_stripped": stripped,
                "github_latest_first_component": first,
            })
        elif first != max_int:
            residual.append({**base,
                "reason": "mismatch", "outcome": "not-drafted",
                "detail": (
                    f"GitHub GET /repos/{slug}/releases/latest tag_name={tag_str!r} stripped={stripped!r} "
                    f"first component {first} != max tracked major {max_int}; not drafted"
                ),
                "source_url": html_url, "api_url": api_url,
                "github_latest_tag": tag_str, "github_latest_tag_stripped": stripped,
                "github_latest_major": first, "github_latest_first_component": first,
            })
        elif not html_url:
            residual.append({**base,
                "reason": "fetch-failed", "outcome": "not-drafted",
                "detail": f"GitHub latest tag_name={tag_str!r} clean first component {first} == max {max_int} but no html_url in response; not drafted",
                "source_url": api_url, "api_url": api_url,
                "github_latest_tag": tag_str, "github_latest_tag_stripped": stripped,
                "github_latest_first_component": first,
            })
        else:
            after = copy.deepcopy(tm)
            after[max_idx]["status"] = "current"
            drafts.append({
                "record_id": rid,
                "observed_at": OBS_STR,
                "source_url": html_url,
                "evidence_note": (
                    f"GitHub GET /repos/{slug}/releases/latest tag_name={tag_str} prerelease=false; "
                    f"tag stripped of leading v = {stripped} (dotted-numeric clean); first component {first} "
                    f"equals max tracked major {max_int}; RULE (wave-latest-github strict): non-prerelease latest "
                    f"with dotted-numeric clean tag whose first component equals max tracked major -> "
                    f"max unknown->current; .post/prerelease-suffixed tags excluded this pass"
                ),
                "after_tracked_majors": after,
            })
        processed += 1

    # --- Validation: deep-equal except that one status ---
    by_id = {r["id"]: r for r, _, _ in pool}
    for d in drafts:
        orig = by_id[d["record_id"]]["versions"]["tracked_majors"]
        after = d["after_tracked_majors"]
        assert len(orig) == len(after), d["record_id"]
        _, midx = max_tracked(orig)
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
        assert orig[midx].get("status") == "unknown" and after[midx].get("status") == "current", d["record_id"]
        assert d["record_id"] not in excluded
        assert d["source_url"].startswith("https://github.com/"), d["record_id"]
    assert len(drafts) + len(residual) == processed, (len(drafts), len(residual), processed)
    assert len(set(d["record_id"] for d in drafts)) == len(drafts)
    assert len(set(r["record_id"] for r in residual)) == len(residual)
    assert not (set(d["record_id"] for d in drafts) & set(r["record_id"] for r in residual))
    assert fetches <= CAP, fetches
    for r in residual:
        if r["reason"] == "mismatch":
            assert str(r["github_latest_major"]) in r["detail"] and str(r["max_tracked_major_int"]) in r["detail"], r["record_id"]

    atomic_write_json(OUT_DRAFTS, {"observed_at": OBS_STR, "drafts": drafts})
    atomic_write_json(OUT_RESIDUAL, residual)
    write_progress(final=True, stop=stop_reason)
    summary = {
        "pool": len(pool),
        "processed": processed,
        "fetches": fetches,
        "drafted": len(drafts),
        "drafted_ids": [d["record_id"] for d in drafts],
        "residual_by_reason": dict(sorted(Counter(r["reason"] for r in residual).items())),
        "stop_reason": stop_reason,
        "decisive_errors": decisive_errors[:20],
    }
    print(json.dumps(summary, indent=2), flush=True)


if __name__ == "__main__":
    main()
