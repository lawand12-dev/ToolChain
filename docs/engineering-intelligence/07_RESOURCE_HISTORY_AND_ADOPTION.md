# Creator, ownership, history, and adoption intelligence

ToolChain currently tracks current maintainers (`maintainer.{name,type,url}`), major release lifecycles (`versions.tracked_majors[].{released_at, eol_at, status}`), and software lifecycle states (`software_status`) inside canonical records. Volatile time-series adoption metrics (stars, forks, downloads, issue counts) are intentionally excluded from hand-edited Markdown frontmatter to prevent constant Git churn and stale numbers; instead, this specification defines how historical facts and dated external metrics integrate cleanly via staged observations.

## Implementation status

| Dimension                                                                                   | Status                                           | Current location or gap                                                           |
| :------------------------------------------------------------------------------------------ | :----------------------------------------------- | :-------------------------------------------------------------------------------- |
| Current maintainer (`name`, `type`, `url`)                                                  | Implemented across canonical records             | `knowledge/schemas/resource.base.schema.json`                                     |
| Major release dates, EOL dates, latest stable, LTS                                          | Implemented and audited via `checkVersionStatus` | `versions` in `resource.base.schema.json`, `packages/catalog-core/src/version.ts` |
| Automated upstream release version observation                                              | Implemented (staging)                            | `scripts/check-upstream-releases.ts` (`staging/weekly-freshness/`)                |
| Separate original creator, creation date, first public release, ownership/transfer timeline | Designed, not yet implemented                    | Proposed `history` block in schema v2.1                                           |
| Dated, source-attributed adoption and repository activity snapshots                         | Designed, not yet implemented                    | Proposed `staging/metrics/` + generated `metrics.json` artifact                   |

## 7.1 Historical lineage model (v2.1 schema design)

Slow-changing historical facts belong in canonical frontmatter under an optional `history` object (validated by `resource.base.schema.json` v2.1), because they rarely mutate and directly inform architectural trust:

```yaml
history:
  original_creator:
    name: "Michael Stonebraker / UC Berkeley POSTGRES project"
    type: "academic_group"
  created_year: 1986
  first_public_release_at: "1996-07-08"
  ownership_events:
    - date: "1996-07-08"
      event: "governance_formation"
      summary: "Community-led PostgreSQL Global Development Group formed."
      evidence_ids: ["ev-001"]
  major_milestones:
    - date: "2026-11-19"
      version: "19.0"
      summary: "PostgreSQL 19 major release with 5-year community support window."
      evidence_ids: ["ev-002"]
```

**Verification rule:** Never fabricate `created_year` or `first_public_release_at`. When an exact day is unavailable, store `null` or a verified year-only string (`"1986"`) accompanied by primary-source evidence (official project history page, initial GitHub release tag, or standards announcement).

### Ownership and governance change signals

Live Context.dev research on `2026-12-02` surfaced concrete examples of why ownership history must be tracked explicitly and verified against primary sources:

- `better-auth.com` surfaced `links.blog: "https://better-auth.com/blog/better-auth-joins-vercel"` in Context.dev's cached brand payload.
- `astral.sh` description referenced joining OpenAI's Codex team.
- `valkey.io` was created under the Linux Foundation as a BSD-3-Clause fork of Redis 7.2 following Redis licensing changes.

Because cached third-party descriptions can lag or misstate terms, ToolChain treats such discoveries strictly as **staging review leads**, requiring direct primary-source confirmation (official blog post or repository governance file) before updating `maintainer` or appending to `history.ownership_events[]`.

## 7.2 Separating volatile adoption metrics from canonical Markdown

Putting live GitHub star counts or weekly npm downloads inside `knowledge/resources/**/*.md` would cause hundreds of noisy PR diffs per week and immediately go stale. ToolChain enforces a strict separation:

- **Canonical Markdown (`knowledge/resources/`):** stable identity, technical architecture, version policy, compatibility edges, trade-offs, security model, and slow-changing history.
- **Generated / staged metric snapshots (`staging/metrics/` -> optional compiled `generated/indexes/metrics.json`):** time-stamped external observations collected read-only from authoritative APIs (GitHub API, npm downloads API, PyPI stats, crates.io API).

### Mandatory provenance envelope for every changing metric

Every metric observation MUST carry five metadata fields:

| Field                | Example                                                                        | Rule                                                |
| :------------------- | :----------------------------------------------------------------------------- | :-------------------------------------------------- |
| `metric_id`          | `npm_downloads_30d`, `github_stars`, `github_contributors_90d`, `releases_12m` | Explicit, unambiguous definition                    |
| `value`              | `12450000` (or `null` if unavailable)                                          | Never interpolated or estimated                     |
| `source_url`         | `https://api.npmjs.org/downloads/point/last-month/next`                        | Direct API or primary publication URL               |
| `observed_at`        | `2026-12-02`                                                                   | Exact ISO observation date                          |
| `measurement_period` | `trailing_30_days` \| `point_in_time` \| `trailing_365_days`                   | Never omit window scope                             |
| `collection_method`  | `npm_registry_api` \| `github_rest_api` \| `vendor_public_disclosure`          | Separates registry counts from self-reported claims |

## 7.3 Anti-distortion interpretation rules

ToolChain enforces five hard analytical guardrails across UI, CLI, MCP, and decision blueprints:

1. **Downloads do not equal unique users:** CI pipelines, Docker rebuilds, mirrors, and transitive dependencies inflate package download counts by orders of magnitude.
2. **Stars do not equal active adoption:** GitHub stars are cumulative and rarely removed when a project declines or is superseded.
3. **Commit recency does not equal maturity or safety:** A stable, feature-complete tool (such as SQLite or a finished RFC library) can have lower commit churn than a volatile pre-1.0 project while being far more production-ready.
4. **Never derive a single composite health score:** Present maintenance cadence, open-issue trends, license posture, security advisories, and adoption separately so engineers and agents evaluate them in context.
5. **Distinguish verified customer disclosures from marketing claims:** Publicly reported user counts must carry `collection_method: "vendor_public_disclosure"` and `source_tier: "tier4_community_unverified"` (never promoted to independent proof).
