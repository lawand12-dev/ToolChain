# Freshness And Contextdev

## 10. Knowledge freshness and evaluation

### Source hierarchy and update policy

1. Official docs/specifications for capabilities and compatibility.
2. Official package registries/releases for versions and publication metadata.
3. Official GitHub repository/release/security files for maintenance signals.
4. OSV/advisory databases for vulnerabilities; Sigstore/SLSA attestations where present.
5. Human-reviewed community evidence for suitability and trade-offs.
6. AI extraction only as a proposed claim awaiting source verification.

Automate low-risk facts (release, archive status, declared license, package version, advisory IDs) with source links and timestamps. Do not infer “maintained” only from commit recency or “secure” from popularity. Separate facts, automated checks, human evaluation, and generated recommendations.

Use a record lifecycle: `proposed → source_checked → reviewed → stale → deprecated`. Different facts need different TTLs: package version/security/hosted pricing are dynamic; conceptual descriptions are slower-changing. Store `checked_at`, `source_revision`, and `valid_for` or a refresh policy. Source failure should mark stale/unknown, not silently preserve an old “current” claim.

### Evaluation

Build a small frozen set of realistic project decision scenarios with human-labeled acceptable choices and hard constraints. Include cases where the correct output is “keep the current stack,” “ask one more question,” or “abstain.” Measure:

- Candidate retrieval recall@k.
- Constraint violation rate (target zero for known hard constraints).
- NDCG@k / precision@k for human-rated relevance ([scikit-learn NDCG](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ndcg_score.html)).
- Evidence coverage, stale-source rate, and unsupported-claim rate.
- Time-to-decision and user acceptance in a small pilot.
- Context tokens and number of tool calls per answer.

Evaluation labels are judgments, not universal truth; document who labeled them and why. Report per-domain results and failure cases, not just one aggregate score. No benchmark or tool evaluation found here proves that this proposed product improves engineering outcomes.

## 11. Context.dev integration strategy

**Context.dev was available and used throughout this research**: live `web_search` for source discovery and community evidence, and `web_answers` for structured cross-source research and source URL collection. It was not merely cited as a vendor. Its docs describe scrape, search, crawl, URL mapping, asynchronous batches, and website monitors ([introduction](https://docs.context.dev/introduction)); its hosted MCP exposes live search/scrape/crawl/extraction/monitor capabilities to compatible agents ([MCP server docs](https://docs.context.dev/install-mcp)).

Recommended uses:

- Research-stage discovery of candidate tools, docs, GitHub releases, and discussion evidence.
- Batch crawl of official documentation sources for candidate records.
- Structured extraction into a **staging area**; human/source validation before a fact becomes trusted.
- Website monitors for selected official docs/changelogs where meaningful; emit a review task, not an automatic truth update.
- Release notes and changelog discovery, with URLs and extraction timestamps.

Do not make the public runtime depend on Context.dev being online. Keep ingestion adapters replaceable and records portable. The source of truth is the project’s own licensed/redistributable evidence record and source link, not a Context.dev response. Re-check Context.dev pricing, quotas, data retention, extraction rights, and API terms before production use; those terms are dynamic. The current research MCP calls produced useful structured sources but also surfaced some low-confidence/incomplete competitor details, so human verification and direct-page inspection remain required.
