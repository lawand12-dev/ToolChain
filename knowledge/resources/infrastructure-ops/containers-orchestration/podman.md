---
schema_version: "2.0.0"
id: "tech:podman"
record_revision: 2
kind: "developer_tool"
name: "Podman"
aliases: ["podman", "Podman Engine"]
summary: "Podman is a daemonless, rootless-capable OCI container engine for managing containers, pods, images, and Kubernetes-style workloads on Linux."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes"]
maintainer:
  name: "Podman Community (Red Hat and contributors)"
  type: "community"
  url: "https://podman.io"
external_ids:
  github_repo: "podman-container-tools/podman"
  purl: "pkg:github/podman-container-tools/podman"
  context7_id: "/podman-container-tools/podman"
links:
  official_site: "https://podman.io"
  documentation: "https://podman.io/docs"
  repository: "https://github.com/podman-container-tools/podman"
  changelog: "https://github.com/podman-container-tools/podman/releases"
  security_advisories: "https://github.com/podman-container-tools/podman/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source container engine; Red Hat product support subscriptions are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained container engine; v6.2.1 verified on 2026-12-11. Canonical repo is podman-container-tools/podman."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "6.2.1"
  lts: null
  tracked_majors:
    - major: "6"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need Docker-compatible container workflows on Linux without a root-owned daemon, ideally running containers rootlessly per user."
      evidence_ids: ["ev-002"]
    - statement: "You want to run pods and play Kubernetes YAML locally with `podman kube play` for development and CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need native Docker Desktop workflows, Docker Compose GUIs, or non-Linux host support as the primary developer experience."
      evidence_ids: ["ev-002"]
    - statement: "Your infrastructure depends on Docker-specific daemon APIs or plugins that Podman's compatibility layer does not cover."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Daemonless rootless containers improve host security posture, at the cost of Linux-first ergonomics and occasional Docker behavioral mismatches."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: ">=6.0"
    target_version_range: null
    conditions: "Podman provides a Docker-compatible CLI/API without a daemon; Docker Engine uses a rootful daemon by default."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: ">=6.0"
    target_version_range: null
    conditions: "Podman can generate and play Kubernetes pod YAML (podman generate kube / podman kube play) for local development against cluster manifests."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker-compose"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "podman compose runs a compose provider such as docker-compose against the local Podman socket."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["os_user_namespace", "cgroups", "network_bind", "image_registry_access"]
  trust_notes: "Rootless mode still grants broad user privileges; keep images signed/pinned, avoid --privileged, and treat registries as untrusted input."
evidence:
  - id: "ev-001"
    claim: "Podman v6.2.1 is published by the Podman project on GitHub under the Apache-2.0 license (canonical repo podman-container-tools/podman)."
    source_url: "https://github.com/podman-container-tools/podman/releases/tag/v6.2.1"
    source_tier: "tier1_official_primary"
    version_scope: "6.2.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Podman documentation describes a daemonless, rootless-capable tool for managing OCI containers, pods, and images with Kubernetes YAML support."
    source_url: "https://podman.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official containers/podman releases list v6.2.1 as the latest stable release and publish the 6.x release history."
    source_url: https://github.com/containers/podman/releases
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Podman documentation states podman compose runs Compose workloads through an external compose provider such as docker-compose."
    source_url: https://docs.podman.io/en/latest/markdown/podman-compose.1.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Exact distro package version lag behind upstream v6.2.1 varies by distribution release cadence and is not tracked here."
spec:
  interface: "cli"
  install_methods:
    - "distro package manager (dnf/apt install podman)"
    - "podman-remote for macOS/Windows clients against a Linux host"
  primary_workflows:
    - "container_lifecycle"
    - "image_build_and_pull"
    - "pod_management"
    - "kube_yaml_play"
    - "rootless_containers"
  config_files:
    - "Containerfile"
    - "containers.conf"
    - "pod YAML manifests"
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Podman

## Overview
Podman is an Apache-2.0, daemonless container engine for Linux that manages OCI containers, pods, and images with a Docker-compatible command line. Containers run as ordinary user processes (rootless by default via user namespaces), so there is no privileged daemon socket to collide with or compromise. Podman also understands pods natively and can generate or play Kubernetes YAML.

## When to use
- Linux developer machines and CI runners that want Docker-like workflows without a root daemon.
- Local development against Kubernetes manifests using `podman generate kube` and `podman kube play`.
- Rootless, per-user container isolation on multi-user hosts.

## When to avoid
- Teams standardized on Docker Desktop/Compose on macOS/Windows as the primary local experience.
- Workloads requiring Docker daemon plugins or APIs outside Podman's compatibility surface.

## Installation and setup
Install the distro package that tracks the v6.2 series (for example Fedora/RHEL `dnf install podman`, Debian/Ubuntu `apt install podman`), then verify:

```bash
podman --version   # expect a 6.2.x series build from your distro
podman run --rm quay.io/podman/hello
```

Upstream `v6.2.1` is the verified reference release; distro builds may lag by vendor cadence.

## Configuration and usage
Build and run a container, then play a pod:

```bash
podman build -t myapp:6.2.1 .
podman run -d --name myapp -p 8080:8080 myapp:6.2.1
podman kube play pod.yaml
podman ps --format table
```

## Limitations and trade-offs
- Linux-first: macOS/Windows use a Podman Machine VM or remote client, adding resource overhead versus native Docker Desktop.
- `podman-compose` parity with Docker Compose features is good but not identical; complex Compose setups need testing.
- Rootless networking/port publishing has user-namespace caveats (for example privileged ports) that rootful Docker hides.

## Security and trust
- Prefer rootless mode, signed/pinned images by digest, and never run `--privileged` containers shared across trust boundaries.
- Podman's daemonless design removes the Docker socket risk, but container escape bugs still matter: keep the host kernel and podman package patched.

## Version notes
- `v6.2.1` is the latest verified stable GitHub release as of 2026-12-11 (2026-11-24).
- The canonical repository is `podman-container-tools/podman`; `containers/podman` redirects there.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v6.2.1` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | Daemonless, rootless OCI containers and kube workflows | podman.io/docs | 2026-12-11 |

**Unknowns:** Per-distro package lag behind upstream `v6.2.1` is not tracked here.
