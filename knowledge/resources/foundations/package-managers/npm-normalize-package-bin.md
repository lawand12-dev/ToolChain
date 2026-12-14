---
schema_version: "2.0.0"
id: "tech:npm-normalize-package-bin"
record_revision: 2
kind: "library"
name: "npm-normalize-package-bin"
aliases: []
summary: "Turn any flavor of allowable package.json bin into a normalized object."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "npm-normalize-package-bin", github_repo: "npm/npm-normalize-package-bin"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/npm/npm-normalize-package-bin"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-12-09"},{"major":"2","status":"eol","released_at":"2022-08-22","snapshot_path":"knowledge/versions/tech-npm-normalize-package-bin/2.md","migration_url":"https://registry.npmjs.org/npm-normalize-package-bin"},{"major":"3","status":"eol","released_at":"2022-10-14","snapshot_path":"knowledge/versions/tech-npm-normalize-package-bin/3.md","migration_url":"https://registry.npmjs.org/npm-normalize-package-bin"},{"major":"4","status":"unknown","released_at":"2024-09-05"},{"major":"5","status":"unknown","released_at":"2025-10-22"},{"major":"6","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Turn any flavor of allowable package.json bin into a normalized object."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists npm-normalize-package-bin version 6.0.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/npm-normalize-package-bin", "source_tier": "tier2_registry_advisory", "version_scope": "6.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 36,076,102 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/npm-normalize-package-bin", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms npm-normalize-package-bin module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/npm-normalize-package-bin","source_tier":"tier2_registry_advisory","version_scope":"6.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:npm-normalize-package-bin: maintainer.name, maintainer.type (source: https://registry.npmjs.org/npm-normalize-package-bin).'
    source_url: https://registry.npmjs.org/npm-normalize-package-bin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/npm-normalize-package-bin). npm time: major 1 last published 2019-12-09; major 2 first published 2022-08-22; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/npm-normalize-package-bin
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "npm-normalize-package-bin"
  install_command: "npm install npm-normalize-package-bin"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# npm-normalize-package-bin

## Overview
Turn any flavor of allowable package.json bin into a normalized object.

## When to use
- You are working on a npm project and need: Turn any flavor of allowable package.json bin into a normalized object.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install npm-normalize-package-bin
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
- Latest stable recorded at creation: 6.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists npm-normalize-package-bin version 6.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/npm-normalize-package-bin | 2026-12-12 |
| `ev-002` | Demand evidence: 36,076,102 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/npm-normalize-package-bin | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
