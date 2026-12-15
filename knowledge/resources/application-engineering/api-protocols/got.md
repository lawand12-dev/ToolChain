---
schema_version: "2.0.0"
id: "tech:got"
record_revision: 4
kind: "library"
name: "got"
aliases: []
summary: "Human-friendly and powerful HTTP request library for Node.js."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "got", github_repo: "sindresorhus/got"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/got/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/got"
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
  note: "Listed on the npm registry at version 16.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.3.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-03-27"},{"major":"1","status":"eol","released_at":"2014-08-05","snapshot_path":"knowledge/versions/tech-got/1.md","migration_url":"https://registry.npmjs.org/got"},{"major":"2","status":"eol","released_at":"2014-11-23","snapshot_path":"knowledge/versions/tech-got/2.md","migration_url":"https://registry.npmjs.org/got"},{"major":"3","status":"eol","released_at":"2015-05-06","snapshot_path":"knowledge/versions/tech-got/3.md","migration_url":"https://registry.npmjs.org/got"},{"major":"4","status":"eol","released_at":"2015-07-25","snapshot_path":"knowledge/versions/tech-got/4.md","migration_url":"https://registry.npmjs.org/got"},{"major":"5","status":"eol","released_at":"2015-10-18","snapshot_path":"knowledge/versions/tech-got/5.md","migration_url":"https://registry.npmjs.org/got"},{"major":"6","status":"eol","released_at":"2016-01-07","snapshot_path":"knowledge/versions/tech-got/6.md","migration_url":"https://registry.npmjs.org/got"},{"major":"7","status":"eol","released_at":"2017-05-29","snapshot_path":"knowledge/versions/tech-got/7.md","migration_url":"https://registry.npmjs.org/got"},{"major":"8","status":"eol","released_at":"2017-11-16","snapshot_path":"knowledge/versions/tech-got/8.md","migration_url":"https://registry.npmjs.org/got"},{"major":"9","status":"eol","released_at":"2018-08-04","snapshot_path":"knowledge/versions/tech-got/9.md","migration_url":"https://registry.npmjs.org/got"},{"major":"10","status":"eol","released_at":"2019-12-01","snapshot_path":"knowledge/versions/tech-got/10.md","migration_url":"https://registry.npmjs.org/got"},{"major":"11","status":"eol","released_at":"2020-04-20","snapshot_path":"knowledge/versions/tech-got/11.md","migration_url":"https://registry.npmjs.org/got"},{"major":"12","status":"eol","released_at":"2021-12-10","snapshot_path":"knowledge/versions/tech-got/12.md","migration_url":"https://registry.npmjs.org/got"},{"major":"13","status":"eol","released_at":"2023-05-27","snapshot_path":"knowledge/versions/tech-got/13.md","migration_url":"https://registry.npmjs.org/got"},{"major":"14","status":"unknown","released_at":"2023-11-29"},{"major":"15","status":"unknown","released_at":"2026-04-01"},{"major":"16","status":"current","released_at":"2026-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Human-friendly and powerful HTTP request library for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Got is an HTTP request library for Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - target_id: "tech:axios"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Got and Axios are both HTTP clients for Node.js; Got emphasises streams and retries while Axios suits browser and Node use."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
  - {target_id: "tech:ky", relation: "alternative_to", status: "conditional", conditions: "Got is a human-friendly HTTP request library for Node.js, while Ky is a tiny Fetch API wrapper for browsers and Node.js providing defaults, retries, timeouts and hooks.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/got license file states MIT License terms for got.", source_url: "https://raw.githubusercontent.com/sindresorhus/got/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/got release v16.3.1 publishes got version 16.3.1.", source_url: "https://github.com/sindresorhus/got/releases/tag/v16.3.1", source_tier: "tier1_official_primary", version_scope: "16.3.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sindresorhus/got package.json at HEAD defines the got package metadata.", source_url: "https://raw.githubusercontent.com/sindresorhus/got/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/got repository hosts the got source code."
    source_url: "https://github.com/sindresorhus/got"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/got releases page publishes the got release history."
    source_url: "https://github.com/sindresorhus/got/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "got"
  install_command: "npm install got"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# got

## Overview
Human-friendly and powerful HTTP request library for Node.js.

## When to use
- You are working on a npm project and need: Human-friendly and powerful HTTP request library for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install got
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
- Latest stable recorded at creation: 16.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists got version 16.3.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/got | 2026-12-12 |
| `ev-002` | Demand evidence: 55,695,014 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/got | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
