#!/usr/bin/env python3
"""Tiers pass 3 (local): curl official pricing pages, extract tier lines."""
import json, re, subprocess
from pathlib import Path
ROOT=Path("/home/lawand/ToolChain"); OUT=ROOT/"staging/wave-pricing-tiers3"; OBS="2026-12-14"
inp=json.load(open(OUT/"_inputs.json"))
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"
def fetch(url):
    p=subprocess.run(['curl','-sL','--max-time','45','-A',UA,'-w','\n%{url_effective} %{http_code}',url],capture_output=True,text=True,timeout=90)
    parts=(p.stdout or "").rsplit("\n",1)
    meta=parts[1].split(" ") if len(parts)>1 else ["","?"]
    return meta[0], meta[1] if len(meta)>1 else "?", parts[0] if parts else ""
def strip_html(h):
    h=re.sub(r"<script.*?</script>"," ",h,flags=re.S|re.I)
    h=re.sub(r"<style.*?</style>"," ",h,flags=re.S|re.I)
    h=re.sub(r"<[^>]+>"," ",h)
    h=re.sub(r"&nbsp;"," ",h); h=re.sub(r"&amp;","&",h)
    return re.sub(r"\s+"," ",h)
drafts=[]; residual=[]; log=[]
for rec in inp:
    rid=rec["record_id"]; site=(rec.get("site") or "").rstrip("/")
    cands=[]
    if rec.get("pricing_url"): cands.append(rec["pricing_url"])
    cands += [site+"/pricing", site+"/plans", site+"/pricing-plans"]
    seen=set(); best=None
    for url in cands:
        if url in seen: continue
        seen.add(url)
        try: eff,code,html=fetch(url)
        except Exception as e:
            log.append({**{"record_id":rid},"url":url,"error":str(e)[:200]}); continue
        log.append({"record_id":rid,"url":url,"effective":eff,"code":code,"len":len(html)})
        if code!="200": continue
        text=strip_html(html)
        low=text.lower()
        has_price=bool(re.search(r"\$\s?\d",text)) or "per month" in low or "/mo" in low
        contact_only=("contact" in low and "sales" in low and not has_price)
        best={"url":eff,"text":text,"has_price":has_price,"contact_only":contact_only}
        if has_price: break
    if best and best["has_price"]:
        # extract tier-ish lines: name ... $X /month or per seat
        seg=best["text"]
        # find price mentions with context
        tiers=[]; seen_names=set()
        for m in re.finditer(r"([A-Z][A-Za-z0-9 &+\-]{2,30}?)\s*\$(\d[\d,]*(?:\.\d+)?)\s*(?:/\s*(?:mo|month|seat|user)|per\s+(?:seat|user|month))", seg):
            name=m.group(1).strip().split(". ")[-1].strip()
            price=float(m.group(2).replace(",",""))
            if name.lower() in seen_names or len(name)<3: continue
            seen_names.add(name.lower())
            tiers.append({"name":name,"price_usd_month":price,
                          "summary":f"{name} tier at ${price}/mo per official pricing page."})
            if len(tiers)>=8: break
        if tiers:
            drafts.append({"record_id":rid,"observed_at":OBS,"kind":"context",
                "source_url":best["url"],"confidence":"medium",
                "pricing_model_current":rec["pricing"]["model"],
                "tiers_draft":tiers,
                "evidence_note":f"Official pricing page fetched by curl {OBS}; tier lines: "+", ".join(t['name']+" $"+str(t['price_usd_month']) for t in tiers)})
            print("DRAFT",rid,[t["name"] for t in tiers],flush=True)
            continue
        # usage-only evidence
        um=re.search(r"\$\s?[\d.,]+\s*(?:per|/)\s*[A-Za-z ]{3,30}", seg)
        if um:
            drafts.append({"record_id":rid,"observed_at":OBS,"kind":"context",
                "source_url":best["url"],"confidence":"medium",
                "pricing_model_current":rec["pricing"]["model"],
                "tiers_draft":[{"name":"Usage","price_usd_month":None,
                    "summary":"Usage-based pricing quoted on official page: "+um.group(0)}],
                "evidence_note":"Official page fetched by curl; only unit pricing present: "+um.group(0)})
            print("DRAFT-U",rid,um.group(0),flush=True); continue
        residual.append({"record_id":rid,"reason":"page has $ but no tier/price pattern","url":best["url"]})
        print("RES?",rid,"price-nosplit",flush=True); continue
    if best and best["contact_only"]:
        residual.append({"record_id":rid,"reason":"contact-sales only (fetched page has no numbers)","url":best["url"]})
    else:
        residual.append({"record_id":rid,"reason":"no pricing page with prices fetched","tried":list(seen)})
    print("RES",rid,flush=True)
json.dump({"observed_at":OBS,"drafts":drafts},open(OUT/"2026-12-14.json","w"),indent=2)
json.dump(residual,open(OUT/"residual.json","w"),indent=2)
json.dump(log,open(OUT/"fetch-log.json","w"),indent=2)
print(f"drafts={len(drafts)} residual={len(residual)}")
