---
schema_version: "2.0.0"
id: "tech:logrus"
record_revision: 2
kind: "library"
name: "Logrus"
aliases: ["logrus", "github.com/sirupsen/logrus"]
summary: "Structured logging library for Go providing leveled loggers, formatters, and hooks; upstream v1 is maintenance-oriented, so check support before new adoption."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "observability"]
maintainer: {name: "Logrus contributors", type: "community", url: "https://github.com/sirupsen/logrus"}
external_ids: {github_repo: "sirupsen/logrus"}
links: {official_site: null, documentation: "https://pkg.go.dev/github.com/sirupsen/logrus", repository: "https://github.com/sirupsen/logrus", changelog: "https://github.com/sirupsen/logrus/releases", pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Go library."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Upstream v1 line is in maintenance mode; prefer stdlib slog or Zap for new projects unless Logrus formatters/hooks are already in use."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.10.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: null
    - major: '1'
      status: current
      released_at: "2026-08-25"
fit:
  use_when:
    - {statement: "An existing Go service already uses Logrus fields, formatters, or hooks and needs a compatible maintenance-line logger.", evidence_ids: ["ev-002"]}
    - {statement: "You need leveled structured output (JSON or text formatters) with entry fields and hooks in a small Go codebase.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Go service and can use stdlib slog or Zap instead of adopting a maintenance-mode logger.", evidence_ids: ["ev-002"]}
    - {statement: "Log volume or allocation overhead is critical; Logrus formatter/reflection costs are higher than Zap on hot paths.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Familiar API and rich formatter/hook ecosystem, traded against maintenance-mode upstream and slower hot-path performance.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Logrus is a Go module (github.com/sirupsen/logrus) and must be built with the Go toolchain.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zap-go"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "The Logrus README lists Zap as an alternative structured Go logger; Logrus is maintenance-mode and stdlib-compatible while Zap targets high performance."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:logstash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Logrus JSONFormatter output is meant for easy parsing by Logstash per the official README example."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never log secrets as fields; pin module versions in go.mod/go.sum, run govulncheck in CI, and verify upstream maintenance status before new adoption."
evidence:
  - {id: "ev-001", claim: "Logrus GitHub repository publishes the Go structured logger under the MIT License.", source_url: "https://github.com/sirupsen/logrus/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Logrus repository describes a structured logger for Go with levels, JSON/text formatters, fields, and hooks.", source_url: "https://github.com/sirupsen/logrus", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official sirupsen/logrus release v1.10.2 confirms latest stable version 1.10.2.", source_url: "https://github.com/sirupsen/logrus/releases/tag/v1.10.2", source_tier: "tier1_official_primary", version_scope: "1.10.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official sirupsen/logrus releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/sirupsen/logrus/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Logrus README names Zap among the fantastic alternatives built for structured logging in Go."
    source_url: "https://raw.githubusercontent.com/sirupsen/logrus/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Logrus README shows JSONFormatter output for easy parsing by logstash."
    source_url: "https://raw.githubusercontent.com/sirupsen/logrus/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Logrus v1 patch version was not pinned in this revision; check the sirupsen/logrus releases before upgrading."
  - "Exact current upstream maintenance/security-fix policy should be confirmed in the repository before adopting Logrus for a new service."
spec:
  package_ecosystem: "Go"
  package_name: "github.com/sirupsen/logrus"
  install_command: "go get github.com/sirupsen/logrus"
  module_formats: ["library"]
  typescript_types: "none"
---

# Logrus

## Overview
Logrus is a structured logger for Go, distributed as `github.com/sirupsen/logrus`. It provides leveled log entries with fields, interchangeable `TextFormatter`/`JSONFormatter` output, and hooks for shipping entries to external systems. Logrus is widely deployed in legacy Go services, but the upstream v1 line is in maintenance mode, so new projects should usually prefer stdlib `log/slog` or Zap.

## When to use
- Maintaining existing Go services already built on Logrus fields, formatters, or hooks.
- Small Go tools needing leveled JSON/text logs with per-entry fields without composing a logger core.

## When to avoid
- Greenfield Go services; adopt `log/slog` (stdlib) or Zap (performance) unless a Logrus-specific formatter/hook is required.
- High-throughput paths where allocation and formatter overhead matter.
- Teams expecting active feature development upstream on the v1 line.

## Installation and setup
```bash
go get github.com/sirupsen/logrus
```

## Configuration and usage
```go
package main

import "github.com/sirupsen/logrus"

func main() {
	logrus.SetFormatter(&logrus.JSONFormatter{})
	logrus.WithFields(logrus.Fields{
		"env": "prod",
		"component": "api",
	}).Info("server started")
}
```

## Limitations and trade-offs
- Maintenance-mode upstream: expect security/bug maintenance rather than new features on v1.
- Formatter and reflection costs are higher than Zap's typed-field path on hot paths.
- Global logger state (`logrus.StandardLogger`) needs care in tests and multi-tenant code.

## Security and trust
- Never log secrets, tokens, or raw credentials as fields; sanitize untrusted values before logging.
- Pin the module in `go.mod`/`go.sum` and run `govulncheck` in CI; confirm upstream maintenance status before new adoption.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official repository).

## Version notes
- Exact latest stable v1 patch version is not pinned in this record (`versions.latest_stable: null`); Logrus is treated as maintenance-mode here, so check the sirupsen/logrus releases and README before upgrading or adopting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Logrus repository publishes the logger under the MIT License. | https://github.com/sirupsen/logrus/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official repository describes levels, formatters, fields, and hooks. | https://github.com/sirupsen/logrus | 2026-12-11 |

**Unknowns:** Exact latest stable Logrus v1 patch version was not pinned in this revision; check the sirupsen/logrus releases before upgrading. Exact current upstream maintenance/security-fix policy should be confirmed in the repository before adopting Logrus for a new service.
