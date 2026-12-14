#!/usr/bin/env python3
"""Independent offline validation of wave-recency-github3 drafts (draft-only).
Pool recomputed from current generated/catalog.json EXCLUDING pass1+pass2 ids.

Re-checks, from generated/catalog.json + the draft/residual files only:
- draft shape {record_id, observed_at, source_url, evidence_note, after_tracked_majors}
- deep-equal to catalog tracked_majors except status unknown->eol, no new
  keys, no eol_at added, changed entries were unknown+released_at and not max
- evidence_note arithmetic: last <= 2023-12-14, higher_first >= last+1y,
  higher major > major, tag majors match under the strict dotted-numeric rule
- drafts/residual disjoint, unique, drafts+residual == processed (progress)
- processed records are a catalog-order prefix of the recomputed pool
"""
import json
import os
import re
import sys
from collections import Counter
from datetime import date, datetime, timezone

ROOT = "staging/wave-recency-github3"
_st = os.stat("generated/catalog.json")
print("catalog_mtime_utc_at_validation:", datetime.fromtimestamp(_st.st_mtime, timezone.utc).isoformat(), "size:", _st.st_size)
print("catalog_mtime_utc_at_sweep_start (progress):", json.load(open(f"{ROOT}/progress.json", encoding="utf-8")).get("catalog_mtime_utc_at_sweep_start"))
cat_list = json.load(open("generated/catalog.json", encoding="utf-8"))
cat = {r["id"]: r for r in cat_list}
draft_doc = json.load(open(f"{ROOT}/2026-12-14.json", encoding="utf-8"))
residual = json.load(open(f"{ROOT}/residual.json", encoding="utf-8"))
progress = json.load(open(f"{ROOT}/progress.json", encoding="utf-8"))

print("draft observed_at:", draft_doc.get("observed_at"), "drafts:", len(draft_doc["drafts"]))
print("residual:", len(residual), "progress processed:", progress["processed_records"])


def pm(s):
    s = str(s).strip()
    if len(s) > 1 and s[0] == "v" and s[1].isdigit():
        s = s[1:]
    core = re.split(r"[-+]", s)[0]
    parts = core.split(".")
    return int(parts[0]) if parts and parts[0].isdigit() else None


def addy(d, n):
    try:
        return d.replace(year=d.year + n)
    except ValueError:
        return d.replace(year=d.year + n, day=28)


def tag_major(t):
    s = t[1:] if t.startswith("v") else t
    return int(s.split(".")[0]) if re.fullmatch(r"\d+(\.\d+)*", s) else None


CUT = date(2023, 12, 14)
errors = []
entries = 0
slug_count = Counter()

for d in draft_doc["drafts"]:
    rid = d["record_id"]
    try:
        if set(d.keys()) != {"record_id", "observed_at", "source_url", "evidence_note", "after_tracked_majors"}:
            errors.append((rid, f"draft keys {sorted(d.keys())}"))
        if d["observed_at"] != "2026-12-14":
            errors.append((rid, "observed_at"))
        orig = cat[rid]["versions"]["tracked_majors"]
        after = d["after_tracked_majors"]
        if len(orig) != len(after):
            errors.append((rid, "after length mismatch"))
            continue
        maxmaj = max(pm(e["major"]) for e in orig)
        changed = []
        for i, (o, a) in enumerate(zip(orig, after)):
            if set(o.keys()) != set(a.keys()):
                errors.append((rid, f"entry {i} keys {o} vs {a}"))
                continue
            for k in o:
                if k != "status" and o[k] != a[k]:
                    errors.append((rid, f"entry {i} field {k}: {o[k]!r} vs {a[k]!r}"))
            if "eol_at" in a and "eol_at" not in o:
                errors.append((rid, f"entry {i} eol_at added"))
            if o.get("status") != a.get("status"):
                entries += 1
                changed.append(i)
                if not (o.get("status") == "unknown" and a.get("status") == "eol"):
                    errors.append((rid, f"entry {i} bad transition {o} -> {a}"))
                if pm(o["major"]) == maxmaj:
                    errors.append((rid, f"entry {i} is max tracked major"))
                if not o.get("released_at"):
                    errors.append((rid, f"entry {i} changed without released_at"))
        if not changed:
            errors.append((rid, "no changed entries"))
        segs = d["evidence_note"].split(" || ")
        if len(segs) != len(changed):
            errors.append((rid, f"segments {len(segs)} != changed {len(changed)}"))
        for seg in segs:
            m = re.match(
                r"github releases (\S+): major (\d+) last tag (\S+) published (\d{4}-\d{2}-\d{2}); "
                r"major (\d+) first tag (\S+) published (\d{4}-\d{2}-\d{2}); zero publishes since",
                seg,
            )
            if not m:
                errors.append((rid, f"note parse fail: {seg[:140]}"))
                continue
            slug, mj, ltag, ldate, hmj, htag, hdate = m.groups()
            slug_count[slug.lower()] += 1
            mj, hmj = int(mj), int(hmj)
            ld, hd = date.fromisoformat(ldate), date.fromisoformat(hdate)
            if ld > CUT:
                errors.append((rid, f"(a/c) last {ld} after {CUT}"))
            if hd < addy(ld, 1):
                errors.append((rid, f"(b) higher_first {hd} < last+1y {addy(ld, 1)}"))
            if not hmj > mj:
                errors.append((rid, f"higher_major {hmj} <= major {mj}"))
            if tag_major(ltag) != mj:
                errors.append((rid, f"last tag {ltag} major != {mj}"))
            if tag_major(htag) != hmj:
                errors.append((rid, f"higher tag {htag} major != {hmj}"))
    except Exception as e:
        errors.append((rid, f"EXC {type(e).__name__}: {e}"))

