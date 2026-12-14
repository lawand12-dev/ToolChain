---
schema_version: "2.0.0"
id: "tech:lightweight-charts"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists lightweight-charts version 5.4.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/lightweight-charts", "source_tier": "tier2_registry_advisory", "version_scope": "5.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,825,957 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/lightweight-charts", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms lightweight-charts module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/lightweight-charts","source_tier":"tier2_registry_advisory","version_scope":"5.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:lightweight-charts: maintainer.name, maintainer.type (source: https://registry.npmjs.org/lightweight-charts).'
    source_url: https://registry.npmjs.org/lightweight-charts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/lightweight-charts). npm time: major 1 last published 2020-02-21; major 4 first published 2023-02-08; zero publishes since || npm time: major 2 l…'
    source_url: https://registry.npmjs.org/lightweight-charts
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:react for tech:lightweight-charts: Search-driven official Lightweight Charts tutorials Framework integrations: ''This section contains some tutorials how to use Lightweight Charts™ with some popular…'
    source_url: https://tradingview.github.io/lightweight-charts/tutorials
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:vue for tech:lightweight-charts: Search-driven official Lightweight Charts tutorials Framework integrations: ''This section contains some tutorials how to use Lightweight Charts™ with some popular…'
    source_url: https://tradingview.github.io/lightweight-charts/tutorials
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
