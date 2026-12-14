---
schema_version: "2.0.0"
id: "tech:qunit"
record_revision: 1
kind: "library"
name: "QUnit"
aliases: ["qunitjs"]
summary: "QUnit is a JavaScript unit testing framework originally from the jQuery project, providing module/test/assert APIs runnable in browsers or Node for legacy and library codebases."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "javascript", "browser-automation", "ci-cd"]
maintainer:
  name: "QUnit contributors"
  type: "community"
  url: "https://qunitjs.com"
external_ids:
  github_repo: "qunitjs/qunit"
links:
  official_site: "https://qunitjs.com"
  documentation: "https://qunitjs.com/intro/"
  repository: "https://github.com/qunitjs/qunit"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/qunitjs/qunit/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JavaScript unit testing framework by the QUnit project."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Maintenance-oriented: still shipped with jQuery-era stacks, while new JS suites usually adopt Jest/Vitest; verify release cadence before adopting."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2011-11-07'
    - major: '1'
      status: eol
      released_at: '2017-03-10'
      snapshot_path: "knowledge/versions/tech-qunit/1.md"
      migration_url: "https://registry.npmjs.org/qunit"
    - major: '2'
      status: unknown
      released_at: '2017-11-06'
    - major: '3'
      status: current
      released_at: '2026-09-27'
fit:
  use_when:
    - statement: "Maintaining existing jQuery/QUnit suites that must keep passing in place."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New greenfield JS suites where Jest/Vitest (or Jasmine) offer maintained runners, transforms, and ecosystem tooling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Release cadence and runner ecosystem trail Jest/Vitest; new features land there first."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:jest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare QUnit module/assert APIs with Jest for new JavaScript unit suites."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:mocha"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare QUnit's bundled assertions/browser runner with Mocha plus an assertion library."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "browser_execution", "workspace_read"]
  trust_notes: "QUnit tests execute JS locally/in-browser; pin versions and run untrusted suites only in isolated CI."
evidence:
  - id: "ev-001"
    claim: "QUnit is released on GitHub under the MIT license."
    source_url: "https://github.com/qunitjs/qunit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official QUnit documentation describes the module/test/assert API and browser/Node execution."
    source_url: "https://qunitjs.com/intro/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms qunitjs/qunit latest stable version 3.0.0 (accessed 2026-12-12)."
    source_url: https://github.com/qunitjs/qunit/releases/tag/3.0.0
    source_tier: tier2_registry_advisory
    version_scope: "3.0.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:qunit: versions.tracked_majors (source: https://registry.npmjs.org/qunit).'
    source_url: https://registry.npmjs.org/qunit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:qunit: npm registry dependencies of qunit@3.0.0: 12.1.0 (source: https://registry.npmjs.org/qunit).'
    source_url: https://registry.npmjs.org/qunit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/qunit). npm time: major 0 last published 2017-03-10; major 3 first published 2024-07-12; zero publishes since || npm time: major 1 last published…'
    source_url: https://registry.npmjs.org/qunit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable QUnit version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Current maintenance cadence and Node/browser runner support were not pinned here; verify the pinned major."
spec:
  package_ecosystem: "npm"
  package_name: "qunit"
  install_command: "npm install --save-dev qunit"
  module_formats: ["cjs", "esm"]
---

# QUnit

## Overview
QUnit is a JavaScript unit testing framework created for jQuery and still used by jQuery-ecosystem projects. Tests are grouped in modules with `test`/`QUnit.test` callbacks receiving an `assert` object (`equal`, `ok`, `expect`), runnable in a browser test page or headless via Node/CLI runners.

## When to use
- Maintaining existing jQuery/QUnit suites that must keep passing in place.
- Small browser libraries wanting a tiny assertion runner with no build step.

## When to avoid
- New greenfield JS suites where Jest/Vitest (or Jasmine) offer maintained runners, transforms, and ecosystem tooling.
- End-to-end browser automation; pair QUnit with Playwright/Cypress for E2E instead.

## Installation and setup
Install QUnit locally and load it in your test page or CLI runner:

```bash
npm install --save-dev qunit
```

## Configuration and usage
Write a module test with the assert object:

```javascript
QUnit.module('Calculator');

QUnit.test('adds numbers', (assert) => {
  assert.expect(1);
  assert.equal(add(2, 3), 5, '2 + 3 equals 5');
});
```

Open the HTML test page in a browser or drive it headless in CI; use `QUnit.config` settings (e.g. `requireExpects`) to keep assertions explicit.

## Limitations and trade-offs
- Release cadence and runner ecosystem trail Jest/Vitest; new features land there first.
- DOM/browser-centric defaults make pure-Node library testing less ergonomic than modern runners.

## Security and trust
- Test pages execute project JS in the browser; run untrusted suites only in isolated CI/browsers.
- Pin QUnit versions and avoid loading QUnit from CDNs in CI without integrity checks.

## Version notes
- QUnit majors change assert APIs and Node adapter requirements; verify the pinned major's runner before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | QUnit is released on GitHub under the MIT license. | https://github.com/qunitjs/qunit | 2026-12-11 |
| `ev-002` | Official QUnit documentation describes the module/test/assert API and browser/Node execution. | https://qunitjs.com/intro/ | 2026-12-11 |

**Unknowns:** Exact latest stable QUnit version was not pinned in this entry; check npm/GitHub releases before pinning. Current maintenance cadence and Node/browser runner support were not pinned here; verify the pinned major.
