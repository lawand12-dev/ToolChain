---
schema_version: "2.0.0"
id: "tech:testing-library-dom"
record_revision: 3
kind: "library"
name: "@testing-library/dom"
aliases: []
summary: "Simple and complete DOM testing utilities that encourage good testing practices."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@testing-library/dom", github_repo: "testing-library/dom-testing-library"}
links:
  official_site: null
  documentation: "https://github.com/testing-library/dom-testing-library/blob/HEAD/README.md"
  repository: "https://github.com/testing-library/dom-testing-library"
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
  note: "Listed on the npm registry at version 10.4.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.4.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-05-30"},{"major":"4","status":"eol","released_at":"2019-05-30","snapshot_path":"knowledge/versions/tech-testing-library-dom/4.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fdom"},{"major":"5","status":"eol","released_at":"2019-05-30","snapshot_path":"knowledge/versions/tech-testing-library-dom/5.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fdom"},{"major":"6","status":"eol","released_at":"2019-08-09","snapshot_path":"knowledge/versions/tech-testing-library-dom/6.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fdom"},{"major":"7","status":"eol","released_at":"2020-03-12","snapshot_path":"knowledge/versions/tech-testing-library-dom/7.md","migration_url":"https://registry.npmjs.org/%40testing-library%2Fdom"},{"major":"8","status":"unknown","released_at":"2021-06-23"},{"major":"9","status":"unknown","released_at":"2023-02-16"},{"major":"10","status":"current","released_at":"2024-04-08"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Simple and complete DOM testing utilities that encourage good testing practices."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DOM Testing Library queries are commonly asserted on in Jest and Vitest test suites."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "DOM Testing Library underlies React component testing by querying the rendered DOM."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official testing-library/dom-testing-library LICENSE file states MIT license terms.", source_url: "https://raw.githubusercontent.com/testing-library/dom-testing-library/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official testing-library/dom-testing-library release v10.4.2 confirms version 10.4.2.", source_url: "https://github.com/testing-library/dom-testing-library/releases/tag/v10.4.2", source_tier: "tier1_official_primary", version_scope: "10.4.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official @testing-library/dom package.json manifest at HEAD lists the package name @testing-library/dom.", source_url: "https://raw.githubusercontent.com/testing-library/dom-testing-library/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official testing-library/dom-testing-library repository hosts the source code for @testing-library/dom."
    source_url: "https://github.com/testing-library/dom-testing-library"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official @testing-library/dom package.json manifest at HEAD lists picocolors 1.1.1 among its runtime dependencies."
    source_url: "https://raw.githubusercontent.com/testing-library/dom-testing-library/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official testing-library/dom-testing-library releases page publishes the 10.x release history."
    source_url: "https://github.com/testing-library/dom-testing-library/releases"
    source_tier: "tier1_official_primary"
    version_scope: "10.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@testing-library/dom"
  install_command: "npm install @testing-library/dom"
  module_formats: ["esm", "cjs"]
maintainer:
  name: testing-library-bot
  type: unknown
---

# @testing-library/dom

## Overview
Simple and complete DOM testing utilities that encourage good testing practices.

## When to use
- You are working on a npm project and need: Simple and complete DOM testing utilities that encourage good testing practices.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @testing-library/dom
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
- Latest stable recorded at creation: 10.4.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @testing-library/dom version 10.4.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@testing-library%2fdom | 2026-12-12 |
| `ev-002` | Demand evidence: 133,782,064 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@testing-library/dom | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
