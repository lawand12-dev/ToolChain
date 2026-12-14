---
schema_version: "2.0.0"
id: "tech:testing-library-svelte"
record_revision: 1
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @testing-library/svelte version 5.4.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@testing-library%2fsvelte", "source_tier": "tier2_registry_advisory", "version_scope": "5.4.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,612,686 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@testing-library%2Fsvelte", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-svelte: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/testing-library/svelte-testing-library).'
    source_url: https://github.com/testing-library/svelte-testing-library
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:testing-library-dom for tech:testing-library-svelte: npm registry dependencies of @testing-library/svelte: @testing-library/dom9.x.x || 10.x.x (source: https://registry.npmjs.org/%40testing-library%2Fsvelte).'
    source_url: https://registry.npmjs.org/%40testing-library%2Fsvelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:testing-library-svelte: versions.tracked_majors (source: https://github.com/testing-library/svelte-testing-library/releases).'
    source_url: https://github.com/testing-library/svelte-testing-library/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/testing-library/svelte-testing-library). README for testing-library/svelte-testing-library describes “Simple and complete Svelte testing utilities that encourage g…'
    source_url: https://github.com/testing-library/svelte-testing-library
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40testing-library%2Fsvelte). npm time: major 3 last published 2022-10-06; major 5 first published 2024-04-18; zero publishes since'
    source_url: https://registry.npmjs.org/%40testing-library%2Fsvelte
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/testing-library/svelte-testing-library/releases?per_page=100&page=1). github releases testing-library/svelte-testing-library: major 1 last tag…'
    source_url: https://api.github.com/repos/testing-library/svelte-testing-library/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
