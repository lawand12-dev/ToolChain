#!/usr/bin/env python3
"""License pass 4: official LICENSE file / GitHub license API for the 65
license-unknown records. Evidence from fetched license text only."""
import json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path("/home/lawand/ToolChain")
OUT = ROOT / "staging" / "wave-license4"
OBS = "2026-12-14"
cat = json.load(open(ROOT/"generated/catalog.json"))
pool = [r for r in cat if not (r.get("license") or {}).get("spdx")]
print("pool", len(pool), flush=True)

def curl(url, accept=None):
    cmd = ['curl','-s','-H',f'Authorization: Bearer {os.environ["GITHUB_TOKEN"]}']
    if accept: cmd += ['-H',f'Accept: {accept}']
    cmd += [url]
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    return p.returncode, p.stdout or ""

drafts, residual = [], []
for r in pool:
    rid = r["id"]
    repo = ((r.get("links") or {}).get("repository") or "")
    slug = None
    m = re.search(r"github\.com/([^/\s]+)/([^/\s]+?)(?:\.git)?(?:/|$)", repo)
    if m: slug = f"{m.group(1)}/{m.group(2)}"
    if not slug:
        gm = (r.get("external_ids") or {}).get("github_repo")
        if gm and "/" in gm: slug = gm
    entry = {"record_id": rid, "repository": repo, "slug": slug}
    if slug:
        rc, body = curl(f"https://api.github.com/repos/{slug}/license", "application/vnd.github+json")
        try:
            data = json.loads(body)
        except Exception:
            data = {}
        spdx = data.get("license", {}).get("spdx_id") if isinstance(data, dict) else None
        entry["license_api_spdx"] = spdx
        entry["license_name"] = (data.get("license") or {}).get("name")
        # fetch raw text head for the note
        if spdx and spdx != "NOASSERTION":
            dl = data.get("download_url") or (f"https://raw.githubusercontent.com/{slug}/HEAD/{data.get('path','LICENSE')}")
            rc2, text = curl(dl)
            entry["text_head"] = (text or "")[:300].replace("\n"," ")
            drafts.append({
                "record_id": rid, "observed_at": OBS,
                "source_url": data.get("html_url") or f"https://github.com/{slug}/blob/HEAD/{data.get('path','LICENSE')}",
                "fields": {"license.spdx": {"before": None, "draft_after": spdx,
                    "evidence_note": f"GitHub license API for {slug}: spdx_id={spdx} ({entry['license_name']}). Text head: {entry['text_head'][:200]}"}},
            })
            print(f"DRAFT {rid} {slug} {spdx}", flush=True)
            continue
        entry["license_text_head"] = entry.get("text_head","")
    residual.append({**entry, "reason": "no-repo-license-api" if slug else "no-github-repo"})
    print(f"RES  {rid} slug={slug} spdx={entry.get('license_api_spdx')}", flush=True)

json.dump({"observed_at": OBS, "drafts": drafts}, open(OUT/"2026-12-14.json","w"), indent=2)
json.dump(residual, open(OUT/"residual.json","w"), indent=2)
print(f"drafts={len(drafts)} residual={len(residual)}", flush=True)
