---
schema_version: "2.0.0"
id: "tech:go-modules"
record_revision: 1
kind: "runtime_toolchain"
name: "Go Modules"
aliases: []
summary: "Dependency management system built into Go recording module requirements in go.mod files and resolving versions reproducibly for builds."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["package-manager", "go", "open-source", "cross-platform"]
maintainer: {name: "Go Authors (Google)", type: "company", url: "https://go.dev/"}
links:
  official_site: "https://go.dev/ref/mod"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed as part of the Go distribution.", status: "verified", evidence_ids: ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Go Modules have been the default Go dependency mode since Go 1.16."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.27.0", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You build Go applications and need reproducible module dependencies declared in go.mod and go.sum."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You maintain pre-module GOPATH-era Go code, or build languages other than Go."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated, reproducible module resolution versus Go-only scope and module-path conventions."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:go", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Go Modules are the dependency system integrated into the Go toolchain itself.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cargo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Go Modules play the same manifest-and-lockfile role for Go that Cargo plays for Rust.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "go commands download and build module code locally; review new dependencies and verify go.sum entries before adopting them."}
evidence:
  - {"id": "ev-001", "claim": "The golang/go repository LICENSE states the Go source distribution, including module support, is under the BSD 3-Clause license.", "source_url": "https://github.com/golang/go/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Go module reference documentation describes go.mod files and module version resolution for Go builds.", "source_url": "https://go.dev/ref/mod", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:go-modules: versions.latest_stable (source: https://go.dev/doc/devel/release).'
    source_url: https://go.dev/doc/devel/release
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "The exact Go toolchain version your project builds with was not recorded; check go.dev for your release."
  - "Which external Go module dependencies your project requires was not recorded."
spec:
  role: "package_manager"
  target_languages: ["Go"]
  install_methods: ["bundled_with_go"]
  lockfile_formats: ["go.mod", "go.sum"]
  supported_specs: ["Go modules", "Semantic versioning"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Go Modules

## Overview
Go Modules are the dependency management system built into the Go toolchain. A go.mod file declares the module path, Go version, and dependencies, while go.sum records cryptographic checksums so builds are reproducible. The go command resolves, downloads, and verifies modules, replacing the earlier GOPATH mode for virtually all modern Go projects.

## When to use
- You build Go applications and need reproducible module dependencies declared in go.mod and go.sum.

## When to avoid
- You maintain pre-module GOPATH-era Go code, or build languages other than Go.

## Installation and setup
Go Modules ship with the Go toolchain; initialise a module and verify:
```bash
go version
go mod init example.com/hello
go mod tidy
```

## Configuration and usage
A minimal go.mod manifest:
```toml
module example.com/hello

go 1.22

require example.com/dep v1.0.0
```

## Limitations and trade-offs
- Go Modules apply only to Go projects; polyglot repos need separate package tooling per language.
- Module paths and major-version suffixes (/v2) constrain how dependencies are declared.
- Integrated, reproducible module resolution versus Go-only scope and module-path conventions.

## Security and trust
- go commands download and build module code locally; review new dependencies and verify go.sum entries before adopting them.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Go Modules have been default since Go 1.16; the go directive pins a compatible language version.
- Run go mod tidy and commit go.mod and go.sum together for reproducible builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The golang/go repository LICENSE states the Go source distribution, including module support, is under the BSD 3-Clause license. | github.com/golang/go/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Go module reference documentation describes go.mod files and module version resolution for Go builds. | go.dev/ref/mod | 2026-12-11 |

**Unknowns:** The exact Go toolchain version your project builds with was not recorded; check go.dev for your release. Which external Go module dependencies your project requires was not recorded.
