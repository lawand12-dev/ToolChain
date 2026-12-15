---
schema_version: "2.0.0"
id: "tech:skopeo"
record_revision: 2
kind: "developer_tool"
name: "Skopeo"
aliases: []
summary: "Daemonless CLI for copying, inspecting, signing, and mirroring OCI/Docker container images between registries, local archives, and directories without pulling them into a container runtime."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first"]
maintainer:
  name: "containers contributors (Podman community)"
  type: "community"
  url: "https://github.com/containers/skopeo"
external_ids:
  github_repo: "containers/skopeo"
links:
  official_site: null
  documentation: "https://github.com/containers/skopeo/blob/main/docs/skopeo.1.md"
  repository: "https://github.com/containers/skopeo"
  changelog: "https://github.com/containers/skopeo/releases"
  pricing: null
  security_advisories: "https://github.com/containers/skopeo/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; registry storage and network bandwidth are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream in the containers project; official_site is null because the GitHub repository is the primary source (no duplicate-label link)."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.25.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2016-03-08"
    - major: '1'
      status: current
      released_at: "2020-05-18"
fit:
  use_when:
    - statement: "You need to copy/mirror/inspect/sign images between registries, air-gapped stores, or OCI archives by script/CI without a container daemon."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need to build images (Buildah/BuildKit) or run containers (Docker/Podman) — Skopeo only moves and inspects image artifacts."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Daemonless, scriptable registry-to-registry copies with policy controls, traded against CLI-only ergonomics versus registry-native replication."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:podman"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Skopeo shares the containers/* stack and policies/transport conventions with Podman and Buildah image stores."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Daemonless alternative to docker pull/push/tag round-trips when copying images between registries or archives in CI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kaniko"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are daemonless container-image tools used in CI; Skopeo copies and inspects images between registries while Kaniko builds images from Dockerfiles."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["registry_credentials", "outbound_network", "local_filesystem"]
  trust_notes: "Skopeo copies run with registry credentials and can overwrite destination tags: scope credentials per registry, pin digests, and use signature/policy verification for production images."
evidence:
  - id: "ev-001"
    claim: "The containers/skopeo repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/containers/skopeo/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Skopeo documentation covers copy/inspect/list-tags transports (docker, oci, dir, containers-storage), policy files, and signing."
    source_url: "https://github.com/containers/skopeo/blob/main/docs/skopeo.1.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official skopeo release v1.25.2 in the canonical podman-container-tools/skopeo repository (formerly containers/skopeo) confirms latest stable version 1.25.2 (accessed 2026-12-12)."
    source_url: "https://github.com/podman-container-tools/skopeo/releases/tag/v1.25.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.25.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official skopeo releases page in the canonical podman-container-tools/skopeo repository (formerly containers/skopeo) publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/podman-container-tools/skopeo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Kaniko repository describes Kaniko as a tool to build container images from a Dockerfile inside a container or Kubernetes cluster without depending on a Docker daemon."
    source_url: "https://github.com/GoogleContainerTools/kaniko"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Skopeo release number is not pinned here; check containers/skopeo releases before pinning in CI/release pipelines."
spec:
  interface: "cli"
  install_methods: ["OS package manager (dnf/apt)", "container image (quay.io/skopeo)", "source build"]
  primary_workflows: ["copy/mirror images between registries", "inspect manifests without pulling layers", "OCI/dir archive export for air-gapped delivery", "signature and policy verification"]
  config_files: ["/etc/containers/policy.json", "/etc/containers/registries.conf"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Skopeo

## Overview
Skopeo is the Apache-2.0, daemonless image-operation CLI from the containers project: `skopeo copy` moves images
between registries and transports (`docker://`, `oci:`, `dir:`, `containers-storage:`) without a local container
daemon, `inspect` reads manifests/configs remotely, and policy/signature support gates what may be mirrored into
production registries — a staple of air-gapped and release pipelines.

## When to use
- You need to copy/mirror/inspect/sign images between registries, air-gapped stores, or OCI archives by script/CI without a container daemon.

## When to avoid
- You need to build images (Buildah/BuildKit) or run containers (Docker/Podman) — Skopeo only moves and inspects image artifacts.

## Installation and setup
Install from distro packages or run the container image, then inspect a remote manifest without pulling layers:

```bash
skopeo --version
skopeo inspect docker://docker.io/library/alpine:latest | head -40
```

## Configuration and usage
Copy with explicit source/destination transports and (in production) a signature policy:

```bash
skopeo copy --src-creds $SRC_USER:$SRC_PASS --dest-creds $DST_USER:$DST_PASS \
  docker://docker.io/library/alpine:latest docker://registry.example.org/mirror/alpine:latest
```

## Limitations and trade-offs
- No build or run capability: pair Skopeo with Buildah/BuildKit (build) and Podman/containerd (run) to complete a pipeline.
- Large multi-arch mirrors move every blob over the network you control; retention and garbage collection in the destination registry remain your job.

## Security and trust
- Registry credentials in copy commands must come from secret stores/CI masking, never committed scripts.
- Enforce `policy.json` signature requirements before mirroring into production registries; a copy alone does not prove provenance.

## Version notes
- Skopeo follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning CI/release images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The containers/skopeo repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Skopeo documentation covers copy/inspect/list-tags transports (docker, oci, dir, containers-storage), policy files, and signing. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Skopeo release number is not pinned here; check containers/skopeo releases before pinning in CI/release pipelines.
