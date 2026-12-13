# Context research batch 13 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-13.json`.

## Budget

- Craft Anything (rendered browser): **16/16 pages attempted** —
  12 × `web_site_open`+`web_site_capture` of each target's
  `official_site` to `/tmp/opencode/craft-docs13-<slug>`, sequential
  per target (open then capture back to back, captured title/URL
  verified before trusting), extracted rendered-DOM links from
  `page.html` with shell node (tags stripped) on trusted captures
  only, plus 4 verification opens+captures of candidates
  (`dexie.org/docs` from the dexie homepage Docs nav link — rendered
  clean as the documentation landing with matching canonical;
  `gofastmcp.com/docs` from the fastmcp homepage Docs nav link —
  rendered clean at the redirect target
  `gofastmcp.com/docs/getting-started/welcome` with matching
  canonical; `fakerjs.dev/guide/` from the Context fallback ×2 —
  first capture contaminated, second rendered clean as "Getting
  Started | Faker"). Capture accounting: 8 trusted captures
  (deprecated, dexie, docutils, eslint-plugin-svelte and fastmcp
  homepages, dexie-docs, fastmcp-docs and faker-guide-2
  verifications), and 8 contaminated captures discarded unread
  (distlib, djangorestframework, dokuwiki, eslint-plugin-vue,
  faker-js-faker, fast-csv and filelock homepages, plus
  faker-guide verification 1 — each recorded an unrelated page from
  concurrent browser interference; only the open evidence, with
  correct title/URL, was kept, following the batch 6 docker-compose
  / batch 8 cs50 / batch 9 spiffe / batch 10 beautifulsoup4 /
  batch 11 compressorjs / batch 12 cspell precedent). Browser
  closed at the end (`closed: true`). No GitHub API requests were
  made; no github.com page was needed this batch (repository-root
  candidates would duplicate the repository canonical in any case).
- Context.dev: **4/6 requests**, sequential — 4 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback
  each for djangorestframework, faker-js-faker and fast-csv
  (contaminated homepage captures) and dokuwiki (Bot Check gated
  Craft open). No Context spent on dexie or fastmcp (accepted on
  trusted Craft-nav links, Craft-verified), on deprecated, docutils
  or eslint-plugin-svelte (rejected on trusted Craft captures), or
  on distlib, eslint-plugin-vue or filelock (rejected on trusted
  Craft open evidence: official_site-is-docs). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1086 missing documentation, 532 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica
of `packages/catalog-core/src/perfect.ts` — the built dist has no
perfect module), excluding all batches 3–12 attempted slugs
(accepted/applied: ardent, assistant-ui, autosana, blacksmith,
cekura, cubic, dedalus-labs, ellipsis, extend, momentic, onlook,
cactus-compute, owasp-asvs, llama-cpp, reducto, relvy, respan,
ryvn, sparkles; rejected in batches 3–6: coval, current,
flashdrive, gitnexus, antinuous, aqua-security, lightsprint,
memory-store, pydantic-ai, koboldcpp, faster-whisper, kokoro,
codex, orca-security, storytold-craft-anything, docker-compose,
slack-mcp, cargo; batch 7: tilion, tracer, wiz, libfuzzer,
agents-md, cobol, luma, docs7; batch 8: arc-agi, chatbot-arena,
cifar-10, coco, cs50, fullstackopen, javascript-info,
javascript30; batch 9: missing-semester, mnist,
spiffe-specification, swe-bench-verified, teach-yourself-cs,
thealgorithms, wmt, alembic; batch 10: apl, arm-gnu, attrs, av,
beautifulsoup4, bird, blinker, bufbuild-protoc-gen-es; batch 11:
build, c, c3, cachetools, chardet, cockpit, commitlint-cli,
compressorjs; batch 12: confluence, corretto, crossws, cspell,
databricks-sdk, dbvisualizer, deck-gl-core, deck-gl-layers).
Every remaining score>0 record missing documentation with an
`official_site` is in that excluded set, and records filled by
earlier lanes (including batch 12 cspell applied draft:
1087→1086 missing, 533→532 with official_site since batch 12) are
excluded automatically by the current missing-documentation
filter. Next 12 ranked with `official_site` present — all score 0,
tier thin, id-ascending: `tech:deprecated`, `tech:dexie`,
`tech:distlib`, `tech:djangorestframework`, `tech:docutils`,
`tech:dokuwiki`, `tech:eslint-plugin-svelte`,
`tech:eslint-plugin-vue`, `tech:faker-js-faker`, `tech:fast-csv`,
`tech:fastmcp`, `tech:filelock`. Rechecked in
`generated/catalog.json`: all 12 still `documentation: null`, none
skipped as filled.

