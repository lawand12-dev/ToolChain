---
schema_version: "2.0.0"
id: "tech:rollup-pluginutils"
record_revision: 3
kind: "library"
name: "@rollup/pluginutils"
aliases: []
summary: "A set of utility functions commonly used by Rollup plugins."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@rollup/pluginutils", github_repo: "rollup/plugins"}
links:
  official_site: null
  documentation: https://github.com/rollup/plugins/tree/master/packages/pluginutils#readme
  repository: https://github.com/rollup/plugins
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
  note: "Listed on the npm registry at version 5.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.6.1","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2019-11-25"},{"major":"4","status":"unknown","released_at":"2020-08-13"},{"major":"5","status":"current","released_at":"2022-10-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A set of utility functions commonly used by Rollup plugins."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:rollup", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@rollup/pluginutils provides utility functions commonly used by Rollup plugins, including createFilter for deciding which modules a Rollup plugin operates on.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vite builds on Rollup, whose plugins commonly use @rollup/pluginutils helpers such as createFilter."
    status: "conditional"
    evidence_ids: ["ev-009"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "@rollup/pluginutils ships TypeScript declarations for its plugin utility functions."
    status: "verified"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official rollup/plugins LICENSE file states the MIT license terms for @rollup/pluginutils.", source_url: "https://raw.githubusercontent.com/rollup/plugins/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official rollup/plugins README presents the @rollup/pluginutils project.", source_url: "https://raw.githubusercontent.com/rollup/plugins/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:rollup documented: @rollup/pluginutils provides utility functions commonly used by Rollup plugins, including createFilter for deciding which modules a Rollup plugin operates on.", "source_url": "https://www.npmjs.com/package/@rollup/pluginutils", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official rollup/plugins releases page publishes the versioned release history for @rollup/pluginutils.", source_url: "https://github.com/rollup/plugins/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official rollup/plugins repository presents the @rollup/pluginutils project and its source code."
    source_url: "https://github.com/rollup/plugins"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official rollup/plugins repository contains the @rollup/pluginutils source code and project files."
    source_url: "https://github.com/rollup/plugins"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official rollup/plugins package.json for @rollup/pluginutils lists picomatch among its dependencies."
    source_url: "https://raw.githubusercontent.com/rollup/plugins/HEAD/packages/pluginutils/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official rollup/plugins releases page lists versioned releases of @rollup/pluginutils."
    source_url: "https://github.com/rollup/plugins/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official vitejs/vite repository presents Vite."
    source_url: "https://github.com/vitejs/vite"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official microsoft/TypeScript repository presents TypeScript."
    source_url: "https://github.com/microsoft/TypeScript"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@rollup/pluginutils"
  install_command: "npm install @rollup/pluginutils"
  module_formats: ["esm", "cjs"]
maintainer:
  name: shellscape
  type: unknown
---

# @rollup/pluginutils

## Overview
A set of utility functions commonly used by Rollup plugins.

## When to use
- You are working on a npm project and need: A set of utility functions commonly used by Rollup plugins.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @rollup/pluginutils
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
- Latest stable recorded at creation: 5.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @rollup/pluginutils version 5.6.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@rollup%2fpluginutils | 2026-12-12 |
| `ev-002` | Demand evidence: 105,549,712 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@rollup/pluginutils | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
