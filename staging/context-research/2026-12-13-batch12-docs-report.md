# Context research batch 12 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-12.json`.

## Budget

- Craft Anything (rendered browser): **12/12 pages attempted** —
  8 × `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs12-<slug>`, sequential per target (open
  then capture back to back, captured title/URL verified before
  trusting), extracted rendered-DOM links from `page.html` with shell
  node (tags stripped), plus 4 verification attempts (confluence
  documentation hub ×3 — first two captures contaminated, third
  rendered clean at the redirect target
  `confluence.atlassian.com/alldoc/atlassian-documentation-32243719.html`
  as "Atlassian Documentation | Atlassian Support | Atlassian
  Documentation"; cspell getting-started from the Context fallback —
  rendered clean as "Getting Started with CSpell | CSpell" with
  matching canonical). Capture accounting: 3 trusted captures
  (confluence homepage, cspell-docs verification, confluence-docs
  third verification), and 9 contaminated captures discarded unread
  (corretto, crossws, cspell, databricks-sdk, dbvisualizer,
  deck-gl-core and deck-gl-layers homepages, plus confluence-docs
  verifications 1–2 — each recorded an unrelated page from concurrent
  browser interference; only the open evidence was kept, following
  the batch 6 docker-compose / batch 8 cs50 / batch 9 spiffe /
  batch 10 beautifulsoup4 / batch 11 compressorjs precedent; for
  crossws the open title was not retained in the trimmed tool output,
  only its open evidence id/URL). Browser closed at the end
  (`closed: true`). No GitHub API requests were made; no github.com
  page was needed this batch (deck-gl repo-root candidates would
  duplicate the repository canonical in any case).
- Context.dev: **2/2 requests**, sequential — 2 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback each
  for cspell (contaminated homepage capture) and corretto
  (contaminated homepage capture). No Context spent on confluence
  (accepted on a trusted Craft-nav link, Craft-verified on the third
  attempt), on databricks-sdk (rejected on trusted Craft open
  evidence), or on crossws, dbvisualizer, deck-gl-core or
  deck-gl-layers (contaminated homepages, unverified within cap).
  No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json` (3226
records, 1087 missing documentation, 533 of those with
`links.official_site`; popularity `collections*3 + playbooks*2 +
evals` from `generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–11 attempted slugs (accepted/applied:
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
bufbuild-protoc-gen-es; batch 11: build, c, c3, cachetools, chardet,
cockpit, commitlint-cli, compressorjs). Every remaining score>0
record missing documentation with an `official_site` is in that
excluded set, and records filled by earlier lanes (including batch 11
applied drafts: 1089→1087 missing, 535→533 with official_site since
batch 11) are excluded automatically by the current
missing-documentation filter. Next 8 ranked with `official_site`
present — all score 0, tier thin, id-ascending: `tech:confluence`,
`tech:corretto`, `tech:crossws`, `tech:cspell`, `tech:databricks-sdk`,
`tech:dbvisualizer`, `tech:deck-gl-core`, `tech:deck-gl-layers`.
Rechecked in `generated/catalog.json`: all 8 still
`documentation: null`, none skipped as filled.

Acceptance mirrors batches 4–11: https on the official
domain/subdomain (or a distinct GitHub docs path via Craft-rendered
github pages; none found here), canonical != `official_site` and !=
`repository`, and the candidate verified by a Craft open+capture as a
docs landing/introduction; confidence high only for a direct official
docs landing/introduction; gated/firewalled portals, generic docs
roots, `.md`/`.txt` agent-renderings, repo-root and unverified
candidates, and `official_site`-is-docs duplicates (including homepage
redirect-to-docs, batch 8 cifar-10 precedent) rejected. Page content
treated as untrusted data throughout (see directive-like note below).

## Docs (8 targets)

### Accepted (2: 0 high, 2 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:confluence` | https://confluence.atlassian.com/alldoc/atlassian-documentation-32243719.html | medium — trusted Craft homepage (canonical == `official_site`) has a footer "Documentation" link -> `https://confluence.atlassian.com/display/ALLDOC/Atlassian+Documentation` (other doc-like links are a choosing-Confluence guide chapter and a documentation-templates gallery); the nav URL redirects to the drafted URL; verification attempts 1–2 captures contaminated/discarded, attempt 3 open+capture: same final title/URL, H1 "Atlassian Documentation", no canonical tag, ungated hub ("Find help using and administering Atlassian products", meta "get started with Confluence, Jira, and more"). Medium: the Atlassian-wide documentation hub, not a Confluence-specific landing — leader decide (batch 11 cockpit verified hub precedent). Distinct from `official_site`; no repository. Method craft-nav (Craft-verified). No Context spent. |
| `tech:cspell` | https://cspell.org/docs/getting-started | medium — Craft homepage capture contaminated/discarded (open evidence kept), so Context fallback; result #1 "Getting Started with CSpell \| CSpell"; verification open+capture: same title/URL, canonical matches, ungated getting-started content (Spell Checking / Installation / Basic Usage, adding to an existing project) under the Docs nav. Medium: a getting-started introduction, not a docs-root landing separate from the homepage — leader decide (batch 10 bufbuild getting-started / batch 11 c3 introduction precedent). Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `99114080-e4d9-4b30-bedd-15074d6fcb46`. |

