---
schema_version: "2.0.0"
id: "tech:buildx"
record_revision: 2
kind: "developer_tool"
name: "Docker Buildx"
aliases: ["Buildx"]
summary: "Docker CLI plugin and BuildKit frontend providing multi-platform builds, builder instances, build caching, and bake targets for Dockerfiles and Containerfiles."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "Docker, Inc. and contributors"
  type: "company"
  url: "https://www.docker.com"
external_ids:
  github_repo: "docker/buildx"
links:
  official_site: "https://www.docker.com/"
  documentation: "https://docs.docker.com/buildx/"
  repository: "https://github.com/docker/buildx"
  changelog: "https://github.com/docker/buildx/releases"
  pricing: null
  security_advisories: "https://github.com/docker/buildx/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source plugin; Docker Desktop subscriptions and registry/build infrastructure are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Buildx ships as the docker buildx CLI plugin and inside Docker Desktop; pin the plugin/BuildKit versions in CI for reproducible builds."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.39.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-04-25"
fit:
  use_when:
    - statement: "You already build with Docker and need multi-arch images, remote/cache builders, or bake-defined multi-target builds."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your builders must be daemonless/rootless with Podman storage, where Buildah fits the same Containerfiles without Docker."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "BuildKit cache, multi-platform, and bake workflows inside the Docker CLI, traded against requiring a Docker/BuildKit builder."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Buildx is a Docker CLI plugin that drives BuildKit builders through the Docker/BuildKit APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Buildx supports a Kubernetes driver builder, running BuildKit pods on a cluster for shared CI builds."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:buildah"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Buildx and Buildah both build OCI container images; Buildx is a Docker CLI plugin using BuildKit builders while Buildah is a daemonless standalone build tool."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_api_access", "registry_credentials", "outbound_network"]
  trust_notes: "Buildx build secrets and cache exports can leak credentials: use BuildKit secret mounts, scope registry cache scopes, and treat builder definitions as privileged config."
evidence:
  - id: "ev-001"
    claim: "The docker/buildx repository publishes Docker Buildx under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/docker/buildx"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Buildx documentation covers builder instances, multi-platform builds, bake files, caching, and driver types including Kubernetes."
    source_url: "https://docs.docker.com/buildx/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official docker/buildx release v0.39.1 publishes Buildx version 0.39.1."
    source_url: "https://github.com/docker/buildx/releases/tag/v0.39.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.39.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official docker/buildx releases page publishes the Buildx release history used for tracked majors."
    source_url: "https://github.com/docker/buildx/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Buildah site describes Buildah as a tool that facilitates building OCI container images."
    source_url: "https://buildah.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Buildx and bundled BuildKit release numbers are not pinned here; check docker/buildx and Docker Desktop release notes before pinning."
spec:
  interface: "cli"
  install_methods: ["Docker Desktop / Docker CLI plugin package", "manual binary placed in Docker CLI plugin directory"]
  primary_workflows: ["multi-platform image builds", "builder instance management", "docker-bake.hcl multi-target builds", "cache import/export"]
  config_files: ["docker-bake.hcl", "docker-bake.json", "Containerfile"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# Docker Buildx

## Overview
Docker Buildx is the Apache-2.0 Docker CLI plugin that fronts BuildKit: `docker buildx build` adds multi-platform (`--platform`) image builds, named builder instances (docker, docker-container, kubernetes, remote drivers), registry/local cache import-export, and `docker/bake` multi-target builds defined in `docker-bake.hcl`. It ships inside Docker Desktop and as a standalone CLI plugin package.

## When to use
- You already build with Docker and need multi-arch images, remote/cache builders, or bake-defined multi-target builds.

## When to avoid
- Your builders must be daemonless/rootless with Podman storage, where Buildah fits the same Containerfiles without Docker.

## Installation and setup
Buildx is included with modern Docker installs; create/select a container-driver builder for multi-platform work:

```bash
docker buildx version
docker buildx create --name multi --driver docker-container --use
docker buildx inspect --bootstrap
```

## Configuration and usage
Multi-platform builds push one manifest list; bake files declare repeating target matrices in Git:

```bash
docker buildx build --platform linux/amd64,linux/arm64 -t registry.example.org/app:latest --push .
docker buildx bake --print
```

## Limitations and trade-offs
- QEMU-emulated cross builds are slow on native hardware of another arch; native builders per arch are faster.
- Cache behaviour is powerful but opaque: cache scope and mode choices need testing to avoid stale or bloated caches.

## Security and trust
- Use `--secret` BuildKit mounts for build-time credentials; never bake tokens into layers or build args.
- Remote/Kubernetes builders receive source and secrets: scope their registry and cluster credentials narrowly.

## Version notes
- Buildx follows semver and versions independently of the Docker CLI; the exact latest stable release is not pinned — check GitHub releases/Docker Desktop notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The docker/buildx repository publishes Docker Buildx under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Buildx documentation covers builder instances, multi-platform builds, bake files, caching, and driver types including Kubernetes. | docs.docker.com | 2026-12-11 |

**Unknowns:** Latest stable Buildx and bundled BuildKit release numbers are not pinned here; check docker/buildx and Docker Desktop release notes before pinning.
