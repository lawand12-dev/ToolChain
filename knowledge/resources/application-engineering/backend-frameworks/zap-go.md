---
schema_version: "2.0.0"
id: "tech:zap-go"
record_revision: 2
kind: "library"
name: "Zap (Uber Go logger)"
aliases: ["go.uber.org/zap", "Uber Zap"]
summary: "Blazing-fast structured logging library for Go by Uber, providing leveled, sampled, and JSON-capable loggers with low allocation overhead."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "observability", "performance"]
maintainer: {name: "Uber", type: "company", url: "https://github.com/uber-go/zap"}
external_ids: {github_repo: "uber-go/zap"}
links: {official_site: null, documentation: "https://pkg.go.dev/go.uber.org/zap", repository: "https://github.com/uber-go/zap", changelog: "https://github.com/uber-go/zap/releases", pricing: null, security_advisories: null}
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
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.28.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2026-04-28"
fit:
  use_when:
    - {statement: "A Go service needs high-throughput structured logging with typed fields, levels, sampling, and core/encoder composition.", evidence_ids: ["ev-002"]}
    - {statement: "You want a fast SugaredLogger for printf-style calls plus a checked, zero-allocation Logger for hot paths.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need stdlib log/slog output and structured fields are unnecessary overhead.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is not Go; Zap is a Go module with no port to other runtimes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Performance and typed fields over API surface: Logger fields, encoders, and cores must be composed deliberately, and Sync errors on some platforms need handling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Zap is a Go module (go.uber.org/zap) and must be built with the Go toolchain.", evidence_ids: ["ev-002"]}
  - target_id: "tech:logrus"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are structured Go logging libraries; Logrus emphasises hooks and formatters and is in maintenance mode while Zap emphasises performance and typed structured fields. The Logrus README explicitly names Zap as an alternative."
    status: "verified"
    evidence_ids: ["ev-002", "ev-005"]
  - target_id: "tech:logstash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Zap structured JSON logs can be shipped into a Logstash pipeline for ingestion, transformation and forwarding; the wiring is deployment-specific."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Never log secrets or raw credentials as fields; pin module versions in go.mod/go.sum and run govulncheck in CI."
evidence:
  - {id: "ev-001", claim: "Zap GitHub repository publishes the Go logger under the MIT License.", source_url: "https://github.com/uber-go/zap/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Zap package documentation describes a blazing-fast structured, leveled logger with production/development presets, a sugared API, and sampling.", source_url: "https://pkg.go.dev/go.uber.org/zap", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official uber-go/zap release v1.28.0 confirms latest stable version 1.28.0.", source_url: "https://github.com/uber-go/zap/releases/tag/v1.28.0", source_tier: "tier1_official_primary", version_scope: "1.28.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official uber-go/zap releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/uber-go/zap/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Logrus repository describes Logrus as a structured logger for Go and names Zap among the fantastic alternatives built by the Go community."
    source_url: "https://github.com/sirupsen/logrus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Elastic Logstash page describes Logstash as an open-source server-side data processing pipeline that ingests data from a multitude of sources, transforms it, and ships it onward."
    source_url: "https://www.elastic.co/logstash"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Zap version was not pinned in this revision; check the uber-go/zap releases and pin the module version in go.mod."
  - "Encoder/core composition needed for a given deployment (JSON vs console, file vs network sinks) was not verified per environment."
spec:
  package_ecosystem: "Go"
  package_name: "go.uber.org/zap"
  install_command: "go get go.uber.org/zap"
  module_formats: ["library"]
  typescript_types: "none"
  zero_dependencies: false
---

# Zap (Uber Go logger)

## Overview
Zap is Uber's structured logging library for Go (`go.uber.org/zap`). It separates a typed, field-based `Logger` (zero-allocation on hot paths) from a printf-style `SugaredLogger`, and composes output through cores and encoders (JSON or console) with level filtering and sampling. Production presets make it a common default logger for Go services.

## When to use
- High-volume Go services needing JSON logs with typed fields (`zap.String`, `zap.Int`, `zap.Error`).
- Services that want sampling to cap log volume and checked entry points for high-cardinality fields.
- Replacing unstructured `log` output in existing Go APIs without changing handler signatures much.

## When to avoid
- Tiny CLIs or scripts where stdlib `log/slog` output is enough.
- Non-Go projects; there is no official port.
- Teams unwilling to choose encoders/sinks; Zap is powerful but composition is manual.

## Installation and setup
```bash
go get go.uber.org/zap
```

## Configuration and usage
```go
package main

import "go.uber.org/zap"

func main() {
	logger, _ := zap.NewProduction()
	defer logger.Sync() // flush on exit; handle the returned error where required

	logger.Info("server started",
		zap.Int("port", 8080),
		zap.String("env", "prod"),
	)
	logger.Sugar().Infof("listening on %d", 8080)
}
```

## Limitations and trade-offs
- Typed fields are fast but verbose; the SugaredLogger trades some speed for ergonomics.
- `Sync()` can return errors on some platforms (e.g. file sync on Windows); production code should handle or explicitly ignore it.
- Zap logs to configured sinks only; collection, shipping, and retention are your pipeline's job.

## Security and trust
- Never pass secrets, tokens, or password material as log fields; sanitize user input before logging it.
- Pin `go.uber.org/zap` and its dependencies in `go.mod`/`go.sum`; run `govulncheck` in CI.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official package documentation).

## Version notes
- Exact latest stable version is not pinned in this record (`versions.latest_stable: null`); check the uber-go/zap releases and pin the module version before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Zap repository publishes the logger under the MIT License. | https://github.com/uber-go/zap/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official package docs describe the structured, leveled logger and presets. | https://pkg.go.dev/go.uber.org/zap | 2026-12-11 |

**Unknowns:** Exact latest stable Zap version was not pinned in this revision; check the uber-go/zap releases and pin the module version in go.mod. Encoder/core composition needed for a given deployment (JSON vs console, file vs network sinks) was not verified per environment.
