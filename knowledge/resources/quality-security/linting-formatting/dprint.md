---
schema_version: "2.0.0"
id: "tech:dprint"
record_revision: 2
kind: "developer_tool"
name: "dprint"
aliases: []
summary: "Pluggable and configurable code formatting platform written in Rust."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "dprint", github_repo: "dprint/dprint"}
links:
  official_site: null
  documentation: https://dprint.dev
  repository: "https://github.com/dprint/dprint"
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
  note: "Listed on the npm registry at version 0.66.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.66.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-06-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Pluggable and configurable code formatting platform written in Rust."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:prettier
    relation: integrates_with
    conditions: "dprint integrates Prettier formatting through the dprint-plugin-prettier plugin listed in its README."
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:biome"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "dprint and Biome both format code; dprint uses plugin formatters while Biome combines formatting and linting in one toolchain."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-007"]
  - target_id: "tech:rust"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The dprint code formatting platform is written in Rust."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dprint/dprint LICENSE file contains The MIT License text for dprint.", source_url: "https://github.com/dprint/dprint/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dprint documentation site at dprint.dev describes the dprint code formatting platform.", source_url: "https://dprint.dev/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official dprint/dprint repository contains the dprint code formatting platform source."
    source_url: "https://github.com/dprint/dprint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official dprint/dprint release 0.66.3 confirms dprint version 0.66.3."
    source_url: "https://github.com/dprint/dprint/releases/tag/0.66.3"
    source_tier: "tier1_official_primary"
    version_scope: "0.66.3"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/dprint/dprint). README for dprint/dprint describes “Pluggable and configurable code formatting platform written in Rust.” (heading: dprint); install tokens seen: n…'
    source_url: https://github.com/dprint/dprint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official dprint README lists dprint-plugin-prettier as a Prettier wrapper plugin for dprint."
    source_url: "https://github.com/dprint/dprint/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Biome site presents Biome as a toolchain for web projects including formatting and linting."
    source_url: "https://biomejs.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: dprint
  type: company
  url: https://github.com/dprint
spec:
  interface: cli
  install_methods:
    - npm
    - homebrew
  primary_workflows:
    - pluggable_code_formatting
  config_files:
    - dprint.json
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# dprint

## Overview
Pluggable and configurable code formatting platform written in Rust.

## When to use
- You are working on a npm project and need: Pluggable and configurable code formatting platform written in Rust.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dprint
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
- Latest stable recorded at creation: 0.66.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dprint version 0.66.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/dprint | 2026-12-12 |
| `ev-002` | Demand evidence: 640,184 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dprint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
