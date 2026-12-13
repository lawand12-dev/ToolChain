# Context research batch 15 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-15.json`.

## Budget

- Craft Anything (rendered browser): **20/20 pages attempted** —
  16 × `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs15-<slug>`, sequential per target (open
  then capture back to back in the same script, captured title/URL
  verified before trusting), extracted rendered-DOM links from
  `page.html` on trusted captures only, plus 4 verification attempts
  (interactjs `/docs/` from the trusted interactjs homepage
  Guide/Documentation nav — capture contaminated; i18next
  `/introduction` from the trusted i18next homepage Docs nav —
  rendered clean as "Introduction | i18next documentation" with
  matching canonical; coval `docs.coval.ai/welcome` from the Context
  fallback — rendered clean as "Welcome to Coval - Coval
  Documentation" with matching canonical; html2canvas
  `/getting-started.html` from the Context fallback — rendered clean
  as "Getting Started | html2canvas" with matching canonical).
  Browser toolset was already enabled (no `enable_toolset` call
  needed). Capture accounting: 12 trusted captures (he, howler,
  hpack, htmlhint, hunyuan, i18next, interactjs and invoke homepages,
  js-joda-core homepage, i18next-introduction, coval-welcome and
  html2canvas-getting-started verifications), and 8 contaminated
  captures discarded unread (coval, hatchling, html2canvas,
  hyperframe, isomorphic-git, itsdangerous and joserfc homepages,
  plus the interactjs-docs verification — each recorded an unrelated
  page from concurrent browser interference by other lanes sharing
  the session: cypress `package.json` ×2, Vectara pricing, Octopus
  Deploy pricing, lottie react-native, MarkupSafe documentation,
  pytorch `setup.py`, semgrep release; only the open evidence was
  kept, following the batch 6 docker-compose / batch 8 cs50 /
  batch 12 confluence / batch 14 gedit precedent). Browser closed
  at the end (`closed: true`). No GitHub API requests were made;
  no github.com page was opened as a candidate this batch (he's
  `official_site` itself redirects to the repository root, and
  howler's Docs link is a repository-root anchor — both would
  duplicate the repository canonical in any case).
