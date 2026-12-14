#!/usr/bin/env python3
"""Validate wave-snapshots12 drafts (same checks as waves 3-8, overlap waves 1-11).

Waves 9-11 overlap, sequential per wave: actual pairs if that wave's
patches.json exists at validate time, otherwise the simulated segment
(first 250 picks computed exactly as that wave selects, excluding waves
1-8 plus earlier 9-11 segments). Methods printed.
"""
import json, pathlib, sys, collections, re
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "staging" / "wave-snapshots12"
cat = json.load(open(ROOT / "generated" / "catalog.json"))
by_id = {r["id"]: r for r in cat}
cat_idx = {r["id"]: i for i, r in enumerate(cat)}
patches = json.load(open(OUT / "patches.json"))
residual = json.load(open(OUT / "residual.json"))
errs = []
def err(m): errs.append(m)

keys = ["resource_id","applies_to_major","status","migration_url","last_verified_at"]
disk = sorted(p.relative_to(OUT/"drafts").as_posix() for p in (OUT/"drafts").rglob("*.md"))
patch_paths = [p["snapshot_path"] for p in patches]
if sorted(patch_paths) != disk: err(f"disk!=patches disk={len(disk)} patches={len(patch_paths)} symdiff={set(disk)^set(patch_paths)}")
if len(set((p["record_id"],p["major"]) for p in patches)) != len(patches): err("duplicate patch")

orders = []
for p in patches:
    rid, major, sp = p["record_id"], p["major"], p["snapshot_path"]
    if sp != f"knowledge/versions/{rid.replace(':','-')}/{major}.md": err(f"bad path {sp}"); continue
    rec = by_id.get(rid)
    if not rec: err(f"not in catalog {rid}"); continue
    tracked = rec.get("versions",{}).get("tracked_majors",[])
    majors = [str(m["major"]) for m in tracked]
    if major not in majors: err(f"major missing {rid} {major}"); continue
    idx = majors.index(major); entry = tracked[idx]
    orders.append((cat_idx[rid], idx, rid, major))
    if entry.get("status") != "eol": err(f"not eol {rid} {major} status={entry.get('status')}")
    if entry.get("snapshot_path"): err(f"has snapshot_path {rid} {major} {entry['snapshot_path']}")
    if idx == 0: err(f"no prev {rid} {major}"); continue
    prev = majors[idx-1]
    text = (OUT/"drafts"/sp).read_text(encoding="utf-8")
    lines = text.splitlines()
    if not lines or lines[0] != "---": err(f"no fm start {sp}"); continue
    try: end = lines.index("---",1)
    except ValueError: err(f"no fm end {sp}"); continue
    fm = {}
    fm_keys = []
    for ln in lines[1:end]:
        k, v = ln.split(": ",1); fm_keys.append(k)
        try: fm[k] = json.loads(v)
        except Exception as e: err(f"fm not json {sp} {k} {e}")
    if fm_keys != keys: err(f"fm keys {sp} {fm_keys}")
    if fm.get("resource_id") != rid: err(f"fm rid {sp}")
    if fm.get("applies_to_major") != major: err(f"fm major {sp}")
    if fm.get("status") != "eol": err(f"fm status {sp}")
    if fm.get("last_verified_at") != "2026-12-14": err(f"fm date {sp}")
    if not fm.get("migration_url"): err(f"fm url empty {sp}")
    name = str(rec.get("name",""))
    for need in [f"# {name} {major} version delta","## Support status",f"## Breaking differences vs {name} {prev}","## Upgrade reference",f"Observed release: `{fm.get('migration_url')}`."]:
        if need not in text: err(f"missing {need!r} in {sp}")

if orders != sorted(orders): err("catalog order not monotonic")
if len(set(orders)) != len(orders): err("order dup")

# overlap with waves 1-8 (patches.json where present, plus draft frontmatter)
prior=set()
prior_waves_checked=[]
for w in ["wave-snapshots","wave-snapshots2","wave-snapshots3","wave-snapshots4","wave-snapshots5","wave-snapshots6","wave-snapshots7","wave-snapshots8"]:
    pf = ROOT/f"staging/{w}/patches.json"
    if pf.exists():
        prior_waves_checked.append(w)
        for p in json.load(open(pf)): prior.add((p["record_id"],p["major"]))
    ddir = ROOT/f"staging/{w}/drafts"
    if ddir.exists():
        if w not in prior_waves_checked: prior_waves_checked.append(w+"(drafts)")
        for path in ddir.rglob("*.md"):
            try:
                ls = path.read_text(encoding="utf-8").splitlines()
                if not ls or ls[0] != "---": continue
                en = ls.index("---",1); fm2={}
                for ln in ls[1:en]:
                    kk,vv = ln.split(": ",1); fm2[kk]=json.loads(vv)
                prior.add((str(fm2["resource_id"]), str(fm2["applies_to_major"])))
            except Exception:
                continue
