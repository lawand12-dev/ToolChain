---
schema_version: 2.0.0
id: tech:normalize-package-data
record_revision: 4
kind: library
name: normalize-package-data
aliases: []
summary: Normalizes data that can be found in package.json files.
primary_category: foundations
subcategory: package-managers
tags:
  - open-source
external_ids:
  npm_package: normalize-package-data
  github_repo: npm/normalize-package-data
links:
  official_site: null
  documentation: https://github.com/npm/normalize-package-data/blob/HEAD/README.md
  repository: https://github.com/npm/normalize-package-data
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD-2-Clause
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: BSD-2-Clause licensed open-source package.
  status: verified
  evidence_ids:
    - ev-001
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 9.0.0
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2013-04-09'
    - major: '1'
      status: eol
      released_at: '2014-07-31'
      snapshot_path: knowledge/versions/tech-normalize-package-data/1.md
      migration_url: https://registry.npmjs.org/normalize-package-data
    - major: '2'
      status: eol
      released_at: '2015-04-06'
      snapshot_path: knowledge/versions/tech-normalize-package-data/2.md
      migration_url: https://registry.npmjs.org/normalize-package-data
    - major: '3'
      status: eol
      released_at: '2020-10-13'
      snapshot_path: knowledge/versions/tech-normalize-package-data/3.md
      migration_url: https://registry.npmjs.org/normalize-package-data
    - major: '4'
      status: eol
      released_at: '2022-03-14'
      snapshot_path: knowledge/versions/tech-normalize-package-data/4.md
      migration_url: https://registry.npmjs.org/normalize-package-data
    - major: '5'
      status: eol
      released_at: '2022-10-14'
      snapshot_path: knowledge/versions/tech-normalize-package-data/5.md
      migration_url: https://registry.npmjs.org/normalize-package-data
    - major: '6'
      status: unknown
      released_at: '2023-08-15'
    - major: '7'
      status: unknown
      released_at: '2024-09-25'
    - major: '8'
      status: unknown
      released_at: '2025-07-24'
    - major: '9'
      status: current
      released_at: '2026-05-15'
fit:
  use_when:
    - statement: 'You are working on a npm project and need: Normalizes data that can be found in package.json files.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:hosted-git-info
    relation: requires
    status: unknown
    evidence_ids:
      - ev-005
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids:
      - ev-006
  - target_id: tech:npm
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: normalize-package-data cleans package data for npm tooling.
    status: verified
    evidence_ids:
      - ev-008
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.'
evidence:
  - id: ev-001
    claim: Official npm/normalize-package-data LICENSE at HEAD states BSD-2-Clause terms for normalize-package-data.
    source_url: https://raw.githubusercontent.com/npm/normalize-package-data/HEAD/LICENSE
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-002
    claim: Official npm/normalize-package-data release v9.0.0 confirms normalize-package-data version 9.0.0.
    source_url: https://github.com/npm/normalize-package-data/releases/tag/v9.0.0
    source_tier: tier1_official_primary
    version_scope: 9.0.0
    observed_at: '2026-12-15'
  - id: ev-003
    claim: Official npm/normalize-package-data package.json manifest at HEAD identifies the normalize-package-data package.
    source_url: https://raw.githubusercontent.com/npm/normalize-package-data/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Official npm/normalize-package-data repository is published under the npm GitHub account and hosts the normalize-package-data source.
    source_url: https://github.com/npm/normalize-package-data
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official npm/normalize-package-data package.json manifest at HEAD lists hosted-git-info for the normalize-package-data package.
    source_url: https://raw.githubusercontent.com/npm/normalize-package-data/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: Official npm/normalize-package-data package.json manifest at HEAD lists semver for the normalize-package-data package.
    source_url: https://raw.githubusercontent.com/npm/normalize-package-data/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-007
    claim: Official npm/normalize-package-data releases page lists versioned normalize-package-data releases with their publication history.
    source_url: https://github.com/npm/normalize-package-data/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-008
    claim: Official npm documentation describes npm as the package manager for JavaScript.
    source_url: https://docs.npmjs.com/about-npm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
spec:
  package_ecosystem: npm
  package_name: normalize-package-data
  install_command: npm install normalize-package-data
  module_formats:
    - cjs
maintainer:
  name: saquibkhan
  type: unknown
---

# normalize-package-data

## Overview
Normalizes data that can be found in package.json files.

## When to use
- You are working on a npm project and need: Normalizes data that can be found in package.json files.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install normalize-package-data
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
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists normalize-package-data version 9.0.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/normalize-package-data | 2026-12-12 |
| `ev-002` | Demand evidence: 83,697,850 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/normalize-package-data | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
