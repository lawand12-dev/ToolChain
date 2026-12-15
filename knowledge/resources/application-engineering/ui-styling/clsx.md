---
schema_version: "2.0.0"
id: "tech:clsx"
record_revision: 3
kind: "library"
name: "clsx"
aliases: []
summary: "Tiny utility for constructing className strings conditionally."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "clsx", github_repo: "lukeed/clsx"}
links:
  official_site: null
  documentation: "https://github.com/lukeed/clsx/blob/HEAD/readme.md"
  repository: "https://github.com/lukeed/clsx"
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
  note: "Listed on the npm registry at version 2.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.1.1", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2023-07-15"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tiny utility for constructing className strings conditionally."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:classnames", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "The clsx README states clsx also serves as a faster and smaller drop-in replacement for the classnames module.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clsx conditionally builds className strings that are passed to React components.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:tailwindcss", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "clsx composes conditional Tailwind utility class strings alongside other class names.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lukeed/clsx package.json declares license MIT for clsx.", source_url: "https://raw.githubusercontent.com/lukeed/clsx/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lukeed/clsx release v2.1.1 confirms latest stable clsx version 2.1.1.", source_url: "https://github.com/lukeed/clsx/releases/tag/v2.1.1", source_tier: "tier1_official_primary", version_scope: "2.1.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:classnames documented: The clsx README states clsx also serves as a faster and smaller drop-in replacement for the classnames module.", "source_url": "https://github.com/lukeed/clsx", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official lukeed/clsx releases page publishes the 2.x release history used for tracked majors.", source_url: "https://github.com/lukeed/clsx/releases", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official lukeed/clsx package.json declares the clsx package with main, module, and exports entry fields.", source_url: "https://raw.githubusercontent.com/lukeed/clsx/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official lukeed/clsx repository hosts the clsx source code."
    source_url: "https://github.com/lukeed/clsx"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "clsx"
  install_command: "npm install clsx"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lukeed
  type: unknown
---

# clsx

## Overview
Tiny utility for constructing className strings conditionally.

## When to use
- You are working on a npm project and need: Tiny utility for constructing className strings conditionally.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install clsx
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
- Latest stable recorded at creation: 2.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists clsx version 2.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/clsx | 2026-12-12 |
| `ev-002` | Demand evidence: 186,139,197 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/clsx | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
