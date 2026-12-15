---
schema_version: "2.0.0"
id: tech:jest-axe
record_revision: 2
kind: library
name: jest-axe
aliases: []
summary: "Jest matcher that runs axe-core accessibility checks on rendered HTML or components in jsdom tests and fails tests on reported violations."
primary_category: quality-security
subcategory: accessibility-testing
tags: [open-source, accessibility, testing, javascript, frontend, unit-testing]
maintainer:
  name: Nick Colley
  type: individual
  url: https://github.com/NickColley
external_ids:
  github_repo: NickColley/jest-axe
  npm_package: jest-axe
links:
  official_site: null
  documentation: https://github.com/NickColley/jest-axe/blob/HEAD/README.md
  repository: https://github.com/NickColley/jest-axe
  changelog: https://github.com/NickColley/jest-axe/blob/main/CHANGELOG.md
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "MIT-licensed open-source Jest matcher; Jest and axe-core are separate open-source dependencies."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [linux, macos, windows, browser]
languages: [JavaScript]
software_status:
  state: active
  replaced_by: null
  note: "Dev-dependency Jest matcher; README installs jest, jest-axe, and jest-environment-jsdom together."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "11.0.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2018-02-12'
    - major: '2'
      status: eol
      released_at: '2018-02-13'
      snapshot_path: "knowledge/versions/tech-jest-axe/2.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '3'
      status: eol
      released_at: '2018-05-28'
      snapshot_path: "knowledge/versions/tech-jest-axe/3.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '4'
      status: eol
      released_at: '2020-09-02'
      snapshot_path: "knowledge/versions/tech-jest-axe/4.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '5'
      status: eol
      released_at: '2021-06-02'
      snapshot_path: "knowledge/versions/tech-jest-axe/5.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '6'
      status: eol
      released_at: '2022-03-07'
      snapshot_path: "knowledge/versions/tech-jest-axe/6.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '7'
      status: eol
      released_at: '2022-11-02'
      snapshot_path: "knowledge/versions/tech-jest-axe/7.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '8'
      status: eol
      released_at: '2023-07-10'
      snapshot_path: "knowledge/versions/tech-jest-axe/8.md"
      migration_url: "https://registry.npmjs.org/jest-axe"
    - major: '9'
      status: unknown
      released_at: '2024-06-07'
    - major: '10'
      status: unknown
      released_at: '2025-03-03'
    - major: '11'
      status: current
      released_at: '2026-07-26'
fit:
  use_when:
  - statement: A Jest team wants component or rendered-HTML accessibility assertions that fail CI on axe-core violations.
    evidence_ids: ["ev-002"]
  - statement: You test React, Vue, or Angular components in jsdom and need violations from passing markup/container HTML to expect() matchers.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need color-contrast checks in jsdom; the README states they do not work in JSDOM and are turned off in jest-axe.
    evidence_ids: ["ev-002"]
  - statement: You need a guarantee that built software is accessible; automated checks also miss barriers requiring assistive-technology and user testing.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Familiar Jest matchers over axe-core results, balanced against jsdom limits (no color contrast) and automation covering only part of accessibility.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:axe-core
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: jest-axe wraps axe-core checks behind Jest matchers such as toHaveNoViolations for use in unit tests.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:pa11y
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Compare jest-axe in-test Jest matchers with Pa11y CLI auditing of served pages for overlapping automated accessibility checks.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:jest
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: jest-axe is a Jest matcher, so it requires Jest with a jsdom test environment.
  status: conditional
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: [local_test_execution]
  trust_notes: "jest-axe runs axe-core in your Jest/jsdom test context; pin versions and treat violations as signals requiring manual assistive-technology verification."
evidence:
- id: ev-001
  claim: NickColley/jest-axe is licensed under MIT per the repository LICENSE.txt file.
  source_url: https://raw.githubusercontent.com/NickColley/jest-axe/main/LICENSE.txt
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: jest-axe README describes a custom Jest matcher for axe, installed via npm install --save-dev jest jest-axe jest-environment-jsdom, with color-contrast checks off in JSDOM.
  source_url: https://github.com/NickColley/jest-axe/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: The jest-axe GitHub repository presents itself as a custom Jest matcher for axe for testing accessibility, under the MIT license.
  source_url: https://github.com/NickColley/jest-axe
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-004
  claim: "Official NickColley/jest-axe release v11.0.0 confirms latest stable version 11.0.0."
  source_url: https://github.com/NickColley/jest-axe/releases/tag/v11.0.0
  source_tier: tier1_official_primary
  version_scope: "11.0.0"
  observed_at: '2026-12-15'
