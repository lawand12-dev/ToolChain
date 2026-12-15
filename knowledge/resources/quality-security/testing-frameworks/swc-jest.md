---
schema_version: "2.0.0"
id: "tech:swc-jest"
record_revision: 2
kind: "developer_tool"
name: "@swc/jest"
aliases: []
summary: '@swc/jest is a Jest transformer for swc, one of the various npm packages for the SWC project listed in the @swc/pkgs repository.'
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@swc/jest", github_repo: "swc-project/pkgs"}
links:
  official_site: null
  documentation: "https://swc.rs/docs/usage/jest"
  repository: "https://github.com/swc-project/pkgs"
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
  note: "Listed on the npm registry at version 0.2.39 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.39", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: swc integration for jest."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:swc
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@swc/jest integrates with Jest as a transformer that transpiles test files with SWC."
    status: "verified"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:babel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both transform JavaScript in Jest pipelines; @swc/jest uses SWC while Babel uses its own transpiler pipeline."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official swc-project/pkgs packages/jest/package.json declares @swc/jest version 0.2.39 under the MIT License.", source_url: "https://github.com/swc-project/pkgs/blob/main/packages/jest/package.json", source_tier: "tier1_official_primary", version_scope: "0.2.39", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official SWC documentation describes using SWC as a Jest transformer via @swc/jest.", source_url: "https://swc.rs/docs/usage/jest", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official swc-project/pkgs repository describes various npm packages for the SWC project, including @swc/jest as a Jest transformer for SWC."
    source_url: "https://github.com/swc-project/pkgs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official swc-project/pkgs packages/jest/package.json at HEAD lists @swc/core under peerDependencies for @swc/jest."
    source_url: "https://github.com/swc-project/pkgs/blob/main/packages/jest/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.39"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/swc-project/pkgs). README for swc-project/pkgs describes “swc integration for jest.” (heading: @swc/pkgs); install tokens seen: npm.'
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/swc-project/pkgs). README: ''Various npm packages for the SWC project.'' ''- @swc/jest: A jest transformer for swc.'''
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Jest site presents Jest as a JavaScript testing framework."
    source_url: "https://jestjs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Babel site presents Babel as a JavaScript compiler."
    source_url: "https://babeljs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: swc-project
  type: company
  url: https://github.com/swc-project
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - jest_transformation_with_swc
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# @swc/jest

## Overview
swc integration for jest.

## When to use
- You are working on a npm project and need: swc integration for jest.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @swc/jest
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
- Latest stable recorded at creation: 0.2.39 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @swc/jest version 0.2.39 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@swc%2fjest | 2026-12-12 |
| `ev-002` | Demand evidence: 12,044,349 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@swc%2Fjest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
