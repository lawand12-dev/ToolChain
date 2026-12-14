---
schema_version: "2.0.0"
id: "tech:multiformats"
record_revision: 2
kind: "library"
name: "Multiformats"
aliases: []
summary: "Multiformats specification implementations for hashes and encodings."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "multiformats", github_repo: "multiformats/js-multiformats"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/multiformats/js-multiformats"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0 OR MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 OR MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 14.0.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.0.8","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-05-08"},{"major":"1","status":"eol","released_at":"2020-06-11","snapshot_path":"knowledge/versions/tech-multiformats/1.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"2","status":"eol","released_at":"2020-07-17","snapshot_path":"knowledge/versions/tech-multiformats/2.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"3","status":"eol","released_at":"2020-08-18","snapshot_path":"knowledge/versions/tech-multiformats/3.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"4","status":"eol","released_at":"2020-09-25","snapshot_path":"knowledge/versions/tech-multiformats/4.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"5","status":"eol","released_at":"2021-03-31","snapshot_path":"knowledge/versions/tech-multiformats/5.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"6","status":"eol","released_at":"2021-03-31","snapshot_path":"knowledge/versions/tech-multiformats/6.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"7","status":"eol","released_at":"2021-04-26","snapshot_path":"knowledge/versions/tech-multiformats/7.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"8","status":"eol","released_at":"2021-05-06","snapshot_path":"knowledge/versions/tech-multiformats/8.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"9","status":"eol","released_at":"2021-05-26","snapshot_path":"knowledge/versions/tech-multiformats/9.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"10","status":"eol","released_at":"2022-10-12","snapshot_path":"knowledge/versions/tech-multiformats/10.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"11","status":"eol","released_at":"2023-01-02","snapshot_path":"knowledge/versions/tech-multiformats/11.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"12","status":"eol","released_at":"2023-06-14","snapshot_path":"knowledge/versions/tech-multiformats/12.md","migration_url":"https://registry.npmjs.org/multiformats"},{"major":"13","status":"unknown","released_at":"2023-12-20"},{"major":"14","status":"current","released_at":"2026-05-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Multiformats specification implementations for hashes and encodings."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 OR MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists multiformats version 14.0.8 under license Apache-2.0 OR MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/multiformats", "source_tier": "tier2_registry_advisory", "version_scope": "14.0.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 4,254,686 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/multiformats", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms multiformats module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/multiformats","source_tier":"tier2_registry_advisory","version_scope":"14.0.8","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:multiformats: maintainer.name, maintainer.type (source: https://registry.npmjs.org/multiformats).'
    source_url: https://registry.npmjs.org/multiformats
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/multiformats). npm time: major 0 last published 2020-06-10; major 10 first published 2022-09-07; zero publishes since || npm time: major 1 last p…'
    source_url: https://registry.npmjs.org/multiformats
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "multiformats"
  install_command: "npm install multiformats"
  module_formats: ["esm"]
maintainer:
  name: rvagg
  type: unknown
---

# Multiformats

## Overview
Multiformats specification implementations for hashes and encodings.

## When to use
- You are working on a npm project and need: Multiformats specification implementations for hashes and encodings.

## When to avoid
- Your license policy cannot accept Apache-2.0 OR MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install multiformats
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
- Latest stable recorded at creation: 14.0.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists multiformats version 14.0.8 under license Apache-2.0 OR MIT (accessed 2026-12-12). | registry.npmjs.org/multiformats | 2026-12-12 |
| `ev-002` | Demand evidence: 4,254,686 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/multiformats | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
