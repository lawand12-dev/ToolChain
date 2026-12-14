#!/usr/bin/env python3
"""wave-linkfix draft-only: dead catalog GitHub repository links.

Candidates: structured residual.json entries (record_id dicts) mentioning a
standalone HTTP 404 token near a github.com / api.github.com/repos slug,
intersected with catalog links.repository github slugs; plus prompt-named
dead slugs. Each candidate slug is checked once via GET
https://api.github.com/repos/<slug> (no-redirect, so a 301 Moved
Permanently body/location is evidence). Successors are drafted ONLY via:
  (a) 301 from /repos/<slug>, (b) official_site linking exactly one other
      github repo slug, (c) npm/PyPI registry repository/homepage field.
Channel (b) counts only repo-root hrefs (/owner/repo), not /blob/ deep links.
Live successor repos are re-checked (200 required). Cap: 120 HTTP fetches.
Writes staging/wave-linkfix/{2026-12-14.json,residual.json,progress.json}.
"""
import json, os, re, sys, urllib.parse, urllib.request, urllib.error
from collections import defaultdict

ROOT = "/home/lawand/ToolChain"
OUT = os.path.join(ROOT, "staging/wave-linkfix")
OBSERVED = "2026-12-14"
FETCH_CAP = 120
UA = {"User-Agent": "wave-linkfix-draft/1.0"}
TOKEN = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")  # never printed


def gh_headers():
    h = dict(UA, Accept="application/vnd.github+json")
    if TOKEN:
        h["Authorization"] = f"Bearer {TOKEN}"
    return h


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


NOPENER = urllib.request.build_opener(NoRedirect)
OPENER = urllib.request.build_opener()


class Fetcher:
    def __init__(self, state):
        self.state = state

    def fetch(self, url, headers=None, follow=True, limit=4_000_000):
        """Return dict(status, headers, body_text, final_url, error). Counts vs cap."""
        if self.state["fetch_count"] >= FETCH_CAP:
            return {"status": 0, "headers": {}, "body": "", "final_url": url,
                    "error": "fetch-cap-120 reached before this request"}
        self.state["fetch_count"] += 1
        req = urllib.request.Request(url, headers=headers or UA)
        opener = OPENER if follow else NOPENER
        try:
            with opener.open(req, timeout=25) as r:
                body = r.read(limit).decode("utf-8", "replace")
                return {"status": r.status, "headers": dict(r.headers),
                        "body": body, "final_url": r.geturl(), "error": ""}
        except urllib.error.HTTPError as e:
            try:
                body = e.read(limit).decode("utf-8", "replace")
            except Exception:
                body = ""
            return {"status": e.code, "headers": dict(e.headers or {}),
                    "body": body, "final_url": url, "error": f"HTTPError {e.code} {e.reason}"}
        except Exception as e:
            return {"status": 0, "headers": {}, "body": "", "final_url": url,
                    "error": f"{type(e).__name__}: {e}"}


GH_URL_RE = re.compile(r"(?:https?://)?(?:www\.)?github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)")
API_RE = re.compile(r"api\.github\.com/repos/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)")
WWW_RE = re.compile(r"(?<![\w.])(?:https?://)?(?:www\.)?github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)")
DSTANDALONE404 = re.compile(r"(?<![\d.])404(?![\d.])")
PROMPT_NAMED = ["octokit/rest", "jslicense/spdx-correct", "jslicense/spdx-expression-parse",
                "laminas/laminas", "swe-smith/swe-smith", "polardb/polardb-postgresql",
                "balena-os/balenaos"]


def clean_slug(owner, repo):
    repo = repo.rstrip(".")
    if repo.endswith(".git"):
        repo = repo[:-4]
    # drop a trailing ".js"-style glued segment only when repo came from api path
    # like api.github.com/repos/octokit/rest.js/releases -> handled by caller slicing.
    return f"{owner}/{repo}"


