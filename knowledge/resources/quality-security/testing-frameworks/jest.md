---
schema_version: 2.0.0
id: tech:jest
record_revision: 1
kind: developer_tool
name: Jest
aliases:
  - jestjs
summary: OpenJS Foundation JavaScript and TypeScript testing framework with isolated test sandboxes, built-in mocking, snapshot testing, and coverage reporting.
primary_category: quality-security
subcategory: testing-frameworks
tags:
  - open-source
  - testing
  - javascript
  - typescript
  - cli-first
  - local-first
maintainer:
  name: OpenJS Foundation / Jest Team
  type: foundation
  url: https://jestjs.io
external_ids:
  context7_id: /jestjs/jest
  npm_package: jest
  purl: pkg:npm/jest
  github_repo: jestjs/jest
links:
  official_site: https://jestjs.io
  documentation: https://jestjs.io/docs/getting-started
  repository: https://github.com/jestjs/jest
  changelog: https://github.com/jestjs/jest/releases
  security_advisories: https://github.com/jestjs/jest/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: open_source_free
  summary: MIT-licensed open-source testing framework.
  status: verified
  evidence_ids:
    - ev-002
platforms:
  - linux
  - macos
  - windows
languages:
  - JavaScript
  - TypeScript
software_status:
  state: active
  replaced_by: null
  note: Jest 30.x is the active stable line hosted by the OpenJS Foundation.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 30.5.2
  lts: null
  tracked_majors:
    - major: '30'
      status: current
      released_at: '2025-06-04'
      eol_at: null
      snapshot_path: null
      migration_url: https://jestjs.io/docs/upgrading-to-jest30
fit:
  use_when:
    - statement: Your JavaScript, React Native, or legacy CommonJS/Babel codebase relies on Jest's mature ecosystem of custom matchers, transformers, and JSDOM presets.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You are starting a greenfield Vite + ESM + TypeScript project where sharing Vite's transform pipeline via Vitest avoids duplicate Babel/ts-jest setup.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Per-file VM module isolation prevents cross-test global leakage but adds startup memory and latency overhead compared to Vite-native runners.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:vitest
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Compare Jest's standalone CommonJS/React Native maturity against Vitest's native Vite and ESM speed.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:react
    relation: works_with
    source_version_range: '>=29'
    target_version_range: '>=18'
    conditions: Pair with React Testing Library and jest-environment-jsdom for component unit tests.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:nodejs
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Jest runs on Node.js and uses Node-based transforms for JavaScript and TypeScript tests.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - local_test_execution
  trust_notes: Executes arbitrary test code in Node worker processes; isolate untrusted repositories in CI sandboxes.
evidence:
  - id: ev-001
    claim: Official Jest versions and documentation confirm Jest 30.5.x stable line, built-in mocking, snapshots, and coverage.
    source_url: https://jestjs.io/versions
    source_tier: tier1_official_primary
    version_scope: 30.x
    observed_at: '2026-12-02'
  - id: ev-002
    claim: Jest repository is MIT licensed under OpenJS Foundation governance.
    source_url: https://github.com/jestjs/jest/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-02'
  - id: ev-003
    claim: Official Jest getting-started documentation explains installing Jest and writing a first test.
    source_url: https://jestjs.io/docs/getting-started
    source_tier: tier1_official_primary
    version_scope: 30.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official Jest configuration documentation catalogs configuration options for test discovery and execution.
    source_url: https://jestjs.io/docs/configuration
    source_tier: tier1_official_primary
    version_scope: 30.x
    observed_at: '2026-12-11'
unknowns:
  - Native Node ESM support (`--experimental-vm-modules`) remains experimental in Node.js and requires verification per target runtime.
spec:
  interface: cli
  install_methods:
    - npm
    - pnpm
    - yarn
    - bun
  primary_workflows:
    - unit_testing
    - snapshot_testing
    - mocking
    - coverage
  config_files:
    - jest.config.ts
    - jest.config.js
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Jest

## overview
Jest is an MIT-licensed JavaScript and TypeScript testing framework maintained under the OpenJS Foundation. It bundles a test runner, assertion library, module mocking system, snapshot testing, and V8/Istanbul coverage reporting.

## when-to-use
Use Jest when maintaining established Node.js, React, Expo, or React Native test suites that rely on Jest transforms, custom matchers, or strict per-file VM module isolation.

## when-to-avoid
Avoid Jest for greenfield Vite + ESM + TypeScript apps where Vitest reuses your Vite configuration without maintaining separate Babel or `ts-jest` transforms.

## installation-and-setup
Install with `npm install --save-dev jest` (plus `@types/jest` and a TypeScript transformer such as `@swc/jest` or `ts-jest` if needed).

## configuration-and-usage
Configure test environments (`node` or `jsdom`), module path mappers, and coverage thresholds in `jest.config.ts`. Run `npx jest --watch` locally or `npx jest --ci --coverage` in CI.

## limitations-and-trade-offs
Per-file VM sandboxing provides strong isolation at the cost of higher memory consumption and slower startup on large ESM codebases compared to Vite-native runners.

## security-and-trust
Jest executes project and test code directly on the host machine. Keep `jest` and `jest-environment-jsdom` patched and run untrusted pull requests inside isolated CI containers.

## version-notes
Jest 30 (`30.5.2`) drops older Node.js releases, tightens default glob/matcher behavior, and reduces package memory footprint compared to Jest 29.

## sources-and-unknowns
Primary sources: `https://jestjs.io/versions`, `https://jestjs.io/docs/getting-started`, and `https://github.com/jestjs/jest`. Unknowns: ESM VM module flag ergonomics across upcoming Node.js major releases.

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-003` | Installing Jest and first test | Jest getting started | 2026-12-11 |
| `ev-004` | Configuration options catalog | Jest configuration docs | 2026-12-11 |
