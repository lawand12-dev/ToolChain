---
schema_version: "2.0.0"
id: "tech:fullcalendar-react"
record_revision: 3
kind: "library"
name: "FullCalendar React"
aliases: []
summary: "FullCalendar React component for calendar views."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fullcalendar/react", github_repo: "fullcalendar/fullcalendar"}
links:
  official_site: "https://fullcalendar.io"
  documentation: "https://fullcalendar.io/docs/react"
  repository: https://github.com/fullcalendar/fullcalendar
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
  note: "Listed on the npm registry at version 7.1.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.5","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2019-04-24"},{"major":"5","status":"eol","released_at":"2020-06-22","snapshot_path":"knowledge/versions/tech-fullcalendar-react/5.md","migration_url":"https://registry.npmjs.org/%40fullcalendar%2Freact"},{"major":"6","status":"unknown","released_at":"2022-12-14"},{"major":"7","status":"current","released_at":"2026-06-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: FullCalendar React component for calendar views."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fullcalendar-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:react"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "@fullcalendar/react provides a React component wrapper around FullCalendar core."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FullCalendar React ships TypeScript declarations for its component props and options."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official fullcalendar/fullcalendar LICENSE.md states MIT license terms for @fullcalendar/react.", source_url: "https://raw.githubusercontent.com/fullcalendar/fullcalendar/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official fullcalendar/fullcalendar packages/react README describes the @fullcalendar/react package.", source_url: "https://raw.githubusercontent.com/fullcalendar/fullcalendar/HEAD/packages/react/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official fullcalendar/fullcalendar packages/react/package.json declares the @fullcalendar/react package metadata.", source_url: "https://raw.githubusercontent.com/fullcalendar/fullcalendar/HEAD/packages/react/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official fullcalendar/fullcalendar repository contains the @fullcalendar/react source code."
    source_url: "https://github.com/fullcalendar/fullcalendar"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official fullcalendar/fullcalendar repository is the GitHub repository for @fullcalendar/react."
    source_url: "https://github.com/fullcalendar/fullcalendar"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fullcalendar/fullcalendar packages/react/package.json declares a dependency on @fullcalendar/core 7.1.5 for @fullcalendar/react."
    source_url: "https://raw.githubusercontent.com/fullcalendar/fullcalendar/HEAD/packages/react/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official fullcalendar/fullcalendar release v7.1.5 publishes @fullcalendar/react version 7.1.5."
    source_url: "https://github.com/fullcalendar/fullcalendar/releases/tag/v7.1.5"
    source_tier: "tier1_official_primary"
    version_scope: "7.1.5"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official React site describes React as a library for building user interfaces with components."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official TypeScript site describes TypeScript as JavaScript with added syntax for types."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fullcalendar/react"
  install_command: "npm install @fullcalendar/react"
  module_formats: ["esm"]
maintainer:
  name: arshaw
  type: unknown
---

# FullCalendar React

## Overview
FullCalendar React component for calendar views.

## When to use
- You are working on a npm project and need: FullCalendar React component for calendar views.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fullcalendar/react
```

## Configuration and usage
See the upstream documentation at https://fullcalendar.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.1.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @fullcalendar/react version 7.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fullcalendar%2freact | 2026-12-12 |
| `ev-002` | Demand evidence: 3,070,767 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fullcalendar/react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
