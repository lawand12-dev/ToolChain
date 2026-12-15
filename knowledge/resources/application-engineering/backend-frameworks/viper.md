---
schema_version: "2.0.0"
id: "tech:viper"
record_revision: 2
kind: "library"
name: "Viper (Go config)"
aliases: ["viper", "github.com/spf13/viper"]
summary: "Go configuration library that reads settings from files, environment variables, flags, and remote stores with overrides and typed unmarshalling into structs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "go", "yaml"]
maintainer: {name: "Viper contributors", type: "community", url: "https://github.com/spf13/viper"}
external_ids: {github_repo: "spf13/viper"}
links: {official_site: null, documentation: "https://pkg.go.dev/github.com/spf13/viper", repository: "https://github.com/spf13/viper", changelog: "https://github.com/spf13/viper/releases", pricing: null, security_advisories: null}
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
  latest_stable: "1.21.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2025-09-08"
fit:
  use_when:
    - {statement: "A Go service needs one config API over files (YAML/JSON/TOML), environment variables, and flags with sensible precedence and overrides.", evidence_ids: ["ev-002"]}
    - {statement: "You want to unmarshal layered configuration into a typed struct while allowing environment overrides per deployment.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need strict schema validation of config at startup; Viper merges and unmarshals but does not itself enforce a complete config schema.", evidence_ids: ["ev-002"]}
    - {statement: "Your configuration is a single static file with no environment or flag overrides; plain unmarshal is simpler.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flexible layering over a global-state API: the package-level Viper singleton eases quick setups but complicates isolated testing across instances.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "Viper is a Go module (github.com/spf13/viper) and must be built with the Go toolchain.", evidence_ids: ["ev-002"]}
  - target_id: "tech:etcd"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "When a remote etcd provider is configured, Viper reads configuration from etcd, a supported remote key/value store."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:consul"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "When a remote Consul provider is configured, Viper reads configuration from Consul, a supported remote key/value store."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read_write"]
  trust_notes: "Config files and environment often carry secrets: keep them out of source control, validate values before use, and pin module versions (govulncheck)."
evidence:
  - {id: "ev-001", claim: "Viper GitHub repository publishes the Go configuration library under the MIT License.", source_url: "https://github.com/spf13/viper/blob/master/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Viper documentation describes reading configuration from files, environment variables, flags, and remote key/value stores, with unmarshalling into structs.", source_url: "https://github.com/spf13/viper", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official spf13/viper release tag v1.21.0 confirms latest stable version 1.21.0.", source_url: "https://github.com/spf13/viper/releases/tag/v1.21.0", source_tier: "tier1_official_primary", version_scope: "1.21.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official spf13/viper releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/spf13/viper/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Viper README lists Etcd and Etcd3 among the remote key/value stores Viper supports."
    source_url: "https://raw.githubusercontent.com/spf13/viper/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Viper README lists Consul among the remote key/value stores Viper supports."
    source_url: "https://raw.githubusercontent.com/spf13/viper/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Viper version was not pinned in this revision; check the spf13/viper releases and pin the module version in go.mod."
  - "Remote-store backends (etcd, Consul, etc.) and their optional dependencies were not verified per deployment in this record."
spec:
  package_ecosystem: "Go"
  package_name: "github.com/spf13/viper"
  install_command: "go get github.com/spf13/viper"
  module_formats: ["library"]
  typescript_types: "none"
---

# Viper (Go config)

## Overview
Viper is a Go configuration library (`github.com/spf13/viper`) that loads settings from files (YAML, JSON, TOML, and more), environment variables, command-line flags, stdin, and remote key/value stores. It applies precedence and overrides, supports watching config files, and can unmarshal the merged result into a typed struct — the usual way Go services wire twelve-factor config.

## When to use
- Go services needing file defaults overridden by environment variables and flags per deployment.
- CLIs and servers that accept a `--config` file plus `APP_*` environment overrides.
- Teams wanting one typed `Unmarshal` target instead of hand-rolled merging per source.

## When to avoid
- Configs needing strict startup schema validation; add your own validation after unmarshalling.
- Single-file, no-override setups where direct `os.Getenv` plus a decoder is simpler.
- Multi-instance tests that cannot tolerate Viper's package-level singleton; construct explicit instances or inject a parsed struct.

## Installation and setup
```bash
go get github.com/spf13/viper
```

## Configuration and usage
Given an `app.yaml` with `port: 8080`:

```go
package main

import "github.com/spf13/viper"

type Config struct {
	Port int `mapstructure:"port"`
}

func main() {
	viper.SetConfigName("app")
	viper.SetConfigType("yaml")
	viper.AddConfigPath(".")
	viper.SetEnvPrefix("APP")
	viper.AutomaticEnv()
	_ = viper.ReadInConfig()

	var cfg Config
	_ = viper.Unmarshal(&cfg) // APP_PORT overrides the file value
}
```

## Limitations and trade-offs
- Precedence (explicit Set, flag, env, config, defaults) must be learned to predict effective values.
- `AutomaticEnv` key mapping needs a replacer for nested keys (for example dots to underscores).
- Remote-store backends pull extra dependencies and failure modes; many deployments skip them.

## Security and trust
- Config files and environment variables often hold secrets: keep them out of source control and never log the merged config wholesale.
- Validate unmarshalled values (ports, hosts, URLs) before binding or dialing; Viper does not schema-validate for you.
- Pin the module in `go.mod`/`go.sum` and run `govulncheck` in CI; license claims are evidenced by ev-001.

## Version notes
- Exact latest stable version is not pinned in this record (`versions.latest_stable: null`); check the spf13/viper releases and pin the module version before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Viper repository publishes the library under the MIT License. | https://github.com/spf13/viper/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official docs describe layered config sources and typed unmarshalling. | https://github.com/spf13/viper | 2026-12-11 |

**Unknowns:** Exact latest stable Viper version was not pinned in this revision; check the spf13/viper releases and pin the module version in go.mod. Remote-store backends (etcd, Consul, etc.) and their optional dependencies were not verified per deployment in this record.
