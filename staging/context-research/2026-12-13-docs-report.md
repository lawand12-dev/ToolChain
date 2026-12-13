# Docs-link research report — 2026-12-13 (batch 1)

Records missing `links.documentation`: 1462 of 3226 in `generated/indexes/catalog-lite.json`. Ranking: collections member count (`generated/indexes/collections.json`) + `expected_ids` count (`evals/*.jsonl`), filtered to records WITH `official_site` (research anchor). Costs are Context.dev requests.

## Top 30 targets (with official_site)

| # | record_id | name | coll | evals | official_site | batch status |
|---:|---|---|---:|---:|---|---|
| 1 | `mcp:microsoft-playwright` | Playwright MCP | 1 | 1 | https://playwright.dev | accepted (high) — https://playwright.dev/mcp/introduction |
| 2 | `tech:aflplusplus` | AFL++ | 1 | 1 | https://aflplus.plus | accepted (high) — https://aflplus.plus/docs/ |
| 3 | `tech:aqua-security` | Aqua Security | 1 | 1 | https://www.aquasec.com/ | accepted (medium) — https://docs.aquasec.com/ |
| 4 | `tech:cargo` | Cargo | 1 | 1 | https://doc.rust-lang.org/cargo/ | rejected — Not researched (excluded from batch): official_site https://doc. |
| 5 | `tech:docker-compose` | Docker Compose | 1 | 1 | https://docs.docker.com/compose/ | rejected — Not researched (excluded from batch): official_site https://docs. |
| 6 | `tech:greptile` | Greptile | 1 | 1 | https://greptile.com | accepted (high) — https://www.greptile.com/docs/introduction |
| 7 | `tech:koboldcpp` | KoboldCpp | 1 | 1 | https://koboldai.org | rejected — No documentation URL in top 3 site:koboldai. |
| 8 | `tech:libfuzzer` | libFuzzer | 1 | 1 | https://llvm.org/docs/LibFuzzer.html | rejected — Not researched (excluded from batch): official_site https://llvm. |
| 9 | `tech:orca-security` | Orca Security | 1 | 1 | https://orca.security/ | rejected — Top 3 site:orca. |
| 10 | `tech:pydantic-ai` | PydanticAI | 1 | 1 | https://ai.pydantic.dev | rejected — site:ai. |
| 11 | `tech:wiz` | Wiz | 1 | 1 | https://www.wiz.io/ | accepted (medium) — https://docs.wiz.io/wiz-docs/docs/api |
| 12 | `resource:agents-md` | AGENTS.md Open Specification | 0 | 2 | https://agents.md | rejected — Only result was https://agents. |
| 13 | `mcp:slack-mcp` | Slack MCP Server | 1 | 0 | https://docs.slack.dev/ai/slack-mcp-server/ | rejected — Not researched (excluded from batch): official_site https://docs. |
| 14 | `mcp:storytold-craft-anything` | Craft Anything MCP | 1 | 0 | https://getartcraft.com | accepted (low) — https://getartcraft.com/tutorials |
| 15 | `tech:aider` | Aider | 1 | 0 | https://aider.chat/ | accepted (high) — https://aider.chat/docs/ |
| 16 | `tech:antinuous` | Antinuous | 1 | 0 | https://antinuous.com | rejected — Top 3 site:antinuous. |
| 17 | `tech:ardent` | Ardent | 1 | 0 | https://www.tryardent.com | not researched (next batch) |
| 18 | `tech:assistant-ui` | assistant-ui | 1 | 0 | https://www.assistant-ui.com | not researched (next batch) |
| 19 | `tech:autosana` | Autosana | 1 | 0 | https://autosana.ai | not researched (next batch) |
| 20 | `tech:blacksmith` | Blacksmith | 1 | 0 | https://blacksmith.sh | not researched (next batch) |
| 21 | `tech:cactus-compute` | Cactus Compute | 1 | 0 | https://cactuscompute.com | not researched (next batch) |
| 22 | `tech:cekura` | Cekura | 1 | 0 | https://cekura.ai | not researched (next batch) |
| 23 | `tech:coval` | Coval | 1 | 0 | https://coval.dev | not researched (next batch) |
| 24 | `tech:cubic` | Cubic | 1 | 0 | https://cubic.dev | not researched (next batch) |
| 25 | `tech:current` | Current | 1 | 0 | https://joincurrent.io | not researched (next batch) |
| 26 | `tech:dedalus-labs` | Dedalus Labs | 1 | 0 | https://www.dedaluslabs.ai | not researched (next batch) |
| 27 | `tech:ellipsis` | Ellipsis | 1 | 0 | https://ellipsis.dev | not researched (next batch) |
| 28 | `tech:extend` | Extend | 1 | 0 | https://extend.ai | not researched (next batch) |
| 29 | `tech:flashdrive` | FlashDrive | 1 | 0 | https://flashdrive.com | not researched (next batch) |
| 30 | `tech:gitnexus` | GitNexus | 1 | 0 | https://www.akonlabs.com | not researched (next batch) |

