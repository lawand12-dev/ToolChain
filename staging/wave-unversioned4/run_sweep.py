#!/usr/bin/env python3
"""Version pass 4 (local): registry evidence for the 43 residuals."""
import json, os, re, subprocess
from pathlib import Path
ROOT=Path("/home/lawand/ToolChain"); OUT=ROOT/"staging/wave-unversioned4"; OBS="2026-12-14"
cat=json.load(open(ROOT/"generated/catalog.json"))
pool=[r for r in cat if (r.get("versions") or {}).get("scheme")!="unversioned" and not (r.get("versions") or {}).get("latest_stable")]
print("pool",len(pool),flush=True)
NUM=re.compile(r"^\d+(\.\d+)*$")
def get(url):
    cmd=['curl','-s','-H',f'Authorization: Bearer {os.environ["GITHUB_TOKEN"]}',url]
    p=subprocess.run(cmd,capture_output=True,text=True,timeout=60)
    try: return json.loads(p.stdout or "")
    except Exception: return {}
def pkg_candidates(r):
    out=[]
    spec=r.get("spec") or {}
    if spec.get("package_name"): out.append((spec.get("package_ecosystem"),spec["package_name"]))
    ext=r.get("external_ids") or {}
    for k,v in ext.items():
        if isinstance(v,str) and v:
            kl=k.lower()
            if "npm" in kl: out.append(("npm",v))
            elif "pypi" in kl: out.append(("pypi",v))
            elif "crate" in kl: out.append(("crates",v))
            elif kl.endswith("purl"):
                m=re.match(r"pkg:(npm|pypi|cargo)/(.+?)(@|$)",v)
                if m: out.append((m.group(1).replace("cargo","crates"),m.group(2)))
    # dedupe preserve order
    seen=set(); res=[]
    for e,n in out:
        if (e,n) not in seen: seen.add((e,n)); res.append((e,n))
    return res
drafts=[]; residual=[]
for r in pool:
    rid=r["id"]; name=r.get("name","")
    got=None
    for eco,pkg in pkg_candidates(r):
        if eco and "npm" in str(eco).lower():
            d=get(f"https://registry.npmjs.org/{pkg}")
            lat=(d.get("dist-tags") or {}).get("latest")
            desc=(d.get("description") or "")[:120]
            if lat and NUM.match(str(lat)):
                got=(f"https://registry.npmjs.org/{pkg}",str(lat),f"npm {pkg}: dist-tags.latest='{lat}', description '{desc}'")
        elif eco and "pypi" in str(eco).lower():
            d=get(f"https://pypi.org/pypi/{pkg}/json")
            ver=str((d.get("info") or {}).get("version") or "")
            if ver and NUM.match(ver):
                got=(f"https://pypi.org/pypi/{pkg}/json",ver,f"PyPI {pkg}: info.version='{ver}'")
        elif eco and "crate" in str(eco).lower():
            d=get(f"https://crates.io/api/v1/crates/{pkg}")
            ver=str(((d.get("crate") or {}).get("max_stable_version")) or "")
            if ver and NUM.match(ver):
                got=(f"https://crates.io/api/v1/crates/{pkg}",ver,f"crates {pkg}: crate.max_stable_version='{ver}'")
        if got: break
    if not got:
        repo=((r.get("links") or {}).get("repository") or "")
        m=re.search(r"github\.com/([^/\s]+)/([^/\s]+?)(?:\.git)?(?:/|$)",repo)
        if m:
            slug=f"{m.group(1)}/{m.group(2)}"
            d=get(f"https://api.github.com/repos/{slug}/releases/latest")
            tag=str(d.get("tag_name") or "")
            ver=tag.lstrip("vV")
            if ver and NUM.match(ver) and not d.get("prerelease"):
                got=(f"https://github.com/{slug}/releases/tag/{tag}",ver,f"GitHub {slug} releases/latest tag '{tag}' (non-prerelease)")
    if got:
        url,ver,note=got
        # identity guard: package tail must relate to record name/id
        tail=re.split(r"[/@]",pkg_candidates(r)[0][1] if pkg_candidates(r) else "")[-1].lower().replace("-","").replace("_","").replace(".","")
        rtail=rid.split(":")[-1].lower().replace("-","").replace("_","").replace(".","")
        if "github.com" in url or tail==rtail or tail in rtail or rtail in tail or tail in name.lower().replace(" ","").replace("-",""):
            drafts.append({"record_id":rid,"observed_at":OBS,"source_url":url,
                "fields":{"versions.latest_stable":{"before":None,"draft_after":ver,"evidence_note":note}}})
            print("DRAFT",rid,ver,url,flush=True); continue
        residual.append({"record_id":rid,"reason":f"identity-guard failed: pkg tail '{tail}' vs record '{rtail}'","candidate":ver,"url":url})
        print("GUARD",rid,tail,rtail,flush=True); continue
    residual.append({"record_id":rid,"reason":"no registry identity / no numeric latest","pkgs":pkg_candidates(r)})
    print("RES",rid,flush=True)
json.dump({"observed_at":OBS,"drafts":drafts},open(OUT/"2026-12-14.json","w"),indent=2)
json.dump(residual,open(OUT/"residual.json","w"),indent=2)
print(f"drafts={len(drafts)} residual={len(residual)}")
