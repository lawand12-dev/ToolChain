---
schema_version: "2.0.0"
id: "tech:yoctocolors"
record_revision: 3
kind: "library"
name: "yoctocolors"
aliases: []
summary: "The smallest and fastest command-line coloring package on the internet."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "yoctocolors", github_repo: "sindresorhus/yoctocolors"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/yoctocolors/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/yoctocolors"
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
  note: "Listed on the npm registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.2.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2021-10-01"},{"major":"1","status":"eol","released_at":"2022-06-30","snapshot_path":"knowledge/versions/tech-yoctocolors/1.md","migration_url":"https://registry.npmjs.org/yoctocolors"},{"major":"2","status":"current","released_at":"2024-03-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The smallest and fastest command-line coloring package on the internet."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chalk
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:picocolors"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Yoctocolors and picocolors are both tiny terminal-color libraries; yoctocolors positions itself as the smallest and fastest command-line coloring package."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Yoctocolors declares a Node.js >=18 engine in its package manifest for terminal output coloring."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official yoctocolors package.json manifest at HEAD lists license MIT.", source_url: "https://raw.githubusercontent.com/sindresorhus/yoctocolors/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/yoctocolors release v2.2.0 confirms version 2.2.0.", source_url: "https://github.com/sindresorhus/yoctocolors/releases/tag/v2.2.0", source_tier: "tier1_official_primary", version_scope: "2.2.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official yoctocolors package.json manifest at HEAD lists the package name yoctocolors and a Node.js >=18 engine.", source_url: "https://raw.githubusercontent.com/sindresorhus/yoctocolors/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sindresorhus/yoctocolors repository hosts the source code for yoctocolors."
    source_url: "https://github.com/sindresorhus/yoctocolors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sindresorhus/yoctocolors releases page publishes the 2.x release history."
    source_url: "https://github.com/sindresorhus/yoctocolors/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official yoctocolors readme describes the smallest and fastest command-line coloring package and points readers to Chalk for a more mature option."
    source_url: "https://raw.githubusercontent.com/sindresorhus/yoctocolors/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yoctocolors"
  install_command: "npm install yoctocolors"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# yoctocolors

## Overview
The smallest and fastest command-line coloring package on the internet.

## When to use
- You are working on a npm project and need: The smallest and fastest command-line coloring package on the internet.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yoctocolors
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yoctocolors version 2.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/yoctocolors | 2026-12-12 |
| `ev-002` | Demand evidence: 81,567,606 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yoctocolors | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
