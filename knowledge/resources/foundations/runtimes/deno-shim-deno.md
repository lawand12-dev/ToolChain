---
schema_version: "2.0.0"
id: "tech:deno-shim-deno"
record_revision: 4
kind: "library"
name: "@deno/shim-deno"
aliases: []
summary: '@deno/shim-deno is a Deno namespace shim for Node.js, part of the node_deno_shims packages.'
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source"]
external_ids: {npm_package: "@deno/shim-deno", github_repo: "denoland/node_deno_shims"}
links:
  official_site: null
  documentation: "https://github.com/denoland/node_shims#readme"
  repository: "https://github.com/denoland/node_deno_shims"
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
  note: "Listed on the npm registry at version 0.19.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.19.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2021-12-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Deno namespace shim for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository provides shims for the Deno namespace that are useful for running Deno-first programs on Node.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:deno", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The @deno/shim-deno package provides the Deno namespace shim for Deno-first programs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:which
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official denoland/node_shims packages/shim-deno/package.json lists @deno/shim-deno version 0.19.2 under the MIT license.", source_url: "https://github.com/denoland/node_shims/blob/HEAD/packages/shim-deno/package.json", source_tier: "tier1_official_primary", version_scope: "0.19.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official denoland/node_shims packages/shim-deno/package.json lists which ^4.0.0 as a dependency of @deno/shim-deno.", source_url: "https://github.com/denoland/node_shims/blob/HEAD/packages/shim-deno/package.json", source_tier: "tier1_official_primary", version_scope: "0.19.2", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: The repository provides shims for the Deno namespace that are useful for running Deno-first programs on Node.", "source_url": "https://github.com/denoland/node_deno_shims", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official denoland/node_shims packages/shim-deno/package.json defines the CJS entry point for @deno/shim-deno through its main ./dist/index.cjs field.", source_url: "https://github.com/denoland/node_shims/blob/HEAD/packages/shim-deno/package.json", source_tier: "tier1_official_primary", version_scope: "0.19.2", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official denoland/node_shims repository contains the @deno/shim-deno source and documentation."
    source_url: "https://github.com/denoland/node_shims"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official denoland/node_shims packages/shim-deno/package.json lists which ^4.0.0 as a dependency of @deno/shim-deno."
    source_url: "https://github.com/denoland/node_shims/blob/HEAD/packages/shim-deno/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/denoland/node_deno_shims). README: ''Deno shims for Node.js'' and Packages list ''- [@deno/shim-deno](packages/shim-deno) - Deno namespace shim.'''
    source_url: https://github.com/denoland/node_deno_shims
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@deno/shim-deno"
  install_command: "npm install @deno/shim-deno"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ry
  type: unknown
---

# @deno/shim-deno

## Overview
Deno namespace shim for Node.js.

## When to use
- You are working on a npm project and need: Deno namespace shim for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @deno/shim-deno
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
- Latest stable recorded at creation: 0.19.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @deno/shim-deno version 0.19.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@deno%2fshim-deno | 2026-12-12 |
| `ev-002` | Demand evidence: 706,497 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@deno%2Fshim-deno | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
