---
schema_version: "2.0.0"
id: "tech:jsonwebtoken"
record_revision: 3
kind: "library"
name: "jsonwebtoken"
aliases: []
summary: "JSON Web Token signing and verification for Node, used for auth tokens."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: [open-source]
external_ids: {npm_package: "jsonwebtoken", github_repo: "auth0/node-jsonwebtoken"}
links:
  official_site: null
  documentation: "https://github.com/auth0/node-jsonwebtoken/blob/HEAD/README.md"
  repository: "https://github.com/auth0/node-jsonwebtoken"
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
  note: "Listed on the npm registry at version 9.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-07-01"},{"major":"1","status":"eol","released_at":"2014-08-23","snapshot_path":"knowledge/versions/tech-jsonwebtoken/1.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"2","status":"eol","released_at":"2014-12-20","snapshot_path":"knowledge/versions/tech-jsonwebtoken/2.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"3","status":"eol","released_at":"2014-12-29","snapshot_path":"knowledge/versions/tech-jsonwebtoken/3.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"4","status":"eol","released_at":"2015-03-06","snapshot_path":"knowledge/versions/tech-jsonwebtoken/4.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"5","status":"eol","released_at":"2015-04-10","snapshot_path":"knowledge/versions/tech-jsonwebtoken/5.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"6","status":"eol","released_at":"2016-04-27","snapshot_path":"knowledge/versions/tech-jsonwebtoken/6.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"7","status":"eol","released_at":"2016-05-19","snapshot_path":"knowledge/versions/tech-jsonwebtoken/7.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"8","status":"eol","released_at":"2017-09-06","snapshot_path":"knowledge/versions/tech-jsonwebtoken/8.md","migration_url":"https://registry.npmjs.org/jsonwebtoken"},{"major":"9","status":"current","released_at":"2022-12-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JSON Web Token signing and verification for Node, used for auth tokens."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jsonwebtoken signing and verification are commonly used to protect Express routes with JWT auth middleware."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:pyjwt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "jsonwebtoken and PyJWT both implement JSON Web Tokens; jsonwebtoken is for Node.js while PyJWT is for Python."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "node-jsonwebtoken is a JsonWebToken implementation for node.js for signing and verifying JWTs.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official auth0/node-jsonwebtoken LICENSE file states MIT License terms for jsonwebtoken.", source_url: "https://raw.githubusercontent.com/auth0/node-jsonwebtoken/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official auth0/node-jsonwebtoken release v9.0.3 publishes jsonwebtoken version 9.0.3.", source_url: "https://github.com/auth0/node-jsonwebtoken/releases/tag/v9.0.3", source_tier: "tier1_official_primary", version_scope: "9.0.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: node-jsonwebtoken is a JsonWebToken implementation for node.js for signing and verifying JWTs.", "source_url": "https://github.com/auth0/node-jsonwebtoken", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official auth0/node-jsonwebtoken package.json at HEAD defines the jsonwebtoken package metadata.", source_url: "https://raw.githubusercontent.com/auth0/node-jsonwebtoken/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official auth0/node-jsonwebtoken repository hosts the jsonwebtoken source code."
    source_url: "https://github.com/auth0/node-jsonwebtoken"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official auth0/node-jsonwebtoken releases page publishes the jsonwebtoken release history."
    source_url: "https://github.com/auth0/node-jsonwebtoken/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "jsonwebtoken"
  install_command: "npm install jsonwebtoken"
  module_formats: ["cjs"]
maintainer:
  name: bsmith-auth0
  type: unknown
---

# jsonwebtoken

## Overview
JSON Web Token signing and verification for Node, used for auth tokens.

## When to use
- You are working on a npm project and need: JSON Web Token signing and verification for Node, used for auth tokens.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jsonwebtoken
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
- Latest stable recorded at creation: 9.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jsonwebtoken version 9.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jsonwebtoken | 2026-12-12 |
| `ev-002` | Demand evidence: 90,545,301 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jsonwebtoken | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