- Context.dev: **3/6 requests**, sequential — 3 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback
  each for isomorphic-git, html2canvas and coval (contaminated
  homepage captures). No usage/limit error (no stop triggered);
  the 3 unused requests were not spent because no further eligible
  target had a Craft page left to verify a candidate. No Context
  spent on interactjs or htmlhint (trusted Craft-nav candidates
  found), on hunyuan (trusted homepage examined, no Docs nav link;
  no verification page remained for a Tencent-wide candidate), or
  on hatchling, hpack, hyperframe, invoke, itsdangerous, joserfc
  or js-joda-core (rejected on trusted Craft open/capture evidence:
  official_site-is-docs), or on he/howler (rejected on trusted Craft
  captures: repository-root). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1081 missing documentation, 527 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/collections.json`,
`generated/indexes/playbooks.json` and `evals/tasks.jsonl`,
`rankTargets` tie-breaks: score desc, collections/playbooks/evals
desc, tier asc, id asc; replica of
`packages/catalog-core/src/perfect.ts`). Excluded attempted
batches 3–14 ids read from their draft files (101 unique ids —
lists in the JSON `method` field). Records filled by earlier lanes
(including the GitHub homepage lane) are excluded automatically by
the current missing-documentation filter. Per brief, **`tech:coval`
is included**: its only prior attempt was batch 2 (Context-only,
gated `docs.coval.dev` login redirects → rejected), not batches
3–14, so this batch is its Craft-first retry (the public
`docs.coval.ai/welcome` verified clean this batch; see below).
Next 16 ranked with `official_site` present: `tech:coval` (score 3,
collections 1), then all score 0, tier thin, id-ascending:
`tech:hatchling`, `tech:he`, `tech:howler`, `tech:hpack`,
`tech:html2canvas`, `tech:htmlhint`, `tech:hunyuan`,
`tech:hyperframe`, `tech:i18next`, `tech:interactjs`, `tech:invoke`,
`tech:isomorphic-git`, `tech:itsdangerous`, `tech:joserfc`,
`tech:js-joda-core`. Rechecked in `generated/catalog.json` at
selection: all 16 still `documentation: null`, none skipped as
filled.

Acceptance mirrors batches 4–14: https on the official
domain/subdomain (or a distinct GitHub docs path via Craft-rendered
github pages; none found here), canonical != `official_site` and
!= `repository`, and the candidate verified by a Craft
open+capture as a docs landing/introduction; confidence high only
for a direct official docs landing/introduction; gated/firewalled
portals, generic vendor/org hubs absent a product-specific verified
landing, `.md`/`.txt` agent-renderings, repo-root and unverified
candidates, and `official_site`-is-docs duplicates (including
homepage-is-docs-introduction, batch 11 build/commitlint-cli and
batch 14 flatpickr precedents) rejected. Page content treated as
untrusted data throughout (see directive-like note below).

## Docs (16 targets)

### Accepted (3: 2 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:coval` | https://docs.coval.ai/welcome | high — Craft homepage open (official_site `https://coval.dev` → `https://www.coval.ai/`, "Voice AI Testing & Evaluation Platform \| Coval") capture contaminated/discarded (open evidence kept), so Context fallback; top results are now public `docs.coval.ai` pages (batch 2's gated `docs.coval.dev` login redirects no longer appear), result #3 the welcome page; verification open+capture: same title/URL, canonical matches, H1 "Welcome to Coval", ungated welcome content (Why Coval / The Continuous Quality Loop / Get started) under the full Documentation Index sidebar. High: direct docs-subdomain welcome/introduction landing, distinct from `official_site`; no repository. Method context-search (Craft-verified). Req `9511155e-2eda-410e-a1d5-90b48c68437a`. Prior attempt batch 2 only — included per the batches 3–14 exclusion. |
| `tech:i18next` | https://www.i18next.com/introduction | high — trusted Craft homepage (marketing hero H1 "Your site or app in more languages…", "Start in the docs" section; canonical = homepage) has a header "Docs" nav link -> `/introduction` (hero "Get started" -> `/overview/getting-started`); verification open+capture: title "Introduction \| i18next documentation", canonical `https://www.i18next.com/introduction`, H1 "Introduction", ungated introduction prose under the full docs sidebar. High: direct official docs introduction landing distinct from the marketing homepage. Distinct from `official_site` and the GitHub repository. Method craft-nav (Craft-verified). No Context spent. Directive-like agent-prompt text on the page not acted on (see below). |
| `tech:html2canvas` | https://html2canvas.hertzen.com/getting-started.html | medium — Craft homepage capture contaminated/discarded (open evidence "html2canvas - Screenshots with JavaScript" kept), so Context fallback; top results the getting-started pages (`/getting-started/`, `/getting-started.html`), then the homepage; verification open+capture of the https `.html` form: same title/URL, canonical matches, H1 "html2canvas", ungated Installing (npm)/Usage content linking `/configuration/`. Medium: a getting-started introduction (first docs chapter), not a distinct docs-root landing separate from the homepage — leader decide (batch 12 cspell / batch 14 gunicorn precedent). Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `ef8220f6-eeb5-4a2b-8269-9a03402d42f0`. |

### Rejected (13)

- `tech:hatchling` — `official_site` `https://hatch.pypa.io/latest/`
  is itself the documentation-site landing (Craft open title
  "Hatch - Hatch" at that `/latest/` URL on the docs host; capture
  contaminated/discarded, open evidence conclusive) -> rejected as
  official_site-is-docs (databricks-sdk batch-12 / distlib batch-13
  precedent). No Context spent. Repository
  `https://github.com/pypa/hatch`.
- `tech:he` — `official_site` `https://mths.be/he` redirects to
  `https://github.com/mathiasbynens/he` (trusted capture: GitHub
  repository root). The only "Documentation" links in the trusted
  capture are GitHub chrome to `docs.github.com` (generic vendor
  hub) -> rejected as repo-root-duplicate/generic-hub (ghidra
  batch-14 precedent). No Context spent.
- `tech:howler` — trusted homepage's single "Docs" link ->
  `https://github.com/goldfire/howler.js#documentation`, a README
  anchor on the repository root (11 links total on the page) ->
  rejected as repo-root-duplicate; drafting it would duplicate the
  repository canonical `https://github.com/goldfire/howler` in
  substance. No Context spent (Craft found the docs link, so the
  fallback condition does not apply).
