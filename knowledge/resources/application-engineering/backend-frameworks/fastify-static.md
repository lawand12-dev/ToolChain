---
schema_version: "2.0.0"
id: "tech:fastify-static"
record_revision: 3
kind: "library"
name: "@fastify/static"
aliases: []
summary: "Plugin for serving static files as fast as possible."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fastify/static", github_repo: "fastify/fastify-static"}
links:
  official_site: null
  documentation: "https://github.com/fastify/fastify-static/blob/HEAD/README.md"
  repository: "https://github.com/fastify/fastify-static"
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
  note: "Listed on the npm registry at version 11.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.0","lts":null,"tracked_majors":[{"major":"5","status":"eol","released_at":"2022-04-27"},{"major":"6","status":"eol","released_at":"2022-05-06","snapshot_path":"knowledge/versions/tech-fastify-static/6.md","migration_url":"https://registry.npmjs.org/%40fastify%2Fstatic"},{"major":"7","status":"unknown","released_at":"2024-02-01"},{"major":"8","status":"unknown","released_at":"2024-09-03"},{"major":"9","status":"unknown","released_at":"2025-12-25"},{"major":"10","status":"unknown","released_at":"2026-07-11"},{"major":"11","status":"current","released_at":"2026-11-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Plugin for serving static files as fast as possible."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fastify", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/static is a Fastify plugin for serving static files from a configured root directory.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:serve-static", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/static serves static files in Fastify while serve-static provides the same for Express.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/static is a Fastify plugin for serving static files from a configured root directory.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fastify/fastify-static LICENSE contains the license text for @fastify/static.", source_url: "https://raw.githubusercontent.com/fastify/fastify-static/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fastify/fastify-static release v11.0.0 confirms latest stable @fastify/static version 11.0.0.", source_url: "https://github.com/fastify/fastify-static/releases/tag/v11.0.0", source_tier: "tier1_official_primary", version_scope: "11.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:fastify documented: @fastify/static is a Fastify plugin for serving static files from a configured root directory.", "source_url": "https://github.com/fastify/fastify-static", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official fastify/fastify-static package.json declares the @fastify/static package with type and main entry fields.", source_url: "https://raw.githubusercontent.com/fastify/fastify-static/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official fastify/fastify-static repository hosts the @fastify/static source code."
    source_url: "https://github.com/fastify/fastify-static"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fastify/fastify-static releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/fastify/fastify-static/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fastify/static"
  install_command: "npm install @fastify/static"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# @fastify/static

## Overview
Plugin for serving static files as fast as possible.

## When to use
- You are working on a npm project and need: Plugin for serving static files as fast as possible.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fastify/static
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
- Latest stable recorded at creation: 11.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fastify/static version 11.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fastify%2fstatic | 2026-12-12 |
| `ev-002` | Demand evidence: 9,541,213 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fastify%2Fstatic | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
