---
schema_version: "2.0.0"
id: "tech:depcheck"
record_revision: 2
kind: "developer_tool"
name: "depcheck"
aliases: []
summary: depcheck analyzes project dependencies to see how each dependency is used, which dependencies are useless, and which are missing from package.json.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "depcheck", github_repo: "depcheck/depcheck"}
links:
  official_site: null
  documentation: "https://github.com/depcheck/depcheck/blob/HEAD/README.md"
  repository: "https://github.com/depcheck/depcheck"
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
  note: "Listed on the npm registry at version 1.4.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.4.7","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-09-20"},{"major":"1","status":"current","released_at":"2020-07-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Check dependencies in your node module."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:cosmiconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official depcheck/depcheck LICENSE file presents the license terms for depcheck.", source_url: "https://github.com/depcheck/depcheck/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official depcheck/depcheck README describes depcheck and its usage.", source_url: "https://github.com/depcheck/depcheck/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official depcheck/depcheck repository presents the source code and project information for depcheck."
    source_url: "https://github.com/depcheck/depcheck"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official depcheck/depcheck package.json manifest lists cosmiconfig as a dependency, supporting the requires relationship with tech:cosmiconfig."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official depcheck/depcheck package.json manifest lists debug as a dependency, supporting the requires relationship with tech:debug."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official depcheck/depcheck package.json manifest lists ignore as a dependency, supporting the requires relationship with tech:ignore."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official depcheck/depcheck package.json manifest lists js-yaml as a dependency, supporting the requires relationship with tech:js-yaml."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official depcheck/depcheck package.json manifest lists lodash as a dependency, supporting the requires relationship with tech:lodash."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official depcheck/depcheck package.json manifest lists minimatch as a dependency, supporting the requires relationship with tech:minimatch."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official depcheck/depcheck package.json manifest lists semver as a dependency, supporting the requires relationship with tech:semver."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official depcheck/depcheck package.json manifest lists yargs as a dependency, supporting the requires relationship with tech:yargs."
    source_url: "https://github.com/depcheck/depcheck/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official depcheck/depcheck releases page publishes the 1.x release history for depcheck."
    source_url: "https://github.com/depcheck/depcheck/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/depcheck/depcheck). README for depcheck/depcheck describes “Check dependencies in your node module.” (heading: depcheck); install tokens seen: npm, npx.'
    source_url: https://github.com/depcheck/depcheck
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-014"
    claim: "Official depcheck/depcheck releases page lists versioned depcheck releases across its history."
    source_url: "https://github.com/depcheck/depcheck/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-015
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/depcheck/depcheck). README: ''Depcheck is a tool for analyzing the dependencies in a project to see: how each dependency is used, which dependencies are useless, and whic…'
    source_url: https://github.com/depcheck/depcheck
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: depcheck
  type: company
  url: https://github.com/depcheck
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - unused_dependency_detection
    - dependency_audit
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# depcheck

## Overview
Check dependencies in your node module.

## When to use
- You are working on a npm project and need: Check dependencies in your node module.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install depcheck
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
- Latest stable recorded at creation: 1.4.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists depcheck version 1.4.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/depcheck | 2026-12-12 |
| `ev-002` | Demand evidence: 2,002,709 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/depcheck | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
