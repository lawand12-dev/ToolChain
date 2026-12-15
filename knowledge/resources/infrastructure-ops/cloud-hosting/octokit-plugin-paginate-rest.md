---
schema_version: "2.0.0"
id: "tech:octokit-plugin-paginate-rest"
record_revision: 3
kind: "library"
name: "@octokit/plugin-paginate-rest"
aliases: []
summary: "Octokit plugin to paginate REST API endpoint responses."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@octokit/plugin-paginate-rest", github_repo: "octokit/plugin-paginate-rest"}
links:
  official_site: null
  documentation: https://github.com/octokit/plugin-paginate-rest.js#readme
  repository: "https://github.com/octokit/plugin-paginate-rest"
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
  note: "Listed on the npm registry at version 16.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"16.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-11-03"},{"major":"2","status":"eol","released_at":"2020-02-01","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/2.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"3","status":"eol","released_at":"2022-07-08","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/3.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"4","status":"eol","released_at":"2022-08-15","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/4.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"5","status":"eol","released_at":"2022-10-13","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/5.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"6","status":"eol","released_at":"2023-01-20","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/6.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"7","status":"eol","released_at":"2023-06-03","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/7.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"8","status":"eol","released_at":"2023-07-10","snapshot_path":"knowledge/versions/tech-octokit-plugin-paginate-rest/8.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fplugin-paginate-rest"},{"major":"9","status":"unknown","released_at":"2023-09-23"},{"major":"10","status":"unknown","released_at":"2024-03-04"},{"major":"11","status":"unknown","released_at":"2024-04-06"},{"major":"12","status":"unknown","released_at":"2025-04-10"},{"major":"13","status":"unknown","released_at":"2025-05-20"},{"major":"14","status":"unknown","released_at":"2025-10-31"},{"major":"15","status":"unknown","released_at":"2026-08-01"},{"major":"16","status":"current","released_at":"2026-09-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Octokit plugin to paginate REST API endpoint responses."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:octokit-core", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The paginate plugin adds an octokit.paginate() method accepting the same parameters as octokit.request on an Octokit client.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:octokit-rest", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The paginate plugin adds pagination methods to Octokit REST clients such as @octokit/rest.", status: "verified", evidence_ids: ["ev-003", "ev-007"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The paginate plugin is a JavaScript Octokit plugin used in Node.js applications.", status: "verified", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official octokit/plugin-paginate-rest.js LICENSE file contains MIT License text for the paginate plugin.", source_url: "https://github.com/octokit/plugin-paginate-rest.js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official plugin-paginate-rest.js repository presents an Octokit plugin to paginate REST API endpoint responses.", source_url: "https://github.com/octokit/plugin-paginate-rest.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:octokit-core documented: The paginate plugin adds an octokit.paginate() method accepting the same parameters as octokit.request on an Octokit client.", "source_url": "https://github.com/octokit/plugin-paginate-rest.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official octokit/plugin-paginate-rest.js release v16.0.0 confirms the paginate plugin version 16.0.0.", source_url: "https://github.com/octokit/plugin-paginate-rest.js/releases/tag/v16.0.0", source_tier: "tier1_official_primary", version_scope: "16.0.0", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official octokit/plugin-paginate-rest.js repository contains the paginate plugin source code."
    source_url: "https://github.com/octokit/plugin-paginate-rest.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official octokit/plugin-paginate-rest.js releases page publishes the paginate plugin release history."
    source_url: "https://github.com/octokit/plugin-paginate-rest.js/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official octokit/rest.js repository presents the Octokit REST client for the GitHub API in JavaScript."
    source_url: "https://github.com/octokit/rest.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@octokit/plugin-paginate-rest"
  install_command: "npm install @octokit/plugin-paginate-rest"
  module_formats: ["esm"]
maintainer:
  name: octokitbot
  type: unknown
---

# @octokit/plugin-paginate-rest

## Overview
Octokit plugin to paginate REST API endpoint responses.

## When to use
- You are working on a npm project and need: Octokit plugin to paginate REST API endpoint responses.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @octokit/plugin-paginate-rest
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
- Latest stable recorded at creation: 16.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @octokit/plugin-paginate-rest version 16.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@octokit%2fplugin-paginate-rest | 2026-12-12 |
| `ev-002` | Demand evidence: 54,402,080 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@octokit/plugin-paginate-rest | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
