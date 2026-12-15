---
schema_version: "2.0.0"
id: "tech:vitejs-plugin-vue"
record_revision: 2
kind: "runtime_toolchain"
name: "Vite Vue Plugin"
aliases: []
summary: "The official plugin for Vue SFC support in Vite."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "@vitejs/plugin-vue", github_repo: "vitejs/vite-plugin-vue"}
links:
  official_site: null
  documentation: "https://github.com/vitejs/vite-plugin-vue/blob/HEAD/README.md"
  repository: "https://github.com/vitejs/vite-plugin-vue"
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
  note: "Listed on the npm registry at version 6.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.1.1", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official plugin for Vue SFC support in Vite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:vite
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vue SFCs compiled for Vite commonly carry TypeScript types for component props and setup code."
    status: "conditional"
    evidence_ids: ["ev-006", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official vitejs/vite-plugin-vue packages/plugin-vue/package.json declares @vitejs/plugin-vue version 6.1.1 under the MIT License.", source_url: "https://github.com/vitejs/vite-plugin-vue/blob/main/packages/plugin-vue/package.json", source_tier: "tier1_official_primary", version_scope: "6.1.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official vitejs/vite-plugin-vue README describes the official plugin for Vue SFC support in Vite.", source_url: "https://github.com/vitejs/vite-plugin-vue/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official vitejs/vite-plugin-vue repository presents the Vue plugin for Vite."
    source_url: "https://github.com/vitejs/vite-plugin-vue"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official vitejs/vite-plugin-vue packages/plugin-vue/package.json at HEAD lists vue under peerDependencies."
    source_url: "https://github.com/vitejs/vite-plugin-vue/blob/main/packages/plugin-vue/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official vitejs/vite-plugin-vue packages/plugin-vue/package.json at HEAD lists vite under peerDependencies."
    source_url: "https://github.com/vitejs/vite-plugin-vue/blob/main/packages/plugin-vue/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "6.1.1"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/vitejs/vite-plugin-vue). README for vitejs/vite-plugin-vue describes “The official plugin for Vue SFC support in Vite.”; install tokens seen: npm.'
    source_url: https://github.com/vitejs/vite-plugin-vue
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official TypeScript site presents TypeScript, a typed superset of JavaScript that compiles to plain JavaScript."
    source_url: "https://www.typescriptlang.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: vitejs
  type: company
  url: https://github.com/vitejs
spec:
  role: bundler
  target_languages:
    - JavaScript
    - TypeScript
    - Vue SFC
  install_methods:
    - npm
  lockfile_formats: []
  supported_specs:
    - Vite plugin API
    - Vue single-file component compilation
  native_targets:
    - node
    - web
---

# Vite Vue Plugin

## Overview
The official plugin for Vue SFC support in Vite.

## When to use
- You are working on a npm project and need: The official plugin for Vue SFC support in Vite.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @vitejs/plugin-vue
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
- Latest stable recorded at creation: 6.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @vitejs/plugin-vue version 6.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@vitejs%2fplugin-vue | 2026-12-12 |
| `ev-002` | Demand evidence: 17,057,863 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@vitejs%2Fplugin-vue | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
