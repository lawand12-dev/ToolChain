---
schema_version: "2.0.0"
id: "tech:js-joda-core"
record_revision: 2
kind: "library"
name: "Core"
aliases: []
summary: "JS-Joda date and time library inspired by Java java.time."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@js-joda/core", github_repo: "js-joda/js-joda"}
links:
  official_site: "https://js-joda.github.io/js-joda"
  documentation: null
  repository: "https://github.com/js-joda/js-joda"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 6.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-06-26"},{"major":"2","status":"eol","released_at":"2019-12-26","snapshot_path":"knowledge/versions/tech-js-joda-core/2.md","migration_url":"https://registry.npmjs.org/%40js-joda%2Fcore"},{"major":"3","status":"eol","released_at":"2020-07-06","snapshot_path":"knowledge/versions/tech-js-joda-core/3.md","migration_url":"https://registry.npmjs.org/%40js-joda%2Fcore"},{"major":"4","status":"eol","released_at":"2021-09-02","snapshot_path":"knowledge/versions/tech-js-joda-core/4.md","migration_url":"https://registry.npmjs.org/%40js-joda%2Fcore"},{"major":"5","status":"unknown","released_at":"2021-12-29"},{"major":"6","status":"current","released_at":"2026-03-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JS-Joda date and time library inspired by Java java.time."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @js-joda/core version 6.3.2 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@js-joda%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,625,917 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@js-joda/core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @js-joda/core module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40js-joda%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"6.3.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:js-joda-core: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40js-joda%2Fcore).'
    source_url: https://registry.npmjs.org/%40js-joda%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40js-joda%2Fcore). npm time: major 1 last published 2019-10-25; major 4 first published 2021-09-02; zero publishes since || npm time: major 2 la…'
    source_url: https://registry.npmjs.org/%40js-joda%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@js-joda/core"
  install_command: "npm install @js-joda/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: phueper
  type: unknown
---

# Core

## Overview
JS-Joda date and time library inspired by Java java.time.

## When to use
- You are working on a npm project and need: JS-Joda date and time library inspired by Java java.time.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @js-joda/core
```

## Configuration and usage
See the upstream documentation at https://js-joda.github.io/js-joda; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @js-joda/core version 6.3.2 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/@js-joda%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 8,625,917 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@js-joda/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
