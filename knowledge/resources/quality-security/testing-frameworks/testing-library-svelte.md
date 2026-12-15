---
schema_version: "2.0.0"
id: "tech:testing-library-svelte"
record_revision: 2
kind: "developer_tool"
name: "@testing-library/svelte"
aliases: []
summary: "Simple and complete Svelte testing utilities that encourage good testing practices."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/svelte", github_repo: "testing-library/svelte-testing-library"}
links:
  official_site: null
  documentation: https://testing-library.com/docs/svelte-testing-library/intro
  repository: "https://github.com/testing-library/svelte-testing-library"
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
  note: "Listed on the npm registry at version 5.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.4.2","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2019-05-03"},{"major":"3","status":"eol","released_at":"2020-03-13","snapshot_path":"knowledge/versions/tech-testing-library-svelte/3.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fsvelte"},{"major":"4","status":"unknown","released_at":"2023-06-24"},{"major":"5","status":"current","released_at":"2024-04-18"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple and complete Svelte testing utilities that encourage good testing practices."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:testing-library-dom
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:svelte"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Svelte Testing Library provides utilities for testing Svelte components, per its README."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:vitest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @testing-library/svelte package declares a ./vitest export for Vitest-based test setups."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official testing-library/svelte-testing-library release @testing-library/svelte@5.4.2 confirms latest stable version 5.4.2.", source_url: "https://github.com/testing-library/svelte-testing-library/releases/tag/%40testing-library%2Fsvelte%405.4.2", source_tier: "tier1_official_primary", version_scope: "5.4.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official testing-library/svelte-testing-library LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/testing-library/svelte-testing-library/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official README describes Svelte Testing Library as simple and complete Svelte testing utilities that encourage good testing practices."
    source_url: "https://raw.githubusercontent.com/testing-library/svelte-testing-library/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official packages/svelte/package.json at HEAD lists @testing-library/svelte with dependency @testing-library/dom 9.x.x || 10.x.x and a ./vitest export."
    source_url: "https://raw.githubusercontent.com/testing-library/svelte-testing-library/HEAD/packages/svelte/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official testing-library/svelte-testing-library repository contains the @testing-library/svelte source code."
    source_url: "https://github.com/testing-library/svelte-testing-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testing-library/svelte-testing-library). README for testing-library/svelte-testing-library describes “Simple and complete Svelte testing utilities that encourage g…'
    source_url: https://github.com/testing-library/svelte-testing-library
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official testing-library/svelte-testing-library releases page publishes the 5.x release history."
    source_url: "https://github.com/testing-library/svelte-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official documentation for @testing-library/svelte is published at https://testing-library.com/docs/svelte-testing-library/intro."
    source_url: "https://testing-library.com/docs/svelte-testing-library/intro"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: testing-library
  type: company
  url: https://github.com/testing-library
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - svelte_component_testing
  config_files:
    - vite.config.js
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# @testing-library/svelte

## Overview
Simple and complete Svelte testing utilities that encourage good testing practices.

## When to use
- You are working on a npm project and need: Simple and complete Svelte testing utilities that encourage good testing practices.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/svelte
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
- Latest stable recorded at creation: 5.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/svelte version 5.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fsvelte | 2026-12-12 |
| `ev-002` | Demand evidence: 1,612,686 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library%2Fsvelte | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
