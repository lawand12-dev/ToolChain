---
schema_version: "2.0.0"
id: "tech:glob"
record_revision: 3
kind: "library"
name: "glob"
aliases: []
summary: "File-system globbing matching files against pattern sets, with caching and absolute-path options."
primary_category: "foundations"
subcategory: "build-systems"
tags: [open-source]
external_ids: {npm_package: "glob", github_repo: "isaacs/node-glob"}
links:
  official_site: null
  documentation: "https://github.com/isaacs/node-glob/blob/HEAD/README.md"
  repository: "https://github.com/isaacs/node-glob"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BlueOak-1.0.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BlueOak-1.0.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 15.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "15.0.3", lts: null, tracked_majors: [{"major": "15", "status": "current", "released_at": "2026-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: File-system globbing matching files against pattern sets, with caching and absolute-path options."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:fast-glob", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "fast-glob documents compatibility with node-glob option-by-option, positioning it as an alternative file-system globbing library for Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:minimatch", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "glob expands filesystem patterns while minimatch matches strings against glob patterns.", "status": "conditional", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The node-glob repository describes glob as glob functionality for node.js.", "status": "verified", "evidence_ids": ["ev-004"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official isaacs/node-glob LICENSE.md contains the license text for glob.", source_url: "https://raw.githubusercontent.com/isaacs/node-glob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official isaacs/node-glob release v15.0.3 confirms latest stable glob version 15.0.3.", source_url: "https://github.com/isaacs/node-glob/releases/tag/v15.0.3", source_tier: "tier1_official_primary", version_scope: "15.0.3", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:fast-glob documented: fast-glob documents compatibility with node-glob option-by-option, positioning it as an alternative file-system globbing library for Node.js.", "source_url": "https://github.com/mrmlnc/fast-glob", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "works_with tie to tech:nodejs documented: The node-glob repository describes glob as glob functionality for node.js.", "source_url": "https://github.com/isaacs/node-glob", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official isaacs/node-glob release v15.0.3 is a 15.x release of glob used for tracked majors.", source_url: "https://github.com/isaacs/node-glob/releases/tag/v15.0.3", source_tier: "tier1_official_primary", version_scope: "15.x", observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official isaacs/node-glob release v15.0.3 confirms the 15.x major line for glob.", source_url: "https://github.com/isaacs/node-glob/releases/tag/v15.0.3", source_tier: "tier1_official_primary", version_scope: "15.x", observed_at: "2026-12-15"}
  - {id: "ev-007", claim: "Official isaacs/node-glob package.json declares the package name glob.", source_url: "https://raw.githubusercontent.com/isaacs/node-glob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-008"
    claim: "Official isaacs/node-glob repository hosts the glob source code."
    source_url: "https://github.com/isaacs/node-glob"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "glob"
  install_command: "npm install glob"
  module_formats: ["esm"]
maintainer:
  name: isaacs
  type: unknown
---

# glob

## Overview
File-system globbing matching files against pattern sets, with caching and absolute-path options.

## When to use
- You are working on a npm project and need: File-system globbing matching files against pattern sets, with caching and absolute-path options.

## When to avoid
- Your license policy cannot accept BlueOak-1.0.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install glob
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
- Latest stable recorded at creation: 15.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists glob version 15.0.3 under license BlueOak-1.0.0 (accessed 2026-12-12). | registry.npmjs.org/glob | 2026-12-12 |
| `ev-002` | Demand evidence: 580,095,450 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/glob | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
