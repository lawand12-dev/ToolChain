---
schema_version: "2.0.0"
id: "tech:debug"
record_revision: 3
kind: "library"
name: "debug"
aliases: []
summary: "Tiny debugging utility with namespace-based, selectively enabled log output."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: [open-source]
external_ids: {npm_package: "debug", github_repo: "debug-js/debug"}
links:
  official_site: null
  documentation: "https://github.com/debug-js/debug/blob/HEAD/README.md"
  repository: "https://github.com/debug-js/debug"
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
  note: "Listed on the npm registry at version 4.4.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.4.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-11-29"},{"major":"1","status":"eol","released_at":"2014-06-05","snapshot_path":"knowledge/versions/tech-debug/1.md","migration_url":"https://registry.npmjs.org/debug"},{"major":"2","status":"unknown","released_at":"2014-09-01"},{"major":"3","status":"unknown","released_at":"2017-08-08"},{"major":"4","status":"current","released_at":"2018-09-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tiny debugging utility with namespace-based, selectively enabled log output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The debug package is a JavaScript debugging utility modelled after Node.js core debugging that works in Node.js and web browsers.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "debug logs are commonly enabled in Express applications through the DEBUG environment variable.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:fastify", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "debug output can be enabled in Fastify applications through the DEBUG environment variable.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official debug-js/debug LICENSE contains the license text for debug.", source_url: "https://raw.githubusercontent.com/debug-js/debug/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official debug-js/debug release 4.4.3 confirms latest stable debug version 4.4.3.", source_url: "https://github.com/debug-js/debug/releases/tag/4.4.3", source_tier: "tier1_official_primary", version_scope: "4.4.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: The debug package is a JavaScript debugging utility modelled after Node.js core debugging that works in Node.js and web browsers.", "source_url": "https://github.com/debug-js/debug", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official debug-js/debug package.json declares the debug package with main entry fields.", source_url: "https://raw.githubusercontent.com/debug-js/debug/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official debug-js/debug repository hosts the debug source code."
    source_url: "https://github.com/debug-js/debug"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official debug-js/debug releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/debug-js/debug/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "debug"
  install_command: "npm install debug"
  module_formats: ["cjs"]
maintainer:
  name: qix
  type: unknown
---

# debug

## Overview
Tiny debugging utility with namespace-based, selectively enabled log output.

## When to use
- You are working on a npm project and need: Tiny debugging utility with namespace-based, selectively enabled log output.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install debug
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
- Latest stable recorded at creation: 4.4.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists debug version 4.4.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/debug | 2026-12-12 |
| `ev-002` | Demand evidence: 1,025,356,944 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/debug | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
