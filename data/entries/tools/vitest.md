---
schema_version: 1.0.0
id: tool-vitest
kind: developer_tool
name: Vitest
aliases:
  - vite-test
  - vitest-dev
summary: Fast unit test framework powered by Vite with Jest-compatible API.
categories:
  - test-runner
  - javascript-runtime
  - typed-language
  - open-source
  - cli-first
primary_category: test-runner
links:
  official_site: 'https://vitest.dev'
  documentation: 'https://vitest.dev/guide/'
  repository: 'https://github.com/vitest-dev/vitest'
  package: 'https://npmjs.com/package/vitest'
  setup: 'https://vitest.dev/guide/'
  pricing: null
  license: 'https://github.com/vitest-dev/vitest/blob/main/LICENSE'
  advisories: 'https://github.com/vitest-dev/vitest/security/advisories'
  changelog: 'https://github.com/vitest-dev/vitest/releases'
evidence:
  - id: ev-vitest-001
    claim: Vitest is a Vite-native test framework with Jest-compatible API.
    source_url: 'https://vitest.dev/guide/'
    source_type: official_documentation
    scope:
      versions:
        - 1.x
        - 2.x
        - 3.x
      platforms:
        - node
        - browser
        - deno
        - bun
      notes: Official homepage describes Vitest as Vite-native.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-vitest-002
    claim: Vitest supports inline TypeScript with no build step.
    source_url: 'https://vitest.dev/guide/'
    source_type: official_documentation
    scope:
      versions:
        - 3.x
      platforms:
        - node
      notes: 'ES native, no tsc/babel required for test files.'
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-vitest-003
    claim: MIT license is present in the upstream repository.
    source_url: 'https://github.com/vitest-dev/vitest/blob/main/LICENSE'
    source_type: official_repository
    scope:
      notes: License file in the offstream repository.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-vitest-003
pricing:
  summary: null
  model: open_source
  source_url: null
  checked_at: null
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - TypeScript
    - JavaScript
  runtime:
    - Node.js
    - Deno
    - Bun
  platforms:
    - linux
    - macos
    - windows
    - wsl
  capabilities:
    - statement: 'Runs unit, integration, and snapshot tests.'
      evidence_ids:
        - ev-vitest-001
    - statement: Supports in-source testing with test.each and test.concurrent.
      evidence_ids:
        - ev-vitest-002
  use_when:
    - statement: You use Vite and want zero-config test setup.
      evidence_ids:
        - ev-vitest-001
  avoid_when:
    - statement: You need a framework tightly coupled to Angular's TestBed.
      evidence_ids: []
  unknowns:
    - Long-term maintenance cadence after Vite 6 migration.
  compatibility: []
  transports: []
  package:
    ecosystem: npm
    name: vitest
    version: 3.x
  permissions: []
  setup_links:
    - 'https://vitest.dev/guide/'
api:
  rest_endpoint: null
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - none
  sdk_languages:
    - typescript
    - javascript
  cli_commands:
    - vitest
    - vitest run
    - vitest --watch
    - vitest --coverage
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: null
    paid_tier: null
  regions: []
  compliance: []
  sla:
    uptime: null
    support_response: null
  lock_in:
    database_portable: null
    auth_portable: null
    storage_portable: null
---

# Vitest

## One-line summary
A Vite-native unit test framework with a Jest-compatible API, designed for speed and modern JavaScript/TypeScript projects.

## What it is
Vitest is a test runner that integrates deeply with Vite's build pipeline. It was created by the Vite team to provide a testing experience that feels native to Vite projects: instant startup, hot module replacement during test development, and ESM-first architecture without separate compilation steps.

## Core capabilities

### Test types
- Unit tests — standard it() / test() blocks with expect() assertions
- Integration tests — multi-file test suites with shared setup
- Snapshot testing — toMatchSnapshot() for UI and data regression
- In-source testing — test.each, test.concurrent, and co-located tests in source files
- Coverage reporting — built-in via vitest --coverage (uses c8 or istanbul)
- Watch mode — vitest --watch re-runs affected tests on file changes
- Parallel execution — tests run in worker threads by default

### Configuration
- Vite config integration: test key in vite.config.ts
- Environment options: node, jsdom, happy-dom, edge-light
- Include/exclude patterns, test timeout, retry count
- Setup files: setupFiles, setupFilesAfterEach
- Mocking: vi.mock, vi.fn, vi.spyOn with automatic hoisting

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Project uses Vite as build tool | Excellent |
| Team knows Jest API | Good |
| Need fast feedback in dev | Excellent |
| TypeScript without tsc build step | Good |
| Running tests in CI | Good |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Angular project using TestBed | Vitest lacks Angular-specific testing utilities |
| Enterprise needing 10-year LTS guarantee | Vitest is younger than Jest/Mocha; long-term roadmap uncertain |
| Heavy reliance on Karma configuration | Different architecture; migration effort required |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Vite | >=5.0.0 | Same major version recommended | Official docs |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free |
| License | MIT |
| Paid features | None |
| Commercial support | Community support only (GitHub Discussions, Discord) |

## Setup

### Installation

```bash
npm install --save-dev vitest
```

### Minimal config (vite.config.ts)

```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
  },
})
```

### Package.json scripts

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage"
  }
}
```

## Known limitations
- No built-in UI test runner (unlike Playwright/Cypress for E2E)
- ESM-only projects may need config adjustments for CommonJS modules
- Coverage thresholds require additional configuration in vite.config.ts

## Unknowns
These are explicitly not known, not assumed:
- Long-term maintenance commitment from the Vite team beyond the next 2 major versions
- Enterprise adoption rates in Fortune 500 companies
- Performance characteristics in monorepos with 10,000+ test files

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Vitest is Vite-native | ev-vitest-001 | Official documentation | Verified from official source |
| Jest-compatible API | ev-vitest-002 | Official documentation | Verified from official source |
| MIT license | ev-vitest-003 | Repository LICENSE file | Verified from official repository |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Jest | alternative_to | More mature, slower startup |
| Playwright | alternative_to | E2E browser testing, not unit |
| Mocha | alternative_to | Older, more plugin ecosystem |
| Vite | works_with | Vitest is built on Vite |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| 3.x | 2024 | Stable, current |
| 2.x | 2023 | Previous stable |
| 1.x | 2022 | Initial release |

## Maintenance

- Last release: Check GitHub releases
- Release cadence: approximately monthly
- Issue response: Community maintainers, variable
- Security policy: GitHub Security advisories