# waves 9-11 segments: actual pairs if patches.json present, else simulated first 250 (sequential)
SCOPE_ALL = [
    "staging/wave-recency/2026-12-14.json",
    "staging/wave-recency2/2026-12-14.json",
    "staging/wave-recency3/2026-12-14.json",
    "staging/wave-recency-other/2026-12-14.json",
    "staging/wave-lifecycle/2026-12-14.json",
    "staging/wave-lifecycle2/2026-12-14.json",
    "staging/wave-recency-github/2026-12-14.json",
    "staging/wave-recency-github2/2026-12-14.json",
    "staging/wave-recency-github3/2026-12-14.json",
]
SAFE_TOKEN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*$")
def _clause(note, major):
    for part in note.split(" || "):
        if f"major {major} last published" in part or f"major {major} last tag" in part:
            return part.strip()
    needle = f"major '{major}' ->"
    i = note.find(needle)
    if i >= 0:
        nxt = note.find(" major '", i + len(needle))
        seg = note[i : nxt if nxt >= 0 else len(note)].strip()
        return seg[:-1].rstrip() if seg.endswith(".") else seg
    return None
def _simulated_segment(exclude):
    occ = collections.defaultdict(list)
    for order, rel in enumerate([r for r in SCOPE_ALL if (ROOT / r).exists()]):
        for draft in json.load(open(ROOT / rel))["drafts"]:
            for e in draft.get("after_tracked_majors", []):
                if e.get("status") == "eol":
                    occ[(draft["record_id"], str(e["major"]))].append((order, draft.get("source_url", ""), draft.get("evidence_note", "")))
    def skey(key):
        rid, major = key
        rec = by_id.get(rid)
        ti = 10**6
        if rec:
            ms = [str(m["major"]) for m in rec.get("versions", {}).get("tracked_majors", [])]
            if major in ms: ti = ms.index(major)
        return (cat_idx.get(rid, 10**9), ti, rid, major)
    picks = []
    for rid, major in sorted(occ.keys(), key=skey):
        if len(picks) >= 250: break
        rec = by_id.get(rid)
        if rec is None: continue
        tracked = rec.get("versions", {}).get("tracked_majors", [])
        majors = [str(m["major"]) for m in tracked]
        if major not in majors: continue
        idx = majors.index(major); entry = tracked[idx]
        if entry.get("status") != "eol" or entry.get("snapshot_path"): continue
        if (rid, major) in exclude or idx == 0: continue
        got_url = ""
        for _o, url, note in occ[(rid, major)]:
            if _clause(note, major): got_url = url; break
        name = str(rec.get("name", ""))
        if not got_url: continue
        if not SAFE_TOKEN.match(major) or "`" in name or "`" in got_url or "\n" in name: continue
        picks.append((rid, major))
    return picks
wave_methods = {}
for _w in ["wave-snapshots9", "wave-snapshots10", "wave-snapshots11"]:
    _short = "wave" + _w.replace("wave-snapshots", "")
    _wp = ROOT / "staging" / _w / "patches.json"
    if _wp.exists():
        wave_methods[_short] = "actual_patches"
        prior_waves_checked.append(_w)
        for p in json.load(open(_wp)): prior.add((p["record_id"], p["major"]))
    else:
        wave_methods[_short] = "simulated_first_250_after_prior_sequential"
        prior_waves_checked.append(_w + "(simulated)")
        sim = _simulated_segment(set(prior))
        prior |= set(sim)
        print(f"simulated_{_short}={len(sim)} first={sim[0] if sim else None} last={sim[-1] if sim else None}")
    _wd = ROOT / "staging" / _w / "drafts"
    if _wd.exists():
        for path in _wd.rglob("*.md"):
            try:
                ls = path.read_text(encoding="utf-8").splitlines()
                if not ls or ls[0] != "---": continue
                en = ls.index("---", 1); fm2 = {}
                for ln in ls[1:en]:
                    kk, vv = ln.split(": ", 1); fm2[kk] = json.loads(vv)
                prior.add((str(fm2["resource_id"]), str(fm2["applies_to_major"])))
            except Exception:
                continue
overlap = [(p["record_id"],p["major"]) for p in patches if (p["record_id"],p["major"]) in prior]
if overlap: err(f"overlap prior {overlap[:5]}")

reasons = collections.Counter(r["reason"] for r in residual)
print(f"patches={len(patches)} records={len({p['record_id'] for p in patches})} disk={len(disk)}")
print(f"first={patches[0] if patches else None}")
print(f"last={patches[-1] if patches else None}")
print(f"residual={len(residual)} reasons={dict(reasons)}")
print(f"prior_waves_checked={prior_waves_checked}")
print(f"wave9_11_methods={wave_methods}")
print(f"overlap_prior={len(overlap)}")
if errs:
    print("FAIL"); [print(" -",e) for e in errs[:50]]; sys.exit(1)
print("PASS")