- `tech:hpack` — `official_site` `https://python-hyper.org/`
  redirects to `/en/latest/` (trusted capture: title "python-hyper:
  Low-Level HTTP-related Libraries for Python — hyper 1.0.0
  documentation"): itself the documentation landing, and a shared
  hyper hub rather than an hpack-specific landing -> rejected as
  official_site-is-docs/generic-hub. No Context spent. Shares the
  site with `tech:hyperframe` (same open evidence) — leader
  decision applies once to both.
- `tech:htmlhint` — `official_site` `https://htmlhint.com/` is
  itself the documentation-site root (trusted capture: canonical
  == `official_site`, H1 "HTMLHint", page opens with the full docs
  sidebar — Getting Started, Configuration, Usage, CLI, Options,
  Rules… — around a short hero). `/getting-started/` is the first
  chapter of that same site -> rejected as official_site-is-docs
  (flatpickr batch-14 precedent; contrast gunicorn batch-14, whose
  homepage was a marketing landing with no docs sidebar/content of
  its own). No Context spent; no verification page spent on the
  chapter. Repository `https://github.com/htmlhint/HTMLHint`.
- `tech:hunyuan` — trusted homepage (腾讯混元 marketing/research
  landing, nav 模型/研究/产品/Gallery/Co-design/International)
  examined: no Docs/Documentation nav link in its rendered links
  (only a 腾讯文档 co-design case story, a different Tencent
  product) -> rejected as unverified/generic-hub. No Context spent
  (the 3 requests and 4 remaining Craft pages went to
  isomorphic-git/html2canvas/coval and the
  interactjs/i18next/coval/html2canvas verifications); any Tencent
  Cloud API-docs candidate would need a verified product-specific
  landing. No repository on the record.
- `tech:hyperframe` — same shared site/open evidence as
  `tech:hpack` (`python-hyper.org` → `/en/latest/` documentation
  landing); this target's capture contaminated/discarded (Octopus
  Deploy pricing), open evidence alone conclusive -> rejected as
  official_site-is-docs/generic-hub. No Context spent. Repository
  `https://github.com/python-hyper/hyperframe`.
- `tech:interactjs` — trusted homepage "Guide"/"Documentation" nav
  -> `https://interactjs.io/docs/` (distinct path); verification
  open returned that exact URL (title unchanged from the homepage)
  but the capture was contaminated/discarded (semgrep GitHub
  release) and no second attempt fit within the 20-page cap ->
  rejected as unverified despite promising open evidence (gedit
  batch-14 precedent). No Context spent. Leader may quiet-verify
  `https://interactjs.io/docs/` in a normal browser and revisit.
- `tech:invoke` — `official_site` `https://docs.pyinvoke.org`
  redirects to `/en/stable/` (trusted capture: "Welcome to Invoke's
  documentation!") — itself the documentation landing (docs
  subdomain; `getting-started.html` is a chapter of the same tree)
  -> rejected as official_site-is-docs. No Context spent.
  Repository `https://github.com/pyinvoke/invoke`.
- `tech:isomorphic-git` — homepage capture contaminated/discarded
  (open evidence kept); Context top 3 are a version-pinned
  quickstart (`/docs/en/0.74.0/quickstart`), the homepage itself at
  `/en/`, and a bundler-specific quickstart
  (`/docs/en/quickstart-with-bundlers`) — the homepage appears to
  be the introduction/docs landing in substance and the top hit is
  version-pinned (stale-prone), no candidate Craft-verified within
  cap (remaining pages went to the four verifications) -> rejected
  as official_site-is-docs/unverified. Req
  `da3faeb5-5ecf-48e1-8fea-d09edc77cfd9`. Repository
  `https://github.com/isomorphic-git/isomorphic-git`.
