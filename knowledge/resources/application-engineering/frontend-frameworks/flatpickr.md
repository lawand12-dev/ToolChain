---
schema_version: "2.0.0"
id: "tech:flatpickr"
record_revision: 2
kind: "library"
name: "Flatpickr"
aliases: []
summary: "Flatpickr lightweight date picker library."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "flatpickr", github_repo: "chmln/flatpickr"}
links:
  official_site: "https://flatpickr.js.org"
  documentation: null
  repository: "https://github.com/chmln/flatpickr"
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
  note: "Listed on the npm registry at version 4.6.13 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.6.13","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-01-29"},{"major":"2","status":"unknown","released_at":"2016-09-21"},{"major":"3","status":"unknown","released_at":"2017-06-03"},{"major":"4","status":"current","released_at":"2017-10-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Flatpickr lightweight date picker library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:angular
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:emberjs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists flatpickr version 4.6.13 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/flatpickr", "source_tier": "tier2_registry_advisory", "version_scope": "4.6.13", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,650,182 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/flatpickr", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms flatpickr module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/flatpickr","source_tier":"tier2_registry_advisory","version_scope":"4.6.13","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:flatpickr: maintainer.name, maintainer.type (source: https://registry.npmjs.org/flatpickr).'
    source_url: https://registry.npmjs.org/flatpickr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:flatpickr: README states "Libraries available for React, Angular, Vue, Ember, and more". (source: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md).'
    source_url: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:angular for tech:flatpickr: README states "Libraries available for React, Angular, Vue, Ember, and more". (source: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md).'
    source_url: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:emberjs for tech:flatpickr: README states "Libraries available for React, Angular, Vue, Ember, and more". (source: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md).'
    source_url: https://raw.githubusercontent.com/chmln/flatpickr/master/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/flatpickr). npm time: major 1 last published 2016-07-26; major 4 first published 2017-10-09; zero publishes since'
    source_url: https://registry.npmjs.org/flatpickr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "flatpickr"
  install_command: "npm install flatpickr"
  module_formats: ["esm", "cjs"]
maintainer:
  name: chmln
  type: unknown
---

# Flatpickr

## Overview
Flatpickr lightweight date picker library.

## When to use
- You are working on a npm project and need: Flatpickr lightweight date picker library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install flatpickr
```

## Configuration and usage
See the upstream documentation at https://flatpickr.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.6.13 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists flatpickr version 4.6.13 under license MIT (accessed 2026-12-12). | registry.npmjs.org/flatpickr | 2026-12-12 |
| `ev-002` | Demand evidence: 2,650,182 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/flatpickr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
