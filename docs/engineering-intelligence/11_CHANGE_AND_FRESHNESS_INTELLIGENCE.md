# Freshness, release, and change intelligence

ToolChain separates upstream change monitoring, freshness auditing, and dependency-aware impact analysis from canonical record mutation. Automated bots (`scripts/check-upstream-releases.ts`) query npm, PyPI, GitHub Releases, and OSV.dev into `staging/weekly-freshness/` as unverified observations; `packages/catalog-schema/src/freshness.ts` audits evidence and lifecycle age; and `packages/catalog-core/src/impact.ts` (`analyzeChangeImpact`, exposed via `catalog impact`) propagates any release, advisory, or deprecation across connected resources, compatibility edges, curated stack recipes, problem playbooks, and saved local project choices.

## Implementation status

| Capability                                                                                                   | Status                                                 | Location                                                                          |
| :----------------------------------------------------------------------------------------------------------- | :----------------------------------------------------- | :-------------------------------------------------------------------------------- |
| Automated npm, PyPI, GitHub Releases, and OSV.dev batch freshness collector                                  | Implemented (staging)                                  | `scripts/check-upstream-releases.ts`, `packages/source-adapters/src/freshness.ts` |
| Deterministic evidence & lifecycle staleness checker (`checkFreshness`)                                      | Implemented and verified                               | `packages/catalog-schema/src/freshness.ts`, `scripts/check-freshness.js`          |
| Per-resource volatility interval (`verification.review_interval_days`: 30-365)                               | Implemented across all 107 records                     | `knowledge/schemas/resource.base.schema.json`                                     |
| Dependency-aware change impact engine (`analyzeChangeImpact`) + CLI (`catalog impact`)                       | Implemented and verified                               | `packages/catalog-core/src/impact.ts`, `apps/catalog-cli/src/index.ts`            |
| Context.dev website change monitors (`create-monitor` / `list-monitor-changes`) for official docs/changelogs | Designed, not yet wired to CI                          | Section 11.4 below                                                                |
| Separate 8-timestamp freshness ledger (`last_security_check`, `last_compat_check`, `last_docs_check`)        | Partially implemented (3 timestamps today; 5 designed) | Section 11.1 below                                                                |

## 11.1 Separating freshness signals

Collapsing all freshness into a single `updated_at` date hides critical drift (for example, a typo fix in prose makes an unchecked security status look current). ToolChain tracks distinct signals:

| Freshness signal           | Meaning                                              | Current ToolChain field or proposed extension                                             |
| :------------------------- | :--------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `last_verified_at`         | Human/deterministic review of canonical record       | Implemented (`verification.last_verified_at`)                                             |
| `observed_at`              | Per-claim source observation date                    | Implemented (`evidence[].observed_at`)                                                    |
| `released_at` / `eol_at`   | Upstream software release and end-of-life dates      | Implemented (`versions.tracked_majors[]`)                                                 |
| `last_reviewed_at`         | Last editorial audit of stack recipes and playbooks  | Implemented (`collections/*.yaml`, `problems/*.md`)                                       |
| `last_security_check_at`   | Last OSV.dev + advisory check                        | Designed (staged in `staging/weekly-freshness/` today; add to generated `lifecycle.json`) |
| `last_compat_validated_at` | Last compatibility edge verification                 | Designed (v2.1 `relationships[].last_validated_at`)                                       |
| `last_docs_check_at`       | Last HTTP/Context.dev check of `links.documentation` | Designed (in `staging/link-health/status.json`)                                           |
| `last_repo_activity_at`    | Last observed upstream commit or release tag         | Designed (in `staging/metrics/`)                                                          |

## 11.2 Dependency-aware change impact analysis

`analyzeChangeImpact(records, collections, playbooks, choices, event)` in `packages/catalog-core/src/impact.ts` supports six structured event types:

- `version_upgrade` (for example, Next.js `15.5.0 -> 16.4.6`)
- `security_advisory` (for example, OSV/GHSA/CVE advisory on `tech:postgresql`)
- `deprecation` (upstream EOL, archive, or discontinuation)
- `ownership_change` (acquisition, foundation transfer, or repo transfer)
- `license_change` (SPDX change, e.g., permissive to source-available)
- `mcp_permission_change` (expanded filesystem, network, or write blast radius)

### Propagation behavior (verified live on 2026-12-02)

1. Traverses incoming and outgoing compatibility edges up to 2 hops via `traverseCompatibilityGraph`.
2. Classifies invalidation risk per connected resource (`high`, `medium`, `low`) based on event type, hop depth, relation semantics (`requires` / `incompatible_with`), and presence of version ranges.
3. Identifies all directly and indirectly affected `knowledge/collections/*.yaml` stack recipes, `knowledge/problems/*.md` playbooks, and `.catalog-choices.json` local ADRs.
4. Emits concrete `recommended_actions[]` for maintainers and downstream engineering teams.

Live execution against the 107-record SQLite snapshot demonstrated:

- Simulated `security_advisory` on `tech:postgresql` traced **36** connected resources across 2 hops, **76** compatibility edges, **8** stack recipes, and **6** playbooks.
- Simulated `version_upgrade` on `tech:nextjs` (`15.5.0 -> 16.4.6`) traced **35** connected resources and **8** stack recipes.

## 11.3 Staleness classification and volatility-based review policies

Records are classified into explicit operational states (`generated/indexes/lifecycle.json` + v2.1 extensions):

| State                        | Trigger condition                                                                              | System behavior                                                           |
| :--------------------------- | :--------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| `current` / `verified`       | `daysSince(last_verified_at) <= review_interval_days` and no unresolved upstream diff          | Normal display and retrieval                                              |
| `due_for_review`             | Within 15% of `review_interval_days` or minor upstream release detected in staging             | Queued in weekly review report                                            |
| `stale`                      | `daysSince(last_verified_at) > review_interval_days` or unaddressed major release/link failure | Surfaced visibly in UI/CLI/MCP `verification_status` and `lifecycle.json` |
| `unverified`                 | Newly staged or incomplete primary-source proof                                                | Excluded from verified assertions; labeled explicitly                     |
| `conflicting` / `disputed`   | Two authoritative sources disagree                                                             | Both claims preserved; `status: "disputed"` surfaced                      |
| `superseded` / `invalidated` | Replaced by successor (`software_status.replaced_by`) or breaking advisory                     | Filtered out of new blueprint recommendations (`passesConstraints`)       |

### Volatility-tiered `review_interval_days`

ToolChain's schema enforces `review_interval_days` between `30` and `365` days per resource:

- **High volatility (30-60 days):** frontier AI model APIs (`tech:openai-api`, `tech:anthropic-api`, `tech:gemini-api`), hosted AI/agent platforms, fast-moving MCP servers, Agent Skills.
- **Medium volatility (90 days):** full-stack web frameworks (`tech:nextjs`), ORMs, auth libraries, cloud hosting tiers.
- **Low volatility (180-365 days):** mature databases (`tech:postgresql` = 180 days), stable programming languages, open standards and RFCs (`resource:owasp-asvs`).

## 11.4 Context.dev change monitoring integration (design)

Context.dev exposes `create-monitor`, `list-monitors`, `run-monitor-now`, and `list-monitor-changes` MCP/API endpoints. Rather than polling every URL blindly, ToolChain can attach Context.dev monitors selectively to high-volatility official pricing, changelog, and security-advisory pages, routing detected page diffs strictly into `staging/context-dev-monitors/` as untrusted review tasks rather than automated commits.
