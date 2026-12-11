---
schema_version: "2.0.0"
id: "tech:buildkite-agent"
record_revision: 1
kind: "developer_tool"
name: "Buildkite Agent"
aliases: ["buildkite-agent", "Buildkite runner agent"]
summary: "MIT-licensed lightweight CI runner agent that executes Buildkite pipelines on your own machines or cloud instances via a single static binary."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "ci-cd", "self-hosted", "cli-first", "containers", "security"]
maintainer:
  name: "Buildkite Pty Ltd"
  type: "company"
  url: "https://buildkite.com"
external_ids:
  github_repo: "buildkite/agent"
  context7_id: "/buildkite/agent"
links:
  official_site: "https://buildkite.com"
  documentation: "https://buildkite.com/docs/agent"
  repository: "https://github.com/buildkite/agent"
  changelog: "https://github.com/buildkite/agent/releases"
  pricing: "https://buildkite.com/pricing"
  security_advisories: "https://github.com/buildkite/agent/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed agent binary is free to run on your infrastructure; the Buildkite coordination service (pipelines, UI, artifacts at scale) is a paid SaaS, with hybrid/self-hosted options on higher tiers."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "For solo developers and small teams, up to 10 concurrent jobs and 5 active users."
    - name: "Pro"
      price_usd_month: 30
      summary: "Per active user per month for growing teams, up to 250 concurrent jobs."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing for enterprise-grade security, compliance, and scale."
platforms: ["linux", "macos", "windows"]
languages: ["Go", "YAML", "Bash"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Buildkite; v4.19.0 published 2026-12-11, verified same day via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.19.0"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You use Buildkite pipelines but want jobs to execute on your own VMs, Kubernetes pods, or container fleets instead of vendor-hosted runners."
      evidence_ids: ["ev-002"]
    - statement: "You need agents in restricted networks (no public internet on build machines beyond the Buildkite endpoint) with full control of the execution environment."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have no Buildkite organization/pipelines; the agent alone does not coordinate builds without the service (or a self-hosted coordinator)."
      evidence_ids: ["ev-002"]
    - statement: "Your repos live on GitHub and you prefer zero-agent GitHub Actions hosted runners."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Self-managed execution environments (full control, data stays in your network) trade off against provisioning agents, keeping binaries patched, and paying for the coordination SaaS."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:woodpecker-ci"
    relation: "alternative_to"
    source_version_range: ">=4.0"
    target_version_range: ">=3.0"
    conditions: "Both run YAML pipelines on self-managed agents; Woodpecker is a fully self-hosted Apache-2.0 server, Buildkite Agent pairs your runners with Buildkite's SaaS coordinator."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: null
    conditions: "Agents commonly run each step in Docker containers via the Docker plugin or Kubernetes job runner."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both execute CI jobs, with Buildkite Agent running self-hosted agents against a hosted orchestration service and GitHub Actions using GitHub-hosted or self-hosted runners."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https_to_buildkite", "agent_token", "process_execution"]
  trust_notes: "Agents execute pipeline-defined shell on your machines; issue distinct agent tokens per fleet, run untrusted fork code only on ephemeral/isolated agents, and keep agent binaries patched."
evidence:
  - id: "ev-001"
    claim: "Buildkite Agent v4.19.0 is published on GitHub under MIT on 2026-12-11."
    source_url: "https://github.com/buildkite/agent/releases/tag/v4.19.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.19.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Buildkite agent documentation covers installing agents on machines/Kubernetes, registration tokens, tags/queues, and pipeline execution."
    source_url: "https://buildkite.com/docs/agent"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Buildkite Agent lists versioned releases and changes."
    source_url: "https://github.com/buildkite/agent/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Buildkite Agent describes the product, its features, and intended use."
    source_url: "https://buildkite.com"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Buildkite pricing page lists Free, Pro at $30 per active user per month, and custom Enterprise plans."
    source_url: "https://buildkite.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Buildkite SaaS pricing/seat and concurrency terms for agent fleets change over time; verify on buildkite.com/pricing before budgeting."
spec:
  interface: "daemon"
  install_methods: ["binary_release", "homebrew", "apt", "yum", "docker"]
  primary_workflows: ["pipeline_execution", "self_hosted_runners", "queue_routing"]
  config_files: ["buildkite-agent.cfg"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Buildkite Agent

## Overview
Buildkite Agent (`buildkite-agent`) is the MIT-licensed runner binary that executes Buildkite pipelines wherever you put it: VMs, bare metal, Docker hosts, or Kubernetes pods. Buildkite's service coordinates pipelines, scheduling, and the web UI, while agents you register pull jobs matching their tags/queues and run your `pipeline.yml` steps (shell commands or container plugins) in an environment you fully control. A single static Go binary per OS/arch makes fleets easy to provision in images and autoscaling groups.

## When to use
- Buildkite users who need jobs inside a VPC/on-prem network or on specialized hardware (GPUs, licensed toolchains).
- Elastic fleets: autoscale agents in your cloud and scale to zero between builds.
- Teams wanting pipeline steps (plugins, Docker/Kubernetes executors) without vendor runner images.

## When to avoid
- Teams with no Buildkite organization — there is no coordinator to dispatch jobs to a bare agent.
- GitHub-only workflows where hosted Actions runners remove all agent operations.

## Installation and setup
Install the pinned Linux binary and verify it:

```bash
sudo curl -L -o /usr/local/bin/buildkite-agent \
  https://download.buildkite.com/agent/v4.19.0/buildkite-agent-linux-amd64
sudo chmod +x /usr/local/bin/buildkite-agent
buildkite-agent --version
```

Create an agent registration token in your Buildkite organization, then start the agent with it via environment (never commit the token):

```bash
export BUILDKITE_AGENT_TOKEN="bkua_..."
buildkite-agent start --tags "os=linux,pool=main"
```

Package managers (Homebrew/apt/Docker images) are also officially supported; pin whichever channel to 4.19.0 for fleet consistency.

## Configuration and usage
A minimal pipeline definition lives in `.buildkite/pipeline.yml`:

```yaml
steps:
  - label: "Test"
    command: "npm ci && npm run typecheck && npm test"
  - label: "Build image"
    plugins:
      - docker#v5.18.0:
          image: myorg/api
          build: .
    depends_on: ["Test"]
```

Use agent tags/queues (`--tags`, pipeline `agents:` attributes) to route GPU, macOS, or privileged jobs to the right fleet, and run under systemd/Docker/Kubernetes with log streaming back to Buildkite.

## Limitations and trade-offs
- Coordination is SaaS: pipelines/UI/artifacts depend on Buildkite's service (higher tiers add self-hosted coordination options).
- You patch and scale agent hosts yourself; a stale agent binary can change step behavior across a fleet.
- Fork/untrusted-PR execution model needs deliberate isolation (ephemeral agents) because steps run arbitrary shell by design.

## Security and trust
- Issue least-privilege agent tokens per environment/fleet and rotate them on host decommission.
- Run public-repo or fork jobs only on single-use ephemeral agents with no standing cloud credentials.
- Pin agent binaries and Docker/Kubernetes executor images by version/digest in your provisioning code.

## Version notes
- `v4.19.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest` published 2026-12-11, MIT).
- Agent and pipeline-plugin versions evolve independently; pin both in infrastructure code.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v4.19.0` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Agent install, tokens, tags/queues, pipeline execution | buildkite.com/docs/agent | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** SaaS pricing/concurrency terms should be verified on buildkite.com/pricing.
