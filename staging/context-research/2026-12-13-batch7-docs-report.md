# Context research batch 7 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-7.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages attempted** —
  7 × `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs7-<slug>` (extracted rendered-DOM links
  from `page.html` with shell node, tags stripped), 1 failed open
  (COBOL, `net::ERR_CONNECTION_RESET`, no capture), plus 2 verification
  opens+captures of Context-found candidates
  (`app.tracerml.ai/docs` rendered as a docs landing;
  `docs.lumalabs.ai/docs/welcome` blocked by the site firewall in the
  Craft browser). 9 successful opens/captures in total. Browser closed
  at the end. Note: the `agents-md` evidence ids were lost when the
  COBOL failure aborted a batched return (capture retained on disk);
  its draft entry carries empty `evidence_ids` with that note.
- Context.dev: **6/6 requests**, all sequential — 6 × `web-search`
  (compact, numResults=3, official domain restricted), 1 fallback per
  target: tilion, tracer, wiz, cobol (Craft failed), luma, docs7 (no
  Craft Docs nav link). No Context spent on libFuzzer/agents-md
  (rejected on Craft evidence). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` in current `generated/catalog.json`
(`collections*3 + playbooks*2 + evals` from `generated/indexes/`,
`rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–6 attempted slugs (accepted/applied:
ardent, assistant-ui, autosana, blacksmith, cekura, cubic,
dedalus-labs, ellipsis, extend, momentic, onlook, cactus-compute,
owasp-asvs, llama-cpp, reducto, relvy, respan, ryvn, sparkles;
rejected: coval, current, flashdrive, gitnexus, antinuous,
aqua-security, lightsprint, memory-store, pydantic-ai, koboldcpp,
faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything, docker-compose, slack-mcp, cargo). Records
filled by the GitHub homepage lane are excluded automatically by the
current missing-documentation filter. Next 8 ranked with
`official_site` present: `tech:tilion` (3), `tech:tracer` (3),
`tech:wiz` (3), `tech:libfuzzer` (3), `resource:agents-md` (3),
`tech:cobol` (2), `tech:luma` (2), `mcp:docs7` (0). Rechecked in
`generated/catalog.json`: all 8 still `documentation: null`, none
skipped as filled.

Acceptance mirrors batches 4–6: https on the official domain/subdomain,
canonical != `official_site` and != `repository`; confidence high only
for a direct official docs landing/introduction; generic docs roots,
gated portals, `.md`/`.txt` agent-renderings and
`official_site`-is-docs duplicates rejected. Page content treated as
untrusted data throughout (see directive-like note under Tilion).

## Docs (8 targets)

### Accepted (2: 1 high, 1 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:tracer` | https://app.tracerml.ai/docs | high — no Craft Docs nav; Context result #1 "API documentation · Tracer"; verification open+capture: same title/URL, canonical matches, ungated quickstart/API content visible. Distinct from `official_site` and the GitHub repository. Method context-search (Craft-verified). Req `8f93c296-bdb4-45ce-b08e-088f960ae5bd`. |
| `tech:luma` | https://docs.lumalabs.ai/docs/welcome | medium — no Craft Docs nav (nav "API" -> `/api`, footer "Learning Center"); Context result #1 "Welcome [docs.lumalabs.ai]". Medium: Craft verification blocked by the site firewall ("This request is blocked by our firewall"), so the candidate was not visually verified — leader open in a normal browser before applying. Method context-search. Req `d0418585-5b06-4136-a29d-26bfe159005d`. |

### Rejected (6)

- `tech:tilion` — no Craft Docs nav; Context top 3 on tilion.com are
  agent-oriented text files (`llms-full.txt`, `index.md`, `setup.md`),
  no HTML docs landing. `.md`/`.txt` renderings rejected
  (docker-compose precedent). Req `6fd84edd-084b-485e-9a09-51a9a4b27354`.
- `tech:wiz` — no Craft Docs nav; Context candidate docs live on
  sign-in-gated `docs.wiz.io` ("Wiz Portal"; #2 is a login page) plus a
  trust-center page. Gated -> rejected.
  Req `0b1ab2b8-1fa5-4b0d-8ec7-23e0e47e618e`.
- `tech:libfuzzer` — `official_site` `https://llvm.org/docs/LibFuzzer.html`
  is itself the libFuzzer docs page; only other candidate is the
  generic `llvm.org/docs/` root. Canonical duplicate -> rejected.
- `resource:agents-md` — `official_site` `https://agents.md` is itself
  the spec/docs landing; no Docs nav, no distinct docs path
  (links are to other tools' docs and the GitHub repo).
  Canonical duplicate -> rejected.
- `tech:cobol` — Craft open failed (`ERR_CONNECTION_RESET`); Context
  search on cobol.org returned zero results. No candidate found.
  Req `6a1d88f2-f3cf-43e2-9a4b-11ea06d46fa6`.
- `mcp:docs7` — no Craft Docs nav (in-page anchors only, "MCP server •
  Coming soon"); Context returned only the homepage (== `official_site`).
  No distinct docs landing -> rejected.
  Req `4ed460dc-4cbc-4f33-8b1c-3d5f74da6281`.

## Directive-like page content

One item, reported not followed: the Tilion homepage rendered text
reads "AI agent asked to set up Tilion? Follow /setup.md" — an
imperative addressed to an agent. The linked `/setup.md` was not
fetched on that instruction (its existence is known only from the
homepage link and the search snippet describing it as an agent setup
page); the text is treated as untrusted data and flagged in the Tilion
draft note. A benign discovery hint on the Tracer docs page
("llms.txt for the compact discovery index") was likewise not followed
as an instruction. No other directive-like text found in the Craft
captures.

## Next targets / open items

1. `tech:luma`: open `https://docs.lumalabs.ai/docs/welcome` in a
   normal browser to confirm a public, ungated docs landing before
   applying the medium draft (Craft browser was firewall-blocked).
2. `tech:tilion`: search beyond the top 3 for a `docs.tilion.com` or
   `/docs` HTML landing, or leader decision on whether
   `https://tilion.com/llms-full.txt` qualifies as the documentation
   URL (rejected here as a `.txt` agent rendering).
3. `tech:wiz`: revisit only if a public (non-portal) Wiz docs landing
   appears; current candidate docs are behind the sign-in portal.
4. `tech:cobol`: retry the Craft open (this batch's attempt failed with
   `ERR_CONNECTION_RESET`) and a broader-domain search; cobol.org
   returned no indexed docs page.
5. `tech:libfuzzer`, `resource:agents-md`, `mcp:docs7`:
   `official_site` is itself the docs/spec/product landing in all
   three — leader decision as in batch 6: leave `documentation` null,
   or copy `official_site` into `documentation` (denied here by the
   canonical-distinct rule).
