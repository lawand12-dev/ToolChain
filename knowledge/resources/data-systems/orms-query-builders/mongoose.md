---
schema_version: "2.0.0"
id: "tech:mongoose"
record_revision: 3
kind: "library"
name: "Mongoose"
aliases: []
summary: "Elegant MongoDB object data modelling (ODM) for Node with schemas and validation."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: [open-source]
external_ids: {npm_package: "mongoose", github_repo: "Automattic/mongoose"}
links:
  official_site: null
  documentation: https://mongoosejs.com/
  repository: "https://github.com/Automattic/mongoose"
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
  note: "Listed on the npm registry at version 9.13.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.13.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-12-20"},{"major":"1","status":"eol","released_at":"2011-02-01","snapshot_path":"knowledge/versions/tech-mongoose/1.md","migration_url":"https://registry.npmjs.org/mongoose"},{"major":"2","status":"eol","released_at":"2011-08-25","snapshot_path":"knowledge/versions/tech-mongoose/2.md","migration_url":"https://registry.npmjs.org/mongoose"},{"major":"3","status":"eol","released_at":"2012-08-07","snapshot_path":"knowledge/versions/tech-mongoose/3.md","migration_url":"https://registry.npmjs.org/mongoose"},{"major":"4","status":"eol","released_at":"2015-03-25","snapshot_path":"knowledge/versions/tech-mongoose/4.md","migration_url":"https://registry.npmjs.org/mongoose"},{"major":"5","status":"unknown","released_at":"2018-01-17"},{"major":"6","status":"unknown","released_at":"2021-08-24"},{"major":"7","status":"unknown","released_at":"2023-02-27"},{"major":"8","status":"unknown","released_at":"2023-10-31"},{"major":"9","status":"current","released_at":"2025-11-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Elegant MongoDB object data modelling (ODM) for Node with schemas and validation."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-001"]
relationships:
  - {"target_id": "tech:mongodb", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Mongoose getting-started states to have MongoDB and Node.js installed before connecting Mongoose to a MongoDB database.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Mongoose is documented as elegant MongoDB object modeling for Node.js with schema-based modeling, casting, and validation.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Mongoose models MongoDB data for Node.js applications commonly built with the Express framework."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Automattic/mongoose LICENSE.md contains MIT License terms for Mongoose.", source_url: "https://raw.githubusercontent.com/Automattic/mongoose/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "integrates_with tie to tech:mongodb documented: Mongoose getting-started states to have MongoDB and Node.js installed before connecting Mongoose to a MongoDB database.", "source_url": "https://mongoosejs.com/docs/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-003", claim: "Official Automattic/mongoose release 9.13.4 confirms latest stable version 9.13.4.", source_url: "https://github.com/Automattic/mongoose/releases/tag/9.13.4", source_tier: "tier1_official_primary", version_scope: "9.13.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Automattic/mongoose releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/Automattic/mongoose/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Automattic/mongoose releases page lists versioned Mongoose releases."
    source_url: "https://github.com/Automattic/mongoose/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mongoose"
  install_command: "npm install mongoose"
  module_formats: ["cjs"]
maintainer:
  name: rauchg
  type: unknown
---

# Mongoose

## Overview
Elegant MongoDB object data modelling (ODM) for Node with schemas and validation.

## When to use
- You are working on a npm project and need: Elegant MongoDB object data modelling (ODM) for Node with schemas and validation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mongoose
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
- Latest stable recorded at creation: 9.13.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mongoose version 9.13.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/mongoose | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
