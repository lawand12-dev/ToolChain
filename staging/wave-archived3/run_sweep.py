#!/usr/bin/env python3
"""Wave-archived3: GitHub archived-repo EOL sweep, pass 3 (completion).

Bodies fetched ONLY via: curl -s -H "Authorization: Bearer $GITHUB_TOKEN" https://api.github.com/repos/<slug>
No header parsing. Cap 350 repo GETs. Sequential, catalog order.
Outputs only in staging/wave-archived2/.
"""
import copy
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path("/home/lawand/ToolChain")
OUT = ROOT / "staging" / "wave-archived3"
OBSERVED_AT = "2026-12-14"
CAP = 620
PRIOR_GETS = 270  # wave-archived2: 258 this-run + 12 prior
SLUG_RE = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")

assert os.environ.get("GITHUB_TOKEN"), "GITHUB_TOKEN not set"


def load(p):
    return json.load(open(ROOT / p))


def population():
    cat = load("generated/catalog.json")
    exclude = set()
    for p in (
        "staging/wave-lifecycle/2026-12-14.json",
        "staging/wave-lifecycle2/2026-12-14.json",
        "staging/wave-archived/2026-12-14.json",
        "staging/wave-archived2/2026-12-14.json",
    ):
        exclude.update(d["record_id"] for d in load(p).get("drafts", []))
    exclude.update(
        x["record_id"]
        for x in load("staging/wave-archived/residual.json")
        + load("staging/wave-archived2/residual.json")
    )
    pop = []
    for r in cat:
        slug = (r.get("external_ids") or {}).get("github_repo")
        if not slug:
            continue
        majors = ((r.get("versions") or {}).get("tracked_majors") or [])
        if not any(v.get("status") == "unknown" and v.get("released_at") for v in majors):
            continue
        if r["id"] in exclude:
            continue
        pop.append(r)
    return pop


def tracked(r):
    return (r.get("versions") or {}).get("tracked_majors") or []


def fetch_url(url):
    cmd = f'curl -s -H "Authorization: Bearer $GITHUB_TOKEN" {url}'
    proc = subprocess.run(cmd, shell=True, capture_output=True, text=True, timeout=60)
    body = proc.stdout or ""
    if proc.returncode != 0 or not body.strip():
        return None, f"curl failed rc={proc.returncode} empty body url={url} stderr={proc.stderr.strip()[:200]}", False
    try:
        data = json.loads(body)
    except json.JSONDecodeError as e:
        return None, f"non-JSON body url={url}: {body[:200]!r} ({e})", False
    if not isinstance(data, dict):
        return None, f"unexpected body url={url}: {body[:200]!r}", False
    msg = str(data.get("message", ""))
    if "archived" in data and isinstance(data.get("archived"), bool):
        date_field = None
        for k in ("archived_at", "archived_on", "eol_at"):
            if data.get(k):
                date_field = str(data[k])[:10]
                break
        return {
            "verdict": "archived" if data["archived"] else "active",
            "archived": data["archived"],
            "archived_at": date_field,
        }, None, False
    low = msg.lower()
    if "rate limit" in low:
        return None, msg, True
    if msg == "Not Found":
        return {"verdict": "gone", "archived": None, "archived_at": None}, None, False
    if msg == "Moved Permanently":
        return {"verdict": "moved", "url": data.get("url")}, None, False
    return None, f"unexpected message url={url}: {msg!r} body={body[:300]!r}", False


def fetch(slug):
    assert SLUG_RE.match(slug), f"bad slug {slug!r}"
    return fetch_url(f"https://api.github.com/repos/{slug}")


def flush(cache, drafts, residual, progress):
    OUT.mkdir(parents=True, exist_ok=True)
    json.dump(cache, open(OUT / "cache.json", "w"), indent=2, sort_keys=True)
    json.dump({"observed_at": OBSERVED_AT, "drafts": drafts}, open(OUT / "2026-12-14.json", "w"), indent=2)
    json.dump(residual, open(OUT / "residual.json", "w"), indent=2)
    json.dump(progress, open(OUT / "progress.json", "w"), indent=2)


