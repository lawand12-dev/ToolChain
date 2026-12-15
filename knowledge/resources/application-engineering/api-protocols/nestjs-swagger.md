---
schema_version: "2.0.0"
id: "tech:nestjs-swagger"
record_revision: 3
kind: "library"
name: "@nestjs/swagger"
aliases: []
summary: "OpenAPI for NestJS: generate the API document from controllers and decorators, serve Swagger UI, and derive request types with mapped types."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@nestjs/swagger", github_repo: "nestjs/swagger"}
links:
  official_site: null
  documentation: "https://docs.nestjs.com/openapi/introduction"
  repository: "https://github.com/nestjs/swagger"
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
  note: "Listed on the npm registry at version 12.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.1.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2017-10-01"},{"major":"2","status":"eol","released_at":"2018-05-13","snapshot_path":"knowledge/versions/tech-nestjs-swagger/2.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fswagger"},{"major":"3","status":"eol","released_at":"2019-03-18","snapshot_path":"knowledge/versions/tech-nestjs-swagger/3.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fswagger"},{"major":"4","status":"eol","released_at":"2019-12-03","snapshot_path":"knowledge/versions/tech-nestjs-swagger/4.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fswagger"},{"major":"5","status":"eol","released_at":"2021-07-08","snapshot_path":"knowledge/versions/tech-nestjs-swagger/5.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fswagger"},{"major":"6","status":"eol","released_at":"2022-07-08","snapshot_path":"knowledge/versions/tech-nestjs-swagger/6.md","migration_url":"https://registry.npmjs.org/%40nestjs%2Fswagger"},{"major":"7","status":"unknown","released_at":"2023-06-16"},{"major":"8","status":"unknown","released_at":"2024-10-28"},{"major":"11","status":"unknown","released_at":"2025-01-16"},{"major":"12","status":"current","released_at":"2026-08-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: OpenAPI for NestJS: generate the API document from controllers and decorators, serve Swagger UI, and derive request types with mapped types."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nestjs", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@nestjs/swagger is described as the OpenAPI Swagger module for the Nest framework.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:swagger", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The module generates OpenAPI documentation with a Swagger document explorer, matching the Swagger tooling catalog record covering OpenAPI and Swagger utilities.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:typescript", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@nestjs/swagger is the OpenAPI (Swagger) module for the Nest framework written in TypeScript.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official nestjs/swagger LICENSE file is the MIT license text for @nestjs/swagger.", source_url: "https://github.com/nestjs/swagger/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nestjs/swagger release tag 12.1.3 confirms version 12.1.3 of @nestjs/swagger.", source_url: "https://github.com/nestjs/swagger/releases/tag/12.1.3", source_tier: "tier1_official_primary", version_scope: "12.1.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:nestjs documented: @nestjs/swagger is described as the OpenAPI Swagger module for the Nest framework.", "source_url": "https://github.com/nestjs/swagger", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag 12.1.3 declares type module, main entry dist/index.js, types entry dist/index.d.ts and an exports map.", source_url: "https://github.com/nestjs/swagger/blob/12.1.3/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag 12.1.3 declares @nestjs/swagger version 12.1.3 under the MIT license."
    source_url: "https://github.com/nestjs/swagger/blob/12.1.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "12.1.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README describes an OpenAPI (Swagger) module for Nest."
    source_url: "https://github.com/nestjs/swagger/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@nestjs/swagger"
  install_command: "npm install @nestjs/swagger"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nestjscore
  type: unknown
---

# @nestjs/swagger

## Overview
OpenAPI for NestJS: generate the API document from controllers and decorators, serve Swagger UI, and derive request types with mapped types.

## When to use
- You are working on a npm project and need: OpenAPI for NestJS: generate the API document from controllers and decorators, serve Swagger UI, and derive request types with mapped types.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @nestjs/swagger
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
- Latest stable recorded at creation: 12.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @nestjs/swagger version 12.1.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@nestjs%2fswagger | 2026-12-12 |
| `ev-002` | Demand evidence: 12,865,706 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@nestjs%2Fswagger | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
