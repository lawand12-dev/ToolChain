---
schema_version: "2.0.0"
id: "tech:eslint-plugin-security"
record_revision: 2
kind: "developer_tool"
name: "eslint-plugin-security"
aliases: []
summary: eslint-plugin-security provides ESLint rules for Node security to help identify potential security hotspots, though findings need human triage for false positives.
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "eslint-plugin-security", github_repo: "eslint-community/eslint-plugin-security"}
links:
  official_site: null
  documentation: "https://github.com/eslint-community/eslint-plugin-security/blob/HEAD/README.md"
  repository: "https://github.com/eslint-community/eslint-plugin-security"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 4.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2023-01-11"},{"major":"2","status":"unknown","released_at":"2023-12-13"},{"major":"3","status":"current","released_at":"2024-04-10"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Security rules for eslint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:eslint
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-plugin-security provides ESLint rules for identifying security hotspots in Node.js code."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "eslint-plugin-security rules can run in continuous integration workflows such as GitHub Actions."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official eslint-plugin-security LICENSE file contains the Apache License Version 2.0 terms for the project.", source_url: "https://raw.githubusercontent.com/eslint-community/eslint-plugin-security/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "4.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official eslint-plugin-security README describes ESLint rules for Node Security that identify potential security hotspots.", source_url: "https://github.com/eslint-community/eslint-plugin-security/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official eslint-community/eslint-plugin-security repository publishes the eslint-plugin-security source code."
    source_url: "https://github.com/eslint-community/eslint-plugin-security"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official eslint-community/eslint-plugin-security releases page publishes the project versioned release history."
    source_url: "https://github.com/eslint-community/eslint-plugin-security/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eslint-plugin-security README presents ESLint rules for Node Security and documents flat config usage requiring ESLint."
    source_url: "https://raw.githubusercontent.com/eslint-community/eslint-plugin-security/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/eslint-community/eslint-plugin-security). README for eslint-community/eslint-plugin-security describes “Security rules for eslint.” (heading: eslint-plugin-securit…'
    source_url: https://github.com/eslint-community/eslint-plugin-security
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-007"
    claim: "Official eslint-community/eslint-plugin-security releases page lists published releases used to track the current release line."
    source_url: "https://github.com/eslint-community/eslint-plugin-security/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/eslint-community/eslint-plugin-security). README: ''ESLint rules for Node Security'' and ''This project will help identify potential security hotspots, but finds a lot of f…'
    source_url: https://github.com/eslint-community/eslint-plugin-security
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-009"
    claim: "Official Node.js website presents Node.js as a JavaScript runtime environment."
    source_url: "https://nodejs.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official GitHub Actions page describes GitHub Actions as an automation and CI/CD platform."
    source_url: "https://github.com/features/actions"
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
    - yarn
  primary_workflows:
    - security_eslint_rules
  config_files:
    - eslint.config.js
    - .eslintrc
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: true
---

# eslint-plugin-security

## Overview
Security rules for eslint.

## When to use
- You are working on a npm project and need: Security rules for eslint.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install eslint-plugin-security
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
- Latest stable recorded at creation: 4.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists eslint-plugin-security version 4.2.1 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/eslint-plugin-security | 2026-12-12 |
| `ev-002` | Demand evidence: 5,956,795 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/eslint-plugin-security | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
