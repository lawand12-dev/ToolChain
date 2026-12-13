---
schema_version: "2.0.0"
id: "tech:ava"
record_revision: 1
kind: "library"
name: "AVA"
aliases: ["avajs"]
summary: "Node.js test runner favouring simplicity and concurrency: tests run concurrently by default with isolated workers, timeouts, and a minimal assertion API."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "javascript", "typescript", "testing", "unit-testing", "nodejs", "cli-first", "local-first"]
maintainer:
  name: "AVA Contributors"
  type: "community"
  url: "https://avajs.dev"
external_ids:
  github_repo: "avajs/ava"
  npm_package: "ava"
links:
  official_site: "https://avajs.dev"
  documentation: "https://github.com/avajs/ava/blob/main/docs/03-assertions.md"
  repository: "https://github.com/avajs/ava"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/avajs/ava/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js test runner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "Node.js"]
software_status:
  state: "active"
  replaced_by: null
  note: "Concurrent-by-default runner; tests in a file run concurrently and each file gets a fresh worker."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "8.6.0"
  lts: null
  tracked_majors: [{"major": "8", "status": "current", "released_at": "2026-04-27"}]
fit:
  use_when:
    - statement: "A Node.js project wants fast concurrent unit tests with a deliberately small API and no configuration file."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your suite depends on Jest-specific transforms, fake timers, or snapshot ecosystems, or you need browser-mode component tests."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimalism and concurrency keep suites fast, but fewer built-in features (mocking, snapshots) can mean extra libraries."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "AVA runs on Node.js and discovers test files by convention."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vitest"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare AVA's minimal concurrent runner against Vitest's Vite-native transform pipeline."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:acorn-walk
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ansi-styles
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:emittery
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:figures
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:globby
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:p-map
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:write-file-atomic
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Runs test code in Node worker processes; isolate untrusted repositories in CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "AVA is released on GitHub under the MIT license."
    source_url: "https://github.com/avajs/ava/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation describes AVA assertions, providing a test function, and running tests with the ava CLI."
    source_url: "https://avajs.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "npm registry confirms ava latest stable version 8.6.0 (accessed 2026-12-12)."
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: "8.6.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Tracked majors (8) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:acorn for tech:ava: npm registry dependencies of ava@8.6.0: ^8.19.0 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:acorn-walk for tech:ava: npm registry dependencies of ava@8.6.0: ^8.3.5 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:ansi-styles for tech:ava: npm registry dependencies of ava@8.6.0: ^7.0.0 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:ava: npm registry dependencies of ava@8.6.0: ^6.0.1 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:ava: npm registry dependencies of ava@8.6.0: ^4.4.3 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:emittery for tech:ava: npm registry dependencies of ava@8.6.0: ^2.2.0 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:figures for tech:ava: npm registry dependencies of ava@8.6.0: ^6.1.0 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:globby for tech:ava: npm registry dependencies of ava@8.6.0: ^16.2.4 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:p-map for tech:ava: npm registry dependencies of ava@8.6.0: ^7.1.1 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:ava: npm registry dependencies of ava@8.6.0: ^4.0.7 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:write-file-atomic for tech:ava: npm registry dependencies of ava@8.6.0: ^7.0.1 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:ava: npm registry dependencies of ava@8.6.0: ^18.2.0 (source: https://registry.npmjs.org/ava).'
    source_url: https://registry.npmjs.org/ava
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable AVA version was not pinned in this entry; check avajs.dev releases before pinning."
  - "Long-term feature parity expectations versus Jest/Vitest ecosystems need per-project evaluation."
spec:
  package_ecosystem: "npm"
  package_name: "ava"
  install_command: "npm install --save-dev ava"
  module_formats: ["esm"]
---

# AVA

## Overview
AVA is a Node.js test runner that runs tests concurrently by default, isolating each test file in its own worker process. Its API centers on a single `test` function and a small assertion surface (`t.is`, `t.deepEqual`, `t.true`), favouring simplicity over feature breadth.

## When to use
- Node.js libraries and CLIs wanting simple, fast, concurrent unit tests with almost no configuration.
- Teams that prefer writing explicit assertions over adopting a large framework surface.

## When to avoid
- Suites needing Jest-style module mocking, fake timers, environments, or snapshot tooling out of the box.
- Browser/DOM component tests, where Vitest browser mode or Playwright fits better.

## Installation and setup
Install AVA as a dev dependency:

```bash
npm install --save-dev ava
npx ava --version
```

## Configuration and usage
Create a test file (`test.js` by default) and run AVA:

```javascript
import test from 'ava';

test('adds numbers', (t) => {
  t.is(2 + 3, 5);
});
```

```bash
npx ava
```

## Limitations and trade-offs
- No built-in mocking or DOM environment; add libraries such as sinon or jsdom only where needed.
- Concurrent execution requires tests to be independent; shared mutable state causes flaky failures.

## Security and trust
- AVA executes test code locally in Node; run untrusted repos in isolated CI.
- Pin AVA in package-lock.json like other dev dependencies.

## Version notes
- Release versions are not pinned in this entry; verify the current AVA line at avajs.dev before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | AVA is released on GitHub under the MIT license. | https://github.com/avajs/ava/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation describes AVA assertions, providing a test function, and running tests with the ava CLI. | https://avajs.dev/ | 2026-12-11 |

**Unknowns:** Exact latest stable AVA version was not pinned in this entry; check avajs.dev releases before pinning. Long-term feature parity expectations versus Jest/Vitest ecosystems need per-project evaluation.
