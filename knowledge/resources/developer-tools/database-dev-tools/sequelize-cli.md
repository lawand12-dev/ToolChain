---
schema_version: "2.0.0"
id: "tech:sequelize-cli"
record_revision: 1
kind: "developer_tool"
name: "Sequelize CLI"
aliases: []
summary: "The Sequelize CLI (Sequelize CLI package)."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["open-source"]
external_ids: {npm_package: "sequelize-cli", github_repo: "sequelize/cli"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/sequelize/cli"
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
  note: "Listed on the npm registry at version 6.6.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.6.5","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2016-01-14"},{"major":"3","status":"eol","released_at":"2017-09-23","snapshot_path":"knowledge/versions/tech-sequelize-cli/3.md","migration_url":"https://registry.npmjs.org/sequelize-cli"},{"major":"4","status":"eol","released_at":"2018-02-15","snapshot_path":"knowledge/versions/tech-sequelize-cli/4.md","migration_url":"https://registry.npmjs.org/sequelize-cli"},{"major":"6","status":"current","released_at":"2020-06-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The Sequelize CLI (Sequelize CLI package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists sequelize-cli version 6.6.5 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/sequelize-cli", "source_tier": "tier2_registry_advisory", "version_scope": "6.6.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,610,603 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/sequelize-cli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:sequelize-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sequelize/cli).'
    source_url: https://github.com/sequelize/cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:sequelize-cli: npm registry dependencies of sequelize-cli@6.6.5: fs-extra ^9.1.0 (source: https://registry.npmjs.org/sequelize-cli).'
    source_url: https://registry.npmjs.org/sequelize-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lodash for tech:sequelize-cli: npm registry dependencies of sequelize-cli@6.6.5: lodash ^4.17.21 (source: https://registry.npmjs.org/sequelize-cli).'
    source_url: https://registry.npmjs.org/sequelize-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:sequelize-cli: npm registry dependencies of sequelize-cli@6.6.5: picocolors ^1.1.1 (source: https://registry.npmjs.org/sequelize-cli).'
    source_url: https://registry.npmjs.org/sequelize-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:sequelize-cli: npm registry dependencies of sequelize-cli@6.6.5: yargs ^16.2.0 (source: https://registry.npmjs.org/sequelize-cli).'
    source_url: https://registry.npmjs.org/sequelize-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:sequelize-cli: versions.tracked_majors (source: https://github.com/sequelize/cli/releases).'
    source_url: https://github.com/sequelize/cli/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/sequelize/cli). README for sequelize/cli describes “The Sequelize CLI (Sequelize CLI package).” (heading: sequelize/cli ![npm version](https); install tokens seen:…'
    source_url: https://github.com/sequelize/cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/sequelize-cli). npm time: major 2 last published 2017-08-04; major 5 first published 2018-10-13; zero publishes since || npm time: major 3 last p…'
    source_url: https://registry.npmjs.org/sequelize-cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: sequelize
  type: company
  url: https://github.com/sequelize
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - sequelize_migration_management
    - model_and_migration_scaffolding
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Sequelize CLI

## Overview
The Sequelize CLI (Sequelize CLI package).

## When to use
- You are working on a npm project and need: The Sequelize CLI (Sequelize CLI package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install sequelize-cli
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
- Latest stable recorded at creation: 6.6.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists sequelize-cli version 6.6.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/sequelize-cli | 2026-12-12 |
| `ev-002` | Demand evidence: 1,610,603 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/sequelize-cli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
