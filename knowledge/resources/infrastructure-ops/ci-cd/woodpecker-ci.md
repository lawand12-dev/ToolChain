---
schema_version: "2.0.0"
id: "tech:woodpecker-ci"
record_revision: 1
kind: "cloud_service"
name: "Woodpecker CI"
aliases: ["woodpecker", "Woodpecker"]
summary: "Apache-2.0 open-source CI/CD server with lightweight agents, YAML pipelines in-repo, and pluggable forges (GitHub, GitLab, Gitea) for self-hosted automation."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "ci-cd", "self-hosted", "containers", "yaml", "security"]
maintainer:
  name: "Woodpecker CI Contributors"
  type: "community"
  url: "https://woodpecker-ci.org"
external_ids:
  github_repo: "woodpecker-ci/woodpecker"
  context7_id: "/woodpecker-ci/woodpecker"
links:
  official_site: "https://woodpecker-ci.org"
  documentation: "https://woodpecker-ci.org/docs/intro"
  repository: "https://github.com/woodpecker-ci/woodpecker"
  changelog: "https://github.com/woodpecker-ci/woodpecker/releases"
  security_advisories: "https://github.com/woodpecker-ci/woodpecker/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server and agents are free to self-host; you pay only for your own infrastructure (hosts, registries, cloud VMs)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["YAML", "Go", "Starlark"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained community fork lineage (ex-Drone); v3.21.0 verified on 2026-12-11 via GitHub releases and Docker Hub tags."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.21.0"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You self-host Git (GitHub/GitLab/Gitea/Bitbucket) and want CI pipelines defined by YAML in the repo without depending on a vendor's hosted runners."
      evidence_ids: ["ev-002"]
    - statement: "You want containerized steps on your own agents, including Docker-in-Docker style builds and Kubernetes-backed execution."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your repos live on GitHub and you prefer zero-ops hosted runners with marketplace actions (GitHub Actions fits better)."
      evidence_ids: ["ev-002"]
    - statement: "You cannot operate a long-lived CI server/agent fleet (upgrades, agents, secrets) yourself."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full infrastructure control and no per-minute runner fees trade off against operating the server, agents, database, and upgrades yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Both run YAML pipelines on repo events; Woodpecker is self-hosted Apache-2.0, GitHub Actions is GitHub-hosted."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Pipeline steps execute as containers via the Docker/Kubernetes/local backends Woodpecker agents provide."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:buildkite-agent"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both run CI pipelines on user-controlled agents, with Woodpecker CI providing a self-hosted server and Buildkite Agent connecting to a hosted orchestration service."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["forge_oauth_app", "agent_registration_token", "container_runtime"]
  trust_notes: "The Woodpecker server holds forge tokens and registry credentials; restrict agent labels for privileged steps, protect the server behind TLS/SSO, and never run fork PR code on unlabeled privileged agents."
evidence:
  - id: "ev-001"
    claim: "Woodpecker CI v3.21.0 is published on GitHub under Apache-2.0 (Docker images woodpeckerci/woodpecker-server:v3.21.0 and agent exist)."
    source_url: "https://github.com/woodpecker-ci/woodpecker/releases/tag/v3.21.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.21.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Woodpecker documentation covers server/agent deployment with Docker or Kubernetes, YAML pipelines, forge integrations, and secrets."
    source_url: "https://woodpecker-ci.org/docs/intro"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Woodpecker CI lists versioned releases and changes."
    source_url: "https://github.com/woodpecker-ci/woodpecker/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Woodpecker CI describes the product, its features, and intended use."
    source_url: "https://woodpecker-ci.org"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact production deployment topology (database, ingress, agent backends) per forge lives in the v3.21 deployment docs; follow those for the pinned version."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["YAML pipelines", "REST"]
  auth_methods: ["OAuth2 (forge)", "OIDC", "agent_token"]
  regions_summary: "Self-hosted server plus self-managed agents (Docker/Kubernetes/local backends) on your own infrastructure"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "High; pipelines are YAML in your repository and steps are ordinary container images/scripts"
---

# Woodpecker CI

## Overview
Woodpecker CI is an Apache-2.0, self-hosted continuous-integration server evolved from the Drone CI codebase. A central server connects to your forge (GitHub, GitLab, Gitea, Bitbucket), watches for events, and dispatches YAML-defined pipelines (`.woodpecker/` workflows in the repo) to lightweight agents that execute each step as a container (Docker/Kubernetes/local backends). Because agents are ordinary machines or clusters you control, there are no per-minute hosted-runner fees and builds can reach internal networks and registries directly.

## When to use
- Self-hosted forges (especially Gitea/GitLab) needing first-class CI without a vendor SaaS.
- Pipelines needing Docker/Kubernetes builds, internal network access, or specialized agent hardware.
- Teams that want pipeline definitions and secrets owned entirely in their own infrastructure.

## When to avoid
- GitHub-only repos where managed runners and the Actions marketplace remove all ops burden.
- Small teams unable to operate/patch a CI server and agent fleet.

## Installation and setup
Run the pinned server and one agent with Docker Compose (configure your forge OAuth app and secrets per the deployment docs):

```bash
mkdir woodpecker && cd woodpecker
cat > docker-compose.yml <<'EOF'
services:
  woodpecker-server:
    image: woodpeckerci/woodpecker-server:v3.21.0
    ports: ["8000:8000"]
    environment:
      WOODPECKER_SERVER_HOST: ci.example.com
      WOODPECKER_DATABASE_DRIVER: postgres
    volumes: ["./data:/var/lib/woodpecker"]
  woodpecker-agent:
    image: woodpeckerci/woodpecker-agent:v3.21.0
    environment:
      WOODPECKER_SERVER: woodpecker-server:9000
      WOODPECKER_AGENT_SECRET: ${WOODPECKER_AGENT_SECRET:?set-a-long-random-secret}
    volumes: ["/var/run/docker.sock:/var/run/docker.sock"]
EOF
docker compose up -d
```

Put the server behind TLS and your identity provider before exposing it beyond a LAN/VPN.

## Configuration and usage
Define a pipeline as YAML in the repository (`.woodpecker/test.yml`):

```yaml
when:
  event: [pull_request, push]
steps:
  - name: test
    image: node:22-alpine
    commands:
      - npm ci
      - npm run typecheck && npm test
services:
  postgres:
    image: postgres:16-alpine
```

Secrets are injected from the server UI/API per-repo/per-org (never committed), and pipeline `depends_on`/`runs_on` labels route steps to appropriately labeled agents.

## Limitations and trade-offs
- You own server upgrades, database backups, agent patching, and Docker-socket security posture.
- No hosted runner marketplace: every step image/script is yours to maintain.
- Kubernetes/Docker backend capabilities differ; test privileged DinD flows explicitly before relying on them.

## Security and trust
- Restrict who can register agents and which labels can run privileged steps; fork-triggered pipelines must not land on agents with host Docker socket access beyond intended isolation.
- Rotate forge OAuth secrets and `WOODPECKER_AGENT_SECRET`; scope registry tokens per pipeline.
- Pin step images by digest in production pipelines to avoid silent supply-chain changes.

## Version notes
- `v3.21.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0; Docker Hub `woodpeckerci/woodpecker-server:v3.21.0`).
- Minor upgrades occasionally migrate server/database schema; back up the Woodpecker database before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.21.0` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Server/agent deployment, YAML pipelines, forge integrations | woodpecker-ci.org/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Production topology per forge should follow the v3.21 deployment docs.
