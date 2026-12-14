import json, os, re, subprocess
from pathlib import Path
ROOT=Path("/home/lawand/ToolChain"); OUT=ROOT/"staging/wave-license4"; OBS="2026-12-14"
res=json.load(open(OUT/"residual.json"))
CANDIDATES=["LICENSE","LICENSE.md","LICENSE.txt","COPYING","COPYING.LESSER","LICENSE.LGPLv3","LICENSE.LGPLv2.1","LICENSE.GPLv3","LICENSE-MIT","LICENSE.APACHE2"]
def curl(url):
    p=subprocess.run(['curl','-s','-w','\n%{http_code}','-H',f'Authorization: Bearer {os.environ["GITHUB_TOKEN"]}',url],capture_output=True,text=True,timeout=60)
    body=(p.stdout or "").rsplit("\n",1)
    return (body[1] if len(body)>1 else "?"), (body[0] if body else "")
out=[]
for e in res:
    slug=e.get("slug")
    if not slug: continue
    found=None
    for cand in CANDIDATES:
        code,text=curl(f"https://raw.githubusercontent.com/{slug}/HEAD/{cand}")
        if code=="200" and len(text)>50:
            found=(cand,text[:1200]); break
    out.append({"record_id":e["record_id"],"slug":slug,"file":found[0] if found else None,"head":(found[1][:400].replace("\n"," ") if found else "")})
    print(e["record_id"], slug, "->", found[0] if found else "NONE", flush=True)
json.dump(out,open(OUT/"raw-probes.json","w"),indent=2)
