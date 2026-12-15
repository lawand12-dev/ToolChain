---
schema_version: "2.0.0"
id: "tech:execa"
record_revision: 3
kind: "library"
name: "execa"
aliases: []
summary: "Execute shell and external commands from Node with promises, streams and cross-platform handling."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {npm_package: "execa", github_repo: "sindresorhus/execa"}
links:
  official_site: null
  documentation: "https://github.com/sindresorhus/execa/blob/HEAD/readme.md"
  repository: "https://github.com/sindresorhus/execa"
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
  note: "Listed on the npm registry at version 10.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.2.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-12-05"},{"major":"1","status":"eol","released_at":"2018-08-26","snapshot_path":"knowledge/versions/tech-execa/1.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"2","status":"eol","released_at":"2019-06-25","snapshot_path":"knowledge/versions/tech-execa/2.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"3","status":"eol","released_at":"2019-10-14","snapshot_path":"knowledge/versions/tech-execa/3.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"4","status":"eol","released_at":"2019-12-19","snapshot_path":"knowledge/versions/tech-execa/4.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"5","status":"eol","released_at":"2020-12-03","snapshot_path":"knowledge/versions/tech-execa/5.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"6","status":"eol","released_at":"2021-11-17","snapshot_path":"knowledge/versions/tech-execa/6.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"7","status":"eol","released_at":"2023-02-11","snapshot_path":"knowledge/versions/tech-execa/7.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"8","status":"eol","released_at":"2023-08-19","snapshot_path":"knowledge/versions/tech-execa/8.md","migration_url":"https://registry.npmjs.org/execa"},{"major":"9","status":"unknown","released_at":"2024-05-08"},{"major":"10","status":"current","released_at":"2026-07-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Execute shell and external commands from Node with promises, streams and cross-platform handling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Execa executes shell and external commands from Node, built on top of the child_process core module.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cross-spawn", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "execa and cross-spawn both spawn child processes, execa adds promise and stream handling while cross-spawn focuses on cross-platform command resolution.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:commander", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "execa executes shell and external commands for CLI tools built with commander.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sindresorhus/execa package.json declares license MIT for execa.", source_url: "https://raw.githubusercontent.com/sindresorhus/execa/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sindresorhus/execa release v10.2.1 confirms latest stable execa version 10.2.1.", source_url: "https://github.com/sindresorhus/execa/releases/tag/v10.2.1", source_tier: "tier1_official_primary", version_scope: "10.2.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Execa executes shell and external commands from Node, built on top of the child_process core module.", "source_url": "https://github.com/sindresorhus/execa", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official sindresorhus/execa package.json declares the execa package with type and exports entry fields.", source_url: "https://raw.githubusercontent.com/sindresorhus/execa/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official sindresorhus/execa repository hosts the execa source code."
    source_url: "https://github.com/sindresorhus/execa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sindresorhus/execa releases page publishes the 10.x release history used for tracked majors."
    source_url: "https://github.com/sindresorhus/execa/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "execa"
  install_command: "npm install execa"
  module_formats: ["esm"]
maintainer:
  name: sindresorhus
  type: unknown
---

# execa

## Overview
Execute shell and external commands from Node with promises, streams and cross-platform handling.

## When to use
- You are working on a npm project and need: Execute shell and external commands from Node with promises, streams and cross-platform handling.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install execa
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
- Latest stable recorded at creation: 10.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists execa version 10.2.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/execa | 2026-12-12 |
| `ev-002` | Demand evidence: 252,222,927 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/execa | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
