---
schema_version: "2.0.0"
id: "tech:colord"
record_revision: 4
kind: "library"
name: "Colord"
aliases: []
summary: "Colord tiny color library parsing and converting colors."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "colord", github_repo: "omgovich/colord"}
links:
  official_site: null
  documentation: "https://github.com/omgovich/colord/blob/HEAD/README.md"
  repository: "https://github.com/omgovich/colord"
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
  note: "Listed on the npm registry at version 2.14.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.14.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-11-27"}, {major: "1", status: "unknown", released_at: "2021-04-14"}, {major: "2", status: "current", released_at: "2021-05-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Colord tiny color library parsing and converting colors."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:culori", relation: "alternative_to", status: "conditional", conditions: "Colord is a tiny color library for parsing and converting colors, while Culori handles many color spaces in TypeScript.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:tinycolor2", relation: "alternative_to", status: "verified", conditions: "Colord is a tiny color library for parsing and converting colors, while TinyColor2 provides similar color manipulation utilities.", evidence_ids: ["ev-003"]}
  - {target_id: "tech:chroma-js", relation: "alternative_to", status: "verified", conditions: "Colord parses and converts colors in a tiny API, while chroma.js provides a broader color manipulation library for JavaScript.", evidence_ids: ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.md file in omgovich/colord at HEAD contains the MIT License terms for colord.", source_url: "https://github.com/omgovich/colord/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "2.14.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official omgovich/colord release v2.14.1 is published upstream for the colord package.", source_url: "https://github.com/omgovich/colord/releases/tag/v2.14.1", source_tier: "tier1_official_primary", version_scope: "2.14.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in omgovich/colord at HEAD declares main entry ./index.js and module entry ./index.mjs for colord.", source_url: "https://github.com/omgovich/colord/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.14.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official omgovich/colord releases page lists the upstream releases of the colord package."
    source_url: "https://github.com/omgovich/colord/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "colord"
  install_command: "npm install colord"
  module_formats: ["esm", "cjs"]
maintainer:
  name: omgovich
  type: unknown
---

# Colord

## Overview
Colord tiny color library parsing and converting colors.

## When to use
- You are working on a npm project and need: Colord tiny color library parsing and converting colors.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install colord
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
- Latest stable recorded at creation: 2.14.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists colord version 2.14.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/colord | 2026-12-12 |
| `ev-002` | Demand evidence: 27,926,372 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/colord | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
