---
schema_version: "2.0.0"
id: "tech:eventemitter3"
record_revision: 3
kind: "library"
name: "eventemitter3"
aliases: []
summary: "EventEmitter3 focuses on performance while maintaining a Node.js AND browser compatible interface."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "eventemitter3", github_repo: "primus/eventemitter3"}
links:
  official_site: null
  documentation: "https://github.com/primus/eventemitter3/blob/HEAD/README.md"
  repository: "https://github.com/primus/eventemitter3"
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
  note: "Listed on the npm registry at version 5.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-09-25"},{"major":"1","status":"eol","released_at":"2015-04-22","snapshot_path":"knowledge/versions/tech-eventemitter3/1.md","migration_url":"https://registry.npmjs.org/eventemitter3"},{"major":"2","status":"eol","released_at":"2016-09-09","snapshot_path":"knowledge/versions/tech-eventemitter3/2.md","migration_url":"https://registry.npmjs.org/eventemitter3"},{"major":"3","status":"eol","released_at":"2017-11-29","snapshot_path":"knowledge/versions/tech-eventemitter3/3.md","migration_url":"https://registry.npmjs.org/eventemitter3"},{"major":"4","status":"eol","released_at":"2019-06-19","snapshot_path":"knowledge/versions/tech-eventemitter3/4.md","migration_url":"https://registry.npmjs.org/eventemitter3"},{"major":"5","status":"current","released_at":"2022-11-28"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: EventEmitter3 focuses on performance while maintaining a Node.js AND browser compatible interface."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "EventEmitter3 is a high-performance EventEmitter available for Node.js and browsers.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:mitt", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "EventEmitter3 provides a Node.js-style EventEmitter while mitt is a minimal typed event emitter.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:emittery", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "EventEmitter3 and emittery both implement event emitters, emittery is async-first while EventEmitter3 mirrors Node.js events.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official primus/eventemitter3 LICENSE contains the license text for eventemitter3.", source_url: "https://raw.githubusercontent.com/primus/eventemitter3/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official primus/eventemitter3 release 5.0.4 confirms latest stable eventemitter3 version 5.0.4.", source_url: "https://github.com/primus/eventemitter3/releases/tag/5.0.4", source_tier: "tier1_official_primary", version_scope: "5.0.4", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: EventEmitter3 is a high-performance EventEmitter available for Node.js and browsers.", "source_url": "https://github.com/primus/eventemitter3", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official primus/eventemitter3 package.json declares the eventemitter3 package with main and exports entry fields.", source_url: "https://raw.githubusercontent.com/primus/eventemitter3/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official primus/eventemitter3 repository hosts the eventemitter3 source code."
    source_url: "https://github.com/primus/eventemitter3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official primus/eventemitter3 releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/primus/eventemitter3/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "eventemitter3"
  install_command: "npm install eventemitter3"
  module_formats: ["esm", "cjs"]
maintainer:
  name: v1
  type: unknown
---

# eventemitter3

## Overview
EventEmitter3 focuses on performance while maintaining a Node.js AND browser compatible interface.

## When to use
- You are working on a npm project and need: EventEmitter3 focuses on performance while maintaining a Node.js AND browser compatible interface.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eventemitter3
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
- Latest stable recorded at creation: 5.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eventemitter3 version 5.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eventemitter3 | 2026-12-12 |
| `ev-002` | Demand evidence: 215,470,014 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eventemitter3 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