def slug_from_url(u):
    if not u or not isinstance(u, str):
        return None
    m = GH_URL_RE.match(u.strip())
    if not m:
        return None
    return clean_slug(m.group(1), m.group(2)).lower()


def slug_from_any_url(u):
    """Slug from any string containing a github.com/owner/repo link (e.g.
    registry repository.url 'git+https://github.com/o/r.git')."""
    if not u or not isinstance(u, str):
        return None
    m = re.search(r"github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)", u)
    return clean_slug(m.group(1), m.group(2)).lower() if m else None


def slug_from_api_url(u):
    m = API_RE.search(u or "")
    return f"{m.group(1)}/{m.group(2).rstrip('.')}" if m else None


def walk_dicts(x):
    if isinstance(x, dict):
        yield x
        for v in x.values():
            yield from walk_dicts(v)
    elif isinstance(x, list):
        for v in x:
            yield from walk_dicts(v)


def compile_candidates(cat):
    repo_map = defaultdict(list)   # slug(lower) -> [record]
    ext_slugs = set()
    for rec in cat:
        s = slug_from_url((rec.get("links") or {}).get("repository"))
        if s:
            repo_map[s].append(rec)
        gh = (rec.get("external_ids") or {}).get("github_repo")
        if gh and "/" in str(gh):
            ext_slugs.add(str(gh).strip().lower())
    catalog_order = {r["id"]: i for i, r in enumerate(cat)}
    sources = defaultdict(list)
    import glob
    for f in sorted(glob.glob(os.path.join(ROOT, "staging/**/residual.json"), recursive=True)):
        if "/wave-linkfix/" in f:
            continue
        try:
            data = json.load(open(f))
        except Exception:
            continue
        for ent in walk_dicts(data):
            if "record_id" not in ent:
                continue
            txt = json.dumps(ent)
            if not DSTANDALONE404.search(txt):
                continue
            slugs = set()
            for m in API_RE.finditer(txt):
                o, r = m.groups()
                slugs.add(clean_slug(o, r).lower())
            for m in WWW_RE.finditer(txt):
                o, r = m.groups()
                if o.lower() in ("docs", "api"):
                    continue
                slugs.add(clean_slug(o, r).lower())
            if ent.get("github_slug"):
                slugs.add(str(ent["github_slug"]).strip().lower())
            for s in slugs:
                if ".." in s or s.startswith(".") or "/" not in s:
                    continue
                sources[s].append({"file": os.path.relpath(f, ROOT), "record_id": ent["record_id"]})
    cand_slugs = sorted(set(sources) & set(repo_map))
    named_added = []
    for n in PROMPT_NAMED:
        if n.lower() in repo_map and n.lower() not in cand_slugs:
            cand_slugs.append(n.lower()); named_added.append(n.lower())
    # uniqueness of (slug, record): catalog order of first record
    cand_slugs.sort(key=lambda s: min(catalog_order[r["id"]] for r in repo_map[s]))
    stats = {
        "catalog_records": len(cat),
        "catalog_links_repository_unique_slugs": len(repo_map),
        "catalog_external_ids_unique_slugs": len(ext_slugs),
        "catalog_union_unique_slugs": len(set(repo_map) | ext_slugs),
        "residual_404near_distinct_slugs": len(sources),
        "residual_slugs_not_in_catalog_repository": sorted(set(sources) - set(repo_map)),
        "prompt_named_added": named_added,
        "candidate_slugs": len(cand_slugs),
        "candidate_records": sum(len(repo_map[s]) for s in cand_slugs),
    }
    return cand_slugs, repo_map, sources, stats


def api_get_repo(fetcher, slug):
    url = "https://api.github.com/repos/" + urllib.parse.quote(slug, safe="/")
    return fetcher.fetch(url, headers=gh_headers(), follow=False)


def parse_repo_body(resp):
    try:
        return json.loads(resp["body"]) if resp["body"] else {}
    except Exception:
        return {}


