---
schema_version: "2.0.0"
id: "tech:fastify-multipart"
record_revision: 3
kind: "library"
name: "@fastify/multipart"
aliases: []
summary: '@fastify/multipart is a Fastify plugin to parse the multipart content-type, using @fastify/busboy under the hood.'
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fastify/multipart", github_repo: "fastify/fastify-multipart"}
links:
  official_site: null
  documentation: "https://github.com/fastify/fastify-multipart/blob/HEAD/README.md"
  repository: "https://github.com/fastify/fastify-multipart"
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
  note: "Listed on the npm registry at version 10.1.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.10","lts":null,"tracked_majors":[{"major":"6","status":"eol","released_at":"2022-04-27"},{"major":"7","status":"eol","released_at":"2022-05-11","snapshot_path":"knowledge/versions/tech-fastify-multipart/7.md","migration_url":"https://registry.npmjs.org/%40fastify%2Fmultipart"},{"major":"8","status":"unknown","released_at":"2023-09-28"},{"major":"9","status":"unknown","released_at":"2024-09-05"},{"major":"10","status":"current","released_at":"2026-04-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Multipart plugin for Fastify."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fastify", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/multipart is a Fastify plugin whose usage registers multipart handling on a Fastify instance and respects Fastify body limits.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:multer", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/multipart parses multipart bodies in Fastify while multer does the same in Express.", "status": "conditional", "evidence_ids": ["ev-007"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@fastify/multipart is a Fastify plugin to parse multipart request bodies.", "status": "verified", "evidence_ids": ["ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fastify/fastify-multipart LICENSE contains the license text for @fastify/multipart.", source_url: "https://raw.githubusercontent.com/fastify/fastify-multipart/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fastify/fastify-multipart release v10.1.10 confirms latest stable @fastify/multipart version 10.1.10.", source_url: "https://github.com/fastify/fastify-multipart/releases/tag/v10.1.10", source_tier: "tier1_official_primary", version_scope: "10.1.10", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "requires tie to tech:fastify documented: @fastify/multipart is a Fastify plugin whose usage registers multipart handling on a Fastify instance and respects Fastify body limits.", "source_url": "https://github.com/fastify/fastify-multipart", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official fastify/fastify-multipart package.json declares the @fastify/multipart package with type and main entry fields.", source_url: "https://raw.githubusercontent.com/fastify/fastify-multipart/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official fastify/fastify-multipart repository hosts the @fastify/multipart source code."
    source_url: "https://github.com/fastify/fastify-multipart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fastify/fastify-multipart releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/fastify/fastify-multipart/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/fastify/fastify-multipart). README: ''Fastify plugin to parse the multipart content-type.'' and ''Under the hood, it uses @fastify/busboy.'''
    source_url: https://github.com/fastify/fastify-multipart
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fastify/multipart"
  install_command: "npm install @fastify/multipart"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# @fastify/multipart

## Overview
Multipart plugin for Fastify.

## When to use
- You are working on a npm project and need: Multipart plugin for Fastify.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fastify/multipart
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
- Latest stable recorded at creation: 10.1.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fastify/multipart version 10.1.10 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fastify%2fmultipart | 2026-12-12 |
| `ev-002` | Demand evidence: 4,967,425 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fastify%2Fmultipart | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
