---
schema_version: "2.0.0"
id: "tech:cjs-module-lexer"
record_revision: 3
kind: "library"
name: "cjs-module-lexer"
aliases: []
summary: "Lexes CommonJS modules, returning their named exports metadata."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cjs-module-lexer", github_repo: "nodejs/cjs-module-lexer"}
links:
  official_site: null
  documentation: "https://github.com/nodejs/cjs-module-lexer/blob/HEAD/README.md"
  repository: "https://github.com/nodejs/cjs-module-lexer"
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
  note: "Listed on the npm registry at version 2.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-05-14"},{"major":"1","status":"unknown","released_at":"2020-11-02"},{"major":"2","status":"current","released_at":"2025-01-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lexes CommonJS modules, returning their named exports metadata."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:es-module-lexer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "cjs-module-lexer lexes CommonJS exports, while es-module-lexer lexes ECMAScript module imports and exports."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:rollup"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bundlers such as Rollup can use CommonJS module lexing to detect named exports when importing CJS modules."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in nodejs/cjs-module-lexer states MIT license terms for cjs-module-lexer.", source_url: "https://raw.githubusercontent.com/nodejs/cjs-module-lexer/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.3.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in nodejs/cjs-module-lexer describes CJS Module Lexer as a fast CommonJS module syntax lexer used to detect named exports.", source_url: "https://raw.githubusercontent.com/nodejs/cjs-module-lexer/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in nodejs/cjs-module-lexer at HEAD lists the cjs-module-lexer package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/nodejs/cjs-module-lexer/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.3.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nodejs/cjs-module-lexer repository is the project home of cjs-module-lexer."
    source_url: "https://github.com/nodejs/cjs-module-lexer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nodejs/cjs-module-lexer releases page publishes the version release history for cjs-module-lexer."
    source_url: "https://github.com/nodejs/cjs-module-lexer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README in nodejs/cjs-module-lexer states this project is used in Node.js core for detecting named exports available when importing a CJS module into ESM."
    source_url: "https://raw.githubusercontent.com/nodejs/cjs-module-lexer/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official guybedford/es-module-lexer repository is the project home of es-module-lexer."
    source_url: "https://github.com/guybedford/es-module-lexer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Rollup site is the project home of Rollup."
    source_url: "https://rollupjs.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cjs-module-lexer"
  install_command: "npm install cjs-module-lexer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: guybedford
  type: unknown
---

# cjs-module-lexer

## Overview
Lexes CommonJS modules, returning their named exports metadata.

## When to use
- You are working on a npm project and need: Lexes CommonJS modules, returning their named exports metadata.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cjs-module-lexer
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
- Latest stable recorded at creation: 2.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cjs-module-lexer version 2.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cjs-module-lexer | 2026-12-12 |
| `ev-002` | Demand evidence: 172,560,929 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cjs-module-lexer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
