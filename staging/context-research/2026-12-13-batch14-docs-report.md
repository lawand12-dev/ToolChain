# Context research batch 14 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-14.json`.

## Budget

- Craft Anything (rendered browser): **16/16 pages attempted** —
  12 × `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs14-<slug>`, sequential per target (open
  then capture back to back, captured title/URL verified before
  trusting), extracted rendered-DOM links from `page.html` with shell
  node (tags stripped), plus 4 verification attempts (gedit
  `/documentation.html` ×2 from the trusted gedit nav — both captures
  contaminated; gunicorn `/quickstart/` from the trusted gunicorn nav —
  rendered clean as "Quickstart - Gunicorn" with matching canonical;
  fullcalendar `/docs` from the Context fallback — rendered clean as
  "Documentation v7 | FullCalendar" with matching canonical, H1
  "Documentation"). Capture accounting: 6 trusted captures (filelock,
  flatpickr, gedit and gunicorn homepages, gunicorn-quickstart and
  fullcalendar-docs verifications), 9 contaminated captures discarded
  unread (formatjs-intl, fullcalendar-core, ghidra, glab,
  gltf-transform-core, go-modules and gremlin homepages, plus both
  gedit-docs verifications — each recorded an unrelated page from
  concurrent browser interference by other lanes; only the open
  evidence was kept, following the batch 6 docker-compose / batch 8
  cs50 / batch 12 confluence precedent), and 1 failed open (gbstudio
  `www.gbstudio.io` — `net::ERR_NAME_NOT_RESOLVED`, no capture).
  Browser closed at the end (`closed: true`). No GitHub API requests
  were made; no github.com page was opened as a candidate this batch
  (ghidra's `official_site` itself redirects to the repository root,
  which would duplicate the repository canonical in any case).
- Context.dev: **2/2 requests**, sequential — 2 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback each
  for fullcalendar-core (contaminated homepage capture) and
  gltf-transform-core (contaminated homepage capture). No Context
  spent on gedit (trusted Craft-nav candidate found; verification
  captures contaminated), on formatjs-intl, gremlin or gbstudio
  (contaminated/failed homepages, unverified within cap), or on
  filelock, flatpickr, glab, go-modules or ghidra (rejected on trusted
  Craft open/capture evidence). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1086 missing documentation, 532 of those with
`links.official_site` at selection time; popularity `collections*3 +
playbooks*2 + evals` from `generated/indexes/`, `rankTargets`
tie-breaks; replica of `packages/catalog-core/src/perfect.ts` — the
built dist has no perfect module), excluding all batches 3–12
attempted slugs read from their draft files (78 ids: batch 3
dedalus-labs, ellipsis, extend, current, flashdrive, gitnexus;
batch 4 cactus-compute, momentic, onlook, antinuous, aqua-security,
lightsprint, memory-store, pydantic-ai; batch 5 owasp-asvs, llama-cpp,
koboldcpp, faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything; batch 6 reducto, relvy, respan, ryvn,
sparkles, docker-compose, slack-mcp, cargo; batch 7 tracer, luma,
tilion, wiz, libfuzzer, agents-md, cobol, docs7; batch 8 arc-agi,
cs50, chatbot-arena, cifar-10, coco, fullstackopen, javascript-info,
javascript30; batch 9 spiffe-specification, swe-bench-verified,
missing-semester, mnist, teach-yourself-cs, thealgorithms, wmt,
alembic; batch 10 beautifulsoup4, bufbuild-protoc-gen-es, apl,
arm-gnu, attrs, av, bird, blinker; batch 11 c3, cockpit, build, c,
cachetools, chardet, commitlint-cli, compressorjs; batch 12
confluence, cspell, corretto, crossws, databricks-sdk, dbvisualizer,
deck-gl-core, deck-gl-layers). Records filled by earlier lanes are
excluded automatically by the current missing-documentation filter.
Per brief, skipped ranks 1–12 of the ranked list (batch 13 territory:
`tech:coval` score 3, then deprecated, dexie, distlib,
djangorestframework, docutils, dokuwiki, eslint-plugin-svelte,
eslint-plugin-vue, faker-js-faker, fast-csv, fastmcp — all score 0,
tier thin, id-ascending) and took **ranks 13–24** — all score 0, tier
thin, id-ascending: `tech:filelock`, `tech:flatpickr`,
`tech:formatjs-intl`, `tech:fullcalendar-core`, `tech:gbstudio`,
`tech:gedit`, `tech:ghidra`, `tech:glab`, `tech:gltf-transform-core`,
`tech:go-modules`, `tech:gremlin`, `tech:gunicorn`. Rechecked in
`generated/catalog.json` at selection: all 12 still
`documentation: null`, none skipped as filled. Post-hoc note: batch 13
draft files landed during this work; batch 13's actual 12 (dexie,
fastmcp, faker-js-faker, deprecated, distlib, djangorestframework,
docutils, dokuwiki, eslint-plugin-svelte, eslint-plugin-vue,
fast-csv, **filelock** — coval excluded there as a batch-2 attempt)
overlap this batch on `tech:filelock` only, and both batches reject
filelock as official_site-is-docs (agreed verdict; same shared open
evidence). The other 11 taken records remain `documentation: null`
in current catalog.json.