def check_slug(fetcher, slug):
    """One /repos/<slug> GET (no follow). Returns verdict dict."""
    resp = api_get_repo(fetcher, slug)
    body = parse_repo_body(resp)
    out = {
        "slug": slug, "http_status": resp["status"],
        "api_url": "https://api.github.com/repos/" + slug,
        "error_verbatim": resp["error"] or "",
        "body_verbatim": resp["body"][:600],
        "location_verbatim": resp["headers"].get("Location", ""),
        "rate_remaining": resp["headers"].get("X-RateLimit-Remaining", ""),
    }
    if resp["status"] == 200:
        out["verdict"] = "alive"
        out["full_name"] = body.get("full_name", "")
        out["html_url"] = body.get("html_url", "")
    elif resp["status"] in (301, 302, 307, 308):
        loc_slug = slug_from_api_url(resp["headers"].get("Location", ""))
        body_slug = slug_from_api_url(body.get("url", "") if isinstance(body, dict) else "")
        out["verdict"] = "moved"
        out["moved_to_slug"] = loc_slug or body_slug or ""
        out["moved_to_location"] = resp["headers"].get("Location", "")
        out["moved_to_body_url"] = body.get("url", "") if isinstance(body, dict) else ""
        out["moved_to_body_message"] = body.get("message", "") if isinstance(body, dict) else ""
    elif resp["status"] == 404:
        out["verdict"] = "dead"
        out["message"] = body.get("message", "") if isinstance(body, dict) else ""
    elif resp["status"] == 0 and "fetch-cap" in resp["error"]:
        out["verdict"] = "fetch-cap"
    else:
        out["verdict"] = "inconclusive"
        out["message"] = body.get("message", "") if isinstance(body, dict) else ""
    return out


def resolve_live(fetcher, slug, max_hops=2):
    """Follow 301 chain (each hop is a fresh /repos GET). Return (final_slug, notes, last_check)."""
    notes = []
    cur = slug
    for hop in range(max_hops + 1):
        chk = check_slug(fetcher, cur)
        if chk["verdict"] == "alive":
            notes.append(f"GET https://api.github.com/repos/{cur}: 200 full_name={chk.get('full_name','')!r} html_url={chk.get('html_url','')!r}")
            return chk.get("full_name") or cur, notes, chk
        if chk["verdict"] == "moved" and chk.get("moved_to_slug") and chk["moved_to_slug"].lower() != cur.lower():
            notes.append(f"GET https://api.github.com/repos/{cur}: {chk['http_status']} Location={chk['moved_to_location']!r} body={chk['body_verbatim'][:300]!r}")
            cur = chk["moved_to_slug"]
            continue
        notes.append(f"GET https://api.github.com/repos/{cur}: {chk['http_status']} {chk['error_verbatim']} body={chk['body_verbatim'][:300]!r}")
        return None, notes, chk
    return None, notes, chk


def npm_successor(fetcher, pkg):
    url = "https://registry.npmjs.org/" + urllib.parse.quote(pkg, safe="")
    resp = fetcher.fetch(url, headers=dict(UA, Accept="application/json"))
    if resp["status"] != 200:
        return None, url, f"npm registry GET {url}: HTTP {resp['status']} {resp['error']} body={resp['body'][:300]!r}"
    try:
        data = json.loads(resp["body"])
    except Exception as e:
        return None, url, f"npm registry GET {url}: unparseable JSON {e}"
    latest = (data.get("dist-tags") or {}).get("latest", "")
    ver = (data.get("versions") or {}).get(latest, {}) or {}
    # fall back to top-level repository if version object lacks it
    repo_field = (ver.get("repository") or {}).get("url", "") if isinstance(ver.get("repository"), dict) else ver.get("repository", "")
    homepage = ver.get("homepage", "")
    for label, val in (("repository.url", repo_field), ("homepage", homepage)):
        s = slug_from_any_url(str(val)) if val else None
        if s and "/" in s:
            note = (f"npm registry GET {url}: dist-tags.latest={latest!r} "
                    f"versions[{latest!r}].{label}={val!r}")
            return s, url, note
    top_repo = (data.get("repository") or {}).get("url", "") if isinstance(data.get("repository"), dict) else ""
    return None, url, (f"npm registry GET {url}: dist-tags.latest={latest!r} no github slug in "
                       f"repository.url={repo_field!r} homepage={homepage!r} top-level repository={top_repo!r}")


