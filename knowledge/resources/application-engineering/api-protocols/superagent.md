---
schema_version: "2.0.0"
id: "tech:superagent"
record_revision: 3
kind: "library"
name: "superagent"
aliases: []
summary: "elegant & feature rich browser / node HTTP with a fluent API."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "superagent", github_repo: "ladjs/superagent"}
links:
  official_site: null
  documentation: "https://github.com/forwardemail/superagent/wiki"
  repository: "https://github.com/ladjs/superagent"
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
  note: "Listed on the npm registry at version 10.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-08-22"},{"major":"1","status":"eol","released_at":"2015-03-11","snapshot_path":"knowledge/versions/tech-superagent/1.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"2","status":"eol","released_at":"2016-05-29","snapshot_path":"knowledge/versions/tech-superagent/2.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"3","status":"eol","released_at":"2016-11-19","snapshot_path":"knowledge/versions/tech-superagent/3.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"4","status":"eol","released_at":"2018-11-17","snapshot_path":"knowledge/versions/tech-superagent/4.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"5","status":"eol","released_at":"2019-03-28","snapshot_path":"knowledge/versions/tech-superagent/5.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"6","status":"eol","released_at":"2020-08-08","snapshot_path":"knowledge/versions/tech-superagent/6.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"7","status":"eol","released_at":"2022-01-07","snapshot_path":"knowledge/versions/tech-superagent/7.md","migration_url":"https://registry.npmjs.org/superagent"},{"major":"8","status":"unknown","released_at":"2022-06-24"},{"major":"9","status":"unknown","released_at":"2024-04-23"},{"major":"10","status":"current","released_at":"2024-08-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: elegant & feature rich browser / node HTTP with a fluent API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:formidable
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official forwardemail/superagent LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/forwardemail/superagent/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "10.4.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official forwardemail/superagent repository contains the superagent source code.", source_url: "https://github.com/forwardemail/superagent", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official forwardemail/superagent release v10.4.2 confirms version 10.4.2.", source_url: "https://github.com/forwardemail/superagent/releases/tag/v10.4.2", source_tier: "tier1_official_primary", version_scope: "10.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official forwardemail/superagent repository is the source repository for superagent."
    source_url: "https://github.com/forwardemail/superagent"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official forwardemail/superagent package.json at tag v10.4.2 lists debug ^4.3.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/forwardemail/superagent/v10.4.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.4.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official forwardemail/superagent package.json at tag v10.4.2 lists formidable ^3.5.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/forwardemail/superagent/v10.4.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.4.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official forwardemail/superagent package.json at tag v10.4.2 lists qs ^6.17.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/forwardemail/superagent/v10.4.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.4.2"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official forwardemail/superagent releases page publishes the release history for tracked majors."
    source_url: "https://github.com/forwardemail/superagent/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "superagent"
  install_command: "npm install superagent"
  module_formats: ["cjs"]
maintainer:
  name: niftylettuce
  type: unknown
---

# superagent

## Overview
elegant & feature rich browser / node HTTP with a fluent API.

## When to use
- You are working on a npm project and need: elegant & feature rich browser / node HTTP with a fluent API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install superagent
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
- Latest stable recorded at creation: 10.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists superagent version 10.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/superagent | 2026-12-12 |
| `ev-002` | Demand evidence: 36,694,293 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/superagent | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
