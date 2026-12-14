---
schema_version: "2.0.0"
id: "tech:testcontainers"
record_revision: 1
kind: "developer_tool"
name: "Testcontainers (Node)"
aliases: []
summary: "Testcontainers is a NodeJS library that supports tests, providing lightweight, throwaway instances of common databases, Selenium web browsers, or anything else that can run in a Docker container."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "testcontainers", github_repo: "testcontainers/testcontainers-node"}
links:
  official_site: null
  documentation: https://testcontainers.com
  repository: "https://github.com/testcontainers/testcontainers-node"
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"12.2.2","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2020-07-06"},{"major":"3","status":"eol","released_at":"2020-07-21","snapshot_path":"knowledge/versions/tech-testcontainers/3.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"4","status":"eol","released_at":"2020-09-17","snapshot_path":"knowledge/versions/tech-testcontainers/4.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"5","status":"eol","released_at":"2020-10-29","snapshot_path":"knowledge/versions/tech-testcontainers/5.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"6","status":"eol","released_at":"2020-11-06","snapshot_path":"knowledge/versions/tech-testcontainers/6.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"7","status":"eol","released_at":"2021-01-23","snapshot_path":"knowledge/versions/tech-testcontainers/7.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"8","status":"eol","released_at":"2021-12-10","snapshot_path":"knowledge/versions/tech-testcontainers/8.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"9","status":"eol","released_at":"2022-10-29","snapshot_path":"knowledge/versions/tech-testcontainers/9.md","migration_url":"https://registry.npmjs.org/testcontainers"},{"major":"10","status":"unknown","released_at":"2023-08-03"},{"major":"11","status":"unknown","released_at":"2025-05-26"},{"major":"12","status":"current","released_at":"2026-05-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Testcontainers is a NodeJS library that supports tests, providing lightweight, throwaway instances of common databases, Selenium web browsers, or anything else that can run in a Docker container."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:dockerode
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:get-port
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:undici
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists testcontainers version 12.2.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/testcontainers", "source_tier": "tier2_registry_advisory", "version_scope": "12.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 12,661,043 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/testcontainers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:testcontainers: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/testcontainers/testcontainers-node).'
    source_url: https://github.com/testcontainers/testcontainers-node
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:testcontainers: npm registry dependencies of testcontainers@12.2.2: debug ^4.4.3 (source: https://registry.npmjs.org/testcontainers).'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:dockerode for tech:testcontainers: npm registry dependencies of testcontainers@12.2.2: dockerode ^5.0.1 (source: https://registry.npmjs.org/testcontainers).'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:get-port for tech:testcontainers: npm registry dependencies of testcontainers@12.2.2: get-port ^5.1.1 (source: https://registry.npmjs.org/testcontainers).'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:undici for tech:testcontainers: npm registry dependencies of testcontainers@12.2.2: undici ^8.12.4 (source: https://registry.npmjs.org/testcontainers).'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:testcontainers: versions.tracked_majors (source: https://github.com/testcontainers/testcontainers-node/releases).'
    source_url: https://github.com/testcontainers/testcontainers-node/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testcontainers/testcontainers-node). README for testcontainers/testcontainers-node describes “Testcontainers is a NodeJS library that supports tests, providing lig…'
    source_url: https://github.com/testcontainers/testcontainers-node
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/testcontainers). npm time: major 2 last published 2020-07-19; major 8 first published 2021-12-10; zero publishes since || npm time: major 3 last…'
    source_url: https://registry.npmjs.org/testcontainers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
    - ephemeral_container_testing
    - throwaway_service_instances
  config_files: []
  ci_integration: null
  offline_capable: null
  lsp_or_ide_support: false
---

# Testcontainers (Node)

## Overview
Testcontainers is a NodeJS library that supports tests, providing lightweight, throwaway instances of common databases, Selenium web browsers, or anything else that can run in a Docker container.

## When to use
- You are working on a npm project and need: Testcontainers is a NodeJS library that supports tests, providing lightweight, throwaway instances of common databases, Selenium web browsers, or anything else that can run in a Docker container.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install testcontainers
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
| `ev-001` | npm registry lists testcontainers version 12.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/testcontainers | 2026-12-12 |
| `ev-002` | Demand evidence: 12,661,043 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/testcontainers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