def pypi_successor(fetcher, pkg):
    url = "https://pypi.org/pypi/" + urllib.parse.quote(pkg, safe="") + "/json"
    resp = fetcher.fetch(url, headers=dict(UA, Accept="application/json"))
    if resp["status"] != 200:
        return None, url, f"PyPI GET {url}: HTTP {resp['status']} {resp['error']} body={resp['body'][:300]!r}"
    try:
        data = json.loads(resp["body"])
    except Exception as e:
        return None, url, f"PyPI GET {url}: unparseable JSON {e}"
    info = data.get("info") or {}
    urls = {}
    for k, v in (info.get("project_urls") or {}).items():
        s = slug_from_url(str(v)) if v else None
        if s:
            urls.setdefault(k, (str(v), s))
    home_s = slug_from_url(str(info.get("home_page", "")))
    if home_s:
        urls.setdefault("home_page", (str(info.get("home_page")), home_s))
    # prefer keys naming repository/homepage/source/code
    for k in sorted(urls):
        if re.search(r"(?i)repo|home|source|code", k):
            v, s = urls[k]
            return s, url, f"PyPI GET {url}: info.project_urls[{k!r}]={v!r} info.version={info.get('version')!r}"
    if urls:
        ks = "; ".join(f"{k}={v!r}" for k, (v, s) in sorted(urls.items()))
        return None, url, f"PyPI GET {url}: github slugs only under non-repository keys: {ks}"
    return None, url, (f"PyPI GET {url}: info.version={info.get('version')!r} info.home_page={info.get('home_page')!r} "
                       f"info.project_urls={(info.get('project_urls') or {})!r} - no github.com repo slug")


def official_site_successor(fetcher, site, dead_slug):
    resp = fetcher.fetch(site, headers=dict(UA, Accept="text/html"), follow=True)
    if resp["status"] != 200:
        return None, resp["final_url"], f"official_site GET {site}: HTTP {resp['status']} {resp['error']} body={resp['body'][:300]!r}", []
    hrefs = re.findall(r'href=["\']([^"\']*github\.com/[^"\']+)["\']', resp["body"])
    seen = {}
    for h in hrefs:
        path = urllib.parse.urlparse(h).path.strip("/")
        if len(path.split("/")) != 2:
            continue  # repo-root links only; deep links (e.g. /blob/.../LICENSE.md) are not successor evidence
        s = slug_from_url(h)
        if s and s.lower() != dead_slug.lower():
            seen.setdefault(s, h)
    deep = sorted({h for h in hrefs if len(urllib.parse.urlparse(h).path.strip('/').split('/')) != 2})
    if len(seen) == 1:
        s, h = next(iter(seen.items()))
        # anchor context snippet around the href
        i = resp["body"].find(h)
        ctx = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", resp["body"][max(0, i - 120):i + len(h) + 120])).strip()
        return s, resp["final_url"], f"official_site GET {resp['final_url']}: single other repo-root github href {h!r}; context: {ctx[:400]!r}", sorted(seen)
    return None, resp["final_url"], (f"official_site GET {resp['final_url']}: HTTP 200 with {len(seen)} distinct "
                                     f"other repo-root github slug(s) {sorted(seen)!r}; excluded deep/non-root hrefs {deep[:5]!r} "
                                     f"(need exactly one repo-root evidenced successor)"), sorted(seen)


