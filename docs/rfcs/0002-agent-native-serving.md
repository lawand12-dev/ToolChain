# RFC 0002: Agent-native serving, token budgets, and data depth

- Status: accepted, partially implemented
- Date: 2026-12-10
- Owners: ToolChain

## Problem

ToolChain is used by coding agents, but payload size was designed for humans
and browsers. Measured on the shipped catalog (112 records, 9 categories,
60 subcategories, 1,011 H2 sections, 9 collections, 9 playbooks):

| Call                      | Before                    | After                     |
| ------------------------- | ------------------------- | ------------------------- |
| `playbooks` list          | 44.3 KB (~11k tok)        | 3.4 KB (~850 tok)         |
| `collections` list        | 22.3 KB (~5.6k tok)       | 3.0 KB (~750 tok)         |
| `impact` full / `--brief` | 41.8 KB (~10k tok)        | 2.9 KB (~730 tok)         |
| MCP search cards          | pretty JSON               | compact, field projection |
| MCP audit                 | full SBOM + resolved list | `only: "problems"`        |
| MCP `tools/list`          | 11.7 KB (~2.9k tok)       | 7.8 KB (~1.9k tok)        |
| MCP `compare_resources`   | 21.2 KB (~5.3k tok)       | 1.9 KB (~490 tok)         |
| MCP `list_taxonomy`       | 6.3 KB (~1.6k tok)        | 2.1 KB (~525 tok)         |
| MCP `get_playbook` one    | 6.8 KB (~1.7k tok)        | 1.4 KB (~350 tok)         |
| MCP `select_stack`        | 12.2 KB (~3.1k tok)       | 7.5 KB (~1.9k tok)        |
| Ten representative calls  | ~17.4k tok                | ~9.3k tok                 |

Pretty-printing alone cost +41% on the same payload. Prose is 44% of catalog
bytes (`_sections` 23%, `_body` 21%) while the decision card is ~5%. More prose
does not help agents; it only costs when fetched.

## Decision

1. **Store deep, expose narrow.** Payload shape is a product surface with a
   token budget, not a dump of the record.
2. **Batch over loops.** One call that returns 10 summaries beats 10 calls.
3. **Failure-first.** Default to findings, not inventories.
4. **Deterministic decisions.** `select_stack` and `upgrade_plan` return a
   recommendation for stated constraints, rejected candidates with reasons, and
   explicit unknowns. No universal winner, no score.
5. **Recovery is part of the contract.** Error codes, `did_you_mean`, and exact
   `next_actions`.
6. **No accounts, no sessions.** Continuity uses an opaque `state` token the
   caller echoes back.

## Shipped (v2.2)

- Compact MCP payloads with `tokens_est`.
- Cursor pagination (`meta.next_cursor`) and `fields` projection on search,
  `get_resource`, and `get_resources`.
- Batch `get_resources` (<=10 IDs) and `select_stack` / `upgrade_plan` tools.
- `toolchain://contract` resource: routing table, budgets, recovery codes,
  safety rules in under 700 tokens.
- `detail: "sections"` index with one-line hints before paying for a section.
- Deduped `evidence` map and opaque `state` echo.
- `audit_project_manifest` `only: "problems"`.
- CLI list summaries, `--compact`, `impact --brief`, `catalog init --agent`.
- `report:tokens` and `report:coverage` scripts.
- `catalog.version` snapshot hash on every payload.
- 60-query retrieval eval with a Recall@5 gate and token cost per query.

Current tool surface: 14 MCP tools, 7 URI templates, 3 prompts.

## Data depth rules

Add a field only if at least one is true:

- agents filter on it (hard constraint enum/boolean),
- a script can verify it (npm, PyPI, OSV, GitHub, official changelog),
- it replaces prose.

Priority fields (planned, not yet in schema):

1. `runtime_requirements` (min language/runtime, OS/arch).
2. `constraints` (license obligations, air-gap, data residency).
3. `numbers` (install size, transitive deps, release cadence, contributors).
4. `alternatives` edges with `migration_effort` + guide URL.
5. `known_breakages` (version range + symptom + advisory URL).
6. `operations` (self-host burden, managed option, SLA, pricing unit).
7. `agent_profile` for MCP servers and skills (transport, auth, tool count,
   destructive tools, approximate tokens per call, sandbox needs).
8. `stale_after` per field group (versions 7d, pricing 30d, prose 180d).

Do not add: more per-product prose, aggregate scores, fast-moving marketing
facts, third-party docs summaries.

## Coverage target

20 of 60 subcategories hold exactly one record, so comparison is impossible
there. The next data batch is the second record in each of those 20, not more
entries in already-rich categories.

## Verification

- `npm run report:tokens` prints representative payload sizes.
- `npm run report:coverage` prints subcategory buckets and edge counts.
- `npm run eval:retrieval` gates Recall@5 over 60 queries and reports tokens.
- Parity tests keep stdio and HTTP payloads byte-identical.
- Contract counts are asserted in `packages/catalog-core/src/mcp-contract.test.ts`.
