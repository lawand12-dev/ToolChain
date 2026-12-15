---
schema_version: "2.0.0"
id: "tech:go-testing"
record_revision: 2
kind: "library"
name: "Go standard testing"
aliases: ["package testing", "go test"]
summary: "Go standard library testing package providing test functions, benchmarks, examples, and fuzzing, driven by the built-in `go test` command with no external dependency."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "go", "testing", "unit-testing", "cli-first", "local-first"]
maintainer:
  name: "Go Team"
  type: "community"
  url: "https://go.dev"
external_ids:
  github_repo: "golang/go"
links:
  official_site: "https://go.dev"
  documentation: "https://go.dev/doc/tutorial/add-a-test"
  repository: https://github.com/golang/go
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Part of Go, distributed under the BSD-style Go license."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Built into every Go toolchain; `go test` discovers Test, Benchmark, Example, and Fuzz functions by naming convention."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.26.12
  lts: null
  tracked_majors:
  - major: "1"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "A Go module needs unit tests, benchmarks, examples, or fuzz targets without adding any test dependency."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need rich mock generation or BDD assertions built in; third-party helpers can be layered on deliberately."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-dependency simplicity and toolchain integration, at the cost of a spartan assertion API compared with xUnit frameworks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The testing package ships with the Go toolchain and is run by `go test`."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:testify"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Testify provides assertions and suites that run under the standard go test command."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "go test commands run as steps in GitHub Actions workflows for Go projects."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Compiles and runs test binaries locally; keep test-only dependencies reviewed like production code."
evidence:
  - id: "ev-001"
    claim: "The Go repository containing the standard testing package is distributed under the BSD-style Go license."
    source_url: "https://github.com/golang/go/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Go tutorial explains adding a test function and running it with go test."
    source_url: "https://go.dev/doc/tutorial/add-a-test"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official golang/go repository contains the Go toolchain source including the standard testing package."
    source_url: "https://github.com/golang/go"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Go downloads page lists go1.26.12 among current Go releases."
    source_url: "https://go.dev/dl/"
    source_tier: "tier1_official_primary"
    version_scope: "1.26.12"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Go version was not pinned in this entry; check go.dev releases before pinning a toolchain."
  - "Newer testing additions (for example synctest helpers) vary by Go release and need per-version verification."
spec:
  package_ecosystem: "go"
  package_name: "testing"
  install_command: "go test ./... (std-lib, nothing to install)"
  module_formats: ["go_module"]
---

# Go standard testing

## Overview
The standard `testing` package is Go's built-in test framework shipped with the toolchain. Files ending in `_test.go` define `TestXxx`, `BenchmarkXxx`, `ExampleXxx`, and fuzz functions that the `go test` command discovers, compiles, and runs.

## When to use
- Any Go module needing unit tests, benchmarks, examples, or fuzzing with zero added dependencies.
- CI pipelines that already invoke the Go toolchain and want `go test ./...` as the gate.

## When to avoid
- Suites that want built-in mocks or fluent assertion DSLs; add testify or gomock intentionally if needed.
- Testing compiled behaviours that require external services; use integration/acceptance tests with explicit setup.

## Installation and setup
Nothing to install: `testing` is part of the standard library that ships with Go. Confirm the toolchain and run the suite:

```bash
go version
go test ./... (std-lib, nothing to install)
```

## Configuration and usage
Add a `_test.go` file next to the code under test:

```go
package calc

import "testing"

func TestAdd(t *testing.T) {
  if got := Add(2, 3); got != 5 {
    t.Fatalf("Add(2, 3) = %d, want 5", got)
  }
}
```

```bash
go test ./... -run TestAdd -v
```

## Limitations and trade-offs
- Assertions are hand-rolled (`t.Fatalf`, `t.Errorf`); large suites may adopt helpers for readability.
- Test binaries compile the package under test, so heavy dependencies slow test builds.

## Security and trust
- `go test` compiles and executes your test code locally; sandbox untrusted repositories in CI.
- Review test-only third-party imports in go.mod like production dependencies.

## Version notes
- Testing features arrive with Go releases; versions are not pinned here, so check the Go release notes for your toolchain.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Go repository containing the standard testing package is distributed under the BSD-style Go license. | https://github.com/golang/go/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Go tutorial explains adding a test function and running it with go test. | https://go.dev/doc/tutorial/add-a-test | 2026-12-11 |

**Unknowns:** Exact latest stable Go version was not pinned in this entry; check go.dev releases before pinning a toolchain. Newer testing additions (for example synctest helpers) vary by Go release and need per-version verification.
