---
schema_version: "2.0.0"
id: "tech:escodegen"
record_revision: 3
kind: "library"
name: "escodegen"
aliases: []
summary: escodegen is an ECMAScript code generator from Mozilla's Parser API AST for JavaScript.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "escodegen", github_repo: "estools/escodegen"}
links:
  official_site: null
  documentation: "https://github.com/estools/escodegen/blob/HEAD/README.md"
  repository: "https://github.com/estools/escodegen"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-03-03"},{"major":"1","status":"unknown","released_at":"2013-11-18"},{"major":"2","status":"current","released_at":"2020-08-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ECMAScript code generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:esprima
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:acorn"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Acorn parses JavaScript into ESTree ASTs that escodegen can turn back into code."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:babel"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "escodegen generates code from ESTree ASTs produced within Babel-based JavaScript toolchains."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official escodegen LICENSE.BSD file contains BSD redistribution license terms for escodegen.", source_url: "https://raw.githubusercontent.com/estools/escodegen/HEAD/LICENSE.BSD", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official escodegen package.json describes escodegen as an ECMAScript code generator.", source_url: "https://raw.githubusercontent.com/estools/escodegen/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official escodegen package.json defines escodegen version 2.1.0 with BSD-2-Clause license metadata.", source_url: "https://raw.githubusercontent.com/estools/escodegen/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official estools/escodegen releases page publishes the project versioned release history."
    source_url: "https://github.com/estools/escodegen/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official escodegen package.json lists esprima ^4.0.1 under dependencies."
    source_url: "https://raw.githubusercontent.com/estools/escodegen/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official estools/escodegen releases page lists published releases used to track the current release line."
    source_url: "https://github.com/estools/escodegen/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/estools/escodegen). README: ''Escodegen (escodegen) is an [ECMAScript] (also popularly known as JavaScript) code generator from Mozilla''s Parser API AST.'' (link text stri…'
    source_url: https://github.com/estools/escodegen
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official acornjs/acorn repository publishes the Acorn JavaScript parser source code."
    source_url: "https://github.com/acornjs/acorn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Babel website presents Babel as a JavaScript compiler."
    source_url: "https://babeljs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "escodegen"
  install_command: "npm install escodegen"
  module_formats: ["cjs"]
maintainer:
  name: michaelficarra
  type: unknown
---

# escodegen

## Overview
ECMAScript code generator.

## When to use
- You are working on a npm project and need: ECMAScript code generator.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install escodegen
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
- Latest stable recorded at creation: 2.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists escodegen version 2.1.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/escodegen | 2026-12-12 |
| `ev-002` | Demand evidence: 67,894,436 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/escodegen | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
