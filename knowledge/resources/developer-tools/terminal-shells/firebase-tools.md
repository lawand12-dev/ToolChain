---
schema_version: "2.0.0"
id: "tech:firebase-tools"
record_revision: 1
kind: "developer_tool"
name: "Firebase Tools"
aliases: []
summary: The Firebase CLI Tools can be used to test, manage, and deploy your Firebase project from the command line, and the repository is also home of the official Firebase MCP Server.
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "firebase-tools", github_repo: "firebase/firebase-tools"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/firebase/firebase-tools"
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
  note: "Listed on the npm registry at version 15.39.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"15.39.0","lts":null,"tracked_majors":[{"major":"9","status":"eol","released_at":"2021-08-25"},{"major":"10","status":"eol","released_at":"2021-12-16","snapshot_path":"knowledge/versions/tech-firebase-tools/10.md","migration_url":"https://registry.npmjs.org/firebase-tools"},{"major":"11","status":"eol","released_at":"2022-05-18","snapshot_path":"knowledge/versions/tech-firebase-tools/11.md","migration_url":"https://registry.npmjs.org/firebase-tools"},{"major":"12","status":"eol","released_at":"2023-05-09","snapshot_path":"knowledge/versions/tech-firebase-tools/12.md","migration_url":"https://registry.npmjs.org/firebase-tools"},{"major":"13","status":"unknown","released_at":"2023-12-06"},{"major":"14","status":"unknown","released_at":"2025-03-27"},{"major":"15","status":"current","released_at":"2025-12-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Command-Line Interface for Firebase."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:electric-sql-pglite
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:modelcontextprotocol-sdk
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ajv
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ajv-formats
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:body-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:chokidar
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:colorette
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:cors
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:cross-env
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:csv-parse
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:express
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:google-auth-library
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:jsonwebtoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:libsodium-wrappers
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists firebase-tools version 15.39.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/firebase-tools", "source_tier": "tier2_registry_advisory", "version_scope": "15.39.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 5,607,634 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/firebase-tools", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:firebase-tools: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/firebase/firebase-tools).'
    source_url: https://github.com/firebase/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:electric-sql-pglite for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: @electric-sql/pglite ^0.3.3 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:modelcontextprotocol-sdk for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: @modelcontextprotocol/sdk ^1.32.2 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:ajv for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: ajv ^8.17.1 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ajv-formats for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: ajv-formats 3.0.1 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:body-parser for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: body-parser ^1.20.9 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:chokidar for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: chokidar ^4.0.3 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:colorette for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: colorette ^2.0.19 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: commander ^5.1.0 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:cors for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: cors ^2.8.5 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:cross-env for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: cross-env ^7.0.3 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:cross-spawn for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: cross-spawn ^7.1.2 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:csv-parse for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: csv-parse ^7.0.2 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:express for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: express ^4.16.4 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: fs-extra ^10.1.0 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: glob ^14.0.6 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:google-auth-library for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: google-auth-library ^9.11.0 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:ignore for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: ignore ^7.0.4 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: js-yaml ^4.2.0 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:jsonwebtoken for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: jsonwebtoken ^9.0.2 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:libsodium-wrappers for tech:firebase-tools: npm registry dependencies of firebase-tools@15.39.0: libsodium-wrappers ^0.7.10 (source: https://registry.npmjs.org/firebase-tools).'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: registry draft applied to tech:firebase-tools: versions.tracked_majors (source: https://github.com/firebase/firebase-tools/releases).'
    source_url: https://github.com/firebase/firebase-tools/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/firebase/firebase-tools). README for firebase/firebase-tools describes “Command-Line Interface for Firebase.” (heading: Firebase CLI and MCP Server [![Actions Stat…'
    source_url: https://github.com/firebase/firebase-tools
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-026
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/firebase-tools). npm time: major 9 last published 2021-12-16; major 12 first published 2023-05-09; zero publishes since || npm time: major 10 las…'
    source_url: https://registry.npmjs.org/firebase-tools
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-027
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/firebase/firebase-tools). README: ''The Firebase Command Line Interface (CLI) Tools can be used to test, manage, and deploy your Firebase project from the command line. T…'
    source_url: https://github.com/firebase/firebase-tools
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: firebase
  type: company
  url: https://github.com/firebase
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - curl_installer
  primary_workflows:
    - firebase_project_management
    - hosting_and_functions_deployment
    - local_emulation
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Firebase Tools

## Overview
Command-Line Interface for Firebase.

## When to use
- You are working on a npm project and need: Command-Line Interface for Firebase.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install firebase-tools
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
- Latest stable recorded at creation: 15.39.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists firebase-tools version 15.39.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/firebase-tools | 2026-12-12 |
| `ev-002` | Demand evidence: 5,607,634 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/firebase-tools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
