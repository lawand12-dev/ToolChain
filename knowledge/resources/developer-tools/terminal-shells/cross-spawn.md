---
schema_version: "2.0.0"
id: "tech:cross-spawn"
record_revision: 3
kind: "library"
name: "cross-spawn"
aliases: []
summary: "Cross platform child_process#spawn and child_process#spawnSync."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "cross-spawn", github_repo: "moxystudio/node-cross-spawn"}
links:
  official_site: null
  documentation: "https://github.com/moxystudio/node-cross-spawn/blob/HEAD/README.md"
  repository: "https://github.com/moxystudio/node-cross-spawn"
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
  note: "Listed on the npm registry at version 8.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-06-30"},{"major":"1","status":"eol","released_at":"2015-07-02","snapshot_path":"knowledge/versions/tech-cross-spawn/1.md","migration_url":"https://registry.npmjs.org/cross-spawn"},{"major":"2","status":"eol","released_at":"2015-07-21","snapshot_path":"knowledge/versions/tech-cross-spawn/2.md","migration_url":"https://registry.npmjs.org/cross-spawn"},{"major":"3","status":"eol","released_at":"2016-05-18","snapshot_path":"knowledge/versions/tech-cross-spawn/3.md","migration_url":"https://registry.npmjs.org/cross-spawn"},{"major":"4","status":"eol","released_at":"2016-05-26","snapshot_path":"knowledge/versions/tech-cross-spawn/4.md","migration_url":"https://registry.npmjs.org/cross-spawn"},{"major":"5","status":"eol","released_at":"2016-10-30","snapshot_path":"knowledge/versions/tech-cross-spawn/5.md","migration_url":"https://registry.npmjs.org/cross-spawn"},{"major":"6","status":"unknown","released_at":"2018-01-23"},{"major":"7","status":"unknown","released_at":"2019-09-03"},{"major":"8","status":"current","released_at":"2026-11-29"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cross platform child_process#spawn and child_process#spawnSync."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cross-spawn is a cross-platform solution to Node's spawn and spawnSync for running commands.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:execa", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "cross-spawn and execa are both cross-platform process spawning libraries for Node.js.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pnpm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "cross-spawn gives package managers and build tools consistent spawn behaviour across platforms.", "status": "conditional", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official moxystudio/node-cross-spawn LICENSE contains the license text for cross-spawn.", source_url: "https://raw.githubusercontent.com/moxystudio/node-cross-spawn/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official moxystudio/node-cross-spawn release v8.0.0 confirms latest stable cross-spawn version 8.0.0.", source_url: "https://github.com/moxystudio/node-cross-spawn/releases/tag/v8.0.0", source_tier: "tier1_official_primary", version_scope: "8.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Cross-spawn is a cross-platform solution to Node's spawn and spawnSync for running commands.", "source_url": "https://github.com/moxystudio/node-cross-spawn", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official moxystudio/node-cross-spawn package.json declares the cross-spawn package with type, main, and exports entry fields.", source_url: "https://raw.githubusercontent.com/moxystudio/node-cross-spawn/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official moxystudio/node-cross-spawn repository hosts the cross-spawn source code."
    source_url: "https://github.com/moxystudio/node-cross-spawn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official moxystudio/node-cross-spawn releases page publishes the 8.x release history used for tracked majors."
    source_url: "https://github.com/moxystudio/node-cross-spawn/releases"
    source_tier: "tier1_official_primary"
    version_scope: "8.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cross-spawn"
  install_command: "npm install cross-spawn"
  module_formats: ["esm"]
maintainer:
  name: satazor
  type: unknown
---

# cross-spawn

## Overview
Cross platform child_process#spawn and child_process#spawnSync.

## When to use
- You are working on a npm project and need: Cross platform child_process#spawn and child_process#spawnSync.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cross-spawn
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
- Latest stable recorded at creation: 8.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cross-spawn version 8.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cross-spawn | 2026-12-12 |
| `ev-002` | Demand evidence: 395,180,140 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cross-spawn | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
