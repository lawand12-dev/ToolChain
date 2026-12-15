---
schema_version: "2.0.0"
id: "tech:chalk"
record_revision: 4
kind: "library"
name: "Chalk"
aliases: []
summary: "Terminal string styling library, widely used for CLI output coloring."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "chalk", github_repo: "chalk/chalk"}
links:
  official_site: null
  documentation: "https://github.com/chalk/chalk/blob/HEAD/readme.md"
  repository: "https://github.com/chalk/chalk"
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
  note: "Listed on the npm registry at version 6.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-08-03"},{"major":"1","status":"eol","released_at":"2015-02-23","snapshot_path":"knowledge/versions/tech-chalk/1.md","migration_url":"https://registry.npmjs.org/chalk"},{"major":"2","status":"eol","released_at":"2017-06-29","snapshot_path":"knowledge/versions/tech-chalk/2.md","migration_url":"https://registry.npmjs.org/chalk"},{"major":"3","status":"eol","released_at":"2019-11-09","snapshot_path":"knowledge/versions/tech-chalk/3.md","migration_url":"https://registry.npmjs.org/chalk"},{"major":"4","status":"eol","released_at":"2020-04-02","snapshot_path":"knowledge/versions/tech-chalk/4.md","migration_url":"https://registry.npmjs.org/chalk"},{"major":"5","status":"unknown","released_at":"2021-11-26"},{"major":"6","status":"current","released_at":"2026-07-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Terminal string styling library, widely used for CLI output coloring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:picocolors", relation: "alternative_to", status: "conditional", conditions: "Chalk styles terminal strings for CLI output coloring, while Picocolors is a tiny library for formatting terminal text with ANSI colors.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:commander", relation: "works_with", status: "verified", conditions: "Chalk styles terminal strings for CLI output coloring in command-line tools such as those built with Commander.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:ansi-styles", relation: "alternative_to", status: "verified", conditions: "Chalk styles terminal strings with ANSI colors, while ansi-styles provides ANSI escape codes for styling strings in the terminal.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official chalk/chalk license file is the MIT license text for chalk.", source_url: "https://github.com/chalk/chalk/blob/HEAD/license", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official chalk/chalk release tag v6.0.1 confirms version 6.0.1 of chalk.", source_url: "https://github.com/chalk/chalk/releases/tag/v6.0.1", source_tier: "tier1_official_primary", version_scope: "6.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag v6.0.1 declares type module and an exports map for chalk.", source_url: "https://github.com/chalk/chalk/blob/v6.0.1/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official repository readme describes chalk as terminal string styling done right."
    source_url: "https://github.com/chalk/chalk/blob/HEAD/readme.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package manifest at tag v6.0.1 declares chalk version 6.0.1 under the MIT license."
    source_url: "https://github.com/chalk/chalk/blob/v6.0.1/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.0.1"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "chalk"
  install_command: "npm install chalk"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# Chalk

## Overview
Terminal string styling library, widely used for CLI output coloring.

## When to use
- You are working on a npm project and need: Terminal string styling library, widely used for CLI output coloring.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install chalk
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
- Latest stable recorded at creation: 6.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists chalk version 6.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/chalk | 2026-12-12 |
| `ev-002` | Demand evidence: 696,282,040 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/chalk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
