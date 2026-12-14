---
schema_version: "2.0.0"
id: "tech:schema-utils"
record_revision: 1
kind: "developer_tool"
name: "schema-utils"
aliases: []
summary: schema-utils is a package for validating options in loaders and plugins for webpack.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "schema-utils", github_repo: "webpack/schema-utils"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/webpack/schema-utils"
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
  note: "Listed on the npm registry at version 4.8.7 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.8.7","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-04-29"},{"major":"1","status":"eol","released_at":"2018-08-07","snapshot_path":"knowledge/versions/tech-schema-utils/1.md","migration_url":"https://registry.npmjs.org/schema-utils"},{"major":"2","status":"eol","released_at":"2019-07-17","snapshot_path":"knowledge/versions/tech-schema-utils/2.md","migration_url":"https://registry.npmjs.org/schema-utils"},{"major":"3","status":"unknown","released_at":"2020-10-05"},{"major":"4","status":"current","released_at":"2021-11-16"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: webpack Validation Utils."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists schema-utils version 4.8.7 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/schema-utils", "source_tier": "tier2_registry_advisory", "version_scope": "4.8.7", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 153,752,838 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/schema-utils", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:schema-utils: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/webpack/schema-utils).'
    source_url: https://github.com/webpack/schema-utils
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:schema-utils: npm registry dependencies of schema-utils@4.8.7: ajv ^8.20.0 (source: https://registry.npmjs.org/schema-utils).'
    source_url: https://registry.npmjs.org/schema-utils
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:schema-utils: npm registry dependencies of schema-utils@4.8.7: ajv-formats ^3.0.1 (source: https://registry.npmjs.org/schema-utils).'
    source_url: https://registry.npmjs.org/schema-utils
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:schema-utils: versions.tracked_majors (source: https://github.com/webpack/schema-utils/releases).'
    source_url: https://github.com/webpack/schema-utils/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/webpack/schema-utils). README for webpack/schema-utils describes “webpack Validation Utils.” (heading: schema-utils); install tokens seen: npm, npx.'
    source_url: https://github.com/webpack/schema-utils
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/schema-utils). npm time: major 0 last published 2018-08-07; major 3 first published 2020-10-05; zero publishes since || npm time: major 1 last pu…'
    source_url: https://registry.npmjs.org/schema-utils
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/webpack/schema-utils). README: ''Package for validate options in loaders and plugins.'' (under the schema-utils heading).'
    source_url: https://github.com/webpack/schema-utils
    source_tier: tier1_official_primary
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
    - npx
  primary_workflows:
    - webpack_option_validation
    - json_schema_validation_utilities
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# schema-utils

## Overview
webpack Validation Utils.

## When to use
- You are working on a npm project and need: webpack Validation Utils.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install schema-utils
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
- Latest stable recorded at creation: 4.8.7 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists schema-utils version 4.8.7 under license MIT (accessed 2026-12-12). | registry.npmjs.org/schema-utils | 2026-12-12 |
| `ev-002` | Demand evidence: 153,752,838 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/schema-utils | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
