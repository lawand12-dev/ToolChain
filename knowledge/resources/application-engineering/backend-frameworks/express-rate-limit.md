---
schema_version: "2.0.0"
id: "tech:express-rate-limit"
record_revision: 3
kind: "library"
name: "express-rate-limit"
aliases: []
summary: "Basic rate-limiting middleware for Express APIs to throttle excessive requests."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "express-rate-limit", github_repo: "express-rate-limit/express-rate-limit"}
links:
  official_site: null
  documentation: "https://github.com/express-rate-limit/express-rate-limit/blob/HEAD/readme.md"
  repository: "https://github.com/express-rate-limit/express-rate-limit"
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
  note: "Listed on the npm registry at version 8.7.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.7.6","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-12-11"},{"major":"2","status":"eol","released_at":"2015-09-29","snapshot_path":"knowledge/versions/tech-express-rate-limit/2.md","migration_url":"https://registry.npmjs.org/express-rate-limit"},{"major":"3","status":"eol","released_at":"2018-08-21","snapshot_path":"knowledge/versions/tech-express-rate-limit/3.md","migration_url":"https://registry.npmjs.org/express-rate-limit"},{"major":"4","status":"eol","released_at":"2019-05-21","snapshot_path":"knowledge/versions/tech-express-rate-limit/4.md","migration_url":"https://registry.npmjs.org/express-rate-limit"},{"major":"5","status":"eol","released_at":"2019-06-08","snapshot_path":"knowledge/versions/tech-express-rate-limit/5.md","migration_url":"https://registry.npmjs.org/express-rate-limit"},{"major":"6","status":"eol","released_at":"2021-12-24","snapshot_path":"knowledge/versions/tech-express-rate-limit/6.md","migration_url":"https://registry.npmjs.org/express-rate-limit"},{"major":"7","status":"unknown","released_at":"2023-09-12"},{"major":"8","status":"current","released_at":"2025-07-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Basic rate-limiting middleware for Express APIs to throttle excessive requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "express-rate-limit is basic rate-limiting middleware for Express APIs to limit repeated requests to public endpoints.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:fastify-rate-limit", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "express-rate-limit limits requests in Express while @fastify/rate-limit does the same for Fastify.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:rate-limiter-flexible", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "express-rate-limit is Express middleware while rate-limiter-flexible provides a framework-agnostic rate limiting library.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official express-rate-limit/express-rate-limit package.json declares license MIT for express-rate-limit.", source_url: "https://raw.githubusercontent.com/express-rate-limit/express-rate-limit/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official express-rate-limit/express-rate-limit release v8.7.6 confirms latest stable express-rate-limit version 8.7.6.", source_url: "https://github.com/express-rate-limit/express-rate-limit/releases/tag/v8.7.6", source_tier: "tier1_official_primary", version_scope: "8.7.6", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:express documented: express-rate-limit is basic rate-limiting middleware for Express APIs to limit repeated requests to public endpoints.", "source_url": "https://github.com/express-rate-limit/express-rate-limit", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official express-rate-limit/express-rate-limit package.json declares the express-rate-limit package with type, main, module, and exports entry fields.", source_url: "https://raw.githubusercontent.com/express-rate-limit/express-rate-limit/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official express-rate-limit/express-rate-limit repository hosts the express-rate-limit source code."
    source_url: "https://github.com/express-rate-limit/express-rate-limit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official express-rate-limit/express-rate-limit releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/express-rate-limit/express-rate-limit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "express-rate-limit"
  install_command: "npm install express-rate-limit"
  module_formats: ["esm", "cjs"]
maintainer:
  name: nfriedly
  type: unknown
---

# express-rate-limit

## Overview
Basic rate-limiting middleware for Express APIs to throttle excessive requests.

## When to use
- You are working on a npm project and need: Basic rate-limiting middleware for Express APIs to throttle excessive requests.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install express-rate-limit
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
- Latest stable recorded at creation: 8.7.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists express-rate-limit version 8.7.6 under license MIT (accessed 2026-12-12). | registry.npmjs.org/express-rate-limit | 2026-12-12 |
| `ev-002` | Demand evidence: 108,267,034 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/express-rate-limit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
