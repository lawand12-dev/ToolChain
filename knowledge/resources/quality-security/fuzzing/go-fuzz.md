---
schema_version: "2.0.0"
id: "tech:go-fuzz"
record_revision: 2
kind: "developer_tool"
name: "go-fuzz"
aliases: ["dvyukov-go-fuzz"]
summary: "go-fuzz is the original coverage-guided fuzzing tool for Go programs that mutates inputs against fuzz functions before Go's native fuzzing arrived."
primary_category: "quality-security"
subcategory: "fuzzing"
tags: ["open-source", "security", "testing", "go", "cli-first", "local-first", "debugging"]
maintainer:
  name: "Dmitry Vyukov"
  type: "individual"
  url: "https://github.com/dvyukov/go-fuzz"
external_ids:
  github_repo: "dvyukov/go-fuzz"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/dvyukov/go-fuzz"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: []
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states Apache-2.0 license; no price stated."
  status: "unknown"
  evidence_ids: []
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Go"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Original pre-native Go fuzzer; modern Go has built-in fuzzing (go test -fuzz), so check current maintenance status before adopting."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Legacy Go codebases already structured around go-fuzz Fuzz functions need continued coverage-guided Go fuzzing runs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "New Go projects that can use the toolchain's native fuzzing (go test -fuzz) instead of the external go-fuzz tool."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Established Go fuzz workflow for legacy targets, balanced against superseded-by-native-fuzzing status and unpinned licensing in this entry."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "go-fuzz targets are Go packages instrumented and run with the Go toolchain."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:libfuzzer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are coverage-guided fuzzing engines; go-fuzz mutates inputs against Go packages while libFuzzer links in-process targets in native code."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Run on test builds, not production binaries: go-fuzz mutates inputs against your own Go packages locally; fuzz only code you own or are authorised to test, in a sandbox."
evidence:
  - id: "ev-001"
    claim: "The dvyukov/go-fuzz GitHub repository is the go-fuzz coverage-guided fuzzer for Go programs."
    source_url: "https://github.com/dvyukov/go-fuzz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The go-fuzz repository documents writing Fuzz functions and running go-fuzz to mutate inputs against Go code."
    source_url: "https://github.com/dvyukov/go-fuzz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms dvyukov/go-fuzz license Apache-2.0 (accessed 2026-12-12)."
    source_url: https://github.com/dvyukov/go-fuzz/releases/latest
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Official pricing page states: Repo About/Resources states Apache-2.0 license; no price stated. (accessed 2026-12-12)."
    source_url: https://github.com/dvyukov/go-fuzz
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "go-fuzz license was not evidenced in this entry (no SPDX claimed); verify the repository LICENSE before redistributing or vendoring it."
  - "Original go-fuzz versus modern Go native fuzzing: Go 1.18+ has built-in `go test -fuzz`; whether the external tool is still maintained for new projects was not verified here."
  - "Exact latest go-fuzz version was not pinned; check the repository before pinning."
spec:
  interface: "cli"
  install_methods: ["go_install", "git_clone"]
  primary_workflows: ["coverage_guided_fuzzing", "crash_triage", "corpus_management"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# go-fuzz
## Overview
go-fuzz, by Dmitry Vyukov, is the original coverage-guided fuzzing tool for Go. You write a `Fuzz(data []byte) int` function for your package, and go-fuzz mutates seed inputs against it, keeping inputs that increase coverage and reporting crashes. It predates — and is now largely superseded by — Go's native fuzzing support.
## When to use
- Legacy Go packages already built around go-fuzz targets and corpora.
- Reproducing historical fuzz findings generated with the original tool.
## When to avoid
- New Go projects: prefer native fuzzing (`go test -fuzz=FuzzX`) in the Go toolchain instead.
- Production Go binaries: never fuzz shipped artifacts directly.
## Installation and setup
Install the command from the official repository:

```bash
go install github.com/dvyukov/go-fuzz/cmd/go-fuzz@latest
```
## Configuration and usage
Write a fuzz function in your package, register it, and run go-fuzz:

```go
package mypkg

func Fuzz(data []byte) int {
	// Feed data to the own-code parser under test here.
	return 0
}
```

```bash
go-fuzz -bin=./mypkg.test -func=Fuzz
```

For new code, the native equivalent is `go test -run=FuzzX -fuzz=FuzzX` in a `_test.go` file.
## Limitations and trade-offs
- The external tool is largely superseded by native Go fuzzing; maintenance status for new adoption is uncertain (see unknowns).
- Licensing was not evidenced in this entry, so vendoring/redistribution needs a repository LICENSE check first.
## Security and trust
- Run on test builds, not production binaries: go-fuzz executes mutated inputs against your own packages, so sandbox runs and cap resources.
- Fuzz only Go code you own or are authorised to test; treat corpora and crashers as sensitive test data.
## Version notes
- go-fuzz has no version pinned in this entry; releases/commits track the upstream repository.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current state on the official repository before pinning in CI.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dvyukov/go-fuzz GitHub repository is the go-fuzz coverage-guided fuzzer for Go programs. | https://github.com/dvyukov/go-fuzz | 2026-12-11 |
| `ev-002` | The go-fuzz repository documents writing Fuzz functions and running go-fuzz to mutate inputs against Go code. | https://github.com/dvyukov/go-fuzz | 2026-12-11 |

**Unknowns:** go-fuzz license was not evidenced in this entry (no SPDX claimed); verify the repository LICENSE before redistributing or vendoring it. Original go-fuzz versus modern Go native fuzzing: Go 1.18+ has built-in `go test -fuzz`; whether the external tool is still maintained for new projects was not verified here. Exact latest go-fuzz version was not pinned; check the repository before pinning.
