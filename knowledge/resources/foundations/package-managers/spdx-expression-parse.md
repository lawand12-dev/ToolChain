---
schema_version: "2.0.0"
id: "tech:spdx-expression-parse"
record_revision: 2
kind: "library"
name: "spdx-expression-parse"
aliases: []
summary: spdx-expression-parse parses SPDX license expression strings describing license terms into consistently structured ECMAScript objects, throwing on invalid expressions such as 'Apache 2'.
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {"npm_package":"spdx-expression-parse","github_repo":"jslicense/spdx-expression-parse.js"}
links:
  official_site: null
  documentation: "https://github.com/jslicense/spdx-expression-parse.js/blob/HEAD/README.md"
  repository: "https://github.com/jslicense/spdx-expression-parse.js"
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
  note: "Listed on the npm registry at version 5.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.0", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: parse SPDX license expressions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:spdx-license-ids
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: "resource:spdx-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "spdx-expression-parse parses license expressions defined by the SPDX specification into structured objects."
    status: "verified"
    evidence_ids: ["ev-005", "ev-008"]
  - target_id: "tech:spdx-correct"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "spdx-correct repairs invalid SPDX expressions while spdx-expression-parse parses valid expressions into objects."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jslicense/spdx-expression-parse.js LICENSE file is the MIT License text.", source_url: "https://raw.githubusercontent.com/jslicense/spdx-expression-parse.js/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jslicense/spdx-expression-parse.js README describes parsing SPDX license expressions into structured objects.", source_url: "https://github.com/jslicense/spdx-expression-parse.js/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official jslicense/spdx-expression-parse.js package.json at HEAD lists spdx-license-ids ^3.0.0 under dependencies."
    source_url: "https://github.com/jslicense/spdx-expression-parse.js/blob/master/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "5.0.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official jslicense/spdx-expression-parse.js repository presents the spdx-expression-parse package."
    source_url: "https://github.com/jslicense/spdx-expression-parse.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jslicense/spdx-expression-parse.js). npm registry spdx-expression-parse@5.0.0 (main/types/exports inspected) plus README for jslicense/spdx-expression-parse.js des…'
    source_url: https://github.com/jslicense/spdx-expression-parse.js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://www.npmjs.com/package/spdx-expression-parse). Registry channel=registry (npm package page for spdx-expression-parse; spec.package_name matches): ''This package parses SPDX license e…'
    source_url: https://www.npmjs.com/package/spdx-expression-parse
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "The jslicense/spdx-expression-parse.js repository README describes the spdx-expression-parse package for SPDX expressions."
    source_url: "https://github.com/jslicense/spdx-expression-parse.js/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official SPDX site describes the SPDX open standard for software bill of materials and license expressions."
    source_url: "https://spdx.dev/"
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
  package_name: spdx-expression-parse
  install_command: npm install spdx-expression-parse
  module_formats:
    - cjs
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# spdx-expression-parse

## Overview
parse SPDX license expressions.

## When to use
- You are working on a npm project and need: parse SPDX license expressions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install spdx-expression-parse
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
- Latest stable recorded at creation: 5.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists spdx-expression-parse version 5.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/spdx-expression-parse | 2026-12-12 |
| `ev-002` | Demand evidence: 75,655,029 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/spdx-expression-parse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
