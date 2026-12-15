---
schema_version: "2.0.0"
id: "tech:stryker-mutator-core"
record_revision: 2
kind: "developer_tool"
name: "@stryker-mutator/core"
aliases: []
summary: "The extendable JavaScript mutation testing framework."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@stryker-mutator/core", github_repo: "stryker-mutator/stryker-js"}
links:
  official_site: "https://stryker-mutator.io/"
  documentation: "https://stryker-mutator.io/docs/"
  repository: "https://github.com/stryker-mutator/stryker-js"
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
  note: "Listed on the npm registry at version 10.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-24"},{"major":"4","status":"eol","released_at":"2020-10-07","snapshot_path":"knowledge/versions/tech-stryker-mutator-core/4.md","migration_url":"https://registry.npmjs.org/%40stryker-mutator%2Fcore"},{"major":"5","status":"eol","released_at":"2021-05-14","snapshot_path":"knowledge/versions/tech-stryker-mutator-core/5.md","migration_url":"https://registry.npmjs.org/%40stryker-mutator%2Fcore"},{"major":"6","status":"eol","released_at":"2022-05-03","snapshot_path":"knowledge/versions/tech-stryker-mutator-core/6.md","migration_url":"https://registry.npmjs.org/%40stryker-mutator%2Fcore"},{"major":"7","status":"eol","released_at":"2023-06-02","snapshot_path":"knowledge/versions/tech-stryker-mutator-core/7.md","migration_url":"https://registry.npmjs.org/%40stryker-mutator%2Fcore"},{"major":"8","status":"unknown","released_at":"2023-11-30"},{"major":"9","status":"unknown","released_at":"2025-05-13"},{"major":"10","status":"current","released_at":"2026-08-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The extendable JavaScript mutation testing framework."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:rxjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:tree-kill
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stryker-mutator/stryker-js LICENSE file sets out the license terms for @stryker-mutator/core.", source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official stryker-mutator/stryker-js repository contains the @stryker-mutator/core source code and README documentation.", source_url: "https://github.com/stryker-mutator/stryker-js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official stryker-mutator/stryker-js package.json defines the @stryker-mutator/core package configuration."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists ajv in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists chalk in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists commander in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official stryker-mutator/stryker-js package.json lists execa in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official stryker-mutator/stryker-js package.json lists minimatch in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists rxjs in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists semver in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists tree-kill in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official stryker-mutator/stryker-js packages/core/package.json lists tslib in its dependency declarations for @stryker-mutator/core."
    source_url: "https://github.com/stryker-mutator/stryker-js/blob/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official stryker-mutator/stryker-js releases page publishes the @stryker-mutator/core release history, including the 10.x line."
    source_url: "https://github.com/stryker-mutator/stryker-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/stryker-mutator/stryker-js). README for stryker-mutator/stryker-js describes “The extendable JavaScript mutation testing framework.” (heading: StrykerJS); install…'
    source_url: https://github.com/stryker-mutator/stryker-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-015"
    claim: "Official stryker-mutator/stryker-js releases page lists versioned @stryker-mutator/core releases across its release history."
    source_url: "https://github.com/stryker-mutator/stryker-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official stryker-mutator/stryker-js release v10.1.1 confirms latest stable version 10.1.1 of Stryker Core."
    source_url: "https://github.com/stryker-mutator/stryker-js/releases/tag/v10.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "10.1.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: stryker-mutator
  type: company
  url: https://github.com/stryker-mutator
spec:
  interface: cli
  install_methods:
    - npx
    - pnpm
  primary_workflows:
    - mutation_testing
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# @stryker-mutator/core

## Overview
The extendable JavaScript mutation testing framework.

## When to use
- You are working on a npm project and need: The extendable JavaScript mutation testing framework.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @stryker-mutator/core
```

## Configuration and usage
See the upstream documentation at https://stryker-mutator.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 10.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @stryker-mutator/core version 10.1.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@stryker-mutator%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 9,287,691 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@stryker-mutator%2Fcore | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