print("drafted_entries recomputed:", entries)
print("validation errors:", len(errors))
for e in errors[:30]:
    print(" ERR", e)

dids = [d["record_id"] for d in draft_doc["drafts"]]
rids = [r["record_id"] for r in residual]
print("unique drafts:", len(set(dids)), "unique residual:", len(set(rids)),
      "overlap:", len(set(dids) & set(rids)))
print("drafts+residual == processed:", len(dids) + len(rids) == progress["processed_records"])
print("residual reasons:", dict(Counter(r["reason"] for r in residual)))
print("duplicate drafted slugs:", {k: v for k, v in slug_count.items() if v > 1})

# Recompute pool independently and check processed is a catalog-order prefix.
EXHAUSTED = {"npm", "pypi", "crates.io", "cargo", "crates", "rubygems", "hex",
             "packagist", "composer", "maven", "maven central"}
GH_URL_RE = re.compile(r"^https?://github\.com/([^/]+)/([^/#?]+?)(?:\.git)?/?(?:[#?].*)?$")


def slug_of(rec):
    ext = rec.get("external_ids") or {}
    eid = ext.get("github_repo") if isinstance(ext, dict) else None
    if isinstance(eid, str) and re.fullmatch(r"[^/\s]+/[^/\s]+", eid.strip()):
        return eid.strip()
    link = (rec.get("links") or {}).get("repository")
    if isinstance(link, str):
        m = GH_URL_RE.match(link.strip())
        if m:
            return f"{m.group(1)}/{m.group(2)}"
    return None


pass1_ids = set()
for _w in ("staging/wave-recency-github", "staging/wave-recency-github2"):
    _p1d = json.load(open(f"{_w}/2026-12-14.json", encoding="utf-8"))
    for _it in _p1d.get("drafts", []):
        pass1_ids.add(_it["record_id"])
    for _it in json.load(open(f"{_w}/residual.json", encoding="utf-8")):
        pass1_ids.add(_it["record_id"])
print("prior_passes_excluded_ids:", len(pass1_ids), "overlap_with_processed:", len((set(dids) | set(rids)) & pass1_ids))

pool_ids = []
pool_before_exclusion = 0
excluded_in_pool = 0
for rec in cat_list:
    tm = (rec.get("versions") or {}).get("tracked_majors") or []
    if not any(e.get("status") == "unknown" and e.get("released_at") for e in tm):
        continue
    spec = rec.get("spec") or {}
    eco = str(spec.get("package_ecosystem") or "").strip().lower()
    if spec.get("package_name") and eco in EXHAUSTED:
        continue
    if not slug_of(rec):
        continue
    pool_before_exclusion += 1
    if rec["id"] in pass1_ids:
        excluded_in_pool += 1
        continue
    pool_ids.append(rec["id"])
print("pool_before_prior_exclusion recomputed:", pool_before_exclusion, "excluded_in_pool recomputed:", excluded_in_pool)

processed_ids = set(dids) | set(rids)
prefix = pool_ids[: progress["processed_records"]]
print("pool recomputed:", len(pool_ids), "progress pool:", progress["pool_records"])
print("processed == pool prefix (set):", processed_ids == set(prefix))
print("processed == pool prefix (order via residual/draft interleave not stored; next id check):",
      progress["next_unprocessed_record_id"],
      "expected:", pool_ids[progress["processed_records"]] if len(pool_ids) > progress["processed_records"] else None)
print("fetches:", progress["fetches_used"], "/", progress["fetches_cap"], "stop:", progress["stop_reason"])

ok = (
    not errors
    and len(dids) + len(rids) == progress["processed_records"]
    and not (set(dids) & set(rids))
    and processed_ids == set(prefix)
    and entries == progress["drafted_entries"]
    and not (processed_ids & pass1_ids)
)
print("VALIDATION", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
