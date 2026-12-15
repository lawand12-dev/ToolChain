---
schema_version: "2.0.0"
id: "tech:dnd-kit-sortable"
record_revision: 3
kind: "library"
name: "Dnd Kit Sortable"
aliases: []
summary: "@dnd-kit sortable preset for drag-and-drop sorting lists."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@dnd-kit/sortable", github_repo: "clauderic/dnd-kit"}
links:
  official_site: null
  documentation: https://github.com/clauderic/dnd-kit/blob/HEAD/README.md
  repository: https://github.com/clauderic/dnd-kit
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
  note: "Listed on the npm registry at version 10.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-01-02"},{"major":"1","status":"eol","released_at":"2021-01-02","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/1.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"2","status":"eol","released_at":"2021-03-25","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/2.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"3","status":"eol","released_at":"2021-04-20","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/3.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"4","status":"eol","released_at":"2021-06-08","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/4.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"5","status":"eol","released_at":"2021-09-28","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/5.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"6","status":"eol","released_at":"2022-01-10","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/6.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"7","status":"eol","released_at":"2022-05-21","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/7.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"8","status":"eol","released_at":"2023-11-06","snapshot_path":"knowledge/versions/tech-dnd-kit-sortable/8.md","migration_url":"https://registry.npmjs.org/%40dnd-kit%2Fsortable"},{"major":"9","status":"unknown","released_at":"2024-11-23"},{"major":"10","status":"current","released_at":"2024-12-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: @dnd-kit sortable preset for drag-and-drop sorting lists."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:dnd-kit-core"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The sortable preset builds on @dnd-kit/core, which its manifest lists as a peer dependency."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The sortable package lists react as a peer dependency for React-based sortable lists."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official clauderic/dnd-kit release @dnd-kit/sortable@10.0.0 confirms @dnd-kit/sortable version 10.0.0.", source_url: "https://github.com/clauderic/dnd-kit/releases/tag/@dnd-kit/sortable@10.0.0", source_tier: "tier1_official_primary", version_scope: "10.0.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official clauderic/dnd-kit LICENSE file states the MIT license terms for the repository.", source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @dnd-kit/sortable package.json at the 10.0.0 tag lists version 10.0.0 under MIT, with @dnd-kit/core and react as peer dependencies.", source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/@dnd-kit/sortable@10.0.0/packages/sortable/package.json", source_tier: "tier1_official_primary", version_scope: "10.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official clauderic/dnd-kit repository is the canonical source repository for @dnd-kit/sortable."
    source_url: "https://github.com/clauderic/dnd-kit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @dnd-kit/sortable package.json at the 10.0.0 tag lists tslib among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/clauderic/dnd-kit/@dnd-kit/sortable@10.0.0/packages/sortable/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official clauderic/dnd-kit releases page publishes the @dnd-kit/sortable release history used for tracked majors."
    source_url: "https://github.com/clauderic/dnd-kit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@dnd-kit/sortable"
  install_command: "npm install @dnd-kit/sortable"
  module_formats: ["esm", "cjs"]
maintainer:
  name: clauderic
  type: unknown
---

# Dnd Kit Sortable

## Overview
@dnd-kit sortable preset for drag-and-drop sorting lists.

## When to use
- You are working on a npm project and need: @dnd-kit sortable preset for drag-and-drop sorting lists.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @dnd-kit/sortable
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
- Latest stable recorded at creation: 10.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @dnd-kit/sortable version 10.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@dnd-kit%2fsortable | 2026-12-12 |
| `ev-002` | Demand evidence: 45,204,784 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@dnd-kit/sortable | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
