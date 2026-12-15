---
schema_version: "2.0.0"
id: "tech:magic-string"
record_revision: 3
kind: "library"
name: "magic-string"
aliases: []
summary: magic-string is a small, fast utility for manipulating strings and generating sourcemaps, making light modifications to source code.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "magic-string", github_repo: "Rich-Harris/magic-string"}
links:
  official_site: null
  documentation: "https://github.com/Rich-Harris/magic-string/blob/HEAD/README.md"
  repository: "https://github.com/Rich-Harris/magic-string"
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
  note: "Listed on the npm registry at version 1.4.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.4.5", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-11-04"}, {major: "1", status: "current", released_at: "2026-07-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Modify strings, generate sourcemaps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Magic-string works in both node.js and browser environments, with Node installation via npm.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:rollup", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Magic-string is used by Rollup-ecosystem tooling to edit source code and generate sourcemaps.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:svelte", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Svelte compiler tooling uses magic-string for source edits that preserve sourcemaps.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in Rich-Harris/magic-string at HEAD contains MIT-style permission terms for magic-string.", source_url: "https://github.com/Rich-Harris/magic-string/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.4.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official magic-string README describes making light modifications to source code while generating a source map at the end.", source_url: "https://github.com/Rich-Harris/magic-string/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Magic-string works in both node.js and browser environments, with Node installation via npm.", "source_url": "https://github.com/Rich-Harris/magic-string", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in Rich-Harris/magic-string at HEAD declares type module for the magic-string package.", source_url: "https://github.com/Rich-Harris/magic-string/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official Rich-Harris/magic-string release v1.4.5 is published upstream for the magic-string package."
    source_url: "https://github.com/Rich-Harris/magic-string/releases/tag/v1.4.5"
    source_tier: "tier1_official_primary"
    version_scope: "1.4.5"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Rich-Harris/magic-string). README: ''Suppose you have some source code. You want to make some light modifications to it'' and ''It''s a small, fast utility for manipulating…'
    source_url: https://github.com/Rich-Harris/magic-string
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "magic-string"
  install_command: "npm install magic-string"
  module_formats: ["esm"]
maintainer:
  name: mourner
  type: unknown
---

# magic-string

## Overview
Modify strings, generate sourcemaps.

## When to use
- You are working on a npm project and need: Modify strings, generate sourcemaps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install magic-string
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
- Latest stable recorded at creation: 1.4.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists magic-string version 1.4.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/magic-string | 2026-12-12 |
| `ev-002` | Demand evidence: 427,005,634 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/magic-string | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
