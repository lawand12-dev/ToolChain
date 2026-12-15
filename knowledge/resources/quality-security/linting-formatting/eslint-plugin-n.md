---
schema_version: "2.0.0"
id: "tech:eslint-plugin-n"
record_revision: 2
kind: "developer_tool"
name: "eslint-plugin-n"
aliases: []
summary: eslint-plugin-n provides additional ESLint rules for Node.js and is forked from eslint-plugin-node v11.1.0.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-n", github_repo: "eslint-community/eslint-plugin-n"}
links:
  official_site: null
  documentation: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/README.md"
  repository: "https://github.com/eslint-community/eslint-plugin-n"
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
  note: "Listed on the npm registry at version 18.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"18.6.0","lts":null,"tracked_majors":[{"major":"13","status":"eol","released_at":"2021-11-29"},{"major":"14","status":"eol","released_at":"2021-12-17","snapshot_path":"knowledge/versions/tech-eslint-plugin-n/14.md","migration_url":"https://registry.npmjs.org/eslint-plugin-n"},{"major":"15","status":"eol","released_at":"2022-02-23","snapshot_path":"knowledge/versions/tech-eslint-plugin-n/15.md","migration_url":"https://registry.npmjs.org/eslint-plugin-n"},{"major":"16","status":"unknown","released_at":"2023-05-16"},{"major":"17","status":"unknown","released_at":"2024-04-08"},{"major":"18","status":"current","released_at":"2026-05-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Additional ESLint's rules for Node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:enhanced-resolve
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:ignore
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official eslint-community/eslint-plugin-n LICENSE file states MIT license terms for eslint-plugin-n.", source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official eslint-community/eslint-plugin-n README presents eslint-plugin-n: eslint-plugin-n provides additional ESLint rules for Node.js and is forked from eslint-plugin-node v11.1.0.", source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official eslint-community/eslint-plugin-n repository presents eslint-plugin-n under the eslint-community account."
    source_url: "https://github.com/eslint-community/eslint-plugin-n"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official eslint-community/eslint-plugin-n package.json lists enhanced-resolve among the dependencies of eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eslint-community/eslint-plugin-n package.json lists ignore among the dependencies of eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official eslint-community/eslint-plugin-n package.json lists js-yaml among the dependencies of eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official eslint-community/eslint-plugin-n package.json lists semver among the dependencies of eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official eslint-community/eslint-plugin-n releases page publishes the release history used for tracked majors of eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/eslint-community/eslint-plugin-n). README for eslint-community/eslint-plugin-n describes “Additional ESLint''s rules for Node.js.” (heading: eslint-plugin-n); insta…'
    source_url: https://github.com/eslint-community/eslint-plugin-n
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-010"
    claim: "Official eslint-community/eslint-plugin-n releases page lists published releases and their dates for eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-011
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/eslint-community/eslint-plugin-n). README: ''Additional ESLint rules for Node.js'' and ''forked from eslint-plugin-node v11.1.0.'''
    source_url: https://github.com/eslint-community/eslint-plugin-n
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-012"
    claim: "Official eslint-community/eslint-plugin-n releases page lists published releases and their dates for eslint-plugin-n."
    source_url: "https://github.com/eslint-community/eslint-plugin-n/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
    - nodejs_eslint_rules
  config_files:
    - eslint.config.js
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-n

## Overview
Additional ESLint's rules for Node.js.

## When to use
- You are working on a npm project and need: Additional ESLint's rules for Node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-n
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
- Latest stable recorded at creation: 18.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-n version 18.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-n | 2026-12-12 |
| `ev-002` | Demand evidence: 10,774,086 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-n | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
