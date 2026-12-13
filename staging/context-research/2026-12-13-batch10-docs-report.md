# Context research batch 10 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-10.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages attempted** —
  8 × `web_site_open`+`web_site_capture` of each target's `official_site`,
  sequential per target (open then capture back to back, captured
  title/URL verified before trusting), extracted rendered-DOM links
  from `page.html` with shell node (tags stripped), plus 2 verification
  opens+captures of candidates (`crummy.com/software/BeautifulSoup/bs4/doc/`
  from Context — rendered clean as "Beautiful Soup Documentation —
  Beautiful Soup 4.14.3 documentation"; `protobufes.com/getting-started/`
  from the homepage Getting started nav link — rendered clean as
  "Getting started | Protobuf-ES" with matching canonical). Capture
  accounting: 8 trusted captures (arm-gnu, attrs, av, bird, blinker and
  bufbuild-protoc-gen-es homepages, and the 2 verifications),
  1 failed open (apl, HTTP 429, empty capture, no title/content), and
  1 contaminated capture discarded unread (beautifulsoup4 homepage
  captured an unrelated `zitadel.com/pricing` page — concurrent browser
  interference; only the open evidence, with correct title/URL, was
  kept, following the batch 6 docker-compose / batch 8 cs50 /
  batch 9 spiffe precedent). Browser closed at the end.
- Context.dev: **2/6 requests**, all sequential — 2 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback per
  target: apl (failed Craft open, 429) and beautifulsoup4 (contaminated
  homepage capture). No Context spent on arm-gnu, attrs, av or blinker
  (rejected on trusted Craft evidence), on bird (Craft Documentation
  candidate is a generic /docs root / unverified within cap, batch 9
  thealgorithms precedent), or on bufbuild-protoc-gen-es (accepted on a
  trusted Craft-nav link). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1091 missing documentation, 537 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–9 attempted slugs (accepted/applied:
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
teach-yourself-cs, thealgorithms, wmt, alembic). Every remaining
score>0 record missing documentation with an `official_site` is in
that excluded set, and records filled by the GitHub homepage lane are
excluded automatically by the current missing-documentation filter.
Next 8 ranked with `official_site` present — all score 0, tier thin,
id-ascending: `tech:apl`, `tech:arm-gnu`, `tech:attrs`, `tech:av`,
`tech:beautifulsoup4`, `tech:bird`, `tech:blinker`,
`tech:bufbuild-protoc-gen-es`. Rechecked in `generated/catalog.json`:
all 8 still `documentation: null`, none skipped as filled.

Acceptance mirrors batches 4–9: https on the official domain/subdomain
(or a distinct GitHub docs path; none found here), canonical !=
`official_site` and != `repository`, and the candidate verified by a
Craft open+capture as a docs landing/introduction; confidence high
only for a direct official docs landing/introduction; gated portals,
generic docs roots, `.md`/`.txt` agent-renderings, repo-root and
unverified candidates, and `official_site`-is-docs duplicates
(including homepage redirect-to-docs, batch 8 cifar-10 precedent)
rejected. Page content treated as untrusted data throughout (see
directive-like note below).

## Docs (8 targets)

### Accepted (2: 1 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:beautifulsoup4` | https://www.crummy.com/software/BeautifulSoup/bs4/doc/ | high — Craft homepage capture contaminated and discarded unread (unrelated zitadel.com/pricing; open evidence kept), so Context fallback; result #1 "Beautiful Soup Documentation — Beautiful Soup 4.14.3 documentation"; verification open+capture: same title/URL, H1 "Beautiful Soup Documentation", no canonical tag, ungated documentation document (Getting help / Quick Start / Installing sections). Direct official documentation landing/introduction. Distinct from `official_site` (`/bs4/doc/` path); no repository. Method context-search (Craft-verified). Req `9699acc5-c2e4-41b3-ac86-92bb320b316d`. |
| `tech:bufbuild-protoc-gen-es` | https://protobufes.com/getting-started/ | medium — trusted Craft homepage (canonical == `official_site`) has an explicit "Getting started" nav link to `/getting-started/`; verification open+capture: same title/URL, canonical matches, ungated getting-started content (Prerequisites / Create a project / Add a schema). Medium: a getting-started guide section, not a docs-root landing separate from the homepage (which carries the full guides/reference nav) — leader decide whether the introduction qualifies (batch 9 spiffe try-hub precedent). Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. |

### Rejected (6)

