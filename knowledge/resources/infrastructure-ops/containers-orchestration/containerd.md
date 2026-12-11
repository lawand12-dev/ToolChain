---
schema_version: 2.0.0
id: tech:containerd
record_revision: 1
kind: developer_tool
name: containerd
aliases:
- containerd.io
summary: CNCF-graduated container runtime daemon providing image management, container lifecycle, and OCI runtime integration used under Docker, Kubernetes, and nerdctl.
primary_category: infrastructure-ops
subcategory: containers-orchestration
tags:
- open-source
- containers
- cli-first
- kubernetes
- systems-programming
maintainer:
  name: Containerd Project (CNCF)
  type: foundation
  url: https://containerd.io
external_ids:
  github_repo: containerd/containerd
  purl: pkg:github/containerd/containerd@v2.4.3
  context7_id: /containerd/containerd
links:
  official_site: https://containerd.io
  documentation: https://github.com/containerd/containerd/blob/main/docs/getting-started.md
  repository: https://github.com/containerd/containerd
  changelog: https://github.com/containerd/containerd/releases
  security_advisories: https://github.com/containerd/containerd/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source runtime daemon.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Actively maintained CNCF project; v2.4.3 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.4.3
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You run Kubernetes nodes (or a containerd-only host via nerdctl/ctr) and need the runtime layer itself, without a Docker daemon in between.
    evidence_ids:
    - ev-002
  - statement: You embed container execution into your own system and need a stable gRPC API for images, snapshots, and tasks.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You only need local containers on a developer laptop; Docker Desktop/Engine or Podman give a batteries-included workflow over raw containerd.
    evidence_ids:
    - ev-002
  - statement: You need image building as a first-class feature; containerd manages images but building is delegated to BuildKit or external builders.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: The canonical, minimal runtime surface at the cost of having to assemble your own CLI/user experience (ctr/nerdctl) and configuration.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:docker
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: null
  conditions: containerd is the engine Docker uses under the hood since Docker 20.10; direct containerd use removes the Docker daemon layer.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:kubernetes
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: 1.30+
  conditions: Kubernetes CRI plugin talks to containerd directly, making it the default runtime for most managed clusters.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:podman
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: null
  conditions: Podman is a daemonless direct alternative for local development where containerd's daemon model is unnecessary overhead.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - root_daemon
  - unix_socket
  trust_notes: The containerd socket is root-equivalent (any client can run privileged containers); restrict socket group membership and never expose it over a network.
evidence:
- id: ev-001
  claim: containerd v2.4.3 is published by the CNCF project on GitHub under Apache-2.0.
  source_url: https://github.com/containerd/containerd/releases
  source_tier: tier1_official_primary
  version_scope: 2.4.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official getting-started documentation covers installing containerd, configuring it, and verifying it with ctr.
  source_url: https://github.com/containerd/containerd/blob/main/docs/getting-started.md
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official containerd documentation describes namespaces, snapshotters, and content stores for image and container management.
  source_url: https://containerd.io/docs/
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official containerd releases provide Linux amd64/arm64 binary tarballs for pinned installs.
  source_url: https://github.com/containerd/containerd/releases
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
unknowns:
- Distribution packaging (packagecloud/apt repositories vs release tarballs) trails GitHub releases; the exact repository build for 2.4.3 should be confirmed before fleet rollout.
spec:
  interface: daemon
  install_methods:
  - binary_release
  - apt_repository
  - docker_image
  primary_workflows:
  - container_lifecycle
  - image_management
  - oci_runtime_invocation
  - snapshot_management
  config_files:
  - /etc/containerd/config.toml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# containerd

## Overview
containerd is the standard container runtime daemon originally extracted from Docker: it pulls and unpacks OCI images into snapshotters, creates and supervises containers through runc (or other OCI runtimes), and exposes everything over a local gRPC API. Docker Engine embeds it, Kubernetes talks to it through its built-in CRI plugin, and tools like nerdctl wrap it with a Docker-like CLI. As a CNCF-graduated project under Apache-2.0 it is the default runtime layer most container platforms depend on.

## When to use
- You run Kubernetes nodes (or a containerd-only host via nerdctl/ctr) and need the runtime layer itself, without a Docker daemon in between.
- You embed container execution into your own system and need a stable gRPC API for images, snapshots, and tasks.
- You operate container infrastructure at scale and want the reference OCI implementation that Docker and Kubernetes both build on.

## When to avoid
- You only need local containers on a developer laptop; Docker Desktop/Engine or Podman give a batteries-included workflow over raw containerd.
- You need image building as a first-class feature; containerd manages images but building is delegated to BuildKit or external builders.

## Installation and setup
Install the pinned release tarball and generate the default configuration:

```bash
curl -LO https://github.com/containerd/containerd/releases/download/v2.4.3/containerd-2.4.3-linux-amd64.tar.gz
sudo tar Cxzvf /usr/local containerd-2.4.3-linux-amd64.tar.gz
sudo mkdir -p /etc/containerd && sudo containerd config default | sudo tee /etc/containerd/config.toml >/dev/null
```

## Configuration and usage
Verify the daemon and run a first container with `ctr` (with the io.containerd.runtime.v2.runc snapshotter):

```bash
sudo systemctl enable --now containerd
sudo ctr version
sudo ctr containers ls
sudo ctr run --rm -t docker.io/library/hello-world:latest hello-world
```

## Limitations and trade-offs
- No image builder and no compose-style orchestration: pair with BuildKit/nerdctl-compose or Kubernetes for those workflows.
- The bare `ctr` CLI is an administration tool, not a desktop workflow; expect to write automation against the API.
- Configuration is file-based and unforgiving: a malformed `config.toml` leaves nodes without a runtime, so version and test configs before rollout.

## Security and trust
- Anyone who can talk to `/run/containerd/containerd.sock` can run privileged containers as root: keep the socket root-only and audit group memberships.
- Pull images by digest in production, enable the containerd ingress/content verification where your registry supports it, and scan images before deployment.

## Version notes
`v2.4.3` (2026-12-03) is the latest verified stable release as of 2026-12-11.
Kubernetes node images bundle their own containerd version; check the cluster's tested runtime version before upgrading nodes independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | containerd v2.4.3 is published by the CNCF project on GitHub under Apache-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official getting-started documentation covers installing containerd, configuring it, and verifying it with ctr. | github.com | 2026-12-11 |
| `ev-003` | Official containerd documentation describes namespaces, snapshotters, and content stores for image and container management. | containerd.io | 2026-12-11 |
| `ev-004` | Official containerd releases provide Linux amd64/arm64 binary tarballs for pinned installs. | github.com | 2026-12-11 |

**Unknowns:** Distribution packaging (packagecloud/apt repositories vs release tarballs) trails GitHub releases; the exact repository build for 2.4.3 should be confirmed before fleet rollout.
