---
schema_version: "2.0.0"
id: "tech:testcontainers-postgresql"
record_revision: 2
kind: "developer_tool"
name: "@testcontainers/postgresql"
aliases: []
summary: '@testcontainers/postgresql provides a PostgreSqlContainer for Node.js tests: start a PostgreSQL container image, connect via its connection URI, and optionally take snapshots.'
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testcontainers/postgresql", github_repo: "testcontainers/testcontainers-node"}
links:
  official_site: null
  documentation: https://testcontainers.com
  repository: https://github.com/testcontainers/testcontainers-node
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
  note: "Listed on the npm registry at version 12.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.2.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2020-07-06"},{"major":"3","status":"eol","released_at":"2020-07-21","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/3.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"4","status":"eol","released_at":"2020-09-17","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/4.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"5","status":"eol","released_at":"2020-10-29","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/5.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"6","status":"eol","released_at":"2020-11-06","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/6.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"7","status":"eol","released_at":"2021-01-23","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/7.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"8","status":"eol","released_at":"2021-12-10","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/8.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"9","status":"eol","released_at":"2022-10-29","snapshot_path":"knowledge/versions/tech-testcontainers-postgresql/9.md","migration_url":"https://api.github.com/repos/testcontainers/testcontainers-node/releases?per_page=100&page=1"},{"major":"10","status":"unknown","released_at":"2023-08-03"},{"major":"11","status":"unknown","released_at":"2025-05-26"},{"major":"12","status":"current","released_at":"2026-05-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: PostgreSQL module for Testcontainers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:testcontainers
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:postgresql"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "@testcontainers/postgresql starts a real PostgreSQL container for Node.js tests."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Testcontainers modules create Docker containers to run databases for integration tests."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official testcontainers/testcontainers-node LICENSE file states MIT License terms for the Testcontainers Node.js modules.", source_url: "https://raw.githubusercontent.com/testcontainers/testcontainers-node/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official testcontainers/testcontainers-node release v12.2.2 confirms @testcontainers/postgresql version 12.2.2.", source_url: "https://github.com/testcontainers/testcontainers-node/releases/tag/v12.2.2", source_tier: "tier1_official_primary", version_scope: "12.2.2", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official @testcontainers/postgresql documentation describes a PostgreSqlContainer for Node.js tests."
    source_url: "https://node.testcontainers.org/modules/postgresql/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Testcontainers Node.js PostgreSQL module documentation provides PostgreSqlContainer from the testcontainers package."
    source_url: "https://node.testcontainers.org/modules/postgresql/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official testcontainers/testcontainers-node repository is the canonical source repository for @testcontainers/postgresql."
    source_url: "https://github.com/testcontainers/testcontainers-node"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testcontainers/testcontainers-node). README for testcontainers/testcontainers-node describes “PostgreSQL module for Testcontainers.” (heading: Testcontainers); ins…'
    source_url: https://github.com/testcontainers/testcontainers-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://node.testcontainers.org/modules/postgresql/). Official docs (documentation domain linked from catalog): ''await using container = await new PostgreSqlContainer(image).start();'', ''co…'
    source_url: https://node.testcontainers.org/modules/postgresql/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official testcontainers/testcontainers-node releases page lists versioned @testcontainers/postgresql releases."
    source_url: "https://github.com/testcontainers/testcontainers-node/releases"
    source_tier: "tier1_official_primary"
    version_scope: "12.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: testcontainers
  type: company
  url: https://github.com/testcontainers
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - postgresql_container_testing
    - database_integration_tests
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: false
---

# @testcontainers/postgresql

## Overview
PostgreSQL module for Testcontainers.

## When to use
- You are working on a npm project and need: PostgreSQL module for Testcontainers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testcontainers/postgresql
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
- Latest stable recorded at creation: 12.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testcontainers/postgresql version 12.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testcontainers%2fpostgresql | 2026-12-12 |
| `ev-002` | Demand evidence: 7,557,897 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testcontainers%2Fpostgresql | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
