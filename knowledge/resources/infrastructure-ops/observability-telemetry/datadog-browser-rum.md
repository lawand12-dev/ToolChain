---
schema_version: "2.0.0"
id: "tech:datadog-browser-rum"
record_revision: 3
kind: "library"
name: "Browser Rum"
aliases: []
summary: "Datadog Browser RUM SDK capturing real user monitoring."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@datadog/browser-rum", github_repo: "DataDog/browser-sdk"}
links:
  official_site: null
  documentation: "https://docs.datadoghq.com/real_user_monitoring/application_monitoring/browser/"
  repository: "https://github.com/DataDog/browser-sdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.21.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.21.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-12-17"},{"major":"2","status":"eol","released_at":"2020-12-15","snapshot_path":"knowledge/versions/tech-datadog-browser-rum/2.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-rum"},{"major":"3","status":"eol","released_at":"2021-07-27","snapshot_path":"knowledge/versions/tech-datadog-browser-rum/3.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-rum"},{"major":"4","status":"eol","released_at":"2022-01-05","snapshot_path":"knowledge/versions/tech-datadog-browser-rum/4.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-rum"},{"major":"5","status":"unknown","released_at":"2023-10-16"},{"major":"6","status":"unknown","released_at":"2025-01-14"},{"major":"7","status":"current","released_at":"2026-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Datadog Browser RUM SDK capturing real user monitoring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:datadog-browser-logs
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:sentry-browser"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Datadog Browser RUM and Sentry Browser both capture browser performance and errors; RUM also sends data to Datadog."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:datadog"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Datadog Browser RUM sends browser telemetry into the Datadog platform."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in DataDog/browser-sdk states Apache-2.0 license terms for @datadog/browser-rum.", source_url: "https://raw.githubusercontent.com/DataDog/browser-sdk/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "7.21.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in DataDog/browser-sdk describes the Datadog Browser SDK as collecting and sending browser data to Datadog.", source_url: "https://raw.githubusercontent.com/DataDog/browser-sdk/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in DataDog/browser-sdk at HEAD lists the browser-sdk monorepo workspaces.", source_url: "https://raw.githubusercontent.com/DataDog/browser-sdk/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "7.21.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official DataDog/browser-sdk repository is the project home of @datadog/browser-rum."
    source_url: "https://github.com/DataDog/browser-sdk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/browser-rum/package.json in DataDog/browser-sdk at HEAD lists @datadog/browser-logs among its dependencies."
    source_url: "https://raw.githubusercontent.com/DataDog/browser-sdk/HEAD/packages/browser-rum/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official DataDog/browser-sdk releases page publishes the version release history for @datadog/browser-rum."
    source_url: "https://github.com/DataDog/browser-sdk/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official getsentry/sentry-javascript repository is the project home of Sentry JavaScript SDK."
    source_url: "https://github.com/getsentry/sentry-javascript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Datadog site is the project home of Datadog."
    source_url: "https://www.datadoghq.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@datadog/browser-rum"
  install_command: "npm install @datadog/browser-rum"
  module_formats: ["esm", "cjs"]
maintainer:
  name: datadog
  type: unknown
---

# Browser Rum

## Overview
Datadog Browser RUM SDK capturing real user monitoring.

## When to use
- You are working on a npm project and need: Datadog Browser RUM SDK capturing real user monitoring.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @datadog/browser-rum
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
- Latest stable recorded at creation: 7.21.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @datadog/browser-rum version 7.21.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@datadog%2fbrowser-rum | 2026-12-12 |
| `ev-002` | Demand evidence: 10,690,941 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@datadog/browser-rum | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
