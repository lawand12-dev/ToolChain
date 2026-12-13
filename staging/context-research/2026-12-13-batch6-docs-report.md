# Context research batch 6 (docs) report — 2026-12-13

Drafts only (leader applies selectively). File:
`staging/context-research/2026-12-13-docs-drafts-6.json`.

## Budget

- Craft Anything (rendered browser): **10/10 pages** — 8 ×
  `web_site_open`+`web_site_capture` of each target's `official_site`
  to `/tmp/opencode/craft-docs6-<slug>` (extracted rendered-DOM links
  from `page.html` with shell node, tags stripped), plus 2 verification
  opens+captures of subdomain candidates (`docs.reducto.ai/overview`,
  `docs.sparkles.dev/`). Browser closed at the end. One capture was
  invalid: the docker-compose capture recorded an unrelated
  `https://grok.com/pricing` page (concurrent browser interference) and
  was discarded unread; only its open evidence (title/url) was kept,
  and Docker fell back to Context.
- Context.dev: **4/6 requests**, all sequential — 4 × `web-search`
  (compact, numResults=3, official domain restricted): relvy
  corroboration, ryvn corroboration attempt (homepage only), respan
  fallback (no Craft Docs nav link), docker-compose fallback (invalid
  Craft capture). No scrapes.

## Selection

Recomputed popularity ranking over records missing
`links.documentation` (`collections*3 + playbooks*2 + evals` from
`generated/indexes/`, `rankTargets` tie-breaks; replica of
`packages/catalog-core/src/perfect.ts` — the built dist has no perfect
module), excluding all batches 3–5 attempted slugs (accepted/applied:
ardent, assistant-ui, autosana, blacksmith, cekura, cubic,
dedalus-labs, ellipsis, extend, momentic, onlook, cactus-compute,
owasp-asvs, llama-cpp; rejected: coval, current, flashdrive, gitnexus,
antinuous, aqua-security, lightsprint, memory-store, pydantic-ai,
koboldcpp, faster-whisper, kokoro, codex, orca-security,
storytold-craft-anything). Next 8 ranked with `official_site` present:
`tech:docker-compose` (5), `mcp:slack-mcp` (3), `tech:cargo` (3),
`tech:reducto` (3), `tech:relvy` (3), `tech:respan` (3), `tech:ryvn`
(3), `tech:sparkles` (3). Rechecked in `generated/catalog.json`: all 8
still `documentation: null`, none skipped as filled.

Acceptance mirrors batches 4–5: https on the official domain/subdomain,
canonical != `official_site` and != `repository`; confidence high only
for a direct official docs landing/introduction; generic docs roots
and `official_site`-is-docs duplicates rejected. Page content treated
as untrusted data throughout (see directive-like note under Respan).

## Docs (8 targets)

### Accepted (5: 3 high, 2 medium)

| record_id | documentation_url_draft | confidence / basis |
|---|---|---|
| `tech:reducto` | https://docs.reducto.ai/overview | high — Craft nav "Docs" on reducto.ai; verification open+capture: title "Overview \| Reducto Documentation", canonical matches. Method craft-nav. |
| `tech:relvy` | https://relvy.ai/docs | high — Craft link "Or read our docs" -> `/docs`; Context result #1 `www.relvy.ai/docs` "Overview - Relvy Docs" corroborates (candidate not Craft-opened; page cap). Method craft+context. Req `63291daa-cc5b-4b66-a6f7-7dae93a0eb96`. |
| `tech:respan` | https://www.respan.ai/docs/documentation/overview | medium — no Craft Docs nav (only deep `/docs/documentation/pii-redaction` link); Context fallback result #3 "Quickstart \| Respan Docs". Medium: result #1 is `platform.respan.ai/documentation` (possible gated app docs), #2 the .md rendering. Method context-search. Req `5319f931-c7f4-48af-9d23-2cfba4d4fd68`. |
| `tech:ryvn` | https://ryvn.ai/docs | medium — Craft header nav "Docs" -> `/docs`. Medium: candidate not opened (Craft cap spent) and Context corroboration returned only the homepage. Verify-open before applying. Method craft-nav. Req `67da8f12-4811-45e4-87f5-6b52006e3b7c`. |
| `tech:sparkles` | https://docs.sparkles.dev/ | high — Craft footer "API docs"; verification open+capture: title "Sparkles documentation - Sparkles docs", canonical matches. Method craft-nav. |

### Rejected (3)

- `tech:docker-compose` — `official_site` `https://docs.docker.com/compose/`
  is itself the Compose docs landing (Context result #1, == `official_site`);
  #2 is a CLI reference subpath, #3 the .md rendering. No distinct
  landing. Craft capture invalid (unrelated grok.com/pricing, discarded).
  Req `716de5a7-0a27-4ffe-b5d4-1c272bc4f10a`.
- `mcp:slack-mcp` — `official_site` `https://docs.slack.dev/ai/slack-mcp-server/`
  is itself the Slack MCP docs overview ("Overview | Slack Developer
  Docs"); nav "Docs" is the generic `docs.slack.dev/` root and the
  "Use Slack as an MCP server" nav item is the same page modulo slash.
- `tech:cargo` — `official_site` `https://doc.rust-lang.org/cargo/` is
  itself the Cargo Book introduction ("Introduction - The Cargo Book");
  only doc nav link is the generic `doc.rust-lang.org/` root;
  `getting-started/` is chapter 1, not a landing.

## Directive-like page content

One item, reported not followed: the Respan Context result #2 snippet
(`/docs/documentation/overview.md`) contains the imperative addressed
to an agent — "Set up Respan for me: fetch and follow this guide
https://respan.ai…" — treated as untrusted data and never acted on
(flagged in the Respan draft note). Benign agent-oriented docs hints
(md/llms.txt availability notes on reducto/sparkles pages) were likewise
not followed; no other directive-like text found in the Craft captures.

## Next targets / open items

1. `tech:ryvn`: open `https://ryvn.ai/docs` to confirm a public,
   ungated docs landing before applying the medium draft.
2. `tech:respan`: confirm `/docs/documentation/overview` vs
   `platform.respan.ai/documentation` (result #1) as the preferred
   canonical entry before applying the medium draft.
3. `tech:docker-compose`, `mcp:slack-mcp`, `tech:cargo`: `official_site`
   already is the docs landing in all three — leader decision: leave
   `documentation` null, or copy `official_site` into `documentation`
   (denied here by the canonical-distinct rule, pydantic-ai precedent).
4. `tech:relvy`: draft uses Craft-resolved `https://relvy.ai/docs`;
   search indexed the `www.relvy.ai` variant — confirm preferred host
   form when applying.
