---
schema_version: "2.0.0"
id: "tech:pino-pretty"
record_revision: 3
kind: "library"
name: "pino-pretty"
aliases: []
summary: pino-pretty is a basic prettifier for Pino log lines, an ndjson formatter for development that applies extra formatting considering log level and timestamp.
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source"]
external_ids: {npm_package: "pino-pretty", github_repo: "pinojs/pino-pretty"}
links:
  official_site: null
  documentation: "https://github.com/pinojs/pino-pretty/blob/HEAD/docs/help.md"
  repository: "https://github.com/pinojs/pino-pretty"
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
  note: "Listed on the npm registry at version 13.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"13.2.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2018-04-04"},{"major":"2","status":"eol","released_at":"2018-08-07","snapshot_path":"knowledge/versions/tech-pino-pretty/2.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"3","status":"eol","released_at":"2019-04-28","snapshot_path":"knowledge/versions/tech-pino-pretty/3.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"4","status":"eol","released_at":"2020-04-01","snapshot_path":"knowledge/versions/tech-pino-pretty/4.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"5","status":"eol","released_at":"2021-05-26","snapshot_path":"knowledge/versions/tech-pino-pretty/5.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"6","status":"eol","released_at":"2021-08-20","snapshot_path":"knowledge/versions/tech-pino-pretty/6.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"7","status":"eol","released_at":"2021-09-08","snapshot_path":"knowledge/versions/tech-pino-pretty/7.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"8","status":"eol","released_at":"2022-06-01","snapshot_path":"knowledge/versions/tech-pino-pretty/8.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"9","status":"eol","released_at":"2022-08-10","snapshot_path":"knowledge/versions/tech-pino-pretty/9.md","migration_url":"https://registry.npmjs.org/pino-pretty"},{"major":"10","status":"unknown","released_at":"2023-03-13"},{"major":"11","status":"unknown","released_at":"2024-03-20"},{"major":"12","status":"unknown","released_at":"2024-11-07"},{"major":"13","status":"current","released_at":"2024-11-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Prettifier for Pino log lines."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorette
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:pino"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pino-pretty pretty-prints log lines produced by the Pino logger."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pinojs/pino-pretty LICENSE at HEAD states MIT terms for pino-pretty.", source_url: "https://raw.githubusercontent.com/pinojs/pino-pretty/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pinojs/pino-pretty release v13.2.0 confirms pino-pretty version 13.2.0.", source_url: "https://github.com/pinojs/pino-pretty/releases/tag/v13.2.0", source_tier: "tier1_official_primary", version_scope: "13.2.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pinojs/pino-pretty package.json manifest at HEAD identifies the pino-pretty package.", source_url: "https://raw.githubusercontent.com/pinojs/pino-pretty/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pinojs/pino-pretty repository is published under the pinojs GitHub account and hosts the pino-pretty source."
    source_url: "https://github.com/pinojs/pino-pretty"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pinojs/pino-pretty package.json manifest at HEAD lists colorette for the pino-pretty package."
    source_url: "https://raw.githubusercontent.com/pinojs/pino-pretty/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pinojs/pino-pretty package.json manifest at HEAD lists minimist for the pino-pretty package."
    source_url: "https://raw.githubusercontent.com/pinojs/pino-pretty/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pinojs/pino-pretty releases page lists versioned pino-pretty releases with their publication history."
    source_url: "https://github.com/pinojs/pino-pretty/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pinojs/pino-pretty). README (repository page excerpt): ''Basic prettifier for Pino log lines.'' and ''This module provides a basic ndjson formatter to be used in developmen…'
    source_url: https://github.com/pinojs/pino-pretty
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-009"
    claim: "Official Pino site describes Pino as a very fast JSON logger for Node.js."
    source_url: "https://getpino.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "pino-pretty"
  install_command: "npm install pino-pretty"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# pino-pretty

## Overview
Prettifier for Pino log lines.

## When to use
- You are working on a npm project and need: Prettifier for Pino log lines.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install pino-pretty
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
- Latest stable recorded at creation: 13.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists pino-pretty version 13.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/pino-pretty | 2026-12-12 |
| `ev-002` | Demand evidence: 39,396,930 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/pino-pretty | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
