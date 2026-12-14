---
schema_version: "2.0.0"
id: "tech:echarts-for-react"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists echarts-for-react version 3.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/echarts-for-react", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,218,891 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/echarts-for-react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms echarts-for-react module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/echarts-for-react","source_tier":"tier2_registry_advisory","version_scope":"3.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:echarts-for-react: maintainer.name, maintainer.type (source: https://registry.npmjs.org/echarts-for-react).'
    source_url: https://registry.npmjs.org/echarts-for-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fast-deep-equal for tech:echarts-for-react: npm registry dependencies of echarts-for-react@3.1.0: ^3.1.3 (source: https://registry.npmjs.org/echarts-for-react).'
    source_url: https://registry.npmjs.org/echarts-for-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tslib for tech:echarts-for-react: npm registry dependencies of echarts-for-react@3.1.0: ^2.3.0 (source: https://registry.npmjs.org/echarts-for-react).'
    source_url: https://registry.npmjs.org/echarts-for-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/echarts-for-react). npm time: major 1 last published 2017-06-16; major 3 first published 2021-02-07; zero publishes since'
    source_url: https://registry.npmjs.org/echarts-for-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/hustcc/echarts-for-react). README: ''The simplest, and the best React wrapper for Apache ECharts.'''
    source_url: https://github.com/hustcc/echarts-for-react
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
