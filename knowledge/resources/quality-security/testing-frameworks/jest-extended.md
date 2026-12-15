---
schema_version: "2.0.0"
id: "tech:jest-extended"
record_revision: 2
kind: "developer_tool"
name: "jest-extended"
aliases: []
summary: jest-extended adds additional matchers to Jest's default ones, making it easy to test everything with more specific assertions.
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "jest-extended", github_repo: "jest-community/jest-extended"}
links:
  official_site: null
  documentation: https://jest-extended.jestcommunity.dev/
  repository: "https://github.com/jest-community/jest-extended"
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
  note: "Listed on the npm registry at version 7.0.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2017-10-20"},{"major":"1","status":"eol","released_at":"2021-10-11","snapshot_path":"knowledge/versions/tech-jest-extended/1.md","migration_url":"https://registry.npmjs.org/jest-extended"},{"major":"2","status":"eol","released_at":"2022-01-28","snapshot_path":"knowledge/versions/tech-jest-extended/2.md","migration_url":"https://registry.npmjs.org/jest-extended"},{"major":"3","status":"eol","released_at":"2022-07-09","snapshot_path":"knowledge/versions/tech-jest-extended/3.md","migration_url":"https://registry.npmjs.org/jest-extended"},{"major":"4","status":"eol","released_at":"2023-06-05","snapshot_path":"knowledge/versions/tech-jest-extended/4.md","migration_url":"https://registry.npmjs.org/jest-extended"},{"major":"5","status":"unknown","released_at":"2025-05-18"},{"major":"6","status":"unknown","released_at":"2025-06-08"},{"major":"7","status":"current","released_at":"2025-11-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Additional Jest matchers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jest
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:typescript
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "jest-extended matchers run inside Jest test suites executed in GitHub Actions workflows."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jest-community/jest-extended LICENSE file states MIT License terms for jest-extended.", source_url: "https://raw.githubusercontent.com/jest-community/jest-extended/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jest-community/jest-extended release v7.0.0 confirms jest-extended version 7.0.0.", source_url: "https://github.com/jest-community/jest-extended/releases/tag/v7.0.0", source_tier: "tier1_official_primary", version_scope: "7.0.0", observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official jest-extended documentation describes additional matchers that extend Jest default assertions."
    source_url: "https://jest-extended.jestcommunity.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official jest-community/jest-extended repository is the canonical source repository for jest-extended."
    source_url: "https://github.com/jest-community/jest-extended"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jest-extended documentation describes additional matchers for Jest assertions."
    source_url: "https://jest-extended.jestcommunity.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jest-extended repository presents jest-extended as additional Jest matchers for TypeScript and JavaScript tests."
    source_url: "https://github.com/jest-community/jest-extended"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/jest-community/jest-extended). README for jest-community/jest-extended describes “Additional Jest matchers.” (heading: Problem); install tokens seen: npm.'
    source_url: https://github.com/jest-community/jest-extended
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official jest-community/jest-extended releases page lists versioned jest-extended releases."
    source_url: "https://github.com/jest-community/jest-extended/releases"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: ev-009
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jest-community/jest-extended). README: ''having more specific matchers (assertions) would be far more convenient.'' and ''jest-extended aims to add additional matchers to J…'
    source_url: https://github.com/jest-community/jest-extended
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: jest-community
  type: company
  url: https://github.com/jest-community
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - extended_jest_matchers
    - assertion_helpers
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# jest-extended

## Overview
Additional Jest matchers.

## When to use
- You are working on a npm project and need: Additional Jest matchers.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install jest-extended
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
- Latest stable recorded at creation: 7.0.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists jest-extended version 7.0.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/jest-extended | 2026-12-12 |
| `ev-002` | Demand evidence: 3,341,753 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/jest-extended | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
