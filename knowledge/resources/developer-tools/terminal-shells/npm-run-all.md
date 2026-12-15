---
schema_version: "2.0.0"
id: "tech:npm-run-all"
record_revision: 2
kind: "developer_tool"
name: "npm-run-all"
aliases: []
summary: "A CLI tool to run multiple npm-scripts in parallel or sequential."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "npm-run-all", github_repo: "mysticatea/npm-run-all"}
links:
  official_site: null
  documentation: "https://github.com/mysticatea/npm-run-all/blob/HEAD/README.md"
  repository: "https://github.com/mysticatea/npm-run-all"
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
  note: "Listed on the npm registry at version 4.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.1.5", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2015-03-24"}, {major: "2", status: "unknown", released_at: "2016-05-11"}, {major: "3", status: "unknown", released_at: "2016-08-17"}, {major: "4", status: "current", released_at: "2016-12-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A CLI tool to run multiple npm-scripts in parallel or sequential."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ansi-styles
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:read-pkg
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mysticatea/npm-run-all LICENSE file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mysticatea/npm-run-all repository is the project repository presenting the npm-run-all source.", source_url: "https://github.com/mysticatea/npm-run-all", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official mysticatea/npm-run-all repository presents the npm-run-all project maintained in that repository."
    source_url: "https://github.com/mysticatea/npm-run-all"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official mysticatea/npm-run-all package.json manifest at HEAD lists ansi-styles in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official mysticatea/npm-run-all package.json manifest at HEAD lists chalk in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mysticatea/npm-run-all package.json manifest at HEAD lists cross-spawn in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mysticatea/npm-run-all package.json manifest at HEAD lists minimatch in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official mysticatea/npm-run-all package.json manifest at HEAD lists read-pkg in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/mysticatea/npm-run-all/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official mysticatea/npm-run-all releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/mysticatea/npm-run-all/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: ev-010
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/mysticatea/npm-run-all). README for mysticatea/npm-run-all describes “A CLI tool to run multiple npm-scripts in parallel or sequential.” (heading: npm-run-all); in…'
    source_url: https://github.com/mysticatea/npm-run-all
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: mysticatea
  type: unknown
  url: https://github.com/mysticatea
spec:
  interface: cli
  install_methods:
    - npm
    - yarn
  primary_workflows:
    - parallel_npm_script_running
    - sequential_script_orchestration
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# npm-run-all

## Overview
A CLI tool to run multiple npm-scripts in parallel or sequential.

## When to use
- You are working on a npm project and need: A CLI tool to run multiple npm-scripts in parallel or sequential.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install npm-run-all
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
- Latest stable recorded at creation: 4.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists npm-run-all version 4.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/npm-run-all | 2026-12-12 |
| `ev-002` | Demand evidence: 5,688,254 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/npm-run-all | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
