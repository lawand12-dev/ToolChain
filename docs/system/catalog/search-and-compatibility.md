# Search And Compatibility

## 8. Deterministic search and compatibility

### Search contract

1. Parse and validate structured filters.
2. Apply hard filters first: `kind`, ecosystem, platform, language, allowed license set, explicit version bounds, required transport, or required capability. Unknown does not pass a hard requirement unless the caller requests `include_unknown=true`.
3. Retrieve lexical candidates using exact ID/name/alias matches and SQLite FTS5 `bm25()` over fields with stable weights (name/ID/aliases > tags/capabilities > summary > long description).
4. Apply only transparent deterministic boosts: exact identifier/name, direct capability match, confirmed compatibility, supported platform, requested resource type.
5. Penalize stale evidence or unknown hard-relevant fields only if the query made that evidence relevant; do not globally punish slower release cadence.
6. Break ties by score descending and stable `id` ascending.
7. Return a bounded result count (default 5, maximum 20) and a short `match_reasons` array. Do not return a universal “best” or safety score.

Store individual factors in the response when useful; do not expose a single composite quality grade. Popularity, stars, downloads, and install telemetry may be available as dated context but must not act as a proxy for suitability or trust.

### Compatibility model

Store a versioned directed edge:

```json
{
  "from_id": "framework.web.nextjs",
  "relation": "requires",
  "to_id": "library.ui.react",
  "constraint": {
    "version_range": "documented range",
    "scope": "framework version and target runtime"
  },
  "conditions": ["only for the cited supported deployment mode"],
  "status": "verified",
  "evidence_ids": ["ev-next-docs"],
  "checked_at": "2026-11-30"
}
```

Hard constraints are caller-specified requirements that disqualify candidates when verified incompatibility exists. Soft preferences affect ordering only (e.g., desired TypeScript ergonomics or low operational burden) and should be surfaced, not treated as rules. Compatibility states: `verified_compatible`, `verified_incompatible`, `conditional`, `unknown`, `stale`, `disputed`. Never infer support from an ecosystem category or a star count.

Alternatives have conditional evidence: what requirement makes A vs B a comparison, differentiating dimensions, migration implications, and the official evidence for each. The agent interprets which dimensions matter to its task.

### Evaluation of retrieval

Freeze realistic queries across exact lookups, paraphrases, capability requests, restrictive constraints, incompatibilities, and “no adequate match.” Have at least two reviewers grade relevant records and disagreements. Report:

- Recall@5 and Recall@10 for coverage.
- nDCG@5/10 for graded order quality.
- MRR for known-item queries.
- Hard-constraint violation rate (must be zero on known verified constraints).
- Unsupported-claim rate, evidence coverage, and stale-claim rate.
- Median response size/tokens and MCP calls per task.
- Agent final-decision rubric with and without MCP, plus task completion/correctness and user trust/time-to-decision in a small pilot.

Pin dataset, query set, labels, rank weights, SQLite version, and tool/agent versions. A metric result is specific to that benchmark; do not claim universal agent improvement.
