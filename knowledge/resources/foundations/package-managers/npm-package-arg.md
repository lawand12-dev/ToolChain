---
schema_version: "2.0.0"
id: "tech:npm-package-arg"
record_revision: 4
kind: "library"
name: "npm-package-arg"
aliases: []
summary: "Parse the things that can be arguments to npm install."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source"]
external_ids: {npm_package: "npm-package-arg", github_repo: "npm/npm-package-arg"}
links:
  official_site: null
  documentation: "https://github.com/npm/npm-package-arg/blob/HEAD/README.md"
  repository: "https://github.com/npm/npm-package-arg"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 14.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2014-06-09"},{"major":"2","status":"eol","released_at":"2014-06-26","snapshot_path":"knowledge/versions/tech-npm-package-arg/2.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"3","status":"eol","released_at":"2014-10-28","snapshot_path":"knowledge/versions/tech-npm-package-arg/3.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"4","status":"eol","released_at":"2015-04-07","snapshot_path":"knowledge/versions/tech-npm-package-arg/4.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"5","status":"eol","released_at":"2017-04-14","snapshot_path":"knowledge/versions/tech-npm-package-arg/5.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"6","status":"eol","released_at":"2017-10-18","snapshot_path":"knowledge/versions/tech-npm-package-arg/6.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"7","status":"eol","released_at":"2019-11-11","snapshot_path":"knowledge/versions/tech-npm-package-arg/7.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"8","status":"eol","released_at":"2019-12-15","snapshot_path":"knowledge/versions/tech-npm-package-arg/8.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"9","status":"eol","released_at":"2022-02-10","snapshot_path":"knowledge/versions/tech-npm-package-arg/9.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"10","status":"eol","released_at":"2022-10-18","snapshot_path":"knowledge/versions/tech-npm-package-arg/10.md","migration_url":"https://registry.npmjs.org/npm-package-arg"},{"major":"11","status":"unknown","released_at":"2023-08-15"},{"major":"12","status":"unknown","released_at":"2024-09-26"},{"major":"13","status":"unknown","released_at":"2025-07-24"},{"major":"14","status":"current","released_at":"2026-05-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Parse the things that can be arguments to npm install."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:hosted-git-info
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:validate-npm-package-name
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official npm/npm-package-arg LICENSE file states ISC license terms.", source_url: "https://raw.githubusercontent.com/npm/npm-package-arg/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "14.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official npm/npm-package-arg repository contains the npm-package-arg source code.", source_url: "https://github.com/npm/npm-package-arg", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official npm/npm-package-arg release v14.0.0 confirms version 14.0.0.", source_url: "https://github.com/npm/npm-package-arg/releases/tag/v14.0.0", source_tier: "tier1_official_primary", version_scope: "14.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official npm/npm-package-arg repository is the source repository for npm-package-arg."
    source_url: "https://github.com/npm/npm-package-arg"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official npm/npm-package-arg package.json at tag v14.0.0 lists hosted-git-info ^10.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/npm/npm-package-arg/v14.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "14.0.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official npm/npm-package-arg package.json at tag v14.0.0 lists semver ^7.3.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/npm/npm-package-arg/v14.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "14.0.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official npm/npm-package-arg package.json at tag v14.0.0 lists validate-npm-package-name ^8.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/npm/npm-package-arg/v14.0.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "14.0.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official npm/npm-package-arg releases page publishes the release history for tracked majors."
    source_url: "https://github.com/npm/npm-package-arg/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "npm-package-arg"
  install_command: "npm install npm-package-arg"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# npm-package-arg

## Overview
Parse the things that can be arguments to npm install.

## When to use
- You are working on a npm project and need: Parse the things that can be arguments to npm install.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install npm-package-arg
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
- Latest stable recorded at creation: 14.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists npm-package-arg version 14.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/npm-package-arg | 2026-12-12 |
| `ev-002` | Demand evidence: 51,748,068 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/npm-package-arg | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
