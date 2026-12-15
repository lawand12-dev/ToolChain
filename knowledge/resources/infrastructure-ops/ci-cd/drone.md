---
schema_version: "2.0.0"
id: "tech:drone"
record_revision: 2
kind: "developer_tool"
name: "Drone CI"
aliases: ["Drone"]
summary: "Container-native CI server defining pipelines as YAML (.drone.yml) executed by lightweight runner agents in Docker or Kubernetes from Git webhooks."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "self-hosted", "ci-cd", "containers", "git"]
maintainer:
  name: "Drone (Harness)"
  type: "company"
  url: "https://www.drone.io"
external_ids:
  github_repo: "drone/drone"
links:
  official_site: "https://www.drone.io"
  documentation: "https://docs.drone.io/"
  repository: "https://github.com/drone/drone"
  changelog: "https://github.com/drone/drone/releases"
  pricing: null
  security_advisories: "https://github.com/drone/drone/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server self-hosted via Docker/Kubernetes; compute, runners, and any Harness commercial features are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Drone is now part of Harness; confirm which features are in the Apache-2.0 server versus commercial Harness CI before designing around them."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.28.3"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2021-07-02"
    - major: '3'
      status: unknown
      released_at: "2024-09-25"
fit:
  use_when:
    - statement: "You want a lightweight self-hosted CI where every pipeline step runs in a container and pipelines are plain YAML in the repo."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted turnkey CI with managed runners and marketplace actions, or non-container/host-based build steps as the centre of workflows."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal, container-everywhere Kubernetes/Docker runners, traded against a smaller plugin/marketplace ecosystem than GitHub Actions."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Drone server and Docker runners execute each pipeline step in a container on a Docker host."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Kubernetes runner executes pipeline steps as pods, scaling runners with the cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Drone pipelines trigger from source-control push, pull request, and tag events and can limit execution by git branch."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_repository_access", "container_runtime_access", "webhook_secrets"]
  trust_notes: "Runner agents execute repo pipelines with mounted secrets: scope secrets per step/pipeline, validate webhooks, and isolate fork/PR builds from production credentials."
evidence:
  - id: "ev-001"
    claim: "The drone/drone repository LICENSE on the main branch is the Apache License 2.0 text."
    source_url: "https://github.com/drone/drone/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Drone documentation covers .drone.yml pipelines, server setup, Docker/Kubernetes/SSH runners, secrets, and extensions."
    source_url: "https://docs.drone.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official drone/drone release v2.28.3 confirms latest stable version 2.28.3."
    source_url: "https://github.com/drone/drone/releases/tag/v2.28.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.28.3"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official drone/drone releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/drone/drone/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Drone trigger documentation states the source control system sends a webhook on push, pull request, or tag, and the branch trigger limits execution based on the git branch."
    source_url: "https://docs.drone.io/pipeline/triggers/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Drone release number is not pinned here; check drone/drone releases and confirm Apache-2.0 versus Harness commercial feature boundaries."
spec:
  interface: "daemon"
  install_methods: ["Docker image drone/drone (server)", "Kubernetes runner / Docker runner agents"]
  primary_workflows: ["YAML pipeline per commit", "containerized build/test/release steps", "runner pools in Docker or Kubernetes", "webhook-triggered builds"]
  config_files: [".drone.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Drone CI

## Overview
Drone CI is the Apache-2.0, container-native CI server now stewarded by Harness: pipelines are declared in `.drone.yml` in the repository, the server reacts to Git webhooks, and runner agents (Docker, Kubernetes, SSH, or cloud runners) execute every step inside a container. Its design centre is a small server plus ephemeral, disposable runners rather than long-lived build agents.

## When to use
- You want a lightweight self-hosted CI where every pipeline step runs in a container and pipelines are plain YAML in the repo.

## When to avoid
- You need a hosted turnkey CI with managed runners and marketplace actions, or non-container/host-based build steps as the centre of workflows.

## Installation and setup
Run the server with Docker next to a runner, backed by its database and Git forge OAuth/webhook configuration per official docs:

```bash
docker run -d --name drone-server \
  -e DRONE_GITHUB_SERVER=https://github.com \
  -e DRONE_GITHUB_CLIENT_ID="$CLIENT_ID" -e DRONE_GITHUB_CLIENT_SECRET="$SECRET" \
  -e DRONE_RPC_SECRET="$RPC_SECRET" -e DRONE_SERVER_HOST="ci.example.org" \
  -p 80:80 -p 443:443 drone/drone
```

## Configuration and usage
Pipelines declare container steps with images and commands; secrets are injected by the server, never committed:

```yaml
kind: pipeline
type: docker
name: default
steps:
  - name: test
    image: golang:1.22
    commands:
      - go test ./...
```

## Limitations and trade-offs
- Container-everywhere is a constraint: steps needing host tools or privileged operations need custom images or SSH runners.
- Feature boundaries between Apache-2.0 Drone and commercial Harness CI evolve; verify each capability against the build you deploy.

## Security and trust
- Scope secrets to individual steps (`when:`/path conditions) and treat pipeline YAML from forks as untrusted code.
- Runner hosts can reach registries and cloud metadata paths: isolate networks and rotate the shared RPC secret between server and agents.

## Version notes
- Drone follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning server/runner image tags.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The drone/drone repository LICENSE on the main branch is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Drone documentation covers .drone.yml pipelines, server setup, Docker/Kubernetes/SSH runners, secrets, and extensions. | docs.drone.io | 2026-12-11 |

**Unknowns:** Latest stable Drone release number is not pinned here; check drone/drone releases and confirm Apache-2.0 versus Harness commercial feature boundaries.
