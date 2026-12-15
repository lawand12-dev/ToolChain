---
schema_version: "2.0.0"
id: "tech:bun-test"
record_revision: 2
kind: "library"
name: "Bun test runner"
aliases: ["bun test", "bun:test"]
summary: "Bun test is Bun's built-in test runner with a Jest-compatible API (test/expect, mock, snapshots) that runs TypeScript/JavaScript tests natively for fast local and CI feedback."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "javascript", "typescript", "testing", "unit-testing", "cli-first", "local-first"]
maintainer: {"name": "Oven", "type": "company", "url": "https://oven.sh"}
links:
  official_site: "https://bun.sh"
  documentation: "https://bun.sh/docs/cli/test"
  repository: "https://github.com/oven-sh/bun"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source runtime from Oven; the test runner ships built in (repository shared with tech:bun).", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Built into Bun: discovers *.test.* files, Jest-like globals or bun:test imports, mocks/spies, snapshots, coverage options per pinned Bun version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.4.5"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Bun-based TS/JS projects wanting unit tests with no separate framework install and Jest-compatible test/expect APIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Node-specific test features/environments Bun does not emulate in the pinned version, and browser/DOM-heavy suites without a DOM shim plan."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-install speed and native TypeScript execution, at the cost of Bun-runtime lock-in and Jest-API subset differences across Bun releases."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bun", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Bun test ships inside the Bun runtime and runs with Bun's module/native TypeScript support.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:vitest", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Bun test's built-in Jest-compatible runner with Vitest's Vite-integrated testing for JS/TS suites.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:jest", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Official Bun test documentation describes Jest compatibility, so Bun test runs Jest-compatible tests.", "status": "verified", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Bun test executes test code with Bun runtime privileges locally; run untrusted repositories only in isolated CI and pin the Bun version beside package installs."
evidence:
  - {"id": "ev-001", "claim": "The Bun repository containing the test runner is distributed under the MIT license; repository link omitted here because tech:bun already uses it.", "source_url": "https://github.com/oven-sh/bun", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Bun documentation describes the built-in test runner command, bun:test APIs, and Jest compatibility.", "source_url": "https://bun.sh/docs/cli/test", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.4.5 confirmed via Official oven-sh/bun GitHub latest release tag bun-v1.4.5. Bun test is Bun's built-in runner and shares the Bun release version (no separate test-runner numbering). (accessed 2026-12-12).", "source_url": "https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5", "source_tier": "tier1_official_primary", "version_scope": "1.4.5", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Bun version was not pinned in this entry; check bun.sh/GitHub releases before pinning."
  - "Jest API compatibility surface varies by Bun release; verify globals/mocks/snapshot behaviour for the pinned version."
spec:
  package_ecosystem: "Bun (built-in)"
  package_name: "bun:test"
  install_command: "bun test (built-in, nothing to install)"
  module_formats: ["esm", "cjs"]
---

# Bun test runner

## Overview
Bun test is the test runner built into the Bun runtime. It discovers `*.test.*` files, runs TypeScript/JavaScript tests natively without transpilation setup, and provides a Jest-compatible surface (`test`, `expect`, `mock`, snapshots, lifecycle hooks) via globals or explicit `bun:test` imports, with watch/coverage modes for local and CI use.

## When to use
- Bun-based TS/JS projects wanting unit tests with no separate framework install and Jest-compatible test/expect APIs.
- Bun projects and migrated JS/TS suites wanting fast unit tests in the same binary that runs the app.

## When to avoid
- Node-specific test features/environments Bun does not emulate in the pinned version, and browser/DOM-heavy suites without a DOM shim plan.
- Suites depending on Node-only APIs, Jest plugins, or DOM environments the pinned Bun version does not support without extra setup.

## Installation and setup
Nothing to install beyond Bun itself; verify and run:

```bash
bun --version
bun test
```

Pin the Bun version in CI (setup-bun action, Docker image, or mise/asdf) so runner semantics match local runs.

## Configuration and usage
Write tests with bun:test imports or Jest-like globals:

```typescript
import { test, expect } from "bun:test";

test("adds numbers", () => {
  expect(1 + 1).toBe(2);
});
```

Configure timeouts, coverage, and test-file patterns in bunfig.toml/package.json per pinned Bun docs; keep Node-only jest.config assumptions out of Bun suites.

## Limitations and trade-offs
- Zero-install speed and native TypeScript execution, at the cost of Bun-runtime lock-in and Jest-API subset differences across Bun releases.
- API parity with Jest/Vitest is a subset that shifts per Bun release; exotic matchers, fake timers, and environment setup need per-version verification.

## Security and trust
- Bun test executes test code with Bun runtime privileges locally; run untrusted repositories only in isolated CI and pin the Bun version beside package installs.
- Tests run with full local Bun privileges; sandbox untrusted repos in CI and review bunfig/package scripts before execution.

## Version notes
- Bun test features ride Bun releases (frequent); pin Bun and re-run the suite on upgrade, diffing failures before adopting new runner flags.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Bun repository containing the test runner is distributed under the MIT license; repository link omitted here because tech:bun already uses it. | https://github.com/oven-sh/bun | 2026-12-11 |
| `ev-002` | Official Bun documentation describes the built-in test runner command, bun:test APIs, and Jest compatibility. | https://bun.sh/docs/cli/test | 2026-12-11 |

**Unknowns:** Exact latest stable Bun version was not pinned in this entry; check bun.sh/GitHub releases before pinning. Jest API compatibility surface varies by Bun release; verify globals/mocks/snapshot behaviour for the pinned version.
