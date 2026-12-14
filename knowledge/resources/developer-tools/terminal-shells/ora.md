---
schema_version: "2.0.0"
id: "tech:ora"
record_revision: 2
kind: "library"
name: "Ora"
aliases: []
summary: "Elegant terminal spinner used to show loading state during long-running CLI tasks."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "ora", github_repo: "sindresorhus/ora"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/ora"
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
  note: "Listed on the npm registry at version 10.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-03-03"},{"major":"1","status":"eol","released_at":"2017-01-17","snapshot_path":"knowledge/versions/tech-ora/1.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"2","status":"eol","released_at":"2018-02-21","snapshot_path":"knowledge/versions/tech-ora/2.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"3","status":"eol","released_at":"2018-07-17","snapshot_path":"knowledge/versions/tech-ora/3.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"4","status":"eol","released_at":"2019-09-22","snapshot_path":"knowledge/versions/tech-ora/4.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"5","status":"eol","released_at":"2020-08-07","snapshot_path":"knowledge/versions/tech-ora/5.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"6","status":"eol","released_at":"2021-08-23","snapshot_path":"knowledge/versions/tech-ora/6.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"7","status":"eol","released_at":"2023-07-28","snapshot_path":"knowledge/versions/tech-ora/7.md","migration_url":"https://registry.npmjs.org/ora"},{"major":"8","status":"unknown","released_at":"2023-12-22"},{"major":"9","status":"unknown","released_at":"2025-09-16"},{"major":"10","status":"current","released_at":"2026-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Elegant terminal spinner used to show loading state during long-running CLI tasks."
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
  - target_id: tech:cli-spinners
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:log-symbols
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:string-width
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists ora version 10.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/ora", "source_tier": "tier2_registry_advisory", "version_scope": "10.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 146,146,893 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/ora", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms ora module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ora","source_tier":"tier2_registry_advisory","version_scope":"10.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ora: maintainer.name, maintainer.type (source: https://registry.npmjs.org/ora).'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:ora: npm registry dependencies of ora@10.0.0: ^6.0.1 (source: https://registry.npmjs.org/ora).'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:cli-spinners for tech:ora: npm registry dependencies of ora@10.0.0: ^3.4.0 (source: https://registry.npmjs.org/ora).'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:log-symbols for tech:ora: npm registry dependencies of ora@10.0.0: ^7.0.1 (source: https://registry.npmjs.org/ora).'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:string-width for tech:ora: npm registry dependencies of ora@10.0.0: ^8.3.0 (source: https://registry.npmjs.org/ora).'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/ora). npm time: major 0 last published 2017-01-10; major 2 first published 2018-02-21; zero publishes since || npm time: major 1 last published 2…'
    source_url: https://registry.npmjs.org/ora
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "ora"
  install_command: "npm install ora"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# Ora

## Overview
Elegant terminal spinner used to show loading state during long-running CLI tasks.

## When to use
- You are working on a npm project and need: Elegant terminal spinner used to show loading state during long-running CLI tasks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ora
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
- Latest stable recorded at creation: 10.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists ora version 10.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/ora | 2026-12-12 |
| `ev-002` | Demand evidence: 146,146,893 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/ora | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
