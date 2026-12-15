---
schema_version: "2.0.0"
id: "tech:chokidar"
record_revision: 3
kind: "developer_tool"
name: "chokidar"
aliases: []
summary: "Minimal and efficient cross-platform file watching library."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "chokidar", github_repo: "paulmillr/chokidar"}
links:
  official_site: null
  documentation: https://paulmillr.com
  repository: "https://github.com/paulmillr/chokidar"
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
  note: "Listed on the npm registry at version 6.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.0.1", lts: null, tracked_majors: [{major: "3", status: "unknown", released_at: "2019-05-02"}, {major: "4", status: "unknown", released_at: "2024-09-13"}, {major: "5", status: "unknown", released_at: "2025-11-25"}, {major: "6", status: "current", released_at: "2026-10-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Minimal and efficient cross-platform file watching library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:watchpack", relation: "alternative_to", status: "conditional", conditions: "Chokidar is a minimal cross-platform file watching library, while Watchpack is a wrapper library for directory and file watching.", evidence_ids: ["ev-001"]}
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Chokidar is a Node.js library for watching file-system changes cross-platform."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vite dev servers watch source files for HMR updates, the file-watching task Node.js tooling libraries such as Chokidar provide."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official paulmillr/chokidar LICENSE file contains MIT License terms for Chokidar.", source_url: "https://raw.githubusercontent.com/paulmillr/chokidar/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official paulmillr/chokidar repository presents Chokidar as a minimal and efficient cross-platform file watching library.", source_url: "https://github.com/paulmillr/chokidar", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official paulmillr/chokidar release 6.0.1 confirms latest stable version 6.0.1."
    source_url: "https://github.com/paulmillr/chokidar/releases/tag/6.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official paulmillr/chokidar releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/paulmillr/chokidar/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/paulmillr/chokidar). README for paulmillr/chokidar describes “Minimal and efficient cross-platform file watching library.” (heading: Chokidar ![Weekly downloads](h…'
    source_url: https://github.com/paulmillr/chokidar
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: paulmillr
  type: unknown
  url: https://github.com/paulmillr
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - cross_platform_file_watching
    - change_event_emission
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# chokidar

## Overview
Minimal and efficient cross-platform file watching library.

## When to use
- You are working on a npm project and need: Minimal and efficient cross-platform file watching library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install chokidar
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
- Latest stable recorded at creation: 6.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists chokidar version 6.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/chokidar | 2026-12-12 |
| `ev-002` | Demand evidence: 310,260,035 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/chokidar | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
