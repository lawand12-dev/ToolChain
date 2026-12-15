---
schema_version: "2.0.0"
id: "tech:lightweight-charts"
record_revision: 3
kind: "library"
name: "Lightweight Charts"
aliases: []
summary: "TradingView lightweight financial charting library for the web."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "lightweight-charts", github_repo: "tradingview/lightweight-charts"}
links:
  official_site: "https://www.tradingview.com/lightweight-charts/"
  documentation: "https://tradingview.github.io/lightweight-charts/"
  repository: "https://github.com/tradingview/lightweight-charts"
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
  note: "Listed on the npm registry at version 5.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.4.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-07-08"},{"major":"2","status":"eol","released_at":"2020-02-25","snapshot_path":"knowledge/versions/tech-lightweight-charts/2.md","migration_url":"https://registry.npmjs.org/lightweight-charts"},{"major":"3","status":"eol","released_at":"2020-06-11","snapshot_path":"knowledge/versions/tech-lightweight-charts/3.md","migration_url":"https://registry.npmjs.org/lightweight-charts"},{"major":"4","status":"unknown","released_at":"2023-02-08"},{"major":"5","status":"current","released_at":"2025-01-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: TradingView lightweight financial charting library for the web."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:vue
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:echarts"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Lightweight Charts and ECharts both render interactive charts in the browser; Lightweight Charts focuses on financial charts while ECharts covers general visualization."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tradingview/lightweight-charts LICENSE at HEAD states Apache-2.0 terms for Lightweight Charts.", source_url: "https://raw.githubusercontent.com/tradingview/lightweight-charts/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tradingview/lightweight-charts release v5.4.0 confirms Lightweight Charts version 5.4.0.", source_url: "https://github.com/tradingview/lightweight-charts/releases/tag/v5.4.0", source_tier: "tier1_official_primary", version_scope: "5.4.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tradingview/lightweight-charts package.json manifest at HEAD identifies the lightweight-charts package.", source_url: "https://raw.githubusercontent.com/tradingview/lightweight-charts/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tradingview/lightweight-charts repository is published under the tradingview GitHub account and hosts the Lightweight Charts source."
    source_url: "https://github.com/tradingview/lightweight-charts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tradingview/lightweight-charts releases page lists versioned Lightweight Charts releases with their publication history."
    source_url: "https://github.com/tradingview/lightweight-charts/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lightweight Charts tutorials include a framework integrations section covering React."
    source_url: "https://tradingview.github.io/lightweight-charts/tutorials"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Lightweight Charts tutorials include a framework integrations section covering Vue."
    source_url: "https://tradingview.github.io/lightweight-charts/tutorials"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Apache ECharts site describes ECharts as an open-source JavaScript visualization library."
    source_url: "https://echarts.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "lightweight-charts"
  install_command: "npm install lightweight-charts"
  module_formats: ["esm"]
maintainer:
  name: tradingview-admin
  type: unknown
---

# Lightweight Charts

## Overview
TradingView lightweight financial charting library for the web.

## When to use
- You are working on a npm project and need: TradingView lightweight financial charting library for the web.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lightweight-charts
```

## Configuration and usage
See the upstream documentation at https://www.tradingview.com/lightweight-charts/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lightweight-charts version 5.4.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/lightweight-charts | 2026-12-12 |
| `ev-002` | Demand evidence: 1,825,957 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lightweight-charts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
