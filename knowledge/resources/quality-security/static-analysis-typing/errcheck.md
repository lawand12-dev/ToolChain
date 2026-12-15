---
schema_version: "2.0.0"
id: "tech:errcheck"
record_revision: 2
kind: "developer_tool"
name: "errcheck"
aliases: ["errcheck-go"]
summary: "errcheck is a Go static checker that finds unchecked returned errors in Go code, run standalone or via golangci-lint with blank/dot/import exclusions configured by flags."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "go", "linting", "cli-first", "ci-cd", "local-first", "code-review"]
maintainer: {"name": "errcheck contributors", "type": "community", "url": "https://github.com/kisielk/errcheck"}
external_ids:
  github_repo: "kisielk/errcheck"
links:
  official_site: null
  documentation: "https://github.com/kisielk/errcheck/blob/HEAD/README.md"
  repository: "https://github.com/kisielk/errcheck"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/kisielk/errcheck/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Go checker installed with the Go toolchain module tooling.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Targets one bug class: return values (especially errors) that callers never check, with -blank/-ignore flags for intentional patterns."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.30.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-03-06"
fit:
  use_when:
    - statement: "Go codebases that want unchecked-error failures in golangci-lint/CI without enabling a large analyzer suite."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "General Go linting questions (style, simplification, security); errcheck sees only unchecked returns, so pair it with fuller analyzers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Pinpoint, low-noise checks for a notorious Go bug class, at the cost of false-positive tuning for intentional blank assignments."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:golangci-lint", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "golangci-lint bundles errcheck as one of its linters for unified Go CI gates.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gosec", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pair errcheck's unchecked-error gate with gosec's Go security checks in the same static-analysis stage.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:staticcheck", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pair the errcheck unchecked-error gate with Staticcheck Go analysis in the same CI lint stage.", "status": "conditional", "evidence_ids": ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "errcheck statically analyses Go source locally without executing it; pin the version in CI and review exclusion lists so real unchecked errors are not waived away."
evidence:
  - {"id": "ev-001", "claim": "errcheck is released on GitHub under the MIT license.", "source_url": "https://github.com/kisielk/errcheck", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official errcheck documentation describes unchecked-error detection, flags, and golangci-lint integration.", "source_url": "https://github.com/kisielk/errcheck", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Official kisielk/errcheck release v1.30.0 confirms latest stable version 1.30.0.","source_url":"https://github.com/kisielk/errcheck/releases/tag/v1.30.0","source_tier":"tier1_official_primary","version_scope":"1.30.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official kisielk/errcheck releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/kisielk/errcheck/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable errcheck version was not pinned in this entry; check GitHub releases before pinning."
  - "Default exclusions and flag names evolve; verify -blank/-ignore behaviour for the pinned version."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release"]
  primary_workflows: ["unchecked_error_checking", "ci_lint_gate"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# errcheck

## Overview
errcheck is a focused Go vet-style checker: it inspects call expressions and reports returned values — above all `error` returns — that the caller discards, including `_ = f()` patterns unless explicitly allowed. It runs standalone or as a golangci-lint component, with flags to allow blank assignments, ignore packages/functions, and exclude known-safe calls.

## When to use
- Go codebases that want unchecked-error failures in golangci-lint/CI without enabling a large analyzer suite.
- Go services/libraries where swallowed errors are a review finding and CI should fail on new unchecked returns.

## When to avoid
- General Go linting questions (style, simplification, security); errcheck sees only unchecked returns, so pair it with fuller analyzers.
- Replacing a full Go analyzer suite; errcheck says nothing about style, performance, or security issues in checked code.

## Installation and setup
Install errcheck pinned with the Go toolchain:

```bash
go install github.com/kisielk/errcheck@latest
errcheck ./...
```

Prefer a pinned version (replace latest with an exact release in CI) and generate the same exclusion list locally and in pipelines.

## Configuration and usage
Tune intentional discards explicitly instead of disabling the checker:

```text
# Patterns per pinned errcheck flags (verify names in its README)
# -blank            report blank (_) assignments too
# -ignore <regex>   packages/patterns whose returns are safe to discard
```

Commit the exclusion list with reasons; broad ignores silently re-open the bug class errcheck exists to catch.

## Limitations and trade-offs
- Pinpoint, low-noise checks for a notorious Go bug class, at the cost of false-positive tuning for intentional blank assignments.
- Static checking cannot tell whether an unchecked error was a considered decision; teams must curate exceptions or noise returns.

## Security and trust
- errcheck statically analyses Go source locally without executing it; pin the version in CI and review exclusion lists so real unchecked errors are not waived away.
- errcheck parses Go source locally; the main trust work is keeping analyzer versions pinned and exclusions reviewed like code.

## Version notes
- errcheck releases adjust default exclusions; pin tool and golangci-lint versions together and diff new findings on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | errcheck is released on GitHub under the MIT license. | https://github.com/kisielk/errcheck | 2026-12-11 |
| `ev-002` | Official errcheck documentation describes unchecked-error detection, flags, and golangci-lint integration. | https://github.com/kisielk/errcheck | 2026-12-11 |

**Unknowns:** Exact latest stable errcheck version was not pinned in this entry; check GitHub releases before pinning. Default exclusions and flag names evolve; verify -blank/-ignore behaviour for the pinned version.
