import json, re, urllib.request, urllib.error, html
from urllib.parse import urljoin, urlparse

UA={"User-Agent":"Mozilla/5.0 wave-unversioned9-feed-sweep"}
def fetch(u,limit=300000):
    try:
        req=urllib.request.Request(u,headers=UA)
        with urllib.request.urlopen(req,timeout=15) as r:
            data=r.read(limit+1)
            return {"url":u,"final":r.geturl(),"status":r.status,"ctype":r.headers.get_content_type(),"text":data.decode("utf-8","replace")}
    except urllib.error.HTTPError as e:
        try: t=e.read(2000).decode("utf-8","replace")
        except Exception: t=""
        return {"url":u,"status":e.code,"error":str(e),"text":t}
    except Exception as e:
        return {"url":u,"error":type(e).__name__+": "+str(e)[:200],"text":""}

def strip_tags(t):
    t=re.sub(r"(?is)<(script|style).*?</\1>"," ",t)
    t=re.sub(r"(?s)<[^>]+>"," ",t)
    return re.sub(r"\s+"," ",html.unescape(t)).strip()

def feed_entries(t):
    titles=re.findall(r"(?is)<(title|entry)[^>]*>(.*?)</\1>",t)
    # generic: collect <title>..</title> and <pubDate>/<published>/<updated>
    items=[]
    parts=re.split(r"(?i)<item\b|<entry\b",t)
    for p in parts[1:6]:
        m=re.search(r"(?is)<title[^>]*>(.*?)</title>",p)
        d=re.search(r"(?is)<(?:pubDate|published|updated)[^>]*>(.*?)</(?:pubDate|published|updated)>",p)
        if m:
            items.append({"title":strip_tags(m.group(1))[:200],"date":strip_tags(d.group(1))[:80] if d else ""})
    return items[:5]

def ctx_hits(text):
    hits=[]
    for pat in [r".{0,80}\blatest version\b.{0,80}",r".{0,80}\bmost recent\b.{0,120}",r".{0,60}\bcurrent version\b.{0,80}",r".{0,60}\bVersion:\s*[\w. ]+",r"(?i).{0,40}\bversion selector\b.{0,120}"]:
        for m in re.finditer(pat,text):
            s=m.group(0).strip()
            if s not in hits: hits.append(s)
            if len(hits)>=6: break
    return hits[:6]

cat=json.load(open("generated/catalog.json"))
res=json.load(open("staging/wave-unversioned8/residual.json"))
by={r["id"]:r for r in cat}
skip={"tech:informix","tech:ecos","tech:gluon","tech:sap-hana","tech:confluence"}
report={}
for rr in res:
    rid=rr["record_id"]
    if rid in skip: continue
    rec=by[rid]; links=rec.get("links") or {}
    pages=[]
    for k in ("official_site","documentation","changelog"):
        if links.get(k): pages.append(urls if False else links[k])
    repo=links.get("repository")
    entry={"pages":{},"feeds":{}}
    feed_urls=set()
    for u in pages:
        f=fetch(u)
        txt=f.get("text","")
        # discover alternate feeds in head
        alts=re.findall(r'''(?i)<link[^>]+(?:rel=["']alternate["'][^>]*|type=["']application/(?:rss|atom)\+xml["'][^>]*href=["']([^"']+)["']|href=["']([^"']+)["'][^>]*type=["']application/(?:rss|atom)\+xml["'])''',txt)
        # simpler alternate scan
        for m in re.finditer(r'''(?is)<link\b[^>]*>''',txt):
            tag=m.group(0)
            if "rss" in tag.lower() or "atom" in tag.lower():
                hm=re.search(r'''href=["']([^"']+)''',tag)
                if hm: feed_urls.add(urljoin(f.get("final") or u, html.unescape(hm.group(1))))
        entry["pages"][u]={"status":f.get("status"),"final":f.get("final"),"error":f.get("error"),"feeds_found":sorted(feed_urls),"hits":ctx_hits(strip_tags(txt))[:4]}
        # common feed paths on same host
        base=urlparse(f.get("final") or u)
        root=f"{base.scheme}://{base.netloc}"
        for path in ["/feed","/feed.xml","/atom.xml","/rss.xml","/releases.atom","/blog/feed","/changelog/feed"]:
            feed_urls.add(root+path)
    if repo and "github.com" in repo:
        feed_urls.add(repo.rstrip("/")+"/releases.atom")
    for fu in sorted(feed_urls):
        f=fetch(fu,200000)
        txt=f.get("text","")
        isfeed=("<rss" in txt[:2000].lower() or "<feed" in txt[:2000].lower() or "<channel" in txt.lower()[:5000])
        if f.get("status")==200 and isfeed:
            entry["feeds"][fu]={"status":200,"entries":feed_entries(txt)}
        elif f.get("status")==200 and ("atom" in fu or "feed" in fu or "rss" in fu):
            # record only if looks feed-ish with entries
            ents=feed_entries(txt)
            if ents: entry["feeds"][fu]={"status":200,"entries":ents}
    report[rid]=entry
    print(rid, "feeds:", entry["feeds"], "hits:", entry["pages"], flush=True)

json.dump(report,open("staging/wave-unversioned9/fetch_report.json","w"),indent=1)
print("DONE")
