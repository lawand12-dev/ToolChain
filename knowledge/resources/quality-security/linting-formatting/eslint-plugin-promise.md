---
schema_version: "2.0.0"
id: "tech:eslint-plugin-promise"
record_revision: 1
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists eslint-plugin-promise version 7.3.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/eslint-plugin-promise", "source_tier": "tier2_registry_advisory", "version_scope": "7.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 8,253,543 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eslint-plugin-promise", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-promise: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/eslint-community/eslint-plugin-promise).'
    source_url: https://github.com/eslint-community/eslint-plugin-promise
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:eslint-plugin-promise: versions.tracked_majors (source: https://github.com/eslint-community/eslint-plugin-promise/releases).'
    source_url: https://github.com/eslint-community/eslint-plugin-promise/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:eslint for tech:eslint-plugin-promise: npm registry peerDependencies of eslint-plugin-promise@7.3.0: eslint@^7.0.0 || ^8.0.0 || ^9.0.0 || ^10.0.0 (source: https://registry.npmjs.org/eslint-plugin-promise).'
    source_url: https://registry.npmjs.org/eslint-plugin-promise
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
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
