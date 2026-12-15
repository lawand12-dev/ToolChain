---
schema_version: "2.0.0"
id: "tech:supertest"
record_revision: 3
kind: "library"
name: "supertest"
aliases: []
summary: "SuperAgent driven library for testing HTTP servers."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "supertest", github_repo: "ladjs/supertest"}
links:
  official_site: null
  documentation: "https://github.com/ladjs/supertest/blob/HEAD/README.md"
  repository: "https://github.com/ladjs/supertest"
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
  note: "Listed on the npm registry at version 7.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-06-26"},{"major":"1","status":"eol","released_at":"2015-05-12","snapshot_path":"knowledge/versions/tech-supertest/1.md","migration_url":"https://registry.npmjs.org/supertest"},{"major":"2","status":"eol","released_at":"2016-07-29","snapshot_path":"knowledge/versions/tech-supertest/2.md","migration_url":"https://registry.npmjs.org/supertest"},{"major":"3","status":"eol","released_at":"2017-01-30","snapshot_path":"knowledge/versions/tech-supertest/3.md","migration_url":"https://registry.npmjs.org/supertest"},{"major":"4","status":"eol","released_at":"2019-03-09","snapshot_path":"knowledge/versions/tech-supertest/4.md","migration_url":"https://registry.npmjs.org/supertest"},{"major":"5","status":"eol","released_at":"2020-09-25","snapshot_path":"knowledge/versions/tech-supertest/5.md","migration_url":"https://registry.npmjs.org/supertest"},{"major":"6","status":"unknown","released_at":"2020-10-28"},{"major":"7","status":"current","released_at":"2024-04-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SuperAgent driven library for testing HTTP servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:superagent
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:express"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Supertest is commonly used to test HTTP servers such as Express applications through its SuperAgent-driven API."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Supertest assertions run inside Jest test suites for HTTP endpoint tests."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ladjs/supertest LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/ladjs/supertest/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ladjs/supertest release v7.3.2 confirms version 7.3.2.", source_url: "https://github.com/ladjs/supertest/releases/tag/v7.3.2", source_tier: "tier1_official_primary", version_scope: "7.3.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official supertest package.json manifest at HEAD lists the package name supertest.", source_url: "https://raw.githubusercontent.com/ladjs/supertest/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ladjs/supertest repository hosts the source code for supertest."
    source_url: "https://github.com/ladjs/supertest"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official supertest package.json manifest at HEAD lists superagent ^10.4.1 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/ladjs/supertest/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official supertest README documents SuperAgent-driven HTTP server testing."
    source_url: "https://raw.githubusercontent.com/ladjs/supertest/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "supertest"
  install_command: "npm install supertest"
  module_formats: ["cjs"]
maintainer:
  name: niftylettuce
  type: unknown
---

# supertest

## Overview
SuperAgent driven library for testing HTTP servers.

## When to use
- You are working on a npm project and need: SuperAgent driven library for testing HTTP servers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install supertest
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
- Latest stable recorded at creation: 7.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists supertest version 7.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/supertest | 2026-12-12 |
| `ev-002` | Demand evidence: 29,288,663 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/supertest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
