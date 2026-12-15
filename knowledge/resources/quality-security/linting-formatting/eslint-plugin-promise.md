---
schema_version: "2.0.0"
id: "tech:eslint-plugin-promise"
record_revision: 2
kind: "developer_tool"
name: "eslint-plugin-promise"
aliases: []
summary: "Enforce best practices for JavaScript promises."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-promise", github_repo: "eslint-community/eslint-plugin-promise"}
links:
  official_site: null
  documentation: "https://github.com/eslint-community/eslint-plugin-promise/blob/HEAD/README.md"
  repository: "https://github.com/eslint-community/eslint-plugin-promise"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 7.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.3.0", lts: null, tracked_majors: [{major: "6", status: "unknown", released_at: "2022-10-13"}, {major: "7", status: "current", released_at: "2024-07-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Enforce best practices for JavaScript promises."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eslint
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:prettier"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-plugin-promise rules run alongside Prettier formatting in the same lint pipeline."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:typescript-eslint"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-plugin-promise enforces promise best practices while typescript-eslint adds TypeScript-aware lint rules."
    status: "conditional"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official eslint-community/eslint-plugin-promise LICENSE.md contains the license text for eslint-plugin-promise.", source_url: "https://raw.githubusercontent.com/eslint-community/eslint-plugin-promise/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official eslint-community/eslint-plugin-promise release v7.3.0 confirms latest stable eslint-plugin-promise version 7.3.0.", source_url: "https://github.com/eslint-community/eslint-plugin-promise/releases/tag/v7.3.0", source_tier: "tier1_official_primary", version_scope: "7.3.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official eslint-community/eslint-plugin-promise repository hosts the eslint-plugin-promise source code."
    source_url: "https://github.com/eslint-community/eslint-plugin-promise"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official eslint-community/eslint-plugin-promise releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/eslint-community/eslint-plugin-promise/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eslint-community/eslint-plugin-promise package.json declares a peer dependency on eslint for eslint-plugin-promise."
    source_url: "https://raw.githubusercontent.com/eslint-community/eslint-plugin-promise/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/eslint-community/eslint-plugin-promise). README for eslint-community/eslint-plugin-promise describes “Enforce best practices for JavaScript promises.” (heading: es…'
    source_url: https://github.com/eslint-community/eslint-plugin-promise
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: eslint-community
  type: company
  url: https://github.com/eslint-community
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - promise_best_practice_rules
  config_files:
    - eslint.config.js
    - .eslintrc
    - .eslintrc.js
    - .eslintrc.json
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-promise

## Overview
Enforce best practices for JavaScript promises.

## When to use
- You are working on a npm project and need: Enforce best practices for JavaScript promises.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-promise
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
- Latest stable recorded at creation: 7.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-promise version 7.3.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-promise | 2026-12-12 |
| `ev-002` | Demand evidence: 8,253,543 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-promise | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
