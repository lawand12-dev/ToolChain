---
schema_version: "2.0.0"
id: "tech:echarts-for-react"
record_revision: 3
kind: "library"
name: "ECharts for React"
aliases: []
summary: ECharts for React is described as the simplest, and the best React wrapper for Apache ECharts.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "echarts-for-react", github_repo: "hustcc/echarts-for-react"}
links:
  official_site: null
  documentation: "https://github.com/hustcc/echarts-for-react/blob/HEAD/README.md"
  repository: "https://github.com/hustcc/echarts-for-react"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-06-03"},{"major":"2","status":"unknown","released_at":"2017-09-10"},{"major":"3","status":"current","released_at":"2021-02-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React wrapper for Apache ECharts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:echarts"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "echarts-for-react wraps Apache ECharts for use in React components."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official hustcc/echarts-for-react LICENSE at HEAD states MIT terms for ECharts for React.", source_url: "https://raw.githubusercontent.com/hustcc/echarts-for-react/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official hustcc/echarts-for-react release v3.1.0 confirms ECharts for React version 3.1.0.", source_url: "https://github.com/hustcc/echarts-for-react/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official hustcc/echarts-for-react package.json manifest at HEAD identifies the echarts-for-react package.", source_url: "https://raw.githubusercontent.com/hustcc/echarts-for-react/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hustcc/echarts-for-react repository is published under the hustcc GitHub account and hosts the ECharts for React source."
    source_url: "https://github.com/hustcc/echarts-for-react"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hustcc/echarts-for-react package.json manifest at HEAD lists fast-deep-equal for the echarts-for-react package."
    source_url: "https://raw.githubusercontent.com/hustcc/echarts-for-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official hustcc/echarts-for-react package.json manifest at HEAD lists tslib for the echarts-for-react package."
    source_url: "https://raw.githubusercontent.com/hustcc/echarts-for-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official hustcc/echarts-for-react releases page lists versioned ECharts for React releases with their publication history."
    source_url: "https://github.com/hustcc/echarts-for-react/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hustcc/echarts-for-react). README: ''The simplest, and the best React wrapper for Apache ECharts.'''
    source_url: https://github.com/hustcc/echarts-for-react
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Apache ECharts site describes ECharts as an open-source JavaScript visualization library."
    source_url: "https://echarts.apache.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "echarts-for-react"
  install_command: "npm install echarts-for-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: atool
  type: unknown
---

# ECharts for React

## Overview
React wrapper for Apache ECharts.

## When to use
- You are working on a npm project and need: React wrapper for Apache ECharts.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install echarts-for-react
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
- Latest stable recorded at creation: 3.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists echarts-for-react version 3.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/echarts-for-react | 2026-12-12 |
| `ev-002` | Demand evidence: 2,218,891 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/echarts-for-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
