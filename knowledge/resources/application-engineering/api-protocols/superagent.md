---
schema_version: "2.0.0"
id: "tech:superagent"
record_revision: 2
kind: "library"
name: "superagent"
aliases: []
summary: "elegant & feature rich browser / node HTTP with a fluent API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "superagent", github_repo: "ladjs/superagent"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/ladjs/superagent"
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
  note: "Listed on the npm registry at version 10.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-08-22"},{"major":"1","status":"eol","released_at":"2015-03-11","snapshot_path":"knowledge/versions/tech-superagent/1.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"2","status":"eol","released_at":"2016-05-29","snapshot_path":"knowledge/versions/tech-superagent/2.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"3","status":"eol","released_at":"2016-11-19","snapshot_path":"knowledge/versions/tech-superagent/3.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"4","status":"eol","released_at":"2018-11-17","snapshot_path":"knowledge/versions/tech-superagent/4.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"5","status":"eol","released_at":"2019-03-28","snapshot_path":"knowledge/versions/tech-superagent/5.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"6","status":"eol","released_at":"2020-08-08","snapshot_path":"knowledge/versions/tech-superagent/6.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"7","status":"eol","released_at":"2022-01-07","snapshot_path":"knowledge/versions/tech-superagent/7.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"8","status":"unknown","released_at":"2022-06-24"},{"major":"9","status":"unknown","released_at":"2024-04-23"},{"major":"10","status":"current","released_at":"2024-08-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: elegant & feature rich browser / node HTTP with a fluent API."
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
    evidence_ids: ["ev-005"]
  - target_id: tech:formidable
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists superagent version 10.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/superagent", "source_tier": "tier2_registry_advisory", "version_scope": "10.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 36,694,293 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/superagent", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms superagent module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/superagent","source_tier":"tier2_registry_advisory","version_scope":"10.4.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:superagent: maintainer.name, maintainer.type (source: https://registry.npmjs.org/superagent).'
    source_url: https://registry.npmjs.org/superagent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:superagent: npm registry dependencies of superagent@10.4.2: ^4.3.7 (source: https://registry.npmjs.org/superagent).'
    source_url: https://registry.npmjs.org/superagent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:formidable for tech:superagent: npm registry dependencies of superagent@10.4.2: ^3.5.4 (source: https://registry.npmjs.org/superagent).'
    source_url: https://registry.npmjs.org/superagent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:qs for tech:superagent: npm registry dependencies of superagent@10.4.2: ^6.17.1 (source: https://registry.npmjs.org/superagent).'
    source_url: https://registry.npmjs.org/superagent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/superagent). npm time: major 0 last published 2014-11-11; major 2 first published 2016-03-26; zero publishes since || npm time: major 1 last publ…'
    source_url: https://registry.npmjs.org/superagent
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "superagent"
  install_command: "npm install superagent"
  module_formats: ["cjs"]
maintainer:
  name: niftylettuce
  type: unknown
---

# superagent

## Overview
elegant & feature rich browser / node HTTP with a fluent API.

## When to use
- You are working on a npm project and need: elegant & feature rich browser / node HTTP with a fluent API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install superagent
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
- Latest stable recorded at creation: 10.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists superagent version 10.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/superagent | 2026-12-12 |
| `ev-002` | Demand evidence: 36,694,293 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/superagent | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
