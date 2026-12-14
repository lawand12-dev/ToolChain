---
schema_version: "2.0.0"
id: "tech:react-i18next"
record_revision: 2
kind: "library"
name: "React I18next"
aliases: []
summary: "React bindings for i18next translations."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-i18next", github_repo: "i18next/react-i18next"}
links:
  official_site: null
  documentation: https://www.i18next.com/react
  repository: "https://github.com/i18next/react-i18next"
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
  note: "Listed on the npm registry at version 18.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.0.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-12-12"},{"major":"1","status":"eol","released_at":"2016-02-23","snapshot_path":"knowledge/versions/tech-react-i18next/1.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"2","status":"eol","released_at":"2017-01-09","snapshot_path":"knowledge/versions/tech-react-i18next/2.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"3","status":"eol","released_at":"2017-04-10","snapshot_path":"knowledge/versions/tech-react-i18next/3.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"4","status":"eol","released_at":"2017-05-11","snapshot_path":"knowledge/versions/tech-react-i18next/4.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"5","status":"eol","released_at":"2017-08-18","snapshot_path":"knowledge/versions/tech-react-i18next/5.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"6","status":"eol","released_at":"2017-09-26","snapshot_path":"knowledge/versions/tech-react-i18next/6.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"7","status":"eol","released_at":"2017-11-23","snapshot_path":"knowledge/versions/tech-react-i18next/7.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"8","status":"eol","released_at":"2018-09-30","snapshot_path":"knowledge/versions/tech-react-i18next/8.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"9","status":"eol","released_at":"2018-12-31","snapshot_path":"knowledge/versions/tech-react-i18next/9.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"10","status":"eol","released_at":"2019-02-06","snapshot_path":"knowledge/versions/tech-react-i18next/10.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"11","status":"eol","released_at":"2019-10-24","snapshot_path":"knowledge/versions/tech-react-i18next/11.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"12","status":"eol","released_at":"2022-10-20","snapshot_path":"knowledge/versions/tech-react-i18next/12.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"13","status":"eol","released_at":"2023-06-15","snapshot_path":"knowledge/versions/tech-react-i18next/13.md","migration_url":"https://registry.npmjs.org/react-i18next"},{"major":"14","status":"unknown","released_at":"2023-12-21"},{"major":"15","status":"unknown","released_at":"2024-07-17"},{"major":"16","status":"unknown","released_at":"2025-09-26"},{"major":"17","status":"unknown","released_at":"2026-03-27"},{"major":"18","status":"current","released_at":"2026-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React bindings for i18next translations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:i18next
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:typescript
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:types-react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-i18next version 18.0.3 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-i18next", "source_tier": "tier2_registry_advisory", "version_scope": "18.0.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 29,749,026 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-i18next", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-i18next module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-i18next","source_tier":"tier2_registry_advisory","version_scope":"18.0.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-i18next: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-i18next).'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:react-i18next: links.documentation (source: https://github.com/i18next/react-i18next).'
    source_url: https://github.com/i18next/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:react for tech:react-i18next: npm registry peerDependencies of react-i18next@18.0.3: react@>= 18.0.0 (source: https://registry.npmjs.org/react-i18next).'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:i18next for tech:react-i18next: npm registry peerDependencies of react-i18next@18.0.3: i18next@>= 27.0.1 (source: https://registry.npmjs.org/react-i18next).'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:typescript for tech:react-i18next: npm registry marks optional peerDependency typescript@^5 || ^6 || ^7 for react-i18next@18.0.3 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:types-react for tech:react-i18next: npm registry marks optional peerDependency @types/react@* for react-i18next@18.0.3 (explicitly supported framework integration) (source:…'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-i18next). npm time: major 0 last published 2016-01-22; major 3 first published 2017-04-10; zero publishes since || npm time: major 1 last p…'
    source_url: https://registry.npmjs.org/react-i18next
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-i18next"
  install_command: "npm install react-i18next"
  module_formats: ["esm", "cjs"]
maintainer:
  name: adrai
  type: unknown
---

# React I18next

## Overview
React bindings for i18next translations.

## When to use
- You are working on a npm project and need: React bindings for i18next translations.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-i18next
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
- Latest stable recorded at creation: 18.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-i18next version 18.0.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-i18next | 2026-12-12 |
| `ev-002` | Demand evidence: 29,749,026 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-i18next | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
