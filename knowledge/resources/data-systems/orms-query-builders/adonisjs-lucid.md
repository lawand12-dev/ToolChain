---
schema_version: "2.0.0"
id: "tech:adonisjs-lucid"
record_revision: 3
kind: "library"
name: "@adonisjs/lucid"
aliases: []
summary: "SQL ORM built on top of Active Record pattern."
primary_category: "data-systems"
subcategory: "orms-query-builders"
tags: ["open-source"]
external_ids: {npm_package: "@adonisjs/lucid", github_repo: "adonisjs/lucid"}
links:
  official_site: null
  documentation: https://lucid.adonisjs.com/
  repository: "https://github.com/adonisjs/lucid"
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
  note: "Listed on the npm registry at version 22.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "22.5.1", lts: null, tracked_majors: [{"major": "22", "status": "current", "released_at": "2026-02-25"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: SQL ORM built on top of Active Record pattern."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:adonisjs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository describes Lucid as the AdonisJS SQL ORM.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:postgresql", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository states that Lucid supports PostgreSQL, MySQL, MSSQL, Redshift, SQLite and many more databases.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:sqlite", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository states that Lucid supports PostgreSQL, MySQL, MSSQL, Redshift, SQLite and many more databases.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: tech:faker-js-faker
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:deepmerge
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:kleur
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:knex
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in the adonisjs/lucid repository at tag v22.5.1 states MIT terms for @adonisjs/lucid.", source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official adonisjs/lucid repository hosts the @adonisjs/lucid project source and release history.", source_url: "https://github.com/adonisjs/lucid", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official adonisjs/lucid releases page publishes the 22.x release history used for tracked majors.", source_url: "https://github.com/adonisjs/lucid/releases", source_tier: "tier1_official_primary", version_scope: "22.x", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "works_with tie to tech:adonisjs documented: The repository describes Lucid as the AdonisJS SQL ORM.", "source_url": "https://github.com/adonisjs/lucid", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official adonisjs/lucid package manifest at tag v22.5.1 defines the @adonisjs/lucid package configuration.", source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json", source_tier: "tier1_official_primary", version_scope: "22.5.1", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official adonisjs/lucid repository is maintained under its adonisjs owner on GitHub."
    source_url: "https://github.com/adonisjs/lucid"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official adonisjs/lucid package.json at tag v22.5.1 lists dependency @faker-js/faker."
    source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "22.5.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official adonisjs/lucid package.json at tag v22.5.1 lists dependency deepmerge."
    source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "22.5.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official adonisjs/lucid package.json at tag v22.5.1 lists dependency fast-deep-equal."
    source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "22.5.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official adonisjs/lucid package.json at tag v22.5.1 lists dependency kleur."
    source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "22.5.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official adonisjs/lucid package.json at tag v22.5.1 lists dependency knex."
    source_url: "https://github.com/adonisjs/lucid/blob/v22.5.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "22.5.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official adonisjs/lucid repository provides the @adonisjs/lucid project documentation and README."
    source_url: "https://github.com/adonisjs/lucid"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@adonisjs/lucid"
  install_command: "npm install @adonisjs/lucid"
  module_formats: ["esm"]
maintainer:
  name: romainlanz
  type: unknown
---

# @adonisjs/lucid

## Overview
SQL ORM built on top of Active Record pattern.

## When to use
- You are working on a npm project and need: SQL ORM built on top of Active Record pattern.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @adonisjs/lucid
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
- Latest stable recorded at creation: 22.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @adonisjs/lucid version 22.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@adonisjs%2flucid | 2026-12-12 |
| `ev-002` | Demand evidence: 257,033 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@adonisjs%2Flucid | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