Notes on the ranking:
- Raw popularity top 5 without `official_site` (excluded from this batch per anchor preference; need official-site discovery first): `mcp:github-mcp-server` (coll 2, evals 1), `skill:samber-caveman` (2,1), `skill:samber-ponytail` (2,1), `mcp:oraios-serena` (1,2), `tech:kokoro` (1,2).
- Ranks 4, 5, 8, 13 (`tech:cargo`, `tech:docker-compose`, `tech:libfuzzer`, `mcp:slack-mcp`) already carry a documentation URL in `official_site`; researching them would only return the same URL (dup-label guard). They were excluded from the 12-target batch and ranks 14–16 pulled forward. Recommended action for them is a human relabel decision (copy `official_site` → `documentation`), not research.
- Research batch (first 12 actionable): ranks 1, 2, 3, 6, 7, 9, 10, 11, 12, 14, 15, 16.

## Accepted drafts (7)

| record_id | documentation_url_draft | confidence | review note |
|---|---|---|---|
| `mcp:microsoft-playwright` | https://playwright.dev/mcp/introduction | high | Search result #1 on official domain playwright.dev; title 'Introduction | Playwright' for MCP server. Distinct from official_site https://playwright.dev. Request 421945d6-8746-4455-b939-4a2f75a9706e. |
| `tech:aflplusplus` | https://aflplus.plus/docs/ | high | Search result #1 on official domain aflplus.plus; 'AFL++ documentation' overview. Distinct from official_site https://aflplus.plus. Request c2324e1c-1b02-491c-841c-dbd34ce2b2ab. |
| `tech:aqua-security` | https://docs.aquasec.com/ | medium | Search result #1 on docs subdomain of aquasec.com; 'Aqua Platform Documentation' but landing is a sign-in page. Reviewer: confirm canonical public docs landing vs gated portal before applying. Request a8bbbbfa-7294-4c2c-a058-180493326b47. |
| `tech:greptile` | https://www.greptile.com/docs/introduction | high | Search result #1 on official domain greptile.com under /docs/; distinct from official_site https://greptile.com. Request fa3dfc34-f1bb-482c-b165-82e64a6a0dd2. |
| `tech:wiz` | https://docs.wiz.io/wiz-docs/docs/api | medium | Search result #1 on docs subdomain of wiz.io (/wiz-docs/docs/api, API docs). Title is generic 'Wiz Portal'; reviewer confirm this is the canonical docs entry, not a gated portal deep link, before applying. Request 580d6608-0cf7-4933-8995-15a2a929509c. |
| `mcp:storytold-craft-anything` | https://getartcraft.com/tutorials | low | No /docs page in top 3 on getartcraft.com; /tutorials ('Learn the craft') is the closest official-domain learn page. Low confidence: reviewer decide whether tutorials count as documentation for this record. Request 42b6c698-54ff-47ae-abbb-7b3bd2b71229. |
| `tech:aider` | https://aider.chat/docs/ | high | Search result #1 on official domain aider.chat; 'Aider Documentation'. Distinct from official_site https://aider.chat/. Request 74c4b10c-2f1b-4e1b-bbb8-337ae32c623b. |

## Rejected (researched)

