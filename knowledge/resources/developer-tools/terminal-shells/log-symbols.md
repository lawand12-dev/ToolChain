---
schema_version: "2.0.0"
id: "tech:log-symbols"
record_revision: 3
kind: "library"
name: "log-symbols"
aliases: []
summary: log-symbols provides colored symbols for various log levels.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "log-symbols", github_repo: "sindresorhus/log-symbols"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/log-symbols/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/log-symbols"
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
  note: "Listed on the npm registry at version 7.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-07-10"},{"major":"2","status":"eol","released_at":"2017-07-19","snapshot_path":"knowledge/versions/tech-log-symbols/2.md","migration_url":"https://registry.npmjs.org/log-symbols"},{"major":"3","status":"eol","released_at":"2019-04-17","snapshot_path":"knowledge/versions/tech-log-symbols/3.md","migration_url":"https://registry.npmjs.org/log-symbols"},{"major":"4","status":"eol","released_at":"2020-04-26","snapshot_path":"knowledge/versions/tech-log-symbols/4.md","migration_url":"https://registry.npmjs.org/log-symbols"},{"major":"5","status":"eol","released_at":"2021-04-18","snapshot_path":"knowledge/versions/tech-log-symbols/5.md","migration_url":"https://registry.npmjs.org/log-symbols"},{"major":"6","status":"unknown","released_at":"2023-10-22"},{"major":"7","status":"current","released_at":"2024-08-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Colored symbols for various log levels."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:yoctocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:chalk"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "log-symbols pairs with chalk-style colored terminal output in command-line logging."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:ora"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "log-symbols symbols can accompany spinner and status output in terminal interfaces such as ora."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official log-symbols license file states MIT License terms for log-symbols.", source_url: "https://raw.githubusercontent.com/sindresorhus/log-symbols/HEAD/license", source_tier: "tier1_official_primary", version_scope: "7.0.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official log-symbols README describes colored symbols for various log levels.", source_url: "https://github.com/sindresorhus/log-symbols/blob/HEAD/readme.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official log-symbols package.json defines log-symbols version 7.0.1.", source_url: "https://raw.githubusercontent.com/sindresorhus/log-symbols/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "7.0.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/log-symbols releases page publishes the project versioned release history."
    source_url: "https://github.com/sindresorhus/log-symbols/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official log-symbols package.json lists yoctocolors ^2.1.1 under dependencies."
    source_url: "https://raw.githubusercontent.com/sindresorhus/log-symbols/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/log-symbols releases page lists published releases used to track the current release line."
    source_url: "https://github.com/sindresorhus/log-symbols/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/sindresorhus/log-symbols). GitHub repository page (README heading): ''Colored symbols for various log levels.'''
    source_url: https://github.com/sindresorhus/log-symbols
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official chalk/chalk repository publishes the Chalk terminal styling library source code."
    source_url: "https://github.com/chalk/chalk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official sindresorhus/ora repository publishes the ora terminal spinner source code."
    source_url: "https://github.com/sindresorhus/ora"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "log-symbols"
  install_command: "npm install log-symbols"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# log-symbols

## Overview
Colored symbols for various log levels.

## When to use
- You are working on a npm project and need: Colored symbols for various log levels.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install log-symbols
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
- Latest stable recorded at creation: 7.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists log-symbols version 7.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/log-symbols | 2026-12-12 |
| `ev-002` | Demand evidence: 165,761,823 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/log-symbols | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
