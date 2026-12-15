---
schema_version: "2.0.0"
id: "tech:type-fest"
record_revision: 2
kind: "library"
name: "type-fest"
aliases: []
summary: "A collection of essential TypeScript types."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "type-fest", github_repo: "sindresorhus/type-fest"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/type-fest/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/type-fest"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(MIT OR CC0-1.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(MIT OR CC0-1.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-03-13"},{"major":"1","status":"eol","released_at":"2021-03-22","snapshot_path":"knowledge/versions/tech-type-fest/1.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"2","status":"eol","released_at":"2021-08-06","snapshot_path":"knowledge/versions/tech-type-fest/2.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"3","status":"eol","released_at":"2022-09-21","snapshot_path":"knowledge/versions/tech-type-fest/3.md","migration_url":"https://registry.npmjs.org/type-fest"},{"major":"4","status":"unknown","released_at":"2023-07-16"},{"major":"5","status":"unknown","released_at":"2025-09-13"},{"major":"6","status":"current","released_at":"2026-11-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A collection of essential TypeScript types."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (MIT OR CC0-1.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typescript", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Type-fest is a collection of essential TypeScript types that requires TypeScript >=6 with ESM and strict mode enabled.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:arktype", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are TypeScript-first; type-fest provides compile-time utility types while ArkType validates runtime data and narrows types by construction.", "status": "conditional", "evidence_ids": ["ev-002", "ev-008"]}
  - {"target_id": "tech:io-ts", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both serve TypeScript type safety; type-fest is type-level utilities only while io-ts also validates runtime data with codecs.", "status": "conditional", "evidence_ids": ["ev-009"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official type-fest package.json at HEAD declares an MIT OR CC0-1.0 license for type-fest.", source_url: "https://raw.githubusercontent.com/sindresorhus/type-fest/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "6.0.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/type-fest release v6.0.3 confirms type-fest version 6.0.3.", source_url: "https://github.com/sindresorhus/type-fest/releases/tag/v6.0.3", source_tier: "tier1_official_primary", version_scope: "6.0.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:typescript documented: Type-fest is a collection of essential TypeScript types that requires TypeScript >=6 with ESM and strict mode enabled.", "source_url": "https://github.com/sindresorhus/type-fest", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official sindresorhus/type-fest repository publishes the type-fest source code."
    source_url: "https://github.com/sindresorhus/type-fest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/type-fest releases page publishes the 6.x release history used for tracked majors."
    source_url: "https://github.com/sindresorhus/type-fest/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sindresorhus/type-fest). npm registry type-fest@6.0.3 (main/types/exports inspected) plus README for sindresorhus/type-fest describing “A collection of essential T…'
    source_url: https://github.com/sindresorhus/type-fest
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official type-fest readme.md describes type-fest as a collection of essential TypeScript types."
    source_url: "https://raw.githubusercontent.com/sindresorhus/type-fest/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ArkType repository describes ArkType as a TypeScript schema validator that parses runtime data and narrows TypeScript types."
    source_url: "https://github.com/arktypeio/arktype"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official io-ts repository describes io-ts as a runtime validation and codec library for TypeScript data."
    source_url: "https://github.com/gcanti/io-ts"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sindresorhus
  type: unknown
  url: https://github.com/sindresorhus
spec:
  package_ecosystem: npm
  package_name: type-fest
  install_command: npm install type-fest
  module_formats:
    - esm
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# type-fest

## Overview
A collection of essential TypeScript types.

## When to use
- You are working on a npm project and need: A collection of essential TypeScript types.

## When to avoid
- Your license policy cannot accept (MIT OR CC0-1.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install type-fest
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
- Latest stable recorded at creation: 6.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists type-fest version 6.0.3 under license (MIT OR CC0-1.0) (accessed 2026-12-12). | registry.npmjs.org/type-fest | 2026-12-12 |
| `ev-002` | Demand evidence: 574,291,954 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/type-fest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
