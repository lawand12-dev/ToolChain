---
schema_version: "2.0.0"
id: "tech:dagger"
record_revision: 2
kind: "developer_tool"
name: "Dagger"
aliases: []
summary: "Programmable CI/CD engine running container-based build/test/deploy pipelines as code through SDKs and a CLI, locally or in any CI runner."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "Dagger"
  type: "company"
  url: "https://dagger.io"
external_ids:
  github_repo: "dagger/dagger"
links:
  official_site: "https://dagger.io"
  documentation: "https://docs.dagger.io"
  repository: "https://github.com/dagger/dagger"
  changelog: "https://github.com/dagger/dagger/releases"
  pricing: null
  security_advisories: "https://github.com/dagger/dagger/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source engine; Dagger Cloud is a separate optional commercial service."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Dagger pipelines are defined in Go/Python/TypeScript SDKs and executed by the Dagger engine in containers."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.21.12"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-08-19"
fit:
  use_when:
    - statement: "You want pipelines defined as typed code and runnable identically on laptops and in CI, instead of YAML-only CI definitions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your pipelines are trivial shell steps, or your team cannot adopt a containerised engine and SDK-based modules."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable, testable pipeline-as-code with caching, traded against engine/container overhead and a younger ecosystem than YAML CI."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The Dagger engine executes/builds OCI container workloads and typically runs through Docker or a compatible container runtime."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dagger provides a native Go SDK for calling Dagger functions and modules."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Dagger positions itself as third-generation CI after Jenkins and GitHub Actions; pipelines can be authored as Dagger modules instead of GitHub Actions YAML, or run inside Actions."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["container_daemon_socket", "outbound_network"]
  trust_notes: "Dagger modules/functions execute with pipeline privileges: review SDK code like CI definitions, pin base images, and keep registry/CI secrets out of container layers."
evidence:
  - id: "ev-001"
    claim: "The dagger/dagger repository publishes Dagger under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/dagger/dagger"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Dagger documentation covers the engine, SDKs (Go/Python/TypeScript), modules, caching, and CI usage."
    source_url: "https://docs.dagger.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official dagger/dagger release v0.21.12 confirms latest stable version 0.21.12."
    source_url: "https://github.com/dagger/dagger/releases/tag/v0.21.12"
    source_tier: "tier1_official_primary"
    version_scope: "0.21.12"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official dagger/dagger releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/dagger/dagger/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Dagger 0.21 documentation lists native SDKs for Go, Python, TypeScript, PHP, Java, .NET, Elixir and Rust."
    source_url: "https://docs.dagger.io/0.21/"
    source_tier: "tier1_official_primary"
    version_scope: "0.21"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Dagger documentation describes Dagger as third-generation CI, after Jenkins and GitHub Actions."
    source_url: "https://docs.dagger.io"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Dagger release number is not pinned in this entry; check dagger/dagger releases before pinning."
spec:
  interface: "cli"
  install_methods: ["install script (dl.dagger.io)", "homebrew", "docker image registry.dagger.io/engine", "go install"]
  primary_workflows: ["pipeline_as_code", "container_builds", "test_execution_in_containers", "ci_portability"]
  config_files: ["dagger.json", "dagger.go"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Dagger

## Overview
Dagger is a programmable CI/CD engine: pipelines are authored in Go, Python, or TypeScript SDKs (or as Dagger modules) and executed by an engine that builds and runs everything in containers with content-addressed caching. The same module runs on a developer machine and in any CI system, replacing YAML duplication with typed, testable code. The engine itself is Apache-2.0; Dagger Cloud is an optional hosted add-on.

## When to use
- You want pipelines defined as typed code and runnable identically on laptops and in CI, instead of YAML-only CI definitions.

## When to avoid
- Your pipelines are trivial shell steps, or your team cannot adopt a containerised engine and SDK-based modules.

## Installation and setup
The installer puts the `dagger` CLI on PATH; the engine starts its container runtime automatically on first use.

```bash
curl -fsSL https://dl.dagger.io/dagger/install.sh | sh
dagger version
dagger demo
```

## Configuration and usage
Author a module function like the Go example above, then invoke it identically everywhere (module/dependency paths vary by SDK version):

```go
package main

import (
  "context"
  "dagger/ci/internal/dagger"
)

func Build(ctx context.Context, src *dagger.Directory) *dagger.Container {
  return dag.Container().
    From("golang:1.22").
    WithMountedDirectory("/src", src).
    WithWorkdir("/src").
    WithExec([]string{"go", "build", "./..."})
}
```

## Limitations and trade-offs
- Containerised execution adds startup overhead versus plain shell steps on the host.
- Pipeline-as-code is powerful but requires software-engineering discipline (tests, versioning) for the pipelines themselves.

## Security and trust
- Modules run with access to mounted directories and secrets you pass in: review them like CI configuration and pin images/digests.
- Do not bake credentials into containers; pass secrets through the engine's secret APIs.

## Version notes
- Dagger follows semver on the 0.x line; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dagger/dagger repository publishes Dagger under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Dagger documentation covers the engine, SDKs (Go/Python/TypeScript), modules, caching, and CI usage. | docs.dagger.io | 2026-12-11 |

**Unknowns:** Latest stable Dagger release number is not pinned in this entry; check dagger/dagger releases before pinning.
