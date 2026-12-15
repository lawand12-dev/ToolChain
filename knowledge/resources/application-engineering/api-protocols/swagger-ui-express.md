---
schema_version: "2.0.0"
id: "tech:swagger-ui-express"
record_revision: 3
kind: "library"
name: "swagger-ui-express"
aliases: []
summary: "Swagger UI Express (swagger-ui-express package)."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "swagger-ui-express", github_repo: "scottie1984/swagger-ui-express"}
links:
  official_site: null
  documentation: "https://github.com/scottie1984/swagger-ui-express/blob/HEAD/README.md"
  repository: "https://github.com/scottie1984/swagger-ui-express"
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
  note: "Listed on the npm registry at version 5.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-08-02"},{"major":"2","status":"eol","released_at":"2017-05-22","snapshot_path":"knowledge/versions/tech-swagger-ui-express/2.md","migration_url":"https://registry.npmjs.org/swagger-ui-express"},{"major":"3","status":"eol","released_at":"2018-03-21","snapshot_path":"knowledge/versions/tech-swagger-ui-express/3.md","migration_url":"https://registry.npmjs.org/swagger-ui-express"},{"major":"4","status":"unknown","released_at":"2018-08-26"},{"major":"5","status":"current","released_at":"2023-07-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Swagger UI Express (swagger-ui-express package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:express
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:swagger"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "swagger-ui-express serves Swagger UI for Express applications, commonly alongside OpenAPI and Swagger tooling."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "swagger-ui-express is Express middleware that runs in Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official scottie1984/swagger-ui-express LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/scottie1984/swagger-ui-express/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official scottie1984/swagger-ui-express release 5.0.1 confirms version 5.0.1.", source_url: "https://github.com/scottie1984/swagger-ui-express/releases/tag/5.0.1", source_tier: "tier1_official_primary", version_scope: "5.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official swagger-ui-express package.json manifest at HEAD lists the package name swagger-ui-express.", source_url: "https://raw.githubusercontent.com/scottie1984/swagger-ui-express/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official scottie1984/swagger-ui-express repository hosts the source code for swagger-ui-express."
    source_url: "https://github.com/scottie1984/swagger-ui-express"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official swagger-ui-express package.json manifest at HEAD lists express >=4.0.0 as a peer dependency."
    source_url: "https://raw.githubusercontent.com/scottie1984/swagger-ui-express/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official swagger-ui-express README documents serving Swagger UI from Express applications."
    source_url: "https://raw.githubusercontent.com/scottie1984/swagger-ui-express/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "swagger-ui-express"
  install_command: "npm install swagger-ui-express"
  module_formats: ["cjs"]
maintainer:
  name: scottie1984
  type: unknown
---

# swagger-ui-express

## Overview
Swagger UI Express (swagger-ui-express package).

## When to use
- You are working on a npm project and need: Swagger UI Express (swagger-ui-express package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install swagger-ui-express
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
- Latest stable recorded at creation: 5.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists swagger-ui-express version 5.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/swagger-ui-express | 2026-12-12 |
| `ev-002` | Demand evidence: 6,425,593 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/swagger-ui-express | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
