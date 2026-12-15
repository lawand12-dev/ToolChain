---
schema_version: "2.0.0"
id: "tech:fast-deep-equal"
record_revision: 3
kind: "library"
name: "fast-deep-equal"
aliases: []
summary: "Fast deep equal (fast-deep-equal package)."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "fast-deep-equal", github_repo: "epoberezkin/fast-deep-equal"}
links:
  official_site: null
  documentation: "https://github.com/epoberezkin/fast-deep-equal/blob/HEAD/README.md"
  repository: "https://github.com/epoberezkin/fast-deep-equal"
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
  note: "Listed on the npm registry at version 3.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-06-15"},{"major":"1","status":"eol","released_at":"2017-06-17","snapshot_path":"knowledge/versions/tech-fast-deep-equal/1.md","migration_url":"https://registry.npmjs.org/fast-deep-equal"},{"major":"2","status":"eol","released_at":"2018-04-28","snapshot_path":"knowledge/versions/tech-fast-deep-equal/2.md","migration_url":"https://registry.npmjs.org/fast-deep-equal"},{"major":"3","status":"current","released_at":"2019-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast deep equal (fast-deep-equal package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Fast-deep-equal states it works in node.js (8+) and browsers for deep equality checks.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:lodash", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "fast-deep-equal checks deep equality of values while lodash.isEqual is part of the larger lodash utility library.", "status": "conditional", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:deep-equal", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "fast-deep-equal and deep-equal both compare values deeply, fast-deep-equal focuses on ES6 Map, Set and Typed arrays.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official epoberezkin/fast-deep-equal LICENSE contains the license text for fast-deep-equal.", source_url: "https://raw.githubusercontent.com/epoberezkin/fast-deep-equal/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official epoberezkin/fast-deep-equal release v3.1.3 confirms latest stable fast-deep-equal version 3.1.3.", source_url: "https://github.com/epoberezkin/fast-deep-equal/releases/tag/v3.1.3", source_tier: "tier1_official_primary", version_scope: "3.1.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Fast-deep-equal states it works in node.js (8+) and browsers for deep equality checks.", "source_url": "https://github.com/epoberezkin/fast-deep-equal", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official epoberezkin/fast-deep-equal package.json declares the fast-deep-equal package with main entry fields.", source_url: "https://raw.githubusercontent.com/epoberezkin/fast-deep-equal/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official epoberezkin/fast-deep-equal repository hosts the fast-deep-equal source code."
    source_url: "https://github.com/epoberezkin/fast-deep-equal"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official epoberezkin/fast-deep-equal releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/epoberezkin/fast-deep-equal/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fast-deep-equal"
  install_command: "npm install fast-deep-equal"
  module_formats: ["cjs"]
maintainer:
  name: esp
  type: unknown
---

# fast-deep-equal

## Overview
Fast deep equal (fast-deep-equal package).

## When to use
- You are working on a npm project and need: Fast deep equal (fast-deep-equal package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fast-deep-equal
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
- Latest stable recorded at creation: 3.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fast-deep-equal version 3.1.3 under license MIT (accessed 2026-12-12). | registry.npmjs.org/fast-deep-equal | 2026-12-12 |
| `ev-002` | Demand evidence: 334,263,056 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fast-deep-equal | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
