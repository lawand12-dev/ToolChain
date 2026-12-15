---
schema_version: "2.0.0"
id: "tech:buildah"
record_revision: 2
kind: "developer_tool"
name: "Buildah"
aliases: []
summary: "Daemonless OCI image builder for building, tagging, committing, and pushing container images from Containerfiles or Dockerfiles using Podman-compatible storage."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first"]
maintainer:
  name: "Buildah contributors (Podman community)"
  type: "community"
  url: "https://buildah.io/"
external_ids:
  github_repo: "containers/buildah"
links:
  official_site: "https://buildah.io/"
  documentation: "https://docs.podman.io/en/latest/markdown/buildah.1.html"
  repository: "https://github.com/containers/buildah"
  changelog: "https://github.com/containers/buildah/releases"
  pricing: null
  security_advisories: "https://github.com/containers/buildah/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; registry storage and compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Upstream LICENSE is Apache-2.0 (verified on the main branch); an earlier BSD-3 hint was not used because the repository LICENSE contradicts it."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.46.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2018-01-17"
    - major: '1'
      status: current
      released_at: "2018-06-10"
fit:
  use_when:
    - statement: "You need daemonless OCI image builds in CI or rootless environments without a Docker daemon, using Containerfiles/Dockerfiles."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your workflow is a local Docker Desktop develop loop where BuildKit caching and Compose integration already fit developers best."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rootless, daemonless builds sharing Podman storage, traded against a smaller ecosystem and no Docker Compose integration."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:podman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Buildah and Podman share containers/storage and image tooling; images built by Buildah run directly in Podman."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Daemonless alternative to docker build for OCI images from the same Containerfile/Dockerfile inputs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:buildx"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Buildah and Buildx both build OCI container images; Buildah is a standalone containers tool while Buildx is a Docker CLI plugin driven by BuildKit builders."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["rootless_containers", "registry_credentials", "outbound_network"]
  trust_notes: "Containerfile RUN steps execute during builds: build untrusted sources rootless/isolated, pin base images, and keep registry push credentials out of build args."
evidence:
  - id: "ev-001"
    claim: "The containers/buildah repository LICENSE on the main branch is the Apache License 2.0 text."
    source_url: "https://github.com/containers/buildah/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Buildah site and docs cover daemonless builds, bud/commit/push workflows, Containerfiles, and rootless operation."
    source_url: "https://buildah.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official containers/buildah release v1.46.1 publishes Buildah version 1.46.1."
    source_url: "https://github.com/containers/buildah/releases/tag/v1.46.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.46.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official containers/buildah releases page publishes the Buildah release history used for tracked majors."
    source_url: "https://github.com/containers/buildah/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official docker/buildx repository describes Buildx as a Docker CLI plugin for extended build capabilities with BuildKit, including multi-node cross-platform builds."
    source_url: "https://github.com/docker/buildx/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Buildah release number is not pinned here; check containers/buildah releases before pinning in CI images."
spec:
  interface: "cli"
  install_methods: ["OS package manager (dnf/apt)", "source build"]
  primary_workflows: ["Containerfile image builds", "commit and push OCI images", "rootless/daemonless CI builds", "image inspection and tagging"]
  config_files: ["Containerfile", "Dockerfile", "/etc/containers/registries.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Buildah

## Overview
Buildah is an Apache-2.0, daemonless builder for OCI container images: it builds from Containerfiles/Dockerfiles, commits intermediate containers to images, and pushes to registries, sharing the containers/storage stack with Podman. It runs rootless where user namespaces allow, which makes it a common fit for CI builders without a Docker daemon. Note the upstream `LICENSE` file is Apache-2.0 (verified on `main`); this entry does not claim BSD-3-Clause.

## When to use
- You need daemonless OCI image builds in CI or rootless environments without a Docker daemon, using Containerfiles/Dockerfiles.

## When to avoid
- Your workflow is a local Docker Desktop develop loop where BuildKit caching and Compose integration already fit developers best.

## Installation and setup
Install from your distro packages, then confirm rootless operation before building:

```bash
sudo dnf install -y buildah
buildah --version
buildah images
```

## Configuration and usage
Build, tag, and push in one flow; `--layers` caches intermediate steps like a classic Dockerfile build:

```bash
buildah bud --layers -t registry.example.org/my-app:latest .
buildah push registry.example.org/my-app:latest
```

## Limitations and trade-offs
- No Docker daemon means no Compose/Swarm integration; container orchestration stays with Podman/Kubernetes.
- Build cache semantics differ from BuildKit; multi-stage and cache-mount heavy Dockerfiles need migration testing.

## Security and trust
- RUN steps in a Containerfile are arbitrary code execution: build untrusted repos in isolated, rootless builders.
- Pin base images by digest and inject registry credentials at push time, never as build arguments or layers.

## Version notes
- Buildah follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning CI builder images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The containers/buildah repository LICENSE on the main branch is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Buildah site and docs cover daemonless builds, bud/commit/push workflows, Containerfiles, and rootless operation. | buildah.io | 2026-12-11 |

**Unknowns:** Latest stable Buildah release number is not pinned here; check containers/buildah releases before pinning in CI images.
