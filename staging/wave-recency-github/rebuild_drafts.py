#!/usr/bin/env python3
"""Rebase sweep drafts onto the current generated/catalog.json (offline).

Why: generated/catalog.json was regenerated at 2026-12-14 20:57:08 +03:00
while run_sweep.py was mid-run (it loads the catalog once at start). The
regeneration added snapshot_path/migration_url keys to 23 already-eol
tracked_major entries across 6 drafted records (tech:airflow,
tech:apache-pulsar, tech:apisix, tech:argo-workflows, tech:commitlint-cli,
tech:dropwizard). Diff-check vs the current catalog showed the ONLY
discrepancies were those missing keys: all 186 intended unknown->eol status
transitions remain valid (catalog status still unknown for every changed
entry) and no residual candidate entry changed status.

Fix (no new fetches): rebuild each draft's after_tracked_majors from the
current catalog entry verbatim, overriding only `status` with the sweep
draft's per-index status. Evidence notes, source urls and counts unchanged.
"""
import copy
import json

cat = {r["id"]: r for r in json.load(open("generated/catalog.json", encoding="utf-8"))}
path = "staging/wave-recency-github/2026-12-14.json"
doc = json.load(open(path, encoding="utf-8"))

changed_records = 0
for d in doc["drafts"]:
    cur = cat[d["record_id"]]["versions"]["tracked_majors"]
    assert len(cur) == len(d["after_tracked_majors"]), d["record_id"]
    rebased = []
    for c, a in zip(cur, d["after_tracked_majors"]):
        e = copy.deepcopy(c)
        e["status"] = a["status"]
        rebased.append(e)
    if rebased != d["after_tracked_majors"]:
        changed_records += 1
    d["after_tracked_majors"] = rebased

with open(path + ".tmp", "w", encoding="utf-8") as fh:
    json.dump(doc, fh, indent=2, ensure_ascii=False)
    fh.write("\n")
import os

os.replace(path + ".tmp", path)
print(f"rebased drafts: {len(doc['drafts'])} records, {changed_records} records had key fixes")
