---
schema_version: "2.0.0"
id: "tech:testing-library-vue"
record_revision: 1
kind: "developer_tool"
name: "@testing-library/vue"
aliases: []
summary: "Simple and complete Vue DOM testing utilities that encourage good testing practices."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/vue", github_repo: "testing-library/vue-testing-library"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/testing-library/vue-testing-library"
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
  note: "Listed on the npm registry at version 8.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-12-07"},{"major":"1","status":"eol","released_at":"2019-06-01","snapshot_path":"knowledge/versions/tech-testing-library-vue/1.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fvue"},{"major":"2","status":"eol","released_at":"2019-08-13","snapshot_path":"knowledge/versions/tech-testing-library-vue/2.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fvue"},{"major":"3","status":"eol","released_at":"2019-08-19","snapshot_path":"knowledge/versions/tech-testing-library-vue/3.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fvue"},{"major":"4","status":"eol","released_at":"2019-10-09","snapshot_path":"knowledge/versions/tech-testing-library-vue/4.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fvue"},{"major":"5","status":"unknown","released_at":"2020-03-13"},{"major":"6","status":"eol","released_at":"2020-10-31","snapshot_path":"knowledge/versions/tech-testing-library-vue/6.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fvue"},{"major":"7","status":"unknown","released_at":"2023-03-11"},{"major":"8","status":"current","released_at":"2023-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple and complete Vue DOM testing utilities that encourage good testing practices."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:testing-library-dom
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @testing-library/vue version 8.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@testing-library%2fvue", "source_tier": "tier2_registry_advisory", "version_scope": "8.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,263,860 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@testing-library%2Fvue", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-vue: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/testing-library/vue-testing-library).'
    source_url: https://github.com/testing-library/vue-testing-library
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:testing-library-dom for tech:testing-library-vue: npm registry dependencies of @testing-library/vue@8.1.0: @testing-library/dom ^9.3.3 (source: https://registry.npmjs.org/%40testing-library%2Fvue).'
    source_url: https://registry.npmjs.org/%40testing-library%2Fvue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-vue: versions.tracked_majors (source: https://github.com/testing-library/vue-testing-library/releases).'
    source_url: https://github.com/testing-library/vue-testing-library/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testing-library/vue-testing-library). README for testing-library/vue-testing-library describes “Simple and complete Vue DOM testing utilities that encourage good t…'
    source_url: https://github.com/testing-library/vue-testing-library
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40testing-library%2Fvue). npm time: major 1 last published 2019-07-30; major 6 first published 2020-10-31; zero publishes since || npm time: maj…'
    source_url: https://registry.npmjs.org/%40testing-library%2Fvue
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/testing-library/vue-testing-library/releases?per_page=100&page=1). github releases testing-library/vue-testing-library: major 0 last tag 0.16.0…'
    source_url: https://api.github.com/repos/testing-library/vue-testing-library/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: testing-library
  type: company
  url: https://github.com/testing-library
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - vue_component_testing
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# @testing-library/vue

## Overview
Simple and complete Vue DOM testing utilities that encourage good testing practices.

## When to use
- You are working on a npm project and need: Simple and complete Vue DOM testing utilities that encourage good testing practices.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/vue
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
- Latest stable recorded at creation: 8.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/vue version 8.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fvue | 2026-12-12 |
| `ev-002` | Demand evidence: 1,263,860 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library%2Fvue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
