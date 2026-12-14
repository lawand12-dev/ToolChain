---
schema_version: "2.0.0"
id: "tech:watchpack"
record_revision: 1
kind: "developer_tool"
name: "watchpack"
aliases: []
summary: "Wrapper library for directory and file watching."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "watchpack", github_repo: "webpack/watchpack"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/watchpack"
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
  note: "Listed on the npm registry at version 2.6.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.6.4", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2016-12-30"}, {major: "2", status: "current", released_at: "2020-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Wrapper library for directory and file watching."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists watchpack version 2.6.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/watchpack", "source_tier": "tier2_registry_advisory", "version_scope": "2.6.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 78,632,428 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/watchpack", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:watchpack: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/watchpack).'
    source_url: https://github.com/webpack/watchpack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:graceful-fs for tech:watchpack: npm registry dependencies of watchpack@2.6.4: graceful-fs ^4.1.2 (source: https://registry.npmjs.org/watchpack).'
    source_url: https://registry.npmjs.org/watchpack
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:watchpack: versions.tracked_majors (source: https://github.com/webpack/watchpack/releases).'
    source_url: https://github.com/webpack/watchpack/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/watchpack). README for webpack/watchpack describes “Wrapper library for directory and file watching.” (heading: watchpack); install tokens seen: npm, npx;…'
    source_url: https://github.com/webpack/watchpack
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - directory_watching_for_build_tools
  config_files:
    - webpack.config.js
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# watchpack

## Overview
Wrapper library for directory and file watching.

## When to use
- You are working on a npm project and need: Wrapper library for directory and file watching.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install watchpack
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
- Latest stable recorded at creation: 2.6.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists watchpack version 2.6.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/watchpack | 2026-12-12 |
| `ev-002` | Demand evidence: 78,632,428 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/watchpack | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
