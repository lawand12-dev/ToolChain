---
schema_version: "2.0.0"
id: "tech:eslint-config-prettier"
record_revision: 2
kind: "developer_tool"
name: "eslint-config-prettier"
aliases: []
summary: "Turns off all rules that are unnecessary or might conflict with Prettier."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-config-prettier"}
links:
  official_site: null
  documentation: "https://github.com/prettier/eslint-config-prettier/blob/main/README.md"
  repository: "https://github.com/prettier/eslint-config-prettier"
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
  note: "Listed on the npm registry at version 10.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.2.0", lts: null, tracked_majors: [{"major": "10", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Turns off all rules that are unnecessary or might conflict with Prettier."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eslint
    relation: requires
    status: verified
    evidence_ids: ["ev-003"]
  - target_id: "tech:prettier"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-config-prettier turns off ESLint rules that conflict with Prettier so both tools run together without fighting over formatting."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:biome"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both handle formatting alongside linting; eslint-config-prettier makes ESLint and Prettier coexist, while Biome combines linting and formatting in one binary."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official prettier/eslint-config-prettier LICENSE file at v10.2.0 states the MIT License terms for the package.", source_url: "https://raw.githubusercontent.com/prettier/eslint-config-prettier/v10.2.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "10.2.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official prettier/eslint-config-prettier release v10.2.0 confirms version 10.2.0 of the package.", source_url: "https://github.com/prettier/eslint-config-prettier/releases/tag/v10.2.0", source_tier: "tier1_official_primary", version_scope: "10.2.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official package.json at v10.2.0 declares a peer dependency on eslint >=7.0.0 for eslint-config-prettier."
    source_url: "https://raw.githubusercontent.com/prettier/eslint-config-prettier/v10.2.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "10.2.0"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/prettier/eslint-config-prettier). README for prettier/eslint-config-prettier describes “Turns off all rules that are unnecessary or might conflict with Prettier.”…'
    source_url: https://github.com/prettier/eslint-config-prettier
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
    - bun
  primary_workflows:
    - prettier_conflict_rule_disabling
    - eslint_prettier_coexistence
  config_files:
    - eslint.config.js
    - .eslintrc
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
maintainer:
  name: prettier
  type: community
  url: https://github.com/prettier
---

# eslint-config-prettier

## Overview
Turns off all rules that are unnecessary or might conflict with Prettier.

## When to use
- You are working on a npm project and need: Turns off all rules that are unnecessary or might conflict with Prettier.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-config-prettier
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
- Latest stable recorded at creation: 10.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-config-prettier version 10.2.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-config-prettier | 2026-12-12 |
| `ev-002` | Demand evidence: 73,647,993 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-config-prettier | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
