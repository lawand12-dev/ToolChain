---
schema_version: "2.0.0"
id: "tech:kamal"
record_revision: 2
kind: "developer_tool"
name: "Kamal"
aliases: ["Kamal Deploy"]
summary: "Open-source deployment tool from 37signals that ships containerised apps to any SSH-reachable server with zero-downtime deploys, rolling restarts, and accessories."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "37signals (Basecamp)"
  type: "company"
  url: "https://37signals.com"
external_ids:
  github_repo: "basecamp/kamal"
links:
  official_site: "https://kamal-deploy.org"
  documentation: "https://kamal-deploy.org/docs/"
  repository: "https://github.com/basecamp/kamal"
  changelog: "https://github.com/basecamp/kamal/releases"
  pricing: null
  security_advisories: "https://github.com/basecamp/kamal/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source tool; target servers, registries, and load balancers are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos"]
languages: ["Ruby", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kamal 2 is the current major line; Kamal 1 configuration differs, so pin the major version when adopting."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.12.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2023-02-11'
    - major: '1'
      status: unknown
      released_at: '2023-09-19'
    - major: '2'
      status: current
      released_at: '2024-09-26'
fit:
  use_when:
    - statement: "You run containerised web apps on your own VMs and want zero-downtime, rolling deploys over SSH without Kubernetes or a PaaS bill."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need cluster scheduling, autoscaling, or multi-cloud orchestration, or your platform has no SSH-reachable Docker hosts."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Bare-metal/cloud-VM simplicity with Traefik routing, traded against building and operating servers, registries, and backups yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kamal builds container images (locally or remotely) and runs them with Docker on target servers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:traefik"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kamal uses a Traefik proxy on servers to route traffic to the new container during zero-downtime deploys."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ruby"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kamal installs via RubyGems (gem install kamal) when a Ruby environment is available; a Docker container option is documented otherwise."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "RubyGems"
  openssf_scorecard: null
  permissions_required: ["ssh_server_access", "container_registry_access", "outbound_network"]
  trust_notes: "Kamal deploy credentials can replace production containers over SSH: use scoped keys in CI, protect registry credentials, and review deploy.yml like production code."
evidence:
  - id: "ev-001"
    claim: "The basecamp/kamal repository publishes Kamal under the MIT license on GitHub."
    source_url: "https://github.com/basecamp/kamal"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Kamal documentation covers deploy.yml, zero-downtime deploys, rolling restarts, accessories, registries, and Traefik proxying."
    source_url: "https://kamal-deploy.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official basecamp/kamal release v2.12.0 confirms latest stable version 2.12.0."
    source_url: "https://github.com/basecamp/kamal/releases/tag/v2.12.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.12.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official basecamp/kamal releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/basecamp/kamal/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official basecamp/kamal tags page lists tagged releases used for tracked-major lifecycle classification."
    source_url: "https://github.com/basecamp/kamal/tags"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kamal installation documentation states that with a Ruby environment Kamal can be installed globally with gem install kamal."
    source_url: "https://kamal-deploy.org/docs/installation/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Kamal release number is not pinned in this entry; check basecamp/kamal releases before pinning a version."
spec:
  interface: "cli"
  install_methods: ["RubyGem (gem install kamal)", "container image ghcr.io/basecamp/kamal"]
  primary_workflows: ["zero-downtime deploy", "rolling restart", "accessory services", "remote builds"]
  config_files: ["config/deploy.yml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Kamal

## Overview
Kamal is 37signals' MIT-licensed deployment tool (extracted from the team behind Ruby on Rails) that deploys containerised web apps to any SSH-reachable server: it builds and pushes images, boots new containers behind a Traefik proxy, drains old ones, and manages accessory services such as databases. No Kubernetes, no vendor cloud required.

## When to use
- You run containerised web apps on your own VMs and want zero-downtime, rolling deploys over SSH without Kubernetes or a PaaS bill.

## When to avoid
- You need cluster scheduling, autoscaling, or multi-cloud orchestration, or your platform has no SSH-reachable Docker hosts.

## Installation and setup
Install the gem (pin the major line), initialise `config/deploy.yml`, provision Docker on targets, then deploy:

```bash
gem install kamal
kamal init
kamal deploy
```

## Configuration and usage
`config/deploy.yml` declares service, image, servers, registry, and environment; secrets come from your shell/CI env:

```yaml
service: my-app
image: registry.example.com/my-app
servers:
  - web-1.example.com
proxy:
  ssl: true
registry:
  server: registry.example.com
env:
  clear:
    NODE_ENV: production
```

## Limitations and trade-offs
- Servers, TLS certificates, registries, and backups are yours to operate; Kamal handles deployment mechanics only.
- Kamal 1-to-2 configuration changes require deliberate migration; pin versions in CI.

## Security and trust
- Keep SSH deploy keys scoped and short-lived in CI; never commit registry passwords or `.env` secrets.
- Review `deploy.yml` changes like infrastructure code — they decide what runs in production.

## Version notes
- Kamal follows semver on the 2.x line; the exact latest stable release is not pinned here — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The basecamp/kamal repository publishes Kamal under the MIT license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Kamal documentation covers deploy.yml, zero-downtime deploys, rolling restarts, accessories, registries, and Traefik proxying. | kamal-deploy.org | 2026-12-11 |

**Unknowns:** Latest stable Kamal release number is not pinned in this entry; check basecamp/kamal releases before pinning a version.
