---
schema_version: "2.0.0"
id: "tech:datadog-browser-logs"
record_revision: 2
kind: "library"
name: "Browser Logs"
aliases: []
summary: "Datadog Browser Logs SDK sending client logs."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "@datadog/browser-logs", github_repo: "DataDog/browser-sdk"}
links:
  official_site: null
  documentation: https://github.com/DataDog/browser-sdk#readme
  repository: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.21.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-12-17"},{"major":"2","status":"eol","released_at":"2020-12-15","snapshot_path":"knowledge/versions/tech-datadog-browser-logs/2.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-logs"},{"major":"3","status":"eol","released_at":"2021-08-04","snapshot_path":"knowledge/versions/tech-datadog-browser-logs/3.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-logs"},{"major":"4","status":"eol","released_at":"2022-01-05","snapshot_path":"knowledge/versions/tech-datadog-browser-logs/4.md","migration_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-logs"},{"major":"5","status":"unknown","released_at":"2023-10-16"},{"major":"6","status":"unknown","released_at":"2025-01-14"},{"major":"7","status":"current","released_at":"2026-04-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Datadog Browser Logs SDK sending client logs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:datadog-browser-rum
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @datadog/browser-logs version 7.21.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@datadog%2fbrowser-logs", "source_tier": "tier2_registry_advisory", "version_scope": "7.21.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,218,854 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@datadog/browser-logs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @datadog/browser-logs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40datadog%2Fbrowser-logs","source_tier":"tier2_registry_advisory","version_scope":"7.21.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:datadog-browser-logs: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40datadog%2Fbrowser-logs).'
    source_url: https://registry.npmjs.org/%40datadog%2Fbrowser-logs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:datadog-browser-rum for tech:datadog-browser-logs: npm registry marks optional peerDependency @datadog/browser-rum@7.21.0 for @datadog/browser-logs@7.21.0 (explicitly supported framework integration)…'
    source_url: https://registry.npmjs.org/%40datadog%2Fbrowser-logs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40datadog%2Fbrowser-logs). npm time: major 1 last published 2020-12-14; major 4 first published 2022-01-05; zero publishes since || npm time: ma…'
    source_url: https://registry.npmjs.org/%40datadog%2Fbrowser-logs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@datadog/browser-logs"
  install_command: "npm install @datadog/browser-logs"
  module_formats: ["esm", "cjs"]
maintainer:
  name: datadog
  type: unknown
---

# Browser Logs

## Overview
Datadog Browser Logs SDK sending client logs.

## When to use
- You are working on a npm project and need: Datadog Browser Logs SDK sending client logs.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @datadog/browser-logs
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
| `ev-001` | npm registry lists @datadog/browser-logs version 7.21.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@datadog%2fbrowser-logs | 2026-12-12 |
| `ev-002` | Demand evidence: 5,218,854 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@datadog/browser-logs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
