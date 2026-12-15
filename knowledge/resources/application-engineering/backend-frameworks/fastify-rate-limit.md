---
schema_version: "2.0.0"
id: "tech:fastify-rate-limit"
record_revision: 3
kind: "library"
name: "@fastify/rate-limit"
aliases: []
summary: "A low overhead rate limiter for your routes."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fastify/rate-limit", github_repo: "fastify/fastify-rate-limit"}
links:
  official_site: null
  documentation: "https://github.com/fastify/fastify-rate-limit/blob/HEAD/README.md"
  repository: "https://github.com/fastify/fastify-rate-limit"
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
  note: "Listed on the npm registry at version 11.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.3.0","lts":null,"tracked_majors":[{"major":"6","status":"eol","released_at":"2022-04-27"},{"major":"7","status":"eol","released_at":"2022-05-22","snapshot_path":"knowledge/versions/tech-fastify-rate-limit/7.md","migration_url":"https://registry.npmjs.org/%40fastify%2Frate-limit"},{"major":"8","status":"eol","released_at":"2023-03-03","snapshot_path":"knowledge/versions/tech-fastify-rate-limit/8.md","migration_url":"https://registry.npmjs.org/%40fastify%2Frate-limit"},{"major":"9","status":"unknown","released_at":"2023-11-15"},{"major":"10","status":"unknown","released_at":"2024-09-06"},{"major":"11","status":"current","released_at":"2026-06-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A low overhead rate limiter for your routes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fastify", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/rate-limit is a Fastify plugin that applies rate limiting to Fastify routes using the Fastify request object.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express-rate-limit", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/rate-limit and express-rate-limit both throttle requests, for Fastify and Express respectively.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:redis", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/rate-limit can store counters in Redis when configured with a Redis store.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fastify/fastify-rate-limit LICENSE contains the license text for @fastify/rate-limit.", source_url: "https://raw.githubusercontent.com/fastify/fastify-rate-limit/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fastify/fastify-rate-limit release v11.3.0 confirms latest stable @fastify/rate-limit version 11.3.0.", source_url: "https://github.com/fastify/fastify-rate-limit/releases/tag/v11.3.0", source_tier: "tier1_official_primary", version_scope: "11.3.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:fastify documented: @fastify/rate-limit is a Fastify plugin that applies rate limiting to Fastify routes using the Fastify request object.", "source_url": "https://github.com/fastify/fastify-rate-limit", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official fastify/fastify-rate-limit package.json declares the @fastify/rate-limit package with type and main entry fields.", source_url: "https://raw.githubusercontent.com/fastify/fastify-rate-limit/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official fastify/fastify-rate-limit repository hosts the @fastify/rate-limit source code."
    source_url: "https://github.com/fastify/fastify-rate-limit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fastify/fastify-rate-limit releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/fastify/fastify-rate-limit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fastify/rate-limit"
  install_command: "npm install @fastify/rate-limit"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# @fastify/rate-limit

## Overview
A low overhead rate limiter for your routes.

## When to use
- You are working on a npm project and need: A low overhead rate limiter for your routes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fastify/rate-limit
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
- Latest stable recorded at creation: 11.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fastify/rate-limit version 11.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fastify%2frate-limit | 2026-12-12 |
| `ev-002` | Demand evidence: 5,782,742 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fastify%2Frate-limit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
