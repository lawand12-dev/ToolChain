---
schema_version: "2.0.0"
id: "tech:eslint-config-prettier"
record_revision: 1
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
  documentation: null
  repository: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "10.2.0", lts: null, tracked_majors: []}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-config-prettier version 10.2.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-config-prettier", "source_tier": "tier2_registry_advisory", "version_scope": "10.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 73,647,993 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-config-prettier", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:eslint for tech:eslint-config-prettier: npm registry peerDependencies of eslint-config-prettier@10.2.0: eslint@>=7.0.0 (source: https://registry.npmjs.org/eslint-config-prettier).'
    source_url: https://registry.npmjs.org/eslint-config-prettier
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
