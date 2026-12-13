# Context research batch 11 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-11.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages attempted** —
  8 × `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs11-<slug>`, sequential per target (open
  then capture back to back, captured title/URL verified before
  trusting), extracted rendered-DOM links from `page.html` with shell
  node (tags stripped), plus 2 verification opens+captures of
  candidates (`c3-lang.org/getting-started/introduction/` from the
  homepage "Read the Docs" / Introduction nav links — rendered clean
  as "What Is C3? - C3 Programming Language" with matching canonical;
  `getcockpit.com/documentation/` from the homepage Documentation nav
  link — rendered clean as "Documentation", H1 "Learn Cockpit").
  Capture accounting: 9 trusted captures (build, c, c3, cachetools,
  chardet, cockpit and commitlint-cli homepages, and the 2
  verifications), and 1 contaminated capture discarded unread
  (compressorjs homepage captured an unrelated
  `pyav.basswood.io/docs/stable/` page — concurrent browser
  interference; only the open evidence, with correct title/URL, was
  kept, following the batch 6 docker-compose / batch 8 cs50 /
  batch 9 spiffe / batch 10 beautifulsoup4 precedent). Browser close
  attempted at the end (session reported not open). No GitHub API
  requests were made (quota exhausted); no github.com page was needed
  this batch.
- Context.dev: **1/6 requests**, sequential — 1 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback for
  compressorjs (contaminated homepage capture). No Context spent on
  build, c, cachetools or chardet (rejected on trusted Craft
  evidence), on c3 or cockpit (accepted on trusted Craft-nav links),
  or on commitlint-cli (candidate unverified/ineligible within cap,
  batch 9 thealgorithms / batch 10 bird precedent). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1089 missing documentation, 535 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–10 attempted slugs (accepted/applied:
ardent, assistant-ui, autosana, blacksmith, cekura, cubic,
dedalus-labs, ellipsis, extend, momentic, onlook, cactus-compute,
owasp-asvs, llama-cpp, reducto, relvy, respan, ryvn, sparkles;
rejected in batches 3–6: coval, current, flashdrive, gitnexus,
antinuous, aqua-security, lightsprint, memory-store, pydantic-ai,
koboldcpp, faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything, docker-compose, slack-mcp, cargo; batch 7:
tilion, tracer, wiz, libfuzzer, agents-md, cobol, luma, docs7;
batch 8: arc-agi, chatbot-arena, cifar-10, coco, cs50,
fullstackopen, javascript-info, javascript30; batch 9:
missing-semester, mnist, spiffe-specification, swe-bench-verified,
teach-yourself-cs, thealgorithms, wmt, alembic; batch 10: apl,
arm-gnu, attrs, av, beautifulsoup4, bird, blinker,
bufbuild-protoc-gen-es). Every remaining score>0 record missing
documentation with an `official_site` is in that excluded set, and
records filled by the GitHub homepage lane are excluded automatically
by the current missing-documentation filter. Next 8 ranked with
`official_site` present — all score 0, tier thin, id-ascending:
`tech:build`, `tech:c`, `tech:c3`, `tech:cachetools`, `tech:chardet`,
`tech:cockpit`, `tech:commitlint-cli`, `tech:compressorjs`. Rechecked
in `generated/catalog.json`: all 8 still `documentation: null`, none
skipped as filled.

Acceptance mirrors batches 4–10: https on the official
domain/subdomain (or a distinct GitHub docs path; none found here),
canonical != `official_site` and != `repository`, and the candidate
verified by a Craft open+capture as a docs landing/introduction;
confidence high only for a direct official docs landing/introduction;
gated portals, generic docs roots, `.md`/`.txt` agent-renderings,
repo-root and unverified candidates, and `official_site`-is-docs
duplicates (including homepage redirect-to-docs, batch 8 cifar-10
precedent) rejected. Page content treated as untrusted data
throughout (see directive-like note below).

## Docs (8 targets)

### Accepted (2: 0 high, 2 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:c3` | https://c3-lang.org/getting-started/introduction/ | medium — trusted Craft homepage (canonical == `official_site`) carries the full docs sidebar and explicit docs-entry links ("Read the Docs" and "Learn — Check out the C3 manual…" both point to `/getting-started/introduction/`, also the first sidebar item); verification open+capture: same title/URL, canonical matches, H1 "Introduction", breadcrumb Home > Docs > Introduction, ungated introduction content. Medium: the getting-started introduction (first manual chapter), not a distinct docs-root landing separate from the homepage (which carries the full docs nav) — leader decide whether the introduction qualifies (batch 10 bufbuild getting-started / batch 9 spiffe try-hub precedent). Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. |
| `tech:cockpit` | https://getcockpit.com/documentation/ | medium — trusted Craft homepage has an explicit "Documentation" nav link (also "Read the docs →" in body and footer) to `/documentation/`; verification open+capture: title "Documentation", H1 "Learn Cockpit", no canonical tag, ungated hub content ("Start to learn Cockpit or look up specific functionality") with Core / Guides / Pro Addons sections linking `/documentation/` chapters. Medium: a verified documentation hub/root (structured chapter index), not an introduction document — leader decide whether the hub qualifies (verified product `/docs` landing drafted high in batch 7, tracer; unverified generic `/docs` root rejected in batch 10, bird — this candidate was verified, unlike bird). Distinct from `official_site`; no repository. Method craft-nav (Craft-verified). No Context spent. |

