---
schema_version: "2.0.0"
id: "tech:docker-compose"
record_revision: 2
kind: "developer_tool"
name: "Docker Compose"
aliases: ["docker compose", "compose.yaml"]
summary: "Apache-2.0 Compose plugin defining multi-container Docker applications in compose.yaml and managing their lifecycle with docker compose up/down/logs."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "containers", "cli-first", "yaml", "local-first", "ci-cd"]
maintainer:
  name: "Docker, Inc. and Compose contributors"
  type: "company"
  url: "https://docs.docker.com/compose/"
external_ids:
  github_repo: "docker/compose"
links:
  official_site: "https://docs.docker.com/compose/"
  documentation: "https://docs.docker.com/compose/compose-file/"
  repository: "https://github.com/docker/compose"
  changelog: "https://github.com/docker/compose/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source plugin; Docker Engine/Desktop terms are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Compose V2 ships as the docker compose plugin; the standalone docker-compose binary is legacy."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.8.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-03-03'
    - major: '1'
      status: eol
      released_at: '2014-10-16'
      snapshot_path: "knowledge/versions/tech-docker-compose/1.md"
      migration_url: "https://api.github.com/repos/docker/compose/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2021-09-28'
    - major: '5'
      status: current
      released_at: '2025-12-02'
fit:
  use_when:
    - {statement: "You need to run a multi-service app (app plus database or cache) locally or in CI from one declarative compose.yaml.", evidence_ids: ["ev-002"]}
    - {statement: "You want one command to build, start, stop, and inspect a development stack without hand-written docker run lines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need production-grade scheduling, scaling, or self-healing across hosts; use Kubernetes instead.", evidence_ids: ["ev-002"]}
    - {statement: "You only run a single container; plain docker run is simpler than a Compose file.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Fast, reproducible local multi-container stacks, traded against single-host scope and no built-in orchestration HA.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docker", relation: "requires", source_version_range: null, target_version_range: null, conditions: "Compose drives the Docker Engine API to build and run the containers it declares.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:kubernetes", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Single-host Compose stacks versus clustered Kubernetes deployments, chosen by scale and HA needs.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:podman", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "podman compose runs a compose provider such as docker-compose against the local Podman socket.", status: "verified", evidence_ids: ["ev-006"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["docker_socket", "network_access", "filesystem_read_write"]
  trust_notes: "Compose files and images execute build steps and containers with Docker socket access: pin image digests, review third-party images, and never mount the Docker socket into untrusted services."
evidence:
  - {id: "ev-001", claim: "The docker/compose repository publishes Docker Compose under the Apache-2.0 licence.", source_url: "https://github.com/docker/compose", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Compose documentation covers compose.yaml service definitions and the docker compose up/down/logs/ps lifecycle commands.", source_url: "https://docs.docker.com/compose/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official docker/compose release v5.8.1 confirms latest stable version 5.8.1."
    source_url: https://github.com/docker/compose/releases/tag/v5.8.1
    source_tier: "tier1_official_primary"
    version_scope: "5.8.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official docker/compose releases list the 0.x, 1.x, 2.x, and 5.x release lines with 5.x current."
    source_url: https://github.com/docker/compose/releases
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub releases API for docker/compose records the 5.x line since 2025-12-02 and earlier major lines."
    source_url: https://api.github.com/repos/docker/compose/releases?per_page=100&page=1
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Podman documentation states podman compose wraps an external compose provider such as docker-compose and connects it to the local Podman socket."
    source_url: https://docs.podman.io/en/latest/markdown/podman-compose.1.html
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Profile, override-file, and Compose Spec feature behaviour varies by plugin version; pin the version in CI."
spec:
  interface: "cli"
  install_methods: ["docker desktop bundled plugin", "docker cli plugin package per official docs", "standalone binary (legacy)"]
  primary_workflows: ["define-services-in-compose-yaml", "build-and-start-stack", "inspect-logs-and-ps", "stop-and-teardown-stack"]
  config_files: ["compose.yaml", "compose.override.yaml", ".env"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Docker Compose

## Overview

Docker Compose defines multi-container applications in a YAML `compose.yaml` file — services, images or builds, ports, volumes, and networks — and manages the whole stack from the `docker compose` CLI plugin. Each service can also reference profiles and override files, so the same file drives local development, CI service containers, and simple single-host deployments without hand-written `docker run` invocations.

## When to use

- You need to run a multi-service app (app plus database or cache) locally or in CI from one declarative compose.yaml.
- You want one command to build, start, stop, and inspect a development stack without hand-written docker run lines.

## When to avoid

- You need production-grade scheduling, scaling, or self-healing across hosts; use Kubernetes instead.
- You only run a single container; plain docker run is simpler than a Compose file.

## Installation and setup

Compose V2 ships bundled with Docker Desktop and as a Docker CLI plugin on Linux:

```bash
docker compose version
docker info >/dev/null && echo "engine reachable"
```

## Configuration and usage

A minimal app-plus-database stack, driven entirely from the CLI:

```yaml
services:
  web:
    build: .
    ports: ["3000:3000"]
    environment: ["DATABASE_URL=postgres://db:5432/app"]
    depends_on: [db]
  db:
    image: postgres:16-alpine
    volumes: ["db-data:/var/lib/postgresql/data"]
volumes: { db-data: {} }
```

```bash
docker compose up -d --build
docker compose ps && docker compose logs -f web
docker compose down -v   # add -v only when you intend to drop volumes
```

## Limitations and trade-offs

- Single-host only: no scheduling, rolling upgrades, or self-healing across machines.
- `depends_on` orders container start, not application readiness; healthchecks are still needed for slow neighbours.
- Environment interpolation and override merging can surprise; keep secrets out of committed `.env` files.

## Security and trust

- Review every image and build step before running `docker compose up`; Compose executes them with your Docker access.
- Pin third-party images by digest in shared stacks and avoid mounting `/var/run/docker.sock` into services.
- Inject secrets via environment or secret files that are not committed, never hard-coded in `compose.yaml`.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Compose V2 (the `docker compose` plugin) supersedes the legacy standalone `docker-compose` binary.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | docker/compose repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Compose documentation | docs.docker.com | 2026-12-11 |

**Unknowns:** Exact latest stable Compose release was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Profile, override-file, and Compose Spec feature behaviour varies by plugin version; pin the version in CI.
