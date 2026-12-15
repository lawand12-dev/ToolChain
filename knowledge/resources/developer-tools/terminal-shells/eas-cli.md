---
schema_version: "2.0.0"
id: "tech:eas-cli"
record_revision: 2
kind: "developer_tool"
name: "EAS CLI"
aliases: []
summary: EAS CLI is the command-line interface for Expo Application Services, letting you build, submit, update, deploy and automate Expo and React Native apps from your terminal.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "eas-cli", github_repo: "expo/eas-cli"}
links:
  official_site: null
  documentation: https://docs.expo.dev/eas/
  repository: "https://github.com/expo/eas-cli"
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
  note: "Listed on the npm registry at version 28.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"28.3.0","lts":null,"tracked_majors":[{"major":"3","status":"eol","released_at":"2023-07-18"},{"major":"4","status":"eol","released_at":"2023-08-07","snapshot_path":"knowledge/versions/tech-eas-cli/4.md","migration_url":"https://registry.npmjs.org/eas-cli"},{"major":"5","status":"unknown","released_at":"2023-08-28"},{"major":"6","status":"unknown","released_at":"2024-01-12"},{"major":"7","status":"unknown","released_at":"2024-01-19"},{"major":"8","status":"unknown","released_at":"2024-05-01"},{"major":"9","status":"unknown","released_at":"2024-05-08"},{"major":"10","status":"unknown","released_at":"2024-06-13"},{"major":"11","status":"unknown","released_at":"2024-08-26"},{"major":"12","status":"unknown","released_at":"2024-09-04"},{"major":"13","status":"unknown","released_at":"2024-11-05"},{"major":"14","status":"unknown","released_at":"2024-12-06"},{"major":"15","status":"unknown","released_at":"2025-02-04"},{"major":"16","status":"unknown","released_at":"2025-03-19"},{"major":"18","status":"unknown","released_at":"2026-02-12"},{"major":"19","status":"unknown","released_at":"2026-05-19"},{"major":"20","status":"unknown","released_at":"2026-05-29"},{"major":"21","status":"unknown","released_at":"2026-07-13"},{"major":"22","status":"unknown","released_at":"2026-08-14"},{"major":"23","status":"unknown","released_at":"2026-08-29"},{"major":"24","status":"unknown","released_at":"2026-09-09"},{"major":"25","status":"unknown","released_at":"2026-10-15"},{"major":"26","status":"unknown","released_at":"2026-10-26"},{"major":"27","status":"unknown","released_at":"2026-10-28"},{"major":"28","status":"current","released_at":"2026-12-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: EAS command line tool."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:sentry
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:centrifuge
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:env-paths
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fast-deep-equal
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:fast-glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:figures
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:graphql-tag
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:joi
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:log-symbols
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:nanoid
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:node-fetch
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:node-forge
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official expo/eas-cli LICENSE file states the MIT License.", source_url: "https://raw.githubusercontent.com/expo/eas-cli/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "28.3.0", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 2,631,481 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/eas-cli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: "ev-003"
    claim: "Official expo/eas-cli repository is maintained by expo."
    source_url: "https://github.com/expo/eas-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official eas-cli package manifest lists @sentry/node 7.77.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eas-cli package manifest lists ajv 8.20.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official eas-cli package manifest lists ajv-formats 2.1.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official eas-cli package manifest lists centrifuge 5.7.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official eas-cli package manifest lists chalk 4.1.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official eas-cli package manifest lists debug 4.4.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official eas-cli package manifest lists dotenv 16.3.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official eas-cli package manifest lists env-paths 2.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official eas-cli package manifest lists fast-deep-equal 3.1.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official eas-cli package manifest lists fast-glob 3.3.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official eas-cli package manifest lists figures 3.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official eas-cli package manifest lists fs-extra 11.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official eas-cli package manifest lists graphql-tag 2.12.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official eas-cli package manifest lists ignore 5.3.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official eas-cli package manifest lists joi 17.13.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official eas-cli package manifest lists log-symbols 4.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official eas-cli package manifest lists minimatch 5.1.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official eas-cli package manifest lists nanoid 3.3.20 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official eas-cli package manifest lists node-fetch 2.6.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official eas-cli package manifest lists node-forge 1.4.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/expo/eas-cli/v28.3.1/packages/eas-cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "28.3.1"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official expo/eas-cli releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/expo/eas-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: ev-025
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/expo/eas-cli). README for expo/eas-cli describes “EAS command line tool.” (heading: Quick start); install tokens seen: npm, npx.'
    source_url: https://github.com/expo/eas-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-026"
    claim: "Official expo/eas-cli releases page lists EAS CLI releases with their publication dates."
    source_url: "https://github.com/expo/eas-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-027
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/expo/eas-cli). README: ''Ship Expo and React Native apps from your terminal: build, submit, update, deploy, and automate with EAS.'' and ''EAS CLI is the command-line inter…'
    source_url: https://github.com/expo/eas-cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: expo
  type: company
  url: https://github.com/expo
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - expo_app_builds
    - over_the_air_updates
    - app_store_submission
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# EAS CLI

## Overview
EAS command line tool.

## When to use
- You are working on a npm project and need: EAS command line tool.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eas-cli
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
- Latest stable recorded at creation: 28.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eas-cli version 28.3.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eas-cli | 2026-12-12 |
| `ev-002` | Demand evidence: 2,631,481 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eas-cli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
