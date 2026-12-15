---
schema_version: "2.0.0"
id: "tech:react-native-community-cli"
record_revision: 2
kind: "developer_tool"
name: "@react-native-community/cli"
aliases: []
summary: "React Native CLI (@react-native-community/cli package)."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "@react-native-community/cli", github_repo: "react-native-community/cli"}
links:
  official_site: null
  documentation: "https://github.com/react-native-community/cli/blob/HEAD/README.md"
  repository: "https://github.com/react-native-community/cli"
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
  note: "Listed on the npm registry at version 21.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"21.1.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-03-12"},{"major":"2","status":"eol","released_at":"2019-03-15","snapshot_path":"knowledge/versions/tech-react-native-community-cli/2.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"3","status":"eol","released_at":"2019-11-15","snapshot_path":"knowledge/versions/tech-react-native-community-cli/3.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"4","status":"eol","released_at":"2020-02-05","snapshot_path":"knowledge/versions/tech-react-native-community-cli/4.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"5","status":"eol","released_at":"2021-06-08","snapshot_path":"knowledge/versions/tech-react-native-community-cli/5.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"6","status":"eol","released_at":"2021-08-05","snapshot_path":"knowledge/versions/tech-react-native-community-cli/6.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"7","status":"eol","released_at":"2022-02-07","snapshot_path":"knowledge/versions/tech-react-native-community-cli/7.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"8","status":"eol","released_at":"2022-05-18","snapshot_path":"knowledge/versions/tech-react-native-community-cli/8.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"9","status":"eol","released_at":"2022-09-09","snapshot_path":"knowledge/versions/tech-react-native-community-cli/9.md","migration_url":"https://registry.npmjs.org/%40react-native-community%2Fcli"},{"major":"10","status":"eol","released_at":"2022-12-06","snapshot_path":"knowledge/versions/tech-react-native-community-cli/10.md","migration_url":"https://api.github.com/repos/react-native-community/cli/releases?per_page=100&page=1"},{"major":"11","status":"eol","released_at":"2023-04-17","snapshot_path":"knowledge/versions/tech-react-native-community-cli/11.md","migration_url":"https://api.github.com/repos/react-native-community/cli/releases?per_page=100&page=1"},{"major":"12","status":"unknown","released_at":"2023-10-31"},{"major":"13","status":"unknown","released_at":"2023-12-04"},{"major":"14","status":"unknown","released_at":"2024-09-09"},{"major":"15","status":"unknown","released_at":"2024-10-31"},{"major":"16","status":"unknown","released_at":"2025-03-05"},{"major":"17","status":"unknown","released_at":"2025-03-05"},{"major":"19","status":"unknown","released_at":"2025-05-14"},{"major":"20","status":"unknown","released_at":"2025-10-02"},{"major":"21","status":"current","released_at":"2026-12-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Native CLI (@react-native-community/cli package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:deepmerge
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official react-native-community/cli LICENSE file presents the license terms for @react-native-community/cli.", source_url: "https://github.com/react-native-community/cli/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-community/cli README describes @react-native-community/cli and its usage.", source_url: "https://github.com/react-native-community/cli/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official react-native-community/cli repository presents the source code and project information for @react-native-community/cli."
    source_url: "https://github.com/react-native-community/cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists commander as a dependency, supporting the requires relationship with tech:commander."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists deepmerge as a dependency, supporting the requires relationship with tech:deepmerge."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists execa as a dependency, supporting the requires relationship with tech:execa."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists fs-extra as a dependency, supporting the requires relationship with tech:fs-extra."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists graceful-fs as a dependency, supporting the requires relationship with tech:graceful-fs."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists picocolors as a dependency, supporting the requires relationship with tech:picocolors."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists prompts as a dependency, supporting the requires relationship with tech:prompts."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official react-native-community/cli packages/cli/package.json manifest lists semver as a dependency, supporting the requires relationship with tech:semver."
    source_url: "https://github.com/react-native-community/cli/blob/HEAD/packages/cli/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official react-native-community/cli releases page publishes the 21.x release history for @react-native-community/cli."
    source_url: "https://github.com/react-native-community/cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "21.x"
    observed_at: "2026-12-15"
  - id: ev-013
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/react-native-community/cli). README for react-native-community/cli describes “React Native CLI (@react-native-community/cli package).” (heading: React Native Commu…'
    source_url: https://github.com/react-native-community/cli
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-014"
    claim: "Official react-native-community/cli releases page lists versioned @react-native-community/cli releases across its history."
    source_url: "https://github.com/react-native-community/cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official react-native-community/cli releases page lists versioned @react-native-community/cli releases across multiple major versions."
    source_url: "https://github.com/react-native-community/cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: react-native-community
  type: company
  url: https://github.com/react-native-community
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - react_native_project_commands
    - native_build_and_run_automation
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# @react-native-community/cli

## Overview
React Native CLI (@react-native-community/cli package).

## When to use
- You are working on a npm project and need: React Native CLI (@react-native-community/cli package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-native-community/cli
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
- Latest stable recorded at creation: 21.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-native-community/cli version 21.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-native-community%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 3,720,754 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-native-community%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
