---
schema_version: "2.0.0"
id: "tech:vercel-speed-insights"
record_revision: 3
kind: "library"
name: "@vercel/speed-insights"
aliases: []
summary: "Speed Insights is a tool for measuring web performance and providing suggestions for improvement."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@vercel/speed-insights", github_repo: "vercel/speed-insights"}
links:
  official_site: null
  documentation: https://vercel.com/docs/speed-insights
  repository: "https://github.com/vercel/speed-insights"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-09-06"},{"major":"1","status":"unknown","released_at":"2023-12-07"},{"major":"2","status":"current","released_at":"2026-03-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Speed Insights is a tool for measuring web performance and providing suggestions for improvement."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:nextjs
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:nuxt
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:svelte
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:sveltekit
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vercel/speed-insights LICENSE at v2.1.1 states MIT license terms.", source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vercel/speed-insights releases page publishes versioned releases and release activity for @vercel/speed-insights.", source_url: "https://github.com/vercel/speed-insights/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares the @vercel/speed-insights package.", source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official vercel/speed-insights repository is the source repository for @vercel/speed-insights."
    source_url: "https://github.com/vercel/speed-insights"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vercel/speed-insights repository contains the Speed Insights source code and project documentation."
    source_url: "https://github.com/vercel/speed-insights"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares vue as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares next as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares nuxt as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares react as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares svelte as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official vercel/speed-insights packages/web/package.json at v2.1.1 declares @sveltejs/kit as an optional peerDependency of @vercel/speed-insights@2.1.1."
    source_url: "https://github.com/vercel/speed-insights/blob/v2.1.1/packages/web/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official vercel/speed-insights releases page lists releases with publication dates used for lifecycle classification of tracked majors."
    source_url: "https://github.com/vercel/speed-insights/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@vercel/speed-insights"
  install_command: "npm install @vercel/speed-insights"
  module_formats: ["esm", "cjs"]
maintainer:
  name: matheuss
  type: unknown
---

# @vercel/speed-insights

## Overview
Speed Insights is a tool for measuring web performance and providing suggestions for improvement.

## When to use
- You are working on a npm project and need: Speed Insights is a tool for measuring web performance and providing suggestions for improvement.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @vercel/speed-insights
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @vercel/speed-insights version 2.1.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@vercel%2fspeed-insights | 2026-12-12 |
| `ev-002` | Demand evidence: 6,807,581 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@vercel%2Fspeed-insights | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
