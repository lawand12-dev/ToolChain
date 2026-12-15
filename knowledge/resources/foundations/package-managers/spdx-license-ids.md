---
schema_version: "2.0.0"
id: "tech:spdx-license-ids"
record_revision: 2
kind: "library"
name: "spdx-license-ids"
aliases: []
summary: spdx-license-ids is a list of SPDX license identifiers, with a Node.js API exposing all license IDs except the currently deprecated ones.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "spdx-license-ids", github_repo: "jslicense/spdx-license-ids"}
links:
  official_site: null
  documentation: https://spdx.org/licenses/
  repository: "https://github.com/jslicense/spdx-license-ids"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "CC0-1.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "CC0-1.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.0.24 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.24", lts: null, tracked_majors: [{major: "3", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A list of SPDX license identifiers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept CC0-1.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: resource:spdx-specification
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:spdx-expression-parse"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "spdx-expression-parse parses SPDX license expressions whose identifiers come from SPDX license lists such as spdx-license-ids."
    status: "conditional"
    evidence_ids: ["ev-007", "ev-005"]
  - target_id: "tech:spdx-correct"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "spdx-correct loads and processes the spdx-license-ids package when correcting license expressions."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jslicense/spdx-license-ids package.json lists spdx-license-ids version 3.0.24 under the CC0-1.0 license.", source_url: "https://github.com/jslicense/spdx-license-ids/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "3.0.24", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official spdx-license-ids README describes the package as a list of SPDX license identifiers with a Node.js API returning license IDs.", source_url: "https://github.com/jslicense/spdx-license-ids/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official jslicense/spdx-license-ids repository contains the SPDX license identifier list as index.json data."
    source_url: "https://github.com/jslicense/spdx-license-ids"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jslicense/spdx-license-ids). npm registry spdx-license-ids@3.0.24 (main/types/exports inspected) plus README for jslicense/spdx-license-ids describing “A list of S…'
    source_url: https://github.com/jslicense/spdx-license-ids
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-005"
    claim: "Official spdx-license-ids README describes the package as a list of SPDX license identifiers linking to the SPDX licenses list."
    source_url: "https://raw.githubusercontent.com/jslicense/spdx-license-ids/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jslicense/spdx-license-ids). README: ''A list of SPDX license identifiers'' and the Node.js API returns all license IDs except for the currently deprecated ones.'
    source_url: https://github.com/jslicense/spdx-license-ids
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official jslicense/spdx-expression-parse.js repository parses SPDX license expression strings into constituent license terms."
    source_url: "https://github.com/jslicense/spdx-expression-parse.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official jslicense/spdx-correct.js README states the package loads and processes the spdx-license-ids package."
    source_url: "https://github.com/jslicense/spdx-correct.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jslicense
  type: company
  url: https://github.com/jslicense
spec:
  package_ecosystem: npm
  package_name: spdx-license-ids
  install_command: npm install spdx-license-ids
  module_formats:
    - cjs
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: true
---

# spdx-license-ids

## Overview
A list of SPDX license identifiers.

## When to use
- You are working on a npm project and need: A list of SPDX license identifiers.

## When to avoid
- Your license policy cannot accept CC0-1.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install spdx-license-ids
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
- Latest stable recorded at creation: 3.0.24 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists spdx-license-ids version 3.0.24 under license CC0-1.0 (accessed 2026-12-12). | registry.npmjs.org/spdx-license-ids | 2026-12-12 |
| `ev-002` | Demand evidence: 66,593,783 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/spdx-license-ids | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
