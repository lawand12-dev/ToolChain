---
schema_version: "2.0.0"
id: "tech:fs-extra"
record_revision: 3
kind: "library"
name: "fs-extra"
aliases: []
summary: "Extra Node fs methods such as recursive copy, move and emptyDir built on graceful-fs."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "fs-extra", github_repo: "jprichardson/node-fs-extra"}
links:
  official_site: null
  documentation: "https://github.com/jprichardson/node-fs-extra/blob/HEAD/README.md"
  repository: "https://github.com/jprichardson/node-fs-extra"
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
  note: "Listed on the npm registry at version 11.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.4.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-11-16"},{"major":"1","status":"eol","released_at":"2016-11-01","snapshot_path":"knowledge/versions/tech-fs-extra/1.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"2","status":"eol","released_at":"2017-01-16","snapshot_path":"knowledge/versions/tech-fs-extra/2.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"3","status":"eol","released_at":"2017-04-27","snapshot_path":"knowledge/versions/tech-fs-extra/3.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"4","status":"eol","released_at":"2017-07-14","snapshot_path":"knowledge/versions/tech-fs-extra/4.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"5","status":"eol","released_at":"2017-12-11","snapshot_path":"knowledge/versions/tech-fs-extra/5.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"6","status":"eol","released_at":"2018-05-01","snapshot_path":"knowledge/versions/tech-fs-extra/6.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"7","status":"eol","released_at":"2018-07-17","snapshot_path":"knowledge/versions/tech-fs-extra/7.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"8","status":"eol","released_at":"2019-05-11","snapshot_path":"knowledge/versions/tech-fs-extra/8.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"9","status":"eol","released_at":"2020-03-19","snapshot_path":"knowledge/versions/tech-fs-extra/9.md","migration_url":"https://registry.npmjs.org/fs-extra"},{"major":"10","status":"unknown","released_at":"2021-05-03"},{"major":"11","status":"current","released_at":"2022-11-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Extra Node fs methods such as recursive copy, move and emptyDir built on graceful-fs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:graceful-fs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "fs-extra builds on graceful-fs to add file-system methods missing from the native Node.js fs module."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:glob"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "fs-extra and glob are both used in Node.js build scripts for file-system operations."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "fs-extra adds file system methods missing from the native Node.js fs module, uses graceful-fs, and is a drop-in replacement for fs.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jprichardson/node-fs-extra LICENSE file states MIT License terms for fs-extra.", source_url: "https://raw.githubusercontent.com/jprichardson/node-fs-extra/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jprichardson/node-fs-extra release 11.4.1 publishes fs-extra version 11.4.1.", source_url: "https://github.com/jprichardson/node-fs-extra/releases/tag/11.4.1", source_tier: "tier1_official_primary", version_scope: "11.4.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: fs-extra adds file system methods missing from the native Node.js fs module, uses graceful-fs, and is a drop-in replacement for fs.", "source_url": "https://github.com/jprichardson/node-fs-extra", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official jprichardson/node-fs-extra package.json at HEAD defines the fs-extra package metadata.", source_url: "https://raw.githubusercontent.com/jprichardson/node-fs-extra/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official jprichardson/node-fs-extra repository hosts the fs-extra source code."
    source_url: "https://github.com/jprichardson/node-fs-extra"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jprichardson/node-fs-extra releases page publishes the fs-extra release history."
    source_url: "https://github.com/jprichardson/node-fs-extra/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fs-extra"
  install_command: "npm install fs-extra"
  module_formats: ["esm", "cjs"]
maintainer:
  name: jprichardson
  type: unknown
---

# fs-extra

## Overview
Extra Node fs methods such as recursive copy, move and emptyDir built on graceful-fs.

## When to use
- You are working on a npm project and need: Extra Node fs methods such as recursive copy, move and emptyDir built on graceful-fs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fs-extra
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
- Latest stable recorded at creation: 11.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fs-extra version 11.4.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fs-extra | 2026-12-12 |
| `ev-002` | Demand evidence: 334,695,109 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fs-extra | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