def pkg_from_record(rec):
    ext = rec.get("external_ids") or {}
    npm = ext.get("npm_package")
    pypi = ext.get("pypi_package")
    if not pypi and ext.get("purl", "").startswith("pkg:pypi/"):
        pypi = urllib.parse.unquote(ext["purl"].split("/", 3)[-1]).split("@")[0]
    if not npm and ext.get("purl", "").startswith("pkg:npm/"):
        npm = urllib.parse.unquote(ext["purl"].split("/", 3)[-1]).split("@")[0] or None
        if ext["purl"].startswith("pkg:npm/%40"):
            npm = "@" + urllib.parse.unquote(ext["purl"].split("/", 3)[-1]).lstrip("@")
    return npm, pypi


def main():
    os.makedirs(OUT, exist_ok=True)
    cat = json.load(open(os.path.join(ROOT, "generated/catalog.json")))
    cand_slugs, repo_map, sources, stats = compile_candidates(cat)
    prog_path = os.path.join(OUT, "progress.json")
    if os.path.exists(prog_path):
        state = json.load(open(prog_path))
        if state.get("candidate_slugs") != cand_slugs:
            print("progress candidate mismatch; restarting state", file=sys.stderr)
            state = {"candidate_slugs": cand_slugs, "fetch_count": 0, "checks": {}, "successors": {}}
    else:
        state = {"candidate_slugs": cand_slugs, "fetch_count": 0, "checks": {}, "successors": {}}
    if "--reset-successors" in sys.argv:
        state["successors"] = {}  # keep checks + cumulative fetch_count
    fetcher = Fetcher(state)

    def save():
        state["stats"] = stats
        json.dump(state, open(prog_path, "w"), indent=1)

    # Phase 1: check each candidate slug once (resume from progress).
    for slug in cand_slugs:
        if slug in state["checks"]:
            continue
        state["checks"][slug] = check_slug(fetcher, slug)
        save()
        c = state["checks"][slug]
        print(f"[{state['fetch_count']}/{FETCH_CAP}] {slug}: {c['verdict']} HTTP {c['http_status']}")

    # Phase 2: successor evidence for dead/moved slugs.
    for slug in cand_slugs:
        if slug in state["successors"]:
            continue
        chk = state["checks"][slug]
        recs = repo_map[slug]
        entry = {"channels_tried": [], "draft_slug": None, "source_url": None, "evidence_notes": []}
        if chk["verdict"] == "moved" and chk.get("moved_to_slug"):
            entry["channels_tried"].append("a-301")
            final, notes, _ = resolve_live(fetcher, chk["moved_to_slug"])
            entry["evidence_notes"].append(
                f"(a) GET https://api.github.com/repos/{slug}: {chk['http_status']} "
                f"Location={chk['moved_to_location']!r} body.url={chk.get('moved_to_body_url','')!r} "
                f"body.message={chk.get('moved_to_body_message','')!r} body={chk['body_verbatim'][:300]!r}")
            entry["evidence_notes"].extend(notes)
            if final:
                entry["draft_slug"] = final
                entry["source_url"] = chk["api_url"]
        elif chk["verdict"] == "dead":
            # (c) registry first (authoritative for the record's package), then (b) official_site.
            done = False
            for rec in recs:
                npm, pypi = pkg_from_record(rec)
                slug_c = src_c = note_c = None
                if npm:
                    entry["channels_tried"].append("c-npm")
                    slug_c, src_c, note_c = npm_successor(fetcher, npm)
                elif pypi:
                    entry["channels_tried"].append("c-pypi")
                    slug_c, src_c, note_c = pypi_successor(fetcher, pypi)
                if note_c:
                    entry["evidence_notes"].append("(c) " + note_c)
                if slug_c and slug_c.lower() != slug.lower():
                    final, notes, _ = resolve_live(fetcher, slug_c)
                    entry["evidence_notes"].extend(notes)
                    if final:
                        entry["draft_slug"] = final; entry["source_url"] = src_c; done = True
                        break
                if slug_c and slug_c.lower() == slug.lower():
                    entry["evidence_notes"].append(f"(c) registry points back at dead slug {slug_c!r} - no successor")
            if not done:
                for rec in recs:
                    site = (rec.get("links") or {}).get("official_site")
                    if not site:
                        entry["channels_tried"].append("b-official_site(none)")
                        entry["evidence_notes"].append(f"(b) record {rec['id']} has no links.official_site in catalog")
                        continue
                    entry["channels_tried"].append("b-official_site")
                    s_b, src_b, note_b, _seen = official_site_successor(fetcher, site, slug)
                    entry["evidence_notes"].append("(b) " + note_b)
                    if s_b:
                        final, notes, _ = resolve_live(fetcher, s_b)
                        entry["evidence_notes"].extend(notes)
                        if final:
                            entry["draft_slug"] = final; entry["source_url"] = src_b; done = True
                            break
        state["successors"][slug] = entry
        save()
        print(f"successor {slug}: draft={entry['draft_slug']} via {entry['channels_tried']}")

    # Phase 3: assemble outputs.
    drafts, residual = [], []
    for slug in cand_slugs:
        chk = state["checks"][slug]
        succ = state["successors"].get(slug, {})
        for rec in repo_map[slug]:
            before = (rec.get("links") or {}).get("repository")
            if succ.get("draft_slug"):
                note = ("; ".join(succ.get("evidence_notes") or []))[:4000]
                drafts.append({
                    "record_id": rec["id"], "observed_at": OBSERVED,
                    "source_url": succ.get("source_url") or chk["api_url"],
                    "fields": {"links.repository": {
                        "before": before,
                        "draft_after": f"https://github.com/{succ['draft_slug']}",
                        "evidence_note": note}},
                })
            else:
                if chk["verdict"] == "alive":
                    status = "alive"
                    reason = (f"GET https://api.github.com/repos/{slug} returned HTTP 200 this session "
                              f"(full_name={chk.get('full_name','')!r} html_url={chk.get('html_url','')!r}); "
                              f"residual 404 was for a sub-endpoint (e.g. releases/latest), not the repository. sources={sources.get(slug, [])[:3]!r}")
                elif chk["verdict"] == "dead":
                    status = "dead-no-successor"
                    ch = "; ".join(succ.get("channels_tried") or [])
                    ev = " | ".join(succ.get("evidence_notes") or [])
                    reason = (f"GET https://api.github.com/repos/{slug}: 404 verbatim body={chk['body_verbatim'][:300]!r} "
                              f"error={chk['error_verbatim']!r}; successor channels tried [{ch}]: {ev[:2500]}")
                elif chk["verdict"] == "moved":
                    status = "dead-no-successor"
                    reason = (f"GET https://api.github.com/repos/{slug}: {chk['http_status']} moved_to={chk.get('moved_to_slug','')!r} "
                              f"but successor did not verify live; evidence={'; '.join(succ.get('evidence_notes') or [])[:1500]!r}")
                else:
                    status = "inconclusive"
                    reason = (f"GET https://api.github.com/repos/{slug}: HTTP {chk['http_status']} {chk['error_verbatim']} "
                              f"body={chk['body_verbatim'][:300]!r} rate_remaining={chk.get('rate_remaining','')!r}")
                residual.append({
                    "record_id": rec["id"], "status": status,
                    "github_slug": slug, "links_repository_before": before,
                    "source_url": chk["api_url"], "http_status": chk["http_status"],
                    "error_verbatim": (chk["error_verbatim"] or chk["body_verbatim"][:300]),
                    "reason": reason,
                    "residual_sources": sources.get(slug, [])[:5],
                })
    json.dump({"observed_at": OBSERVED, "drafts": drafts},
              open(os.path.join(OUT, "2026-12-14.json"), "w"), indent=1)
    json.dump(residual, open(os.path.join(OUT, "residual.json"), "w"), indent=1)
    save()
    print(json.dumps({"stats": stats, "fetch_count": state["fetch_count"],
                      "drafts": len(drafts), "residual": len(residual),
                      "by_verdict": {v: sum(1 for c in state["checks"].values() if c["verdict"] == v)
                                     for v in ("alive", "dead", "moved", "inconclusive", "fetch-cap")}}, indent=1))


if __name__ == "__main__":
    main()
