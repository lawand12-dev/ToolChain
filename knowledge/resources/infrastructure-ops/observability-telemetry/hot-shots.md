---
schema_version: "2.0.0"
id: "tech:hot-shots"
record_revision: 2
kind: "library"
name: "hot-shots"
aliases: []
summary: "Node.js client for StatsD, DogStatsD, and Telegraf."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "hot-shots", github_repo: "bdeitte/hot-shots"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/bdeitte/hot-shots"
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
  note: "Listed on the npm registry at version 18.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.0.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-09-24"},{"major":"2","status":"eol","released_at":"2015-10-22","snapshot_path":"knowledge/versions/tech-hot-shots/2.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"3","status":"eol","released_at":"2016-04-27","snapshot_path":"knowledge/versions/tech-hot-shots/3.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"4","status":"eol","released_at":"2016-05-09","snapshot_path":"knowledge/versions/tech-hot-shots/4.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"5","status":"eol","released_at":"2017-11-09","snapshot_path":"knowledge/versions/tech-hot-shots/5.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"6","status":"eol","released_at":"2018-12-15","snapshot_path":"knowledge/versions/tech-hot-shots/6.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"7","status":"eol","released_at":"2020-02-19","snapshot_path":"knowledge/versions/tech-hot-shots/7.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"8","status":"eol","released_at":"2020-09-24","snapshot_path":"knowledge/versions/tech-hot-shots/8.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"9","status":"eol","released_at":"2021-10-31","snapshot_path":"knowledge/versions/tech-hot-shots/9.md","migration_url":"https://registry.npmjs.org/hot-shots"},{"major":"10","status":"unknown","released_at":"2023-02-03"},{"major":"11","status":"unknown","released_at":"2025-06-20"},{"major":"12","status":"unknown","released_at":"2025-12-20"},{"major":"13","status":"unknown","released_at":"2026-01-19"},{"major":"14","status":"unknown","released_at":"2026-02-15"},{"major":"15","status":"unknown","released_at":"2026-05-29"},{"major":"16","status":"unknown","released_at":"2026-06-09"},{"major":"17","status":"unknown","released_at":"2026-07-11"},{"major":"18","status":"current","released_at":"2026-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Node.js client for StatsD, DogStatsD, and Telegraf."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:opentelemetry
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:datadog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists hot-shots version 18.0.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/hot-shots", "source_tier": "tier2_registry_advisory", "version_scope": "18.0.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,869,026 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/hot-shots", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms hot-shots module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/hot-shots","source_tier":"tier2_registry_advisory","version_scope":"18.0.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:hot-shots: maintainer.name, maintainer.type (source: https://registry.npmjs.org/hot-shots).'
    source_url: https://registry.npmjs.org/hot-shots
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:opentelemetry for tech:hot-shots: README title: "A Node.js client for Datadog''s DogStatsD server, InfluxDB''s Telegraf StatsD server, the OpenTelemetry Collector StatsD receiver". (source:…'
    source_url: https://raw.githubusercontent.com/bdeitte/hot-shots/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:datadog for tech:hot-shots: README title: "A Node.js client for Datadog''s DogStatsD server, InfluxDB''s Telegraf StatsD server, the OpenTelemetry Collector StatsD receiver". (source:…'
    source_url: https://raw.githubusercontent.com/bdeitte/hot-shots/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/hot-shots). npm time: major 1 last published 2015-09-25; major 5 first published 2017-11-09; zero publishes since || npm time: major 2 last publi…'
    source_url: https://registry.npmjs.org/hot-shots
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "hot-shots"
  install_command: "npm install hot-shots"
  module_formats: ["esm", "cjs"]
maintainer:
  name: bdeitte
  type: unknown
---

# hot-shots

## Overview
Node.js client for StatsD, DogStatsD, and Telegraf.

## When to use
- You are working on a npm project and need: Node.js client for StatsD, DogStatsD, and Telegraf.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install hot-shots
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
- Latest stable recorded at creation: 18.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists hot-shots version 18.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/hot-shots | 2026-12-12 |
| `ev-002` | Demand evidence: 5,869,026 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/hot-shots | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
