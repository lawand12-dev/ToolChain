---
schema_version: "2.0.0"
id: "tech:supports-color"
record_revision: 3
kind: "library"
name: "supports-color"
aliases: []
summary: "Detect whether a terminal supports color."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "supports-color", github_repo: "chalk/supports-color"}
links:
  official_site: null
  documentation: "https://github.com/chalk/supports-color/blob/HEAD/readme.md"
  repository: "https://github.com/chalk/supports-color"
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
  note: "Listed on the npm registry at version 11.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-06-14"},{"major":"1","status":"eol","released_at":"2014-08-13","snapshot_path":"knowledge/versions/tech-supports-color/1.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"2","status":"eol","released_at":"2015-06-30","snapshot_path":"knowledge/versions/tech-supports-color/2.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"3","status":"eol","released_at":"2015-07-15","snapshot_path":"knowledge/versions/tech-supports-color/3.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"4","status":"eol","released_at":"2017-06-20","snapshot_path":"knowledge/versions/tech-supports-color/4.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"5","status":"eol","released_at":"2017-10-18","snapshot_path":"knowledge/versions/tech-supports-color/5.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"6","status":"eol","released_at":"2018-12-21","snapshot_path":"knowledge/versions/tech-supports-color/6.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"7","status":"eol","released_at":"2019-06-11","snapshot_path":"knowledge/versions/tech-supports-color/7.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"8","status":"eol","released_at":"2020-11-24","snapshot_path":"knowledge/versions/tech-supports-color/8.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"9","status":"eol","released_at":"2021-04-16","snapshot_path":"knowledge/versions/tech-supports-color/9.md","migration_url":"https://registry.npmjs.org/supports-color"},{"major":"10","status":"unknown","released_at":"2024-12-18"},{"major":"11","status":"current","released_at":"2026-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Detect whether a terminal supports color."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Supports-color detects whether a terminal supports color in a package whose repository requires Node.js 22.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:chalk", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "supports-color detects terminal color support so libraries such as Chalk can decide whether to emit ANSI colors.", "status": "verified", "evidence_ids": ["ev-007"]}
  - {"target_id": "tech:picocolors", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both relate to terminal color handling; supports-color only detects color support while picocolors formats output with ANSI colors.", "status": "conditional", "evidence_ids": ["ev-002", "ev-008"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official supports-color license file states MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/chalk/supports-color/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chalk/supports-color release v11.0.0 confirms supports-color version 11.0.0.", source_url: "https://github.com/chalk/supports-color/releases/tag/v11.0.0", source_tier: "tier1_official_primary", version_scope: "11.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Supports-color detects whether a terminal supports color in a package whose repository requires Node.js 22.", "source_url": "https://github.com/chalk/supports-color", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official supports-color package.json at HEAD declares the supports-color package.", source_url: "https://raw.githubusercontent.com/chalk/supports-color/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official chalk/supports-color repository publishes the supports-color source code."
    source_url: "https://github.com/chalk/supports-color"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official chalk/supports-color releases page publishes the 11.x release history used for tracked majors."
    source_url: "https://github.com/chalk/supports-color/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Chalk repository describes Chalk as a terminal string styling library for CLI output coloring."
    source_url: "https://github.com/chalk/chalk"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official picocolors repository describes picocolors as a library for terminal output formatting with ANSI colors."
    source_url: "https://github.com/alexeyraspopov/picocolors"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "supports-color"
  install_command: "npm install supports-color"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# supports-color

## Overview
Detect whether a terminal supports color.

## When to use
- You are working on a npm project and need: Detect whether a terminal supports color.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install supports-color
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
- Latest stable recorded at creation: 11.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists supports-color version 11.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/supports-color | 2026-12-12 |
| `ev-002` | Demand evidence: 708,185,717 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/supports-color | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