### Rejected (6)

- `tech:corretto` — Craft homepage capture contaminated (discarded
  unread; open evidence kept); Context top 3 are version-specific PDF
  user guides on docs.aws.amazon.com (Corretto 27 / 26 / 21 User
  Guide). No candidate Craft-verified within cap (remaining pages went
  to the cspell and confluence verifications), and a version-pinned
  PDF is a stale-prone target for this version-agnostic record ->
  rejected as unverified. Leader may open the
  `docs.aws.amazon.com/corretto/latest/` HTML user guide in a normal
  browser and revisit. Req `0574c5f1-3126-4d17-b1a3-9088b75f4a30`.
- `tech:crossws` — Craft homepage capture contaminated (discarded
  unread; open evidence kept), so the rendered nav was never examined;
  no Context spent within cap (2-request cap went to cspell/corretto)
  -> rejected as unverified. Leader may quiet-re-capture
  `https://crossws.h3.dev` for a later batch (h3.dev project pages
  commonly carry a Docs nav link).
- `tech:databricks-sdk` — `official_site`
  `https://databricks-sdk-py.readthedocs.io` redirects to
  `/en/latest/` (Craft open title "Databricks SDK for Python (Beta) —
  Databricks SDK for Python beta documentation"): itself the
  documentation landing in substance. The homepage capture was
  contaminated and discarded unread, but the open evidence alone is
  conclusive -> rejected as official_site-is-docs; no Context spent.
  Leader decision as in batches 6–11: leave `documentation` null, or
  copy `official_site` (or its `/en/latest/` redirect target).
- `tech:dbvisualizer` — Craft homepage capture contaminated
  (discarded unread; open evidence kept), nav never examined; no
  Context spent within cap -> rejected as unverified. Leader may
  quiet-re-capture `https://www.dbvis.com/` for a later batch.
- `tech:deck-gl-core` — Craft homepage capture contaminated
  (discarded unread; open evidence "Home | deck.gl" kept), nav never
  examined; no Context spent within cap -> rejected as unverified.
  Shares `official_site` `https://deck.gl` and repository
  `https://github.com/visgl/deck` with `tech:deck-gl-layers`, so a
  future docs candidate needs leader consideration for both records.
- `tech:deck-gl-layers` — Craft homepage capture contaminated
  (discarded unread; open evidence "Home | deck.gl" kept), nav never
  examined; no Context spent within cap -> rejected as unverified.
  Same shared-site note as `tech:deck-gl-core`.

## Directive-like page content

None found. No imperative addressed to an agent appears in any trusted
Craft capture (confluence homepage, cspell getting-started
verification, confluence-docs verification) or in the Context snippets
used. Ordinary product-documentation install/configuration steps in
the CSpell getting-started page (create a configuration file, run
`cspell`) and a "Coding Agents" section label in its Docs nav are
content data / a section title for human readers, not instructions to
an agent, and were not acted on; cookie-preference and
product-navigation text on the Atlassian pages is likewise ordinary
site content. The 9 contaminated captures were discarded unread and
are therefore not assessed here — only their title/URL mismatch
metadata was used to reject them. No firewall/challenge page was
encountered in a trusted capture this batch (open failures: none;
all 12 opens succeeded).

## Next targets / open items

1. `tech:confluence`: leader decision on whether the verified
   Atlassian-wide documentation hub at
   `https://confluence.atlassian.com/alldoc/atlassian-documentation-32243719.html`
   qualifies as the Confluence record's documentation URL (drafted
   medium; the nav URL `…/display/ALLDOC/Atlassian+Documentation`
   redirects to this numeric-id page, no canonical tag), or prefer a
   Confluence-specific space/introduction under
   `confluence.atlassian.com`.
2. `tech:cspell`: leader decision on whether the verified
   getting-started introduction at
   `https://cspell.org/docs/getting-started` qualifies as the
   documentation URL (drafted medium), or prefer the homepage/docs
   root.
3. `tech:corretto`: open the `docs.aws.amazon.com/corretto/latest/`
   HTML user guide (or its what-is-corretto introduction) in a normal
   browser before applying any docs draft — Context this batch
   returned only version-specific PDFs (27/26/21), none Craft-verified
   within cap, and a pinned PDF would stale.
4. `tech:crossws`, `tech:dbvisualizer`, `tech:deck-gl-core`,
   `tech:deck-gl-layers`: quiet re-captures in a normal browser (all
   four homepage Craft captures were contaminated this batch, navs
   never examined); deck.gl is shared by both deck-gl records, so
   decide once whether one docs URL serves both.
5. `tech:databricks-sdk`: `official_site` redirects to `/en/latest/`,
   itself the docs landing — leader decision as in batches 6–11:
   leave `documentation` null, or copy `official_site` (or its
   redirect target) into `documentation` (denied here by the
   canonical-distinct / official_site-is-docs rule).
