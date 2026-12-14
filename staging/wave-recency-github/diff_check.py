#!/usr/bin/env python3
import json
from collections import Counter

cat = {r["id"]: r for r in json.load(open("generated/catalog.json", encoding="utf-8"))}
drafts = json.load(open("staging/wave-recency-github/2026-12-14.json", encoding="utf-8"))["drafts"]
residual = json.load(open("staging/wave-recency-github/residual.json", encoding="utf-8"))

cats = Counter()
per_record = {}
for d in drafts:
    rid = d["record_id"]
    orig = cat[rid]["versions"]["tracked_majors"]
    after = d["after_tracked_majors"]
    for i, (o, a) in enumerate(zip(orig, after)):
        if o == a:
            cats["identical"] += 1
            continue
        diffs = []
        if set(o) != set(a):
            diffs.append(f"keys_only_in_catalog={sorted(set(o) - set(a))} keys_only_in_draft={sorted(set(a) - set(o))}")
        for k in set(o) & set(a):
            if o[k] != a[k]:
                diffs.append(f"{k}: catalog={o[k]!r} draft={a[k]!r}")
        cats["diff"] += 1
        per_record.setdefault(rid, []).append((i, o.get("major"), o.get("status"), a.get("status"), "; ".join(diffs)))

print("entry comparison vs CURRENT catalog:", dict(cats))
for rid, items in per_record.items():
    print(f"\n{rid}: {len(items)} differing entries")
    for it in items[:6]:
        print("  idx", it[0], "major", it[1], "cat_status", it[2], "draft_status", it[3], "=>", it[4][:220])
    if len(items) > 6:
        print(f"  ... +{len(items)-6} more")

# For residual records, did candidate statuses change in current catalog?
print("\nresidual records whose current tracked statuses differ from sweep-time unknowns:")
n = 0
for r in residual:
    rid = r["record_id"]
    cur = cat[rid]["versions"]["tracked_majors"]
    # residual majors list has candidate majors evaluated; check current status of those
    for mj in r.get("majors", []):
        cur_e = next((e for e in cur if str(e.get("major")) == mj["major"]), None)
        if cur_e is not None and cur_e.get("status") != "unknown":
            n += 1
            if n <= 10:
                print(" ", rid, "major", mj["major"], "now", cur_e.get("status"))
print("residual candidate entries no longer unknown:", n)
