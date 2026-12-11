---
schema_version: "2.0.0"
id: "tech:docker"
record_revision: 1
kind: "developer_tool"
name: "Docker Engine (Moby)"
aliases: ["docker", "moby"]
summary: "Industry-standard OCI container engine and BuildKit image toolchain for reproducible local development, packaging, and deployment."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first", "self-hosted"]
maintainer:
  name: "Docker Inc. / Moby Project"
  type: "company"
  url: "https://www.docker.com"
external_ids:
  context7_id: "/moby/moby"
  github_repo: "moby/moby"
links:
  official_site: "https://www.docker.com"
  documentation: "https://docs.docker.com"
  repository: "https://github.com/moby/moby"
  changelog: "https://github.com/moby/moby/releases"
  pricing: "https://www.docker.com/pricing/"
  security_advisories: "https://github.com/moby/moby/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Docker Engine (Linux/Moby) is Apache-2.0 open source; Docker Desktop requires a paid subscription for larger commercial organizations."
  status: "verified"
  evidence_ids: ["ev-002", "ev-003", "ev-005"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Free plan with 1 user, 100 Docker Hub pulls per hour, and 1 private repository as listed on the pricing page."
    - name: "Teams"
      price_usd_month: 15
      summary: "Teams at $15 per user per month with Docker Scout scanning and policy controls."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom enterprise pricing via contact sales."
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Distinguish open-source Docker Engine (Moby) from commercially licensed Docker Desktop."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "29.10.1"
  lts: null
  tracked_majors:
    - major: "29"
      status: "current"
      released_at: "2026-11-24"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need reproducible multi-service local stacks (Docker Compose) and standard OCI container image builds with BuildKit."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "Your organization requires strictly daemonless rootless containers without Docker Desktop commercial licensing on macOS/Windows (compare Podman or Colima)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Universal OCI ecosystem compatibility balanced against daemon privileges and Docker Desktop commercial licensing rules."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Standard local development runner for pinned PostgreSQL container images."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitHub Actions builds and publishes Docker images in CI pipelines."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Docker images are deployed as the container workload format on Kubernetes."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["container_daemon_socket"]
  trust_notes: "Access to /var/run/docker.sock is root-equivalent on Linux; keep Engine patched (v29.10.1 fixed CVE-2026-135844 and CVE-2026-135124)."
evidence:
  - id: "ev-001"
    claim: "GitHub release docker-v29.10.1 published 2026-11-24 updating BuildKit to v0.35.1 and patching CVE-2026-135844 / CVE-2026-135124."
    source_url: "https://github.com/moby/moby/releases/tag/docker-v29.10.1"
    source_tier: "tier1_official_primary"
    version_scope: "29.10.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Docker docs distinguish Apache-2.0 Docker Engine from commercial Docker Desktop subscription thresholds."
    source_url: "https://docs.docker.com/engine/"
    source_tier: "tier1_official_primary"
    version_scope: "29.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Docker pricing page documents Docker Desktop subscription plans for personal and commercial use."
    source_url: "https://www.docker.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: "29.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official Docker getting-started guide introduces containers, images, Compose, and building a first application."
    source_url: "https://docs.docker.com/get-started/"
    source_tier: "tier1_official_primary"
    version_scope: "29.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Docker pricing page lists a free plan, Teams at $15 per user per month, and custom Enterprise pricing."
    source_url: "https://www.docker.com/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Exact commercial employee/revenue threshold for Docker Desktop subscriptions should be confirmed on docker.com/pricing."
spec:
  interface: "daemon"
  install_methods: ["apt", "rpm", "desktop_installer"]
  primary_workflows: ["container_build", "compose_local_dev", "oci_runtime"]
  config_files: ["Dockerfile", "docker-compose.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Docker Engine (Moby)

## Overview
Docker Engine (built on the Apache-2.0 Moby project and BuildKit) packages applications and dependencies into portable OCI container images and orchestrates local multi-container stacks via Compose.

## When to use
- Reproducible CI builds, local Postgres/Redis/Qdrant development environments, and OCI image publishing.

## When to avoid
- Environments prohibiting root-owned container daemons or commercial Docker Desktop subscriptions on developer workstations (compare Podman).

## Installation and setup
```bash
docker --version
docker compose up -d
```

## Configuration and usage
Pin explicit base image tags and run container processes as a non-root `USER` inside every `Dockerfile`.

## Limitations and trade-offs
- Docker Engine on Linux is Apache-2.0, while Docker Desktop carries separate commercial subscription terms for larger companies.

## Security and trust
- Treat `/var/run/docker.sock` as root-equivalent; upgrade to `29.10.1`+ for bind-mount `docker cp` security fixes.

## Version notes
- `v29.10.1` released 2026-11-24 with BuildKit `v0.35.1`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `docker-v29.10.1` & CVE fixes | GitHub release | 2026-12-01 |
| `ev-002` | Docker Engine vs Desktop terms | docs.docker.com | 2026-12-01 |
| `ev-003` | Docker Desktop subscription plans | Docker pricing page | 2026-12-11 |
| `ev-004` | Containers and Compose introduction | Docker get started | 2026-12-11 |

**Unknowns:** Current Docker Desktop commercial threshold tiers should be checked on docker.com/pricing.
