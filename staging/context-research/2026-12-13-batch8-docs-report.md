# Context research batch 8 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-8.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages attempted** —
  8 × `web_site_open`+`web_site_capture` of each target's `official_site`,
  sequential per target (open then capture back to back, captured
  title/URL verified before trusting), extracted rendered-DOM links
  from `page.html` with shell node (tags stripped), plus 2 verification
  opens+captures of Context-found candidates
  (`arcprize.org/guide` rendered as the official technical guide
  landing; `cs50.harvard.edu/x/syllabus/` rendered as the public
  CS50x 2026 syllabus). Capture accounting: 7 trusted captures
  (arc-agi, cifar-10, coco, javascript-info, javascript30 homepages and
  the 2 verifications), 1 Cloudflare-challenge capture (chatbot-arena:
  `lmarena.ai` redirected to `arena.ai` "Just a moment..."), and 2
  contaminated captures discarded unread (cs50 homepage captured an
  unrelated `notion.com/pricing` page; fullstackopen homepage captured
  an unrelated Sonar pricing page — concurrent browser interference in
  both cases; only the open evidence, with correct titles/URLs, was
  kept, following the batch 6 docker-compose precedent). Browser
  closed at the end.
- Context.dev: **4/6 requests**, all sequential — 4 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback per
  target: arc-agi, chatbot-arena (Craft challenge block), cs50,
  fullstackopen (both Craft captures contaminated and discarded). No
  Context spent on cifar-10, coco, javascript-info, javascript30
  (rejected on Craft evidence that `official_site` is itself the
  dataset/tutorial/course landing, libfuzzer/agents-md precedent). No
  scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1101 missing documentation, 546 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–7 attempted slugs (accepted/applied:
ardent, assistant-ui, autosana, blacksmith, cekura, cubic,
dedalus-labs, ellipsis, extend, momentic, onlook, cactus-compute,
owasp-asvs, llama-cpp, reducto, relvy, respan, ryvn, sparkles;
rejected in batches 3–6: coval, current, flashdrive, gitnexus,
antinuous, aqua-security, lightsprint, memory-store, pydantic-ai,
koboldcpp, faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything, docker-compose, slack-mcp, cargo; batch 7:
tilion, tracer, wiz, libfuzzer, agents-md, cobol, luma, docs7). Every
remaining score>0 record missing documentation with an
`official_site` is in that excluded set, and records filled by the
GitHub homepage lane are excluded automatically by the current
missing-documentation filter. Next 8 ranked with `official_site`
present — all score 0, tier thin, id-ascending: `resource:arc-agi`,
`resource:chatbot-arena`, `resource:cifar-10`, `resource:coco`,
`resource:cs50`, `resource:fullstackopen`, `resource:javascript-info`,
`resource:javascript30`. Rechecked in `generated/catalog.json`: all 8
still `documentation: null`, none skipped as filled.

Acceptance mirrors batches 4–7: https on the official domain/subdomain
(or a distinct GitHub docs path; none found here), canonical !=
`official_site` and != `repository`; confidence high only for a direct
official docs landing/introduction; gated portals, generic docs
roots, `.md`/`.txt` agent-renderings and `official_site`-is-docs
duplicates rejected. Page content treated as untrusted data
throughout (see directive-like note below).

## Docs (8 targets)

### Accepted (2: 1 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `resource:arc-agi` | https://arcprize.org/guide | high — no Craft Docs nav (nav: About/History/Jobs, Leaderboards, ARC-AGI Series, Prize, Research "Start Here", Partners/Platform, Blog/Events/Community/Resources); Context result #1 "ARC Prize - Guide" ("official technical guide to ARC-AGI"); verification open+capture: same title/URL, canonical matches, ungated "The Official ARC-AGI Technical Guide" landing. Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `8aa5b0e7-ae15-48ba-b359-f9da74b353da`. |
| `resource:cs50` | https://cs50.harvard.edu/x/syllabus/ | medium — Craft homepage capture contaminated and discarded unread (unrelated notion.com/pricing; open evidence kept), so Context fallback; result #2 "Syllabus - CS50x 2026" (indexed double-slash form); verification open+capture of the normalized URL: same title/URL, public ungated syllabus/curriculum content, no canonical tag. Medium: a course syllabus, not a generic docs landing, and `/x/` is itself the course landing — leader decide whether the syllabus qualifies as documentation for a course resource. Method context-search (Craft-verified). Req `842f03d5-597e-4789-88ef-2acb1bdd0cc8`. |

