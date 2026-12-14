#!/usr/bin/env python3
"""Relationships pass 3 (local): README integration evidence for the
21 non-library residuals. Regex over fetched README text only."""
import json, os, re, subprocess
from pathlib import Path
ROOT=Path("/home/lawand/ToolChain"); OUT=ROOT/"staging/wave-relationships3"; OBS="2026-12-14"
cat=json.load(open(ROOT/"generated/catalog.json"))
by_id={r["id"]:r for r in cat}
res=json.load(open(ROOT/"staging/wave-relationships2/residual.json"))
arr=res if isinstance(res,list) else res.get("residuals",[])
scoped=[]
for x in arr:
    rid=x if isinstance(x,str) else x.get("record_id")
    r=by_id.get(rid)
    if r and r.get("kind")!="library": scoped.append(r)
# name index: lowercased name + id tail -> id, keep longest names for match priority
names={}
for r in cat:
    for cand in [r.get("name",""), r["id"].split(":")[-1]]:
        c=cand.lower().strip()
        if len(c)>=4: names.setdefault(c,r["id"])
sorted_names=sorted(names.items(), key=lambda kv:-len(kv[0]))
def curl(url):
    p=subprocess.run(['curl','-sL','--max-time','45','-H',f'Authorization: Bearer {os.environ["GITHUB_TOKEN"]}',url],capture_output=True,text=True,timeout=90)
    return p.stdout or ""
KEYS=[("alternative_to",r"\breplacement for\b|\balternative to\b|\bsuccessor to\b"),
      ("works_with",r"\bworks with\b|\bcompatible with\b|\bintegrates? with\b"),
      ("requires",r"\brequires?\b")]
def classify(seg):
    low=seg.lower()
    for rel,pat in KEYS:
        if re.search(pat,low): return rel
    return None
edges=[]; residual=[]
for r in scoped:
    rid=r["id"]
    repo=((r.get("links") or {}).get("repository") or (r.get("external_ids") or {}).get("github_repo") or "")
    m=re.search(r"github\.com/([^/\s]+)/([^/\s]+?)(?:\.git)?(?:/|$)",repo)
    if not m:
        residual.append({"record_id":rid,"reason":"no github repo to fetch README"}); continue
    slug=f"{m.group(1)}/{m.group(2)}"
    text=""
    for branch in ("HEAD",):
        text=curl(f"https://raw.githubusercontent.com/{slug}/{branch}/README.md")
        if len(text)>200: break
    if len(text)<=200:
        residual.append({"record_id":rid,"reason":f"README fetch empty/short for {slug}"}); continue
    found={}
    for name,tid in sorted_names:
        if tid==rid: continue
        idx=text.lower().find(name)
        trials=0
        while idx>=0 and trials<3:
            seg=text[max(0,idx-160):idx+len(name)+160]
            rel=classify(seg)
            if rel:
                found.setdefault(tid,{"relation":rel,"snippet":re.sub(r"\s+"," ",seg)[:280]})
                break
            idx=text.lower().find(name,idx+1); trials+=1
    if found:
        for tid,info in found.items():
            edges.append({"source_id":rid,"target_id":tid,"relation":info["relation"],
                "status":"verified","evidence_url":f"https://github.com/{slug}",
                "evidence_note":f"README of {slug} fetched {OBS}: \"{info['snippet']}\""})
        print("EDGES",rid,list(found.keys()),flush=True)
    else:
        residual.append({"record_id":rid,"reason":"no integration phrase naming a catalog record in README"})
json.dump({"observed_at":OBS,"edges":edges},open(OUT/"2026-12-14.json","w"),indent=2)
json.dump(residual,open(OUT/"residual.json","w"),indent=2)
print(f"scoped={len(scoped)} edges={len(edges)} residual={len(residual)}")
