---
schema_version: "2.0.0"
id: "tech:octokit-core"
record_revision: 3
kind: "library"
name: "@octokit/core"
aliases: []
summary: "Extendable client for GitHub's REST & GraphQL APIs."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source"]
external_ids: {npm_package: "@octokit/core", github_repo: "octokit/core"}
links:
  official_site: null
  documentation: https://github.com/octokit/core.js#readme
  repository: "https://github.com/octokit/core"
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
  note: "Listed on the npm registry at version 7.0.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.8","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-09-03"},{"major":"2","status":"eol","released_at":"2019-11-03","snapshot_path":"knowledge/versions/tech-octokit-core/2.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fcore"},{"major":"3","status":"eol","released_at":"2020-06-11","snapshot_path":"knowledge/versions/tech-octokit-core/3.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fcore"},{"major":"4","status":"eol","released_at":"2022-07-07","snapshot_path":"knowledge/versions/tech-octokit-core/4.md","migration_url":"https://registry.npmjs.org/%40octokit%2Fcore"},{"major":"5","status":"unknown","released_at":"2023-07-10"},{"major":"6","status":"unknown","released_at":"2024-02-25"},{"major":"7","status":"current","released_at":"2025-05-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Extendable client for GitHub's REST & GraphQL APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:octokit-plugin-paginate-rest", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@octokit/core is the extendable client whose Plugin API lets plugins add new methods to an Octokit instance, which is how the paginate plugin adds octokit.paginate().", "status": "verified", "evidence_ids": ["ev-003"]}
  - {target_id: "tech:octokit-rest", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The @octokit/rest client is built on the extensible @octokit/core client.", status: "verified", evidence_ids: ["ev-003", "ev-007"]}
  - {target_id: "tech:nodejs", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "@octokit/core is a JavaScript client library used in Node.js applications.", status: "verified", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official octokit/core.js LICENSE file contains The MIT License text for @octokit/core.", source_url: "https://github.com/octokit/core.js/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official octokit/core.js repository presents @octokit/core as an extendable client for the GitHub REST and GraphQL APIs.", source_url: "https://github.com/octokit/core.js", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:octokit-plugin-paginate-rest documented: @octokit/core is the extendable client whose Plugin API lets plugins add new methods to an Octokit instance, which is how the paginate plugin adds octokit.paginate().", "source_url": "https://github.com/octokit/core.js", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official octokit/core.js release v7.0.8 confirms @octokit/core version 7.0.8.", source_url: "https://github.com/octokit/core.js/releases/tag/v7.0.8", source_tier: "tier1_official_primary", version_scope: "7.0.8", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official octokit/core.js repository contains the @octokit/core client source code."
    source_url: "https://github.com/octokit/core.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official octokit/core.js releases page publishes the @octokit/core release history."
    source_url: "https://github.com/octokit/core.js/releases"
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
  package_name: "@octokit/core"
  install_command: "npm install @octokit/core"
  module_formats: ["esm"]
maintainer:
  name: octokitbot
  type: unknown
---

# @octokit/core

## Overview
Extendable client for GitHub's REST & GraphQL APIs.

## When to use
- You are working on a npm project and need: Extendable client for GitHub's REST & GraphQL APIs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @octokit/core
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
- Latest stable recorded at creation: 7.0.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @octokit/core version 7.0.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@octokit%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 54,385,348 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@octokit/core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
