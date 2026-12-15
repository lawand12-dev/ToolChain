---
schema_version: "2.0.0"
id: "tech:apptainer"
record_revision: 2
kind: "developer_tool"
name: "Apptainer"
aliases: ["Singularity (legacy name)"]
summary: "Container platform for HPC and research computing running OCI and Apptainer (SIF) images unprivileged and rootless, with GPU, MPI, and filesystem integration for cluster workloads."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first", "self-hosted"]
maintainer:
  name: "Apptainer community (Linux Foundation)"
  type: "foundation"
  url: "https://apptainer.org/"
external_ids:
  github_repo: "apptainer/apptainer"
links:
  official_site: "https://apptainer.org/"
  documentation: "https://apptainer.org/docs/"
  repository: "https://github.com/apptainer/apptainer"
  changelog: "https://github.com/apptainer/apptainer/releases"
  pricing: null
  security_advisories: "https://github.com/apptainer/apptainer/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI for HPC clusters; cluster compute and storage are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream (successor to Singularity); Linux-only by design for HPC/shared-filesystem environments."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2021-12-10"
    - major: '1'
      status: current
      released_at: "2022-03-03"
fit:
  use_when:
    - statement: "You run containerised HPC/research workloads (MPI, GPU, shared filesystems) on Linux clusters where containers must execute as the invoking user."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run cloud-native Docker/Kubernetes services, or you need containers on macOS/Windows or rootful daemon-based workflows."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Secure-by-default unprivileged HPC containers with GPU/MPI integration, traded against a Linux/HPC-centred model unlike Docker's service model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Unprivileged, daemonless execution of OCI/SIF images as an alternative to rootful Docker services on HPC systems."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:podman"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Rootless container execution alternative to Podman where HPC job schedulers, MPI, and shared filesystems are the centre of the workflow."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Building Apptainer from source requires the Go toolchain declared in go.mod."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["unprivileged_containers", "outbound_network"]
  trust_notes: "Apptainer runs images as the invoking user without a daemon, but image contents are still code: verify signatures/sources and run untrusted jobs under cluster policy."
evidence:
  - id: "ev-001"
    claim: "The apptainer/apptainer repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/apptainer/apptainer/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Apptainer documentation covers image building/pulling, SIF/OCI execution, GPU/MPI support, and HPC integration."
    source_url: "https://apptainer.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official apptainer/apptainer release v1.6.0 confirms latest stable version 1.6.0."
    source_url: "https://github.com/apptainer/apptainer/releases/tag/v1.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.6.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official apptainer/apptainer releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/apptainer/apptainer/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official apptainer/apptainer go.mod declares module github.com/apptainer/apptainer with go 1.26.10."
    source_url: "https://raw.githubusercontent.com/apptainer/apptainer/main/go.mod"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Apptainer release number is not pinned here; check apptainer/apptainer releases before pinning on clusters."
spec:
  interface: "cli"
  install_methods: ["OS packages (.deb/.rpm)", "source build (Go/Make)"]
  primary_workflows: ["build/pull OCI and SIF images", "run/exec HPC jobs unprivileged", "GPU/MPI container execution", "bind-mount shared filesystems"]
  config_files: ["apptainer.conf", "definition (.def) files"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Apptainer

## Overview
Apptainer (successor to Singularity) is the Apache-2.0 container platform built for HPC and research computing: it
runs OCI images and its own single-file SIF images unprivileged, as the invoking user, with no daemon — integrating
with job schedulers, MPI, GPUs, and shared parallel filesystems. It deliberately rejects Docker's rootful-service
model in favour of shared-cluster security and workflow norms.

## When to use
- You run containerised HPC/research workloads (MPI, GPU, shared filesystems) on Linux clusters where containers must execute as the invoking user.

## When to avoid
- You run cloud-native Docker/Kubernetes services, or you need containers on macOS/Windows or rootful daemon-based workflows.

## Installation and setup
Install from your distro packages (or cluster admin builds), then pull and run a test image unprivileged:

```bash
apptainer --version
apptainer pull docker://alpine:latest
apptainer exec alpine_latest.sif cat /etc/os-release
```

## Configuration and usage
Build images from definition files (or convert OCI images), and bind-mount cluster filesystems at run time:

```bash
apptainer build myapp.sif myapp.def
apptainer exec --nv -B $PWD/data:/data myapp.sif ./run.sh
```

## Limitations and trade-offs
- Linux/HPC-centred: no macOS/Windows hosts, no Docker daemon/Compose model, and image formats differ from cloud-native workflows.
- Scheduler/GPU/MPI integration quality depends on cluster configuration; test on the target system, not just a laptop.

## Security and trust
- Unprivileged execution reduces host risk, but containers still run arbitrary code as your user: pin/sign images and follow cluster acceptable-use policy.
- Verify pulled images (signatures/digests) especially before running on shared clusters with other users' data.

## Version notes
- Apptainer follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning cluster installs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apptainer/apptainer repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Apptainer documentation covers image building/pulling, SIF/OCI execution, GPU/MPI support, and HPC integration. | apptainer.org | 2026-12-11 |

**Unknowns:** Latest stable Apptainer release number is not pinned here; check apptainer/apptainer releases before pinning on clusters.
