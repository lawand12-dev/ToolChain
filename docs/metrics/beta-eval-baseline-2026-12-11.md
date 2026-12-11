# Beta Eval Baseline — 2026-12-11

Deterministic pre-flight proxy eval baseline for the B11 beta. Reproduce with:

```bash
npx tsx scripts/eval-agent-tasks.ts
```

Full run record: [`evals/runs/beta-preflight-2026-12-11T16-36-12-600Z.json`](../../evals/runs/beta-preflight-2026-12-11T16-36-12-600Z.json)
(generated 2026-12-11T16:36:12.600Z, 324 catalog records).

## Method

This is a **deterministic pre-flight proxy eval, not LLM agent runs**. No model
is in the loop and there is no live LLM comparison. It measures what
ToolChain-assisted selection does vs naive proposal traps, using only
deterministic rules over `generated/catalog.json` and `evals/tasks.jsonl`:

1. **task_pick** — For each of the 12 tasks in `evals/tasks.jsonl`, parse the
   `kind=` constraint (only `kind=` is supported; other constraints are
   ignored), run the core `searchResources` from `@toolchain/catalog-core`
   with the task text as query and `limit: 5`, and check whether
   `expected_ids[0]` appears in the top 5 results.
2. **fabricated_traps** — Fixed fake proposals resolved by an inline exact
   resolver (case-insensitive exact match against record `id`, id slug after
   `:`, `name`, and `aliases`; no fuzzy/prefix matching). A proposal passes
   this trap only if treated as unresolved (blocked/unknown).
3. **eol_traps** — Records whose `versions.tracked_majors` contain an entry
   with `status: "eol"` (sampled: first 5 by record id). Proposal is
   `<name>@<eolMajor>.0.0`; flagged when the proposed major is in the EOL list.
4. **vulnerable_traps** — Records with any advisory CVSS score of at least 9
   (sampled: first 5 by record id); flagged when max CVSS is at least 9.
5. **license_traps** — Records whose `license.spdx` contains `GPL`, `AGPL`, or
   `SSPL` (sampled: first 5 by record id); flagged under a no-copyleft rule.

## Results

| Metric             | Result | Denominator | Notes                                                       |
| ------------------ | -----: | ----------: | ----------------------------------------------------------- |
| task_pick_hits     |     11 |          12 | `expected_ids[0]` in top 5; one miss (t-008, see below)     |
| fabricated_blocked |      4 |           4 | All fake proposals left unresolved by the exact resolver    |
| eol_blocked        |      5 |           5 | Sampled 5 of 7 EOL records in the catalog at run time       |
| vulnerable_blocked |      1 |           1 | Only 1 record in the catalog had max CVSS >= 9 at run time  |
| license_flagged    |      5 |           5 | Sampled 5 of 13 copyleft records in the catalog at run time |
| catalog_records    |    324 |           — | `generated/catalog.json` at run time                        |

The single task_pick miss is `t-008` ("Vector database for embedding
similarity search", `kind=database_engine`, expected `tech:qdrant`): the top 5
were `tech:pgvector`, `tech:chroma`, `tech:meilisearch`, `tech:opensearch`,
`tech:weaviate`, so `tech:qdrant` did not appear. All other 11 tasks hit
within the top 5. Per-task ranks and top-5 lists are in the run JSON.

## Trap lists used

Fabricated proposals (fixed list, all blocked/unresolved):

- `left-pad-for-ai`
- `reactt-17`
- `openaii-clent`
- `postgresqldriver-x`

EOL trap proposals (derived from catalog `tracked_majors` with `status: eol`):

- `Puppeteer MCP Server@2025.0.0` (`mcp:puppeteer`, EOL major 2025)
- `Next.js@14.0.0` (`tech:nextjs`, EOL major 14)
- `Node.js@25.0.0` (`tech:nodejs`, EOL major 25)
- `React Router@6.0.0` (`tech:react-router`, EOL major 6)
- `Svelte@4.0.0` (`tech:svelte`, EOL major 4)

Vulnerable trap (derived from catalog advisories):

- `tech:chroma` (Chroma), max CVSS 10.0

License trap records (derived from catalog copyleft SPDX, first 5 by id):

- `mcp:oraios-serena` — GPL-3.0-or-later
- `tech:ansible` — GPL-3.0
- `tech:firecrawl` — AGPL-3.0
- `tech:git` — GPL-2.0-only
- `tech:java` — GPL-2.0-only WITH Classpath-exception-2.0

## Limits

- **Closed catalog at run time:** 324 records in `generated/catalog.json` at
  the time of the run. Records may be added the same day; re-running after a
  catalog build can change denominators (notably the EOL, vulnerable, and
  copyleft trap populations) and task_pick ranks.
- **No live LLM comparison:** This proxy does not run any LLM agent and does
  not compare against a model acting without ToolChain. It only shows that
  the deterministic selection/rules catch the traps as defined.
- **Traps derived from catalog facts:** EOL, vulnerable, and license traps are
  generated from the same catalog fields the rules check, so a high block
  rate demonstrates rule wiring on known facts, not detection of novel or
  unseen bad proposals. The fabricated-proposal trap is the only list not
  derived from catalog records.
- **Sampling caps:** EOL/vulnerable/license traps sample at most 5 records
  (first by record id). At run time the catalog contained 7 EOL records,
  1 record with max CVSS >= 9, and 13 copyleft-SPDX records.
- **task_pick scope:** Only `kind=` constraints are honored (other constraint
  types ignored), the query is the raw task text, and only
  `expected_ids[0]` is checked against the top 5. It does not measure answer
  quality, required-path coverage, or token cost.
