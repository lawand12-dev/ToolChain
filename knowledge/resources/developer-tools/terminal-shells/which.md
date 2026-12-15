---
schema_version: "2.0.0"
id: "tech:which"
record_revision: 3
kind: "library"
name: "which"
aliases: []
summary: 'which is like the unix which utility: it finds the first instance of a specified executable in the PATH environment variable, without caching results when PATH changes.'
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "which", github_repo: "npm/node-which"}
links:
  official_site: null
  documentation: "https://github.com/npm/node-which/blob/HEAD/README.md"
  repository: "https://github.com/npm/node-which"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2011-08-07"},{"major":"2","status":"eol","released_at":"2019-10-03","snapshot_path":"knowledge/versions/tech-which/2.md","migration_url":"https://registry.npmjs.org/which"},{"major":"3","status":"eol","released_at":"2022-11-01","snapshot_path":"knowledge/versions/tech-which/3.md","migration_url":"https://registry.npmjs.org/which"},{"major":"4","status":"eol","released_at":"2023-08-29","snapshot_path":"knowledge/versions/tech-which/4.md","migration_url":"https://registry.npmjs.org/which"},{"major":"5","status":"unknown","released_at":"2024-10-01"},{"major":"6","status":"unknown","released_at":"2025-11-10"},{"major":"7","status":"current","released_at":"2026-05-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Like which(1) unix command."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Node-which finds the first instance of a specified executable in PATH, with examples resolving 'node' itself.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:cross-spawn", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both help cross-platform command execution in Node.js; which locates executables in PATH while cross-spawn spawns them cross-platform.", "status": "conditional", "evidence_ids": ["ev-002", "ev-008"]}
  - {"target_id": "tech:execa", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "which resolves executables in PATH for Node.js process tooling such as Execa-based command runners.", "status": "conditional", "evidence_ids": ["ev-009"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official node-which LICENSE file states ISC License terms for the package.", source_url: "https://raw.githubusercontent.com/npm/node-which/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official npm/node-which release v7.0.0 confirms which version 7.0.0.", source_url: "https://github.com/npm/node-which/releases/tag/v7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Node-which finds the first instance of a specified executable in PATH, with examples resolving 'node' itself.", "source_url": "https://github.com/npm/node-which", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official which package.json at HEAD declares the which package.", source_url: "https://raw.githubusercontent.com/npm/node-which/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official npm/node-which repository publishes the which source code."
    source_url: "https://github.com/npm/node-which"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official npm/node-which releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/npm/node-which/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/npm/node-which). README: ''Like the unix `which` utility.''; ''Finds the first instance of a specified executable in the PATH environment variable. Does not cache the resul…'
    source_url: https://github.com/npm/node-which
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official cross-spawn repository describes cross-spawn as a cross-platform child_process spawn utility for Node.js."
    source_url: "https://github.com/moxystudio/node-cross-spawn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official execa repository describes execa as a tool to execute shell and external commands from Node.js."
    source_url: "https://github.com/sindresorhus/execa"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "which"
  install_command: "npm install which"
  module_formats: ["cjs"]
maintainer:
  name: saquibkhan
  type: unknown
---

# which

## Overview
Like which(1) unix command.

## When to use
- You are working on a npm project and need: Like which(1) unix command.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install which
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists which version 7.0.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/which | 2026-12-12 |
| `ev-002` | Demand evidence: 519,549,112 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/which | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
