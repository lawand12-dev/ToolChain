---
schema_version: 2.0.0
id: tech:vitest
record_revision: 3
kind: developer_tool
name: Vitest
aliases:
  - vite-test
  - vitest-dev
summary: Vite-native unit, integration, and component test runner with TypeScript out of the box and a Jest-compatible assertion API.
primary_category: quality-security
subcategory: testing-frameworks
tags:
  - open-source
  - testing
  - vite
  - typescript
  - javascript
  - cli-first
  - local-first
maintainer:
  name: Vitest Team
  type: community
  url: https://vitest.dev
external_ids:
  npm_package: vitest
  purl: pkg:npm/vitest
  github_repo: vitest-dev/vitest
  context7_id: /vitest-dev/vitest
links:
  official_site: https://vitest.dev
  documentation: https://vitest.dev/guide/
  repository: https://github.com/vitest-dev/vitest
  changelog: https://github.com/vitest-dev/vitest/releases
  security_advisories: https://github.com/vitest-dev/vitest/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-002
pricing:
  model: open_source_free
  summary: MIT-licensed open-source test runner.
  status: verified
  evidence_ids:
    - ev-002
platforms:
  - linux
  - macos
  - windows
  - browser
languages:
  - TypeScript
  - JavaScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained alongside Vite.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 5.1.2
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-09-03"}]
  lts: null
fit:
  use_when:
    - statement: Your project uses TypeScript, ESM, or Vite and wants fast watch-mode execution without separate Babel/ts-jest transforms.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your codebase depends heavily on legacy Jest CommonJS custom transforms or Angular TestBed coupling.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Shares Vite's transform pipeline, which simplifies Vite apps but can introduce version coupling during major Vite upgrades.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:nextjs
    relation: works_with
    source_version_range: '>=2'
    target_version_range: '>=14'
    conditions: Covers unit and synchronous component tests; async Server Components need E2E tests.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:vite
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Vitest is built on Vite and reuses Vite config, plugins, and transforms for tests.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:react
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Vitest tests React components in jsdom or browser mode with React Testing Library.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:chai
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:es-module-lexer
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:why-is-node-running
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
    - local_test_execution
  trust_notes: Executes test code locally in Node or browser worker pools; isolate untrusted fixtures in CI.
evidence:
  - id: ev-001
    claim: Official guide confirms Vite-native execution, inline TypeScript support, and Jest-compatible API.
    source_url: https://vitest.dev/guide/
    source_tier: tier1_official_primary
    version_scope: 3.x
    observed_at: '2026-12-01'
  - id: ev-002
    claim: Vitest repository is MIT licensed.
    source_url: https://github.com/vitest-dev/vitest/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official Vitest features guide documents the Vite-native test experience, watch mode, mocking, and coverage.
    source_url: https://vitest.dev/guide/features.html
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: '2026-12-11'
  - id: ev-004
    claim: Official Vitest configuration reference documents config options for test inclusion, environment, and reporters.
    source_url: https://vitest.dev/config/
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: '2026-12-11'
  - id: ev-005
    claim: "Official Vitest GitHub release v5.0.0 published 2026-09-03; releases page marks v5.1.2 Latest (25 Nov 2026), confirming tracked major 5."
    source_url: https://github.com/vitest-dev/vitest/releases/tag/v5.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-006
    claim: "Official Vitest GitHub release v5.0.0 published 2026-09-03; releases page marks v5.1.2 Latest (25 Nov 2026), confirming tracked major 5."
    source_url: https://github.com/vitest-dev/vitest/releases/tag/v5.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-13'
  - id: ev-007
    claim: "vitest@5.1.2 (official vitest-dev/vitest packages/vitest/package.json at tag v5.1.2; catalog: resolved in root pnpm-workspace.yaml) depends on chai ^6.3.0."
    source_url: https://github.com/vitest-dev/vitest/blob/v5.1.2/pnpm-workspace.yaml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: "vitest@5.1.2 (official vitest-dev/vitest packages/vitest/package.json at tag v5.1.2) depends on es-module-lexer ^2.3.2."
    source_url: https://github.com/vitest-dev/vitest/blob/v5.1.2/packages/vitest/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "vitest@5.1.2 (official vitest-dev/vitest packages/vitest/package.json at tag v5.1.2; catalog: resolved in root pnpm-workspace.yaml) depends on magic-string ^1.4.5."
    source_url: https://github.com/vitest-dev/vitest/blob/v5.1.2/pnpm-workspace.yaml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: "vitest@5.1.2 (official vitest-dev/vitest packages/vitest/package.json at tag v5.1.2) depends on picomatch ^4.0.7."
    source_url: https://github.com/vitest-dev/vitest/blob/v5.1.2/packages/vitest/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: "vitest@5.1.2 (official vitest-dev/vitest packages/vitest/package.json at tag v5.1.2) depends on why-is-node-running 3.2.1."
    source_url: https://github.com/vitest-dev/vitest/blob/v5.1.2/packages/vitest/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Long-term browser-mode stabilization details across all CI providers require re-verification per minor release.
spec:
  interface: cli
  install_methods:
    - npm
    - pnpm
    - yarn
    - bun
  primary_workflows:
    - unit_testing
    - integration_testing
    - snapshot_testing
    - coverage
  config_files:
    - vitest.config.ts
    - vite.config.ts
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Vitest

## Overview
Vitest is a fast unit and integration test runner built on Vite's module transform pipeline, offering native TypeScript and ESM execution alongside a Jest-compatible `describe`/`it`/`expect` API.

## When to use
- TypeScript/ESM and Vite projects needing instant HMR-powered watch mode and V8/Istanbul coverage.

## When to avoid
- Legacy Jest suites tightly coupled to custom CommonJS transforms or frameworks requiring dedicated test harnesses.

## Installation and setup
```bash
npm install -D vitest @vitest/coverage-v8
```

## Configuration and usage
```bash
npx vitest run
npx vitest run --coverage
```

## Limitations and trade-offs
- Tracks Vite major release boundaries; verify peer Vite version when upgrading.

## Security and trust
- Runs arbitrary project test code in local worker processes; treat third-party test repos as untrusted code.

## Version notes
- Supports Node.js 18+ and V8 coverage providers across `3.x` and newer majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vite-native, TypeScript, Jest API | Vitest Guide | 2026-12-01 |
| `ev-002` | MIT license | Vitest GitHub LICENSE | 2026-12-01 |
| `ev-003` | Vite-native testing features | Vitest features guide | 2026-12-11 |
| `ev-004` | Test configuration reference | Vitest config docs | 2026-12-11 |

**Unknowns:** Browser-mode CI stability across non-Chromium drivers requires per-release verification.