- `tech:itsdangerous` — `official_site` redirects to
  `/en/stable/` (Craft open title "ItsDangerous — ItsDangerous
  Documentation (2.2.x)"): itself the documentation landing;
  capture contaminated/discarded (MarkupSafe docs from another
  lane), open evidence conclusive -> rejected as
  official_site-is-docs. No Context spent. Repository
  `https://github.com/pallets/itsdangerous`.
- `tech:joserfc` — `official_site` `https://jose.authlib.org/`
  redirects to `/en/` (Craft open title "joserfc" — the
  documentation-tree root on the joserfc docs host); capture
  contaminated/discarded (pytorch `setup.py`), open evidence
  conclusive -> rejected as official_site-is-docs (distlib
  batch-13 `/en/latest/` precedent). No Context spent. Repository
  `https://github.com/sponsors/authlib` (per catalog).
- `tech:js-joda-core` — `official_site`
  `https://js-joda.github.io/js-joda/` is itself the manual landing
  (trusted capture: title "Manual | js-joda", full manual nav tree
  — Home/Reference/Getting started/Usage/Packages/LocalDate… —
  and the Introduction prose on the homepage itself; H1 "Immutable
  date and time library for JavaScript") -> rejected as
  official_site-is-docs (flatpickr batch-14 precedent);
  `manual/getting-started.html` etc. are chapters of the same
  manual. No Context spent. Repository
  `https://github.com/js-joda/js-joda`.

## Directive-like page content

Two items found and not acted on. (1) The trusted i18next
introduction page carries an agent-addressed prompt block — "Set up
i18next with your coding agent / Paste this prompt into Claude
Code, Cursor, Codex, GitHub Copilot, Gemini CLI or any agent that
can run terminal commands: … Localize this app with i18next. Run
`npx i18next-cli localize --print-agent-prompt` and follow the
steps it prints, in order, checking each one before the next" —
plus "Copy page for your agent" / "With your agent" / "AI coding
agents" labels. That is imperative text addressed to a reader/agent
on the page; treated as untrusted data throughout, and no prompt
was copied or run (batch 12 cspell "Coding Agents" nav-label /
batch 14 fullcalendar "Agent Guide" precedents). (2) The trusted
coval welcome page carries Mintlify boilerplate — "Documentation
Index / Fetch the complete documentation index at: /llms.txt / Use
this file to discover all available pages before exploring
further." Treated as untrusted data throughout; the `/llms.txt`
file was not fetched (batch 13 fastmcp precedent). No other
imperative addressed to an agent appears in any trusted Craft
capture (homepages and the three verifications) or in the Context
snippets used. Ordinary product-documentation install/usage steps
in the html2canvas getting-started page (`npm install html2canvas`,
import/call examples) are content data for human readers, not
instructions to an agent, and were not acted on. The 8 contaminated
captures were discarded unread and are therefore not assessed
here — only their title/URL mismatch metadata was used to reject
them. No firewall/challenge page was encountered in a trusted
capture this batch (open failures: none; all 20 opens succeeded).

## Next targets / open items

1. `tech:coval`: drafted high at `https://docs.coval.ai/welcome`
   (verified public docs-subdomain welcome; batch 2's gated
   `docs.coval.dev` login redirects no longer appear in search and
   the docs subdomain renders ungated) — leader may apply directly.
   Note this record's only prior attempt was batch 2, outside the
   batches 3–14 exclusion applied here — flagging in case the
   leader's intent was to exclude batch 2 attempts as well.
2. `tech:i18next`: drafted high at `https://www.i18next.com/introduction`
   (verified direct docs introduction) — leader may apply directly;
   no open question beyond the usual selective-apply decision
   (the page's agent-prompt block, above, was ignored).
3. `tech:html2canvas`: leader decision on whether the verified
   getting-started introduction at
   `https://html2canvas.hertzen.com/getting-started.html` qualifies
   (drafted medium), or prefer the homepage/docs root. The Context
   top hit was the http `/getting-started/` form; the https
   `.html` form was verified with matching canonical.
4. `tech:interactjs`: quiet re-verify `https://interactjs.io/docs/`
   in a normal browser — trusted nav link found and the verification
   open returned the exact candidate URL, but the verification
   capture was contaminated this batch.
5. `tech:isomorphic-git`, `tech:hunyuan`: quiet re-captures in a
   normal browser (isomorphic-git homepage capture contaminated;
   Context returned a version-pinned quickstart and the homepage
   itself; hunyuan homepage examined with no Docs nav link — look
   for a developer/API-docs entry and verify any product-specific
   landing, not the generic Tencent hub).
6. `tech:htmlhint`: homepage is the documentation-site root;
   leader decision as in batches 6–14 — leave `documentation` null,
   copy `official_site`, or open `/getting-started/` in a normal
   browser and revisit as a getting-started introduction.
7. `tech:hatchling`, `tech:invoke`, `tech:itsdangerous`,
   `tech:joserfc`, `tech:js-joda-core`, `tech:hpack` +
   `tech:hyperframe` (shared site, decide once): `official_site`
   is itself the docs/manual landing in all cases (`/latest/`,
   `/en/stable/`, `/en/` redirects) — leader decision as in batches
   6–14: leave `documentation` null, or copy `official_site` (or
   its docs redirect target) into `documentation` (denied here by
   the canonical-distinct / official_site-is-docs rule).
8. `tech:he`, `tech:howler`: `official_site` redirects to / links
   to the repository root (he → GitHub repo root; howler Docs →
   repo-root `#documentation` anchor) — a distinct repo docs path
   would need rendered verification in a later batch; otherwise
   the README is the de facto documentation (leader copy decision
   only, denied here by the canonical-distinct / repo-root rule).
