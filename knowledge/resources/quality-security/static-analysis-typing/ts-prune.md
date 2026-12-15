---
schema_version: "2.0.0"
id: "tech:ts-prune"
record_revision: 2
kind: "developer_tool"
name: "ts-prune"
aliases: []
summary: "Find and remove unused exports in TypeScript projects."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {npm_package: "ts-prune", github_repo: "nadeesha/ts-prune"}
links:
  official_site: null
  documentation: "https://github.com/nadeesha/ts-prune/blob/master/README.md"
  repository: "https://github.com/nadeesha/ts-prune"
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
  note: "Listed on the npm registry at version 0.10.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2020-05-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Find and remove unused exports in TypeScript projects."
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
  - target_id: tech:cosmiconfig
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lodash
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ts-prune package.json at v0.10.3 declares the MIT license.", source_url: "https://raw.githubusercontent.com/nadeesha/ts-prune/v0.10.3/package.json", source_tier: "tier1_official_primary", version_scope: "0.10.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nadeesha/ts-prune repository presents ts-prune as a tool to find and remove unused exports in TypeScript projects.", source_url: "https://github.com/nadeesha/ts-prune", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official nadeesha/ts-prune repository is the project repository for ts-prune."
    source_url: "https://github.com/nadeesha/ts-prune"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official ts-prune package.json at v0.10.3 lists commander ^6.2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/nadeesha/ts-prune/v0.10.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.3"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ts-prune package.json at v0.10.3 lists cosmiconfig ^7.0.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/nadeesha/ts-prune/v0.10.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ts-prune package.json at v0.10.3 lists lodash ^4.17.21 as a dependency."
    source_url: "https://raw.githubusercontent.com/nadeesha/ts-prune/v0.10.3/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official nadeesha/ts-prune releases page publishes the ts-prune release history used for tracked majors."
    source_url: "https://github.com/nadeesha/ts-prune/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/nadeesha/ts-prune). README for nadeesha/ts-prune describes “Find and remove unused exports in TypeScript projects.” (heading: ts-prune); install tokens seen: npm,…'
    source_url: https://github.com/nadeesha/ts-prune
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: nadeesha
  type: unknown
  url: https://github.com/nadeesha
spec:
  interface: cli
  install_methods:
    - npm
    - npx
    - yarn
    - pnpm
  primary_workflows:
    - unused_export_detection
  config_files:
    - tsconfig.json
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ts-prune

## Overview
Find and remove unused exports in TypeScript projects.

## When to use
- You are working on a npm project and need: Find and remove unused exports in TypeScript projects.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install ts-prune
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
- Latest stable recorded at creation: 0.10.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ts-prune package.json at v0.10.3 declares the MIT license. | https://raw.githubusercontent.com/nadeesha/ts-prune/v0.10.3/package.json | 2026-12-15 |
| `ev-002` | Official nadeesha/ts-prune repository presents ts-prune as a tool to find and remove unused exports in TypeScript projects. | https://github.com/nadeesha/ts-prune | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
