---
schema_version: "2.0.0"
id: "tech:jasmine"
record_revision: 2
kind: "library"
name: "Jasmine"
aliases: ["jasmine-core"]
summary: "Jasmine is a behaviour-driven JavaScript testing framework providing describe/it specs, expectations, spies/mocks, and standalone or Node/browser runners without DOM dependencies."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "testing", "unit-testing", "javascript", "ci-cd", "local-first"]
maintainer:
  name: "Jasmine contributors"
  type: "community"
  url: "https://jasmine.github.io"
external_ids:
  github_repo: "jasmine/jasmine"
links:
  official_site: "https://jasmine.github.io"
  documentation: "https://jasmine.github.io/pages/docs_home.html"
  repository: "https://github.com/jasmine/jasmine"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/jasmine/jasmine/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JavaScript testing framework (jasmine-core npm package)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Framework-agnostic core (jasmine-core) with separate Node (jasmine) and browser boot/standalone runners."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.0.1"
  lts: null
  tracked_majors:
    - major: '2'
      status: eol
      released_at: '2014-01-24'
    - major: '3'
      status: eol
      released_at: '2018-02-06'
      snapshot_path: "knowledge/versions/tech-jasmine/3.md"
      migration_url: "https://registry.npmjs.org/jasmine-core"
    - major: '4'
      status: unknown
      released_at: '2022-01-01'
    - major: '5'
      status: unknown
      released_at: '2023-05-13'
    - major: '6'
      status: unknown
      released_at: '2026-01-17'
    - major: '7'
      status: current
      released_at: '2026-08-15'
fit:
  use_when:
    - statement: "Existing AngularJS-era or framework-agnostic JS suites already written in Jasmine specs/spies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New suites standardising on Jest/Vitest where the integrated runner, transforms, and snapshot ecosystem are the default."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "No bundled test runner transforms, DOM environment, or snapshot engine; Jest/Vitest supply those out of the box."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:jest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Jasmine describe/it specs and spies with Jest's integrated runner/mocks for JS unit tests."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:mocha"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Jasmine's bundled assertions/spies with Mocha's assertion-library-agnostic runner model."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vitest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both test JavaScript code with describe and it style specs; Jasmine bundles expectations and spies while Vitest integrates with Vite pipelines."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution", "browser_execution", "workspace_read"]
  trust_notes: "Jasmine specs execute JS locally/in-browser; pin jasmine-core versions and treat test helpers as code."
evidence:
  - id: "ev-001"
    claim: "Jasmine (jasmine-core) is released on GitHub under the MIT license."
    source_url: "https://github.com/jasmine/jasmine"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Jasmine documentation describes describe/it specs, expectations, spies, and browser/Node runners."
    source_url: "https://jasmine.github.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official jasmine/jasmine release v7.0.1 confirms latest stable version 7.0.1."
    source_url: https://github.com/jasmine/jasmine/releases/tag/v7.0.1
    source_tier: tier1_official_primary
    version_scope: "7.0.1"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Official jasmine/jasmine releases page publishes the 7.x release history used for tracked majors.'
    source_url: https://github.com/jasmine/jasmine/releases
    source_tier: tier1_official_primary
    version_scope: 7.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official Jasmine documentation covers specs, expectations, and test runners.'
    source_url: https://jasmine.github.io/pages/docs_home.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable Jasmine version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "jasmine-core, jasmine (Node), and jasmine-browser-runner versions move independently; pin the matching trio."
spec:
  package_ecosystem: "npm"
  package_name: "jasmine-core"
  install_command: "npm install --save-dev jasmine-core"
  module_formats: ["cjs", "esm"]
---

# Jasmine

## Overview
Jasmine is a behaviour-driven development (BDD) test framework for JavaScript. Suites use `describe`/`it` blocks, `expect` matchers, asynchronous `done`/promise support, and spies (`spyOn`, `createSpy`) for mocks, runnable in browsers, Node, or embedded environments without requiring a DOM.

## When to use
- Existing AngularJS-era or framework-agnostic JS suites already written in Jasmine specs/spies.
- Embedded/browser test harnesses needing a standalone runner with no bundler assumptions.

## When to avoid
- New suites standardising on Jest/Vitest where the integrated runner, transforms, and snapshot ecosystem are the default.
- End-to-end browser automation; Jasmine is a unit/spec runner, not a webdriver/driver harness.

## Installation and setup
Install the core package (plus the Node or browser runner for your environment):

```bash
npm install --save-dev jasmine-core
npm install --save-dev jasmine   # Node runner
```

## Configuration and usage
Write a spec with expectations and a spy:

```javascript
describe('Calculator', () => {
  it('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('spies on collaborators', () => {
    const svc = { save: () => {} };
    spyOn(svc, 'save');
    svc.save();
    expect(svc.save).toHaveBeenCalled();
  });
});
```

Boot via the Node CLI (`npx jasmine`) or the browser standalone page; load spec helpers in `spec/support/jasmine.json` (`helpers`/`spec_files`) per project.

## Limitations and trade-offs
- No bundled test runner transforms, DOM environment, or snapshot engine; Jest/Vitest supply those out of the box.
- Async styles span callbacks, promises, and async/await; mixing them in one suite invites flaky `done` handling.

## Security and trust
- Specs run project JavaScript locally; run untrusted repos only in isolated CI.
- Browser standalone pages can load remote scripts if misconfigured; keep test pages self-hosted and pinned.

## Version notes
- Jasmine majors change boot/runner packages and async defaults; pin core and runner versions together.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jasmine (jasmine-core) is released on GitHub under the MIT license. | https://github.com/jasmine/jasmine | 2026-12-11 |
| `ev-002` | Official Jasmine documentation describes describe/it specs, expectations, spies, and browser/Node runners. | https://jasmine.github.io | 2026-12-11 |

**Unknowns:** Exact latest stable Jasmine version was not pinned in this entry; check npm/GitHub releases before pinning. jasmine-core, jasmine (Node), and jasmine-browser-runner versions move independently; pin the matching trio.
