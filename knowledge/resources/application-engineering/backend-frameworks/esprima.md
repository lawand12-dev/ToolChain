---
schema_version: "2.0.0"
id: "tech:esprima"
record_revision: 4
kind: "library"
name: "esprima"
aliases: []
summary: "ECMAScript parsing infrastructure for multipurpose analysis."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "esprima", github_repo: "jquery/esprima"}
links:
  official_site: null
  documentation: "https://esprima.org/"
  repository: "https://github.com/jquery/esprima"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.0.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-11-25"},{"major":"1","status":"eol","released_at":"2012-10-22","snapshot_path":"knowledge/versions/tech-esprima/1.md","migration_url":"https://registry.npmjs.org/esprima"},{"major":"2","status":"unknown","released_at":"2015-02-06"},{"major":"3","status":"unknown","released_at":"2016-09-03"},{"major":"4","status":"current","released_at":"2017-06-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: ECMAScript parsing infrastructure for multipurpose analysis."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:espree", relation: "alternative_to", status: "conditional", conditions: "Esprima is a multipurpose ECMAScript parsing infrastructure, while Espree is an Esprima-compatible JavaScript parser built on Acorn.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:nodejs", relation: "works_with", status: "conditional", conditions: "esprima parses ECMAScript in Node.js tooling that needs an abstract syntax tree.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:babel", relation: "alternative_to", status: "conditional", conditions: "esprima parses ECMAScript to an AST while Babel parses and transforms JavaScript with plugins.", evidence_ids: ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jquery/esprima package.json declares license BSD-2-Clause for esprima.", source_url: "https://raw.githubusercontent.com/jquery/esprima/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jquery/esprima release 4.0.1 confirms latest stable esprima version 4.0.1.", source_url: "https://github.com/jquery/esprima/releases/tag/4.0.1", source_tier: "tier1_official_primary", version_scope: "4.0.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jquery/esprima package.json declares the esprima package with main entry fields.", source_url: "https://raw.githubusercontent.com/jquery/esprima/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jquery/esprima repository hosts the esprima source code."
    source_url: "https://github.com/jquery/esprima"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jquery/esprima releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/jquery/esprima/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "esprima"
  install_command: "npm install esprima"
  module_formats: ["cjs"]
maintainer:
  name: ariya
  type: unknown
---

# esprima

## Overview
ECMAScript parsing infrastructure for multipurpose analysis.

## When to use
- You are working on a npm project and need: ECMAScript parsing infrastructure for multipurpose analysis.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install esprima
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
- Latest stable recorded at creation: 4.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists esprima version 4.0.1 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/esprima | 2026-12-12 |
| `ev-002` | Demand evidence: 164,520,807 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/esprima | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
