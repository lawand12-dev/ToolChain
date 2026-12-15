---
schema_version: "2.0.0"
id: "tech:staticcheck"
record_revision: 2
kind: "developer_tool"
name: "staticcheck"
aliases: ["staticcheck-go"]
summary: "staticcheck is a suite of Go static analyzers (bugs, simplification, performance, style) that reports diagnostics with suggested fixes and integrates with editors, CI, and golangci-lint."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "go", "linting", "cli-first", "ci-cd", "local-first", "code-review"]
maintainer: {"name": "staticcheck contributors", "type": "community", "url": "https://staticcheck.io"}
external_ids:
  github_repo: "dominikh/go-tools"
links:
  official_site: "https://staticcheck.io"
  documentation: "https://staticcheck.io/docs/"
  repository: "https://github.com/dominikh/go-tools"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/dominikh/go-tools/security/advisories"
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source Go analyzer suite distributed via Go module tooling and releases.", "status": "verified", "evidence_ids": ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "U1000 unused-code, S/ST/QF style and simplification, SA bug checks with quickfixes; configurable per package via staticcheck.conf."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.2.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2022-07-29'
    - major: '2017'
      status: eol
      released_at: '2017-11-20'
      snapshot_path: "knowledge/versions/tech-staticcheck/2017.md"
      migration_url: "https://api.github.com/repos/dominikh/go-tools/releases?per_page=100&page=1"
    - major: '2019'
      status: eol
      released_at: '2019-01-02'
      snapshot_path: "knowledge/versions/tech-staticcheck/2019.md"
      migration_url: "https://api.github.com/repos/dominikh/go-tools/releases?per_page=100&page=1"
    - major: '2020'
      status: eol
      released_at: '2020-02-21'
      snapshot_path: "knowledge/versions/tech-staticcheck/2020.md"
      migration_url: "https://api.github.com/repos/dominikh/go-tools/releases?per_page=100&page=1"
    - major: '2021'
      status: eol
      released_at: '2021-05-25'
      snapshot_path: "knowledge/versions/tech-staticcheck/2021.md"
      migration_url: "https://api.github.com/repos/dominikh/go-tools/releases?per_page=100&page=1"
    - major: '2022'
      status: eol
      released_at: '2022-03-30'
      snapshot_path: "knowledge/versions/tech-staticcheck/2022.md"
      migration_url: "https://api.github.com/repos/dominikh/go-tools/releases?per_page=100&page=1"
    - major: '2023'
      status: unknown
      released_at: '2023-02-03'
    - major: '2024'
      status: unknown
      released_at: '2024-08-13'
    - major: '2025'
      status: unknown
      released_at: '2025-02-11'
    - major: '2026'
      status: current
      released_at: '2026-02-13'
fit:
  use_when:
    - statement: "Go projects wanting deeper-than-vet analysis (unused code, ineffectual assignments, outdated idioms) in editors and CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Go codebases, or teams needing only unchecked-error checks (errcheck) or security rules (gosec) without the wider suite."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad, well-tuned Go analyzers with quickfixes, at the cost of triaging new check categories and maintaining staticcheck.conf ignores."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:golangci-lint", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "golangci-lint integrates staticcheck so Go projects get its analyzers inside the unified lint gate.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gosec", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pair staticcheck's correctness/style analyzers with gosec for Go security-focused checks in CI.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "A Go toolchain is required to install and run Staticcheck on Go packages (go install path documented from Go 1.17)."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "staticcheck statically analyses Go source locally; pin versions and staticcheck.conf, and review suggested quickfixes before applying them repo-wide."
evidence:
  - {"id": "ev-001", "claim": "staticcheck (go-tools) is released on GitHub under the MIT license.", "source_url": "https://github.com/dominikh/go-tools", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official staticcheck documentation describes its checks, configuration (staticcheck.conf), and quickfixes.", "source_url": "https://staticcheck.io/docs/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official dominikh/go-tools release 2026.2.2 corresponds to recorded latest stable version 2026.2.2.", source_url: "https://github.com/dominikh/go-tools/releases/tag/2026.2.2", source_tier: "tier1_official_primary", version_scope: "2026.2.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dominikh/go-tools releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/dominikh/go-tools/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official dominikh/go-tools releases page lists versioned releases with publication dates."
    source_url: "https://github.com/dominikh/go-tools/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Staticcheck getting-started documentation states beginning with Go 1.17 the simplest way of installing Staticcheck is go install honnef.co/go/tools/cmd/staticcheck@latest and that the command works like go build or go vet on the same package patterns."
    source_url: "https://staticcheck.dev/docs/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable staticcheck version was not pinned in this entry; check staticcheck.io/GitHub releases before pinning."
  - "Check categories and defaults change per release; verify the pinned version's checks against your Go version."
spec:
  interface: "cli"
  install_methods: ["go_install", "binary_release", "docker"]
  primary_workflows: ["go_static_analysis", "ci_lint_gate", "editor_diagnostics"]
  config_files: ["staticcheck.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# staticcheck

## Overview
staticcheck is a suite of Go analyzers built on `go/analysis`: SA checks catch likely bugs, S/ST checks simplify code, QF suggests quickfixes, and U1000 finds unused code. It runs as a CLI over packages, embeds in editors and golangci-lint, and is configured per package with `staticcheck.conf` (check lists and ignores).

## When to use
- Go projects wanting deeper-than-vet analysis (unused code, ineffectual assignments, outdated idioms) in editors and CI.
- Go services/libraries wanting bug-pattern and dead-code findings beyond `go vet`, with editor feedback.

## When to avoid
- Non-Go codebases, or teams needing only unchecked-error checks (errcheck) or security rules (gosec) without the wider suite.
- Security-only gates (use gosec plus dependency scanning) and projects that cannot maintain a pinned Go-version-matched analyzer.

## Installation and setup
Install staticcheck pinned for your Go toolchain:

```bash
go install honnef.co/go/tools/cmd/staticcheck@latest
staticcheck ./...
```

Pin an exact version in CI matched to your Go release; analyzer/Go mismatches are the common cause of phantom diagnostics.

## Configuration and usage
Configure checks per package in staticcheck.conf:

```text
# staticcheck.conf (per-package, inherits upward)
checks = ["all", "-ST1000", "-U1000"]
initialisms = ["API", "HTTP"]
```

Enable check groups incrementally on changed packages first; apply quickfixes in reviewed commits, not as a blind repo-wide rewrite.

## Limitations and trade-offs
- Broad, well-tuned Go analyzers with quickfixes, at the cost of triaging new check categories and maintaining staticcheck.conf ignores.
- Unused-code (U1000) and style checks generate rollout noise on legacy code; baseline existing findings instead of chasing zero on day one.

## Security and trust
- staticcheck statically analyses Go source locally; pin versions and staticcheck.conf, and review suggested quickfixes before applying them repo-wide.
- staticcheck parses Go source locally; keep binaries pinned from official releases and treat custom analyzer plugins as code.

## Version notes
- staticcheck releases track Go versions and add checks; upgrade tool, Go toolchain, and golangci-lint integration together and diff findings.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | staticcheck (go-tools) is released on GitHub under the MIT license. | https://github.com/dominikh/go-tools | 2026-12-11 |
| `ev-002` | Official staticcheck documentation describes its checks, configuration (staticcheck.conf), and quickfixes. | https://staticcheck.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable staticcheck version was not pinned in this entry; check staticcheck.io/GitHub releases before pinning. Check categories and defaults change per release; verify the pinned version's checks against your Go version.
