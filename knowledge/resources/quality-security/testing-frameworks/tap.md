---
schema_version: "2.0.0"
id: "tech:tap"
record_revision: 2
kind: "library"
name: "node-tap"
aliases: ["tapjs", "node-tap-runner"]
summary: "node-tap (tap) is a Node.js test runner and assertion library built around the TAP format, with parallel execution, coverage, fixtures, snapshots, and mocking."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "javascript", "nodejs", "local-first", "ci-cd", "extensible"]
maintainer:
  name: "tap.js contributors"
  type: "community"
  url: "https://node-tap.org"
external_ids:
  github_repo: "tapjs/node-tap"
links:
  official_site: "https://node-tap.org"
  documentation: "https://node-tap.org/docs/"
  repository: "https://github.com/tapjs/node-tap"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/tapjs/node-tap/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js test runner (published as the tap npm package)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "tap v16+ is ESM-first with built-in coverage via c8-style instrumentation, tcompare matchers, and fixture/snapshot helpers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "21.8.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2011-10-05'
    - major: '1'
      status: eol
      released_at: '2015-05-07'
      snapshot_path: "knowledge/versions/tech-tap/1.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '2'
      status: eol
      released_at: '2015-09-27'
      snapshot_path: "knowledge/versions/tech-tap/2.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '3'
      status: eol
      released_at: '2015-12-30'
      snapshot_path: "knowledge/versions/tech-tap/3.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '4'
      status: eol
      released_at: '2015-12-31'
      snapshot_path: "knowledge/versions/tech-tap/4.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '5'
      status: eol
      released_at: '2016-01-04'
      snapshot_path: "knowledge/versions/tech-tap/5.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '6'
      status: eol
      released_at: '2016-07-01'
      snapshot_path: "knowledge/versions/tech-tap/6.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '7'
      status: eol
      released_at: '2016-08-27'
      snapshot_path: "knowledge/versions/tech-tap/7.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '8'
      status: eol
      released_at: '2016-10-25'
      snapshot_path: "knowledge/versions/tech-tap/8.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '9'
      status: eol
      released_at: '2017-01-08'
      snapshot_path: "knowledge/versions/tech-tap/9.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '10'
      status: eol
      released_at: '2017-01-28'
      snapshot_path: "knowledge/versions/tech-tap/10.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '11'
      status: eol
      released_at: '2017-11-26'
      snapshot_path: "knowledge/versions/tech-tap/11.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '12'
      status: eol
      released_at: '2018-05-17'
      snapshot_path: "knowledge/versions/tech-tap/12.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '13'
      status: eol
      released_at: '2019-04-26'
      snapshot_path: "knowledge/versions/tech-tap/13.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '14'
      status: eol
      released_at: '2019-05-18'
      snapshot_path: "knowledge/versions/tech-tap/14.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '15'
      status: eol
      released_at: '2021-03-31'
      snapshot_path: "knowledge/versions/tech-tap/15.md"
      migration_url: "https://registry.npmjs.org/tap"
    - major: '16'
      status: unknown
      released_at: '2022-03-05'
    - major: '18'
      status: unknown
      released_at: '2023-09-15'
    - major: '19'
      status: unknown
      released_at: '2024-05-21'
    - major: '20'
      status: unknown
      released_at: '2024-06-24'
    - major: '21'
      status: current
      released_at: '2024-07-08'
fit:
  use_when:
    - statement: "A Node.js project wants a TAP-producing runner with subtests, coverage, snapshots, and mocking in one dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "A browser/DOM-heavy suite where Jest/Vitest jsdom ecosystems or Playwright component testing fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Batteries-included runner with TAP output interoperable with other TAP consumers, balanced against parallel/coverage configuration complexity."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:mocha"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare tap's built-in coverage/assertions with Mocha plus separate assertion/coverage tools."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare tap TAP output and async subtests with Jest's ecosystem for Node suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nodejs"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "node-tap is a Node test runner (Node TAP); test suites using tap run on Node.js."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "workspace_read"]
  trust_notes: "tap runs Node code and may spawn child test processes; run untrusted repos only in isolated CI and pin versions."
evidence:
  - id: "ev-001"
    claim: "node-tap is released on GitHub under the MIT license."
    source_url: "https://github.com/tapjs/node-tap"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official tap documentation describes the TAP test runner, subtests, assertions, coverage, and configuration."
    source_url: "https://node-tap.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 21.8.0 confirmed via Official node-tap GitHub releases: 'tap@21.8.0' marked Latest (record repo URL redirects to tapjs/tapjs). (accessed 2026-12-12)."
    source_url: https://github.com/tapjs/node-tap/releases
    source_tier: tier1_official_primary
    version_scope: "21.8.0"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official tap GitHub releases page at the canonical tapjs/tapjs repository (tapjs/node-tap redirects there) publishes node-tap releases."
    source_url: "https://github.com/tapjs/tapjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tap GitHub tags page at the canonical tapjs/tapjs repository lists released tap version tags."
    source_url: "https://github.com/tapjs/tapjs/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official node-tap homepage presents Node TAP and describes Node-Tap features for doing things in Node."
    source_url: "https://node-tap.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable tap version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Coverage provider details (v8 vs babel/istanbul hooks) vary by major; verify the pinned major's docs."
spec:
  package_ecosystem: "npm"
  package_name: "tap"
  install_command: "npm install --save-dev tap"
  module_formats: ["esm", "cjs"]
---

# node-tap

## Overview
tap is a Node.js test runner built around TAP13 output. Tests call `t.test()` for nested subtests, assert with tcompare-backed matchers, and get parallel file execution, built-in coverage reporting, fixtures, snapshots, and mocking helpers without assembling separate assertion/coverage packages.

## When to use
- Node libraries/CLIs wanting TAP output for CI parsers plus coverage and snapshots in one tool.
- Suites already emitting/consuming TAP across languages.

## When to avoid
- Browser-first suites needing jsdom/component ecosystems (Jest/Vitest) or end-to-end browser drivers.
- Teams wanting Mocha's minimal core with hand-picked plugins.

## Installation and setup
Install tap as a dev dependency and add a test script:

```bash
npm install --save-dev tap
npx tap --version
```

## Configuration and usage
Write a subtest with matchers:

```javascript
import tap from 'tap';

tap.test('adds numbers', async (t) => {
  t.equal(2 + 3, 5);
  await t.test('nested', async (t) => {
    t.match({ ok: true }, { ok: true });
  });
});
t.coverageReport();
```

Run with `npx tap` (add `--coverage` per your pinned major's documented flags).

## Limitations and trade-offs
- Parallel execution and coverage instrumentation need care with shared state and child processes.
- TAP-first mental model differs from Jest/Mocha idioms; teams must learn subtest and tcompare semantics.

## Security and trust
- Tests execute Node code locally, and coverage may spawn subprocesses; isolate untrusted repos in CI.
- Pin tap and plugin versions; review npm updates like any dependency.

## Version notes
- tap majors change ESM/coverage internals; re-check flags and config keys (`tap.rc`, package.json `tap` key) on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | node-tap is released on GitHub under the MIT license. | https://github.com/tapjs/node-tap | 2026-12-11 |
| `ev-002` | Official tap documentation describes the TAP test runner, subtests, assertions, coverage, and configuration. | https://node-tap.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable tap version was not pinned in this entry; check npm/GitHub releases before pinning. Coverage provider details (v8 vs babel/istanbul hooks) vary by major; verify the pinned major's docs.