- `tech:apl` — Craft open of `https://www.gnu.org/software/apl/`
  failed (HTTP 429, empty capture, no title/content); Context on
  gnu.org returned the distinct manual path
  `https://www.gnu.org/software/apl/apl.html` ("GNU APL Reference
  Manual"), the homepage itself, and an `apl-intro.html` tour page.
  The manual candidate was not Craft-verified here (429 in the Craft
  browser; the 2 remaining Craft pages went to the beautifulsoup4 and
  bufbuild verifications) -> rejected as unverified. Leader may open
  `apl.html` in a normal browser and revisit.
  Req `f37f7cdf-ae7c-4142-ba54-82ca8895b559`.
- `tech:arm-gnu` — `official_site`
  `https://developer.arm.com/dev2/Tools%20and%20Software/GNU%20Toolchain`
  (redirects to `/tools-and-software/gnu-toolchain`, title "Arm GNU
  Toolchain") is itself the product landing; its documentation links
  are individual `support.arm.com/documentation/<id>/` articles
  (release notes, knowledge-base how-tos, EULAs), downloads and
  community threads, plus a generic `learn.arm.com` "Get started"
  link. No distinct docs landing/introduction; individual articles
  are chapters -> rejected; no Context spent (trusted Craft evidence).
- `tech:attrs` — `official_site` `https://www.attrs.org/` redirects
  to `https://www.attrs.org/en/stable/` (title "attrs 26.1.0
  documentation"): the homepage is itself the documentation landing
  in substance; its links are docs chapters/anchors (`api.html`,
  in-page `#getting-started`). Drafting the redirect target would
  duplicate `official_site` in substance (cifar-10/alembic
  precedent) -> rejected; no Context spent.
- `tech:av` — `official_site` `https://pyav.basswood.io` redirects
  to `/docs/stable/` (title "PyAV Documentation"): itself the docs
  landing in substance; links are docs chapters/sections. Same
  official_site-is-docs rejection -> rejected; no Context spent.
- `tech:bird` — homepage (canonical `https://bird.com`) has a
  "Documentation" link to the generic `/docs` root, "Quickstart
  guides" to `/docs/get-started/quickstarts`, and many
  product-specific Docs links (`/docs/guides/email/overview`, …).
  The `/docs` candidate is a generic root (rejected per batches
  6–9), the guide links are channel chapters, and the quickstart hub
  was not Craft-verified within cap (the 2 remaining pages went to
  the beautifulsoup4/bufbuild verifications) -> rejected as
  generic-root/unverified; no Context spent. Leader may open
  `bird.com/docs` or the quickstarts hub in a normal browser and
  revisit (cf. verified `/docs` draft, batch 7 tracer).
- `tech:blinker` — `official_site` `https://blinker.readthedocs.io`
  redirects to `/en/stable/` (canonical matches, title "Blinker
  Documentation"): itself the docs landing in substance; links are
  in-page anchors/sections of the same single-page docs. Same
  official_site-is-docs rejection -> rejected; no Context spent.

## Directive-like page content

None found. No imperative addressed to an agent appears in any trusted
Craft capture (homepages and the two verifications) or in the Context
snippets used. Ordinary product-documentation install steps (e.g.
`apt`/`pip`/`npm install` commands in the Beautiful Soup and
Protobuf-ES docs, reporting-bug guidance on the Arm page) and
descriptive AI-assistant/MCP mentions on the Bird homepage are content
data for human readers, not instructions to an agent, and were not
acted on. The contaminated beautifulsoup4 homepage capture (unrelated
zitadel.com/pricing, concurrent browser interference) was discarded
unread and is therefore not assessed here — only its open evidence
(title/URL) was used. The failed apl open (HTTP 429) contained no
target content.

## Next targets / open items

1. `tech:apl`: open `https://www.gnu.org/software/apl/apl.html` in a
   normal browser to confirm a public, ungated Reference Manual
   landing before applying it as a documentation draft — it was found
   by Context this batch but not Craft-verified (gnu.org returned 429
   in the Craft browser, and the Craft cap was spent on the
   beautifulsoup4/bufbuild verifications). The tour page
   `apl-intro.html` is an alternative introduction candidate.
2. `tech:bird`: leader may open `https://bird.com/docs` (generic root,
   rejected here) or `https://bird.com/docs/get-started/quickstarts`
   (unverified hub) in a normal browser and revisit — a verified
   product `/docs` landing was drafted high in batch 7 (tracer).
3. `tech:bufbuild-protoc-gen-es`: leader decision on whether the
   verified getting-started introduction at
   `https://protobufes.com/getting-started/` qualifies as the
   documentation URL (drafted medium), or prefer the homepage /
   guides root (the homepage itself carries the guides/reference nav
   and its canonical equals `official_site`).
4. `tech:attrs`, `tech:av`, `tech:blinker`: `official_site` redirects
   to the docs landing in all three (`/en/stable/`, `/docs/stable/`,
   `/en/stable/`) — leader decision as in batches 6–9: leave
   `documentation` null, or copy `official_site` (or its docs
   redirect target) into `documentation` (denied here by the
   canonical-distinct / official_site-is-docs rule). Note
   `tech:attrs`' recorded `repository` is a GitHub sponsors page
   (`github.com/sponsors/hynek`), which may itself want leader
   review on a separate lane.
5. `tech:arm-gnu`: leader decision as in batches 6–9: leave
   `documentation` null, or copy `official_site` into
   `documentation`; no distinct docs landing was found on the
   developer.arm.com landing (only individual support articles).
6. `tech:beautifulsoup4` homepage: its Craft capture was contaminated
   this batch (discarded unread), so its homepage nav links were
   never examined; the `/bs4/doc/` candidate is already verified
   clean via Context + Craft verification.
