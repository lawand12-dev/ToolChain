---
schema_version: "2.0.0"
id: "tech:minimatch"
record_revision: 3
kind: "library"
name: "minimatch"
aliases: []
summary: "Glob-style pattern matching for strings against minimatch expressions."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "minimatch", github_repo: "isaacs/minimatch"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/minimatch/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/minimatch"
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
  note: "Listed on the npm registry at version 11.0.12 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.12","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-07-16"},{"major":"1","status":"eol","released_at":"2014-07-28","snapshot_path":"knowledge/versions/tech-minimatch/1.md","migration_url":"https://registry.npmjs.org/minimatch"},{"major":"2","status":"eol","released_at":"2014-12-01","snapshot_path":"knowledge/versions/tech-minimatch/2.md","migration_url":"https://registry.npmjs.org/minimatch"},{"major":"3","status":"unknown","released_at":"2015-09-27"},{"major":"4","status":"unknown","released_at":"2022-02-13"},{"major":"5","status":"unknown","released_at":"2022-02-15"},{"major":"6","status":"unknown","released_at":"2023-01-14"},{"major":"7","status":"unknown","released_at":"2023-02-20"},{"major":"8","status":"unknown","released_at":"2023-04-02"},{"major":"9","status":"unknown","released_at":"2023-04-09"},{"major":"10","status":"unknown","released_at":"2024-07-08"},{"major":"11","status":"current","released_at":"2026-10-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Glob-style pattern matching for strings against minimatch expressions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "minimatch provides glob-style pattern matching for Node.js tooling without file-system traversal."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:globby"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "minimatch matches strings against glob patterns while globby matches files on disk using glob patterns."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - {"target_id": "tech:glob", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "minimatch is a JavaScript glob-pattern matcher for brace expansion and globstar matching without file-system traversal, unlike the glob library which matches files.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/minimatch LICENSE.md file states Blue Oak Model License 1.0.0 terms for minimatch.", source_url: "https://raw.githubusercontent.com/isaacs/minimatch/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isaacs/minimatch release v11.0.12 publishes minimatch version 11.0.12.", source_url: "https://github.com/isaacs/minimatch/releases/tag/v11.0.12", source_tier: "tier1_official_primary", version_scope: "11.0.12", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:glob documented: minimatch is a JavaScript glob-pattern matcher for brace expansion and globstar matching without file-system traversal, unlike the glob library which matches files.", "source_url": "https://github.com/isaacs/minimatch", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official isaacs/minimatch package.json at HEAD defines the minimatch package metadata.", source_url: "https://raw.githubusercontent.com/isaacs/minimatch/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official isaacs/minimatch repository hosts the minimatch source code."
    source_url: "https://github.com/isaacs/minimatch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official isaacs/minimatch releases page publishes the minimatch release history."
    source_url: "https://github.com/isaacs/minimatch/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "minimatch"
  install_command: "npm install minimatch"
  module_formats: ["esm"]
maintainer:
  name: isaacs
  type: unknown
---

# minimatch

## Overview
Glob-style pattern matching for strings against minimatch expressions.

## When to use
- You are working on a npm project and need: Glob-style pattern matching for strings against minimatch expressions.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install minimatch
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
- Latest stable recorded at creation: 11.0.12 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists minimatch version 11.0.12 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/minimatch | 2026-12-12 |
| `ev-002` | Demand evidence: 1,068,904,537 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/minimatch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