def main():
    pop = population()
    print(f"population={len(pop)} unique_slugs={len({r['external_ids']['github_repo'] for r in pop})}", flush=True)
    cache_path = OUT / "cache.json"
    cache = json.load(open(cache_path)) if cache_path.exists() else {}
    gets = 0  # GETs this run; cache may hold prior-run entries (none expected on fresh run)
    drafts, residual = [], []
    processed_ids = []
    rate_limited = False
    stop_reason = None
    progress = {}

    def make_progress():
        return {
            "population": len(pop),
            "processed": len(processed_ids),
            "drafted": len(drafts),
            "residual": len(residual),
            "gets_this_run": gets,
            "prior_gets": PRIOR_GETS,
            "total_gets": PRIOR_GETS + gets,
            "cache_size": len(cache),
            "rate_limited": rate_limited,
            "stop_reason": stop_reason,
            "next_unprocessed": next(
                (r["id"] for r in pop if r["id"] not in set(processed_ids)), None
            ),
        }

    for r in pop:
        slug = r["external_ids"]["github_repo"]
        if slug not in cache:
            if PRIOR_GETS + gets >= CAP:
                stop_reason = f"cap {CAP} total GETs reached (prior={PRIOR_GETS} this_run={gets})"
                break
            verdict, err, rl = fetch(slug)
            gets += 1
            tries = 1
            while err is not None and not rl and tries < 3:
                verdict, err, rl = fetch(slug)
                gets += 1
                tries += 1
            hops = 0
            while err is None and verdict and verdict.get("verdict") == "moved" and hops < 3:
                target = verdict.get("url") or ""
                if not re.fullmatch(r"https://api\.github\.com/repositories/\d+", target):
                    err = f"bad moved target slug={slug}: {target!r}"
                    break
                if PRIOR_GETS + gets >= CAP:
                    err = f"cap {CAP} total GETs reached during moved follow slug={slug}"
                    break
                verdict, err, rl = fetch_url(target)
                gets += 1
                hops += 1
            if err is None and verdict and verdict.get("verdict") == "moved":
                err = f"moved loop slug={slug}"
            if err is not None:
                rate_limited = rl
                stop_reason = f"STOP slug={slug} gets_this_run={gets} total={PRIOR_GETS + gets}: {err}"
                print(stop_reason, flush=True)
                break
            cache[slug] = verdict
        v = cache[slug]
        processed_ids.append(r["id"])
        if v["verdict"] == "archived":
            after = copy.deepcopy(tracked(r))
            for e in after:
                if e.get("status") == "unknown":
                    e["status"] = "eol"
                    if v.get("archived_at"):
                        e["eol_at"] = v["archived_at"]
            note = (
                f"GitHub repo archived (archived_at={v['archived_at']})"
                if v.get("archived_at")
                else "GitHub repo archived (archived_at absent)"
            )
            drafts.append({
                "record_id": r["id"],
                "observed_at": OBSERVED_AT,
                "source_url": f"https://github.com/{slug}",
                "evidence_note": note,
                "after_tracked_majors": after,
            })
        elif v["verdict"] == "gone":
            residual.append({"record_id": r["id"], "reason": "repo gone"})
        else:
            residual.append({"record_id": r["id"], "reason": "repo active"})
        if len(processed_ids) % 100 == 0:
            progress = make_progress()
            flush(cache, drafts, residual, progress)
            print(f"progress processed={len(processed_ids)} drafted={len(drafts)} gets={gets} cache={len(cache)}", flush=True)
    else:
        stop_reason = stop_reason or "population exhausted"

    progress = make_progress()
    flush(cache, drafts, residual, progress)
    print(json.dumps(progress, indent=2), flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
