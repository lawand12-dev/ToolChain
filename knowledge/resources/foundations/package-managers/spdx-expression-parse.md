---
schema_version: "2.0.0"
id: "tech:spdx-expression-parse"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.0.0", lts: null, tracked_majors: []}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists spdx-expression-parse version 5.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/spdx-expression-parse", "source_tier": "tier2_registry_advisory", "version_scope": "5.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 75,655,029 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/spdx-expression-parse", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:spdx-license-ids for tech:spdx-expression-parse: npm registry dependencies of spdx-expression-parse@5.0.0: spdx-license-ids ^3.0.0 (source: https://registry.npmjs.org/spdx-expression-parse).'
    source_url: https://registry.npmjs.org/spdx-expression-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:spdx-expression-parse: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/jslicense).'
    source_url: https://github.com/jslicense
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
  - id: ev-007
    claim: 'Staging draft evidence: dead repository link replaced with registry-evidenced successor (source: https://registry.npmjs.org/spdx-expression-parse). (c) npm registry GET https://registry.npmjs.org/spdx-expression-parse: dist-tags.latest=''5.0.0'' versions[''5.0…'
    source_url: https://registry.npmjs.org/spdx-expression-parse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
