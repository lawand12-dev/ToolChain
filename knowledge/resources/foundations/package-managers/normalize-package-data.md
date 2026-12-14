---
schema_version: "2.0.0"
id: "tech:normalize-package-data"
record_revision: 2
kind: "library"
name: "normalize-package-data"
aliases: []
summary: "Normalizes data that can be found in package.json files."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "normalize-package-data", github_repo: "npm/normalize-package-data"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/normalize-package-data"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-04-09"},{"major":"1","status":"eol","released_at":"2014-07-31","snapshot_path":"knowledge/versions/tech-normalize-package-data/1.md","migration_url":"https://registry.npmjs.org/normalize-package-data"},{"major":"2","status":"eol","released_at":"2015-04-06","snapshot_path":"knowledge/versions/tech-normalize-package-data/2.md","migration_url":"https://registry.npmjs.org/normalize-package-data"},{"major":"3","status":"eol","released_at":"2020-10-13","snapshot_path":"knowledge/versions/tech-normalize-package-data/3.md","migration_url":"https://registry.npmjs.org/normalize-package-data"},{"major":"4","status":"eol","released_at":"2022-03-14","snapshot_path":"knowledge/versions/tech-normalize-package-data/4.md","migration_url":"https://registry.npmjs.org/normalize-package-data"},{"major":"5","status":"eol","released_at":"2022-10-14","snapshot_path":"knowledge/versions/tech-normalize-package-data/5.md","migration_url":"https://registry.npmjs.org/normalize-package-data"},{"major":"6","status":"unknown","released_at":"2023-08-15"},{"major":"7","status":"unknown","released_at":"2024-09-25"},{"major":"8","status":"unknown","released_at":"2025-07-24"},{"major":"9","status":"current","released_at":"2026-05-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Normalizes data that can be found in package.json files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:hosted-git-info
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists normalize-package-data version 9.0.0 under license BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/normalize-package-data", "source_tier": "tier2_registry_advisory", "version_scope": "9.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 83,697,850 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/normalize-package-data", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms normalize-package-data module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/normalize-package-data","source_tier":"tier2_registry_advisory","version_scope":"9.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:normalize-package-data: maintainer.name, maintainer.type (source: https://registry.npmjs.org/normalize-package-data).'
    source_url: https://registry.npmjs.org/normalize-package-data
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:hosted-git-info for tech:normalize-package-data: npm registry dependencies of normalize-package-data@9.0.0: ^10.1.0 (source: https://registry.npmjs.org/normalize-package-data).'
    source_url: https://registry.npmjs.org/normalize-package-data
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:normalize-package-data: npm registry dependencies of normalize-package-data@9.0.0: ^7.3.5 (source: https://registry.npmjs.org/normalize-package-data).'
    source_url: https://registry.npmjs.org/normalize-package-data
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/normalize-package-data). npm time: major 0 last published 2014-07-23; major 3 first published 2020-10-13; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/normalize-package-data
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "normalize-package-data"
  install_command: "npm install normalize-package-data"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# normalize-package-data

## Overview
Normalizes data that can be found in package.json files.

## When to use
- You are working on a npm project and need: Normalizes data that can be found in package.json files.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install normalize-package-data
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
| `ev-001` | npm registry lists normalize-package-data version 9.0.0 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/normalize-package-data | 2026-12-12 |
| `ev-002` | Demand evidence: 83,697,850 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/normalize-package-data | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
