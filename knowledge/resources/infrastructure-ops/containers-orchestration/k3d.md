---
schema_version: "2.0.0"
id: "tech:k3d"
record_revision: 1
kind: "developer_tool"
name: "k3d"
aliases: []
summary: "Local Kubernetes development tool creating lightweight K3s clusters inside Docker containers with registries, load balancers, and volume mounts for CI and local testing."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "kubernetes", "cli-first", "local-first"]
maintainer:
  name: "k3d contributors"
  type: "community"
  url: "https://k3d.io/"
external_ids:
  github_repo: "k3d-io/k3d"
links:
  official_site: "https://k3d.io/"
  documentation: "https://k3d.io/stable/"
  repository: "https://github.com/k3d-io/k3d"
  changelog: "https://github.com/k3d-io/k3d/releases"
  pricing: null
  security_advisories: "https://github.com/k3d-io/k3d/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI; Docker runtime and compute are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed upstream; k3d versions independently of the K3s and Kubernetes versions it installs."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-04-03'
    - major: '1'
      status: eol
      released_at: '2019-04-27'
      snapshot_path: "knowledge/versions/tech-k3d/1.md"
      migration_url: "https://api.github.com/repos/k3d-io/k3d/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2020-07-17'
    - major: '4'
      status: unknown
      released_at: '2021-01-20'
    - major: '5'
      status: current
      released_at: '2021-10-05'
fit:
  use_when:
    - statement: "You want fast, disposable local/CI Kubernetes clusters with Docker-native registries, port mappings, and volume mounts for development and testing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production-gauge clusters, bare-metal/HA node topologies, or host-network K3s installs rather than Docker-contained dev clusters."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Seconds-fast throwaway K3s-in-Docker clusters, traded against Docker Desktop resource limits and dev-only fidelity versus production clusters."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "k3d runs each K3s node as a Docker container and needs a working Docker engine."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:k3s"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "k3d provisions K3s distributions inside containers, exposing them through its cluster create/get/delete workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kind"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Containerised local-cluster alternative to kind: k3d builds on K3s-in-Docker with registries/load balancers, kind builds upstream Kubernetes nodes in Docker."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_socket_access", "outbound_network"]
  trust_notes: "k3d talks to the Docker socket, which is root-equivalent on the host: run it only on trusted dev machines/CI, and pin cluster images you pull."
evidence:
  - id: "ev-001"
    claim: "The k3d-io/k3d repository LICENSE is the MIT License text."
    source_url: "https://github.com/k3d-io/k3d/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official k3d documentation covers cluster create/delete, registries, load balancers, volume mounts, and CI usage."
    source_url: "https://k3d.io/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms k3d-io/k3d latest stable version 5.9.0 (accessed 2026-12-12)."
    source_url: https://github.com/k3d-io/k3d/releases/tag/v5.9.0
    source_tier: tier2_registry_advisory
    version_scope: "5.9.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:k3d: versions.tracked_majors (source: https://github.com/k3d-io/k3d/releases).'
    source_url: https://github.com/k3d-io/k3d/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/k3d-io/k3d/releases?per_page=100&page=1). github releases k3d-io/k3d: major 0 last tag v0.3.0 published 2019-04-12; major 3 first tag v3.0.0 pu…'
    source_url: https://api.github.com/repos/k3d-io/k3d/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable k3d release number is not pinned here; check k3d-io/k3d releases before pinning in dev/CI images."
spec:
  interface: "cli"
  install_methods: ["Docker required", "curl install script", "Homebrew / package managers", "go install"]
  primary_workflows: ["create/delete disposable K3s clusters in Docker", "local registries and load balancers", "CI test clusters", "volume/port mapping into nodes"]
  config_files: ["k3d cluster create flags", "YAML cluster config (--config)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# k3d

## Overview
k3d is an MIT-licensed CLI for running lightweight K3s Kubernetes clusters inside Docker containers on a developer
machine or CI runner. It wraps `k3d cluster create` workflows with local registries, load balancers, port mappings,
and volume mounts, so a throwaway cluster can be created, tested against, and deleted in seconds — primarily for local
development and automated testing, not production.

## When to use
- You want fast, disposable local/CI Kubernetes clusters with Docker-native registries, port mappings, and volume mounts for development and testing.

## When to avoid
- You need production-gauge clusters, bare-metal/HA node topologies, or host-network K3s installs rather than Docker-contained dev clusters.

## Installation and setup
Docker must be running; then install k3d and verify it can talk to the engine:

```bash
curl -s https://raw.githubusercontent.com/k3d-io/k3d/main/install.sh | bash
k3d version
docker info >/dev/null && echo docker-ok
```

## Configuration and usage
Create a cluster with an exposed API port and a local registry for fast image iterations:

```bash
k3d cluster create mycluster --api-port 6550 -p 8080:80@loadbalancer --registry-create registry.local:5001
kubectl --context k3d-mycluster get nodes
```

## Limitations and trade-offs
- Docker-contained nodes inherit Docker Desktop/daemon limits (file watching, networking, resources) and do not reproduce production node topologies.
- Cluster fidelity is K3s-in-Docker, not managed production Kubernetes: test workloads there, promote topology decisions elsewhere.

## Security and trust
- Docker socket access is effectively host-root: keep k3d off shared production hosts and treat cluster config as trusted code.
- Pin K3s and tool images in CI; unpinned pulls make test clusters non-reproducible and can silently change behaviour.

## Version notes
- k3d follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning dev/CI images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The k3d-io/k3d repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official k3d documentation covers cluster create/delete, registries, load balancers, volume mounts, and CI usage. | k3d.io | 2026-12-11 |

**Unknowns:** Latest stable k3d release number is not pinned here; check k3d-io/k3d releases before pinning in dev/CI images.
