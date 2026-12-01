# Validation And Scope

## 13. Validation plan

### Prototype scenario

Use a realistic task: “I’m building a TypeScript SaaS. Compare ORM choices for PostgreSQL, authentication options, testing tools, background jobs, and deployment. My stated constraints are static frontend hosting, one existing Node API, permissive licensing, and no new hosted model requirement.”

The agent itself splits the task into narrow catalog requests, interprets the options, and makes a final choice. The catalog returns relevant candidates, versioned constraints, evidence, setup links, and known unknowns. A contrasting task should ask whether to add a new framework when the existing architecture already satisfies requirements; the expected good behavior may be to return alternatives but not imply that a migration is necessary.

### Experimental design

Run matched tasks using the same coding agent/version and task prompt:

- Baseline: agent's normal knowledge and current docs lookup, no catalog MCP.
- Treatment: same agent plus catalog MCP; optionally evaluate the thin Skill separately (MCP only vs MCP+Skill).
- Randomize run order where feasible; preserve tool logs, prompts, response content, dataset revision, and agent version.
- Have reviewers blind to the condition grade factual correctness, constraint satisfaction, evidence quality, omitted necessary options, unnecessary additions, and final decision quality.
- Record tool calls, response/token size, elapsed time, and developer trust/adoption. Include unsupported claims, no-match/abstain cases, stale record, malicious source text, and known incompatible version fixtures.

Report paired differences and examples, not just aggregate success. There is no claim of improvement before this experiment is run. If the catalog does not improve retrieval/evidence and decision quality enough to offset added context/calls, narrow or stop the feature.

## 14. Explicit build/defer decisions

| Build now                                                                                                                                                                                                                                                                                                                  | Defer until evidence exists                                                                                                           | Do not build under this product definition                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versioned records/evidence, source identity, schema validation, SQLite FTS5, deterministic filters/rank, local React browser, CLI, 3 read-only MCP tools over stdio (`search_resources`, `get_resource`, `compare_resources`), static public catalog, local project choices and change alerts, frozen retrieval evaluation | Remote MCP service, accounts, cloud sync, webhooks, automated human-review UI, vector/hybrid retrieval, community suitability ratings | LLM/model, autonomous agent, repo analyzer, final architecture chooser, third-party package/MCP installer, generic third-party tool proxy, execution sandbox marketed as certification |

## 15. Open decisions for implementation

1. Pin the official `@modelcontextprotocol/sdk` v1.32.2 release and validate the negotiated protocol revision; the published spec page checked in research was labeled `2026-07-28`, but currentness should be checked again at implementation.
2. Confirm the SQLite Node driver and packaging behavior on Windows/macOS/Linux. The architecture depends on FTS5 availability in the shipped binary.
3. Choose the 30–60 seed records based on actual developer tasks and domain reviewer availability, not broad category quotas.
4. Confirm source-content retention and licenses before storing excerpts; URLs and derived facts should be preferred over copied docs.
5. Select the first real agent/client and run a manual stdio integration before investing in remote transport.
6. Establish evaluators and a held-out query set before tuning search weights.
