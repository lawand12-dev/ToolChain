---
schema_version: "2.0.0"
id: "tech:fullcalendar-core"
record_revision: 2
kind: "library"
name: "FullCalendar Core"
aliases: []
summary: "FullCalendar core calendar engine for web applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@fullcalendar/core", github_repo: "fullcalendar/fullcalendar"}
links:
  official_site: "https://fullcalendar.io"
  documentation: https://fullcalendar.io/docs
  repository: "https://github.com/fullcalendar/fullcalendar"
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.1.5","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2019-03-18"},{"major":"5","status":"eol","released_at":"2020-06-22","snapshot_path":"knowledge/versions/tech-fullcalendar-core/5.md","migration_url":"https://registry.npmjs.org/%40fullcalendar%2Fcore"},{"major":"6","status":"unknown","released_at":"2022-12-14"},{"major":"7","status":"current","released_at":"2026-06-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: FullCalendar core calendar engine for web applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:angular
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @fullcalendar/core version 7.1.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@fullcalendar%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,357,191 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@fullcalendar/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @fullcalendar/core module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40fullcalendar%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"7.1.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fullcalendar-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40fullcalendar%2Fcore).'
    source_url: https://registry.npmjs.org/%40fullcalendar%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fullcalendar-core: links.documentation (source: https://fullcalendar.io/docs).'
    source_url: https://fullcalendar.io/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:angular for tech:fullcalendar-core: README lists framework connectors including Angular (fullcalendar.io/docs/angular). (source:…'
    source_url: https://raw.githubusercontent.com/fullcalendar/fullcalendar/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:fullcalendar-core: README lists framework connectors including React (fullcalendar.io/docs/react). (source: https://raw.githubusercontent.com/fullcalendar/fullcalendar/main/README.md).'
    source_url: https://raw.githubusercontent.com/fullcalendar/fullcalendar/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:fullcalendar-core: README lists framework connectors including Vue. (source: https://raw.githubusercontent.com/fullcalendar/fullcalendar/main/README.md).'
    source_url: https://raw.githubusercontent.com/fullcalendar/fullcalendar/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40fullcalendar%2Fcore). npm time: major 4 last published 2020-05-28; major 6 first published 2022-08-03; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/%40fullcalendar%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@fullcalendar/core"
  install_command: "npm install @fullcalendar/core"
  module_formats: ["esm"]
maintainer:
  name: arshaw
  type: unknown
---

# FullCalendar Core

## Overview
FullCalendar core calendar engine for web applications.

## When to use
- You are working on a npm project and need: FullCalendar core calendar engine for web applications.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @fullcalendar/core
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
| `ev-001` | npm registry lists @fullcalendar/core version 7.1.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@fullcalendar%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 4,357,191 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@fullcalendar/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