- `tech:koboldcpp` — No documentation URL in top 3 site:koboldai.org results (chatbot-template/status/novitacpp). Official-site scrape (request 6e8f9ab0-ee40-4970-ad9f-bb395bffeae6) lands on github.com/LostRuins/koboldcpp, which equals the existing repository URL — dup-label guard rejects it as documentation.
- `tech:orca-security` — Top 3 site:orca.security results are homepage/platform/integrations only; official homepage scrape (request 2c9b6b26-92f7-42ec-82bf-4185aa0fdd4f) shows no documentation link in nav head. No public docs URL verified; likely gated support/docs portal. Homepage would be dup of official_site.
- `tech:pydantic-ai` — site:ai.pydantic.dev search returned 0 results (request db61be05-54b9-4a8d-aba4-2b5d16faa6de). official_site https://ai.pydantic.dev is itself the docs portal root — relabel candidate, not a distinct documentation draft (dup-label guard).
- `resource:agents-md` — Only result was https://agents.md/ which equals official_site — dup-label guard. The spec site itself is the documentation; needs a relabel decision, not a new URL. Request 42796d14-0084-4f2a-b877-5dff59f154d6.
- `tech:antinuous` — Top 3 site:antinuous.com results are homepage/platform/use-cases marketing pages; no documentation page found. Homepage equals official_site (dup guard). Request f29b066a-9940-4bd5-a06c-8be8a9028117.

## Rejected / not researched (dup-label relabel candidates)

- `tech:cargo` — Not researched (excluded from batch): official_site https://doc.rust-lang.org/cargo/ is already a documentation URL — dup-label guard; relabel candidate (copy official_site to documentation) needs human decision.
- `tech:docker-compose` — Not researched (excluded from batch): official_site https://docs.docker.com/compose/ is already a documentation URL — dup-label guard; relabel candidate.
- `tech:libfuzzer` — Not researched (excluded from batch): official_site https://llvm.org/docs/LibFuzzer.html is already a documentation URL — dup-label guard; relabel candidate.
- `mcp:slack-mcp` — Not researched (excluded from batch): official_site https://docs.slack.dev/ai/slack-mcp-server/ is already a documentation URL on a docs subdomain — dup-label guard; relabel candidate.

## Budget

- Confirmed Context.dev requests returned: **14** (12 × `web-search` compact numResults=3 + 2 × `web-scrape` of official sites for ambiguous rejects KoboldCpp/Orca; scrape allowance was max 3). Cap was 15.
- Caveat: one batched sequential search attempt was aborted by a server restart before returning any results; its results were lost and those targets were re-run individually (above). Any Context calls completed server-side inside that aborted batch could not be recovered from returned results, so 14 is the count of confirmed returned requests, not necessarily total server-side calls.
- Request IDs (confirmed): Playwright 421945d6, AFL++ c2324e1c, Aqua a8bbbbfa, Greptile fa3dfc34, KoboldCpp search 0450883f + scrape 6e8f9ab0, Orca search 60556ec6 + scrape 2c9b6b26, PydanticAI db61be05, Wiz 580d6608, AGENTS.md 42796d14, Craft Anything 42b6c698, Aider 74c4b10c, Antinuous f29b066a (full IDs in drafts JSON review notes / rejected reasons).

## Next-batch recommendation

1. Research ranks 17+ from the top-30 table (starting `tech:ardent`, `tech:assistant-ui`, `tech:autosana`, `tech:blacksmith`, `tech:cactus-compute`, `tech:cekura`, `tech:coval`, `tech:cubic`, `tech:current`, `tech:dedalus-labs`, `tech:ellipsis`, `tech:extend`), same query pattern, 12 searches per batch.
2. Human relabel decisions (no research needed): `tech:cargo`, `tech:docker-compose`, `tech:libfuzzer`, `mcp:slack-mcp`, plus researched equivalents `tech:pydantic-ai`, `resource:agents-md` — their `official_site` already is the documentation/spec site; decide whether to copy it into `links.documentation`.
3. Retry with different anchors: `tech:orca-security` (docs likely gated — try support/docs portal link from footer or accept none), `tech:koboldcpp` (official site forwards to the GitHub repo; only a distinct docs/wiki URL linked from the repo could qualify), `tech:antinuous` (no public docs found).
4. `mcp:github-mcp-server`, `skill:samber-caveman`, `skill:samber-ponytail`, `mcp:oraios-serena`, `tech:kokoro` — highest raw popularity but no `official_site`; discover/verify an official site first, then research docs.
5. Reviewer checks before applying medium/low drafts: Aqua (gated sign-in landing), Wiz (generic portal title — confirm canonical docs entry), Craft Anything `/tutorials` (confirm tutorials-as-documentation is acceptable, else drop).
