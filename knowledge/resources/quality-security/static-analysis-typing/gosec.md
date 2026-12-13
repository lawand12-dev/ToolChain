---
schema_version: "2.0.0"
id: "tech:gosec"
record_revision: 1
kind: "developer_tool"
name: "gosec"
aliases: ["securego-gosec"]
summary: "gosec is a Go security scanner that audits source code for common vulnerabilities such as injection risks, weak cryptography, and insecure file handling via AST checks."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source", "go", "security", "sast", "vulnerability-scanning", "cli-first", "ci-cd", "code-review"]
maintainer:
  name: "Gosec Contributors"
  type: "community"
external_ids:
  github_repo: "securego/gosec"
links:
  official_site: null
  documentation: "https://pkg.go.dev/github.com/securego/gosec/v2/cmd/gosec"
  repository: "https://github.com/securego/gosec"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/securego/gosec/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go security scanner."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "AST-based checks (G101-G505 and successors) with `-exclude`, `-include`, and SARIF/JSON output for CI."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.30.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2018-07-27"
    - major: '2'
      status: current
      released_at: "2019-05-02"
fit:
  use_when:
    - statement: "A Go codebase wants SAST checks for hardcoded credentials, weak crypto, SQL construction, and unsafe file permissions in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Go codebases, or deep taint/dataflow analysis where CodeQL/Semgrep rules fit better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, Go-aware security rules with CI-friendly output, balanced against AST-only precision limits and false positives to triage."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:semgrep"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare gosec Go-specific AST checks with Semgrep pattern-based SAST rules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:codeql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare gosec lightweight checks with CodeQL query-based dataflow analysis."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "gosec scans Go source packages."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "gosec statically analyses Go source without executing target code; triage findings before trusting suppressions."
evidence:
  - id: "ev-001"
    claim: "gosec is released on GitHub under the MIT license."
    source_url: "https://github.com/securego/gosec"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The gosec documentation/help describes rule IDs (G1xx-G5xx) and scanning Go packages from the command line."
    source_url: "https://pkg.go.dev/github.com/securego/gosec/v2/cmd/gosec"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms securego/gosec latest stable version 2.30.0 (accessed 2026-12-12)."
    source_url: https://github.com/securego/gosec/releases/tag/v2.30.0
    source_tier: tier2_registry_advisory
    version_scope: "2.30.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:gosec: versions.tracked_majors (source: https://github.com/securego/gosec/releases).'
    source_url: https://github.com/securego/gosec/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable gosec version was not pinned in this entry; check GitHub releases before pinning."
  - "New Gosec rules between releases can fail existing CI gates; pin versions and review rule additions on upgrade."
spec:
  interface: "cli"
  install_methods: ["go_install", "homebrew", "docker", "github_action"]
  primary_workflows: ["sast", "vulnerability_scanning", "sarif_reporting"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# gosec

## Overview
gosec is a security-focused static analyser for Go. It inspects Go ASTs for a catalogue of checks identified by rule IDs (for example hardcoded credentials, weak random/crypto usage, SQL string construction, file-permission and subprocess issues) and emits text, JSON, or SARIF reports.

## When to use
- Go services gating security-sensitive patterns in CI alongside unit tests and golangci-lint.
- Reviewing third-party Go modules you vendor or copy into your tree.

## When to avoid
- Polyglot repos needing one engine across languages; pair per-language scanners instead.
- Replacing manual security review: AST checks miss logic flaws and indirect dataflows.

## Installation and setup
Install gosec with `go install` or your platform package manager:

```bash
go install github.com/securego/gosec/v2/cmd/gosec@latest
gosec -help
```

## Configuration and usage
Scan all packages and emit a SARIF report for CI:

```
gosec ./...
gosec -fmt=sarif -out=results.sarif ./...
```

Tune with `-exclude=G104` style flags or inline `#nosec` waivers that carry justification.

## Limitations and trade-offs
- AST patterns produce false positives around sanitised code; document waivers instead of blanket excludes.
- Coverage is Go-only; other languages in the repo need their own SAST tools.

## Security and trust
- gosec parses source statically and needs no credentials or network access for local scans.
- Waivers (`#nosec`) are security debt: keep them narrow, justified, and reviewed.

## Version notes
- gosec releases add rules frequently; pin a version in CI and treat new-rule failures as reviewable security signal.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | gosec is released on GitHub under the MIT license. | https://github.com/securego/gosec | 2026-12-11 |
| `ev-002` | The gosec documentation/help describes rule IDs (G1xx-G5xx) and scanning Go packages from the command line. | https://pkg.go.dev/github.com/securego/gosec/v2/cmd/gosec | 2026-12-11 |

**Unknowns:** Exact latest stable gosec version was not pinned in this entry; check GitHub releases before pinning. New Gosec rules between releases can fail existing CI gates; pin versions and review rule additions on upgrade.
