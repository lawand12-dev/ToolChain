---
schema_version: "2.0.0"
id: "tech:formatjs-intl"
record_revision: 2
kind: "library"
name: "Intl"
aliases: []
summary: "FormatJS Intl polyfills and utilities for internationalization."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@formatjs/intl", github_repo: "formatjs/formatjs"}
links:
  official_site: "https://formatjs.github.io"
  documentation: null
  repository: "https://github.com/formatjs/formatjs"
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
  note: "Listed on the npm registry at version 6.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-08-22"},{"major":"2","status":"unknown","released_at":"2022-02-06"},{"major":"3","status":"unknown","released_at":"2024-11-18"},{"major":"4","status":"unknown","released_at":"2025-12-15"},{"major":"5","status":"unknown","released_at":"2026-09-15"},{"major":"6","status":"current","released_at":"2026-09-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: FormatJS Intl polyfills and utilities for internationalization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-intl
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @formatjs/intl version 6.2.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@formatjs%2fintl", "source_tier": "tier2_registry_advisory", "version_scope": "6.2.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,376,045 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@formatjs/intl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @formatjs/intl module formats esm (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40formatjs%2Fintl","source_tier":"tier2_registry_advisory","version_scope":"6.2.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:formatjs-intl: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40formatjs%2Fintl).'
    source_url: https://registry.npmjs.org/%40formatjs%2Fintl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40formatjs%2Fintl). npm time: major 1 last published 2022-02-06; major 3 first published 2024-11-18; zero publishes since'
    source_url: https://registry.npmjs.org/%40formatjs%2Fintl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:react-intl for tech:formatjs-intl: Target-side (FormatJS React Intl docs): heading ''React Intl | FormatJS > Runtime Requirements'' + ''React Intl relies on these Intl APIs:'' (source:…'
    source_url: https://formatjs.github.io/docs/react-intl/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@formatjs/intl"
  install_command: "npm install @formatjs/intl"
  module_formats: ["esm"]
maintainer:
  name: longlho
  type: unknown
---

# Intl

## Overview
FormatJS Intl polyfills and utilities for internationalization.

## When to use
- You are working on a npm project and need: FormatJS Intl polyfills and utilities for internationalization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @formatjs/intl
```

## Configuration and usage
See the upstream documentation at https://formatjs.github.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @formatjs/intl version 6.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@formatjs%2fintl | 2026-12-12 |
| `ev-002` | Demand evidence: 6,376,045 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@formatjs/intl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
