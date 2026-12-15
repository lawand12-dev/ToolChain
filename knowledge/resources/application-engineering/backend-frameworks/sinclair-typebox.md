---
schema_version: "2.0.0"
id: "tech:sinclair-typebox"
record_revision: 3
kind: "library"
name: "@sinclair/typebox"
aliases: []
summary: "Json Schema Type Builder with Static Type Resolution for TypeScript."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@sinclair/typebox", github_repo: "sinclairzx81/sinclair-typebox"}
links:
  official_site: null
  documentation: "https://github.com/sinclairzx81/sinclair-typebox/blob/HEAD/readme.md"
  repository: "https://github.com/sinclairzx81/sinclair-typebox"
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
  note: "Listed on the npm registry at version 0.34.52 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.34.52", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Json Schema Type Builder with Static Type Resolution for TypeScript."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:drizzle-orm
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TypeBox defines JSON Schema types within TypeScript applications."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: tech:fastify
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sinclairzx81/sinclair-typebox package.json declares license MIT for @sinclair/typebox.", source_url: "https://raw.githubusercontent.com/sinclairzx81/sinclair-typebox/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sinclairzx81/sinclair-typebox release 0.34.52 confirms latest stable @sinclair/typebox version 0.34.52.", source_url: "https://github.com/sinclairzx81/sinclair-typebox/releases/tag/0.34.52", source_tier: "tier1_official_primary", version_scope: "0.34.52", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sinclairzx81/sinclair-typebox package.json declares the package name @sinclair/typebox.", source_url: "https://raw.githubusercontent.com/sinclairzx81/sinclair-typebox/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sinclairzx81/sinclair-typebox repository hosts the @sinclair/typebox source code."
    source_url: "https://github.com/sinclairzx81/sinclair-typebox"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sinclairzx81/sinclair-typebox README ecosystem table lists drizzle-typebox, which generates TypeBox types from Drizzle ORM schemas."
    source_url: "https://github.com/sinclairzx81/sinclair-typebox/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sinclairzx81/sinclair-typebox README ecosystem table lists fastify-type-provider-typebox for Fastify TypeBox integration."
    source_url: "https://github.com/sinclairzx81/sinclair-typebox/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@sinclair/typebox"
  install_command: "npm install @sinclair/typebox"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sinclair
  type: unknown
---

# @sinclair/typebox

## Overview
Json Schema Type Builder with Static Type Resolution for TypeScript.

## When to use
- You are working on a npm project and need: Json Schema Type Builder with Static Type Resolution for TypeScript.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @sinclair/typebox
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
- Latest stable recorded at creation: 0.34.52 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @sinclair/typebox version 0.34.52 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@sinclair%2ftypebox | 2026-12-12 |
| `ev-002` | Demand evidence: 179,135,367 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@sinclair%2Ftypebox | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
