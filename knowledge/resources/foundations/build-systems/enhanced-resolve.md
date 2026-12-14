---
schema_version: "2.0.0"
id: "tech:enhanced-resolve"
record_revision: 1
kind: "developer_tool"
name: "enhanced-resolve"
aliases: []
summary: "Offers a async require.resolve function."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "enhanced-resolve", github_repo: "webpack/enhanced-resolve"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/enhanced-resolve"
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
  note: "Listed on the npm registry at version 5.27.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.27.2","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2017-07-01"},{"major":"4","status":"unknown","released_at":"2018-06-28"},{"major":"5","status":"current","released_at":"2020-09-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Offers a async require.resolve function."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:tapable
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists enhanced-resolve version 5.27.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/enhanced-resolve", "source_tier": "tier2_registry_advisory", "version_scope": "5.27.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 216,627,717 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/enhanced-resolve", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:enhanced-resolve: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/enhanced-resolve).'
    source_url: https://github.com/webpack/enhanced-resolve
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:graceful-fs for tech:enhanced-resolve: npm registry dependencies of enhanced-resolve@5.27.2: graceful-fs ^4.2.4 (source: https://registry.npmjs.org/enhanced-resolve).'
    source_url: https://registry.npmjs.org/enhanced-resolve
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:tapable for tech:enhanced-resolve: npm registry dependencies of enhanced-resolve@5.27.2: tapable ^2.3.3 (source: https://registry.npmjs.org/enhanced-resolve).'
    source_url: https://registry.npmjs.org/enhanced-resolve
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:enhanced-resolve: versions.tracked_majors (source: https://github.com/webpack/enhanced-resolve/releases).'
    source_url: https://github.com/webpack/enhanced-resolve/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/enhanced-resolve). README for webpack/enhanced-resolve describes “Offers a async require.resolve function.” (heading: enhanced-resolve); install tokens see…'
    source_url: https://github.com/webpack/enhanced-resolve
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/enhanced-resolve). npm time: major 3 last published 2017-07-24; major 5 first published 2019-07-04; zero publishes since'
    source_url: https://registry.npmjs.org/enhanced-resolve
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: webpack
  type: company
  url: https://github.com/webpack
spec:
  interface: cli
  install_methods:
    - npm
    - yarn
    - pnpm
  primary_workflows:
    - webpack_module_resolution
    - async_require_resolve
  config_files:
    - tsconfig.json
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# enhanced-resolve

## Overview
Offers a async require.resolve function.

## When to use
- You are working on a npm project and need: Offers a async require.resolve function.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install enhanced-resolve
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
- Latest stable recorded at creation: 5.27.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists enhanced-resolve version 5.27.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/enhanced-resolve | 2026-12-12 |
| `ev-002` | Demand evidence: 216,627,717 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/enhanced-resolve | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
