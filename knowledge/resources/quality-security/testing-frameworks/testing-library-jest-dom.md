---
schema_version: "2.0.0"
id: "tech:testing-library-jest-dom"
record_revision: 2
kind: "library"
name: "@testing-library/jest-dom"
aliases: []
summary: "Custom jest matchers to test the state of the DOM."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/jest-dom", github_repo: "testing-library/jest-dom"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/testing-library/jest-dom"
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
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-07-08"},{"major":"4","status":"eol","released_at":"2019-07-08","snapshot_path":"knowledge/versions/tech-testing-library-jest-dom/4.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fjest-dom"},{"major":"5","status":"eol","released_at":"2020-01-17","snapshot_path":"knowledge/versions/tech-testing-library-jest-dom/5.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fjest-dom"},{"major":"6","status":"unknown","released_at":"2023-08-13"},{"major":"7","status":"unknown","released_at":"2026-07-20"},{"major":"8","status":"current","released_at":"2026-11-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Custom jest matchers to test the state of the DOM."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @testing-library/jest-dom version 8.0.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@testing-library%2fjest-dom", "source_tier": "tier2_registry_advisory", "version_scope": "8.0.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 109,126,397 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@testing-library/jest-dom", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @testing-library/jest-dom module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40testing-library%2Fjest-dom","source_tier":"tier2_registry_advisory","version_scope":"8.0.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-jest-dom: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40testing-library%2Fjest-dom).'
    source_url: https://registry.npmjs.org/%40testing-library%2Fjest-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:testing-library-jest-dom: npm registry dependencies of @testing-library/jest-dom@8.0.0: ^1.1.1 (source: https://registry.npmjs.org/%40testing-library%2Fjest-dom).'
    source_url: https://registry.npmjs.org/%40testing-library%2Fjest-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40testing-library%2Fjest-dom). npm time: major 0 last published 2019-07-08; major 6 first published 2023-08-13; zero publishes since || npm time…'
    source_url: https://registry.npmjs.org/%40testing-library%2Fjest-dom
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@testing-library/jest-dom"
  install_command: "npm install @testing-library/jest-dom"
  module_formats: ["esm", "cjs"]
maintainer:
  name: testing-library-bot
  type: unknown
---

# @testing-library/jest-dom

## Overview
Custom jest matchers to test the state of the DOM.

## When to use
- You are working on a npm project and need: Custom jest matchers to test the state of the DOM.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/jest-dom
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/jest-dom version 8.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fjest-dom | 2026-12-12 |
| `ev-002` | Demand evidence: 109,126,397 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library/jest-dom | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
