---
schema_version: "2.0.0"
id: "tech:string-width"
record_revision: 3
kind: "library"
name: "string-width"
aliases: []
summary: "Get the visual width of a string - the number of columns required to display it."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "string-width", github_repo: "sindresorhus/string-width"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/string-width/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/string-width"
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
  note: "Listed on the npm registry at version 9.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"9.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-07-16"},{"major":"2","status":"eol","released_at":"2016-09-22","snapshot_path":"knowledge/versions/tech-string-width/2.md","migration_url":"https://registry.npmjs.org/string-width"},{"major":"3","status":"eol","released_at":"2018-12-15","snapshot_path":"knowledge/versions/tech-string-width/3.md","migration_url":"https://registry.npmjs.org/string-width"},{"major":"4","status":"eol","released_at":"2019-03-18","snapshot_path":"knowledge/versions/tech-string-width/4.md","migration_url":"https://registry.npmjs.org/string-width"},{"major":"5","status":"eol","released_at":"2021-04-16","snapshot_path":"knowledge/versions/tech-string-width/5.md","migration_url":"https://registry.npmjs.org/string-width"},{"major":"6","status":"eol","released_at":"2023-05-06","snapshot_path":"knowledge/versions/tech-string-width/6.md","migration_url":"https://registry.npmjs.org/string-width"},{"major":"7","status":"unknown","released_at":"2023-10-28"},{"major":"8","status":"unknown","released_at":"2025-08-22"},{"major":"9","status":"current","released_at":"2026-11-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Get the visual width of a string - the number of columns required to display it."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "String-width gets the visual width of a string in a package whose repository requires Node.js 22.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:chalk", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "string-width measures the visual width of strings styled for terminal output such as chalk text.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - target_id: tech:strip-ansi
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/string-width package.json declares license MIT for string-width.", source_url: "https://raw.githubusercontent.com/sindresorhus/string-width/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/string-width release v9.0.0 confirms latest stable string-width version 9.0.0.", source_url: "https://github.com/sindresorhus/string-width/releases/tag/v9.0.0", source_tier: "tier1_official_primary", version_scope: "9.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: String-width gets the visual width of a string in a package whose repository requires Node.js 22.", "source_url": "https://github.com/sindresorhus/string-width", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official sindresorhus/string-width package.json declares the package name string-width.", source_url: "https://raw.githubusercontent.com/sindresorhus/string-width/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official sindresorhus/string-width repository hosts the string-width source code."
    source_url: "https://github.com/sindresorhus/string-width"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/string-width package.json declares a dependency on strip-ansi for string-width."
    source_url: "https://raw.githubusercontent.com/sindresorhus/string-width/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sindresorhus/string-width release v9.0.0 is a 9.x release of string-width."
    source_url: "https://github.com/sindresorhus/string-width/releases/tag/v9.0.0"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "string-width"
  install_command: "npm install string-width"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# string-width

## Overview
Get the visual width of a string - the number of columns required to display it.

## When to use
- You are working on a npm project and need: Get the visual width of a string - the number of columns required to display it.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install string-width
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
- Latest stable recorded at creation: 9.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists string-width version 9.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/string-width | 2026-12-12 |
| `ev-002` | Demand evidence: 773,750,020 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/string-width | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
