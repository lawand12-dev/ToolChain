---
schema_version: "2.0.0"
id: "tech:rimraf"
record_revision: 2
kind: "developer_tool"
name: "rimraf"
aliases: []
summary: "Cross-platform rm -rf replacement for recursively deleting files and directories."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "rimraf", github_repo: "isaacs/rimraf"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/rimraf/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/rimraf"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BlueOak-1.0.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BlueOak-1.0.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.1.4", lts: null, tracked_majors: [{major: "6", status: "current", released_at: "2026-12-12"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cross-platform rm -rf replacement for recursively deleting files and directories."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:fs-extra"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "rimraf recursively deletes paths cross-platform in Node while fs-extra adds recursive copy, move and emptyDir operations to Node fs; both manage filesystem trees."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "rimraf package.json description calls rimraf a deep deletion module for node like rm -rf."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/rimraf LICENSE.md contains the Blue Oak Model License 1.0.0 terms for rimraf.", source_url: "https://raw.githubusercontent.com/isaacs/rimraf/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rimraf package.json describes rimraf as a deep deletion module for node like rm -rf.", source_url: "https://raw.githubusercontent.com/isaacs/rimraf/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official rimraf package.json lists author Isaac Z. Schlueter for rimraf."
    source_url: "https://raw.githubusercontent.com/isaacs/rimraf/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official rimraf package.json declares dependency glob ^15.0.3 for rimraf."
    source_url: "https://raw.githubusercontent.com/isaacs/rimraf/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official isaacs/rimraf releases page publishes the rimraf release history used to track current majors."
    source_url: "https://github.com/isaacs/rimraf/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/isaacs/rimraf). README for isaacs/rimraf describes “Cross-platform rm -rf replacement for recursively deleting files and directories.” (heading: Major Changes); in…'
    source_url: https://github.com/isaacs/rimraf
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official fs-extra GitHub repository describes fs-extra as adding extra filesystem methods such as recursive copy, move and emptyDir to Node.js fs."
    source_url: "https://github.com/jprichardson/node-fs-extra"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: isaacs
  type: unknown
  url: https://github.com/isaacs
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - cross_platform_recursive_deletion
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# rimraf

## Overview
Cross-platform rm -rf replacement for recursively deleting files and directories.

## When to use
- You are working on a npm project and need: Cross-platform rm -rf replacement for recursively deleting files and directories.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install rimraf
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
- Latest stable recorded at creation: 6.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists rimraf version 6.1.4 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/rimraf | 2026-12-12 |
| `ev-002` | Demand evidence: 219,470,285 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/rimraf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
