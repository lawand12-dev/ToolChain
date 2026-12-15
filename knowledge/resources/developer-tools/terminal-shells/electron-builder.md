---
schema_version: "2.0.0"
id: "tech:electron-builder"
record_revision: 2
kind: "developer_tool"
name: "electron-builder"
aliases: []
summary: "A complete solution to package and build a ready for distribution Electron app for MacOS, Windows and Linux with “auto update” support out of the box."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "electron-builder", github_repo: "electron-userland/electron-builder"}
links:
  official_site: null
  documentation: https://www.electron.build
  repository: "https://github.com/electron-userland/electron-builder"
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
  note: "Listed on the npm registry at version 26.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"26.18.0","lts":null,"tracked_majors":[{"major":"23","status":"eol","released_at":"2022-02-19"},{"major":"24","status":"unknown","released_at":"2023-03-04"},{"major":"25","status":"unknown","released_at":"2024-07-15"},{"major":"26","status":"current","released_at":"2025-01-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A complete solution to package and build a ready for distribution Electron app for MacOS, Windows and Linux with “auto update” support out of the box."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official electron-userland/electron-builder LICENSE at tag electron-builder@26.18.0 states electron-builder is distributed under the MIT License terms.", source_url: "https://github.com/electron-userland/electron-builder/blob/electron-builder@26.18.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "26.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official electron-userland/electron-builder repository contains the electron-builder source under packages/electron-builder and its release history.", source_url: "https://github.com/electron-userland/electron-builder", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official electron-userland/electron-builder repository is the home of the electron-builder package."
    source_url: "https://github.com/electron-userland/electron-builder"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official packages/electron-builder/package.json in electron-userland/electron-builder at tag electron-builder@26.18.0 lists chalk ^4.1.2 as a dependency of electron-builder."
    source_url: "https://github.com/electron-userland/electron-builder/blob/electron-builder@26.18.0/packages/electron-builder/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "26.18.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/electron-builder/package.json in electron-userland/electron-builder at tag electron-builder@26.18.0 lists fs-extra ^10.1.0 as a dependency of electron-builder."
    source_url: "https://github.com/electron-userland/electron-builder/blob/electron-builder@26.18.0/packages/electron-builder/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "26.18.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/electron-builder/package.json in electron-userland/electron-builder at tag electron-builder@26.18.0 lists yargs ^17.6.2 as a dependency of electron-builder."
    source_url: "https://github.com/electron-userland/electron-builder/blob/electron-builder@26.18.0/packages/electron-builder/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "26.18.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official electron-userland/electron-builder releases page publishes the electron-builder release history used for tracked majors."
    source_url: "https://github.com/electron-userland/electron-builder/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/electron-userland/electron-builder). README for electron-userland/electron-builder describes “A complete solution to package and build a ready for distribution Ele…'
    source_url: https://github.com/electron-userland/electron-builder
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official electron-userland/electron-builder releases page lists versioned electron-builder releases with publication dates."
    source_url: "https://github.com/electron-userland/electron-builder/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: electron-userland
  type: company
  url: https://github.com/electron-userland
spec:
  interface: cli
  install_methods:
    - npm
    - yarn
  primary_workflows:
    - electron_app_packaging
    - cross_platform_distribution_builds
  config_files:
    - package.json
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# electron-builder

## Overview
A complete solution to package and build a ready for distribution Electron app for MacOS, Windows and Linux with “auto update” support out of the box.

## When to use
- You are working on a npm project and need: A complete solution to package and build a ready for distribution Electron app for MacOS, Windows and Linux with “auto update” support out of the box.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install electron-builder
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
- Latest stable recorded at creation: 26.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists electron-builder version 26.18.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/electron-builder | 2026-12-12 |
| `ev-002` | Demand evidence: 10,067,999 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/electron-builder | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
