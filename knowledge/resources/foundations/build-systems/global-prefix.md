---
schema_version: 2.0.0
id: tech:global-prefix
record_revision: 4
kind: library
name: global-prefix
aliases: []
summary: global-prefix gets the npm global path prefix, partially based on code used by npm internally to resolve the global prefix.
primary_category: foundations
subcategory: build-systems
tags:
  - open-source
external_ids:
  npm_package: global-prefix
  github_repo: jonschlinkert/global-prefix
links:
  official_site: null
  documentation: https://github.com/jonschlinkert/global-prefix/blob/HEAD/README.md
  repository: https://github.com/jonschlinkert/global-prefix
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT licensed open-source package.
  status: verified
  evidence_ids:
    - ev-001
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: Listed on the npm registry at version 4.0.0 (accessed 2026-12-12); maintenance cadence not independently verified.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 4.0.0
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2015-02-28'
    - major: '1'
      status: eol
      released_at: '2017-06-28'
      snapshot_path: knowledge/versions/tech-global-prefix/1.md
      migration_url: https://registry.npmjs.org/global-prefix
    - major: '3'
      status: eol
      released_at: '2018-12-15'
      snapshot_path: knowledge/versions/tech-global-prefix/3.md
      migration_url: https://registry.npmjs.org/global-prefix
    - major: '4'
      status: current
      released_at: '2024-08-17'
fit:
  use_when:
    - statement: 'You are working on a npm project and need: Get the npm global path prefix.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:ini
    relation: requires
    status: unknown
    evidence_ids:
      - ev-005
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids:
      - ev-006
  - target_id: tech:npm
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: global-prefix resolves the npm global installation prefix used by npm.
    status: verified
    evidence_ids:
      - ev-009
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.'
evidence:
  - id: ev-001
    claim: Official jonschlinkert/global-prefix LICENSE at HEAD states MIT terms for global-prefix.
    source_url: https://raw.githubusercontent.com/jonschlinkert/global-prefix/HEAD/LICENSE
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-002
    claim: Official jonschlinkert/global-prefix release v4.0.0 confirms global-prefix version 4.0.0.
    source_url: https://github.com/jonschlinkert/global-prefix/releases/tag/v4.0.0
    source_tier: tier1_official_primary
    version_scope: 4.0.0
    observed_at: '2026-12-15'
  - id: ev-003
    claim: Official jonschlinkert/global-prefix package.json manifest at HEAD identifies the global-prefix package.
    source_url: https://raw.githubusercontent.com/jonschlinkert/global-prefix/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-004
    claim: Official jonschlinkert/global-prefix repository is published under the jonschlinkert GitHub account and hosts the global-prefix source.
    source_url: https://github.com/jonschlinkert/global-prefix
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official jonschlinkert/global-prefix package.json manifest at HEAD lists ini for the global-prefix package.
    source_url: https://raw.githubusercontent.com/jonschlinkert/global-prefix/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: Official jonschlinkert/global-prefix package.json manifest at HEAD lists which for the global-prefix package.
    source_url: https://raw.githubusercontent.com/jonschlinkert/global-prefix/HEAD/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-007
    claim: Official jonschlinkert/global-prefix releases page lists versioned global-prefix releases with their publication history.
    source_url: https://github.com/jonschlinkert/global-prefix/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jonschlinkert/global-prefix). README: ''Get the npm global path prefix.'' and ''This is partially based on the code used by npm internally to resolve the global prefix.'''
    source_url: https://github.com/jonschlinkert/global-prefix
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: Official npm documentation describes npm as the package manager for JavaScript.
    source_url: https://docs.npmjs.com/about-npm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
spec:
  package_ecosystem: npm
  package_name: global-prefix
  install_command: npm install global-prefix
  module_formats:
    - cjs
maintainer:
  name: phated
  type: unknown
---

# global-prefix

## Overview
Get the npm global path prefix.

## When to use
- You are working on a npm project and need: Get the npm global path prefix.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install global-prefix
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
- Latest stable recorded at creation: 4.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists global-prefix version 4.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/global-prefix | 2026-12-12 |
| `ev-002` | Demand evidence: 36,504,416 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/global-prefix | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