Acceptance mirrors batches 4–12: https on the official
domain/subdomain (or a distinct GitHub docs path via Craft-rendered
github pages; none found here), canonical != `official_site` and
!= `repository`, and the candidate verified by a Craft
open+capture as a docs landing/introduction; confidence high only
for a direct official docs landing/introduction; gated/firewalled
portals, generic docs roots, `.md`/`.txt` agent-renderings,
repo-root and unverified candidates, and `official_site`-is-docs
duplicates (including homepage redirect-to-docs, batch 8 cifar-10
precedent) rejected. Page content treated as untrusted data
throughout (see directive-like note below).

## Docs (12 targets)

### Accepted (3: 2 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:dexie` | https://dexie.org/docs | high — trusted Craft homepage (canonical == `official_site`) has a header "Docs" nav link to `/docs`; verification open+capture: same URL, title "Dexie.js Documentation - Complete Guide to IndexedDB & Offline-First Development", canonical `https://dexie.org/docs`, meta "Complete Dexie.js documentation…", H2s Getting Started / Core Documentation / Reference / Additional Resources, ungated hub content. High: direct official docs landing distinct from the marketing homepage. Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. |
| `tech:fastmcp` | https://gofastmcp.com/docs/getting-started/welcome | high — trusted Craft homepage (canonical == `official_site`) has a header "Docs" nav link to `/docs` (body "Read the docs" also links `/docs/getting-started/welcome`); verification open of `/docs` redirected clean to the drafted URL, title "FastMCP: The Framework for MCP - FastMCP", canonical matches the welcome URL, H1 "FastMCP: The Framework for MCP", Documentation Index sidebar (Get Started > Welcome…), ungated introduction content. High: the canonical docs-root landing/introduction reached via the `/docs` redirect, distinct from the marketing homepage (draft URL is the redirect/canonical target; nav form is `https://gofastmcp.com/docs`). Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. |
| `tech:faker-js-faker` | https://fakerjs.dev/guide/ | medium — Craft homepage capture contaminated/discarded (open evidence kept), so Context fallback; result #1 "Getting Started \| Faker" at `/guide/`; verification 1 capture contaminated/discarded, verification 2 open+capture: same title/URL, no canonical tag, H1 "Getting Started", ungated getting-started content (Overview / Environments / Installation) under the Guide nav. Medium: a getting-started introduction (first Guide chapter), not a distinct docs-root landing separate from the homepage — leader decide (batch 12 cspell / batch 11 c3 getting-started precedent). Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `a8524a69-4de1-4e07-b97b-95d609a3e9cf`. |

### Rejected (9)

- `tech:deprecated` — `official_site`
  `https://deprecated.readthedocs.io/en/latest/` is itself the
  documentation landing (trusted capture: title "Deprecated 3.0.1",
  H1 "Welcome to Deprecated"); links are docs chapters
  (`introduction.html`, `tutorial.html`, `api.html`). Drafting a
  chapter would duplicate `official_site` in substance
  (cachetools/chardet precedent) -> rejected; no Context spent.
