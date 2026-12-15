---
schema_version: "2.0.0"
id: "tech:deno-test"
record_revision: 2
kind: "library"
name: "Deno test runner"
aliases: ["deno test"]
summary: "Deno test is Deno's built-in test runner that discovers *_test files, runs unit/integration tests with permissions, coverage, and reporting without a separate test framework install."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "typescript", "javascript", "testing", "unit-testing", "cli-first", "local-first"]
maintainer: {"name": "Deno", "type": "company", "url": "https://deno.com"}
links:
  official_site: "https://deno.com"
  documentation: "https://docs.deno.com/"
  repository: "https://github.com/denoland/deno"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source runtime from Deno; the test runner ships built in (repository shared with tech:deno).", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Built into Deno: *_test.ts/js discovery, Deno.test steps, permissions flags, coverage/lint/check integration, and JSON reporters per version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.9.9
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Deno TypeScript/JavaScript projects wanting unit/integration tests with explicit permission flags and no test-framework dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Node/npm-centric suites needing Jest/Vitest ecosystems and Node test-runner semantics that Deno does not emulate in the pinned version."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Secure-by-default permissions model and zero install, at the cost of Deno-specific APIs/assertion libraries (@std) instead of the Jest ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:deno", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "deno test ships inside the Deno runtime and enforces Deno permissions/module rules while testing.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:vitest", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Compare Deno's built-in permission-aware runner with Vitest's Vite/Node-ecosystem testing for JS/TS suites.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:jest", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Jest is the mainstream JavaScript test runner; deno test instead runs inside Deno with its permission model.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Deno test executes tests under explicitly granted permissions; keep --allow flags minimal in CI and run untrusted repositories only in isolated sandboxes."
evidence:
  - {"id": "ev-001", "claim": "The Deno repository containing the test runner is distributed under the MIT license; repository link omitted here because tech:deno already uses it.", "source_url": "https://github.com/denoland/deno", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Deno documentation describes the deno test command, --allow permissions, and test discovery.", "source_url": "https://docs.deno.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official denoland/deno release v2.9.9 confirms Deno latest stable version 2.9.9."
    source_url: "https://github.com/denoland/deno/releases/tag/v2.9.9"
    source_tier: "tier1_official_primary"
    version_scope: "2.9.9"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Deno version was not pinned in this entry; check deno.com/GitHub releases before pinning."
  - "@std/assert and @std/testing APIs evolve separately from the built-in runner; pin JSR dependencies for assertions."
spec:
  package_ecosystem: "Deno (built-in)"
  package_name: "built-in deno test runner"
  install_command: "deno test (built-in, nothing to install)"
  module_formats: ["esm"]
---

# Deno test runner

## Overview
Deno test is the test runner built into Deno. It discovers files matching test naming patterns, executes `Deno.test` suites (including nested steps, sanitizers, and ignore/only modes), and runs them under Deno's explicit permission flags with built-in coverage, type-checking, and reporter options for local and CI workflows.

## When to use
- Deno TypeScript/JavaScript projects wanting unit/integration tests with explicit permission flags and no test-framework dependency.
- Deno services/libraries/modules wanting tests that run with least-privilege permissions and no framework install.

## When to avoid
- Node/npm-centric suites needing Jest/Vitest ecosystems and Node test-runner semantics that Deno does not emulate in the pinned version.
- Cross-runtime suites standardised on Jest/Vitest features (plugins, browser mode) that Deno test does not provide in the pinned version.

## Installation and setup
Nothing to install beyond Deno itself; verify and run:

```bash
deno --version
deno test
```

Pin the Deno version in CI (setup-deno, Docker image, or deno release pins) and pass only the --allow permissions your tests actually need.

## Configuration and usage
Define tests with Deno.test and standard assertions:

```typescript
import { assertEquals } from "jsr:@std/assert";

Deno.test("adds numbers", () => {
  assertEquals(1 + 1, 2);
});
```

Run with explicit flags in CI, e.g. deno test --allow-read --coverage=coverage; add --check/--doc where your pinned Deno workflow uses them.

## Limitations and trade-offs
- Secure-by-default permissions model and zero install, at the cost of Deno-specific APIs/assertion libraries (@std) instead of the Jest ecosystem.
- Assertions come from @std (or your own helpers), so suites porting Jest matchers must adapt; permission-denied failures are intentional noise until flags are scoped.

## Security and trust
- Deno test executes tests under explicitly granted permissions; keep --allow flags minimal in CI and run untrusted repositories only in isolated sandboxes.
- Deno's default-deny permissions reduce test-code risk, but granted --allow-all in CI removes that protection; sandbox untrusted code regardless.

## Version notes
- Deno test flags/reporters ride Deno releases and @std versions move separately; pin both and re-run permission/coverage modes on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Deno repository containing the test runner is distributed under the MIT license; repository link omitted here because tech:deno already uses it. | https://github.com/denoland/deno | 2026-12-11 |
| `ev-002` | Official Deno documentation describes the deno test command, --allow permissions, and test discovery. | https://docs.deno.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Deno version was not pinned in this entry; check deno.com/GitHub releases before pinning. @std/assert and @std/testing APIs evolve separately from the built-in runner; pin JSR dependencies for assertions.
