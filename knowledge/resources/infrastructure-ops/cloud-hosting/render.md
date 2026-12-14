---
schema_version: "2.0.0"
id: "tech:render"
record_revision: 2
kind: "cloud_service"
name: "Render"
aliases: []
summary: "Managed cloud platform hosting web services, static sites, background workers, cron jobs, and managed PostgreSQL/Redis from Git or Docker images."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "ci-cd", "containers"]
maintainer:
  name: "Render"
  type: "company"
  url: "https://render.com"
links:
  official_site: "https://render.com"
  documentation: "https://render.com/docs"
  repository: null
  changelog: null
  pricing: "https://render.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "PaaS with workspace plans plus metered compute; Hobby/Pro/Scale/Enterprise monthly workspace fees verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Hobby"
      price_usd_month: 0
      summary: "$0/month plus compute; up to 25 services."
    - name: "Pro"
      price_usd_month: 25
      summary: "$25/month plus compute."
    - name: "Scale"
      price_usd_month: 499
      summary: "$499/month plus compute."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact sales."
platforms: ["browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform continuously updated; no pinned self-hosted release."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want a managed home for a web service, worker, cron job, static site, and managed PostgreSQL without running your own servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full control of the host OS, custom daemons, or an air-gapped self-hosted deployment outside Render."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast Git-to-production deployments and managed data services, traded against proprietary platform features and per-instance billing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Render offers managed PostgreSQL instances that applications connect to with standard connection strings."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_repository_access", "outbound_network", "account_credentials"]
  trust_notes: "Connect only required repositories, use environment-scoped credentials in CI, and keep service secrets in Render environment groups rather than committed files."
evidence:
  - id: "ev-001"
    claim: "Official Render site describes its managed cloud platform for web services and data stores; specific current pricing is not pinned here."
    source_url: "https://render.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Render documentation covers web services, static sites, workers, cron jobs, Blueprints, and managed PostgreSQL and Redis."
    source_url: "https://render.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Render pricing page lists Hobby, Pro, Scale and Enterprise workspace plans priced per month plus compute (accessed 2026-12-12)."
    source_url: "https://render.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:render: license.spdx (source: https://render.com/pricing).'
    source_url: https://render.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current instance pricing, free-tier limits, and region availability change over time; check official Render pricing docs before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "Blueprints (render.yaml)", "Git deployments"]
  auth_methods: ["oauth2", "api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Git repositories and Docker images are portable; Render Blueprint wiring, disks, and managed-service configuration need migration work"
---

# Render

## Overview
Render is a proprietary managed cloud platform for deploying web services, static sites, background workers, and cron jobs, alongside managed PostgreSQL and Redis. Applications deploy from Git repositories or Docker images, and a committed `render.yaml` Blueprint declaratively provisions a multi-service environment. It suits teams that want zero server operations.

## When to use
- You want a managed home for a web service, worker, cron job, static site, and managed PostgreSQL without running your own servers.

## When to avoid
- You need full control of the host OS, custom daemons, or an air-gapped self-hosted deployment outside Render.

## Installation and setup
There is no self-hosted installation: setup means connecting a repository (or a container image registry) and letting Render build and run the service. Define every service in `render.yaml` so environments are reproducible.

```bash
# Connect a Git repository in the Render dashboard, or apply a Blueprint:
# (render.yaml is committed at the repository root)
# Push to trigger provisioning and the first deploy
```

## Configuration and usage
A Render Blueprint (`render.yaml`) declares services and environment variables so a whole stack can be recreated from Git:

```yaml
services:
  - type: web
    name: api
    runtime: image
    image:
      url: ghcr.io/example/api:latest
    plan: starter
    envVars:
      - key: NODE_ENV
        value: production
```

## Limitations and trade-offs
- No self-hosting path: builds and runtime depend on Render infrastructure and its pricing model.
- Ephemeral filesystems and per-service limits mean persistent state belongs in managed PostgreSQL, discs, or external object storage.

## Security and trust
- Scope dashboard and API access per team, store secrets only in Render environment variables, and review Blueprint changes in pull requests.
- Restrict image-based services to pinned digests from trusted registries rather than mutable tags where possible.

## Version notes
- Hosted platform rolls continuously and is `unversioned` here; check official Render docs for current runtime and instance behaviour.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Render site describes its managed cloud platform for web services and data stores; specific current pricing is not pinned here. | render.com | 2026-12-11 |
| `ev-002` | Official Render documentation covers web services, static sites, workers, cron jobs, Blueprints, and managed PostgreSQL and Redis. | render.com | 2026-12-11 |

**Unknowns:** Exact current instance pricing, free-tier limits, and region availability change over time; check official Render pricing docs before budgeting.