### Rejected (6)

- `resource:chatbot-arena` — Craft open of `https://lmarena.ai/`
  redirected to `arena.ai` and hit a Cloudflare "Just a moment..."
  challenge (no usable target content); Context on lmarena.ai returned
  only the low-relevance `/c/new` app page. No candidate found.
  Req `af5c0d26-b5a8-44af-b466-a85187b81f5a`.
- `resource:cifar-10` — `official_site`
  `https://www.cs.toronto.edu/~kriz/cifar.html` (redirects to
  `cave.cs.toronto.edu/kriz/cifar.html`, title "CIFAR-10 and CIFAR-100
  datasets") is itself the dataset documentation page; no Docs nav, no
  distinct docs path. Canonical duplicate -> rejected.
- `resource:coco` — `official_site` `https://cocodataset.org/` is
  itself the dataset landing; all nav is in-page anchors (#overview,
  #download, #format-data, #guidelines, ...) on the same page, and the
  only external candidate is the site-source repo root. No distinct
  docs path -> rejected.
- `resource:fullstackopen` — Craft homepage capture contaminated
  (unrelated Sonar pricing page, discarded unread; open evidence
  kept); Context top 3 are the `/zh/` homepage variant, `/en/about/`
  ("About the course", a meta/about page), and `/en/`
  (== `official_site`). `/en/` itself is the course introduction
  landing; no distinct docs landing in substance -> rejected.
  Req `90b99e24-eda7-4cb3-9358-66076d9ec821`.
- `resource:javascript-info` — `official_site` `https://javascript.info/`
  (canonical == `official_site`, title "The Modern JavaScript
  Tutorial") is itself the textbook landing; its links are chapters
  (`/getting-started`, `/tutorial/map`), not a distinct docs landing,
  and the GitHub repo root would duplicate the repository. ->
  rejected.
- `resource:javascript30` — `official_site` `https://javascript30.com/`
  is itself the course signup landing (content behind `/account`); no
  Docs nav, remaining links are external Wes Bos course sites, and the
  GitHub repo root would duplicate the repository. No distinct docs
  path on the official domain -> rejected.

## Directive-like page content

None found. No imperative addressed to an agent appears in any trusted
Craft capture (homepages and the two verifications) or in the Context
snippets used; descriptive mentions of AI agents (e.g. "Build AI
agents that explore..." on the ARC guide page) are content, not
instructions, and were not acted on. The two contaminated captures
(cs50 and fullstackopen homepages) were recorded from unrelated sites
by concurrent browser interference, discarded unread, and are
therefore not assessed here — only their open evidence (title/URL)
was used. The chatbot-arena capture is a Cloudflare verification
challenge page with no target content.

## Next targets / open items

1. `resource:cs50`: leader decision on whether the verified public
   syllabus at `https://cs50.harvard.edu/x/syllabus/` qualifies as the
   documentation URL for a course resource (drafted medium), or
   whether `documentation` should stay null / mirror `official_site`.
2. `resource:fullstackopen`: leader decision on the same course
   pattern — `/en/about/` was found by Context but rejected here as a
   meta/about page; alternatively copy `official_site` (`/en/`, itself
   the course introduction) into `documentation`.
3. `resource:cifar-10`, `resource:coco`, `resource:javascript-info`,
   `resource:javascript30`: `official_site` is itself the
   dataset/tutorial/course landing in all four — leader decision as in
   batches 6–7: leave `documentation` null, or copy `official_site`
   into `documentation` (denied here by the canonical-distinct rule).
4. `resource:chatbot-arena`: retry when the Cloudflare challenge
   passes in a normal browser, and/or search the redirect domain
   (`arena.ai`) — this batch's fallback was restricted to the recorded
   `official_site` domain (`lmarena.ai`) per method and returned only
   the `/c/new` app page.
5. `resource:cs50`, `resource:fullstackopen` homepages: their Craft
   captures were contaminated this batch (discarded unread), so their
   homepage nav links were never examined; re-capture in a quiet
   browser if a homepage Docs link needs ruling in or out (cs50's
   syllabus candidate is already verified clean; fullstackopen appears
   to have no docs section on the domain).
