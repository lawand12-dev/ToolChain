---
schema_version: "2.0.0"
id: "tech:formatjs-intl"
record_revision: 3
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
  documentation: "https://github.com/formatjs/formatjs/blob/HEAD/packages/intl/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@formatjs/intl provides the formatting primitives behind React Intl components used in React applications."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:i18next"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both internationalize JavaScript apps, while @formatjs/intl focuses on Intl formatting APIs and i18next focuses on translations."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official @formatjs/intl package manifest lists MIT license metadata for the @formatjs/intl package.", source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/intl/package.json", source_tier: "tier1_official_primary", version_scope: "6.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official @formatjs/intl README in the formatjs/formatjs monorepo documents the @formatjs/intl internationalization library.", source_url: "https://github.com/formatjs/formatjs/blob/HEAD/packages/intl/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @formatjs/intl package manifest defines @formatjs/intl version 6.2.1.", source_url: "https://raw.githubusercontent.com/formatjs/formatjs/HEAD/packages/intl/package.json", source_tier: "tier1_official_primary", version_scope: "6.2.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official formatjs/formatjs releases page publishes the project versioned release history."
    source_url: "https://github.com/formatjs/formatjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official formatjs/formatjs releases page lists published releases used to track the current release line."
    source_url: "https://github.com/formatjs/formatjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official FormatJS React Intl documentation describes React Intl components and providers for internationalized React applications."
    source_url: "https://formatjs.github.io/docs/react-intl/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official React website describes React as the library for building user interfaces from components written in JavaScript."
    source_url: "https://react.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official i18next website presents i18next as an internationalization framework for JavaScript."
    source_url: "https://www.i18next.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
