---
schema_version: "2.0.0"
id: "tech:picomatch"
record_revision: 3
kind: "library"
name: "picomatch"
aliases: []
summary: "Fast glob matching library for checking paths and strings against glob patterns."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "picomatch", github_repo: "micromatch/picomatch"}
links:
  official_site: null
  documentation: "https://github.com/micromatch/picomatch/blob/HEAD/README.md"
  repository: "https://github.com/micromatch/picomatch"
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
  note: "Listed on the npm registry at version 4.0.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.0.7", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2024-02-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast glob matching library for checking paths and strings against glob patterns."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:micromatch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Picomatch is a blazing-fast glob matcher for patterns and strings, while micromatch is a glob-matching library for JavaScript and Node.js.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:fast-glob", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Picomatch's repository lists fast-glob among projects using it, and fast-glob returns matched file paths as promises or streams.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:minimatch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "picomatch is a lightweight glob matcher for patterns and strings, while minimatch provides glob matching for Node.js.", "status": "verified", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official micromatch/picomatch LICENSE file is the MIT license text for picomatch.", source_url: "https://github.com/micromatch/picomatch/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official micromatch/picomatch release tag 4.0.7 confirms version 4.0.7 of picomatch.", source_url: "https://github.com/micromatch/picomatch/releases/tag/4.0.7", source_tier: "tier1_official_primary", version_scope: "4.0.7", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package manifest at tag 4.0.7 declares picomatch version 4.0.7 under the MIT license.", source_url: "https://github.com/micromatch/picomatch/blob/4.0.7/package.json", source_tier: "tier1_official_primary", version_scope: "4.0.7", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:micromatch documented: Picomatch is a blazing-fast glob matcher for patterns and strings, while micromatch is a glob-matching library for JavaScript and Node.js.", "source_url": "https://github.com/micromatch/picomatch", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official package manifest at tag 4.0.7 declares a main entry of index.js for picomatch.", source_url: "https://github.com/micromatch/picomatch/blob/4.0.7/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official repository README describes picomatch as a lightweight glob matcher with no dependencies."
    source_url: "https://github.com/micromatch/picomatch/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "picomatch"
  install_command: "npm install picomatch"
  module_formats: ["cjs"]
maintainer:
  name: mrmlnc
  type: unknown
---

# picomatch

## Overview
Fast glob matching library for checking paths and strings against glob patterns.

## When to use
- You are working on a npm project and need: Fast glob matching library for checking paths and strings against glob patterns.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install picomatch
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
- Latest stable recorded at creation: 4.0.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists picomatch version 4.0.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/picomatch | 2026-12-12 |
| `ev-002` | Demand evidence: 775,994,735 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/picomatch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
