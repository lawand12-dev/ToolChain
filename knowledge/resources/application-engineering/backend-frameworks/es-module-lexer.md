---
schema_version: "2.0.0"
id: "tech:es-module-lexer"
record_revision: 3
kind: "library"
name: "es-module-lexer"
aliases: []
summary: "Lexes ES modules returning their import/export metadata."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "es-module-lexer", github_repo: "guybedford/es-module-lexer"}
links:
  official_site: null
  documentation: "https://github.com/guybedford/es-module-lexer/blob/HEAD/README.md"
  repository: "https://github.com/guybedford/es-module-lexer"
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
  note: "Listed on the npm registry at version 3.0.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-08-08"},{"major":"1","status":"unknown","released_at":"2022-07-27"},{"major":"2","status":"unknown","released_at":"2025-12-07"},{"major":"3","status":"current","released_at":"2026-09-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Lexes ES modules returning their import/export metadata."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Es-module-lexer's default parse also lexes the type-only import and export syntax that Node.js type stripping erases.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:typescript", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Es-module-lexer handles JavaScript and TypeScript type-only import and export syntax in a single lexer pass.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:vite", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Vite's import analysis uses es-module-lexer to parse module imports and exports in JavaScript and TypeScript files.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in guybedford/es-module-lexer at HEAD contains the MIT License terms for es-module-lexer.", source_url: "https://github.com/guybedford/es-module-lexer/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.0.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official es-module-lexer README describes a JS/TS module syntax lexer that outputs export and import specifier locations.", source_url: "https://github.com/guybedford/es-module-lexer/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Es-module-lexer's default parse also lexes the type-only import and export syntax that Node.js type stripping erases.", "source_url": "https://github.com/guybedford/es-module-lexer", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in guybedford/es-module-lexer at HEAD declares type module with main dist/lexer.cjs and module dist/lexer.js entries.", source_url: "https://github.com/guybedford/es-module-lexer/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official guybedford/es-module-lexer release 3.0.5 is published upstream for the es-module-lexer package."
    source_url: "https://github.com/guybedford/es-module-lexer/releases/tag/3.0.5"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.5"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official guybedford/es-module-lexer releases page lists the upstream releases of the es-module-lexer package."
    source_url: "https://github.com/guybedford/es-module-lexer/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "es-module-lexer"
  install_command: "npm install es-module-lexer"
  module_formats: ["esm", "cjs"]
maintainer:
  name: guybedford
  type: unknown
---

# es-module-lexer

## Overview
Lexes ES modules returning their import/export metadata.

## When to use
- You are working on a npm project and need: Lexes ES modules returning their import/export metadata.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install es-module-lexer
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
- Latest stable recorded at creation: 3.0.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists es-module-lexer version 3.0.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/es-module-lexer | 2026-12-12 |
| `ev-002` | Demand evidence: 336,715,778 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/es-module-lexer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
