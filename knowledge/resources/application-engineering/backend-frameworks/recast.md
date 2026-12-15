---
schema_version: "2.0.0"
id: "tech:recast"
record_revision: 3
kind: "library"
name: "recast"
aliases: []
summary: "JavaScript syntax tree transformer, nondestructive pretty-printer, and automatic source map generator."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "recast", github_repo: "benjamn/recast"}
links:
  official_site: null
  documentation: "https://github.com/benjamn/recast/blob/HEAD/README.md"
  repository: "https://github.com/benjamn/recast"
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
  note: "Listed on the npm registry at version 0.24.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.24.4", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-09-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript syntax tree transformer, nondestructive pretty-printer, and automatic source map generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:esprima
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:acorn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "recast parses JavaScript while preserving source formatting and acorn provides a lightweight JavaScript parser."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:tslib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official benjamn/recast LICENSE contains the license text for recast.", source_url: "https://raw.githubusercontent.com/benjamn/recast/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official benjamn/recast release v0.24.4 confirms latest stable recast version 0.24.4.", source_url: "https://github.com/benjamn/recast/releases/tag/v0.24.4", source_tier: "tier1_official_primary", version_scope: "0.24.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official benjamn/recast package.json declares the package name recast.", source_url: "https://raw.githubusercontent.com/benjamn/recast/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official benjamn/recast repository hosts the recast source code."
    source_url: "https://github.com/benjamn/recast"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official benjamn/recast package.json declares a dependency on esprima for recast."
    source_url: "https://raw.githubusercontent.com/benjamn/recast/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official benjamn/recast package.json declares a dependency on tslib for recast."
    source_url: "https://raw.githubusercontent.com/benjamn/recast/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "recast"
  install_command: "npm install recast"
  module_formats: ["cjs"]
maintainer:
  name: eventualbuddha
  type: unknown
---

# recast

## Overview
JavaScript syntax tree transformer, nondestructive pretty-printer, and automatic source map generator.

## When to use
- You are working on a npm project and need: JavaScript syntax tree transformer, nondestructive pretty-printer, and automatic source map generator.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install recast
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
- Latest stable recorded at creation: 0.24.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists recast version 0.24.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/recast | 2026-12-12 |
| `ev-002` | Demand evidence: 65,339,276 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/recast | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
