---
schema_version: "2.0.0"
id: "tech:rollup-plugin-commonjs"
record_revision: 2
kind: "library"
name: "@rollup/plugin-commonjs"
aliases: []
summary: "Convert CommonJS modules to ES2015."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@rollup/plugin-commonjs", github_repo: "rollup/plugins"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/rollup/plugins"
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
  note: "Listed on the npm registry at version 29.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "29.1.1", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Convert CommonJS modules to ES2015."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rollup", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "The Rollup Plugins repository lists the commonjs plugin as converting CommonJS modules to ES6 for Rollup bundles.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @rollup/plugin-commonjs version 29.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@rollup%2fplugin-commonjs", "source_tier": "tier2_registry_advisory", "version_scope": "29.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 34,396,176 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@rollup/plugin-commonjs", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "requires tie to tech:rollup documented: The Rollup Plugins repository lists the commonjs plugin as converting CommonJS modules to ES6 for Rollup bundles.", "source_url": "https://github.com/rollup/plugins", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @rollup/plugin-commonjs module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40rollup%2Fplugin-commonjs","source_tier":"tier2_registry_advisory","version_scope":"29.1.1","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@rollup/plugin-commonjs"
  install_command: "npm install @rollup/plugin-commonjs"
  module_formats: ["esm", "cjs"]
---

# @rollup/plugin-commonjs

## Overview
Convert CommonJS modules to ES2015.

## When to use
- You are working on a npm project and need: Convert CommonJS modules to ES2015.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @rollup/plugin-commonjs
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
- Latest stable recorded at creation: 29.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @rollup/plugin-commonjs version 29.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@rollup%2fplugin-commonjs | 2026-12-12 |
| `ev-002` | Demand evidence: 34,396,176 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@rollup/plugin-commonjs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
