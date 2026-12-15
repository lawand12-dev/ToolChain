---
schema_version: "2.0.0"
id: "tech:typescript-eslint"
record_revision: 2
kind: "developer_tool"
name: "typescript-eslint"
aliases: []
summary: "Tooling which enables you to use TypeScript with ESLint."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source"]
external_ids: {npm_package: "typescript-eslint", github_repo: "typescript-eslint/typescript-eslint"}
links:
  official_site: "https://typescript-eslint.io/packages/typescript-eslint/"
  documentation: https://typescript-eslint.io
  repository: "https://github.com/typescript-eslint/typescript-eslint"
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
  note: "Listed on the npm registry at version 8.75.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.75.0","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2021-04-12"},{"major":"5","status":"eol","released_at":"2021-10-11","snapshot_path":"knowledge/versions/tech-typescript-eslint/5.md","migration_url":"https://api.github.com/repos/typescript-eslint/typescript-eslint/releases?per_page=100&page=1"},{"major":"6","status":"unknown","released_at":"2023-07-10"},{"major":"7","status":"unknown","released_at":"2024-02-12"},{"major":"8","status":"current","released_at":"2024-07-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Tooling which enables you to use TypeScript with ESLint."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:typescript-eslint-eslint-plugin
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:typescript-eslint-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "typescript-eslint provides the tooling that enables TypeScript to be used with ESLint."
    status: "verified"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official typescript-eslint/typescript-eslint LICENSE file states the MIT license terms for typescript-eslint.", source_url: "https://raw.githubusercontent.com/typescript-eslint/typescript-eslint/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official typescript-eslint/typescript-eslint README presents the typescript-eslint project.", source_url: "https://raw.githubusercontent.com/typescript-eslint/typescript-eslint/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official typescript-eslint/typescript-eslint repository contains the typescript-eslint source code and project files."
    source_url: "https://github.com/typescript-eslint/typescript-eslint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official typescript-eslint package.json lists @typescript-eslint/eslint-plugin among the typescript-eslint dependencies."
    source_url: "https://raw.githubusercontent.com/typescript-eslint/typescript-eslint/HEAD/packages/typescript-eslint/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official typescript-eslint package.json lists @typescript-eslint/parser among the typescript-eslint dependencies."
    source_url: "https://raw.githubusercontent.com/typescript-eslint/typescript-eslint/HEAD/packages/typescript-eslint/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official typescript-eslint/typescript-eslint releases page publishes the versioned release history for typescript-eslint."
    source_url: "https://github.com/typescript-eslint/typescript-eslint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/typescript-eslint/typescript-eslint). README for typescript-eslint/typescript-eslint describes “Tooling which enables you to use TypeScript with ESLint.” (heading:…'
    source_url: https://github.com/typescript-eslint/typescript-eslint
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official typescript-eslint/typescript-eslint releases page lists versioned releases of typescript-eslint."
    source_url: "https://github.com/typescript-eslint/typescript-eslint/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: typescript-eslint
  type: company
  url: https://github.com/typescript-eslint
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - typescript_eslint_tooling
    - typed_lint_rules
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# typescript-eslint

## Overview
Tooling which enables you to use TypeScript with ESLint.

## When to use
- You are working on a npm project and need: Tooling which enables you to use TypeScript with ESLint.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install typescript-eslint
```

## Configuration and usage
See the upstream documentation at https://typescript-eslint.io/packages/typescript-eslint/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.75.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists typescript-eslint version 8.75.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/typescript-eslint | 2026-12-12 |
| `ev-002` | Demand evidence: 127,283,263 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/typescript-eslint | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