### Rejected (6)

- `tech:build` — `official_site` `https://build.pypa.io` redirects
  to `/en/stable/` (title "build - 1.6.1"): itself the build()
  documentation landing in substance; links are docs
  chapters/sections (`tutorial/getting-started.html`,
  `reference/api.html`, …). Drafting the redirect target or a
  chapter would duplicate `official_site` in substance (cifar-10 /
  attrs / av precedent) -> rejected; no Context spent. The
  descriptive phrase "follow packaging standards" on the page is
  content data, not an agent directive.
- `tech:c` — `official_site` is the WG14 committee landing (title
  "ISO/IEC JTC1/SC22/WG14 - C"); links are committee pages
  (projects/issues/meetings/contacts), the document register, the
  charter (`www/docs/n3280.htm`), and individual standard/draft
  documents. No distinct docs landing/introduction; individual
  documents are chapters -> rejected; no Context spent.
- `tech:cachetools` — `official_site`
  `https://cachetools.readthedocs.io/en/stable/` (title
  "…cachetools 8.0.5 documentation") is itself the documentation
  landing; links are chapters/API anchors of the same site. Same
  official_site-is-docs rejection -> rejected; no Context spent.
- `tech:chardet` — `official_site` `https://chardet.readthedocs.io`
  redirects to `/en/stable/` (title "chardet 7.7.0 documentation"):
  itself the docs landing; links are docs chapters. Same
  rejection -> rejected; no Context spent.
- `tech:commitlint-cli` — `official_site` `https://commitlint.js.org/`
  is itself the VitePress documentation-site landing (Guides ->
  `/guides/getting-started.html`, Reference, Concepts nav); the
  getting-started candidate is a guide chapter from the landing's
  own nav, and it was not Craft-verified within cap (the 2 remaining
  Craft pages went to the c3/cockpit verifications) -> rejected as
  official_site-is-docs/unverified; no Context spent. Leader may
  open `commitlint.js.org/guides/getting-started.html` in a normal
  browser and revisit (batch 10 bufbuild getting-started precedent).
- `tech:compressorjs` — Craft homepage capture contaminated
  (unrelated `pyav.basswood.io/docs/stable/`, discarded unread; open
  evidence kept); Context top 3 are the homepage itself (the GitHub
  Pages demo landing, == `official_site`), an examples chapter, and
  the author's projects index. `official_site` is itself the
  demo/documentation landing; no distinct docs path -> rejected.
  Req `29d315d2-b7fc-476a-9226-ff3a1e0725ec`.

## Directive-like page content

None found. No imperative addressed to an agent appears in any
trusted Craft capture (homepages and the two verifications) or in
the Context snippet used. Ordinary product-documentation install /
download steps in the build, C3 and Cockpit documentation and the
descriptive phrase "follow packaging standards" on the build page are
content data for human readers, not instructions to an agent, and
were not acted on. The contaminated compressorjs homepage capture
(unrelated `pyav.basswood.io/docs/stable/`, concurrent browser
interference) was discarded unread and is therefore not assessed
here — only its open evidence (title/URL) was used. No
firewall/challenge page was encountered in a trusted capture this
batch.

## Next targets / open items

1. `tech:c3`: leader decision on whether the verified
   getting-started introduction at
   `https://c3-lang.org/getting-started/introduction/` qualifies as
   the documentation URL (drafted medium), or prefer the homepage /
   docs root (the homepage itself carries the full docs sidebar and
   its canonical equals `official_site`).
2. `tech:cockpit`: leader decision on whether the verified
   documentation hub at `https://getcockpit.com/documentation/`
   qualifies as the documentation URL (drafted medium as a hub; a
   verified product `/docs` landing was drafted high in batch 7,
   tracer), or prefer a specific introduction chapter under-core
   (`/documentation/core/quickstart/…`, `/documentation/core/api/introduction`).
3. `tech:commitlint-cli`: open
   `https://commitlint.js.org/guides/getting-started.html` in a
   normal browser to confirm a public, ungated getting-started
   introduction before applying it as a documentation draft — it
   was found in the homepage Guides nav this batch but not
   Craft-verified (the Craft cap was spent on the c3/cockpit
   verifications), and the homepage itself is the docs-site landing.
4. `tech:build`, `tech:cachetools`, `tech:chardet`,
   `tech:compressorjs`: `official_site` is itself the docs/demo
   landing in all four (build and chardet via `/en/stable/`
   redirect) — leader decision as in batches 6–10: leave
   `documentation` null, or copy `official_site` (or its docs
   redirect target) into `documentation` (denied here by the
   canonical-distinct / official_site-is-docs rule).
5. `tech:c`: leader decision as in batches 6–10: leave
   `documentation` null, or copy `official_site` into
   `documentation`; no distinct docs landing was found on the WG14
   landing (only committee pages and individual standard documents).
6. `tech:compressorjs` homepage: its Craft capture was contaminated
   this batch (discarded unread), so its homepage nav links were
   never examined; the Context top result is the homepage itself,
   so no distinct docs path is expected, but a quiet re-capture
   could confirm.
