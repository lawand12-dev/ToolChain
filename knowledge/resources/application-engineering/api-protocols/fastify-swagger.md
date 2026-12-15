---
schema_version: "2.0.0"
id: "tech:fastify-swagger"
record_revision: 3
kind: "library"
name: "@fastify/swagger"
aliases: []
summary: "Serve Swagger/OpenAPI documentation for Fastify, supporting dynamic generation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@fastify/swagger", github_repo: "fastify/fastify-swagger"}
links:
  official_site: null
  documentation: "https://github.com/fastify/fastify-swagger/blob/HEAD/README.md"
  repository: "https://github.com/fastify/fastify-swagger"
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
  note: "Listed on the npm registry at version 9.10.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.10.0","lts":null,"tracked_majors":[{"major":"6","status":"eol","released_at":"2022-04-27"},{"major":"7","status":"eol","released_at":"2022-05-16","snapshot_path":"knowledge/versions/tech-fastify-swagger/7.md","migration_url":"https://registry.npmjs.org/%40fastify%2Fswagger"},{"major":"8","status":"unknown","released_at":"2022-10-10"},{"major":"9","status":"current","released_at":"2024-09-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Serve Swagger/OpenAPI documentation for Fastify, supporting dynamic generation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fastify", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/swagger is a Fastify plugin that must be registered before Fastify routes so route schemas are discovered.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:swagger", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The plugin serves Swagger/OpenAPI schemas generated from route schemas, matching the Swagger tooling catalog record covering Swagger UI and OpenAPI utilities.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/swagger registers as a Fastify plugin in Node.js applications so route schemas are exposed as OpenAPI documents.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fastify/fastify-swagger LICENSE file is the MIT license text for @fastify/swagger.", source_url: "https://github.com/fastify/fastify-swagger/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fastify/fastify-swagger release tag v9.10.0 confirms version 9.10.0 of @fastify/swagger.", source_url: "https://github.com/fastify/fastify-swagger/releases/tag/v9.10.0", source_tier: "tier1_official_primary", version_scope: "9.10.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:fastify documented: @fastify/swagger is a Fastify plugin that must be registered before Fastify routes so route schemas are discovered.", "source_url": "https://github.com/fastify/fastify-swagger", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v9.10.0 declares type commonjs, main entry index.js and types entry types/index.d.ts.", source_url: "https://github.com/fastify/fastify-swagger/blob/v9.10.0/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag v9.10.0 declares @fastify/swagger version 9.10.0 under the MIT license."
    source_url: "https://github.com/fastify/fastify-swagger/blob/v9.10.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "9.10.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README titles @fastify/swagger and documents its installation and registration in Fastify."
    source_url: "https://github.com/fastify/fastify-swagger/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fastify/swagger"
  install_command: "npm install @fastify/swagger"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# @fastify/swagger

## Overview
Serve Swagger/OpenAPI documentation for Fastify, supporting dynamic generation.

## When to use
- You are working on a npm project and need: Serve Swagger/OpenAPI documentation for Fastify, supporting dynamic generation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fastify/swagger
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
- Latest stable recorded at creation: 9.10.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fastify/swagger version 9.10.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fastify%2fswagger | 2026-12-12 |
| `ev-002` | Demand evidence: 5,427,640 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fastify%2Fswagger | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