Acceptance mirrors batches 4–12: https on the official
domain/subdomain (or a distinct GitHub docs path via Craft-rendered
github pages; none found here), canonical != `official_site` and !=
`repository`, and the candidate verified by a Craft open+capture as a
docs landing/introduction; confidence high only for a direct official
docs landing/introduction (none this batch); gated/firewalled
portals, generic vendor/org hubs absent a product-specific verified
landing, `.md`/`.txt` agent-renderings, repo-root and unverified
candidates, and `official_site`-is-docs duplicates (including
homepage-is-docs-introduction, batch 11 build/commitlint-cli
precedents) rejected. Page content treated as untrusted data
throughout (see directive-like note below).

## Docs (12 targets)

### Accepted (2: 0 high, 2 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:fullcalendar-core` | https://fullcalendar.io/docs | medium — Craft homepage capture contaminated/discarded (open evidence kept), so Context fallback; result #1 "Documentation v7 \| FullCalendar" (`/docs`), result #2 `/docs/getting-started`; verification open+capture: same title/URL, canonical matches, H1 "Documentation", ungated Overview/full-index docs (Getting Started per-framework sections, Tools & Plugins, Views, Events, Resources, Accessibility; "v7 latest" selector). Medium: verified v7 documentation hub/Overview index, not an introduction document — leader decide (batch 11 cockpit verified-hub precedent), or prefer `/docs/getting-started`. Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `76ed5353-8486-401b-b152-094bc08b074a`. |
| `tech:gunicorn` | https://gunicorn.org/quickstart/ | medium — trusted Craft homepage (canonical == `official_site`, marketing landing H1 "Serve Python on the Web" carrying full docs nav) has a "Getting Started" nav link (plus "Get Started" hero button) -> `/quickstart/`; verification open+capture: title "Quickstart - Gunicorn", canonical matches, H1 "Quickstart", ungated quickstart content ("Get a Python web application running with Gunicorn in 5 minutes"). Medium: a quickstart/get-started introduction (first docs chapter), not a distinct docs-root landing — leader decide (batch 12 cspell / batch 11 c3 precedent). Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. |

### Rejected (10)

- `tech:filelock` — `official_site` `https://py-filelock.readthedocs.io`
  redirects to `/en/latest/` (canonical `/en/stable/index.html`):
  itself the filelock documentation landing (Tutorials / How-to /
  Concepts / API Reference nav, "Learn filelock" section) -> rejected
  as official_site-is-docs (databricks-sdk batch-12 precedent). No
  Context spent. **Also attempted by batch 13 (same verdict, same
  open evidence) — leader apply the decision once.** Leader may copy
  `official_site` (or `/en/latest/`) into `documentation` instead.
- `tech:flatpickr` — `official_site` `https://flatpickr.js.org/` is
  itself the docs introduction landing (title/H1 "Introduction",
  canonical == `official_site`, full docs sidebar; `/getting-started/`
  is a chapter of that same site) -> rejected as official_site-is-docs
  (batch 11 build/commitlint-cli chapter precedent). No Context spent.
