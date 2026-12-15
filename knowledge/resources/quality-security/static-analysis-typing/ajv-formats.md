---
schema_version: "2.0.0"
id: "tech:ajv-formats"
record_revision: 2
kind: "developer_tool"
name: "ajv-formats"
aliases: []
summary: ajv-formats provides JSON Schema formats for Ajv, defining formats using regular expressions used for format validation.
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "ajv-formats", github_repo: "ajv-validator/ajv-formats"}
links:
  official_site: null
  documentation: https://ajv.js.org
  repository: "https://github.com/ajv-validator/ajv-formats"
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
  note: "Listed on the npm registry at version 3.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.0.1", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2024-03-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Format validation for Ajv v7+."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: requires
    conditions: "ajv-formats extends Ajv with JSON Schema format definitions used during validation."
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:zod"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ajv-formats defines formats for Ajv JSON Schema validation while Zod validates data through TypeScript schemas."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ajv-formats is a JavaScript package used with Ajv in Node.js applications."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ajv-validator/ajv-formats LICENSE file contains MIT License text for ajv-formats.", source_url: "https://github.com/ajv-validator/ajv-formats/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ajv-formats repository describes format validation for Ajv v7 and later using JSON Schema formats.", source_url: "https://github.com/ajv-validator/ajv-formats", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ajv-validator/ajv-formats release v3.0.1 confirms ajv-formats version 3.0.1.", source_url: "https://github.com/ajv-validator/ajv-formats/releases/tag/v3.0.1", source_tier: "tier1_official_primary", version_scope: "3.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ajv-validator/ajv-formats repository contains ajv-formats source and JSON Schema format definitions."
    source_url: "https://github.com/ajv-validator/ajv-formats"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ajv-formats README states ajv-formats provides JSON Schema formats for Ajv validation."
    source_url: "https://github.com/ajv-validator/ajv-formats"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/ajv-validator/ajv-formats). README for ajv-validator/ajv-formats describes “Format validation for Ajv v7+.” (heading: ajv-formats); install tokens seen: npm.'
    source_url: https://github.com/ajv-validator/ajv-formats
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ajv-validator/ajv-formats). README: ''JSON Schema formats for Ajv'' and ''See regular expressions used for format validation and the sources that were used in formats.ts.'''
    source_url: https://github.com/ajv-validator/ajv-formats
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official Zod site presents Zod as a TypeScript-first schema declaration and validation library."
    source_url: "https://zod.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: ajv-validator
  type: company
  url: https://github.com/ajv-validator
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - json_schema_format_validation
    - ajv_format_keywords
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ajv-formats

## Overview
Format validation for Ajv v7+.

## When to use
- You are working on a npm project and need: Format validation for Ajv v7+.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ajv-formats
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
- Latest stable recorded at creation: 3.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ajv-formats version 3.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ajv-formats | 2026-12-12 |
| `ev-002` | Demand evidence: 231,015,761 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ajv-formats | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
