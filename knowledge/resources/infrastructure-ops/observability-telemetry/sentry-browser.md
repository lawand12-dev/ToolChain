---
schema_version: "2.0.0"
id: "tech:sentry-browser"
record_revision: 3
kind: "library"
name: "Sentry Browser SDK"
aliases: []
summary: The @sentry/browser package is the official Sentry SDK for monitoring JavaScript applications in the browser.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@sentry/browser", github_repo: "getsentry/sentry-javascript"}
links:
  official_site: null
  documentation: https://github.com/getsentry/sentry-javascript/tree/master/packages/browser
  repository: https://github.com/getsentry/sentry-javascript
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
  note: "Listed on the npm registry at version 11.27.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.27.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-12-07"},{"major":"4","status":"eol","released_at":"2018-09-18","snapshot_path":"knowledge/versions/tech-sentry-browser/4.md","migration_url":"https://registry.npmjs.org/%40sentry%2Fbrowser"},{"major":"5","status":"eol","released_at":"2019-04-01","snapshot_path":"knowledge/versions/tech-sentry-browser/5.md","migration_url":"https://registry.npmjs.org/%40sentry%2Fbrowser"},{"major":"6","status":"eol","released_at":"2021-01-19","snapshot_path":"knowledge/versions/tech-sentry-browser/6.md","migration_url":"https://registry.npmjs.org/%40sentry%2Fbrowser"},{"major":"7","status":"unknown","released_at":"2022-05-30"},{"major":"8","status":"unknown","released_at":"2024-05-13"},{"major":"9","status":"unknown","released_at":"2025-02-10"},{"major":"10","status":"unknown","released_at":"2025-07-31"},{"major":"11","status":"current","released_at":"2026-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Official Sentry SDK for browsers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sentry
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:sentry-react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@sentry/react depends on @sentry/browser, so React apps get browser instrumentation through the browser SDK."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:sentry-nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @sentry/nextjs SDK includes browser-side instrumentation built on the @sentry/browser package for Next.js applications."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official getsentry/sentry-javascript release 11.27.0 confirms latest stable version 11.27.0.", source_url: "https://github.com/getsentry/sentry-javascript/releases/tag/11.27.0", source_tier: "tier1_official_primary", version_scope: "11.27.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official getsentry/sentry-javascript LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/getsentry/sentry-javascript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official packages/browser/package.json at HEAD lists @sentry/browser version 11.27.0 described as the official Sentry SDK for browsers.", source_url: "https://raw.githubusercontent.com/getsentry/sentry-javascript/HEAD/packages/browser/package.json", source_tier: "tier1_official_primary", version_scope: "11.27.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official getsentry/sentry-javascript repository contains the @sentry/browser source code."
    source_url: "https://github.com/getsentry/sentry-javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official getsentry/sentry-javascript releases page publishes the 11.x release history."
    source_url: "https://github.com/getsentry/sentry-javascript/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official packages/browser README describes @sentry/browser as the official Sentry SDK for monitoring JavaScript applications in the browser."
    source_url: "https://raw.githubusercontent.com/getsentry/sentry-javascript/HEAD/packages/browser/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for @sentry/browser is published at https://github.com/getsentry/sentry-javascript/tree/master/packages/browser."
    source_url: "https://github.com/getsentry/sentry-javascript/tree/master/packages/browser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/getsentry/sentry-javascript). README at packages/browser/README.md: ''The official Sentry SDK for monitoring JavaScript applications in the browser.'''
    source_url: https://github.com/getsentry/sentry-javascript
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@sentry/browser"
  install_command: "npm install @sentry/browser"
  module_formats: ["esm", "cjs"]
maintainer:
  name: sentry-bot
  type: unknown
---

# Sentry Browser SDK

## Overview
Official Sentry SDK for browsers.

## When to use
- You are working on a npm project and need: Official Sentry SDK for browsers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @sentry/browser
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
- Latest stable recorded at creation: 11.27.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @sentry/browser version 11.27.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@sentry%2fbrowser | 2026-12-12 |
| `ev-002` | Demand evidence: 58,135,740 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@sentry%2Fbrowser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
