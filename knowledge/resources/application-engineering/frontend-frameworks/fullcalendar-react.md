---
schema_version: "2.0.0"
id: "tech:fullcalendar-react"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @fullcalendar/react version 7.1.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@fullcalendar%2freact", "source_tier": "tier2_registry_advisory", "version_scope": "7.1.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,070,767 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@fullcalendar/react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @fullcalendar/react module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40fullcalendar%2Freact","source_tier":"tier2_registry_advisory","version_scope":"7.1.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:fullcalendar-react: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40fullcalendar%2Freact).'
    source_url: https://registry.npmjs.org/%40fullcalendar%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fullcalendar-react: links.repository (source: https://github.com/fullcalendar/fullcalendar).'
    source_url: https://github.com/fullcalendar/fullcalendar
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:fullcalendar-core for tech:fullcalendar-react: npm registry dependencies of @fullcalendar/react@7.1.5: 7.1.5 (source: https://registry.npmjs.org/%40fullcalendar%2Freact).'
    source_url: https://registry.npmjs.org/%40fullcalendar%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40fullcalendar%2Freact). npm time: major 4 last published 2020-05-28; major 6 first published 2022-08-03; zero publishes since || npm time: majo…'
    source_url: https://registry.npmjs.org/%40fullcalendar%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
