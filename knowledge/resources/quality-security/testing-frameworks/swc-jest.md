---
schema_version: "2.0.0"
id: "tech:swc-jest"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.2.39", lts: null, tracked_majors: []}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @swc/jest version 0.2.39 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@swc%2fjest", "source_tier": "tier2_registry_advisory", "version_scope": "0.2.39", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 12,044,349 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@swc%2Fjest", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:swc-jest: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/swc-project/pkgs).'
    source_url: https://github.com/swc-project/pkgs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:swc for tech:swc-jest: npm registry peerDependencies of @swc/jest@0.2.39: @swc/core@* (source: https://registry.npmjs.org/%40swc%2Fjest).'
    source_url: https://registry.npmjs.org/%40swc%2Fjest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
