---
schema_version: "2.0.0"
id: "tech:graceful-fs"
record_revision: 3
kind: "library"
name: "graceful-fs"
aliases: []
summary: "A drop-in replacement for fs, making various improvements."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "graceful-fs", github_repo: "isaacs/node-graceful-fs"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/node-graceful-fs/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/node-graceful-fs"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BlueOak-1.0.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BlueOak-1.0.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.2.12 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.12","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-07-20"},{"major":"2","status":"eol","released_at":"2013-07-11","snapshot_path":"knowledge/versions/tech-graceful-fs/2.md","migration_url":"https://registry.npmjs.org/graceful-fs"},{"major":"3","status":"unknown","released_at":"2014-06-02"},{"major":"4","status":"current","released_at":"2015-06-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A drop-in replacement for fs, making various improvements."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:fs-extra"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "fs-extra builds on graceful-fs for its extended file-system methods."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:glob"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "graceful-fs patches Node.js file-system calls used by build tools that also traverse files with glob patterns."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Graceful-fs functions as a drop-in replacement for Node's fs module with incremental backoff on EMFILE errors.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/node-graceful-fs LICENSE.md file states Blue Oak Model License 1.0.0 terms for graceful-fs.", source_url: "https://raw.githubusercontent.com/isaacs/node-graceful-fs/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isaacs/node-graceful-fs release v4.2.12 publishes graceful-fs version 4.2.12.", source_url: "https://github.com/isaacs/node-graceful-fs/releases/tag/v4.2.12", source_tier: "tier1_official_primary", version_scope: "4.2.12", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Graceful-fs functions as a drop-in replacement for Node's fs module with incremental backoff on EMFILE errors.", "source_url": "https://github.com/isaacs/node-graceful-fs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official isaacs/node-graceful-fs package.json at HEAD defines the graceful-fs package metadata.", source_url: "https://raw.githubusercontent.com/isaacs/node-graceful-fs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official isaacs/node-graceful-fs repository hosts the graceful-fs source code."
    source_url: "https://github.com/isaacs/node-graceful-fs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official isaacs/node-graceful-fs releases page publishes the graceful-fs release history."
    source_url: "https://github.com/isaacs/node-graceful-fs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "graceful-fs"
  install_command: "npm install graceful-fs"
  module_formats: ["cjs"]
maintainer:
  name: isaacs
  type: unknown
---

# graceful-fs

## Overview
A drop-in replacement for fs, making various improvements.

## When to use
- You are working on a npm project and need: A drop-in replacement for fs, making various improvements.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install graceful-fs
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
- Latest stable recorded at creation: 4.2.12 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists graceful-fs version 4.2.12 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/graceful-fs | 2026-12-12 |
| `ev-002` | Demand evidence: 333,674,411 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/graceful-fs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
