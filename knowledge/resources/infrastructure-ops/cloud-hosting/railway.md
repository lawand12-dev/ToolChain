---
schema_version: "2.0.0"
id: "tech:railway"
record_revision: 3
kind: "cloud_service"
name: "Railway"
aliases: []
summary: "Cloud hosting platform deploying applications and databases from Git or Dockerfiles with a CLI-driven workflow, templates, and ephemeral environments."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "Railway"
  type: "company"
  url: "https://railway.com"
links:
  official_site: "https://railway.com"
  documentation: "https://docs.railway.com"
  repository: null
  changelog: null
  pricing: "https://railway.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Usage-based PaaS billed per second plus plan fees; Free Trial/Free/Hobby/Pro/Enterprise monthly fees verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Free Trial"
      price_usd_month: 0
      summary: "$0/month fee with a $5 one-time credit for 30 days."
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month with $5/month of included usage credits."
    - name: "Hobby"
      price_usd_month: 5
      summary: "$5/month including $5/month of usage credits."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month per workspace including $20/month of usage credits."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact sales."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform continuously updated; CLI releases roll independently of the platform."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want to ship a containerised app plus its database from a Git repository with a short CLI and dashboard workflow."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully self-hosted or air-gapped hosting target, or strict control over the underlying host configuration."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very fast Git-to-running-app setup with templates, traded against proprietary hosting abstractions and usage-based billing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Railway builds applications from Dockerfiles and deploys them as container workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Railway templates provision managed PostgreSQL alongside the application service."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vercel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both host deployed applications connected to services; Railway runs general containers and databases while Vercel focuses on frontend and serverless deployments."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "git_repository_access", "outbound_network"]
  trust_notes: "CLI tokens grant deployment rights: store them only in CI secrets, scope environment access to the owning team, and review service variables for leaked credentials."
evidence:
  - id: "ev-001"
    claim: "Official Railway site describes its cloud hosting platform; specific current plan pricing is not pinned in this entry."
    source_url: "https://railway.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Railway documentation covers the CLI, deployments, services, variables, and templates for hosted applications."
    source_url: "https://docs.railway.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Railway pricing page lists Free Trial, Free, Hobby, Pro and Enterprise plans with monthly plan fees and per-second usage rates (accessed 2026-12-12)."
    source_url: "https://railway.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Railway pricing page lists its hosting plans and usage pricing for deployed applications."
    source_url: "https://railway.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing, usage allowances, and available regions change over time; check official Railway pricing docs before budgeting."
  - "Latest Railway CLI release number is not pinned in this partially verified entry."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI", "Git deployments"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Git source and Dockerfiles are portable; Railway service wiring, volumes, and template-specific variables need migration work"
---

# Railway

## Overview
Railway is a proprietary cloud hosting platform that builds and runs applications from Git repositories, Dockerfiles, or images, and provisions databases such as PostgreSQL from templates. The Railway CLI links a local checkout to a project, manages variables, and triggers deploys. It targets small teams wanting a fast path from repo to deployed service.

## When to use
- You want to ship a containerised app plus its database from a Git repository with a short CLI and dashboard workflow.

## When to avoid
- You need a fully self-hosted or air-gapped hosting target, or strict control over the underlying host configuration.

## Installation and setup
`railway up` uploads the current source (or builds its Dockerfile) and deploys it to the linked project. Link CI with a project-scoped token instead of a personal login.

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## Configuration and usage
A minimal Dockerfile is enough for Railway to build a service; runtime settings and variables are managed per service/environment rather than committed code:

```bash
railway variables
railway service api
railway logs
```

## Limitations and trade-offs
- Hosting behaviour, networking, and volumes follow Railway abstractions; workloads needing arbitrary host control do not fit.
- Usage-based pricing requires attention to always-on services, replica counts, and volume sizes.

## Security and trust
- Keep `RAILWAY_TOKEN` in CI secrets only and issue environment-scoped tokens for production deploys.
- Audit service variables after deploys; template variables can expose database credentials if shared too broadly.

## Version notes
- Hosted platform rolls continuously and is `unversioned` here; CLI version numbers are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Railway site describes its cloud hosting platform; specific current plan pricing is not pinned in this entry. | railway.com | 2026-12-11 |
| `ev-002` | Official Railway documentation covers the CLI, deployments, services, variables, and templates for hosted applications. | docs.railway.com | 2026-12-11 |

**Unknowns:** Exact current pricing, usage allowances, and available regions change over time; check official Railway pricing docs before budgeting.
Latest Railway CLI release number is not pinned in this partially verified entry.
