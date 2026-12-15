---
schema_version: "2.0.0"
id: "tech:kaniko"
record_revision: 2
kind: "developer_tool"
name: "Kaniko"
aliases: []
summary: "Builds container images from a Dockerfile inside a container or CI job without a Docker daemon, pushing OCI images directly to a registry from unprivileged contexts."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "ci-cd", "kubernetes", "cli-first"]
maintainer:
  name: "GoogleContainerTools (Google)"
  type: "company"
  url: "https://cloud.google.com"
external_ids:
  github_repo: "GoogleContainerTools/kaniko"
links:
  official_site: null
  documentation: "https://github.com/GoogleContainerTools/kaniko/blob/main/README.md"
  repository: "https://github.com/GoogleContainerTools/kaniko"
  changelog: "https://github.com/GoogleContainerTools/kaniko/releases"
  pricing: null
  security_advisories: "https://github.com/GoogleContainerTools/kaniko/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source builder; CI compute and registry storage are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kaniko has no standalone website; the GitHub README is its primary documentation. The executor image runs as root inside its own container."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.24.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-05-17'
    - major: '1'
      status: current
      released_at: '2020-08-18'
fit:
  use_when:
    - statement: "CI must build images in unprivileged containers or Kubernetes jobs where a Docker daemon/socket is unavailable or forbidden."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a trusted Docker/BuildKit builder available, need BuildKit-specific frontend features, or builds exceed Kaniko's cache/context limits."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Daemonless, rootless-host builds that work anywhere containers run, traded against slower uncached builds and feature parity gaps with BuildKit."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Daemonless image-builder alternative to Docker/BuildKit for CI contexts that cannot expose a Docker daemon."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Kaniko executor commonly runs as a Kubernetes Job/pod to build and push images from inside the cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:buildah"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Kaniko README lists buildah among similar container-image build tools and contrasts their approaches."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["container_registry_credentials", "filesystem_read"]
  trust_notes: "Mount only the build context and registry credentials Kaniko needs; pin the executor image digest and never mount the host Docker socket or cloud metadata credentials."
evidence:
  - id: "ev-001"
    claim: "The GoogleContainerTools/kaniko repository publishes Kaniko under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/GoogleContainerTools/kaniko"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The official Kaniko README documents daemonless Dockerfile builds, executor flags, caching, registries, and running in Kubernetes/AKS/GKE contexts."
    source_url: "https://github.com/GoogleContainerTools/kaniko/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official GoogleContainerTools/kaniko release v1.24.0 confirms latest stable version 1.24.0."
    source_url: "https://github.com/GoogleContainerTools/kaniko/releases/tag/v1.24.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.24.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official GoogleContainerTools/kaniko releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/GoogleContainerTools/kaniko/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GoogleContainerTools/kaniko tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/GoogleContainerTools/kaniko/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kaniko README Comparison with Other Tools section lists buildah among similar tools that build container images."
    source_url: "https://github.com/GoogleContainerTools/kaniko/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Kaniko executor release/digest is not pinned in this entry; pin gcr.io/kaniko-project/executor by digest in production."
spec:
  interface: "cli"
  install_methods: ["executor container image (gcr.io/kaniko-project/executor)", "Kubernetes Job manifest"]
  primary_workflows: ["daemonless image build in CI", "build in Kubernetes job", "push to registry", "layer caching"]
  config_files: ["Dockerfile"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Kaniko

## Overview
Kaniko builds OCI container images from a Dockerfile without a Docker daemon: the executor runs as an ordinary container (in CI or as a Kubernetes Job), unpacks the base image in user space, executes build stages, and pushes the result to a registry. It exists for environments that forbid privileged daemons and Docker sockets.

## When to use
- CI must build images in unprivileged containers or Kubernetes jobs where a Docker daemon/socket is unavailable or forbidden.

## When to avoid
- You have a trusted Docker/BuildKit builder available, need BuildKit-specific frontend features, or builds exceed Kaniko's cache/context limits.

## Installation and setup
There is nothing to install on the host: run the pinned executor image with your build context mounted read-only and registry credentials supplied by CI secret injection:

```bash
docker run --rm -v "$PWD:/workspace" gcr.io/kaniko-project/executor:latest \
  --context=/workspace --dockerfile=Dockerfile \
  --destination=registry.example.com/my-app:latest
```

## Configuration and usage
In CI, pin the executor digest, enable registry layer caching where supported, and keep the context small with `.dockerignore`:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
```

## Limitations and trade-offs
- No BuildKit frontend features (named contexts, certain cache mounts); some Dockerfiles need adaptation.
- Runs as root inside its container and can be slower than a warm local daemon on large builds.

## Security and trust
- Treat executor execution like running the Dockerfile: builds are arbitrary code with registry credentials present.
- Mount credentials read-only, scope registry tokens to push-only repositories, and pin images by digest.

## Version notes
- Kaniko releases semver executor images; the exact latest digest is not pinned in this entry — pin `gcr.io/kaniko-project/executor` by digest.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GoogleContainerTools/kaniko repository publishes Kaniko under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | The official Kaniko README documents daemonless Dockerfile builds, executor flags, caching, registries, and running in Kubernetes contexts. | github.com | 2026-12-11 |

**Unknowns:** Latest stable Kaniko executor release/digest is not pinned in this entry; pin gcr.io/kaniko-project/executor by digest in production.
