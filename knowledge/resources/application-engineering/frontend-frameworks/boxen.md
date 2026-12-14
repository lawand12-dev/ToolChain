---
schema_version: "2.0.0"
id: "tech:boxen"
record_revision: 2
kind: "library"
name: "boxen"
aliases: []
summary: boxen creates boxes in the terminal, with a configurable border whose color can be set via options.
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "boxen", github_repo: "sindresorhus/boxen"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/boxen"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-12-21"},{"major":"1","status":"eol","released_at":"2017-01-13","snapshot_path":"knowledge/versions/tech-boxen/1.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"2","status":"eol","released_at":"2018-09-10","snapshot_path":"knowledge/versions/tech-boxen/2.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"3","status":"eol","released_at":"2019-02-19","snapshot_path":"knowledge/versions/tech-boxen/3.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"4","status":"eol","released_at":"2019-05-29","snapshot_path":"knowledge/versions/tech-boxen/4.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"5","status":"eol","released_at":"2020-12-29","snapshot_path":"knowledge/versions/tech-boxen/5.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"6","status":"eol","released_at":"2021-09-30","snapshot_path":"knowledge/versions/tech-boxen/6.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"7","status":"eol","released_at":"2022-06-13","snapshot_path":"knowledge/versions/tech-boxen/7.md","migration_url":"https://registry.npmjs.org/boxen"},{"major":"8","status":"unknown","released_at":"2024-07-13"},{"major":"9","status":"current","released_at":"2026-09-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Create boxes in the terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:wrap-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists boxen version 9.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/boxen", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 40,822,138 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/boxen", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms boxen module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/boxen","source_tier":"tier2_registry_advisory","version_scope":"9.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:boxen: maintainer.name, maintainer.type (source: https://registry.npmjs.org/boxen).'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:boxen: npm registry dependencies of boxen@9.0.0: ^6.0.0 (source: https://registry.npmjs.org/boxen).'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:boxen: npm registry dependencies of boxen@9.0.0: ^8.2.2 (source: https://registry.npmjs.org/boxen).'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:boxen: npm registry dependencies of boxen@9.0.0: ^5.10.0 (source: https://registry.npmjs.org/boxen).'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:wrap-ansi for tech:boxen: npm registry dependencies of boxen@9.0.0: ^10.0.2 (source: https://registry.npmjs.org/boxen).'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/boxen). npm time: major 0 last published 2016-09-10; major 2 first published 2018-09-10; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/boxen
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/boxen). README: ''Create boxes in the terminal'' and API ''Color of the box border.'''
    source_url: https://github.com/sindresorhus/boxen
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "boxen"
  install_command: "npm install boxen"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# boxen

## Overview
Create boxes in the terminal.

## When to use
- You are working on a npm project and need: Create boxes in the terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install boxen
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
| `ev-001` | npm registry lists boxen version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/boxen | 2026-12-12 |
| `ev-002` | Demand evidence: 40,822,138 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/boxen | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