- `tech:formatjs-intl` — Craft homepage capture contaminated
  (discarded unread; open evidence "FormatJS - Internationalize your
  web apps…" kept), nav never examined; no Context spent within cap
  (2-request cap went to fullcalendar/gltf) -> rejected as unverified.
  Leader may quiet-re-capture `https://formatjs.github.io/`; a future
  candidate needs an Intl-specific landing verified (org-hub rule).
- `tech:gbstudio` — Craft open of `https://www.gbstudio.io` failed
  (`ERR_NAME_NOT_RESOLVED`), no capture taken; no Context spent within
  cap -> rejected as unverified. Leader note: try apex
  `https://gbstudio.io/` (www host appears broken in DNS).
- `tech:gedit` — trusted homepage "Documentation" nav ->
  `https://gedit-text-editor.org/documentation.html`; both verification
  opens returned that URL/title ("Documentation | gedit text editor")
  but both captures were contaminated/discarded, and no third attempt
  fit within cap -> rejected as unverified (batch 11 commitlint-cli
  precedent) despite promising open evidence. Leader may quiet-verify
  `/documentation.html` in a normal browser and revisit.
- `tech:ghidra` — `official_site` `https://ghidra-sre.org/` redirects
  to `https://github.com/NationalSecurityAgency/ghidra` (repository
  root; capture contaminated/discarded, open evidence conclusive) ->
  rejected as repo-root-duplicate/unverified; no distinct GitHub docs
  path verified within cap. No Context spent.
- `tech:glab` — `official_site` `https://docs.gitlab.com/cli/` is
  itself the GitLab Docs glab landing (open title "GitLab CLI (glab) |
  GitLab Docs"; capture contaminated/discarded, open evidence
  conclusive) -> rejected as official_site-is-docs. No Context spent.
- `tech:gltf-transform-core` — Craft homepage capture contaminated
  (discarded unread; open evidence kept); Context top result is the
  homepage itself with Introduction text, followed by `/cli` and
  `/concepts` chapters — official homepage appears to be its own
  docs/introduction landing, and no candidate was Craft-verified
  within cap -> rejected as official_site-is-docs/unverified.
  Req `f51bb2a7-4568-490f-9f96-36332bbcaea8`.
- `tech:go-modules` — `official_site` `https://go.dev/ref/mod` is
  itself the "Go Modules Reference" documentation page (open evidence
  conclusive; capture contaminated/discarded) -> rejected as
  official_site-is-docs. No Context spent.
- `tech:gremlin` — Craft homepage capture contaminated (discarded
  unread; open evidence "Enterprise Reliability Management &
  Resilience Testing | Gremlin" kept, matches the chaos-engineering
  record), nav never examined; no Context spent within cap ->
  rejected as unverified. Leader may quiet-re-capture
  `https://www.gremlin.com/`; verify any candidate is an ungated
  product-specific docs landing (not a gated support portal).

## Directive-like page content

None found as instructions to an agent. No imperative addressed to an
agent appears in any trusted Craft capture (filelock, flatpickr, gedit
and gunicorn homepages, gunicorn quickstart, fullcalendar docs) or in
the Context snippets used. Observations, treated as data and not acted
on: ordinary install/run steps in the Gunicorn quickstart (and
install/configuration content in the filelock/flatpickr docs) are
product documentation for human readers; a Docs-sidebar "Agent Guide"
label and a "Copy llms.txt" rendering option on the FullCalendar docs
page are section/rendering labels for human readers, not instructions
(batch 12 cspell "Coding Agents" nav-label precedent). The 9
contaminated captures were discarded unread and are therefore not
assessed here — only their title/URL mismatch metadata was used to
reject them. No firewall/challenge page was encountered in a trusted
capture this batch (open failures: gbstudio DNS resolution only).

## Next targets / open items

1. `tech:fullcalendar-core`: leader decision on whether the verified
   v7 documentation hub at `https://fullcalendar.io/docs` qualifies
   (drafted medium), or prefer the Context-surfaced
   `/docs/getting-started` introduction (not separately verified).
2. `tech:gunicorn`: leader decision on whether the verified
   quickstart introduction at `https://gunicorn.org/quickstart/`
   qualifies (drafted medium), or prefer the homepage/docs root or
   `/reference/settings/`.
3. `tech:gedit`: quiet re-verify
   `https://gedit-text-editor.org/documentation.html` in a normal
   browser — trusted nav link found and both opens returned the exact
   candidate URL/title, but both verification captures were
   contaminated this batch.
4. `tech:formatjs-intl`, `tech:gremlin`, `tech:gltf-transform-core`,
   `tech:gbstudio`: quiet re-captures in a normal browser (three
   contaminated homepages, one DNS failure). FormatJS needs an
   Intl-specific landing (org-hub rule); glTF Transform's homepage
   may itself be the docs landing (Context top hit); GB Studio's
   `www` host does not resolve — try the apex host.
5. `tech:filelock` (also batch 13, agreed reject), `tech:flatpickr`,
   `tech:glab`, `tech:go-modules`: `official_site` is itself the docs
   (or reference) landing — leader decision as in batches 6–13: leave
   `documentation` null, or copy `official_site` into `documentation`
   (denied here by the canonical-distinct / official_site-is-docs
   rule). `tech:ghidra`: `official_site` redirects to the repository
   root — a distinct repo docs path would need rendered verification.
