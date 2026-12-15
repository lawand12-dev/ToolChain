---
schema_version: "2.0.0"
id: "tech:multer"
record_revision: 2
kind: "library"
name: "Multer"
aliases: []
summary: "Middleware for handling multipart/form-data file uploads in Express applications."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {npm_package: "multer", github_repo: "expressjs/multer"}
links:
  official_site: null
  documentation: https://www.npmjs.com/package/multer
  repository: "https://github.com/expressjs/multer"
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
  note: "Listed on the npm registry at version 2.5.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2025-05-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Middleware for handling multipart/form-data file uploads in Express applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Multer's README usage example mounts multer upload middleware on an Express app for multipart/form-data file uploads.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Multer middleware runs on Node.js Express applications to handle multipart/form-data uploads.", status: "verified", evidence_ids: ["ev-003"]}
  - {target_id: "tech:fastify", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Multer and the Fastify multipart plugin both handle multipart uploads in Node frameworks; Multer targets Express while the plugin targets Fastify.", status: "conditional", evidence_ids: ["ev-003", "ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expressjs/multer LICENSE file contains MIT License permission text for Multer.", source_url: "https://github.com/expressjs/multer/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Multer README describes Multer as middleware for handling multipart/form-data file uploads in Express.", source_url: "https://github.com/expressjs/multer/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:express documented: Multer's README usage example mounts multer upload middleware on an Express app for multipart/form-data file uploads.", "source_url": "https://github.com/expressjs/multer/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official expressjs/multer repository contains the Multer middleware source code and documentation."
    source_url: "https://github.com/expressjs/multer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official expressjs/multer release v2.5.0 confirms Multer version 2.5.0."
    source_url: "https://github.com/expressjs/multer/releases/tag/v2.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expressjs/multer). npm registry multer@2.5.0 (main/types/exports inspected) plus README for expressjs/multer describing “Middleware for handling multipart/form-dat…'
    source_url: https://github.com/expressjs/multer
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official fastify-multipart plugin repository presents multipart file upload handling for Fastify."
    source_url: "https://github.com/fastify/fastify-multipart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: expressjs
  type: company
  url: https://github.com/expressjs
spec:
  package_ecosystem: npm
  package_name: multer
  install_command: npm install multer
  module_formats:
    - cjs
  runtime_requirements: Node.js with Connect/Express middleware
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: false
---

# Multer

## Overview
Middleware for handling multipart/form-data file uploads in Express applications.

## When to use
- You are working on a npm project and need: Middleware for handling multipart/form-data file uploads in Express applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install multer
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
- Latest stable recorded at creation: 2.5.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists multer version 2.5.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/multer | 2026-12-12 |
| `ev-002` | Demand evidence: 34,166,326 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/multer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