- id: ev-005
  claim: 'Official NickColley/jest-axe releases page lists 11.x releases with their publication dates.'
  source_url: https://github.com/NickColley/jest-axe/releases
  source_tier: tier1_official_primary
  version_scope: 11.x
  observed_at: '2026-12-15'
unknowns:
- TypeScript types come from the community @types/jest-axe package per the README; its maintenance status was not pinned here.
- Browser-mode coverage beyond jsdom (for example real-browser color contrast) was not pinned here.
spec:
  package_ecosystem: npm
  package_name: jest-axe
  install_command: npm install --save-dev jest jest-axe jest-environment-jsdom
  module_formats: [cjs]
  runtime_requirements: "Node.js with Jest and jest-environment-jsdom"
  tree_shakeable: null
  typescript_types: definitely_typed
  zero_dependencies: null
---

# jest-axe

## Overview
jest-axe is a custom Jest matcher for axe-core accessibility testing. Tests render HTML or a component container, pass it to `axe()`, and assert `toHaveNoViolations()` so accessibility violations fail the Jest run like any other assertion. It is designed for jsdom-based unit tests of React, Vue, Angular, and plain HTML output.

## When to use
- A Jest team wants component or rendered-HTML accessibility assertions that fail CI on axe-core violations.
- You test React, Vue, or Angular components in jsdom and need violations from passing markup/container HTML to expect() matchers.

## When to avoid
- You need color-contrast checks in jsdom; the README states they do not work in JSDOM and are turned off in jest-axe.
- You need a guarantee that built software is accessible; automated checks also miss barriers requiring assistive-technology and user testing.

## Installation and setup
Install jest-axe as a dev dependency alongside Jest and the jsdom environment:

```bash
npm install --save-dev jest jest-axe jest-environment-jsdom
```

## Configuration and usage
Extend expect once, then assert on rendered output:

```js
const { axe, toHaveNoViolations } = require('jest-axe')
expect.extend(toHaveNoViolations)

it('has no violations', async () => {
  const results = await axe('<img alt="Example" src="#"/>')
  expect(results).toHaveNoViolations()
})
```

## Limitations and trade-offs
- Familiar Jest matchers over axe-core results, balanced against jsdom limits (no color contrast) and automation covering only part of accessibility.
- Isolated components can trip landmark (`region`) rules; the README shows disabling that rule via `configureAxe` for component tests.

## Security and trust
- jest-axe runs axe-core in your Jest/jsdom test context; pin versions and avoid injecting untrusted builds into test setups.
- Test output can include page HTML/selectors; scrub before sharing publicly.

## Version notes
- Latest stable recorded as `11.0.0` from the GitHub releases page on 2026-12-12; pin the dev-dependency version and diff new-rule findings on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | NickColley/jest-axe is licensed under MIT per the repository LICENSE.txt file. | https://raw.githubusercontent.com/NickColley/jest-axe/main/LICENSE.txt | 2026-12-12 |
| `ev-002` | jest-axe README describes a custom Jest matcher for axe, installed via npm install --save-dev jest jest-axe jest-environment-jsdom, with color-contrast checks off in JSDOM. | https://github.com/NickColley/jest-axe/blob/main/README.md | 2026-12-12 |
| `ev-003` | The jest-axe GitHub repository presents itself as a custom Jest matcher for axe for testing accessibility, under the MIT license. | https://github.com/NickColley/jest-axe | 2026-12-12 |
| `ev-004` | GitHub latest release confirms NickColley/jest-axe latest stable version 11.0.0 (accessed 2026-12-12). | https://github.com/NickColley/jest-axe/releases/tag/v11.0.0 | 2026-12-12 |

**Unknowns:** TypeScript types come from the community @types/jest-axe package per the README; its maintenance status was not pinned here. Browser-mode coverage beyond jsdom (for example real-browser color contrast) was not pinned here.
