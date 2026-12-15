---
schema_version: "2.0.0"
id: "tech:eslint-plugin-react"
record_revision: 2
kind: "developer_tool"
name: "eslint-plugin-react"
aliases: []
summary: "React specific linting rules for ESLint."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-react", github_repo: "jsx-eslint/eslint-plugin-react"}
links:
  official_site: null
  documentation: "https://github.com/jsx-eslint/eslint-plugin-react/blob/HEAD/README.md"
  repository: "https://github.com/jsx-eslint/eslint-plugin-react"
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
  note: "Listed on the npm registry at version 7.37.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.37.5","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-01-29"},{"major":"2","status":"eol","released_at":"2015-03-29","snapshot_path":"knowledge/versions/tech-eslint-plugin-react/2.md","migration_url":"https://registry.npmjs.org/eslint-plugin-react"},{"major":"3","status":"eol","released_at":"2015-07-21","snapshot_path":"knowledge/versions/tech-eslint-plugin-react/3.md","migration_url":"https://registry.npmjs.org/eslint-plugin-react"},{"major":"4","status":"eol","released_at":"2016-02-19","snapshot_path":"knowledge/versions/tech-eslint-plugin-react/4.md","migration_url":"https://registry.npmjs.org/eslint-plugin-react"},{"major":"5","status":"unknown","released_at":"2016-04-17"},{"major":"6","status":"unknown","released_at":"2016-08-01"},{"major":"7","status":"current","released_at":"2017-05-06"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React specific linting rules for ESLint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-plugin-react provides React-specific lint rules for ESLint."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jsx-eslint/eslint-plugin-react LICENSE at HEAD states MIT terms for eslint-plugin-react.", source_url: "https://raw.githubusercontent.com/jsx-eslint/eslint-plugin-react/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jsx-eslint/eslint-plugin-react release v7.37.5 confirms eslint-plugin-react version 7.37.5.", source_url: "https://github.com/jsx-eslint/eslint-plugin-react/releases/tag/v7.37.5", source_tier: "tier1_official_primary", version_scope: "7.37.5", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official jsx-eslint/eslint-plugin-react repository is published under the jsx-eslint GitHub account and hosts the eslint-plugin-react source."
    source_url: "https://github.com/jsx-eslint/eslint-plugin-react"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official jsx-eslint/eslint-plugin-react package.json manifest at HEAD lists minimatch for the eslint-plugin-react package."
    source_url: "https://raw.githubusercontent.com/jsx-eslint/eslint-plugin-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jsx-eslint/eslint-plugin-react package.json manifest at HEAD lists semver for the eslint-plugin-react package."
    source_url: "https://raw.githubusercontent.com/jsx-eslint/eslint-plugin-react/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jsx-eslint/eslint-plugin-react releases page publishes the 7.x release history used for tracked majors."
    source_url: "https://github.com/jsx-eslint/eslint-plugin-react/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jsx-eslint/eslint-plugin-react). README for jsx-eslint/eslint-plugin-react describes “React specific linting rules for ESLint.” (heading: eslint-plugin-react [![Ve…'
    source_url: https://github.com/jsx-eslint/eslint-plugin-react
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official jsx-eslint/eslint-plugin-react releases page lists versioned eslint-plugin-react releases with their publication history."
    source_url: "https://github.com/jsx-eslint/eslint-plugin-react/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ESLint site describes ESLint as a pluggable static analyzer for JavaScript and TypeScript."
    source_url: "https://eslint.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jsx-eslint
  type: company
  url: https://github.com/jsx-eslint
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - react_specific_lint_rules
  config_files:
    - eslint.config.js
    - .eslintrc
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-react

## Overview
React specific linting rules for ESLint.

## When to use
- You are working on a npm project and need: React specific linting rules for ESLint.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-react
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
- Latest stable recorded at creation: 7.37.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-react version 7.37.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-react | 2026-12-12 |
| `ev-002` | Demand evidence: 82,479,486 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
