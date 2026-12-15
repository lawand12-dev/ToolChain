---
schema_version: "2.0.0"
id: "tech:firebase-tools"
record_revision: 2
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
  documentation: "https://firebase.google.com/docs/cli"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official LICENSE file in the firebase/firebase-tools repository states the license terms governing Firebase Tools.", source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "15.39.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official firebase/firebase-tools README documents Firebase Tools installation, usage, and project features.", source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official firebase/firebase-tools repository presents the Firebase Tools source code, documentation, and project history."
    source_url: "https://github.com/firebase/firebase-tools"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists @electric-sql/pglite as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists @modelcontextprotocol/sdk as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists ajv as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists ajv-formats as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists body-parser as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists chokidar as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists colorette as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists commander as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists cors as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists cross-env as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists cross-spawn as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists csv-parse as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists express as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists fs-extra as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists glob as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists google-auth-library as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists ignore as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists js-yaml as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists jsonwebtoken as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official package.json manifest in the firebase/firebase-tools repository lists libsodium-wrappers as a Firebase Tools dependency."
    source_url: "https://github.com/firebase/firebase-tools/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official firebase/firebase-tools releases page publishes the 15.x release history used for tracked majors of Firebase Tools."
    source_url: "https://github.com/firebase/firebase-tools/releases"
    source_tier: "tier1_official_primary"
    version_scope: "15.x"
    observed_at: "2026-12-15"
  - id: ev-025
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/firebase/firebase-tools). README for firebase/firebase-tools describes “Command-Line Interface for Firebase.” (heading: Firebase CLI and MCP Server [![Actions Stat…'
    source_url: https://github.com/firebase/firebase-tools
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-026"
    claim: "Official firebase/firebase-tools releases page publishes the 15.x release history used for tracked majors of Firebase Tools."
    source_url: "https://github.com/firebase/firebase-tools/releases"
    source_tier: "tier1_official_primary"
    version_scope: "15.x"
    observed_at: "2026-12-15"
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
