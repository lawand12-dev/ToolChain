---
schema_version: "2.0.0"
id: "tech:testify"
record_revision: 1
kind: "library"
name: "testify (Go)"
aliases: ["stretchr/testify"]
summary: "testify is a Go testing toolkit that adds readable assertions, requirements, mocking, and suites on top of the standard library testing package."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["open-source", "go", "testing", "unit-testing", "local-first"]
maintainer:
  name: "testify Contributors"
  type: "community"
external_ids:
  github_repo: "stretchr/testify"
links:
  official_site: null
  documentation: "https://pkg.go.dev/github.com/stretchr/testify"
  repository: "https://github.com/stretchr/testify"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/stretchr/testify/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Adopt assert/require per package; reaching for testify/mock everywhere can hide simpler interface-based tests."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.12.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2026-08-17"
fit:
  use_when:
    - statement: "A Go codebase wants concise assertions, mock expectations, or suite setup beyond the standard testing package."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Pure standard-library style is mandated, or a full BDD/Gherkin workflow is required."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Readable failures and mocking speed up Go tests, but assert-vs-require and mock-heavy styles need team conventions."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "testify tests are ordinary Go tests run with go test."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go-testing"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Choose testify assertions/mocks over plain standard-library testing helpers."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["local_test_execution"]
  trust_notes: "Assertions and mocks run in-process with your tests; run untrusted Go modules in isolated CI sandboxes."
evidence:
  - id: "ev-001"
    claim: "testify is released on GitHub under the MIT license."
    source_url: "https://github.com/stretchr/testify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The testify Go package documentation describes the assert, require, mock, and suite subpackages."
    source_url: "https://pkg.go.dev/github.com/stretchr/testify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms stretchr/testify latest stable version 1.12.1 (accessed 2026-12-12)."
    source_url: https://github.com/stretchr/testify/releases/tag/v1.12.1
    source_tier: tier2_registry_advisory
    version_scope: "1.12.1"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:testify: versions.tracked_majors (source: https://proxy.golang.org/github.com/stretchr/testify/@v/list).'
    source_url: https://proxy.golang.org/github.com/stretchr/testify/@v/list
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable testify version was not pinned in this entry; check GitHub releases before pinning in go.mod."
  - "Whether a package should use assert, require, mock, or suite needs per-company or per-repository conventions."
spec:
  package_ecosystem: "go"
  package_name: "github.com/stretchr/testify"
  install_command: "go get github.com/stretchr/testify"
  module_formats: ["go_module"]
---

# testify (Go)

## Overview
testify layers assert/require assertion helpers, a mocking package (`mock`), and an optional suite runner on top of Go's standard `testing` package. `require` fails fast (stopping the test), while `assert` records the failure and continues.

## When to use
- Go unit tests that need readable equality/error assertions and clearer failure output than hand-written helpers.
- Codebases mocking interfaces with `mock` expectations instead of hand-written fakes.

## When to avoid
- Projects standardising on table-driven tests with only the standard library and no mocking needs.
- Acceptance/BDD workflows expressed in Gherkin; use a BDD tool instead.

## Installation and setup
Add testify to a Go module and tidy dependencies:

```bash
go get github.com/stretchr/testify
go mod tidy
```

## Configuration and usage
Use `assert` for soft checks and `require` for preconditions:

```go
package calc

import (
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestAdd(t *testing.T) {
	require.NotPanics(t, func() { _ = Add(2, 3) })
	assert.Equal(t, 5, Add(2, 3))
}
```

Run the tests with `go test ./...`.

## Limitations and trade-offs
- Mock-heavy tests can become coupled to call-count details rather than behaviour; prefer fakes for stable boundaries.
- Mixing assert and require inconsistently within one test makes failure semantics unclear.

## Security and trust
- Testify code runs as part of your test binaries; generated mocks execute whatever the fake implements.
- Pin testify in go.mod/go.sum and review upgrades like any dependency.

## Version notes
- testify releases are not pinned here; verify the version required by your Go toolchain before upgrading.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | testify is released on GitHub under the MIT license. | https://github.com/stretchr/testify | 2026-12-11 |
| `ev-002` | The testify Go package documentation describes the assert, require, mock, and suite subpackages. | https://pkg.go.dev/github.com/stretchr/testify | 2026-12-11 |

**Unknowns:** Exact latest stable testify version was not pinned in this entry; check GitHub releases before pinning in go.mod. Whether a package should use assert, require, mock, or suite needs per-company or per-repository conventions.
