---
schema_version: "2.0.0"
id: "tech:earthly"
record_revision: 2
kind: "developer_tool"
name: "Earthly"
aliases: []
summary: "Consistent build automation tool running containerized, reproducible pipelines from an Earthfile in any CI (or locally), with caching, multi-platform builds, and secrets handling."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "containers", "ci-cd", "cli-first"]
maintainer:
  name: "Earthly Technologies"
  type: "company"
  url: "https://earthly.dev/"
external_ids:
  github_repo: "earthly/earthly"
links:
  official_site: "https://earthly.dev/"
  documentation: "https://docs.earthly.dev/"
  repository: "https://github.com/earthly/earthly"
  changelog: "https://github.com/earthly/earthly/releases"
  pricing: null
  security_advisories: "https://github.com/earthly/earthly/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source CLI; Earthly Cloud hosted features are a separate commercial offering, container compute is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 open-source core; Earthly Cloud (hosted runners/caching) is commercial and separate from this entry's self-run CLI."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.8.16"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-03-12"
fit:
  use_when:
    - statement: "You want the same build/test/package pipeline to run identically locally and in any CI, defined once in an Earthfile with containerised, cached steps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are locked into a single vendor CI's native features/marketplace, or your builds are trivial shell scripts where Make/just already suffice."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable, reproducible, containerised pipelines across CIs, traded against Docker/BuildKit dependency and Earthfile learning curve."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Earthly builds execute containerised via Docker/BuildKit-compatible tooling and can emit OCI images for Docker/Podman registries."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:dagger"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Earthfile-based portable pipelines as an alternative to SDK-driven Dagger pipelines for consistent local/CI builds."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:make"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Earthly and Make both define build tasks; Earthly uses Earthfiles with containerized, cached steps while Make runs local recipes."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["container_runtime_access", "registry_credentials", "outbound_network"]
  trust_notes: "Earthfile targets execute arbitrary build code with mounted secrets: pin base images, use Earthly secrets/CI masking, and treat inherited Earthfiles as trusted build code."
evidence:
  - id: "ev-001"
    claim: "The earthly/earthly repository LICENSE is the Mozilla Public License 2.0 text."
    source_url: "https://github.com/earthly/earthly/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Earthly documentation covers Earthfile targets, local/CI execution, caching, multi-platform builds, registries, and secrets."
    source_url: "https://docs.earthly.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official earthly/earthly release v0.8.16 confirms latest stable version 0.8.16."
    source_url: "https://github.com/earthly/earthly/releases/tag/v0.8.16"
    source_tier: "tier1_official_primary"
    version_scope: "0.8.16"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official earthly/earthly releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/earthly/earthly/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Earthly repository README describes its syntax as like Dockerfile and Makefile had a baby."
    source_url: "https://github.com/earthly/earthly"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Earthly release number is not pinned here; check earthly/earthly releases before pinning CI installer versions."
spec:
  interface: "cli"
  install_methods: ["curl installer script", "Homebrew/winget/OS packages", "Docker image"]
  primary_workflows: ["Earthfile build/test/package targets", "local-identical CI pipelines", "image builds and registry pushes", "multi-platform builds"]
  config_files: ["Earthfile", ".earthlyignore"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Earthly

## Overview
Earthly is the MPL-2.0 build-automation CLI that runs pipelines from an `Earthfile` — containerised, reproducible
targets for building, testing, and packaging — identically on a developer machine and in any CI system, instead of
translating logic between Makefiles and vendor YAML. It layers caching, multi-platform image builds, secret handling,
and registry pushes over Docker/BuildKit-style execution.

## When to use
- You want the same build/test/package pipeline to run identically locally and in any CI, defined once in an Earthfile with containerised, cached steps.

## When to avoid
- You are locked into a single vendor CI's native features/marketplace, or your builds are trivial shell scripts where Make/just already suffice.

## Installation and setup
Install Earthly (Docker must be running), then run a target from an Earthfile in the repo root:

```bash
earthly --version
earthly +build
earthly +test
```

## Configuration and usage
An Earthfile target declares its base image, sources, and commands; the same target runs locally and in CI:

```dockerfile
FROM golang:1.22-alpine
WORKDIR /app
COPY . .
RUN go test ./...
build:
    FROM +test
    RUN go build -o app .
    SAVE IMAGE myapp:latest
```

## Limitations and trade-offs
- Requires a working container runtime and Earthfile discipline; builds that shell out to host tools lose reproducibility unless containerised.
- Advanced CI-native features (vendor caches/runners) still differ per platform; Earthly Cloud is a separate commercial convenience layer.

## Security and trust
- Targets run arbitrary commands with build secrets available: use scoped CI secrets, never hardcode credentials in Earthfiles.
- Pin base images/digests for reproducible, supply-chain-safe builds, especially for images pushed to production registries.

## Version notes
- Earthly follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning CI versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The earthly/earthly repository LICENSE is the Mozilla Public License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Earthly documentation covers Earthfile targets, local/CI execution, caching, multi-platform builds, registries, and secrets. | docs.earthly.dev | 2026-12-11 |

**Unknowns:** Latest stable Earthly release number is not pinned here; check earthly/earthly releases before pinning CI installer versions.
