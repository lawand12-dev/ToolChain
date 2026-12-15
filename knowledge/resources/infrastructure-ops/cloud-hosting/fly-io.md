---
schema_version: "2.0.0"
id: "tech:fly-io"
record_revision: 2
kind: "cloud_service"
name: "Fly.io"
aliases: []
summary: "Global application hosting platform deploying OCI images as lightweight Machines near users, managed via flyctl, fly.toml, and a REST API."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "Fly.io"
  type: "company"
  url: "https://fly.io"
external_ids:
  github_repo: "superfly/flyctl"
links:
  official_site: "https://fly.io"
  documentation: "https://fly.io/docs"
  repository: "https://github.com/superfly/flyctl"
  changelog: "https://github.com/superfly/flyctl/releases"
  pricing: "https://fly.io/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary hosted platform billed by usage; current plan prices belong on official pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month; includes $5 of usage each month. Up to 3 Machines and 3 Sprites, 1 user; Developer Managed Postgres paid from the included $5; community support.
    - name: Pay As You Go
      price_usd_month: 0
      summary: $0/month plus usage, billed monthly; no minimum spend. Up to 100 Machines and 100 Sprites, invite your whole team; email support.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and limits; custom limits on Machines, Sprites and volumes, volume discounts on committed spend, and reserved capacity.
    - name: Developer
      price_usd_month: 4
      summary: Managed Postgres cluster plan, $4/month; shared-1x · 256MB. Includes storage up to 5GB and pauses after 15 minutes without a client.
    - name: Basic
      price_usd_month: 38
      summary: Managed Postgres cluster plan, $38/month; shared-2x · 1GB. Includes high availability, automated backups, connection pooling and point-in-time restore.
    - name: Starter
      price_usd_month: 72
      summary: Managed Postgres cluster plan, $72/month; shared-2x · 2GB. Includes high availability, automated backups, connection pooling and point-in-time restore.
    - name: Launch
      price_usd_month: 282
      summary: Managed Postgres cluster plan, $282/month; performance-2x · 8GB. Includes high availability, automated backups, connection pooling and point-in-time restore.
    - name: Scale
      price_usd_month: 962
      summary: Managed Postgres cluster plan, $962/month; performance-4x · 32GB. Includes high availability, automated backups, connection pooling and point-in-time restore.
    - name: Performance
      price_usd_month: 1922
      summary: Managed Postgres cluster plan, $1,922/month; performance-8x · 64GB. Includes high availability, automated backups, connection pooling and point-in-time restore.
    - name: Standard
      price_usd_month: 29
      summary: Support plan, $29/month; 36-hour first response time and technical architecture support.
    - name: Premium
      price_usd_month: 199
      summary: Support plan, $199/month; 24-hour first response (1 hour for urgent issues), dedicated Slack channel and quarterly Solutions Architecture sessions.
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform continuously updated; flyctl is the open-source CLI client."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.5.33
  lts: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "You run containerised APIs, full-stack apps, or background workloads and want them deployed close to users without operating Kubernetes or VMs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully self-hosted, air-gapped deployment target, or workloads that cannot run as OCI images on Fly Machines."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Global edge-adjacent container hosting with a simple CLI, traded against proprietary platform coupling and usage-based billing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fly builds and deploys OCI container images; Dockerfiles are the normal packaging format."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:render"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cloud platforms for deploying containerized applications; Fly.io deploys globally on Machines while Render provides managed web services and static sites."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:heroku"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are platform-as-a-service hosts for applications; Fly.io runs OCI containers on its global Machines platform while Heroku uses dynos and buildpacks."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Fly API tokens can deploy and scale applications; scope tokens per app, store them only in CI secrets, and review fly.toml for exposed ports and secrets placement."
evidence:
  - id: "ev-001"
    claim: "Official Fly.io site describes the global application platform; specific current plan pricing is not pinned in this entry."
    source_url: "https://fly.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Fly.io documentation covers flyctl, fly.toml app configuration, Machines, and deploying container images globally."
    source_url: "https://fly.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official superfly/flyctl LICENSE file states the Apache-2.0 license terms."
    source_url: "https://raw.githubusercontent.com/superfly/flyctl/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official superfly/flyctl release v0.5.33 confirms flyctl version 0.5.33."
    source_url: "https://github.com/superfly/flyctl/releases/tag/v0.5.33"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.33"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:fly-io: pricing.tiers (source: https://fly.io/pricing/).'
    source_url: https://fly.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing, included allowances, and region list change over time; check official Fly.io pricing and region docs before budgeting."
  - "Latest flyctl release number is not pinned in this partially verified entry."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI", "fly.toml declarative config"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Application code and Dockerfiles are portable; Fly-specific Machines, volumes, and secret wiring need migration work"
---

# Fly.io

## Overview
Fly.io is a proprietary application-hosting platform that runs OCI container images on Fly Machines deployed across its global network. A `fly.toml` file declares the app, build, services, and scaling shape, while `flyctl` launches, deploys, scales, and inspects applications from the terminal or CI. It targets teams that want container deployment without operating their own orchestrator.

## When to use
- You run containerised APIs, full-stack apps, or background workloads and want them deployed close to users without operating Kubernetes or VMs.

## When to avoid
- You need a fully self-hosted, air-gapped deployment target, or workloads that cannot run as OCI images on Fly Machines.

## Installation and setup
`fly launch` scans the project, generates a `fly.toml`, and provisions the Fly app. Review generated services, ports, and volumes before first deploy.

```bash
curl -L https://fly.io/install.sh | sh
flyctl auth login
fly launch
```

## Configuration and usage
A minimal `fly.toml` declares the app and its HTTP service:

```toml
app = "my-app"
primary_region = "iad"

[build]
  dockerfile = "Dockerfile"

[[services]]
  internal_port = 8080
  processes = ["app"]
```

```bash
fly deploy --remote-only
fly apps list
fly status
```

## Limitations and trade-offs
- Platform-specific Machines, volumes, Fly Proxy, and secret handling create migration work versus a plain Docker host.
- Usage-based billing for compute, storage, and bandwidth requires monitoring allocated Machines and volumes.

## Security and trust
- Treat Fly API tokens as deploy credentials: keep them in CI secret stores, never commit them, and prefer short-lived per-environment tokens.
- Declare only required exposed services in `fly.toml`; keep database and internal credentials in Fly secrets, not image layers.

## Version notes
- Hosted platform rolls continuously and is `unversioned` here; the latest flyctl release is intentionally not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Fly.io site describes the global application platform; specific current plan pricing is not pinned in this entry. | fly.io | 2026-12-11 |
| `ev-002` | Official Fly.io documentation covers flyctl, fly.toml app configuration, Machines, and deploying container images globally. | fly.io | 2026-12-11 |

**Unknowns:** Exact current pricing, included allowances, and region list change over time; check official Fly.io pricing and region docs before budgeting.
Latest flyctl release number is not pinned in this partially verified entry.
