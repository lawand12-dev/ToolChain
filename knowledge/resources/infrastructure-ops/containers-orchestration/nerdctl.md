---
schema_version: "2.0.0"
id: "tech:nerdctl"
record_revision: 2
kind: "developer_tool"
name: "nerdctl"
aliases: ["contaiNERD ctl"]
summary: "Docker-compatible CLI for containerd providing rootless container, image, network, and Compose workflows directly against the containerd daemon without Docker."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first"]
maintainer:
  name: "containerd community (CNCF)"
  type: "community"
  url: "https://containerd.io"
external_ids:
  github_repo: "containerd/nerdctl"
links:
  official_site: "https://containerd.io"
  documentation: "https://github.com/containerd/nerdctl/blob/master/docs/command-reference.md"
  repository: "https://github.com/containerd/nerdctl"
  changelog: "https://github.com/containerd/nerdctl/releases"
  pricing: null
  security_advisories: "https://github.com/containerd/nerdctl/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; the containerd host and registries are separate infrastructure."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "nerdctl tracks containerd feature development ahead of Docker; pin nerdctl and containerd versions together in automation."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-12-09'
    - major: '1'
      status: unknown
      released_at: '2022-10-21'
    - major: '2'
      status: current
      released_at: '2024-11-06'
fit:
  use_when:
    - statement: "You run containers on containerd directly (rootless or Kubernetes hosts) and want Docker-like commands without a Docker daemon."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your team workflow depends on Docker Desktop/Compose tooling and Docker-ecosystem integrations nerdctl does not replicate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Cutting-edge containerd features and rootless operation in a familiar CLI, traded against Docker-compat gaps and a smaller ecosystem."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:containerd"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "nerdctl is the CLI client for a running containerd daemon (rootful or rootless) and its containerd-serviced namespaces."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Docker-compatible command surface as an alternative CLI where the runtime is containerd instead of dockerd."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker-compose"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use nerdctl compose with Docker Compose files such as docker-compose.yaml."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["containerd_socket_access", "registry_credentials", "outbound_network"]
  trust_notes: "Access to the containerd socket is host-root-equivalent for rootful setups: prefer rootless nerdctl for untrusted workloads and scope socket access like sudo."
evidence:
  - id: "ev-001"
    claim: "The containerd/nerdctl repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/containerd/nerdctl/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The nerdctl command reference covers run/build/compose, rootless operation, networking, and containerd namespaces."
    source_url: "https://github.com/containerd/nerdctl/blob/master/docs/command-reference.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official containerd/nerdctl release v2.4.3 confirms latest stable version 2.4.3."
    source_url: "https://github.com/containerd/nerdctl/releases/tag/v2.4.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.4.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official containerd/nerdctl releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/containerd/nerdctl/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official containerd/nerdctl releases page lists versioned releases with publication dates."
    source_url: "https://github.com/containerd/nerdctl/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nerdctl README states nerdctl supports Docker Compose (nerdctl compose up) and shows running containers from docker-compose.yaml."
    source_url: "https://raw.githubusercontent.com/containerd/nerdctl/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable nerdctl and compatible containerd release numbers are not pinned here; check containerd/nerdctl releases before pinning."
spec:
  interface: "cli"
  install_methods: ["binary release tarball", "OS/package manager builds"]
  primary_workflows: ["run/ps/logs container lifecycle", "image pull/build/push", "nerdctl compose projects", "rootless container operation"]
  config_files: ["compose.yaml (via nerdctl compose)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# nerdctl

## Overview
nerdctl ("contaiNERD ctl") is the Apache-2.0, Docker-compatible CLI for containerd: `nerdctl run`, `build`, `compose`, networking, and registry workflows operate directly on the containerd daemon, rootless or rootful, with no dockerd in between. Its stated goal is exposing cutting-edge containerd features (rootless containers, CNI networking, image encryption, lazy pulling) that the Docker CLI does not surface.

## When to use
- You run containers on containerd directly (rootless or Kubernetes hosts) and want Docker-like commands without a Docker daemon.

## When to avoid
- Your team workflow depends on Docker Desktop/Compose tooling and Docker-ecosystem integrations nerdctl does not replicate.

## Installation and setup
Install containerd, then unpack a nerdctl release onto your PATH and confirm it talks to the daemon:

```bash
tar xzf nerdctl-<version>-linux-amd64.tar.gz -C /usr/local/bin nerdctl
nerdctl version
nerdctl ps
```

## Configuration and usage
Commands mirror Docker where practical, including Compose projects from `compose.yaml`:

```bash
nerdctl run -d --name web -p 8080:80 nginx
nerdctl compose up -d
nerdctl images
```

## Limitations and trade-offs
- Docker compatibility is best-effort: flags, Compose features, and Desktop integrations can diverge between releases.
- Rootless networking/port behaviour depends on host sysctl/userns setup; port <1024 and some CNI modes need host tuning.

## Security and trust
- The containerd socket grants host-level container control: restrict it like sudo and prefer rootless mode for CI/untrusted code.
- `nerdctl build` runs Dockerfile steps locally; apply the same untrusted-build isolation as any image builder.

## Version notes
- nerdctl follows semver on its 2.x line (containerd/nerdctl v2 module); the exact latest stable release is not pinned — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The containerd/nerdctl repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | The nerdctl command reference covers run/build/compose, rootless operation, networking, and containerd namespaces. | github.com | 2026-12-11 |

**Unknowns:** Latest stable nerdctl and compatible containerd release numbers are not pinned here; check containerd/nerdctl releases before pinning.