- `tech:distlib` — `official_site` `https://distlib.readthedocs.io`
  redirects to `/en/latest/` (Craft open title "Welcome to
  distlib's documentation!"): itself the documentation landing.
  Homepage capture contaminated/discarded unread, but the open
  evidence alone is conclusive -> rejected as
  official_site-is-docs; no Context spent.
- `tech:djangorestframework` — homepage capture
  contaminated/discarded unread (open evidence kept); Context top
  3 are the tutorial quickstart chapter, the homepage itself, and
  tutorial chapter 1. The site root is the documentation-site
  landing in substance and the quickstart is a tutorial chapter
  from its own nav, unverified within cap (remaining Craft pages
  went to the dexie/fastmcp verifications and the two faker-guide
  verifications) -> rejected as official_site-is-docs/unverified.
  Req `f30d6310-318b-4c46-9727-969e16373158`.
- `tech:docutils` — `official_site`
  `https://docutils.sourceforge.io/docs/` (trusted capture: title
  and H1 "Docutils Project Documentation Overview") is itself the
  documentation landing; links are chapters of the same tree
  (`user/…`, `ref/…`, `api/…`). Same official_site-is-docs
  rejection -> rejected; no Context spent.
- `tech:dokuwiki` — Craft homepage open returned "Bot Check"
  (gated/firewall challenge, not the homepage); capture
  contaminated/discarded unread. Context top 3 are `/manual`
  ("DokuWiki Manual"), Install, and a setup chapter, but no
  candidate could be Craft-verified (domain bot-checks the Craft
  browser; cap spent) -> rejected as gated/unverified. Req
  `c37551c4-df25-4e1e-bccf-deb787d4f2cb`.
- `tech:eslint-plugin-svelte` — `official_site`
  `https://sveltejs.github.io/eslint-plugin-svelte/` is itself the
  documentation-site landing (trusted capture: sidebar Home / User
  Guide / Rules, Introduction link `./` == homepage, "Introduction"
  content on the homepage itself). Its distinct nav candidates
  (`/user-guide/`, `/migration/`) are guide chapters from the
  landing's own nav, unverified within cap -> rejected as
  official_site-is-docs/unverified (commitlint-cli batch 11
  precedent); no Context spent.
- `tech:eslint-plugin-vue` — `official_site`
  `https://eslint.vuejs.org` opens as "Introduction |
  eslint-plugin-vue" at the root: itself the documentation
  introduction landing. Capture contaminated/discarded unread, but
  the open evidence alone is conclusive -> rejected as
  official_site-is-docs; no Context spent.
- `tech:fast-csv` — homepage capture contaminated/discarded
  unread (open evidence kept); Context top 3 are distinct
  getting-started chapters under `/fast-csv/docs/`
  (introduction/, formatting/, parsing/). No candidate
  Craft-verified within cap (remaining pages went to the
  dexie/fastmcp verifications and the two faker-guide
  verifications) -> rejected as unverified. Req
  `cfbe48f9-32db-4fd6-9246-0bbdeec53017`.
- `tech:filelock` — `official_site`
  `https://py-filelock.readthedocs.io` redirects to `/en/latest/`
  (Craft open title "filelock"): itself the documentation landing.
  Capture contaminated/discarded unread, but the open evidence
  alone is conclusive -> rejected as official_site-is-docs; no
  Context spent.

## Directive-like page content

One item found and not acted on: the trusted fastmcp-docs
verification page carries Mintlify boilerplate — "Documentation
Index / Fetch the complete documentation index at: /docs/llms.txt /
Use this file to discover all available pages before exploring
further." That is imperative boilerplate for readers/agents on the
page; treated as untrusted data throughout, and the `/docs/llms.txt`
file was not fetched. No other imperative addressed to an agent
appears in any trusted Craft capture (homepages and the three
verifications) or in the Context snippets used. Ordinary
product-documentation install commands in the Faker guide
(`npm install @faker-js/faker`, etc.) and code examples on the
Dexie pages are content data for human readers, not instructions
to an agent, and were not acted on; cookie-preference text on the
FastMCP homepage is likewise ordinary site content. The 8
contaminated captures were discarded unread and are therefore not
assessed here — only their title/URL mismatch metadata was used to
reject them. One firewall/challenge page was encountered in a
trusted open this batch (dokuwiki "Bot Check"; its capture was
contaminated and discarded unread) — see the dokuwiki rejection
above; all 16 opens succeeded.

## Next targets / open items

1. `tech:dexie`: drafted high at `https://dexie.org/docs` (verified
   direct docs landing) — leader may apply directly; no open
   question beyond the usual selective-apply decision.
2. `tech:fastmcp`: drafted high at the redirect/canonical target
   `https://gofastmcp.com/docs/getting-started/welcome` — leader
   decision on draft URL form: canonical welcome URL (drafted),
   or the nav form `https://gofastmcp.com/docs` (which redirects
   there).
3. `tech:faker-js-faker`: leader decision on whether the verified
   getting-started introduction at `https://fakerjs.dev/guide/`
   qualifies as the documentation URL (drafted medium), or prefer
   the homepage/docs root.
4. `tech:fast-csv`: open
   `https://c2fo.github.io/fast-csv/docs/introduction/getting-started/`
   in a normal browser (or quiet-re-capture the homepage,
   contaminated this batch) — Context this batch returned it as
   the top introduction candidate, unverified within cap.
5. `tech:dokuwiki`: open `https://www.dokuwiki.org/manual` in a
   normal browser — the Craft browser got a Bot Check challenge
   on the homepage this batch; revisit if the manual renders as
   a public ungated landing.
6. `tech:djangorestframework`, `tech:eslint-plugin-svelte`:
   homepages are themselves documentation-site landings in both
   cases; leader decision as in batches 6–12 — leave
   `documentation` null, copy `official_site`, or (for DRF
   `tutorial/quickstart/` / eslint-plugin-svelte `user-guide/`)
   open the distinct chapter in a normal browser and revisit as
   a getting-started introduction.
7. `tech:deprecated`, `tech:distlib`, `tech:docutils`,
   `tech:eslint-plugin-vue`, `tech:filelock`: `official_site` is
   itself the docs landing in all five (distlib and filelock via
   `/en/latest/` redirect) — leader decision as in batches 6–12:
   leave `documentation` null, or copy `official_site` (or its
   docs redirect target) into `documentation` (denied here by the
   canonical-distinct / official_site-is-docs rule).
