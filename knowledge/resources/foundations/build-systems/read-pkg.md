---
schema_version: "2.0.0"
id: "tech:read-pkg"
record_revision: 2
kind: "library"
name: "read-pkg"
aliases: []
summary: read-pkg reads a package.json file, returning a promise with the parsed JSON from readPackage and the parsed JSON from readPackageSync.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "read-pkg", github_repo: "sindresorhus/read-pkg"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sindresorhus/read-pkg"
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
  note: "Listed on the npm registry at version 10.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-09-02"},{"major":"2","status":"eol","released_at":"2016-09-28","snapshot_path":"knowledge/versions/tech-read-pkg/2.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"3","status":"eol","released_at":"2017-11-04","snapshot_path":"knowledge/versions/tech-read-pkg/3.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"4","status":"eol","released_at":"2018-06-25","snapshot_path":"knowledge/versions/tech-read-pkg/4.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"5","status":"eol","released_at":"2019-03-10","snapshot_path":"knowledge/versions/tech-read-pkg/5.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"6","status":"eol","released_at":"2021-03-28","snapshot_path":"knowledge/versions/tech-read-pkg/6.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"7","status":"eol","released_at":"2021-08-14","snapshot_path":"knowledge/versions/tech-read-pkg/7.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"8","status":"eol","released_at":"2023-04-07","snapshot_path":"knowledge/versions/tech-read-pkg/8.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"9","status":"eol","released_at":"2023-11-02","snapshot_path":"knowledge/versions/tech-read-pkg/9.md","migration_url":"https://registry.npmjs.org/read-pkg"},{"major":"10","status":"current","released_at":"2025-11-07"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Read a package.json file."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:normalize-package-data
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:type-fest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists read-pkg version 10.1.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/read-pkg", "source_tier": "tier2_registry_advisory", "version_scope": "10.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 63,698,917 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/read-pkg", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms read-pkg module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/read-pkg","source_tier":"tier2_registry_advisory","version_scope":"10.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:read-pkg: maintainer.name, maintainer.type (source: https://registry.npmjs.org/read-pkg).'
    source_url: https://registry.npmjs.org/read-pkg
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:normalize-package-data for tech:read-pkg: npm registry dependencies of read-pkg@10.1.0: ^8.0.0 (source: https://registry.npmjs.org/read-pkg).'
    source_url: https://registry.npmjs.org/read-pkg
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:type-fest for tech:read-pkg: npm registry dependencies of read-pkg@10.1.0: ^5.4.4 (source: https://registry.npmjs.org/read-pkg).'
    source_url: https://registry.npmjs.org/read-pkg
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/read-pkg). npm time: major 1 last published 2015-09-05; major 2 first published 2016-09-28; zero publishes since || npm time: major 2 last publis…'
    source_url: https://registry.npmjs.org/read-pkg
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/read-pkg). README (repository page excerpt): ''Read a package.json file'' and ''readPackage(options?) Returns a Promise with the parsed JSON.'' ''readPackageSync…'
    source_url: https://github.com/sindresorhus/read-pkg
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "read-pkg"
  install_command: "npm install read-pkg"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# read-pkg

## Overview
Read a package.json file.

## When to use
- You are working on a npm project and need: Read a package.json file.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install read-pkg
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
- Latest stable recorded at creation: 10.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists read-pkg version 10.1.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/read-pkg | 2026-12-12 |
| `ev-002` | Demand evidence: 63,698,917 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/read-pkg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
