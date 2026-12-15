---
schema_version: "2.0.0"
id: "tech:hygen"
record_revision: 2
kind: "developer_tool"
name: "hygen"
aliases: []
summary: "The scalable code generator that saves you time."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "hygen", github_repo: "jondot/hygen"}
links:
  official_site: null
  documentation: "https://github.com/jondot/hygen/blob/HEAD/README.md"
  repository: "https://github.com/jondot/hygen"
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
  note: "Listed on the npm registry at version 6.2.11 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.11","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-02-22"},{"major":"2","status":"eol","released_at":"2018-12-26","snapshot_path":"knowledge/versions/tech-hygen/2.md","migration_url":"https://registry.npmjs.org/hygen"},{"major":"3","status":"eol","released_at":"2019-02-25","snapshot_path":"knowledge/versions/tech-hygen/3.md","migration_url":"https://registry.npmjs.org/hygen"},{"major":"4","status":"unknown","released_at":"2019-03-10"},{"major":"5","status":"unknown","released_at":"2019-10-21"},{"major":"6","status":"current","released_at":"2020-07-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The scalable code generator that saves you time."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:types-node
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:degit
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:ejs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:enquirer
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:ora
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jondot/hygen LICENSE.txt file presents the license terms for hygen.", source_url: "https://github.com/jondot/hygen/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jondot/hygen README describes hygen and its usage.", source_url: "https://github.com/jondot/hygen/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official jondot/hygen repository presents the source code and project information for hygen."
    source_url: "https://github.com/jondot/hygen"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official jondot/hygen package.json manifest lists types/node as a dependency, supporting the requires relationship with tech:types-node."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jondot/hygen package.json manifest lists chalk as a dependency, supporting the requires relationship with tech:chalk."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jondot/hygen package.json manifest lists debug as a dependency, supporting the requires relationship with tech:debug."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jondot/hygen package.json manifest lists degit as a dependency, supporting the requires relationship with tech:degit."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jondot/hygen package.json manifest lists ejs as a dependency, supporting the requires relationship with tech:ejs."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official jondot/hygen package.json manifest lists enquirer as a dependency, supporting the requires relationship with tech:enquirer."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official jondot/hygen package.json manifest lists execa as a dependency, supporting the requires relationship with tech:execa."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official jondot/hygen package.json manifest lists fs-extra as a dependency, supporting the requires relationship with tech:fs-extra."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official jondot/hygen package.json manifest lists ora as a dependency, supporting the requires relationship with tech:ora."
    source_url: "https://github.com/jondot/hygen/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official jondot/hygen releases page publishes the 6.x release history for hygen."
    source_url: "https://github.com/jondot/hygen/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jondot/hygen). README for jondot/hygen describes “The scalable code generator that saves you time.” (heading: Features); install tokens seen: npm, npx, homebrew.'
    source_url: https://github.com/jondot/hygen
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-015"
    claim: "Official jondot/hygen releases page lists versioned hygen releases across its history."
    source_url: "https://github.com/jondot/hygen/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jondot
  type: unknown
  url: https://github.com/jondot
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - homebrew
  primary_workflows:
    - code_generation
    - template_based_scaffolding
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# hygen

## Overview
The scalable code generator that saves you time.

## When to use
- You are working on a npm project and need: The scalable code generator that saves you time.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install hygen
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
- Latest stable recorded at creation: 6.2.11 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists hygen version 6.2.11 under license MIT (accessed 2026-12-12). | registry.npmjs.org/hygen | 2026-12-12 |
| `ev-002` | Demand evidence: 553,993 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/hygen | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
